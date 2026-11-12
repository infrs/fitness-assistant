// The Body Atlas reel for TikTok, Reels and Shorts ("two muscles, then the kidneys"): the phone
// recordings cut to the voiceover, with the atlas overlays (text plates, leader lines, tap rings, end
// card). Every frame is drawn exactly by Edge from render.html and encoded with WebCodecs into an MP4
// with the voice (AAC). No ffmpeg needed.
//
// Inputs, in assets/store/motion/reel/media/:
//   rec1.mp4   muscles recording (chest → triceps → Show exercises → list → an exercise)
//   rec2.mp4   organs recording (Organs layer → kidney → nutrients → a nutrient's foods)
//   voice.mp3  the voiceover; hooks.mp3 the two A/B hook lines
// The cut itself (every scene's times, camera punch-ins, taps, labels, words) is timeline.js.
// After a new recording, run `probe` to see where each step happens, then update timeline.js.
//
//   node scripts/store/reel/reel.mjs all [--web]          every cut + cover + hook frames → assets/store/motion/export
//   node scripts/store/reel/reel.mjs export MAIN|SHORT [guessing|kidneys] [--web]
//   node scripts/store/reel/reel.mjs sheet MAIN [step]     a contact sheet (a frame every `step` s) → reel/work
//   node scripts/store/reel/reel.mjs stills MAIN 1.2,3.5   full-size frames → reel/work
//   node scripts/store/reel/reel.mjs probe [step]          recordings' contact sheets + the voices' pauses → reel/work
//   node scripts/store/reel/reel.mjs frames rec1:0.6 rec2:7.4 …   frames with a 100 px grid, to read positions
//
// --web also writes 3.5 Mb/s copies (under 15 MB, for the Claude Design canvas) to export/web/.

import { Buffer } from 'node:buffer';
import { createReadStream, createWriteStream, existsSync, mkdirSync, statSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize } from 'node:path';
import { launch } from '../cdp.mjs';
import { ROOT } from '../fonts.mjs';

const MOTION = join(ROOT, 'assets', 'store', 'motion');
const EXPORT = join(MOTION, 'export');
const WORK = join(MOTION, 'reel', 'work');
const ROOTS = {
  reel: join(ROOT, 'scripts', 'store', 'reel'),
  media: join(MOTION, 'reel', 'media'),
  brand: join(MOTION, 'brand'),
  modules: join(ROOT, 'node_modules'),
};
const PORT = 8761;

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.mp4': 'video/mp4', '.mp3': 'audio/mpeg', '.png': 'image/png', '.ttf': 'font/ttf' };

