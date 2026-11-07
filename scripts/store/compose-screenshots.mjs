// Frames the raw phone screens (capture-screens.mjs) into the eight Google Play pictures, in every
// language: atlas plates on paper, phones at an angle, the body labelled like an anatomy atlas.
// Rendered by headless Edge from HTML, so the app's own fonts set every language.
//
//   node scripts/store/compose-screenshots.mjs [--lang en,ar] [--only 1,3]
//
// Writes assets/store/screenshots/<language>/0N-<name>.png, 1080x1920.

import { Buffer } from 'node:buffer';
import { mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { launch, sleep } from './cdp.mjs';
import { COPY, LANGUAGE_NAMES } from './copy.mjs';
import { C, FONT_FACES, ROMAN, ROOT, fileUrl as url, stacks } from './fonts.mjs';

const SCREENS = join(ROOT, 'assets', 'store', 'screens');
const OUT = join(ROOT, 'assets', 'store', 'screenshots');

const arg = (name) => {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
};
const languages = arg('lang')?.split(',') ?? Object.keys(COPY);
const only = arg('only')?.split(',').map(Number);

/** A phone showing one screen. `w` is its outer width in px. */
function phone(lang, shot, { w, x, y, rot = 0, z = 1, shadow = 1 }) {
  return `<div class="phone" style="width:${w}px;left:${x}px;top:${y}px;transform:rotate(${rot}deg);z-index:${z};--shadow:${shadow}">
    <img src="${url(join(SCREENS, lang, `${shot}.png`))}"></div>`;
}

/**
 * A label in the margin with a hairline to a point, like an atlas plate's: the name sits on a short
 * rule at the page's edge (left or right), and the line runs on from the rule's inner end.
 */
function label(text, { y, px, py, side = 'left', color = C.ink }) {
  const outer = side === 'left' ? 66 : 1014;
  const inner = side === 'left' ? 262 : 818;
  const anchor = side === 'left' ? 'start' : 'end';
  return `<svg class="lines" width="1080" height="1920">
    <text x="${outer}" y="${y - 12}" text-anchor="${anchor}" fill="${color}">${text}</text>
    <polyline points="${outer},${y} ${inner},${y} ${px},${py}" fill="none" stroke="${color}" stroke-width="2"/>
    <circle cx="${px}" cy="${py}" r="7" fill="${color}" stroke="#fff" stroke-width="3"/></svg>`;
}

/** A crop of a screen, enlarged, in a rounded card: [x, y, w, h] in the screen's 1080x1920 pixels. */
function zoom(lang, shot, [sx, sy, sw, sh], { x, y, w, rot = 0, border = C.ink }) {
  const scale = w / sw;
  return `<div class="zoom" style="left:${x}px;top:${y}px;width:${w}px;height:${sh * scale}px;transform:rotate(${rot}deg);border-color:${border}">
    <img src="${url(join(SCREENS, lang, `${shot}.png`))}" style="width:${1080 * scale}px;left:${-sx * scale}px;top:${-sy * scale}px"></div>`;
}

function chips(words, color, filled) {
  return `<div class="chips">${words.map((w) => `<span style="${filled ? `background:#fff;color:${color}` : `border-color:${color};color:${color}`}">${w}</span>`).join('')}</div>`;
}

/** The eight pictures: each returns its HTML body. */
const SLIDES = [
  // I. The body, labelled like an atlas plate.
  {
    name: 'body',
    color: C.crimson,
    render: (lang, t) => {
      // The body cut from the screen: x 240–840, y 140–1700 of the 1080x1920 picture.
      const s = 0.8;
      const left = 540 - 300 * s;
      const top = 630;
      const at = (fx, fy) => [left + (fx * 1080 - 240) * s, top + (fy * 1920 - 140) * s];
      const [dx, dy] = at(0.348, 0.245);
      const [px, py] = at(0.574, 0.266);
      const [ax, ay] = at(0.5, 0.354);
      const [bx, by] = at(0.318, 0.313);
      const [qx, qy] = at(0.574, 0.5625);
      const [tx2, ty2] = at(0.589, 0.729);
      return `
        <div class="head">${plate(1, C.crimson)}<h1 data-max="2">${t.slides[0].h}</h1><p>${t.slides[0].s}</p><div class="free">${chips(t.free, C.crimson, false)}</div></div>
        <div class="cut" style="left:${left}px;top:${top}px;width:${600 * s}px;height:${1560 * s}px">
          <img src="${url(join(SCREENS, lang, 'body.png'))}" style="left:${-240 * s}px;top:${-140 * s}px;width:${1080 * s}px"></div>
        ${label('Deltoideus', { y: dy - 40, px: dx, py: dy, side: 'left' })}
        ${label('Biceps brachii', { y: by + 90, px: bx, py: by, side: 'left' })}
        ${label('Tibialis anterior', { y: ty2 + 30, px: tx2 - 64, py: ty2, side: 'left' })}
        ${label('Pectoralis major', { y: py - 60, px, py, side: 'right' })}
        ${label('Rectus abdominis', { y: ay + 50, px: ax + 18, py: ay, side: 'right' })}
        ${label('Quadriceps', { y: qy + 20, px: qx, py: qy, side: 'right' })}`;
    },
  },
  // II. A muscle picked, and its exercises.
  {
    name: 'exercises',
    color: C.crimson,
    render: (lang, t) => `
      <div class="head">${plate(2, C.crimson)}<h1>${t.slides[1].h}</h1><p>${t.slides[1].s}</p></div>
      ${phone(lang, 'chest', { w: 560, x: 50, y: 640, rot: -6, z: 1 })}
      ${phone(lang, 'exercises', { w: 560, x: 470, y: 780, rot: 5, z: 2 })}`,
  },
  // III. One exercise, its pictures enlarged.
  {
    name: 'exercise',
    color: C.crimson,
    render: (lang, t) => `
      <div class="head">${plate(3, C.crimson)}<h1>${t.slides[2].h}</h1><p>${t.slides[2].s}</p></div>
      ${phone(lang, 'exercise', { w: 640, x: 340, y: 650, rot: 3, z: 1 })}
      ${zoom(lang, 'exercise', [40, 430, 1000, 520], { x: 40, y: 1120, w: 700, rot: -3, border: C.crimson })}`,
  },
  // IV. Inside the body: the heart, on a dark plate.
  {
    name: 'organs',
    color: '#e05a6a',
    dark: true,
    render: (lang, t) => `
      <div class="bleed"><img src="${url(join(SCREENS, lang, 'heart.png'))}"></div>
      <div class="head">${plate(4, '#f2a3ad')}<h1>${t.slides[3].h}</h1><p>${t.slides[3].s}</p></div>
      ${phone(lang, 'heart', { w: 600, x: 240, y: 760, rot: 0, z: 2, shadow: 2 })}`,
  },
  // V. A nutrient's richest foods.
  {
    name: 'nutrients',
    color: C.green,
    render: (lang, t) => `
      <div class="head">${plate(5, C.green)}<h1>${t.slides[4].h}</h1><p>${t.slides[4].s}</p></div>
      ${phone(lang, 'nutrient', { w: 540, x: 40, y: 700, rot: -5, z: 1 })}
      ${phone(lang, 'foods', { w: 560, x: 480, y: 800, rot: 4, z: 2 })}`,
  },
  // VI. The plan.
  {
    name: 'plan',
    color: C.crimson,
    render: (lang, t) => `
      <div class="head">${plate(6, C.crimson)}<h1>${t.slides[5].h}</h1><p>${t.slides[5].s}</p></div>
      ${phone(lang, 'train', { w: 640, x: 220, y: 700, rot: -3, z: 1 })}
      ${zoom(lang, 'train', [20, 440, 1040, 220], { x: 70, y: 1100, w: 940, rot: 2, border: C.crimson })}`,
  },
  // VII. Food and the journal.
  {
    name: 'tracking',
    color: C.green,
    render: (lang, t) => `
      <div class="head">${plate(7, C.green)}<h1>${t.slides[6].h}</h1><p>${t.slides[6].s}</p></div>
      ${phone(lang, 'eat', { w: 560, x: 40, y: 760, rot: -5, z: 2 })}
      ${phone(lang, 'journal', { w: 560, x: 480, y: 660, rot: 5, z: 1 })}`,
  },
  // VIII. Free, offline, no account, seven languages: on crimson.
  {
    name: 'free',
    color: '#ffffff',
    crimson: true,
    render: (lang, t) => `
      <div class="head">${plate(8, '#f3c9cf')}<h1>${t.slides[7].h}</h1><p>${t.slides[7].s}</p></div>
      <div class="langs">${LANGUAGE_NAMES.map((n) => `<span>${n}</span>`).join('')}</div>
      ${phone(lang, 'home', { w: 540, x: 50, y: 860, rot: -6, z: 2, shadow: 2 })}
      ${phone(lang, 'collection', { w: 540, x: 490, y: 800, rot: 6, z: 1, shadow: 2 })}`,
  },
];

function plate(n, color) {
  return `<div class="plate" style="color:${color}"><span class="rule"></span>Tab. ${ROMAN[n - 1]}<span class="rule"></span></div>`;
}

function page(lang, slide) {
  const t = COPY[lang];
  const rtl = lang === 'ar';
  const ja = lang === 'ja';
  const { head, body } = stacks(lang);
  const bg = slide.dark ? '#151413' : slide.crimson ? C.crimson : C.paper;
  const fg = slide.dark || slide.crimson ? '#ffffff' : C.ink;
  const sub = slide.dark ? '#d6d2cb' : slide.crimson ? '#f6dfe3' : C.muted;
  return `<!doctype html><html lang="${lang}" dir="${rtl ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><style>
${FONT_FACES}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1080px;height:1920px;overflow:hidden}
body{position:relative;background:${bg};color:${fg};font-family:${body}}
body::before{content:'';position:absolute;inset:0;pointer-events:none;
  background:${slide.dark || slide.crimson ? 'repeating-linear-gradient(135deg,rgba(255,255,255,.035) 0 2px,transparent 2px 14px)' : 'repeating-linear-gradient(135deg,rgba(107,78,31,.05) 0 2px,transparent 2px 14px),radial-gradient(120% 70% at 50% 0%,#fffdf8 0%,rgba(255,253,248,0) 70%)'}}
body::after{content:'';position:absolute;inset:26px;border:2px solid ${slide.dark || slide.crimson ? 'rgba(255,255,255,.35)' : 'rgba(26,26,24,.55)'};outline:1px solid ${slide.dark || slide.crimson ? 'rgba(255,255,255,.2)' : 'rgba(26,26,24,.3)'};outline-offset:8px;pointer-events:none;z-index:50}
.head{position:absolute;left:84px;right:84px;top:118px;text-align:center;z-index:20}
.plate{font:italic 400 34px 'Source Serif',serif;letter-spacing:2px;display:flex;align-items:center;justify-content:center;gap:22px;margin-bottom:26px;direction:ltr}
.plate .rule{display:block;width:90px;height:2px;background:currentColor;opacity:.7}
h1{font-family:${head};font-weight:700;font-size:${ja ? 76 : rtl ? 84 : 88}px;line-height:${rtl ? 1.35 : 1.08};letter-spacing:${ja ? '1px' : '-0.5px'};color:${fg};text-wrap:balance;word-break:${ja ? 'auto-phrase' : 'normal'}}
p{margin-top:26px;font-family:${body};font-size:${ja ? 36 : 40}px;line-height:1.38;color:${sub};text-wrap:balance;word-break:${ja ? 'auto-phrase' : 'normal'}}
.phone{position:absolute;border-radius:62px;padding:16px;background:linear-gradient(145deg,#2c2b2a,#0d0d0d);
  box-shadow:0 2px 0 1px #3a3937 inset,0 calc(var(--shadow)*40px) calc(var(--shadow)*80px) rgba(35,20,10,calc(.18 + var(--shadow)*.12)),0 10px 24px rgba(0,0,0,.18)}
.phone img{display:block;width:100%;border-radius:47px}
.zoom{position:absolute;overflow:hidden;border-radius:26px;border:5px solid;background:#fff;z-index:10;
  box-shadow:0 30px 70px rgba(35,20,10,.32),0 6px 16px rgba(0,0,0,.16)}
.zoom img{position:absolute;max-width:none}
.cut{position:absolute;overflow:hidden;
  -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 12%,#000 88%,transparent 100%),linear-gradient(180deg,transparent 0,#000 6%,#000 94%,transparent 100%);
  -webkit-mask-composite:source-in;mask-composite:intersect}
.free{margin-top:22px}
.free .chips span{font-size:28px;padding:8px 24px}
.cut img{position:absolute;max-width:none;mix-blend-mode:multiply}
.lines{position:absolute;left:0;top:0;z-index:15;overflow:visible;direction:ltr}
.lines text{font:italic 400 34px 'Source Serif',serif}
.foot{position:absolute;left:0;right:0;bottom:92px;z-index:20}
.chips{display:flex;justify-content:center;gap:18px;flex-wrap:wrap}
.chips span{font:600 34px ${body};padding:12px 30px;border:3px solid;border-radius:999px;background:${C.paper}}
.bleed{position:absolute;inset:0;overflow:hidden}
.bleed img{position:absolute;width:1700px;left:-310px;top:-60px;opacity:.42;filter:saturate(1.15) blur(1.5px)}
.bleed::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,#151413 0%,rgba(21,20,19,.8) 28%,rgba(21,20,19,.45) 45%,rgba(21,20,19,.7) 56%,#151413 64%)}
.langs{position:absolute;left:90px;right:90px;top:560px;display:flex;flex-wrap:wrap;justify-content:center;gap:14px 16px;z-index:20;direction:ltr}
.langs span{font:500 31px 'Jost','Plex Arabic','Yu Gothic',sans-serif;color:#fff;padding:8px 22px;border:2px solid rgba(255,255,255,.6);border-radius:999px}
</style></head><body>${slide.render(lang, t)}
<script>
document.fonts.ready.then(() => {
// Shrink the headline until it fits three lines, and the line under it two.
const h = document.querySelector('h1'), p = document.querySelector('.head p');
const lh = (el) => parseFloat(getComputedStyle(el).lineHeight);
while (h && h.getBoundingClientRect().height > lh(h) * (+h.dataset.max || 3) + 2) h.style.fontSize = (parseFloat(getComputedStyle(h).fontSize) - 2) + 'px';
while (p && p.getBoundingClientRect().height > lh(p) * 2 + 2) p.style.fontSize = (parseFloat(getComputedStyle(p).fontSize) - 1) + 'px';

document.body.dataset.ready = '1';
});
</script></body></html>`;
}

const work = mkdtempSync(join(tmpdir(), 'body-atlas-shots-'));
const { session, close } = await launch({ port: 9334 });
const { send, goto, waitFor, evaluate } = session;
await send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
try {
  for (const lang of languages) {
    const dir = join(OUT, lang);
    mkdirSync(dir, { recursive: true });
    for (const [i, slide] of SLIDES.entries()) {
      if (only && !only.includes(i + 1)) continue;
      const file = join(work, `${lang}-${i + 1}.html`);
      writeFileSync(file, page(lang, slide));
      await goto(url(file));
      await waitFor(`document.body.dataset.ready === '1' && document.fonts.status === 'loaded' && [...document.images].every((im) => im.complete)`);
      await evaluate('document.fonts.ready.then(() => true)');
      await sleep(200);
      const { data } = await send('Page.captureScreenshot', { format: 'png' });
      writeFileSync(join(dir, `0${i + 1}-${slide.name}.png`), Buffer.from(data, 'base64'));
      console.log(`${lang} ${i + 1} ${slide.name}`);
    }
  }
} finally {
  await close();
}
