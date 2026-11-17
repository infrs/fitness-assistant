// The app used for a long while, as on the phone: the same taps as `npm run perf`, round after
// round for several minutes, on the web build `npm run perf` made, with the processor slowed down.
// After each round it waits on Home and measures what the app does while nothing is touched
// (script time, layouts, frames asked for, timers set), and how much it holds (memory, page
// elements, listeners). Something that only grows round after round is what makes the app slower
// the longer it's used.
//
//   npm run perf -- --no-build   (or npm run perf)   first, to have a build
//   node scripts/perf/soak.mjs                     about 8 minutes
//   node scripts/perf/soak.mjs --rounds 6 --slowdown 6

import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { launch } from '../store/cdp.mjs';

const args = process.argv.slice(2);
const arg = (name, fallback) => (args.includes(name) ? Number(args[args.indexOf(name) + 1]) : fallback);
const ROUNDS = arg('--rounds', 10);
const SLOWDOWN = arg('--slowdown', 4);
/** How long it's left alone on Home after each round, and measured for the last part of that. */
const SETTLE_MS = 2500;
const IDLE_MS = 4000;
const DIST = join(tmpdir(), 'body-atlas-perf');
const PORT = 8773;
const TOURS = ['home', 'body', 'train', 'plan', 'plan-setup', 'exercises', 'exercise-results', 'exercise', 'eat', 'foods', 'nutrient', 'journal', 'profile', 'themes'];

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('No build yet: run `npm run perf` first.');
  process.exit(1);
}
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ttf': 'font/ttf', '.otf': 'font/otf', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const server = createServer((req, res) => {
  let file = normalize(join(DIST, decodeURIComponent(req.url.split('?')[0])));
  if (!file.startsWith(DIST) || !existsSync(file) || statSync(file).isDirectory()) file = join(DIST, 'index.html');
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'credentialless' });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(PORT, '127.0.0.1', resolve));

const { session, close } = await launch({ port: 9349 });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const errors = [];
session.on('Runtime.exceptionThrown', (e) => errors.push(e.exceptionDetails?.exception?.description?.split('\n')[0]));
await session.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2.75, mobile: true });
await session.send('Performance.enable');

// Counts, from the page's first line on, the frames the app asks for and the timers it sets.
await session.send('Page.addScriptToEvaluateOnNewDocument', {
  source: `
    window.__counts = { raf: 0, timeouts: 0, intervals: 0 };
    window.__liveIntervals = new Set();
    const raf = window.requestAnimationFrame.bind(window);
    window.__raf = raf;
    window.requestAnimationFrame = (cb) => { window.__counts.raf++; return raf(cb); };
    const st = window.setTimeout.bind(window);
    window.__setTimeout = st;
    window.setTimeout = (...a) => { window.__counts.timeouts++; return st(...a); };
    const si = window.setInterval.bind(window), ci = window.clearInterval.bind(window);
    window.setInterval = (...a) => { const id = si(...a); window.__counts.intervals++; window.__liveIntervals.add(id); return id; };
    window.clearInterval = (id) => { window.__liveIntervals.delete(id); return ci(id); };
  `,
});

const HELPERS = `
  window.__lastMut = performance.now();
  new MutationObserver(() => { window.__lastMut = performance.now(); }).observe(document.body, { childList: true, subtree: true });
  window.__frames = [];
  const frame = (t) => { const f = window.__frames; f.push(t); if (f.length > 6000) f.splice(0, 3000); window.__raf(frame); };
  window.__raf(frame);
  window.__press = (el) => {
    const r = el.getBoundingClientRect();
    const o = { bubbles: true, cancelable: true, button: 0, clientX: r.x + r.width / 2, clientY: r.y + r.height / 2, pointerType: 'mouse', isPrimary: true, pointerId: 1 };
    for (const t of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click']) el.dispatchEvent(new (t.startsWith('pointer') ? PointerEvent : MouseEvent)(t, o));
  };
  window.__visible = (el) => {
    const r = el.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0 && r.right > 0 && r.left < innerWidth && r.bottom > 0 && r.top < innerHeight)) return false;
    const top = document.elementFromPoint(Math.min(innerWidth - 1, Math.max(0, r.x + r.width / 2)), Math.min(innerHeight - 1, Math.max(0, r.y + r.height / 2)));
    return !!top && (top === el || el.contains(top));
  };
  window.__byLabel = (label, roles = '[role=button],[role=link],[role=tab],a,[aria-label]') => {
    const all = [...document.querySelectorAll(roles + ',[tabindex]')].filter(window.__visible);
    return all.find((el) => (el.getAttribute('aria-label') || '') === label) || all.find((el) => (el.getAttribute('aria-label') || '').startsWith(label)) ||
      all.find((el) => !el.getAttribute('aria-label') && el.textContent.trim() === label) || all.find((el) => !el.getAttribute('aria-label') && el.textContent.trim().startsWith(label));
  };
`;

