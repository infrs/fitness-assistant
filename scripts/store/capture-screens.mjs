// Takes the raw phone screens for the Google Play listing, in every language, from the web build
// in a headless Edge: 1080x1920 (a 450x800 phone at 2.4x). The framed store pictures are made from
// these by compose-screenshots.mjs.
//
//   npx expo start --web --port 8097          (in another terminal; development build, for the test tools)
//   node scripts/store/capture-screens.mjs [--url http://localhost:8097] [--lang en,ar] [--only body,eat]
//
// Writes assets/store/screens/<language>/<shot>.png.

import { Buffer } from 'node:buffer';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, sleep } from './cdp.mjs';
import { seedFor } from './seed.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = join(ROOT, 'assets', 'store', 'screens');
export const LANGUAGES = ['en', 'ar', 'es', 'pt', 'fr', 'de', 'ja'];

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const BASE = arg('url') ?? 'http://localhost:8097';
const languages = arg('lang')?.split(',') ?? LANGUAGES;
const only = arg('only')?.split(',');

const WIDTH = 450;
const HEIGHT = 800;
const SCALE = 2.4;

/** Each shot: the path to open, how long to let it settle, and anything to do before the picture. */
const SHOTS = [
  { name: 'home', path: '/', wait: 4500 },
  { name: 'body', path: '/body?capture=store-body&ui=all&delay=300', wait: 9000, body: true },
  { name: 'chest', path: '/body?capture=store-chest&ui=all&delay=300', wait: 12000, body: true },
  { name: 'exercises', path: '/exercises/list?muscles=pec_major_sternocostal', wait: 4000 },
  { name: 'exercise', path: '/exercises/Barbell_Bench_Press_-_Medium_Grip', wait: 4500 },
  { name: 'heart', path: '/body?capture=store-heart&ui=all&delay=300', wait: 12000, body: true },
  { name: 'nutrient', path: '/foods/nutrient/magnesium', wait: 4000 },
  // The same screen scrolled down to its ranked foods.
  { name: 'foods', path: '/foods/nutrient/magnesium', wait: 4000, scroll: 1040 },
  { name: 'train', path: '/train', wait: 4000 },
  { name: 'eat', path: '/eat', wait: 4500 },
  { name: 'journal', path: '/journal', wait: 4500 },
  { name: 'collection', path: '/collection', wait: 4500 },
  // The home in some of the themes videos unlock, for the video's themes tab.
  ...['sunset', 'ocean', 'neon', 'sakura', 'aurora'].map((theme) => ({ name: `theme-${theme}`, path: '/', wait: 4500, theme })),
];

/**
 * The clock the pictures are taken at: late in a month, in the evening, so the journal's month is
 * full and today's food log has its dinner. The sample days end on this day.
 */
const NOW = arg('now') ?? '2026-11-26T20:30:00';

const { session, close } = await launch();
const { send, evaluate, goto, waitFor } = session;
await send('Page.addScriptToEvaluateOnNewDocument', {
  source: `(() => {
    const Real = Date;
    const offset = new Real(${JSON.stringify(NOW)}).getTime() - Real.now();
    class Shifted extends Real {
      constructor(...args) { if (args.length === 0) super(Real.now() + offset); else super(...args); }
      static now() { return Real.now() + offset; }
    }
    globalThis.Date = Shifted;
  })();`,
});
await send('Emulation.setDeviceMetricsOverride', { width: WIDTH, height: HEIGHT, deviceScaleFactor: SCALE, mobile: true });
await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });

try {
  for (const language of languages) {
    console.log(`\n${language}`);
    // Fresh storage for each language: the seed in English, the journal's sample days from its
    // test button (found by its English label), then the language.
    await goto(`${BASE}/`);
    const store = (entries) =>
      evaluate(`${entries.map(([k, v]) => `localStorage.setItem(${JSON.stringify(k)}, ${JSON.stringify(JSON.stringify(v))});`).join(' ')} true`);
    const seed = Object.entries(seedFor(language));
    await evaluate('localStorage.clear(); true');
    await store(seed.map(([k, v]) => (k === 'language-v1' ? [k, { language: 'en', localNames: false }] : [k, v])));
    await goto(`${BASE}/journal`);
    const sampleButton = `[...document.querySelectorAll('[role=button]')].find((e) => e.innerText.includes('fill with sample days'))`;
    const found = await waitFor(`!!${sampleButton}`, 25000);
    if (found) await evaluate(`${sampleButton}.click(); true`);
    else console.warn('  no sample-days button (is this a development build?); the journal will be empty');
    await sleep(1500);
    await store(seed.filter(([k]) => k === 'language-v1'));

    const dir = join(OUT, language);
    mkdirSync(dir, { recursive: true });
    for (const shot of SHOTS) {
      if (only && !only.includes(shot.name)) continue;
      // Every shot in the default theme but the theme shots, each in its own.
      const support = seed.find(([k]) => k === 'support-v1')?.[1] ?? {};
      // (23 videos unlock every theme; the other shots keep the seed's count.)
      await store([['support-v1', shot.theme ? { ...support, videosWatched: 23, themeId: shot.theme } : { ...support, themeId: 'light' }]]);
      await goto(`${BASE}${shot.path}`);
      await sleep(shot.wait);
      if (shot.scroll) {
        // The tallest scrolling box on the screen is the page's list.
        await evaluate(`(() => {
          const boxes = [...document.querySelectorAll('div')].filter((d) => d.scrollHeight > d.clientHeight + 50 && /(auto|scroll)/.test(getComputedStyle(d).overflowY));
          boxes.sort((a, b) => b.clientHeight - a.clientHeight);
          if (boxes[0]) boxes[0].scrollTop = ${shot.scroll};
          return boxes.length;
        })()`);
        await sleep(1200);
      }
      // Let any fade finish, then hide the text cursor and scroll bars.
      await evaluate(`document.activeElement && document.activeElement.blur && document.activeElement.blur(); true`);
      await sleep(400);
      const { data } = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      writeFileSync(join(dir, `${shot.name}.png`), Buffer.from(data, 'base64'));
      console.log(`  ${shot.name}`);
    }
  }
} finally {
  await close();
}
