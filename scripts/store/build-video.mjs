// Makes the Google Play promo video in every language: 1920x1080, 30 fps, about 45 seconds, H.264
// MP4 with no sound. The 3D body, from the chest to the heart (crop-recordings.mjs, or record-clip.mjs), then
// the app's screens (capture-screens.mjs) with the store words (copy.mjs), on the atlas paper.
//
//   node scripts/store/crop-recordings.mjs <recordings…>   (once; see that script)
//   node scripts/store/build-video.mjs [--lang en,ar] [--clip phone]
//
// Each language's layers are drawn as transparent pictures by Edge from HTML (the app's fonts, right
// to left for Arabic), then a page draws the video frame by frame on a canvas and encodes each frame
// with WebCodecs (into an MP4 by mp4-muxer): every frame exact, however slow the drawing (this
// computer draws on the processor, too slow to record the animation live without dropping frames).
// Writes assets/store/video/body-atlas-<language>.mp4. Upload each to YouTube (public or unlisted,
// ads off) and paste its link into that language's store listing.

import { Buffer } from 'node:buffer';
import { createReadStream, createWriteStream, existsSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, normalize } from 'node:path';
import sharp from 'sharp';
import { launch, sleep } from './cdp.mjs';
import { COPY } from './copy.mjs';
import { C, FONT_FACES, fileUrl, ROMAN, ROOT, stacks } from './fonts.mjs';

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const languages = arg('lang')?.split(',') ?? Object.keys(COPY);
/** Bits a second: 14 Mb/s for YouTube; `--bitrate 4000000 --suffix -preview` makes a small copy to look at. */
const BITRATE = Number(arg('bitrate') ?? 14000000);
const SUFFIX = arg('suffix') ?? '';

const W = 1920;
const H = 1080;
const FPS = 30;
const SCREENS = join(ROOT, 'assets', 'store', 'screens');
const FONTS = join(ROOT, 'node_modules', '@expo-google-fonts');
const MUXER = join(ROOT, 'node_modules', 'mp4-muxer', 'build');
/**
 * The 3D clip: `phone` (cut-panel.mjs, a recording of the app in a phone-shaped window), `desktop`
 * (crop-recordings.mjs, from screen recordings on a computer with a graphics
 * card: smooth) or `chest-to-heart` (record-clip.mjs, from a headless browser: choppier).
 */
const CLIP_NAME = arg('clip') ?? 'phone';
const CLIP = join(ROOT, 'assets', 'store', 'video', 'clips', CLIP_NAME);
/** Seconds into the clip it starts showing: the headless recording opens on a still body. */
const CLIP_OFFSET = CLIP_NAME === 'chest-to-heart' ? 1.8 : 0;

/**
 * Scenes: [start, end] in seconds; each fades in at its start and out at its end. The clip's part
 * takes as long as the clip, its words change where its second recording starts (parts.json), and
 * the screens follow it.
 */
function timeline() {
  const frames = JSON.parse(readFileSync(join(CLIP, 'frames.json'), 'utf8'));
  const length = frames.at(-1).t / 1000 + 1 / FPS - CLIP_OFFSET;
  const partsFile = join(CLIP, 'parts.json');
  const second = existsSync(partsFile) ? JSON.parse(readFileSync(partsFile, 'utf8'))[1] : undefined;
  const start = 3.0;
  const end = start + length + 0.3; // the last frame held a moment
  const switchAt = start + (second !== undefined ? second - CLIP_OFFSET : length * 0.6);
  const s = (a, b) => [a + end, b + end];
  const S = {
    intro: [0, 3.3],
    clip: [start, end],
    c1: [start, switchAt + 0.2],
    c4: [switchAt, end],
    // As they were after a 16.4-second clip part.
    s2: s(-0.3, 3.6), s3: s(3.3, 7.2), s5: s(6.9, 10.8), s6: s(10.5, 14.4), s7: s(14.1, 18.2), s8: s(17.8, 22.2), end: s(21.8, 26.8),
  };
  return { S, duration: S.end[1] };
}
const { S: SCENES, duration: DURATION } = timeline();
const OUT = join(ROOT, 'assets', 'store', 'video');
const ICON = join(ROOT, 'assets', 'store', 'play-icon-512.png');
const work = mkdtempSync(join(tmpdir(), 'body-atlas-video-'));

