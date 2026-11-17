// Reads a recording the way an editor would: where the 3D area is, when a part gets picked (the
// app shows a picked part solid black), where the recording jumps (hard cuts), and which stretches
// are calm. Writes <file>.probe.json next to the recording and an annotated contact sheet.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { basename, join } from 'node:path';
import { launch } from '../../cdp.mjs';
import { ROOT } from '../../fonts.mjs';
import { startServer } from './server.mjs';

const require = createRequire(join(ROOT, 'package.json'));
const sharp = require('sharp');
export const WORK = join(ROOT, 'assets', 'store', 'motion', 'atlas-reel', 'work');

/** Next to the recording when it is in the project; in the work folder when it is elsewhere. */
export const probePath = (file) => (file.replace(/\\/g, '/').toLowerCase().startsWith(ROOT.replace(/\\/g, '/').toLowerCase())
  ? `${file}.probe.json`
  : join(WORK, `${basename(file)}.probe.json`));
export function readProbe(file) {
  const p = probePath(file);
  return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null;
}

const PAGE_JS = `
window.analyse = async (step) => {
  const v = document.createElement('video');
  v.src = '/media/rec'; v.muted = true; v.preload = 'auto';
  document.body.appendChild(v);
  await new Promise((r) => v.addEventListener('loadeddata', r, { once: true }));
  const W = v.videoWidth, H = v.videoHeight, D = v.duration;
  const seek = (t) => new Promise((r) => { v.onseeked = r; v.currentTime = t; });
  // the 3D area: columns, then rows, that are mostly bright (the app's paper-white 3D background)
  await seek(Math.min(1.0, D / 2));
  const big = document.createElement('canvas'); big.width = 480; big.height = Math.round(480 * H / W);
  const bg = big.getContext('2d', { willReadFrequently: true }); bg.drawImage(v, 0, 0, big.width, big.height);
  const px = bg.getImageData(0, 0, big.width, big.height).data;
  const L = (i) => 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2];
  const run = (vals, thr) => { let best = [0, vals.length - 1], s = -1, bl = 0; vals.forEach((x, i) => { if (x > thr) { if (s < 0) s = i; if (i - s + 1 > bl) { bl = i - s + 1; best = [s, i]; } } else s = -1; }); return best; };
  const cols = Array.from({ length: big.width }, (_, x) => { let n = 0; for (let y = 0; y < big.height; y++) if (L((y * big.width + x) * 4) > 165) n++; return n / big.height; });
  const [x0, x1] = run(cols, 0.45);
  const rows = Array.from({ length: big.height }, (_, y) => { let n = 0; for (let x = x0; x <= x1; x++) if (L((y * big.width + x) * 4) > 165) n++; return n / (x1 - x0 + 1); });
  const [y0, y1] = run(rows, 0.45);
  const k = W / big.width;
  let crop = { x: Math.round(x0 * k), y: Math.round(y0 * k), w: Math.round((x1 - x0 + 1) * k), h: Math.round((y1 - y0 + 1) * k) };
  if (crop.w * crop.h > 0.9 * W * H) crop = null;
  // sample the area over time
  const c = crop ?? { x: 0, y: 0, w: W, h: H };
  const sw = 96, sh = Math.max(32, Math.round(96 * c.h / c.w));
  const small = document.createElement('canvas'); small.width = sw; small.height = sh;
  const sg = small.getContext('2d', { willReadFrequently: true });
  const dark = [], motion = [], thumbs = [];
  let prev = null;
  for (let t = 0; t < D - 0.02; t += step) {
    await seek(t);
    sg.drawImage(v, c.x, c.y, c.w, c.h, 0, 0, sw, sh);
    const d = sg.getImageData(0, 0, sw, sh).data;
    const lum = new Float32Array(sw * sh);
    let nd = 0;
    for (let i = 0, j = 0; i < d.length; i += 4, j++) {
      const r = d[i], g = d[i + 1], b = d[i + 2];
      lum[j] = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      if (lum[j] < 55 && Math.max(r, g, b) - Math.min(r, g, b) < 40) nd++;
    }
    dark.push(nd / lum.length);
    let m = 0;
    if (prev) { for (let j = 0; j < lum.length; j++) m += Math.abs(lum[j] - prev[j]); m /= lum.length; }
    motion.push(m);
    prev = lum;
  }
  return { W, H, D, crop, dark, motion };
};
window.thumb = async (t, crop, w) => {
  const v = document.querySelector('video');
  await new Promise((r) => { v.onseeked = r; v.currentTime = t; });
  const c = crop ?? { x: 0, y: 0, w: v.videoWidth, h: v.videoHeight };
  const cv = document.createElement('canvas'); cv.width = w; cv.height = Math.round(w * c.h / c.w);
  cv.getContext('2d').drawImage(v, c.x, c.y, c.w, c.h, 0, 0, cv.width, cv.height);
  return cv.toDataURL('image/jpeg', 0.8);
};`;

