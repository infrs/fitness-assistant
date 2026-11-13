// The app's smoothness check: builds the web version the way a release is built, opens it in a
// headless browser at a phone's size with the processor slowed down to roughly a phone's speed,
// and taps through the tabs and the pages most opened, timing each tap until its page is on screen
// and the longest the app was busy after it (a stretch the phone couldn't draw a frame in). It
// fails when any tap is busy for longer than its budget.
//
//   npm run perf                  build, then check (about 5 minutes)
//   npm run perf -- --no-build    check the last build again
//   npm run perf -- --slowdown 4  another slowdown (6 is a mid-range phone, roughly)
//
// What it can't see: the phone's own drawing (Android lays out and draws on its UI thread, the web
// build in the browser), and what runs only on the phone (the 3D body's web view). Those still need
// a look on a phone; what it does see, the app's JavaScript, is where every stutter so far came from:
// asking the phone its language for each word on screen, screens drawn ahead and drawn again, the
// home screen's drawings worked out on every frame of a hold, a whole page drawn again for nothing.

import { spawnSync } from 'node:child_process';
import { createReadStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import { launch } from '../store/cdp.mjs';

const args = process.argv.slice(2);
const SLOWDOWN = Number(args[args.indexOf('--slowdown') + 1] || 0) || 6;
const DIST = join(tmpdir(), 'body-atlas-perf');
const PORT = 8772;

/**
 * The most a tap may keep the app busy in one stretch, in ms at the slowdown (6x: about a phone).
 * A first visit is shown but not judged: the web build loads a page's code the first time it's
 * opened, and keeps a tab it hasn't shown yet at no size, laying it out on its first visit; a phone
 * does neither (its code is all loaded, and its tabs are laid out as they're drawn ahead).
 */
const BUDGET = { tab: 250, open: 400, back: 350, first: Infinity };

if (!args.includes('--no-build') || !existsSync(join(DIST, 'index.html'))) {
  mkdirSync(DIST, { recursive: true });
  console.log('Building the web version…');
  const built = spawnSync('npx', ['expo', 'export', '-p', 'web', '--output-dir', DIST], { stdio: 'inherit', shell: true });
  if (built.status !== 0) process.exit(built.status ?? 1);
}

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ttf': 'font/ttf', '.otf': 'font/otf', '.wasm': 'application/wasm', '.svg': 'image/svg+xml', '.ico': 'image/x-icon' };
const server = createServer((req, res) => {
  let file = normalize(join(DIST, decodeURIComponent(req.url.split('?')[0])));
  if (!file.startsWith(DIST) || !existsSync(file) || statSync(file).isDirectory()) file = join(DIST, 'index.html');
  res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream', 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'credentialless' });
  createReadStream(file).pipe(res);
});
await new Promise((resolve) => server.listen(PORT, '127.0.0.1', resolve));

const { session, close } = await launch({ port: 9348 });
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const errors = [];
session.on('Runtime.exceptionThrown', (e) => errors.push(e.exceptionDetails?.exception?.description?.split('\n')[0]));
await session.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2.75, mobile: true });