// The clip's phone: where its screen sits in the frame (left-to-right layout).
const CLIP_PHONE = { x: 1250, y: 120, w: 470 };
const BEZEL = 16;
const screenRect = (rtl) => {
  const w = CLIP_PHONE.w - BEZEL * 2;
  const h = Math.round((w * 1920) / 1080);
  const x = (rtl ? W - CLIP_PHONE.x - CLIP_PHONE.w : CLIP_PHONE.x) + BEZEL;
  return { x, y: CLIP_PHONE.y + BEZEL, w, h, r: 34 };
};

// --- A small server, so the canvas may read its pictures and the recording can be sent back ----

let received = null;
const server = createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (req.method === 'POST') {
    const out = join(OUT, `body-atlas-${path.slice(1)}${SUFFIX}.mp4`);
    req.pipe(createWriteStream(out)).on('finish', () => {
      res.end('ok');
      received?.(out);
    });
    return;
  }
  // The fonts too: a page served over http may not load them from file:// paths.
  const roots = { '/work/': work, '/screens/': SCREENS, '/icon/': dirname2(ICON), '/fonts/': FONTS, '/lib/': MUXER };
  const root = Object.keys(roots).find((r) => path.startsWith(r));
  const file = root && normalize(join(roots[root], path.slice(root.length)));
  if (!file || !file.startsWith(roots[root]) || !existsSync(file)) {
    res.statusCode = 404;
    res.end();
    return;
  }
  const types = { '.js': 'text/javascript', '.html': 'text/html; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.ttf': 'font/ttf' };
  res.setHeader('Content-Type', types[extname(file)] ?? 'application/octet-stream');
  createReadStream(file).pipe(res);
});
function dirname2(p) {
  return p.slice(0, Math.max(p.lastIndexOf('\\'), p.lastIndexOf('/')));
}
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const BASE = `http://127.0.0.1:${server.address().port}`;
const screen = (lang, shot) => `${BASE}/screens/${lang}/${shot}.png`;

// --- The clip, at 30 fps and the size it is shown ------------------------------------------------

async function prepareClip() {
  const frames = JSON.parse(readFileSync(join(CLIP, 'frames.json'), 'utf8'));
  const dir = join(work, 'clip');
  mkdirSync(dir, { recursive: true });
  const { w, h } = screenRect(false);
  const end = frames.at(-1).t;
  let n = 0;
  for (let t = 0; t <= end; t += 1000 / FPS) {
    // The last frame at or before t (the screencast only sends a frame when something changed).
    // (Times are whole milliseconds, so allow half of one: 67 ms is the frame at 66.67 ms.)
    let i = frames.findIndex((f) => f.t > t + 0.5) - 1;
    if (i < 0) i = frames.length - 1;
    await sharp(join(CLIP, frames[i].name)).resize(w * 2, h * 2).jpeg({ quality: 88 }).toFile(join(dir, `${String(n++).padStart(5, '0')}.jpg`));
  }
  return n;
}

// --- The layers, as transparent 1920x1080 pictures -----------------------------------------------

