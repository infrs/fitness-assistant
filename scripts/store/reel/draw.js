// Draws one frame of a cut (timeline.js) on a 1080x1920 canvas: the cropped recording, then the atlas
// overlays (text plates, leader lines, tap rings, the disclaimer, the end card).
import { C, H, W } from './timeline.js';

const SERIF = '"Source Serif"';
const SANS = '"Jost"';
const SAFE = { left: 90, right: W - 160, top: 220, bottom: H - 420 };

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const ease = (k) => (k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2);
const lerp = (a, b, k) => a + (b - a) * k;
const colorOf = (name) => C[name] ?? name ?? C.ink;

export function sceneAt(cut, t) {
  return cut.scenes.find((s) => t >= s.t0 && t < s.t1) ?? cut.scenes.at(-1);
}

export function srcTime(scene, t) {
  const k = scene.t1 === scene.t0 ? 0 : (t - scene.t0) / (scene.t1 - scene.t0);
  return scene.s0 + (scene.s1 - scene.s0) * clamp(k, 0, 1);
}

/** The source window shown at time t: {x0, y0, z}. Each camera key is reached at its time, easing 0.4 s before. */
export function camera(scene, t) {
  const keys = scene.cam ?? [{ x: 540, y: 1060, z: 1, ox: 540, oy: 960, bottom: 2290 }];
  const win = (k) => {
    const w = W / k.z, h = H / k.z;
    const top = 92, bottom = k.bottom ?? 2290;
    const x0 = clamp(k.x - k.ox / k.z, 0, 1080 - w);
    const y0 = h > bottom - top ? (top + bottom - h) / 2 : clamp(k.y - k.oy / k.z, top, bottom - h);
    return { x0, y0, z: k.z };
  };
  let cur = win(keys[0]);
  for (let i = 1; i < keys.length; i++) {
    const next = win(keys[i]);
    const d = 0.4;
    if (t >= keys[i].t) cur = next;
    else if (t > keys[i].t - d) {
      const k = ease((t - (keys[i].t - d)) / d);
      // Interpolate in zoom-space so the punch-in feels even.
      cur = { x0: lerp(cur.x0, next.x0, k), y0: lerp(cur.y0, next.y0, k), z: lerp(cur.z, next.z, k) };
    }
  }
  return cur;
}

const toOut = (cam, x, y) => ({ x: (x - cam.x0) * cam.z, y: (y - cam.y0) * cam.z });

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

/** A white atlas plate with a 1 px ink hairline and 10 px corners. */
function plateBox(g, x, y, w, h, alpha) {
  g.save();
  g.globalAlpha = alpha;
  roundRect(g, x + 0.5, y + 0.5, w, h, 10);
  g.fillStyle = C.paper;
  g.fill();
  g.lineWidth = 1.5;
  g.strokeStyle = C.ink;
  g.stroke();
  g.restore();
}


function drawPlate(g, p, t) {
  if (t < p.t0 || t >= p.t1) return;
  const inK = ease(clamp((t - p.t0) / 0.22, 0, 1));
  const outK = ease(clamp((p.t1 - t) / 0.15, 0, 1));
  const alpha = Math.min(inK, outK);
  const padX = p.big ? 40 : 30, padY = p.big ? 30 : 22;
  const maxText = SAFE.right - SAFE.left - padX * 2;
  const rows = p.rows.map((row) => {
    const kind = row[0].font;
    let size = kind === 'label' ? (p.big ? 46 : 40) : p.big ? 104 : 66;
    const fontAt = (px) => (kind === 'label' ? `600 ${px}px ${SANS}` : `600 ${px}px ${SERIF}`);
    g.font = fontAt(size);
    const full = g.measureText(row.map((r) => r.text).join('')).width;
    // A row too long for the safe area is set smaller instead of running off the plate.
    if (full > maxText) size = Math.floor((size * maxText) / full);
    const font = fontAt(size);
    g.font = font;
    const lh = kind === 'label' ? size * 1.35 : size * 1.18;
    const parts = row.map((part) => ({ ...part, w: g.measureText(part.text).width }));
    return { font, lh, size, parts, w: parts.reduce((a, b) => a + b.w, 0) };
  });
  const w = Math.min(SAFE.right - SAFE.left, Math.max(...rows.map((r) => r.w)) + padX * 2);
  // A row that hasn't been spoken yet takes no room: the plate grows down as its line arrives.
  const rowK = (r) => (r.parts[0].at == null ? 1 : ease(clamp((t - r.parts[0].at) / 0.18, 0, 1)));
  const h = rows.reduce((a, r) => a + r.lh * rowK(r), 0) + padY * 2 - 6;
  const x = SAFE.left;
  const y = SAFE.top + (1 - inK) * 14;
  plateBox(g, x, y, w, h, alpha);
  let cy = y + padY;
  for (const r of rows) {
    let cx = x + padX;
    g.font = r.font;
    g.textBaseline = 'alphabetic';
    for (const part of r.parts) {
      const a = part.at == null ? 1 : ease(clamp((t - part.at) / 0.18, 0, 1));
      if (a > 0) {
        g.save();
        g.globalAlpha = alpha * a;
        g.fillStyle = colorOf(part.color);
        g.fillText(part.text, cx, cy + r.size * 0.92 + (1 - a) * 8);
        g.restore();
      }
      cx += part.w;
    }
    cy += r.lh;
  }
}

