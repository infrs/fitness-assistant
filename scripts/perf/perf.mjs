// The app's smoothness check: builds the web version the way a release is built, opens it in a
// headless browser at a phone's size with the processor slowed down to a low-end phone's speed
// (worked out afresh each run, see PHONE), and taps through the tabs and the pages most opened,
// three times each, timing each tap until its page is on screen and the longest the screen then
// went without a new frame (a freeze, however many tasks it was made of), with the frames missed
// in all. It fails when a tap's best time is over its budget.
//
//   npm run perf                  build, then check (about 7 minutes)
//   npm run perf -- --no-build    check the last build again
//   npm run perf -- --slowdown 6  a set slowdown instead (about 12 is the test phone on a Ryzen 5
//                                 3600; 6 a mid-range phone)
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
/** A slowdown asked for; otherwise it's worked out from how fast this computer is right now (see PHONE). */
const ASKED = args.includes('--slowdown') ? Number(args[args.indexOf('--slowdown') + 1]) : 0;
/**
 * The test phone's speed, as the score a fixed piece of JavaScript (PHONE_BENCH) gets in the
 * browser: a low-end phone's, about 12 times slower than this computer (a Ryzen 5 3600) on a good
 * day. The slowdown is set to bring this computer down to it on every run, so a busier or cooler
 * moment of the computer's doesn't make the app look slower or faster than it is.
 */
const PHONE = 300;
/** Work done in 200 ms, the middle of seven tries. */
const PHONE_BENCH = `(() => {
  const run = () => {
    const t0 = performance.now();
    let n = 0;
    while (performance.now() - t0 < 200) {
      const list = [];
      for (let i = 0; i < 300; i++) list.push({ i, name: 'item ' + i, tags: [i % 7, i % 3] });
      list.sort((a, b) => (b.i % 13) - (a.i % 13) || a.i - b.i);
      n += list.map((o) => o.name + o.tags.join('-')).join(',').length > 0 ? 1 : 0;
    }
    return n;
  };
  run();
  return Array.from({ length: 7 }, run).sort((a, b) => a - b)[3];
})()`;
/** A frame, at 60 a second. */
const FRAME = 1000 / 60;
const DIST = join(tmpdir(), 'body-atlas-perf');
const PORT = 8772;

/**
 * The longest a tap may leave the screen without a new frame, in ms on the test phone: a switch
 * inside a tab (month and list, the months, the food library), a tab, back from a page, a page
 * opening. Set just over what the app does now (2026-11-15), so any of it getting slower fails.
 * Before, with a phone half as slow and only the longest single task counted, they were 250 for a
 * tab or switch, 350 for a back and 400 for a page.
 * A first visit is shown but not judged: the web build loads a page's code the first time it's
 * opened, and keeps a tab it hasn't shown yet at no size, laying it out on its first visit; a phone
 * does neither (its code is all loaded, and its tabs are laid out as they're drawn ahead).
 */
const BUDGET = { switch: 150, tab: 175, back: 250, open: 450, first: Infinity };

if (!args.includes('--no-build') || !existsSync(join(DIST, 'index.html'))) {
  mkdirSync(DIST, { recursive: true });
  console.log('Building the web version…');
  // With the testers' tools, for their button that fills the journal with five weeks of sample days.
  const built = spawnSync('npx', ['expo', 'export', '-p', 'web', '--output-dir', DIST], {
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, EXPO_PUBLIC_TEST_TOOLS: '1' },
  });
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
// This computer's speed right now, on an empty page, and the slowdown that makes it the test phone.
const score = await session.evaluate(PHONE_BENCH);
const SLOWDOWN = ASKED || Math.round(Math.min(40, Math.max(2, score / PHONE)) * 10) / 10;
console.log(ASKED ? `Slowed down ${SLOWDOWN}x, as asked.` : `This computer scores ${score} right now; slowed down ${SLOWDOWN}x to the test phone's ${PHONE}.`);
session.on('Runtime.exceptionThrown', (e) => errors.push(e.exceptionDetails?.exception?.description?.split('\n')[0]));
await session.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2.75, mobile: true });