function layerPage(lang, content, { opaque = false } = {}) {
  const rtl = lang === 'ar';
  const { head, body } = stacks(lang);
  return `<!doctype html><html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
${FONT_FACES.replaceAll(fileUrl(FONTS), `${BASE}/fonts`)}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:${W}px;height:${H}px;overflow:hidden;background:${opaque ? C.paper : 'transparent'}}
body{position:relative;color:${C.ink};font-family:${body}}
.paper::before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(135deg,rgba(107,78,31,.05) 0 2px,transparent 2px 14px),radial-gradient(90% 90% at 30% 20%,#fffdf8 0%,rgba(255,253,248,0) 70%)}
.paper::after{content:'';position:absolute;inset:24px;border:2px solid rgba(26,26,24,.55);outline:1px solid rgba(26,26,24,.3);outline-offset:8px}
.text{position:absolute;top:0;bottom:0;${rtl ? 'right' : 'left'}:150px;width:760px;display:flex;flex-direction:column;justify-content:center;text-align:start}
.plate{font:italic 400 34px 'Source Serif',serif;display:flex;align-items:center;gap:20px;margin-bottom:24px;direction:ltr;${rtl ? 'justify-content:flex-end' : ''}}
.plate .rule{display:block;width:80px;height:2px;background:currentColor;opacity:.7}
h1{font-family:${head};font-weight:700;font-size:${lang === 'ja' ? 74 : rtl ? 80 : 88}px;line-height:${rtl ? 1.35 : 1.08};letter-spacing:${lang === 'ja' ? '1px' : '-0.5px'};text-wrap:balance;word-break:${lang === 'ja' ? 'auto-phrase' : 'normal'}}
p{margin-top:26px;font-size:${lang === 'ja' ? 36 : 40}px;line-height:1.4;color:${C.muted};text-wrap:balance;word-break:${lang === 'ja' ? 'auto-phrase' : 'normal'}}
.phone{position:absolute;border-radius:58px;padding:${BEZEL}px;background:linear-gradient(145deg,#2c2b2a,#0d0d0d);
  box-shadow:0 2px 0 1px #3a3937 inset,0 40px 80px rgba(35,20,10,.3),0 10px 24px rgba(0,0,0,.18)}
.phone img{display:block;width:100%;border-radius:42px}
.bezel{position:absolute;border-radius:50px;border:${BEZEL}px solid #161616;box-shadow:0 0 0 2px #2c2b2a,0 40px 80px rgba(35,20,10,.3)}
.zoom{position:absolute;overflow:hidden;border-radius:24px;border:5px solid;background:#fff;box-shadow:0 30px 70px rgba(35,20,10,.32)}
.zoom img{position:absolute;max-width:none}
.end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.end img{width:200px;height:200px;border-radius:44px;box-shadow:0 24px 60px rgba(35,20,10,.3)}
.end h1{margin-top:44px;font-family:'Source Serif',serif;font-size:96px}
.end .cta{margin-top:30px;font:600 44px ${body};color:#fff;background:${C.crimson};padding:16px 46px;border-radius:999px}
.chips{display:flex;gap:16px;justify-content:center;margin-top:34px}
.chips span{font:600 32px ${body};color:${C.crimson};border:3px solid ${C.crimson};padding:8px 26px;border-radius:999px}
.mark{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center}
.mark h1{font-family:'Source Serif',serif;font-size:150px;letter-spacing:-1px}
.mark .plate{justify-content:center;color:${C.crimson}}
.mark p{max-width:1100px}
</style></head><body class="${opaque ? 'paper' : ''}">${content}
<script>
document.fonts.ready.then(() => {
const h = document.querySelector('.text h1'), p = document.querySelector('.text p');
const lh = (el) => parseFloat(getComputedStyle(el).lineHeight);
while (h && h.getBoundingClientRect().height > lh(h) * 3 + 2) h.style.fontSize = (parseFloat(getComputedStyle(h).fontSize) - 2) + 'px';

document.body.dataset.ready = '1';
});
</script></body></html>`;
}

const plate = (n, color) => `<div class="plate" style="color:${color}"><span class="rule"></span>Tab. ${ROMAN[n - 1]}<span class="rule"></span></div>`;
const textBlock = (n, color, slide) => `<div class="text">${plate(n, color)}<h1>${slide.h}</h1><p>${slide.s}</p></div>`;

/** Art on the side away from the text: x is for the left-to-right layout and is mirrored for Arabic. */
function phoneAt(lang, shot, { x, y, w, rot = 0 }) {
  const rtl = lang === 'ar';
  const left = rtl ? W - x - w : x;
  return `<div class="phone" style="left:${left}px;top:${y}px;width:${w}px;transform:rotate(${rtl ? -rot : rot}deg)"><img src="${screen(lang, shot)}"></div>`;
}
function zoomAt(lang, shot, [sx, sy, sw, sh], { x, y, w, rot = 0, border }) {
  const rtl = lang === 'ar';
  const left = rtl ? W - x - w : x;
  const s = w / sw;
  return `<div class="zoom" style="left:${left}px;top:${y}px;width:${w}px;height:${sh * s}px;transform:rotate(${rtl ? -rot : rot}deg);border-color:${border}">
    <img src="${screen(lang, shot)}" style="width:${1080 * s}px;left:${-sx * s}px;top:${-sy * s}px"></div>`;
}

