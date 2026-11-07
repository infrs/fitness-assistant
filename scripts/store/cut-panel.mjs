// Turns a screen recording of the app in a phone-shaped window (capture mode, on a computer with a
// graphics card, so the 3D runs smooth) into the promo video's clip: each frame cut to the window.
//
//   node scripts/store/cut-panel.mjs "<recording.mp4>" [--box 720,111,523,929] [--switch 8.6]
//   node scripts/store/build-video.mjs --clip phone
//
// --box is the window in the recording: left, top, width, height (found by itself when left out: the
// light panel in the middle of the dark screen). Writes assets/store/video/clips/phone/frame-*.jpg,
// frames.json and parts.json (where the muscles give way to the organs, for the video's words).

import { Buffer } from 'node:buffer';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { launch } from './cdp.mjs';
import { ROOT } from './fonts.mjs';

const FPS = 30;
const OUT = join(ROOT, 'assets', 'store', 'video', 'clips', 'phone');
/** The clip's frames: 1080x1920, a phone screen. */
const SIZE = { width: 1080, height: 1920 };

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const file = process.argv[2];
if (!file || file.startsWith('--')) {
  console.error('Give the recording.');
  process.exit(1);
}

/** The light panel's edges, from the middle row and column out (1px in, off its soft edge). */
async function findBox(png) {
  const { data, info } = await sharp(png).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const light = (x, y) => {
    const p = (y * info.width + x) * 3;
    return data[p] + data[p + 1] + data[p + 2] > 600;
  };
  const midY = Math.round(info.height / 2);
  let left = -1;
  let right = -1;
  for (let x = 0; x < info.width; x++) {
    if (!light(x, midY)) continue;
    if (left < 0) left = x;
    right = x;
  }
  const midX = Math.round((left + right) / 2);
  let top = -1;
  let bottom = -1;
  for (let y = 0; y < info.height; y++) {
    if (!light(midX, y)) continue;
    if (top < 0) top = y;
    bottom = y;
  }
  if (left < 0 || top < 0) throw new Error('No light panel found; pass --box left,top,width,height.');
  return { left: left + 1, top: top + 1, width: right - left - 1, height: bottom - top - 1 };
}

const { session, close } = await launch({ port: 9349 });
const { send, evaluate, goto } = session;
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });
try {
  await goto(pathToFileURL(file).href);
  const [duration, vw, vh] = await evaluate(`(async () => {
    const v = document.querySelector('video');
    if (!(v.readyState >= 1)) await new Promise((r) => v.addEventListener('loadedmetadata', r, { once: true }));
    v.pause(); v.controls = false;
    return [v.duration, v.videoWidth, v.videoHeight];
  })()`);
  await send('Emulation.setDeviceMetricsOverride', { width: vw, height: vh, deviceScaleFactor: 1, mobile: false });
  await evaluate(`document.querySelector('video').style.cssText = 'width:${vw}px;height:${vh}px;position:fixed;left:0;top:0'; true`);

  const frameAt = async (i) => {
    await evaluate(`(async () => {
      const v = document.querySelector('video');
      v.currentTime = ${(i + 0.5) / FPS};
      await new Promise((r) => (v.onseeked = r));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return 1;
    })()`);
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    return Buffer.from(data, 'base64');
  };

  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  const count = Math.floor(duration * FPS);
  const given = arg('box')?.split(',').map(Number);
  const box = given ? { left: given[0], top: given[1], width: given[2], height: given[3] } : await findBox(await frameAt(Math.floor(count / 2)));
  console.log(`window: ${box.width}x${box.height} at ${box.left},${box.top}`);

  const list = [];
  const means = [];
  for (let i = 0; i < count; i++) {
    const cut = sharp(await frameAt(i)).extract(box).resize(SIZE.width, SIZE.height).removeAlpha();
    const name = `frame-${String(i + 1).padStart(5, '0')}.jpg`;
    const jpg = await cut.jpeg({ quality: 92 }).toBuffer();
    writeFileSync(join(OUT, name), jpg);
    const { channels } = await sharp(jpg).stats();
    means.push(channels.map((c) => c.mean));
    list.push({ name, t: Math.round((i * 1000) / FPS) });
  }
  // The muscles give way to the organs at --switch (seconds), or else where the picture's colour
  // jumps most in the second half (the first half has the muscles' own jumps: picked, peeled).
  let switchAt = arg('switch') !== undefined ? Math.round(Number(arg('switch')) * FPS) : Math.round(count * 0.6);
  if (arg('switch') === undefined) {
    let biggest = 0;
    for (let i = Math.round(count / 2); i < count; i++) {
      const jump = means[i].reduce((sum, m, c) => sum + Math.abs(m - means[i - 1][c]), 0);
      if (jump > biggest) {
        biggest = jump;
        switchAt = i;
      }
    }
  }
  writeFileSync(join(OUT, 'frames.json'), JSON.stringify(list));
  writeFileSync(join(OUT, 'parts.json'), JSON.stringify([0, switchAt / FPS]));
  console.log(`${list.length} frames (${(list.length / FPS).toFixed(1)} s); organs from ${(switchAt / FPS).toFixed(2)} s`);
} finally {
  await close();
}
