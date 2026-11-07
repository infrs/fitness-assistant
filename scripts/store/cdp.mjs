// A small Chrome DevTools Protocol driver for Microsoft Edge (or Chrome), used by the store
// screenshot and video scripts. No dependencies: Node's own WebSocket and fetch.

import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const BROWSERS = [
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
];

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/** Starts a headless browser with a fresh profile; `close()` ends it and deletes the profile. */
export async function launch({ port = 9333, headless = true } = {}) {
  const exe = BROWSERS.find((p) => existsSync(p));
  if (!exe) throw new Error('No Edge or Chrome found; add its path to BROWSERS in scripts/store/cdp.mjs.');
  const profile = mkdtempSync(join(tmpdir(), 'body-atlas-store-'));
  const args = [
    `--remote-debugging-port=${port}`,
    `--user-data-dir=${profile}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--hide-scrollbars',
    '--mute-audio',
    '--force-color-profile=srgb',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
    // As big as the largest page drawn (the video's 1920x1080): a page emulated larger than the
    // window sometimes comes back from a screenshot tiled or empty.
    ...(process.env.STORE_WIN === '0' ? [] : ['--window-size=1920,1920']),
    // No add-ons from the computer's Edge: one put a "developer mode" notice over the app.
    ...(process.env.STORE_NO_EXT === '0' ? [] : ['--disable-extensions']),
    'about:blank',
  ];
  if (headless) args.unshift('--headless=new');
  const child = spawn(exe, args, { stdio: 'ignore' });
  let version;
  for (let i = 0; i < 100 && !version; i++) {
    await sleep(150);
    version = await fetch(`http://127.0.0.1:${port}/json/version`).then((r) => r.json(), () => undefined);
  }
  if (!version) throw new Error('The browser did not open its debugging port.');
  const targets = await fetch(`http://127.0.0.1:${port}/json/list`).then((r) => r.json());
  const page = targets.find((t) => t.type === 'page');
  const session = await connect(page.webSocketDebuggerUrl);
  return {
    session,
    async close() {
      session.ws.close();
      child.kill();
      await sleep(800);
      try {
        rmSync(profile, { recursive: true, force: true });
      } catch {
        // Edge may still hold a file for a moment; the temp folder is cleaned by the OS later.
      }
    },
  };
}

async function connect(url) {
  const ws = new WebSocket(url);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let nextId = 1;
  const pending = new Map();
  const listeners = new Map();
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      if (msg.error) reject(new Error(`${msg.error.message} (${msg.error.code})`));
      else resolve(msg.result);
    } else if (msg.method) {
      for (const fn of listeners.get(msg.method) ?? []) fn(msg.params);
    }
  };
  const send = (method, params = {}) =>
    new Promise((resolve, reject) => {
      const id = nextId++;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
  const on = (method, fn) => {
    if (!listeners.has(method)) listeners.set(method, new Set());
    listeners.get(method).add(fn);
    return () => listeners.get(method).delete(fn);
  };
  /** Runs an expression in the page and returns its value (awaiting promises). */
  const evaluate = async (expression) => {
    const result = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description ?? result.exceptionDetails.text);
    return result.result.value;
  };
  /** Goes to a URL and waits for its load event. */
  const goto = async (url) => {
    const loaded = new Promise((resolve) => {
      const off = on('Page.loadEventFired', () => {
        off();
        resolve();
      });
    });
    await send('Page.navigate', { url });
    await Promise.race([loaded, sleep(30000)]);
  };
  /** Waits until `expression` is truthy in the page, up to `timeout` ms. */
  const waitFor = async (expression, timeout = 20000) => {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      if (await evaluate(expression).catch(() => false)) return true;
      await sleep(250);
    }
    return false;
  };
  await send('Page.enable');
  await send('Runtime.enable');
  return { ws, send, on, evaluate, goto, waitFor };
}