/** Static server with range requests (for <video>) and POST /upload/<dir>/<name> to save results. */
function serve() {
  const server = createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    if (req.method === 'POST' && url.startsWith('/upload/')) {
      const [, , dir, name] = url.split('/');
      const base = { export: EXPORT, web: join(EXPORT, 'web'), work: WORK }[dir];
      if (!base) { res.writeHead(404); res.end(); return; }
      mkdirSync(base, { recursive: true });
      const out = createWriteStream(join(base, name.replace(/[^\w.-]/g, '_')));
      req.pipe(out);
      out.on('finish', () => { res.writeHead(200); res.end('ok'); });
      return;
    }
    const [, mount, ...rest] = url.split('/');
    const base = ROOTS[mount];
    const file = base && normalize(join(base, ...rest));
    if (!file || !file.startsWith(normalize(base)) || !existsSync(file)) { res.writeHead(404); res.end(); return; }
    const size = statSync(file).size;
    const type = TYPES[extname(file)] ?? 'application/octet-stream';
    const range = req.headers.range?.match(/bytes=(\d*)-(\d*)/);
    if (range) {
      const start = range[1] ? Number(range[1]) : 0;
      const end = range[2] ? Number(range[2]) : size - 1;
      res.writeHead(206, { 'Content-Type': type, 'Content-Range': `bytes ${start}-${end}/${size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
      createReadStream(file, { start, end }).pipe(res);
    } else {
      res.writeHead(200, { 'Content-Type': type, 'Content-Length': size, 'Accept-Ranges': 'bytes' });
      createReadStream(file).pipe(res);
    }
  });
  return new Promise((resolve) => server.listen(PORT, '127.0.0.1', () => resolve(server)));
}

const args = process.argv.slice(2);
const web = args.includes('--web');
const [mode, ...rest] = args.filter((a) => a !== '--web');
mkdirSync(WORK, { recursive: true });
const save = (file, dataUrl) => writeFileSync(join(WORK, file), Buffer.from(dataUrl.split(',')[1], 'base64'));

const server = await serve();
const { session, close } = await launch({ port: 9345 });
session.on('Runtime.exceptionThrown', (e) => console.log('[page error]', e.exceptionDetails.exception?.description));
try {
  if (mode === 'probe' || mode === 'frames') {
    await session.goto(`http://127.0.0.1:${PORT}/brand/app-icon-512.png`);
    if (mode === 'probe') await probe(Number(rest[0] ?? 0.25));
    else await frames(rest.map((a) => a.split(':')));
  } else {
    await session.goto(`http://127.0.0.1:${PORT}/reel/render.html`);
    if (!(await session.waitFor('window.ready === true', 60000))) throw new Error('The renderer did not load.');
    if (mode === 'all') {
      for (const [name, hook] of [['MAIN'], ['SHORT'], ['MAIN', 'guessing'], ['MAIN', 'kidneys']]) await exportCut(name, hook);
      const cover = await session.evaluate(`window.stills('COVER', [0], { png: true, still: true })`);
      writeFileSync(join(EXPORT, 'body-atlas-two-muscles-cover.png'), Buffer.from(cover[0].split(',')[1], 'base64'));
      for (const [hook, file] of [['guessing', 'hook-stop-guessing.jpg'], ['kidneys', 'hook-kidneys-asking.jpg']]) {
        const [still] = await session.evaluate(`window.stills('MAIN', [1.4], { hook: '${hook}' })`);
        writeFileSync(join(EXPORT, file), Buffer.from(still.split(',')[1], 'base64'));
      }
      console.log('cover and hook frames written');
    } else if (mode === 'export') {
      await exportCut(rest[0], rest[1]);
    } else if (mode === 'sheet') {
      await sheet(rest[0], Number(rest[1] ?? 0.5), rest[2]);
    } else if (mode === 'stills') {
      const times = rest[1].split(',').map(Number);
      const shots = await session.evaluate(`window.stills('${rest[0]}', ${JSON.stringify(times)}, ${rest[2] ? `{ hook: '${rest[2]}' }` : '{}'})`);
      shots.forEach((d, i) => save(`${rest[0]}${rest[2] ? '-' + rest[2] : ''}-${times[i]}.jpg`, d));
      console.log(`${shots.length} frames in ${WORK}`);
    } else {
      console.log('Usage: see the top of scripts/store/reel/reel.mjs');
    }
  }
} finally {
  await close();
  server.close();
}

async function exportCut(name, hook) {
  for (const copy of web ? [{}, { bitrate: 3_500_000, suffix: '-web', dir: 'web' }] : [{}]) {
    const t0 = Date.now();
    const opts = { ...(hook ? { hook } : {}), ...copy };
    const res = await session.evaluate(`window.exportCut('${name}', ${JSON.stringify(opts)})`);
    console.log(`${name}${hook ? ' ' + hook : ''}${copy.suffix ?? ''}: ${res.frames} frames, ${(res.bytes / 1e6).toFixed(1)} MB, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
}

async function sheet(name, step, hook) {
  const dur = await session.evaluate(`import('/reel/timeline.js').then((m) => m['${name}'].duration)`);
  const times = [];
  for (let t = 0; t < dur; t += step) times.push(+t.toFixed(3));
  const data = await session.evaluate(`(async () => {
    const shots = await window.stills('${name}', ${JSON.stringify(times)}, ${hook ? `{ hook: '${hook}' }` : '{}'});
    const tw = 216, th = 384, cols = 8, rows = Math.ceil(shots.length / cols);
    const c = document.createElement('canvas'); c.width = cols * tw; c.height = rows * (th + 26);
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    for (let i = 0; i < shots.length; i++) {
      const img = new Image(); img.src = shots[i]; await img.decode();
      const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 26);
      g.drawImage(img, x, y + 26, tw - 4, th);
      g.fillStyle = '#c00'; g.font = 'bold 20px sans-serif'; g.fillText(${JSON.stringify(times)}[i].toFixed(2), x + 4, y + 20);
    }
    return c.toDataURL('image/jpeg', 0.85);
  })()`);
  save(`${name}${hook ? '-' + hook : ''}-sheet.jpg`, data);
  console.log(`sheet in ${WORK}`);
}

/** Contact sheets of both recordings and each voice file's speech, to find where things happen. */
async function probe(step) {
  for (const rec of ['rec1', 'rec2']) {
    const info = await session.evaluate(`(async () => {
      const v = document.createElement('video'); v.muted = true; v.src = '/media/${rec}.mp4';
      await new Promise((r, j) => { v.onloadeddata = r; v.onerror = () => j(new Error('load')); });
      const seek = (t) => new Promise((r) => { v.onseeked = r; v.currentTime = t; });
      const tw = 180, th = Math.round(tw * v.videoHeight / v.videoWidth), cols = 10, n = Math.floor(v.duration / ${step}) + 1, per = 40, sheets = [];
      for (let s = 0; s * per < n; s++) {
        const count = Math.min(per, n - s * per), rows = Math.ceil(count / cols);
        const c = document.createElement('canvas'); c.width = cols * tw; c.height = rows * (th + 22);
        const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
        for (let i = 0; i < count; i++) {
          const t = (s * per + i) * ${step};
          await seek(Math.min(t, v.duration - 0.05));
          const x = (i % cols) * tw, y = Math.floor(i / cols) * (th + 22);
          g.drawImage(v, x, y + 22, tw, th);
          g.fillStyle = '#c00'; g.font = 'bold 18px sans-serif'; g.fillText(t.toFixed(2), x + 4, y + 18);
        }
        sheets.push(c.toDataURL('image/jpeg', 0.8));
      }
      return { w: v.videoWidth, h: v.videoHeight, d: v.duration, sheets };
    })()`);
    info.sheets.forEach((d, i) => save(`probe-${rec}-${i}.jpg`, d));
    console.log(`${rec}: ${info.w}x${info.h}, ${info.d.toFixed(2)} s, ${info.sheets.length} sheet(s)`);
  }
  for (const voice of ['voice', 'hooks']) {
    const segs = await session.evaluate(`(async () => {
      const buf = await fetch('/media/${voice}.mp3').then((r) => r.arrayBuffer());
      const a = await new OfflineAudioContext(1, 48000, 48000).decodeAudioData(buf);
      const d = a.getChannelData(0), hop = Math.round(a.sampleRate / 100), on = [];
      for (let i = 0; i + hop <= d.length; i += hop) { let s = 0; for (let k = 0; k < hop; k++) s += d[i + k] * d[i + k]; on.push(20 * Math.log10(Math.sqrt(s / hop) + 1e-9) > -40); }
      const segs = []; let st = -1;
      on.forEach((v, i) => { if (v && st < 0) st = i; if (!v && st >= 0) { segs.push([st, i]); st = -1; } });
      if (st >= 0) segs.push([st, on.length]);
      const m = []; for (const s of segs) { const l = m.at(-1); if (l && s[0] - l[1] < 12) l[1] = s[1]; else m.push([...s]); }
      return a.duration.toFixed(2) + ' s: ' + m.map(([x, y]) => (x / 100).toFixed(2) + '–' + (y / 100).toFixed(2)).join('  ');
    })()`);
    console.log(`${voice}.mp3 ${segs}`);
  }
}

/** Frames side by side with a 100 px grid in recording pixels, to read tap and label positions. */
async function frames(items) {
  for (let i = 0; i < items.length; i += 2) {
    const pair = items.slice(i, i + 2);
    const data = await session.evaluate(`(async () => {
      const pair = ${JSON.stringify(pair)};
      const c = document.createElement('canvas'); c.width = 540 * pair.length + 10 * (pair.length - 1); c.height = 1200;
      const g = c.getContext('2d'); g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
      for (let k = 0; k < pair.length; k++) {
        const [rec, t] = pair[k];
        const v = document.createElement('video'); v.muted = true; v.src = '/media/' + rec + '.mp4';
        document.body.append(v);
        await new Promise((r) => (v.onloadeddata = r));
        await new Promise((r) => { v.onseeked = r; v.currentTime = Number(t); });
        await new Promise((r) => setTimeout(r, 80));
        const x0 = k * 550;
        g.drawImage(v, x0, 0, 540, 1200);
        v.remove();
        g.strokeStyle = 'rgba(255,200,0,0.5)'; g.lineWidth = 1; g.fillStyle = '#e0a000'; g.font = 'bold 12px sans-serif';
        for (let x = 100; x < 1080; x += 100) { g.beginPath(); g.moveTo(x0 + x / 2, 0); g.lineTo(x0 + x / 2, 1200); g.stroke(); g.fillText(x, x0 + x / 2 + 2, 12); }
        for (let y = 100; y < 2400; y += 100) { g.beginPath(); g.moveTo(x0, y / 2); g.lineTo(x0 + 540, y / 2); g.stroke(); g.fillText(y, x0 + 2, y / 2 - 2); }
        g.fillStyle = '#f0f'; g.font = 'bold 22px sans-serif'; g.fillText(rec + ' ' + t, x0 + 200, 1190);
      }
      return c.toDataURL('image/jpeg', 0.85);
    })()`);
    save(`frames-${pair.map((p) => p.join('_')).join('+')}.jpg`, data);
  }
  console.log(`frames in ${WORK}`);
}
