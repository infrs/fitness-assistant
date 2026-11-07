// Records one of capture mode's shot lists (src/capture/shots.ts) as numbered frames, for the promo
// video: the body alone, 1080x1920, 30 frames a second on a virtual clock in a headless Edge.
//
//   node scripts/store/record-clip.mjs [--list chest-to-heart] [--seconds 21] [--url http://localhost:8097]
//
// Writes assets/store/video/clips/<list>/frame-00001.jpg … and frames.json (each frame's time in ms).

import { Buffer } from 'node:buffer';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launch, sleep } from './cdp.mjs';
import { TOURS } from './seed.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const BASE = arg('url') ?? 'http://localhost:8097';
const LIST = arg('list') ?? 'chest-to-heart';
const SECONDS = Number(arg('seconds') ?? 21);
const FPS = 30;
const OUT = join(ROOT, 'assets', 'store', 'video', 'clips', LIST);

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const { session, close } = await launch({ port: 9336 });
const { send, on, evaluate, goto, waitFor } = session;
await send('Emulation.setDeviceMetricsOverride', { width: 540, height: 960, deviceScaleFactor: 2, mobile: true });
await send('Page.bringToFront');
await send('Emulation.setFocusEmulationEnabled', { enabled: true });
try {
  await goto(`${BASE}/`);
  await evaluate(`localStorage.setItem('tour-v2', ${JSON.stringify(JSON.stringify({ seen: TOURS }))}); true`);
  // A long delay: the shot list starts once the body has loaded, and the recording starts with it.
  await goto(`${BASE}/body?capture=${LIST}&delay=6000`);
  await waitFor(`!!document.querySelector('canvas, iframe')`, 30000);
  // Wait out most of the delay, then record through the list.
  await sleep(4500);
  // Frame by frame on a virtual clock: the page's time stands still while each frame is drawn and
  // taken, then moves on exactly 1/30 s. The body is drawn by the processor here (no graphics
  // card), far slower than real time, so a live recording would stutter; this one can't.
  const frames = [];
  let expired = null;
  on('Emulation.virtualTimeBudgetExpired', () => expired?.());
  await send('Emulation.setVirtualTimePolicy', { policy: 'pause' });
  const total = Math.round(SECONDS * FPS);
  for (let n = 1; n <= total; n++) {
    const stepped = new Promise((resolve) => (expired = resolve));
    await send('Emulation.setVirtualTimePolicy', { policy: 'advance', budget: 1000 / FPS });
    const late = await Promise.race([stepped.then(() => false), sleep(20000).then(() => true)]);
    if (late) throw new Error(`frame ${n}: the page's clock didn't move on within 20 s`);
    const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 92 });
    const name = `frame-${String(n).padStart(5, '0')}.jpg`;
    writeFileSync(join(OUT, name), Buffer.from(data, 'base64'));
    frames.push({ name, t: Math.round(((n - 1) * 1000) / FPS) });
    if (n % 150 === 0) console.log(`  ${n} / ${total}`);
  }
  writeFileSync(join(OUT, 'frames.json'), JSON.stringify(frames));
  console.log(`${frames.length} frames, ${SECONDS} s at ${FPS} fps`);
} finally {
  await close();
}
