// Atlas reel runtime: draws a reel at any moment t. Everything on screen is a pure function of t
// (only video decoding is not), so the live preview, stills, the checks and the frame-exact export
// all show the same frame.
//
//   /?mode=play          live preview with the voice (click to play, scrub bar below)
//   /?mode=render        driven by the exporter: window.reel.renderAt(t), window.reel.lint()
//
// Layout (1080 x 1920): a header (plate number + title) above a 9:16 plate that holds the footage;
// data parts rise inside the plate or overlap its edge; the end card is centred on the frame.

import { buildParts } from './parts.js';
import { lintFrame } from './lint.js';

export const W = 1080;
export const H = 1920;
/** Where the platforms leave text alone: 90 px left, 160 px right, 220 px top, 420 px bottom. */
// The owner found 220 px of bare paper above the header too much (2026-11-16, "make the video a
// bit higher … for every future reel"): the header now starts at 150 and the plate follows it.
export const SAFE = { l: 90, r: 920, t: 140, b: 1500 };
/** Top of the header (plate number + title); the plate sits 132 px under it. */
export const HEADER_TOP = 150;
/** The 9:16 plate. Centred on the frame (x 540), so its margins are equal. */
export const PLATE = { x: 130, y: HEADER_TOP + 132, w: 820, h: 1458 };
export const COLORS = {
  paper: '#f2f1ec', white: '#ffffff', ink: '#1a1a18', hairline: '#e3e1da', muted: '#5e5d57',
  crimson: '#9e1b32', green: '#1f6b45', sepia: '#6b4e1f', crimsonWash: '#f6e7ea', greenWash: '#e4f0e9',
};
const ENTER = { cut: 0, dissolve: 0.4, wipe: 0.6, iris: 0.65, scan: 0.7 };

// ---------------------------------------------------------------- helpers shared by every part
export const E = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : 1 - Math.pow(1 - x, 3));
export const IO = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
export const BACK = (x) => {
  if (x <= 0) return 0;
  if (x >= 1) return 1;
  const c1 = 1.2, c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
export const seg = (t, a, b) => (t <= a ? 0 : t >= b ? 1 : (t - a) / (b - a));
export const lerp = (a, b, k) => a + (b - a) * k;
export const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const r2 = (n) => Math.round(n * 100) / 100;
export const fmt = (n) => Math.round(n).toLocaleString('en-US');
export const tone = (name) => COLORS[name] ?? name ?? COLORS.ink;
export const roman = (n) => ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'][n] ?? String(n);

/** A DOM element with inline styles; `attrs` may hold dataset entries as data-*. */
export function el(tag, style = {}, parent = null, attrs = {}) {
  const node = document.createElement(tag);
  Object.assign(node.style, style);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'text') node.textContent = v;
    else node.setAttribute(k, v);
  }
  if (parent) parent.appendChild(node);
  return node;
}
export function svg(tag, attrs = {}, parent = null) {
  const node = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'style') Object.assign(node.style, v);
    else node.setAttribute(k, v);
  }
  if (parent) parent.appendChild(node);
  return node;
}
/** Sets a style only when it changed (cheap per-frame updates). */
export function set(node, prop, value) {
  const v = String(value);
  if (node.__s?.[prop] === v) return;
  (node.__s ??= {})[prop] = v;
  node.style[prop] = v;
}