function anchorAt(leader, s) {
  const a = leader.anchor;
  if (a.length === 1 || s <= a[0].s) return a[0];
  for (let i = 1; i < a.length; i++) {
    if (s <= a[i].s) {
      const k = (s - a[i - 1].s) / (a[i].s - a[i - 1].s);
      return { x: lerp(a[i - 1].x, a[i].x, k), y: lerp(a[i - 1].y, a[i].y, k) };
    }
  }
  return a.at(-1);
}

/** Atlas leader: a dot on the part, a thin line drawing out to a serif name label. */
function drawLeader(g, l, t, scene, cam, still) {
  if (t < l.t0 || t >= l.t1) return;
  const color = colorOf(l.color);
  const an = anchorAt(l, srcTime(scene, t));
  const p = toOut(cam, an.x, an.y);
  const age = still ? 9 : t - l.t0;
  const outK = still ? 1 : ease(clamp((l.t1 - t) / 0.15, 0, 1));
  const dotK = ease(clamp(age / 0.12, 0, 1));
  const lineK = ease(clamp((age - 0.08) / 0.28, 0, 1));
  const labelK = ease(clamp((age - 0.26) / 0.18, 0, 1));
  g.save();
  g.globalAlpha = outK;
  // Label box.
  g.font = `600 ${still ? 60 : 52}px ${SERIF}`;
  const tw = g.measureText(l.text).width;
  const bw = tw + 52, bh = still ? 92 : 82;
  const bx = l.label.x, by = l.label.y;
  // The line runs from the dot to the nearest point on the label's top or side edge.
  const ex = clamp(p.x, bx + 16, bx + bw - 16);
  const ey = p.y < by ? by : p.y > by + bh ? by + bh : by + bh / 2;
  const lx = lerp(p.x, ex, lineK), ly = lerp(p.y, ey, lineK);
  if (lineK > 0) {
    g.strokeStyle = C.paper;
    g.lineWidth = 6;
    g.lineCap = 'round';
    g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(lx, ly); g.stroke();
    g.strokeStyle = color;
    g.lineWidth = 3;
    g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(lx, ly); g.stroke();
  }
  // Dot: colour with a paper ring so it reads on the dark viewer.
  g.beginPath(); g.arc(p.x, p.y, 13 * dotK, 0, Math.PI * 2); g.fillStyle = C.paper; g.fill();
  g.beginPath(); g.arc(p.x, p.y, 9 * dotK, 0, Math.PI * 2); g.fillStyle = color; g.fill();
  if (labelK > 0) {
    plateBox(g, bx, by, bw, bh, labelK * outK);
    g.globalAlpha = labelK * outK;
    g.fillStyle = color;
    g.textBaseline = 'middle';
    g.fillText(l.text, bx + 26, by + bh / 2 + 2);
  }
  g.restore();
}

function drawTap(g, tap, t, cam) {
  const age = t - tap.t;
  if (age < 0 || age > 0.35) return;
  const k = age / 0.35;
  const p = toOut(cam, tap.x, tap.y);
  const r = lerp(12, 45, ease(k));
  g.save();
  g.globalAlpha = 1 - k;
  // Ink ring on a paper halo: reads on the white app and on footage alike.
  g.lineWidth = 10; g.strokeStyle = C.paper;
  g.beginPath(); g.arc(p.x, p.y, r, 0, Math.PI * 2); g.stroke();
  g.lineWidth = 4; g.strokeStyle = C.ink;
  g.beginPath(); g.arc(p.x, p.y, r, 0, Math.PI * 2); g.stroke();
  g.restore();
}

function drawDisclaimer(g, d, t) {
  if (!d || t < d.t0 || t >= d.t1) return;
  const a = Math.min(ease(clamp((t - d.t0) / 0.2, 0, 1)), ease(clamp((d.t1 - t) / 0.15, 0, 1)));
  g.font = `500 28px ${SANS}`;
  const text = 'General information, not medical advice.';
  const w = g.measureText(text).width + 32;
  const y = SAFE.bottom - 52;
  plateBox(g, SAFE.left, y, w, 50, a * 0.94);
  g.save();
  g.globalAlpha = a;
  g.fillStyle = C.muted;
  g.textBaseline = 'middle';
  g.fillText(text, SAFE.left + 16, y + 26);
  g.restore();
}