function layers(lang) {
  const t = COPY[lang];
  const s = t.slides;
  const rtl = lang === 'ar';
  const scr = screenRect(rtl);
  return {
    bg: { html: '', opaque: true },
    intro: { html: `<div class="mark">${plate(1, C.crimson)}<h1>Body Atlas</h1><p>${s[0].s}</p></div>` },
    clipBezel: {
      html: `<div class="bezel" style="left:${scr.x - BEZEL}px;top:${scr.y - BEZEL}px;width:${scr.w + BEZEL * 2}px;height:${scr.h + BEZEL * 2}px"></div>`,
    },
    t1: { html: textBlock(1, C.crimson, s[0]) },
    t4: { html: textBlock(2, C.crimson, s[3]) },
    t2: { html: textBlock(3, C.crimson, s[1]) },
    a2: { html: phoneAt(lang, 'chest', { x: 1010, y: 110, w: 420, rot: -6 }) + phoneAt(lang, 'exercises', { x: 1350, y: 170, w: 420, rot: 5 }) },
    t3: { html: textBlock(4, C.crimson, s[2]) },
    a3: {
      html:
        phoneAt(lang, 'exercise', { x: 1230, y: 90, w: 470, rot: 3 }) +
        zoomAt(lang, 'exercise', [40, 430, 1000, 520], { x: 960, y: 500, w: 560, rot: -3, border: C.crimson }),
    },
    t5: { html: textBlock(5, C.green, s[4]) },
    a5: { html: phoneAt(lang, 'nutrient', { x: 1010, y: 110, w: 420, rot: -5 }) + phoneAt(lang, 'foods', { x: 1350, y: 170, w: 420, rot: 4 }) },
    t6: { html: textBlock(6, C.crimson, s[5]) },
    a6: {
      html:
        phoneAt(lang, 'train', { x: 1200, y: 100, w: 470, rot: -3 }) +
        zoomAt(lang, 'train', [20, 440, 1040, 220], { x: 950, y: 540, w: 800, rot: 2, border: C.crimson }),
    },
    t7: { html: textBlock(7, C.green, s[6]) },
    a7: { html: phoneAt(lang, 'eat', { x: 1010, y: 160, w: 420, rot: -5 }) + phoneAt(lang, 'journal', { x: 1350, y: 100, w: 420, rot: 5 }) },
    // The themes: the home in five of them, fanned out like cards, the middle one on top.
    t8: { html: textBlock(8, C.crimson, t.video.themes) },
    a8: {
      html: [
        ['sunset', 900, 330, -12],
        ['aurora', 1500, 330, 12],
        ['ocean', 1050, 270, -6],
        ['sakura', 1350, 270, 6],
        ['neon', 1200, 240, 0],
      ]
        .map(([theme, x, y, rot]) => phoneAt(lang, `theme-${theme}`, { x, y, w: 320, rot }))
        .join(''),
    },
    end: {
      html: `<div class="end"><img src="${BASE}/icon/play-icon-512.png"><h1>Body Atlas</h1>
        <div class="chips">${t.free.map((f) => `<span>${f}</span>`).join('')}</div><div class="cta">${t.video.cta}</div></div>`,
    },
  };
}

// --- The animation page -----------------------------------------------------------------------------