// In the page: a press RN-web's Pressable takes, the long tasks, and when the page last grew.
const HELPERS = `
  window.__long = [];
  new PerformanceObserver((list) => { for (const e of list.getEntries()) window.__long.push([e.startTime, e.duration]); }).observe({ type: 'longtask', buffered: true });
  window.__lastMut = performance.now();
  new MutationObserver(() => { window.__lastMut = performance.now(); }).observe(document.body, { childList: true, subtree: true });
  // Every frame the page draws (60 a second when it's free), to find the stretches it couldn't.
  window.__frames = [];
  const frame = (t) => { const f = window.__frames; f.push(t); if (f.length > 6000) f.splice(0, 3000); requestAnimationFrame(frame); };
  requestAnimationFrame(frame);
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
/**
 * Presses what `find` gives (page JS), waits for `done` (page JS), and records the time and the
 * longest freeze. The same tap is made more than once, and judged by its best time (see the end):
 * a tap that's slow every time fails, one that met a passing hiccup of the browser's doesn't.
 */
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
    // A little longer, for what a tap sets off that changes nothing on the page; not so long that
    // the home screen's own changes, every few seconds, keep falling in.
    await new Promise((r) => setTimeout(r, 600));
    const longs = window.__long.filter(([s]) => s >= t0 - 5);
    // The longest the screen went without a new frame after the tap (from the tap to its first
    // frame, then from frame to frame), and the frames missed in all.
    const frames = window.__frames.filter((t) => t >= t0);
    let freeze = frames.length ? 0 : performance.now() - t0, missed = 0;
    frames.forEach((t, i) => {
      const gap = t - (i ? frames[i - 1] : t0);
      freeze = Math.max(freeze, gap);
      missed += Math.max(0, Math.round(gap / ${FRAME}) - 1);
    });
    return { arrived: arrived === null ? null : Math.round(arrived), freeze: Math.round(freeze), missed, task: Math.round(longs.reduce((n, [, d]) => Math.max(n, d), 0)) };
  })()`);
  const row = { name, kind, ...r, ok: !r.error && r.arrived !== null };
  rows.push(row);
  const note = kind === 'first' ? ' (first time, not judged)' : '';
  console.log(`  ${name.padEnd(28)} ${r.error ?? `${String(r.arrived ?? '-').padStart(5)} ms on screen, longest freeze ${String(r.freeze).padStart(4)} ms, ${String(r.missed).padStart(3)} frames missed (longest task ${String(r.task).padStart(4)} ms)${note}`}`);
}

const P = (label, roles) => `window.__byLabel(${JSON.stringify(label)}${roles ? `, ${JSON.stringify(roles)}` : ''})`;
const at = (re) => `new RegExp(${JSON.stringify(re)}).test(location.pathname)`;
const BACK = '({ __back: true })';
const TOURS = ['home', 'body', 'train', 'plan', 'plan-setup', 'exercises', 'exercise-results', 'exercise', 'eat', 'foods', 'nutrient', 'journal', 'profile', 'themes'];
/** The first time a page opens is shown, not judged (see BUDGET). */
const first = (n, kind) => (n === 1 ? 'first' : kind);