function drawEndCard(g, cut, t, icon) {
  const e = cut.end;
  const k = ease(clamp((t - e.t0) / 0.25, 0, 1));
  g.save();
  g.globalAlpha = k;
  g.fillStyle = C.paper;
  g.fillRect(0, 0, W, H);
  g.restore();
  if (k < 1) return;
  const cx = (SAFE.left + SAFE.right) / 2;
  const show = (at, dur = 0.25) => ease(clamp((t - at) / dur, 0, 1));
  // Centre the block in the safe area's height.
  g.save();
  g.translate(0, 50);
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  // Icon.
  const a1 = show(e.name - 0.15);
  g.save();
  g.globalAlpha = a1;
  const s = 260;
  const iy = 380 + (1 - a1) * 16;
  roundRect(g, cx - s / 2, iy, s, s, 56);
  g.save(); g.clip(); g.drawImage(icon, cx - s / 2, iy, s, s); g.restore();
  g.lineWidth = 1.5; g.strokeStyle = C.hairline; roundRect(g, cx - s / 2, iy, s, s, 56); g.stroke();
  g.restore();
  // Name and subtitle.
  const a2 = show(e.name);
  g.save();
  g.globalAlpha = a2;
  g.fillStyle = C.ink;
  g.font = `600 118px ${SERIF}`;
  g.fillText('Body Atlas', cx, 810 + (1 - a2) * 12);
  g.fillStyle = C.muted;
  g.font = `italic 400 54px ${SERIF}`;
  g.fillText('train & nutrition', cx, 885 + (1 - a2) * 12);
  g.restore();
  // Hairline rule, drawing out from the centre.
  const a3 = show(e.name + 0.2, 0.4);
  g.save();
  g.strokeStyle = C.ink;
  g.lineWidth = 1.5;
  g.beginPath(); g.moveTo(cx - 300 * a3, 965); g.lineTo(cx + 300 * a3, 965); g.stroke();
  g.restore();
  // Free · Offline · No account, each on its word.
  g.font = `600 48px ${SANS}`;
  const words = [['Free', e.free], [' · ', e.offline], ['Offline', e.offline], [' · ', e.account], ['No account', e.account]];
  const total = words.reduce((a, [w]) => a + g.measureText(w).width, 0);
  let x = cx - total / 2;
  g.textAlign = 'left';
  for (const [w, at] of words) {
    const a = show(at, 0.18);
    g.save();
    g.globalAlpha = a;
    g.fillStyle = w.trim() === '·' ? C.muted : C.ink;
    g.fillText(w, x, 1060 + (1 - a) * 8);
    g.restore();
    x += g.measureText(w).width;
  }
  // Store line: a quiet ink box, not a pill.
  const a4 = show(e.play);
  g.save();
  g.globalAlpha = a4;
  g.font = `600 44px ${SANS}`;
  const label = 'Free on Google Play';
  const bw = g.measureText(label).width + 72, bh = 96;
  const bx = cx - bw / 2, by = 1150 + (1 - a4) * 10;
  roundRect(g, bx, by, bw, bh, 10);
  g.fillStyle = C.crimson;
  g.fill();
  g.fillStyle = C.paper;
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(label, cx, by + bh / 2 + 2);
  g.restore();
  g.restore();
  g.textAlign = 'left';
}

/** The recording frames frame t needs: [{rec, s}]. */
export function sourcesAt(cut, t) {
  const scene = sceneAt(cut, t);
  if (!scene.endCard) return [{ rec: scene.rec, s: srcTime(scene, t) }];
  const prev = cut.scenes[cut.scenes.indexOf(scene) - 1];
  return prev && t - scene.t0 < 0.3 ? [{ rec: prev.rec, s: prev.s1 }] : [];
}

/** Draws frame t. `videos` maps rec name → <video> already seeked to srcTime(scene, t). */
export function drawFrame(g, cut, t, videos, icon, { still = false } = {}) {
  const scene = sceneAt(cut, t);
  g.fillStyle = '#111';
  g.fillRect(0, 0, W, H);
  let cam = { x0: 0, y0: 0, z: 1 };
  if (!scene.endCard) {
    cam = camera(scene, t);
    g.imageSmoothingQuality = 'high';
    g.drawImage(videos[scene.rec], cam.x0, cam.y0, W / cam.z, H / cam.z, 0, 0, W, H);
    for (const tap of cut.taps) drawTap(g, tap, t, cam);
    for (const l of cut.leaders) drawLeader(g, l, t, scene, cam, still);
    drawDisclaimer(g, cut.disclaimer, t);
    for (const p of cut.plates) drawPlate(g, p, t);
  } else {
    // The footage of the scene before stays under the fade into paper.
    const prev = cut.scenes[cut.scenes.indexOf(scene) - 1];
    if (prev && t - scene.t0 < 0.3) {
      const pc = camera(prev, prev.t1);
      g.drawImage(videos[prev.rec], pc.x0, pc.y0, W / pc.z, H / pc.z, 0, 0, W, H);
    }
    drawEndCard(g, cut, t, icon);
  }
}