function playerPage(lang, frameCount) {
  const rtl = lang === 'ar';
  const scr = screenRect(rtl);
  const dir = rtl ? -1 : 1;
  return `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:#000}canvas{display:block}</style></head><body>
<canvas id="c" width="${W}" height="${H}"></canvas>
<script src="/lib/mp4-muxer.js"></script>
<script>
const W = ${W}, H = ${H}, FPS = ${FPS}, DIR = ${dir};
const SCR = ${JSON.stringify(scr)};
const FRAMES = ${frameCount};
const L = {};
const names = ${JSON.stringify(Object.keys(layers(lang)))};
const load = (src) => new Promise((ok, fail) => { const im = new Image(); im.onload = () => ok(im); im.onerror = fail; im.src = src; });
const ease = (x) => x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3);
const fade = (t, a, b, d = 0.45) => Math.min(ease((t - a) / d), ease((b - t) / d));

// Scenes: [start, end] in seconds (see timeline()).
const S = ${JSON.stringify(SCENES)};
const DURATION = ${DURATION};
const CLIP_OFFSET = ${CLIP_OFFSET};

// The clip's frames, loaded a little ahead and let go behind; each one waited for, never skipped.
const clipCache = new Map();
function clipFrame(i) {
  i = Math.max(0, Math.min(FRAMES - 1, i));
  for (let k = i; k < Math.min(FRAMES, i + 12); k++) {
    if (!clipCache.has(k)) clipCache.set(k, fetch('/work/clip/' + String(k).padStart(5, '0') + '.jpg').then((r) => r.blob()).then(createImageBitmap));
  }
  for (const [k, p] of clipCache) if (k < i - 1) { p.then((b) => b.close()); clipCache.delete(k); }
  return clipCache.get(i);
}

function layer(ctx, name, alpha, dx = 0, dy = 0, scale = 1) {
  if (alpha <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(W / 2 + dx, H / 2 + dy);
  ctx.scale(scale, scale);
  ctx.drawImage(L[name], -W / 2, -H / 2);
  ctx.restore();
}

function draw(ctx, t, f) {
  ctx.globalAlpha = 1;
  ctx.drawImage(L.bg, 0, 0);
  // Intro: the name, growing slightly.
  layer(ctx, 'intro', fade(t, ...S.intro), 0, 0, 0.97 + 0.03 * ease(t / 3.3));
  // The 3D flight in its phone, with two lines of text in turn.
  const ca = fade(t, ...S.clip);
  if (ca > 0) {
    const rise = (1 - ease((t - S.clip[0]) / 0.7)) * 60;
    ctx.save();
    ctx.globalAlpha = ca;
    ctx.translate(0, rise);
    ctx.beginPath();
    ctx.roundRect(SCR.x, SCR.y, SCR.w, SCR.h, SCR.r);
    ctx.clip();
    ctx.fillStyle = '#fbfaf6';
    ctx.fillRect(SCR.x, SCR.y, SCR.w, SCR.h);
    if (f) ctx.drawImage(f, SCR.x, SCR.y, SCR.w, SCR.h);
    ctx.restore();
    layer(ctx, 'clipBezel', ca, 0, rise);
  }
  for (const [name, key] of [['t1', 'c1'], ['t4', 'c4']]) {
    const [a, b] = S[key];
    layer(ctx, name, fade(t, a, b), 0, (1 - ease((t - a) / 0.6)) * 40);
  }
  // The screens: text rises in, phones slide in from their side and drift.
  for (const n of [2, 3, 5, 6, 7, 8]) {
    const [a, b] = S['s' + n];
    const al = fade(t, a, b);
    if (al <= 0) continue;
    const p = (t - a) / (b - a);
    layer(ctx, 'a' + n, al, DIR * (1 - ease((t - a) / 0.7)) * 140 - DIR * p * 18, 0, 1 + p * 0.025);
    layer(ctx, 't' + n, al, 0, (1 - ease((t - a) / 0.6)) * 40);
  }
  // The end card.
  layer(ctx, 'end', fade(t, S.end[0], S.end[1] + 5, 0.6), 0, 0, 0.96 + 0.04 * ease((t - S.end[0]) / 1.2));
}

(async () => {
  console.log('start');
  for (const n of names) L[n] = await load('/work/${lang}-' + n + '.png');
  console.log('layers');
  const canvas = document.getElementById('c');
  const ctx = canvas.getContext('2d', { willReadFrequently: false });
  const muxer = new Mp4Muxer.Muxer({
    target: new Mp4Muxer.ArrayBufferTarget(),
    video: { codec: 'avc', width: W, height: H, frameRate: FPS },
    fastStart: 'in-memory',
  });
  let failed = null;
  const encoder = new VideoEncoder({ output: (chunk, meta) => muxer.addVideoChunk(chunk, meta), error: (e) => (failed = e) });
  encoder.configure({ codec: 'avc1.640028', width: W, height: H, bitrate: ${BITRATE}, framerate: FPS, avc: { format: 'avc' } });
  const total = Math.ceil(DURATION * FPS);
  console.log('encoding ' + total + ' frames');
  for (let n = 0; n < total; n++) {
    if (failed) throw failed;
    const t = n / FPS;
    // The clip's own frame for this moment, waited for.
    const clip = fade(t, ...S.clip) > 0 ? await clipFrame(Math.round((t - S.clip[0] + CLIP_OFFSET) * FPS)) : null;
    draw(ctx, t, clip);
    const frame = new VideoFrame(canvas, { timestamp: Math.round((n * 1e6) / FPS), duration: Math.round(1e6 / FPS) });
    encoder.encode(frame, { keyFrame: n % (FPS * 2) === 0 });
    frame.close();
    while (encoder.encodeQueueSize > 4) await new Promise((r) => setTimeout(r, 5));
    if (n % 150 === 0) console.log('frame ' + n + ' / ' + total);
  }
  await encoder.flush();
  if (failed) throw failed;
  muxer.finalize();
  await fetch('/${lang}', { method: 'POST', body: new Blob([muxer.target.buffer], { type: 'video/mp4' }) });
  document.title = 'done';
})().catch((e) => { document.title = 'error: ' + e; });
</script></body></html>`;
}

