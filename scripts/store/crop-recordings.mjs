// Turns screen recordings of the web app on a computer (a real graphics card, so the 3D runs smooth)
// into the promo video's phone-shaped clip: the 3D area cut to 9:16 around the body, the recordings
// joined with a short crossfade, 30 frames a second.
//
//   node scripts/store/crop-recordings.mjs "<chest recording.mp4>" "<heart recording.mp4>"
//   node scripts/store/build-video.mjs --clip desktop
//
// Writes assets/store/video/clips/desktop/frame-00001.jpg … and frames.json, as record-clip.mjs does.
// The numbers below are for a 1920x1080 recording of the app full-screen in a browser window:
// change AREA and BUTTONS_TOP if the window was laid out differently.

import { Buffer } from 'node:buffer';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { launch } from './cdp.mjs';
import { ROOT } from './fonts.mjs';

const FPS = 30;
const OUT = join(ROOT, 'assets', 'store', 'video', 'clips', 'desktop');
/** The 3D area in the recording, below the header bar and above the bottom sheet. */
const AREA = { top: 175, bottom: 965 };
/** Where the body stands, across. */
const CENTER_X = 1025;
/** The "Isolate part / Hide part" buttons that come up once a part is picked start here. */
const BUTTONS_TOP = 868;
/** Frames the two recordings overlap by, fading one into the other. */
const CROSSFADE = 6;
/** The clip's frames: a phone screen's shape. */
const OUT_W = 720;
const OUT_H = 1280;
/**
 * How much of the recording shows across: tight on the whole body, so it fills the phone, and wider
 * once a part is picked and the camera flies in close, so the close-up isn't too close to make out.
 */
const VIEW = { body: 470, close: 760 };
/** Frames the view takes to widen, starting a little before the pick (when the camera flies in). */
const WIDEN = { before: 6, after: 22 };
/** Frames the bottom takes to fade up above the buttons, ending as they appear. */
const LIFT = 6;
/** Soft edges, in recording pixels, where the 3D area meets the paper around it. */
const EDGE = { top: 40, bottom: 50 };

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error('Give the recordings, in order.');
  process.exit(1);
}

const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

/**
 * One frame of the clip: the 3D area, as wide as the moment wants, scaled to the phone's width and
 * set in the middle of it on the paper, its top and bottom fading into the paper. Once the buttons
 * are up, the bottom fades out above them instead.
 */
async function render(frame, i, buttonsAt, paper) {
  const widen = buttonsAt === null ? 0 : ease((i - (buttonsAt - WIDEN.before)) / (WIDEN.before + WIDEN.after));
  const lift = buttonsAt === null ? 0 : ease((i - (buttonsAt - LIFT)) / LIFT);
  const w = Math.round(VIEW.body + (VIEW.close - VIEW.body) * widen);
  const scale = OUT_W / w;
  const areaH = AREA.bottom - AREA.top;
  const h = Math.min(OUT_H, Math.round(areaH * scale));
  const art = await sharp(frame)
    .extract({ left: Math.round(CENTER_X - w / 2), top: AREA.top, width: w, height: areaH })
    .resize(OUT_W, h, { fit: 'fill' })
    .removeAlpha()
    .raw()
    .toBuffer();
  const out = Buffer.alloc(OUT_W * OUT_H * 3);
  for (let p = 0; p < out.length; p += 3) out.set(paper, p);
  const y0 = Math.round((OUT_H - h) / 2);
  // Where the art fades out at the bottom, in recording pixels: the area's foot, or above the buttons.
  const foot = AREA.bottom + (BUTTONS_TOP - 6 - AREA.bottom) * lift;
  for (let y = 0; y < h; y++) {
    const sy = AREA.top + y / scale; // this row, in the recording
    const a = Math.min(ease((sy - AREA.top) / EDGE.top), ease((foot - sy) / EDGE.bottom));
    if (a <= 0) continue;
    const row = (y0 + y) * OUT_W * 3;
    const src = y * OUT_W * 3;
    for (let x = 0; x < OUT_W * 3; x++) out[row + x] = Math.round(art[src + x] * a + paper[x % 3] * (1 - a));
  }
  return out;
}

/**
 * The colour of the 3D area's background, for the paper around the art: the light pixels of a patch
 * well left of the body, between the side buttons and the widest close-up.
 */