let roundFreezes = [];
let missing = 0;
/** Whether the last tap got where it was going: a back after one that didn't would leave the app. */
let lastOk = true;
/** Presses what `find` gives, waits for `done` and the page to settle, and keeps the longest freeze. */
async function step(find, done) {
  if (find === BACK && !lastOk) {
    missing++;
    return;
  }
  // A tap that reloads the page (or a page that's gone) is counted as not done, and the helpers set again.
  const r = await session.evaluate(`(async () => {
    // What to tap, waited for a little: a list may still be drawing what's further down.
    let el = null;
    for (let i = 0; i < 60 && !el; i++) {
      el = ${find};
      if (!el) await new Promise((r) => window.__setTimeout(r, 50));
    }
    if (!el) return { error: 'not found' };
    const t0 = performance.now();
    if (el.__back) history.back(); else window.__press(el);
    let arrived = false;
    while (performance.now() - t0 < 15000) {
      if (!arrived && (${done})) arrived = true;
      if (arrived && performance.now() - window.__lastMut > 300) break;
      await new Promise((r) => window.__setTimeout(r, 4));
    }
    const frames = window.__frames.filter((t) => t >= t0);
    let freeze = frames.length ? 0 : performance.now() - t0;
    frames.forEach((t, i) => { freeze = Math.max(freeze, t - (i ? frames[i - 1] : t0)); });
    return { arrived, freeze: Math.round(freeze) };
  })()`).catch(async (e) => {
    await sleep(2500);
    await session.evaluate(HELPERS).catch(() => {});
    return { error: e.message };
  });
  lastOk = !r.error && r.arrived;
  if (lastOk) roundFreezes.push(r.freeze);
  else {
    missing++;
    const where = await session.evaluate('location.pathname').catch(() => '?');
    console.log(`  (${r.error ?? 'never got there'}: ${find.slice(0, 60)} at ${where})`);
    // Out of the app altogether: opened again on Home, as someone would.
    if (!String(where).startsWith('/')) await reopen();
  }
}
async function reopen() {
  await session.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
  await sleep(4000);
  await session.evaluate(HELPERS).catch(() => {});
  lastOk = true;
}
const P = (label, roles) => `window.__byLabel(${JSON.stringify(label)}${roles ? `, ${JSON.stringify(roles)}` : ''})`;
const at = (re) => `new RegExp(${JSON.stringify(re)}).test(location.pathname)`;
const BACK = '({ __back: true })';
const textButton = (text) =>
  `await (async () => { for (let i = 0; i < 60; i++) { const el = [...document.querySelectorAll('[role=button]')].find((e) => e.textContent.trim() === ${JSON.stringify(text)}); if (el) { el.scrollIntoView({ block: 'center' }); return el; } await new Promise((r) => window.__setTimeout(r, 50)); } return null; })()`;

/** One round of everyday use: the tabs, a page from each, the journal's months, the calculator. */
async function round() {
  for (const [tab, path] of [['Train', '^/train$'], ['Eat', '^/eat$'], ['Journal', '^/journal$'], ['Home', '^/$']]) await step(P(tab, '[role=tab]'), at(path));
  await step(P('Your profile'), at('^/profile$'));
  await step(BACK, at('^/$'));
  await step(P('Train', '[role=tab]'), at('^/train$'));
  await step(P('All exercises'), 'true');
  await sleep(800); // the switch slides across before the next tap
  await step(P('Chest'), at('^/exercises/area'));
  await step(`[...document.querySelectorAll('[tabindex="0"]')].find((el) => !el.getAttribute('role') && el.textContent.includes(' · ') && el.getBoundingClientRect().top > 250)`, at('^/exercises/[^/]+$'));
  await step(BACK, at('^/exercises/area'));
  await step(BACK, at('^/train$'));
  await step(P('Eat', '[role=tab]'), at('^/eat$'));
  await step(P('Nutrients & foods'), 'true');
  await sleep(800); // the switch slides across before the next tap
  await step(P('Protein'), at('^/foods/nutrient/'));
  await step(`[...document.querySelectorAll('[tabindex="0"]')].find((el) => /^1[A-Z]/.test(el.textContent.trim()))`, at('^/foods/item/'));
  await step(BACK, at('^/foods/nutrient/'));
  await step(BACK, at('^/eat$'));
  await step(`[...document.querySelectorAll('[role=button]')].find((el) => (el.textContent.includes('Your needs:') || el.textContent.includes('Adjust to your body')) && window.__visible(el))`, at('^/foods/macros$'));
  await step(textButton('Lose fat'), 'true');
  await step(textButton('0.75 kg a week'), 'true');
  await step(textButton('0.25 kg a week'), 'true');
  await step(BACK, at('^/eat$'));
  await step(P('Tracker'), 'true');
  await sleep(800); // the switch slides across before the next tap
  await step(P('Journal', '[role=tab]'), at('^/journal$'));
  await step(P('List'), 'true');
  await sleep(800); // the switch slides across before the next tap
  await step(P('Month'), 'true');
  await sleep(800); // the switch slides across before the next tap
  await step(P('Previous month'), 'true');
  await step(P('Next month'), 'true');
  await step(P('Eat', '[role=tab]'), at('^/eat$'));
  await step(`[...document.querySelectorAll('[aria-label]')].find((el) => (el.getAttribute('aria-label') || '').startsWith('Add food:') && el.getBoundingClientRect().width > 0)`, at('^/eat/add'));
  await step(BACK, at('^/eat$'));
  await step(P('Home', '[role=tab]'), at('^/$'));
}