// --- Run ------------------------------------------------------------------------------------------------

mkdirSync(OUT, { recursive: true });
console.log('preparing the clip…');
const frameCount = await prepareClip();
const { session, close } = await launch({ port: 9338 });
const { send, goto, waitFor, evaluate } = session;
await send('Page.bringToFront');
await send('Emulation.setFocusEmulationEnabled', { enabled: true });
session.on('Runtime.consoleAPICalled', (e) => console.log('  page:', e.args.map((a) => a.value ?? a.description).join(' ')));session.on('Runtime.exceptionThrown', (e) => console.log('  page error:', e.exceptionDetails.exception?.description ?? e.exceptionDetails.text));
try {
  for (const lang of languages) {
    // Layers.
    await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile: false });
    await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
    for (const [name, { html, opaque }] of Object.entries(layers(lang))) {
      writeFileSync(join(work, `${lang}-${name}.html`), layerPage(lang, html, { opaque }));
      await goto(`${BASE}/work/${lang}-${name}.html`);
      await waitFor(`document.body.dataset.ready === '1' && document.fonts.status === 'loaded' && [...document.images].every((im) => im.complete)`);
      await evaluate('document.fonts.ready.then(() => true)');
      // Now and then the headless browser hands back a picture taken mid-draw (all transparent, or
      // tiled): keep taking it until two in a row match and something is on them.
      let png;
      let previous = null;
      for (let attempt = 0; ; attempt++) {
        await sleep(150 + attempt * 300);
        const { data } = await send('Page.captureScreenshot', { format: 'png', fromSurface: true, captureBeyondViewport: false });
        png = Buffer.from(data, 'base64');
        const { channels } = await sharp(png).stats();
        const drawn = channels.length < 4 || channels[3].max > 0;
        if (drawn && previous?.equals(png)) break;
        previous = png;
        if (attempt === 8) throw new Error(`${lang}-${name}: no steady picture of the layer`);
      }
      writeFileSync(join(work, `${lang}-${name}.png`), png);
    }
    await send('Emulation.setDefaultBackgroundColorOverride', {});
    // The animation, drawn and encoded frame by frame.
    console.log(`${lang}: encoding…`);
    writeFileSync(join(work, `${lang}-player.html`), playerPage(lang, frameCount));
    const saved = new Promise((resolve) => (received = resolve));
    await goto(`${BASE}/work/${lang}-player.html`);
    const ok = await waitFor(`document.title === 'done' || document.title.startsWith('error')`, 1200000);
    const title = await evaluate('document.title');
    if (!ok || title !== 'done') throw new Error(`${lang}: ${title || 'timed out'}`);
    console.log(`${lang}: ${await saved}`);
  }
} finally {
  await close();
  server.close();
}