async function paperOf(frame) {
  const { data, info } = await sharp(frame).extract({ left: 260, top: 300, width: 220, height: 500 }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const sum = [0, 0, 0];
  let n = 0;
  for (let p = 0; p < data.length; p += info.channels) {
    if (Math.min(data[p], data[p + 1], data[p + 2]) < 200) continue;
    for (let c = 0; c < 3; c++) sum[c] += data[p + c];
    n++;
  }
  if (n === 0) throw new Error('No background found to match the paper to; check AREA and CENTER_X.');
  return sum.map((s) => Math.round(s / n));
}

const { session, close } = await launch({ port: 9346 });
const { send, evaluate, goto } = session;
await send('Emulation.setDeviceMetricsOverride', { width: 1920, height: 1080, deviceScaleFactor: 1, mobile: false });

/** Every frame of a recording at 30 fps, as full 1920x1080 PNGs (in memory). */
async function framesOf(file) {
  await goto(pathToFileURL(file).href);
  const duration = await evaluate(`(async () => {
    const v = document.querySelector('video');
    if (!(v.readyState >= 1)) await new Promise((r) => v.addEventListener('loadedmetadata', r, { once: true }));
    v.pause(); v.controls = false;
    v.style.cssText = 'width:1920px;height:1080px;position:fixed;left:0;top:0';
    return v.duration;
  })()`);
  const frames = [];
  for (let i = 0; i < Math.floor(duration * FPS); i++) {
    await evaluate(`(async () => {
      const v = document.querySelector('video');
      v.currentTime = ${(i + 0.5) / FPS};
      await new Promise((r) => (v.onseeked = r));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return 1;
    })()`);
    const { data } = await send('Page.captureScreenshot', { format: 'png' });
    frames.push(Buffer.from(data, 'base64'));
  }
  return frames;
}

/** The first frame with the buttons up: dark text appears where they sit. */
async function buttonsFrom(frames) {
  const counts = [];
  for (let i = 0; i < frames.length; i++) {
    const grey = await sharp(frames[i])
      // The "Hide part" label, to the right of the body's feet.
      .extract({ left: CENTER_X + 85, top: BUTTONS_TOP + 12, width: 90, height: 65 })
      .greyscale()
      .raw()
      .toBuffer();
    // Text, not a stray speck: a good number of dark pixels.
    const dark = grey.reduce((n, v) => n + (v < 100 ? 1 : 0), 0);
    counts.push(dark);
    if (dark > 80) {
      console.log(`  dark pixels by frame: ${counts.join(' ')}`);
      return i;
    }
  }
  return null;
}

try {
  rmSync(OUT, { recursive: true, force: true });
  mkdirSync(OUT, { recursive: true });
  const size = { width: OUT_W, height: OUT_H };
  const clips = [];
  let paper = null;
  for (const file of files) {
    const frames = await framesOf(file);
    const buttonsAt = await buttonsFrom(frames);
    console.log(`${file}: ${frames.length} frames, buttons from frame ${buttonsAt ?? 'never'}`);
    // One paper colour for the whole clip, from the first frame, so the crossfade doesn't shift it.
    paper ??= await paperOf(frames[Math.min(10, frames.length - 1)]);
    console.log(`  paper colour: ${paper}`);
    const cut = [];
    for (let i = 0; i < frames.length; i++) cut.push(await render(frames[i], i, buttonsAt, paper));
    clips.push(cut);
  }
  // Join them, each fading into the next, noting where each one starts.
  const starts = [0];
  const out = [...clips[0]];
  for (const clip of clips.slice(1)) {
    const fade = Math.min(CROSSFADE, out.length, clip.length);
    for (let j = 0; j < fade; j++) {
      const a = out[out.length - fade + j];
      const b = clip[j];
      const k = (j + 1) / (fade + 1);
      const mixed = Buffer.alloc(a.length);
      for (let p = 0; p < a.length; p++) mixed[p] = Math.round(a[p] * (1 - k) + b[p] * k);
      out[out.length - fade + j] = mixed;
    }
    starts.push(out.length - fade);
    out.push(...clip.slice(fade));
  }
  const list = [];
  for (let n = 0; n < out.length; n++) {
    const name = `frame-${String(n + 1).padStart(5, '0')}.jpg`;
    await sharp(out[n], { raw: { ...size, channels: 3 } }).jpeg({ quality: 92 }).toFile(join(OUT, name));
    list.push({ name, t: Math.round((n * 1000) / FPS) });
  }
  writeFileSync(join(OUT, 'frames.json'), JSON.stringify(list));
  // Where each recording starts, in seconds, so the video can change its words as the clip does.
  writeFileSync(join(OUT, 'parts.json'), JSON.stringify(starts.map((s) => s / FPS)));
  console.log(`${list.length} frames (${(list.length / FPS).toFixed(1)} s) in ${OUT}`);
} finally {
  await close();
}