const metrics = async () => Object.fromEntries((await session.send('Performance.getMetrics')).metrics.map((m) => [m.name, m.value]));
/** What the app does left alone on Home, and what it holds. */
async function idle(settle = SETTLE_MS) {
  await sleep(settle);
  await session.send('HeapProfiler.collectGarbage').catch(() => {});
  const before = await metrics();
  const c0 = await session.evaluate('({ ...window.__counts })');
  await sleep(IDLE_MS);
  const after = await metrics();
  const c1 = await session.evaluate('({ ...window.__counts, live: window.__liveIntervals.size, nodes: document.getElementsByTagName("*").length })');
  const per = (n) => Math.round((n / IDLE_MS) * 1000 * 10) / 10;
  return {
    heapMB: Math.round(after.JSHeapUsedSize / 1e5) / 10,
    nodes: c1.nodes,
    listeners: after.JSEventListeners,
    script: Math.round(((after.ScriptDuration - before.ScriptDuration) * 1000) / (IDLE_MS / 1000)),
    layouts: per(after.LayoutCount - before.LayoutCount),
    styles: per(after.RecalcStyleCount - before.RecalcStyleCount),
    raf: per(c1.raf - c0.raf),
    timeouts: per(c1.timeouts - c0.timeouts),
    intervals: c1.live,
  };
}

try {
  await session.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
  await sleep(1500);
  await session.evaluate(`localStorage.setItem('tour-v2', JSON.stringify({ seen: ${JSON.stringify(TOURS)} })); 1`);
  await session.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/profile` });
  await sleep(6000);
  await session.evaluate(HELPERS);
  const pressText = (text) => session.evaluate(`(() => { const el = [...document.querySelectorAll('[role=button],[tabindex]')].find((e) => e.textContent.includes(${JSON.stringify(text)}) && e.textContent.length < 80); if (!el) return false; el.scrollIntoView({ block: 'center' }); window.__press(el); return true; })()`);
  await pressText('Your journal file');
  await sleep(800);
  await pressText('Test: fill with sample days');
  await sleep(1500);
  await session.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
  await sleep(1500);
  await session.evaluate(HELPERS);
  await sleep(12000);
  await session.send('Emulation.setCPUThrottlingRate', { rate: SLOWDOWN });

  console.log(`Slowed down ${SLOWDOWN}x. Left alone on Home after each round, per second: script ms, layouts, style recalcs, frames asked for, timers set.`);
  console.log('round  time   worst freeze  median   heap MB  elements  listeners  script  layouts  styles  frames  timers  intervals');
  const start = Date.now();
  const show = (label, s, freezes) => {
    const sorted = [...freezes].sort((a, b) => a - b);
    const med = sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;
    console.log(
      `${label.padEnd(6)} ${String(Math.round((Date.now() - start) / 1000)).padStart(4)}s  ${String(sorted.at(-1) ?? '-').padStart(8)} ms  ${String(med).padStart(5)} ms  ${String(s.heapMB).padStart(7)}  ${String(s.nodes).padStart(8)}  ${String(s.listeners).padStart(9)}  ${String(s.script).padStart(6)}  ${String(s.layouts).padStart(7)}  ${String(s.styles).padStart(6)}  ${String(s.raf).padStart(6)}  ${String(s.timeouts).padStart(6)}  ${String(s.intervals).padStart(9)}`,
    );
  };
  show('start', await idle(), []);
  // With --idle-tabs: what each tab, and a page opened over them, does while it's only looked at.
  if (args.includes('--idle-tabs')) {
    for (const [tab, path] of [['Anatomy', '^/body$'], ['Train', '^/train$'], ['Eat', '^/eat$'], ['Journal', '^/journal$'], ['Home', '^/$']]) {
      await step(P(tab, '[role=tab]'), at(path));
      show(tab.slice(0, 6), await idle(), roundFreezes);
      // The body's handle stops beckoning after a few breaths; Home's pictures rest after half a minute.
      if (tab === 'Anatomy') show('A+15s', await idle(15000), []);
      if (tab === 'Home') show('H+32s', await idle(32000), []);
    }
    await step(P('Your profile'), at('^/profile$'));
    show('profl', await idle(), []);
    await step(BACK, at('^/$'));
  }
  for (let n = 1; n <= ROUNDS; n++) {
    roundFreezes = [];
    await round();
    show(String(n), await idle(), roundFreezes);
  }
  if (missing) console.log(`\n${missing} tap(s) didn't happen.`);
  if (errors.length) console.log(`\nErrors in the app:\n  ${[...new Set(errors)].join('\n  ')}`);
} finally {
  await close();
  server.close();
}