// ---------------------------------------------------------------- the plate and its shots
function interpolateKeys(keys, x) {
  if (x <= keys[0][0]) return keys[0].slice(1);
  for (let i = 1; i < keys.length; i++) {
    if (x <= keys[i][0]) {
      const a = keys[i - 1], b = keys[i], k = IO((x - a[0]) / (b[0] - a[0]));
      return a.slice(1).map((v, j) => lerp(v, b[j + 1], k));
    }
  }
  return keys[keys.length - 1].slice(1);
}
/** A point that may move with the footage: [x, y] or [[sourceTime, x, y], ...]. */
export function pointAt(point, src) {
  if (!point) return null;
  if (typeof point[0] === 'number') return point;
  if (point.length === 1) return point[0].slice(1);
  // linear between keys in source time (the footage moves at its own pace)
  if (src <= point[0][0]) return point[0].slice(1);
  for (let i = 1; i < point.length; i++) {
    if (src <= point[i][0]) {
      const a = point[i - 1], b = point[i], k = (src - a[0]) / (b[0] - a[0]);
      return [lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
    }
  }
  return point[point.length - 1].slice(1);
}

function buildPlate(ctx) {
  const { spec, stage } = ctx;
  const P = PLATE;
  // registration marks just outside the plate's corners
  const mark = (x, y, sides) => el('div', { position: 'absolute', left: `${x}px`, top: `${y}px`, width: '30px', height: '30px', ...Object.fromEntries(sides.map((s) => [`border${s}`, `2px solid ${COLORS.ink}`])) }, stage, { 'data-deco': '1' });
  mark(P.x - 22, P.y - 22, ['Left', 'Top']);
  mark(P.x + P.w - 8, P.y - 22, ['Right', 'Top']);
  mark(P.x - 22, P.y + P.h - 8, ['Left', 'Bottom']);
  mark(P.x + P.w - 8, P.y + P.h - 8, ['Right', 'Bottom']);

  const frame = el('div', { position: 'absolute', left: `${P.x}px`, top: `${P.y}px`, width: `${P.w}px`, height: `${P.h}px`, overflow: 'hidden', background: COLORS.white, borderRadius: '10px', outline: `2px solid ${COLORS.ink}` }, stage, { 'data-plate': '1' });
  // layers: footage (its own stacking context, so shot z-indexes stay inside it), transition
  // hairlines, then everything drawn over the footage (keys, panels)
  const media = el('div', { position: 'absolute', left: '0', top: '0', width: `${P.w}px`, height: `${P.h}px`, zIndex: '0' }, frame);
  const vLine = el('div', { position: 'absolute', top: '0', width: '2px', height: `${P.h}px`, background: COLORS.ink, display: 'none', zIndex: '1' }, frame);
  const hLine = el('div', { position: 'absolute', left: '0', height: '2px', width: `${P.w}px`, background: COLORS.ink, display: 'none', zIndex: '1' }, frame);
  const over = el('div', { position: 'absolute', left: '0', top: '0', width: `${P.w}px`, height: `${P.h}px`, zIndex: '2' }, frame);
  const lines = svg('svg', { width: P.w, height: P.h, style: { position: 'absolute', left: '0', top: '0', overflow: 'visible', pointerEvents: 'none' } }, over);
  ctx.plate = { frame, media, over, lines, vLine, hLine };

  const shots = [...spec.shots].sort((a, b) => a.start - b.start);
  shots.forEach((s, i) => {
    const next = shots[i + 1];
    s.index = i;
    s.enterDur = ENTER[s.enter ?? 'cut'] ?? 0;
    s.end ??= next ? next.start : spec.duration;
    s.visibleUntil = next ? next.start + (ENTER[next.enter ?? 'cut'] ?? 0) + 0.02 : spec.duration + 1;
    const m = spec.media[s.media];
    if (!m) throw new Error(`shot ${s.id}: no media "${s.media}"`);
    s.m = m;
    const crop = m.crop ?? { x: 0, y: 0, w: m.width, h: m.height };
    const k = Math.max(W / crop.w, H / crop.h);
    s.fit = { crop, k, ox: (crop.w * k - W) / 2, oy: (crop.h * k - H) / 2 };
    s.wrap = el('div', { position: 'absolute', left: '0', top: '0', width: `${P.w}px`, height: `${P.h}px`, overflow: 'hidden', zIndex: String(i + 1), display: 'none' }, media, { 'data-footage': '1' });
    const tag = m.type === 'image' ? 'img' : 'video';
    s.node = el(tag, { position: 'absolute', left: '0', top: '0', width: `${m.width}px`, height: `${m.height}px`, transformOrigin: '0 0', maxWidth: 'none' }, s.wrap, { src: m.url, alt: '' });
    // never show what the crop cut away (an app toolbar), even where a panel lets the camera sit
    // low and the plate would otherwise reach past the crop's edge (eye reel, 2026-11-16)
    if (m.crop) s.node.style.clipPath = `inset(${crop.y}px ${m.width - crop.x - crop.w}px ${m.height - crop.y - crop.h}px ${crop.x}px)`;
    if (tag === 'video') {
      s.node.muted = true;
      s.node.playsInline = true;
      s.node.preload = 'auto';
      ctx.videos.push(s);
    } else {
      ctx.images.push(s.node);
    }
  });
  ctx.shots = shots;
}

/** Source time of a shot at reel time t (frozen at `hold`, never past the media's end). */
function srcTime(s, t) {
  let src = s.from + (clamp(t, s.start, s.end) - s.start) * (s.rate ?? 1);
  if (s.hold != null) src = Math.min(src, s.hold);
  return Math.min(src, (s.m.duration ?? 1e9) - 0.04);
}

/**
 * The camera on a shot at time t: [cx, cy, zoom] in the shot's 1080 x 1920 frame. Keys if the
 * spec gives them, else a slow drift. While a panel covers the lower plate, the camera lifts the
 * shot's focus into the free area above it, moving a little before the panel arrives.
 */
function cameraAt(ctx, s, t) {
  const base = s.cam ? interpolateKeys(s.cam, t) : [540, 960, 1 + 0.035 * seg(t, s.start, s.visibleUntil)];
  let [cx, cy, z] = base;
  let bottom = PLATE.h;
  if (s.focus) {
    let best = null, bestB = 0;
    for (const room of ctx.rooms) {
      if (room.until < s.start + 0.05 || room.at > s.visibleUntil) continue; // a panel from another shot
      const b = IO(seg(t, room.at - 0.3, room.at + 0.35)) * (1 - IO(seg(t, room.until - 0.05, room.until + 0.45)));
      if (b > bestB) { bestB = b; best = room; }
    }
    if (best && bestB > 0) {
      const [fx, fy] = pointAt(s.focus, srcTime(s, t));
      const zr = Math.max(z, best.zoom ?? 1.1);
      const sr = (PLATE.w / W) * zr;
      const cyr = fy + (PLATE.h / 2 - best.top / 2) / sr;
      const cxr = lerp(cx, fx, 0.35);
      cx = lerp(cx, cxr, bestB);
      cy = lerp(cy, cyr, bestB);
      z = lerp(z, zr, bestB);
      bottom = lerp(PLATE.h, best.top, bestB);
    }
  }
  // keep the footage covering the plate (and, with a panel, everything above it)
  const sc = (PLATE.w / W) * z;
  const minX = PLATE.w / 2 / sc, maxX = W - PLATE.w / 2 / sc;
  cx = minX > maxX ? W / 2 : clamp(cx, minX, maxX);
  const minY = PLATE.h / 2 / sc, maxY = H - (bottom - PLATE.h / 2) / sc;
  cy = minY > maxY ? minY : clamp(cy, minY, maxY);
  return [cx, cy, z];
}

/** Plate coordinates of a point in a shot's frame at time t. */
function mapPoint(ctx, s, vx, vy, t) {
  const [cx, cy, z] = cameraAt(ctx, s, t);
  const sc = (PLATE.w / W) * z;
  return [PLATE.w / 2 + (vx - cx) * sc, PLATE.h / 2 + (vy - cy) * sc];
}

function updatePlate(ctx, t) {
  const { vLine, hLine } = ctx.plate;
  let wipeX = null, scanY = null;
  for (const s of ctx.shots) {
    const visible = t >= s.start && t < s.visibleUntil;
    set(s.wrap, 'display', visible ? 'block' : 'none');
    if (!visible) continue;
    const [cx, cy, z] = cameraAt(ctx, s, t);
    const sc = (PLATE.w / W) * z;
    const { crop, k, ox, oy } = s.fit;
    const S = k * sc;
    const tx = PLATE.w / 2 - (crop.x * k + ox + cx) * sc;
    const ty = PLATE.h / 2 - (crop.y * k + oy + cy) * sc;
    set(s.node, 'transform', `translate(${r2(tx)}px, ${r2(ty)}px) scale(${Math.round(S * 100000) / 100000})`);
    const p = s.enterDur ? IO(seg(t, s.start, s.start + s.enterDur)) : 1;
    let clip = 'none', opacity = 1;
    if (p < 1) {
      if (s.enter === 'dissolve') opacity = p;
      else if (s.enter === 'wipe') { clip = `inset(0 ${r2((1 - p) * 100)}% 0 0)`; wipeX = p * PLATE.w; }
      else if (s.enter === 'scan') { clip = `inset(0 0 ${r2((1 - p) * 100)}% 0)`; scanY = p * PLATE.h; }
      else if (s.enter === 'iris') {
        const f = s.focus ? mapPoint(ctx, s, ...pointAt(s.focus, srcTime(s, t)), t) : [PLATE.w / 2, PLATE.h / 2];
        clip = `circle(${r2(p * Math.hypot(PLATE.w, PLATE.h))}px at ${r2(f[0])}px ${r2(f[1])}px)`;
      }
    }
    set(s.wrap, 'opacity', opacity);
    set(s.wrap, 'clipPath', clip);
  }
  set(vLine, 'display', wipeX == null ? 'none' : 'block');
  if (wipeX != null) set(vLine, 'left', `${r2(wipeX - 1)}px`);
  set(hLine, 'display', scanY == null ? 'none' : 'block');
  if (scanY != null) set(hLine, 'top', `${r2(scanY - 1)}px`);
}

// ---------------------------------------------------------------- video timing
async function seekAll(ctx, t) {
  const waits = [];
  for (const s of ctx.videos) {
    if (!(t >= s.start && t < s.visibleUntil)) continue;
    const v = s.node;
    const want = srcTime(s, t);
    if (v.readyState < 2) waits.push(new Promise((r) => v.addEventListener('loadeddata', r, { once: true })));
    if (Math.abs(v.currentTime - want) > 0.0005) {
      waits.push(new Promise((r) => {
        const done = () => { clearTimeout(timer); r(); };
        const timer = setTimeout(done, 4000);
        v.addEventListener('seeked', done, { once: true });
      }));
      v.currentTime = want;
    }
  }
  await Promise.all(waits);
}

function syncPlaying(ctx, t, playing) {
  for (const s of ctx.videos) {
    const v = s.node;
    if (v.readyState < 1) continue;
    const visible = t >= s.start && t < s.visibleUntil;
    const want = srcTime(s, t);
    const frozen = s.hold != null && want >= s.hold - 0.01;
    if (visible && playing && !frozen && t < s.end) {
      if (v.playbackRate !== (s.rate ?? 1)) v.playbackRate = s.rate ?? 1;
      if (v.paused) v.play().catch(() => {});
      if (!v.seeking && Math.abs(v.currentTime - want) > 0.15) v.currentTime = want;
    } else {
      if (!v.paused) v.pause();
      const target = t < s.start ? s.from : want;
      if (!v.seeking && Math.abs(v.currentTime - target) > 0.04) v.currentTime = target;
    }
  }
}

// ---------------------------------------------------------------- start
async function main() {
  const params = new URLSearchParams(location.search);
  const mode = params.get('mode') ?? 'play';
  const spec = await fetch(`/spec.json?${Date.now()}`).then((r) => r.json());
  document.title = spec.title ?? spec.id;
  if (mode !== 'play') document.body.classList.add('render');
  const stage = document.getElementById('stage');
  const ctx = {
    spec, mode, stage, t: 0, videos: [], images: [], rooms: [],
    words: spec.voice?.words ?? [],
    srcTime, pointAt,
    cameraAt: (s, t) => cameraAt(ctx, s, t),
    map: (s, x, y, t) => mapPoint(ctx, s, x, y, t),
    shotAt: (t) => [...ctx.shots].reverse().find((s) => t >= s.start && t < s.visibleUntil) ?? ctx.shots[0],
    shotById: (id) => ctx.shots.find((s) => s.id === id),
  };
  // panels make room in the plate; the camera needs to know before anything is drawn
  for (const b of spec.beats ?? []) if (b.type === 'panel') ctx.rooms.push({ at: b.at, until: b.until, top: b.top, zoom: b.roomZoom });
  buildPlate(ctx);
  const parts = buildParts(ctx);
  const draw = (t) => {
    ctx.t = t;
    updatePlate(ctx, t);
    for (const p of parts) p.update(t);
  };

  await document.fonts.ready;
  await Promise.all(ctx.images.map((i) => i.decode().catch(() => {})));

  window.reel = {
    duration: spec.duration,
    spec,
    async renderAt(t) {
      draw(t);
      await seekAll(ctx, t);
      await Promise.all([...stage.querySelectorAll('img')].filter((i) => !i.complete).map((i) => i.decode().catch(() => {})));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      return true;
    },
    lint: () => lintFrame(ctx),
  };

  if (mode === 'play') startPlayer(ctx, draw);
  else draw(Number(params.get('t') ?? 0));
  document.body.dataset.ready = '1';
}

function startPlayer(ctx, draw) {
  const viewport = document.getElementById('viewport');
  const stage = ctx.stage;
  const bar = el('div', {}, viewport, { id: 'controls' });
  const btn = el('button', {}, bar, { text: 'Play with voice' });
  const range = el('input', {}, bar, { type: 'range', min: '0', max: String(ctx.spec.duration), step: '0.01', value: '0' });
  const out = el('output', {}, bar, { text: '0.00 s' });
  const audio = ctx.spec.voice?.url ? el('audio', {}, viewport, { src: ctx.spec.voice.url, preload: 'auto' }) : null;
  const fit = () => {
    const s = Math.min(window.innerWidth / W, (window.innerHeight - 56) / H);
    stage.style.transform = `scale(${s})`;
    stage.style.left = `${(window.innerWidth - W * s) / 2}px`;
  };
  fit();
  window.addEventListener('resize', fit);

  let playing = false, raf = 0, t0 = 0;
  const show = (t) => { draw(t); range.value = String(t); out.textContent = `${t.toFixed(2)} s`; };
  const stop = () => { playing = false; cancelAnimationFrame(raf); audio?.pause(); btn.textContent = 'Play with voice'; syncPlaying(ctx, ctx.t, false); };
  const tick = () => {
    const t = audio && !audio.paused && !audio.ended ? audio.currentTime : (performance.now() - t0) / 1000;
    if (t >= ctx.spec.duration) { show(ctx.spec.duration); stop(); return; }
    show(t);
    syncPlaying(ctx, t, true);
    raf = requestAnimationFrame(tick);
  };
  const start = (from = 0) => {
    playing = true;
    btn.textContent = 'Stop';
    t0 = performance.now() - from * 1000;
    if (audio) { audio.currentTime = from; audio.play().catch(() => {}); }
    raf = requestAnimationFrame(tick);
  };
  btn.addEventListener('click', () => (playing ? stop() : start(0)));
  stage.addEventListener('click', () => (playing ? stop() : start(0)));
  range.addEventListener('input', async () => {
    if (playing) stop();
    const t = Number(range.value);
    show(t);
    await seekAll(ctx, t);
  });
  show(0);
  seekAll(ctx, 0);
}

main().catch((error) => {
  document.body.dataset.error = String(error?.stack ?? error);
  console.error(error);
});