function findPicks(dark, step) {
  const picks = [];
  const back = Math.round(0.5 / step), hold = Math.round(0.3 / step);
  let last = -1e9;
  for (let i = back; i < dark.length - hold; i++) {
    const before = Math.min(...dark.slice(i - back, i));
    const jump = dark[i] - before;
    const stays = dark[i + hold] - before > 0.008;
    if (jump > 0.012 && stays && i * step - last > 1.0) {
      // the first sample of the rise
      let j = i;
      while (j > 0 && dark[j - 1] - before > jump * 0.5) j--;
      picks.push(Math.round(j * step * 100) / 100);
      last = i * step;
    }
  }
  return picks;
}

function findJumps(motion, step) {
  const sorted = [...motion].sort((a, b) => a - b);
  const median = sorted[Math.floor(sorted.length / 2)] || 1;
  const jumps = [];
  // a hard cut is one big change between two samples, not a fast but continuous camera move
  motion.forEach((m, i) => {
    const around = Math.max(motion[i - 1] ?? 0, motion[i + 1] ?? 0);
    if (i && m > Math.max(18, median * 5) && m > 2.2 * around && (!jumps.length || i * step - jumps[jumps.length - 1] > 0.3)) jumps.push(Math.round(i * step * 100) / 100);
  });
  return jumps;
}

function calmStretches(motion, step) {
  const out = [];
  let s = null;
  motion.forEach((m, i) => {
    const calm = m < 1.5;
    if (calm && s === null) s = i;
    if ((!calm || i === motion.length - 1) && s !== null) {
      const e = calm ? i : i - 1;
      if ((e - s) * step >= 0.4) out.push([Math.round(s * step * 100) / 100, Math.round(e * step * 100) / 100]);
      s = null;
    }
  });
  return out;
}