// In the page: a press RN-web's Pressable takes, the long tasks, and when the page last grew.
const HELPERS = `
  window.__long = [];
  new PerformanceObserver((list) => { for (const e of list.getEntries()) window.__long.push([e.startTime, e.duration]); }).observe({ type: 'longtask', buffered: true });
  window.__lastMut = performance.now();
  new MutationObserver(() => { window.__lastMut = performance.now(); }).observe(document.body, { childList: true, subtree: true });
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

const rows = [];
/** Presses what `find` gives (page JS), waits for `done` (page JS), and records the time and the longest busy stretch. */
async function step(name, kind, find, done) {
  const r = await session.evaluate(`(async () => {
    const el = ${find};
    if (!el) return { error: 'not found' };
    window.__long = [];
    const t0 = performance.now();
    if (el.__back) history.back(); else window.__press(el);
    let arrived = null;
    while (performance.now() - t0 < 20000) {
      if (arrived === null && (${done})) arrived = performance.now() - t0;
      if (arrived !== null && performance.now() - window.__lastMut > 400) break;
      await new Promise((r) => setTimeout(r, 4));
    }
    await new Promise((r) => setTimeout(r, 1500));
    const longs = window.__long.filter(([s]) => s >= t0 - 5);
    return { arrived: arrived === null ? null : Math.round(arrived), worst: Math.round(longs.reduce((n, [, d]) => Math.max(n, d), 0)) };
  })()`);
  const row = { name, kind, ...r, ok: !r.error && r.arrived !== null && r.worst <= BUDGET[kind] };
  rows.push(row);
  const budget = kind === 'first' ? 'first time, not judged' : `budget ${BUDGET[kind]}`;
  console.log(`${row.ok ? 'ok  ' : 'SLOW'}  ${name.padEnd(30)} ${r.error ?? `${String(r.arrived ?? '-').padStart(5)} ms on screen, busiest ${String(r.worst).padStart(4)} ms (${budget})`}`);
}

const P = (label, roles) => `window.__byLabel(${JSON.stringify(label)}${roles ? `, ${JSON.stringify(roles)}` : ''})`;
const at = (re) => `new RegExp(${JSON.stringify(re)}).test(location.pathname)`;
const BACK = '({ __back: true })';
const TOURS = ['home', 'body', 'train', 'plan', 'plan-setup', 'exercises', 'exercise-results', 'exercise', 'eat', 'foods', 'nutrient', 'journal', 'profile', 'themes'];
/** The first time a page opens is shown, not judged (see BUDGET). */
const first = (n, kind) => (n === 1 ? 'first' : kind);

try {
  // Tutorials seen, as for anyone past their first visit; then the app left to settle at full speed.
  await session.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
  await sleep(1500);
  await session.evaluate(`localStorage.setItem('tour-v2', JSON.stringify({ seen: ${JSON.stringify(TOURS)} })); 1`);
  await session.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
  await sleep(1500);
  await session.evaluate(HELPERS);
  await sleep(14000);
  await session.send('Emulation.setCPUThrottlingRate', { rate: SLOWDOWN });

  // Each tab twice; the first visit is shown, not judged (see BUDGET).
  for (const round of [1, 2]) {
    for (const [tab, path] of [['Train', '^/train$'], ['Eat', '^/eat$'], ['Journal', '^/journal$'], ['Home', '^/$']]) {
      await step(`tab ${tab}`, round === 1 ? 'first' : 'tab', P(tab, '[role=tab]'), at(path));
    }
  }
  for (const n of [1, 2]) {
    await step(`open profile #${n}`, first(n, 'open'), P('Your profile'), at('^/profile$'));
    await step('  back', 'back', BACK, at('^/$'));
  }
  await step('tab Train', 'tab', P('Train', '[role=tab]'), at('^/train$'));
  await step('All exercises', 'tab', P('All exercises'), 'true');
  for (const n of [1, 2]) {
    await step(`open area #${n}`, first(n, 'open'), P('Chest'), at('^/exercises/area'));
    await step(`open exercise #${n}`, first(n, 'open'), `[...document.querySelectorAll('[tabindex="0"]')].find((el) => !el.getAttribute('role') && el.textContent.includes(' · ') && el.getBoundingClientRect().top > 250)`, at('^/exercises/[^/]+$'));
    await step('  back', 'back', BACK, at('^/exercises/area'));
    await step('  back', 'back', BACK, at('^/train$'));
  }
  await step('tab Eat', 'tab', P('Eat', '[role=tab]'), at('^/eat$'));
  await step('Nutrients & foods', 'tab', P('Nutrients & foods'), 'true');
  for (const n of [1, 2]) {
    await step(`open nutrient #${n}`, first(n, 'open'), P('Protein'), at('^/foods/nutrient/'));
    await step(`open food #${n}`, first(n, 'open'), `[...document.querySelectorAll('[tabindex="0"]')].find((el) => /^1[A-Z]/.test(el.textContent.trim()))`, at('^/foods/item/'));
    await step('  back', 'back', BACK, at('^/foods/nutrient/'));
    await step('  back', 'back', BACK, at('^/eat$'));
  }
  await step('Tracker', 'tab', P('Tracker'), 'true');
  for (const n of [1, 2]) {
    await step(`open add food #${n}`, first(n, 'open'), `[...document.querySelectorAll('[aria-label]')].find((el) => (el.getAttribute('aria-label') || '').startsWith('Add food:') && el.getBoundingClientRect().width > 0)`, at('^/eat/add'));
    await step('  back', 'back', BACK, at('^/eat$'));
  }
} finally {
  await close();
  server.close();
}

const slow = rows.filter((r) => !r.ok);
if (errors.length) console.log(`\nErrors in the app:\n  ${[...new Set(errors)].join('\n  ')}`);
console.log(slow.length || errors.length ? `\n${slow.length} tap(s) over budget.` : `\nAll ${rows.length} taps within budget at ${SLOWDOWN}x slowdown.`);
process.exit(slow.length || errors.length ? 1 : 0);
