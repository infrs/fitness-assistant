// Checks on a drawn frame. Each one exists because the owner flagged the mistake once; see
// .claude/skills/atlas-reel/references/lessons.md. Run at many moments by `reel.mjs check`.

import { SAFE, W } from './engine.js';

const parse = (c) => {
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (!m) return null;
  const [r, g, b, a = '1'] = m[1].split(/[ ,/]+/).filter(Boolean);
  return [Number(r), Number(g), Number(b), Number(a)];
};
const lum = ([r, g, b]) => {
  const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};
const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

function opacityOf(node, stage) {
  let o = 1;
  for (let n = node; n && n !== stage.parentNode; n = n.parentElement) {
    const s = getComputedStyle(n);
    if (s.display === 'none' || s.visibility === 'hidden') return 0;
    o *= Number(s.opacity);
  }
  return o;
}

/** The colour behind a text: the nearest opaque background, or 'footage' if it sits on video. */
function backgroundOf(node, stage) {
  for (let n = node; n && n !== stage; n = n.parentElement) {
    if (n.dataset?.footage) return 'footage';
    const c = parse(getComputedStyle(n).backgroundColor);
    if (c && c[3] >= 0.9) return c;
  }
  return parse(getComputedStyle(stage).backgroundColor) ?? [242, 241, 236, 1];
}

const label = (node) => (node.textContent || '').trim().slice(0, 40);

export function lintFrame(ctx) {
  const stage = ctx.stage;
  // a reel for Reddit or websites may use more of the frame (no platform buttons there): spec.safe
  const SAFE_ = { ...SAFE, ...(ctx.spec.safe ?? {}) };
  const out = [];
  const add = (level, rule, msg, node) => out.push({ level, rule, msg, text: node ? label(node) : undefined });
  const texts = [...stage.querySelectorAll('[data-text]')]
    .map((node) => ({ node, o: opacityOf(node, stage), r: node.getBoundingClientRect() }))
    .filter((x) => x.o > 0.02 && x.r.width > 0 && x.r.height > 0 && label(x.node));

  for (const { node, o, r } of texts) {
    if (o < 0.9) continue; // still arriving or leaving
    const comp = node.closest('[data-comp]');
    const clip = comp && getComputedStyle(node).clipPath !== 'none';
    const moving = !!node.closest('[data-settling]');
    if (!clip && !moving && (r.left < SAFE_.l - 1 || r.right > SAFE_.r + 1 || r.top < SAFE_.t - 1 || r.bottom > SAFE_.b + 1)) {
      add('error', 'safe-area', `text outside the safe area (${Math.round(r.left)},${Math.round(r.top)} to ${Math.round(r.right)},${Math.round(r.bottom)})`, node);
    }
    if (node.dataset.oneline) {
      const cs = getComputedStyle(node);
      const lh = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
      if (node.clientWidth && node.scrollWidth > node.clientWidth + 2) add('error', 'overflow', `text is wider than its box (${node.scrollWidth} > ${node.clientWidth} px)`, node);
      if (r.height > lh * 1.6 + parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom)) add('error', 'wraps', 'should stay on one line but wraps', node);
    }
    // the text must actually be on top: nothing from another part (or the footage) drawn over it
    if (!moving) {
      const cx = (r.left + r.right) / 2, cy = (r.top + r.bottom) / 2;
      const hit = document.elementFromPoint(Math.min(Math.max(cx, 0), 1079), Math.min(Math.max(cy, 0), 1919));
      const mine = hit && (node.contains(hit) || hit.contains(node) || (comp && comp.contains(hit)));
      if (hit && !mine) {
        const by = hit.closest('[data-footage]') ? 'the footage' : hit.closest('[data-comp]')?.dataset.comp ?? hit.tagName.toLowerCase();
        add('error', 'hidden', `text is covered by ${by}`, node);
      }
    }
    const bg = backgroundOf(node, stage);
    if (bg === 'footage') {
      add('error', 'text-on-footage', 'text sits straight on the footage; put it on paper or a card', node);
    } else {
      const fg = parse(getComputedStyle(node).color);
      if (fg) {
        const ratio = contrast(fg, bg);
        const big = parseFloat(getComputedStyle(node).fontSize) >= 30;
        if (ratio < (big ? 3 : 4.5)) add('error', 'contrast', `contrast ${ratio.toFixed(2)} is too low`, node);
      }
    }
  }

  // two texts from different parts on top of each other
  const solid = texts.filter((x) => x.o >= 0.9 && !x.node.closest('[data-settling]'));
  for (let i = 0; i < solid.length; i++) {
    for (let j = i + 1; j < solid.length; j++) {
      const a = solid[i], b = solid[j];
      if (a.node.contains(b.node) || b.node.contains(a.node)) continue;
      const w = Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left);
      const h = Math.min(a.r.bottom, b.r.bottom) - Math.max(a.r.top, b.r.top);
      if (w > 4 && h > 4) out.push({ level: 'error', rule: 'overlap', msg: `"${label(a.node)}" overlaps "${label(b.node)}"` });
    }
  }

  // the end card is centred on the frame, not on the (lopsided) safe area
  for (const node of stage.querySelectorAll('[data-center]')) {
    if (opacityOf(node, stage) < 0.9) continue;
    const r = node.getBoundingClientRect();
    if (r.width && Math.abs((r.left + r.right) / 2 - W / 2) > 2.5) add('error', 'centre', `not centred on the frame (centre at ${Math.round((r.left + r.right) / 2)}, not ${W / 2})`, node);
  }

  // a labelled part must not be hidden under a panel or card
  for (const d of ctx.dots ?? []) {
    const hit = document.elementsFromPoint(d.x, d.y);
    // a panel that has faded out (opacity ~0) but not yet left the page covers nothing
    const cover = hit.find((n) => n.closest?.('[data-cover]') && opacityOf(n, stage) > 0.05);
    const plate = hit.findIndex((n) => n.closest?.('[data-plate]') && !n.closest?.('[data-cover]'));
    if (cover && (plate === -1 || hit.indexOf(cover) < plate)) out.push({ level: 'error', rule: 'subject-covered', msg: `the labelled part (${d.id}) is under a panel or card` });
  }
  return out;
}