/** Analyse a recording (any mp4). `name` labels the contact sheet. */
export async function probeRecording(file, { step = 0.1, name = basename(file).replace(/\.[^.]+$/, '') } = {}) {
  const server = await startServer({ reel: {}, files: { '/media/rec': file } });
  const { session, close } = await launch({ port: 9391 });
  try {
    await session.goto(`${server.url}/runtime/probe-blank`);
    await session.evaluate(PAGE_JS);
    const a = await session.evaluate(`analyse(${step})`);
    const picks = findPicks(a.dark, step);
    const jumps = findJumps(a.motion, step);
    const calm = calmStretches(a.motion, step);
    const probe = {
      file, name, duration: Math.round(a.D * 1000) / 1000, width: a.W, height: a.H, crop: a.crop,
      kind: a.crop ? 'desktop' : a.H / a.W > 2 ? 'phone' : 'clip',
      picks, jumps, calm, step,
      dark: a.dark.map((x) => Math.round(x * 1000) / 1000),
      motion: a.motion.map((x) => Math.round(x * 10) / 10),
    };
    mkdirSync(WORK, { recursive: true });
    writeFileSync(probePath(file), JSON.stringify(probe));

    // contact sheet: a tile every ~0.5 s (max 48), picks outlined in crimson, jumps marked
    const every = Math.max(0.25, Math.ceil((a.D / 48) * 4) / 4);
    const tiles = [];
    const tw = 200;
    for (let t = 0; t < a.D - 0.05; t += every) {
      const url = await session.evaluate(`thumb(${t}, ${JSON.stringify(a.crop)}, ${tw})`);
      const img = Buffer.from(url.split(',')[1], 'base64');
      const meta = await sharp(img).metadata();
      const pick = picks.some((p) => p >= t - every / 2 && p < t + every / 2);
      const jump = jumps.some((p) => p >= t - every / 2 && p < t + every / 2);
      const m = a.motion[Math.round(t / step)] ?? 0;
      const label = `<svg width="${tw}" height="${meta.height}"><rect x="0" y="0" width="${pick ? tw : 74}" height="${pick ? meta.height : 24}" fill="none" stroke="${pick ? '#9e1b32' : 'none'}" stroke-width="8"/>
        <rect width="74" height="24" fill="#ff0"/><text x="4" y="18" font-size="17" font-family="Arial" font-weight="bold">${t.toFixed(2)}</text>
        ${pick ? `<rect x="${tw - 64}" y="0" width="64" height="24" fill="#9e1b32"/><text x="${tw - 58}" y="18" font-size="16" font-family="Arial" font-weight="bold" fill="#fff">PICK</text>` : ''}
        ${jump ? `<rect x="0" y="${meta.height - 24}" width="64" height="24" fill="#1f4e9e"/><text x="6" y="${meta.height - 6}" font-size="16" font-family="Arial" font-weight="bold" fill="#fff">CUT</text>` : ''}
        <rect x="${tw - 12}" y="${meta.height - Math.min(meta.height, m * 6)}" width="12" height="${Math.min(meta.height, m * 6)}" fill="#1f6b45"/></svg>`;
      tiles.push(await sharp(img).composite([{ input: Buffer.from(label), left: 0, top: 0 }]).png().toBuffer());
    }
    const th = Math.round((tw * (a.crop?.h ?? a.H)) / (a.crop?.w ?? a.W));
    const cols = 8;
    mkdirSync(WORK, { recursive: true });
    const sheet = join(WORK, `${name}-probe.jpg`);
    await sharp({ create: { width: cols * tw, height: Math.ceil(tiles.length / cols) * th, channels: 3, background: '#000' } })
      .composite(tiles.map((b, i) => ({ input: b, left: (i % cols) * tw, top: Math.floor(i / cols) * th })))
      .jpeg({ quality: 80 }).toFile(sheet);
    return { probe, sheet };
  } finally {
    await close();
    await server.close();
  }
}

/** Gridded full frames (100 px grid, in the 1080 x 1920 frame the plate uses) for reading positions. */
export async function gridFrames(file, times, { name = basename(file).replace(/\.[^.]+$/, '') } = {}) {
  const probe = readProbe(file);
  const server = await startServer({ reel: {}, files: { '/media/rec': file } });
  const { session, close } = await launch({ port: 9392 });
  try {
    await session.goto(`${server.url}/runtime/probe-blank`);
    await session.evaluate(PAGE_JS);
    await session.evaluate(`(async () => { const v = document.createElement('video'); v.src = '/media/rec'; v.muted = true; document.body.appendChild(v);
      await new Promise((r) => v.addEventListener('loadeddata', r, { once: true })); return 1; })()`);
    const outs = [];
    for (const t of times) {
      const url = await session.evaluate(`thumb(${t}, ${JSON.stringify(probe?.crop ?? null)}, 1080)`);
      const img = await sharp(Buffer.from(url.split(',')[1], 'base64')).resize(1080, 1920, { fit: 'cover' }).toBuffer();
      let g = '';
      for (let x = 0; x <= 1080; x += 100) g += `<line x1="${x}" y1="0" x2="${x}" y2="1920" stroke="#00f" stroke-width="2" opacity=".45"/><text x="${x + 4}" y="40" font-size="30" font-family="Arial" fill="#00f">${x}</text>`;
      for (let y = 100; y < 1920; y += 100) g += `<line x1="0" y1="${y}" x2="1080" y2="${y}" stroke="#00f" stroke-width="2" opacity=".45"/><text x="4" y="${y - 4}" font-size="30" font-family="Arial" fill="#00f">${y}</text>`;
      g += `<rect width="230" height="56" fill="#ff0"/><text x="10" y="42" font-size="38" font-family="Arial" font-weight="bold">${name} ${t}s</text>`;
      const out = join(WORK, `${name}-grid-${t}.jpg`);
      mkdirSync(WORK, { recursive: true });
      // sharp resizes before it composites in one pipeline, so lay the grid on first, then shrink
      const gridded = await sharp(img).composite([{ input: Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920">${g}</svg>`) }]).png().toBuffer();
      await sharp(gridded).resize(540).jpeg({ quality: 78 }).toFile(out);
      outs.push(out);
    }
    return outs;
  } finally {
    await close();
    await server.close();
  }
}