try {
  // Tutorials seen, as for anyone past their first visit, and five weeks of sample days in the
  // journal (from the profile's journal file, a testers' tool), as for anyone who uses it; then the
  // app opened again and left to settle at full speed.
  await session.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
  await sleep(1500);
  await session.evaluate(`localStorage.setItem('tour-v2', JSON.stringify({ seen: ${JSON.stringify(TOURS)} })); 1`);
  // Details filled in, as for anyone who has used the calculator: its needs then show everywhere.
  await session.evaluate(
    `localStorage.setItem('profile-v1', JSON.stringify(${JSON.stringify({ units: 'metric', sex: 'male', age: '30', heightCm: '178', heightFt: '', heightIn: '', weight: '82', activity: 'moderate', goal: 'lose' })})); 1`,
  );
  await session.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/profile` });
  await sleep(6000);
  await session.evaluate(HELPERS);
  const pressText = (text) => session.evaluate(`(() => { const el = [...document.querySelectorAll('[role=button],[tabindex]')].find((e) => e.textContent.includes(${JSON.stringify(text)}) && e.textContent.length < 80); if (!el) return false; el.scrollIntoView({ block: 'center' }); window.__press(el); return true; })()`);
  if (!(await pressText('Your journal file'))) errors.push('No journal file row on the profile');
  await sleep(800);
  if (!(await pressText('Test: fill with sample days'))) errors.push('No sample days button (a journal already filled?)');
  await sleep(1500);
  await session.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
  await sleep(1500);
  await session.evaluate(HELPERS);
  await sleep(14000);
  await session.send('Emulation.setCPUThrottlingRate', { rate: SLOWDOWN });

  // Each tab three times; the first visit is shown, not judged (see BUDGET).
  for (const round of [1, 2, 3]) {
    for (const [tab, path] of [['Train', '^/train$'], ['Eat', '^/eat$'], ['Journal', '^/journal$'], ['Home', '^/$']]) {
      await step(`tab ${tab}`, round === 1 ? 'first' : 'tab', P(tab, '[role=tab]'), at(path));
    }
  }
  // Each page three times too, the first not judged, and back from it.
  for (const n of [1, 2, 3]) {
    await step('open profile', first(n, 'open'), P('Your profile'), at('^/profile$'));
    await step('back to Home', 'back', BACK, at('^/$'));
  }
  await step('tab Train', 'tab', P('Train', '[role=tab]'), at('^/train$'));
  await step('All exercises', 'switch', P('All exercises'), 'true');
  for (const n of [1, 2, 3]) {
    await step('open area', first(n, 'open'), P('Chest'), at('^/exercises/area'));
    await step('open exercise', first(n, 'open'), `[...document.querySelectorAll('[tabindex="0"]')].find((el) => !el.getAttribute('role') && el.textContent.includes(' · ') && el.getBoundingClientRect().top > 250)`, at('^/exercises/[^/]+$'));
    await step('back to the area', 'back', BACK, at('^/exercises/area'));
    await step('back to Train', 'back', BACK, at('^/train$'));
  }
  await step('tab Eat', 'tab', P('Eat', '[role=tab]'), at('^/eat$'));
  await step('Nutrients & foods', 'switch', P('Nutrients & foods'), 'true');
  for (const n of [1, 2, 3]) {
    await step('open nutrient', first(n, 'open'), P('Protein'), at('^/foods/nutrient/'));
    await step('open food', first(n, 'open'), `[...document.querySelectorAll('[tabindex="0"]')].find((el) => /^1[A-Z]/.test(el.textContent.trim()))`, at('^/foods/item/'));
    await step('back to the nutrient', 'back', BACK, at('^/foods/nutrient/'));
    await step('back to Eat', 'back', BACK, at('^/eat$'));
  }
  // The calculator: how fast to lose, picked back and forth (every screen that shows a need hears of it).
  const inView = (text) =>
    // Waits for it a little: the first time, the web build is still loading the page's code.
    `await (async () => {
      for (let i = 0; i < 100; i++) {
        const el = [...document.querySelectorAll('[role=button]')].find((e) => e.textContent.trim() === ${JSON.stringify(text)});
        if (el) { el.scrollIntoView({ block: 'center' }); await new Promise((r) => setTimeout(r, 300)); return el; }
        await new Promise((r) => setTimeout(r, 50));
      }
      return null;
    })()`;
  await step('open calculator', 'first', `[...document.querySelectorAll('[role=button]')].find((el) => (el.textContent.includes('Your needs:') || el.textContent.includes('Adjust to your body')) && window.__visible(el))`, at('^/foods/macros$'));
  // The app may have saved its own details over the ones set above: the goal is picked here to be sure.
  await step('goal Lose fat', 'first', inView('Lose fat'), 'true');
  for (const n of [1, 2, 3]) {
    await step('pace 0.75 kg', first(n, 'switch'), inView('0.75 kg a week'), 'true');
    await step('pace 0.25 kg', 'switch', inView('0.25 kg a week'), 'true');
  }
  await step('back to Eat', 'back', BACK, at('^/eat$'));
  await step('Tracker', 'switch', P('Tracker'), 'true');
  // The journal, full of days: its tab, its two pages, and a month back and forth.
  await step('tab Journal', 'tab', P('Journal', '[role=tab]'), at('^/journal$'));
  for (const n of [1, 2, 3]) {
    await step('List', first(n, 'switch'), P('List'), 'true');
    await step('Month', 'switch', P('Month'), 'true');
  }
  for (const n of [1, 2]) {
    await step('previous month', 'switch', P('Previous month'), 'true');
    await step('next month', 'switch', P('Next month'), 'true');
  }
  await step('tab Eat', 'tab', P('Eat', '[role=tab]'), at('^/eat$'));
  for (const n of [1, 2, 3]) {
    await step('open Add food', first(n, 'open'), `[...document.querySelectorAll('[aria-label]')].find((el) => (el.getAttribute('aria-label') || '').startsWith('Add food:') && el.getBoundingClientRect().width > 0)`, at('^/eat/add'));
    await step('back to Eat', 'back', BACK, at('^/eat$'));
  }
} finally {
  await close();
  server.close();
}

// Each tap judged by its best time against its budget; a tap that didn't happen fails.
const missing = rows.filter((r) => !r.ok);
const taps = new Map();
for (const r of rows) if (r.kind !== 'first' && r.ok) taps.set(r.name, [...(taps.get(r.name) ?? []), r]);
console.log(`\nAt ${SLOWDOWN}x slowdown, each tap's best time (longest freeze):`);
const slow = [];
for (const [name, times] of taps) {
  const best = Math.min(...times.map((r) => r.freeze));
  const budget = BUDGET[times[0].kind];
  if (best > budget) slow.push(name);
  console.log(`${best <= budget ? 'ok  ' : 'SLOW'}  ${name.padEnd(28)} ${String(best).padStart(4)} ms of ${budget} (of ${times.map((r) => r.freeze).join(', ')})`);
}
for (const r of missing) console.log(`FAIL  ${r.name.padEnd(28)} ${r.error ?? 'never got there'}`);
if (errors.length) console.log(`\nErrors in the app:\n  ${[...new Set(errors)].join('\n  ')}`);
const failed = slow.length + missing.length + errors.length;
console.log(failed ? `\n${slow.length} tap(s) over budget, ${missing.length} that didn't happen.` : `\nAll ${taps.size} taps within budget.`);
process.exit(failed ? 1 : 0);
