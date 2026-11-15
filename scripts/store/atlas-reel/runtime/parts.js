// The parts a reel is made of. Each part builds its DOM once and then only updates styles for a
// time t, so any frame can be drawn in any order. Every part has variants: a reel picks one per
// beat, so two reels in the same style still move differently.
//
// Marks used by the checks (lint.js): data-text (text), data-oneline (must stay on one line),
// data-comp (which part owns it), data-center (centred on the frame), data-cover (covers footage).

import { BACK, COLORS, E, IO, PLATE, SAFE, W, clamp, el, fmt, lerp, r2, roman, seg, set, svg, tone } from './engine.js';

const SERIF = "'Source Serif 4', serif";
const SANS = "'Jost', sans-serif";
const text = (style, parent, content, attrs = {}) => el('div', style, parent, { 'data-text': '1', text: content, ...attrs });
/** 'Pumpkin seeds (roasted, salted)' → 'Pumpkin seeds, roasted': short but still distinct. */
const shortName = (name) => name.replace(/\s*\(([^)]*)\)\s*$/, (m, a) => `, ${a.split(',')[0].trim()}`);
/** Marks a part as still moving in or out: the checks judge parts only where they come to rest. */
const settling = (node, moving) => (moving ? node.setAttribute('data-settling', '1') : node.removeAttribute('data-settling'));

export function buildParts(ctx) {
  const parts = [];
  parts.push(...titles(ctx));
  for (const b of ctx.spec.beats ?? []) {
    const make = PARTS[b.type];
    if (!make) throw new Error(`Unknown beat type "${b.type}" (known: ${Object.keys(PARTS).join(', ')})`);
    parts.push(make(ctx, b));
  }
  if (ctx.spec.end) parts.push(endCard(ctx, ctx.spec.end));
  // the dots drawn this frame, for the "subject covered" check
  parts.unshift({ update() { ctx.dots = []; } });
  return parts;
}

// ---------------------------------------------------------------- titles above the plate
function titles(ctx) {
  const list = ctx.spec.titles ?? [];
  return list.map((tt, i) => {
    const box = el('div', { position: 'absolute', left: '160px', top: '224px', width: '760px', textAlign: 'center', display: 'none' }, ctx.stage, { 'data-comp': `title-${i}` });
    const kickerText = tt.kicker ? `Pl. ${roman(i + 1)} · ${tt.kicker}` : `Pl. ${roman(i + 1)}`;
    const kick = text({ fontFamily: SANS, fontWeight: '600', fontSize: '24px', lineHeight: '30px', letterSpacing: '0.15em', textTransform: 'uppercase', color: tone(tt.tone ?? 'crimson') }, box, kickerText, { 'data-oneline': '1' });
    const line = el('div', { fontFamily: SERIF, fontWeight: '600', fontSize: `${tt.size ?? 54}px`, lineHeight: '64px', marginTop: '6px', whiteSpace: 'nowrap' }, box, { 'data-text': '1', 'data-oneline': '1' });
    const words = tt.text.split(' ');
    const spans = words.map((w, j) => el('span', { display: 'inline-block', whiteSpace: 'pre' }, line, { text: j < words.length - 1 ? `${w} ` : w }));
    const wordTimes = tt.wordTimes ?? words.map((_, j) => tt.at + j * 0.09);
    const instant = i === 0 && tt.at <= 0.02;
    return {
      update(t) {
        const on = t >= tt.at && t < tt.until + 0.15;
        set(box, 'display', on ? 'block' : 'none');
        if (!on) return;
        const out = 1 - seg(t, tt.until, tt.until + 0.15);
        const anim = tt.anim ?? 'rise';
        const lastWord = tt.wordTimes ? tt.wordTimes[tt.wordTimes.length - 1] : tt.at;
        settling(box, !instant && (t < Math.max(tt.at + 0.45, anim === 'words' ? lastWord + 0.25 : 0) || t > tt.until));
        if (instant) {
          set(box, 'opacity', out);
          return;
        }
        if (anim === 'rise') {
          const k = E(seg(t, tt.at, tt.at + 0.32));
          set(box, 'opacity', r2(Math.min(k, out)));
          set(box, 'transform', `translateY(${r2((1 - k) * 18)}px)`);
        } else if (anim === 'wipe') {
          const k = E(seg(t, tt.at, tt.at + 0.45));
          set(box, 'opacity', out);
          set(kick, 'opacity', r2(seg(t, tt.at, tt.at + 0.2)));
          set(line, 'clipPath', `inset(-10px ${r2((1 - k) * 100)}% -10px 0)`);
        } else if (anim === 'words') {
          set(box, 'opacity', out);
          set(kick, 'opacity', r2(seg(t, tt.at - 0.05, tt.at + 0.2)));
          spans.forEach((sp, j) => {
            const a = wordTimes[j] - 0.04;
            const k = E(seg(t, a, a + 0.22));
            set(sp, 'opacity', r2(k));
            set(sp, 'transform', `translateY(${r2((1 - k) * 14)}px)`);
          });
        }
      },
    };
  });
}

// ---------------------------------------------------------------- a key: dot on the part, line, name
function key(ctx, b) {
  const { over, lines } = ctx.plate;
  const c = tone(b.tone ?? 'crimson');
  const g = svg('g', { style: { display: 'none' } }, lines);
  const pulse = svg('circle', { r: 14, style: { fill: 'none', stroke: c, strokeWidth: 3, opacity: 0 } }, g);
  const line = svg('line', { style: { stroke: COLORS.ink, strokeWidth: 3, strokeLinecap: 'round' } }, g);
  const ripple = svg('circle', { r: 12, style: { fill: 'none', stroke: c, strokeWidth: 3, opacity: 0 } }, g);
  const dot = svg('circle', { r: 11, style: { fill: c, stroke: COLORS.white, strokeWidth: 4 } }, g);

  const group = el('div', { position: 'absolute', top: `${b.top ?? 64}px`, display: 'none' }, over, { 'data-comp': b.id });
  const chip = el('div', { display: 'inline-block', background: COLORS.white, border: `2px solid ${c}`, borderRadius: '8px', padding: '6px 18px 9px', fontFamily: SERIF, fontWeight: '600', fontSize: '38px', lineHeight: '1.1', color: c, whiteSpace: 'nowrap' }, group, { 'data-text': '1', 'data-oneline': '1' });
  if (b.letter) el('span', { fontFamily: SERIF, fontStyle: 'italic', fontWeight: '400' }, chip, { text: `${b.letter}. ` });
  el('span', {}, chip, { text: b.text });

  let needs = null;
  if (b.needs) {
    const box = el('div', { display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '8px', marginTop: '10px' }, group);
    const label = text({ fontFamily: SANS, fontWeight: '600', fontSize: '20px', letterSpacing: '0.14em', textTransform: 'uppercase', color: COLORS.ink, background: COLORS.white, borderRadius: '6px', padding: '3px 10px 4px' }, box, b.needs.label ?? 'It needs');
    const chips = b.needs.items.map((it) => text({ display: 'inline-block', border: `2px solid ${c}`, borderRadius: '8px', padding: '4px 16px 7px', fontFamily: SANS, fontWeight: '600', fontSize: '30px', lineHeight: '1.15', background: COLORS.white, color: c, transformOrigin: '0 50%' }, box, it.text ?? it.name, { 'data-oneline': '1' }));
    needs = { box, label, chips };
  }

  let side = b.side ?? null;
  let groupW = 0;
  return {
    update(t) {
      const on = t >= b.at && t < b.until + 0.15;
      g.style.display = on ? 'inline' : 'none';
      set(group, 'display', on ? 'block' : 'none');
      if (!on) return;
      const shot = b.shot ? ctx.shotById(b.shot) : ctx.shotAt(b.at + 0.01);
      const src = ctx.srcTime(shot, t);
      const [vx, vy] = ctx.pointAt(b.point, src);
      const [dx, dy] = ctx.map(shot, vx, vy, t);
      if (!side) side = dx < PLATE.w / 2 ? 'left' : 'right';
      if (!groupW) groupW = group.getBoundingClientRect().width;
      const gx = side === 'left' ? 40 : SAFE.r - PLATE.x - groupW - 24;
      set(group, 'left', `${r2(gx)}px`);
      const chipBox = chip.getBoundingClientRect();
      const chipW = chipBox.width, chipH = chipBox.height;
      const top = b.top ?? 64;
      const ex = clamp(dx, gx + 24, gx + chipW - 24), ey = top + chipH;
      const len = Math.hypot(ex - dx, ey - dy);
      const p = E(seg(t, b.at, b.at + 0.35));
      const f = 1 - seg(t, b.until - 0.1, b.until + 0.15);
      g.style.opacity = String(r2(f));
      for (const node of [dot, ripple, pulse]) { node.setAttribute('cx', r2(dx)); node.setAttribute('cy', r2(dy)); }
      line.setAttribute('x1', r2(dx)); line.setAttribute('y1', r2(dy)); line.setAttribute('x2', r2(ex)); line.setAttribute('y2', r2(ey));
      line.style.strokeDasharray = String(r2(len));
      line.style.strokeDashoffset = String(r2(len * (1 - p)));
      const k = seg(t, b.at, b.at + 0.6);
      ripple.setAttribute('r', r2(12 + 40 * E(k)));
      ripple.style.opacity = String(r2(0.6 * (1 - k)));
      if (b.pulse) {
        const ph = t > b.at + 0.3 ? ((t - b.at - 0.3) % 0.9) / 0.9 : 0;
        pulse.setAttribute('r', r2(14 + 50 * E(ph)));
        pulse.style.opacity = String(t > b.at + 0.3 ? r2(0.5 * (1 - ph) * f) : 0);
      }
      set(group, 'opacity', r2(f));
      settling(group, t < b.at + 0.45 || t > b.until - 0.1);
      set(chip, 'opacity', r2(seg(t, b.at + 0.2, b.at + 0.4)));
      if (needs) {
        const n = b.needs;
        const a0 = n.at ?? b.at + 0.3;
        set(needs.label, 'opacity', r2(seg(t, a0, a0 + 0.15)));
        const hi = n.highlight;
        needs.chips.forEach((node, i) => {
          const a = a0 + 0.05 + i * 0.12;
          const lit = hi && i === hi.index && t >= hi.at;
          const dim = hi && i !== hi.index ? 1 - 0.55 * seg(t, hi.at, hi.at + 0.2) : 1;
          const bump = lit ? 1 + 0.08 * Math.sin(Math.PI * seg(t, hi.at, hi.at + 0.3)) : 1;
          set(node, 'transform', `scale(${r2(BACK(seg(t, a, a + 0.22)) * bump)})`);
          set(node, 'opacity', r2(dim));
          set(node, 'background', lit ? c : COLORS.white);
          set(node, 'color', lit ? COLORS.white : c);
        });
      }
      if (p > 0.95 && f > 0.95) ctx.dots.push({ id: b.id, x: PLATE.x + dx, y: PLATE.y + dy });
    },
  };
}

// ---------------------------------------------------------------- counters overlapping the plate's edge
function counter(ctx, b) {
  const c = tone(b.tone ?? 'crimson');
  const variant = b.variant ?? 'ticks';
  const card = el('div', { position: 'absolute', zIndex: '5', background: COLORS.white, border: `2px solid ${COLORS.ink}`, borderRadius: '10px', padding: '18px 24px 24px', display: 'none' }, ctx.stage, { 'data-comp': b.id, 'data-cover': '1' });
  const label = (parent, style = {}) => el('div', { fontFamily: SERIF, fontWeight: '600', fontSize: '40px', lineHeight: '1.1', whiteSpace: 'pre', ...style }, parent, { 'data-text': '1', text: b.label });
  const value = b.value;
  const digits = fmt(value) + (b.suffix ?? '');
  let num, ticks = [], ring = null, cols = [], suffixNode = null;

  if (variant === 'ticks') {
    const row = el('div', { display: 'flex', alignItems: 'baseline', gap: '18px' }, card);
    num = el('div', { fontFamily: SANS, fontWeight: '600', fontSize: '128px', lineHeight: '1', letterSpacing: '-0.02em', color: c }, row, { 'data-text': '1', 'data-oneline': '1' });
    label(row);
    const tickRow = el('div', { display: 'flex', gap: '3px', marginTop: '18px' }, card);
    const n = value <= 120 ? value : 100;
    for (let i = 0; i < n; i++) ticks.push(el('div', { width: '4px', height: '34px', borderRadius: '2px', background: COLORS.hairline }, tickRow));
  } else if (variant === 'ring') {
    set(card, 'padding', '20px 28px 20px 20px');
    const row = el('div', { display: 'flex', alignItems: 'center', gap: '24px' }, card);
    const box = el('div', { position: 'relative', width: '176px', height: '176px', flex: 'none' }, row);
    const s = svg('svg', { width: 176, height: 176, style: { position: 'absolute', left: '0', top: '0' } }, box);
    svg('circle', { cx: 88, cy: 88, r: 76, style: { fill: 'none', stroke: b.tone === 'green' ? COLORS.greenWash : COLORS.crimsonWash, strokeWidth: 14 } }, s);
    ring = svg('circle', { cx: 88, cy: 88, r: 76, transform: 'rotate(-90 88 88)', style: { fill: 'none', stroke: c, strokeWidth: 14, strokeLinecap: 'round', strokeDasharray: String(2 * Math.PI * 76) } }, s);
    const holder = el('div', { position: 'absolute', left: '0', top: '0', width: '176px', height: '176px', display: 'flex', alignItems: 'center', justifyContent: 'center' }, box);
    num = el('span', { fontFamily: SANS, fontWeight: '600', fontSize: digits.length > 4 ? '40px' : '58px', lineHeight: '1.1', color: COLORS.ink, whiteSpace: 'nowrap' }, holder, { 'data-text': '1', 'data-oneline': '1' });
    label(row);
  } else {
    // roll: an odometer; each digit rolls up to its value, the suffix arrives last
    const row = el('div', { display: 'flex', alignItems: 'flex-end', fontFamily: SANS, fontWeight: '600', fontSize: '128px', lineHeight: '128px', letterSpacing: '-0.02em', color: c, height: '128px', overflow: 'hidden' }, card, { 'data-text': '1', 'data-oneline': '1' });
    const body = fmt(value);
    for (const ch of body) {
      if (/\d/.test(ch)) {
        const col = el('div', { height: '128px', overflow: 'hidden' }, row);
        const strip = el('div', { display: 'flex', flexDirection: 'column' }, col);
        for (let d = 0; d <= 9; d++) el('div', { height: '128px' }, strip, { text: String(d) });
        cols.push({ strip, digit: Number(ch) });
      } else el('div', {}, row, { text: ch });
    }
    if (b.suffix) suffixNode = el('div', { opacity: '0' }, row, { text: b.suffix });
    label(card, { marginTop: '8px', whiteSpace: 'nowrap' });
  }

  const place = b.place ?? 'left';
  let measured = false;
  return {
    update(t) {
      const on = t >= b.at && t < b.until + 0.3;
      set(card, 'display', on ? 'block' : 'none');
      if (!on) return;
      if (!measured) {
        const r = card.getBoundingClientRect();
        set(card, 'top', `${r2(1480 - r.height)}px`);
        set(card, 'left', place === 'left' ? `${SAFE.l}px` : `${r2(SAFE.r - r.width)}px`);
        measured = true;
      }
      const kin = E(seg(t, b.at, b.at + 0.35)), kout = IO(seg(t, b.until, b.until + 0.25));
      const dir = place === 'left' ? -1 : 1;
      settling(card, kin < 1 || kout > 0);
      set(card, 'opacity', r2(kin * (1 - kout)));
      set(card, 'transform', `translateX(${r2(dir * (50 * (1 - kin) + 90 * kout))}px)`);
      const a = b.countAt ?? b.at + 0.05;
      const p = E(seg(t, a, a + (b.countDur ?? 1.1)));
      if (variant === 'ticks') {
        num.textContent = fmt(value * p) + (p >= 1 ? b.suffix ?? '' : '');
        const lit = Math.round(ticks.length * p);
        ticks.forEach((node, i) => set(node, 'background', i < lit ? c : COLORS.hairline));
      } else if (variant === 'ring') {
        num.textContent = fmt(value * p) + (p >= 1 ? b.suffix ?? '' : '');
        ring.style.strokeDashoffset = String(r2(2 * Math.PI * 76 * (1 - p)));
      } else {
        cols.forEach((col, i) => {
          const q = E(seg(t, a + i * 0.08, a + (b.countDur ?? 1.1) + i * 0.08));
          set(col.strip, 'transform', `translateY(${r2(-col.digit * 128 * q)}px)`);
        });
        if (suffixNode) set(suffixNode, 'opacity', r2(seg(t, a + (b.countDur ?? 1.1) + 0.1, a + (b.countDur ?? 1.1) + 0.3)));
      }
    },
  };
}

// ---------------------------------------------------------------- panels that rise inside the plate
function panel(ctx, b) {
  const top = b.top;
  const box = el('div', { position: 'absolute', left: '0', top: `${top}px`, width: `${PLATE.w}px`, height: `${PLATE.h - top}px`, background: COLORS.white, borderTop: `2px solid ${COLORS.ink}`, padding: '26px 36px 0 28px', display: 'none', transformOrigin: '50% 0' }, ctx.plate.over, { 'data-comp': b.id, 'data-cover': '1' });
  const content = (CONTENT[b.content.kind] ?? (() => { throw new Error(`Unknown panel content "${b.content.kind}"`); }))(ctx, b, box);
  const enter = b.enter ?? 'rise';
  return {
    update(t) {
      const on = t >= b.at && t < b.until + 0.35;
      set(box, 'display', on ? 'block' : 'none');
      if (!on) return;
      const kin = E(seg(t, b.at, b.at + 0.5)), kout = seg(t, b.until, b.until + 0.3);
      let tf = 'none', op = 1 - kout;
      if (enter === 'rise') tf = `translateY(${r2((1 - kin) * (PLATE.h - top + 20) + kout * 280)}px)`;
      else if (enter === 'slide') tf = `translateX(${r2((1 - kin) * PLATE.w - kout * 200)}px)`;
      else if (enter === 'unfold') { tf = `scaleY(${r2(Math.max(0.001, kin))})`; op = Math.min(1 - kout, seg(t, b.at, b.at + 0.15)); }
      set(box, 'transform', tf);
      set(box, 'opacity', r2(op));
      settling(box, kin < 1 || kout > 0);
      content.update(t, kin);
    },
  };
}

function header(parent, kickerText, tone_, right) {
  const row = el('div', { display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }, parent);
  text({ fontFamily: SANS, fontWeight: '600', fontSize: '22px', letterSpacing: '0.14em', textTransform: 'uppercase', color: tone(tone_) }, row, kickerText, { 'data-oneline': '1' });
  if (!right) return null;
  const box = el('div', { fontFamily: SANS, fontWeight: '600', fontSize: '30px', color: COLORS.ink, whiteSpace: 'nowrap' }, row, { 'data-text': '1' });
  const num = el('span', {}, box);
  el('span', { fontWeight: '500', color: COLORS.muted }, box, { text: ` ${right.label}` });
  return { box, num };
}

/** One rep: the start picture gives way to the end picture. */
function repPictures(parent, item, size, style = {}, tagAt = 'bottom') {
  const box = el('div', { position: 'relative', width: `${size[0]}px`, height: `${size[1]}px`, flex: 'none', border: `2px solid ${COLORS.hairline}`, borderRadius: '10px', background: '#fbfaf7', overflow: 'hidden', ...style }, parent);
  const a = el('img', { position: 'absolute', left: '0', top: '0', width: '100%', height: '100%', objectFit: 'contain' }, box, { src: item.startUrl, alt: `${item.name}, start` });
  const z = el('img', { position: 'absolute', left: '0', top: '0', width: '100%', height: '100%', objectFit: 'contain', opacity: '0' }, box, { src: item.endUrl, alt: `${item.name}, end` });
  const tag = el('div', { position: 'absolute', left: '12px', [tagAt]: '8px', fontFamily: SERIF, fontStyle: 'italic', fontWeight: '400', fontSize: '24px', color: COLORS.muted }, box, { 'data-text': '1' });
  const s = el('span', {}, tag, { text: 'start' });
  el('span', {}, tag, { text: ' → ' });
  const e = el('span', {}, tag, { text: 'end' });
  return {
    box,
    set(k) {
      set(a, 'opacity', r2(1 - k));
      set(z, 'opacity', r2(k));
      set(s, 'color', k < 0.5 ? COLORS.crimson : COLORS.muted);
      set(e, 'color', k >= 0.5 ? COLORS.crimson : COLORS.muted);
    },
  };
}

const CONTENT = {
  // the app's best-first exercises for a muscle; each pick shows one rep
  picks(ctx, b, box) {
    const c = b.content;
    const v = c.variant ?? 'list';
    const num = header(box, c.kicker, 'crimson', c.count ? { label: c.count.label } : null);
    const items = c.items;
    const t0 = b.at + 0.25, span = Math.max(0.3, (b.until - 0.1 - t0) / items.length);
    const stepAt = (t) => (t < t0 ? 0 : Math.min(items.length - 1, Math.floor((t - t0) / span)));
    const repK = (t, i) => clamp((t - (t0 + i * span) - span * 0.32) / (span * 0.3));
    let draw;
    if (v === 'list') {
      const body = el('div', { display: 'flex', gap: '26px', marginTop: '22px' }, box);
      const pics = items.map((it, i) => repPictures(body, it, [400, 384], i ? { position: 'absolute', visibility: 'hidden' } : {}));
      const holder = pics[0].box;
      pics.slice(1).forEach((p) => { holder.appendChild(p.box); Object.assign(p.box.style, { position: 'absolute', left: '-2px', top: '-2px', visibility: 'visible', opacity: '0', border: '0' }); });
      const list = el('div', { flex: '1', minWidth: '0', display: 'flex', flexDirection: 'column', gap: '10px' }, body);
      const rows = items.map((it, i) => {
        const row = el('div', { position: 'relative', minHeight: '108px', padding: '10px 0 10px 22px' }, list);
        const bar = el('div', { position: 'absolute', left: '0', top: '10px', bottom: '10px', width: '6px', borderRadius: '3px', background: COLORS.crimson, opacity: '0' }, row);
        text({ fontFamily: SANS, fontWeight: '600', fontSize: '22px', letterSpacing: '0.12em', color: COLORS.muted }, row, `No. ${i + 1}`);
        const name = text({ fontFamily: SERIF, fontWeight: '600', fontSize: '31px', lineHeight: '1.15' }, row, it.name);
        return { row, bar, name };
      });
      draw = (t) => {
        const cur = stepAt(t);
        pics.forEach((p, i) => { set(p.box, 'opacity', i === cur ? 1 : 0); p.set(i === cur ? repK(t, i) : 0); });
        rows.forEach((r, i) => {
          const a = b.at + 0.12 + i * 0.1, k = E(seg(t, a, a + 0.3)), on = t >= t0 && i === cur;
          set(r.row, 'opacity', r2(k));
          set(r.row, 'transform', `translateX(${r2((1 - k) * 30)}px)`);
          set(r.bar, 'opacity', on ? 1 : 0);
          set(r.name, 'color', on ? COLORS.crimson : COLORS.ink);
        });
      };
    } else if (v === 'carousel') {
      // the name on top, a big picture under it (pictures may run past the safe line; text may not)
      const stagebox = el('div', { position: 'relative', height: '600px', marginTop: '14px', overflow: 'hidden' }, box);
      const cards = items.map((it, i) => {
        const card = el('div', { position: 'absolute', left: '0', top: '0', width: '756px', display: 'flex', flexDirection: 'column', alignItems: 'center' }, stagebox);
        const meta = el('div', { display: 'flex', alignItems: 'baseline', gap: '14px', maxWidth: '740px', marginBottom: '12px' }, card);
        text({ fontFamily: SANS, fontWeight: '600', fontSize: '24px', letterSpacing: '0.12em', color: COLORS.crimson }, meta, `No. ${i + 1}`, { 'data-oneline': '1' });
        text({ fontFamily: SERIF, fontWeight: '600', fontSize: '34px', lineHeight: '1.15', whiteSpace: 'nowrap' }, meta, it.name, { 'data-oneline': '1' });
        const pic = repPictures(card, it, [520, 500], {}, 'top');
        return { card, pic };
      });
      // one card at a time, sliding the full width (no two names on screen at once)
      draw = (t) => {
        cards.forEach((cd, i) => {
          const a = t0 + i * span;
          const kin = i === 0 ? E(seg(t, b.at + 0.1, b.at + 0.45)) : IO(seg(t, a - 0.2, a + 0.2));
          const kout = i === items.length - 1 ? 0 : IO(seg(t, a + span - 0.2, a + span + 0.2));
          const x = i === 0 ? (1 - kin) * 60 - kout * 780 : (1 - kin) * 780 - kout * 780;
          set(cd.card, 'transform', `translateX(${r2(x)}px)`);
          set(cd.card, 'opacity', r2(i === 0 ? kin : 1));
          set(cd.card, 'visibility', (i === 0 || kin > 0) && kout < 1 ? 'visible' : 'hidden');
          settling(cd.card, (i > 0 && kin > 0 && kin < 1) || (kout > 0 && kout < 1));
          cd.pic.set(repK(t, i));
        });
      };
    } else {
      // grid: all picks side by side; the one being named does its rep and is framed
      const row = el('div', { display: 'grid', gridTemplateColumns: `repeat(${items.length}, minmax(0, 1fr))`, gap: '18px', marginTop: '22px' }, box);
      const cells = items.map((it, i) => {
        const cell = el('div', {}, row);
        const pic = repPictures(cell, it, [242, 232]);
        text({ fontFamily: SANS, fontWeight: '600', fontSize: '20px', letterSpacing: '0.12em', color: COLORS.muted, marginTop: '12px' }, cell, `No. ${i + 1}`);
        const name = text({ fontFamily: SERIF, fontWeight: '600', fontSize: '27px', lineHeight: '1.15', marginTop: '2px' }, cell, it.name);
        return { cell, pic, name };
      });
      draw = (t) => {
        const cur = stepAt(t);
        cells.forEach((cl, i) => {
          const a = b.at + 0.12 + i * 0.1, k = E(seg(t, a, a + 0.3)), on = t >= t0 && i === cur;
          set(cl.cell, 'opacity', r2(k));
          set(cl.cell, 'transform', `translateY(${r2((1 - k) * 24)}px)`);
          set(cl.pic.box, 'borderColor', on ? COLORS.crimson : COLORS.hairline);
          set(cl.name, 'color', on ? COLORS.crimson : COLORS.ink);
          cl.pic.set(i < cur ? 1 : i === cur ? repK(t, i) : 0);
        });
      };
    }
    return {
      update(t) {
        if (num) {
          // the count can wait for its own words ("over twelve hundred"): hidden until it starts
          const a = c.count.at ?? b.at + 0.15;
          const p = E(seg(t, a, a + 0.8));
          set(num.box, 'opacity', r2(seg(t, a - 0.05, a + 0.15)));
          num.num.textContent = fmt(c.count.value * p) + (p >= 1 ? c.count.suffix ?? '' : '');
        }
        draw(t);
      },
    };
  },

  // foods ranked for a nutrient, the app's ranking; the top food's share of a day in a ring
  bars(ctx, b, box) {
    const c = b.content;
    const v = c.variant ?? 'bars';
    const rows = c.rows;
    const max = rows[0].amount;
    const unit = rows[0].unit;
    text({ fontFamily: SANS, fontWeight: '600', fontSize: '22px', letterSpacing: '0.14em', textTransform: 'uppercase', color: COLORS.green, position: 'absolute', left: '28px', top: '26px' }, box, c.kicker, { 'data-oneline': '1' });
    let ring = null, pct = null;
    if (c.daily) {
      text({ position: 'absolute', left: '28px', top: '64px', width: '600px', fontFamily: SERIF, fontWeight: '600', fontSize: '34px', lineHeight: '1.2' }, box, `${shortName(rows[0].name)}, ${rows[0].serving}`);
      text({ position: 'absolute', left: '28px', top: '108px', width: '600px', fontFamily: SANS, fontWeight: '500', fontSize: '24px', color: COLORS.muted }, box, `of a ${fmt(c.daily)} ${unit} day`);
      const s = svg('svg', { width: 130, height: 130, style: { position: 'absolute', left: '654px', top: '14px' } }, box);
      svg('circle', { cx: 65, cy: 65, r: 52, style: { fill: 'none', stroke: COLORS.greenWash, strokeWidth: 13 } }, s);
      ring = svg('circle', { cx: 65, cy: 65, r: 52, transform: 'rotate(-90 65 65)', style: { fill: 'none', stroke: COLORS.green, strokeWidth: 13, strokeLinecap: 'round', strokeDasharray: '326.73' } }, s);
      pct = svg('text', { x: 65, y: 76, style: { fontFamily: SANS, fontWeight: 600, fontSize: '32px', fill: COLORS.ink, textAnchor: 'middle' } }, s);
    }
    el('div', { position: 'absolute', left: '28px', top: '166px', width: '756px', height: '2px', background: COLORS.ink }, box);
    // everything finishes growing at least 0.7 s before the panel leaves, however short it is
    const grow = v === 'columns' ? 0.7 : 0.6;
    const stagger = Math.max(0.05, Math.min(0.12, (b.until - b.at - 0.35 - grow - 0.7) / Math.max(1, rows.length - 1)));
    const at = (i) => b.at + 0.35 + i * stagger;
    let draw;
    if (v === 'bars') {
      const rs = rows.map((row, i) => {
        const r = el('div', { position: 'absolute', left: '28px', top: `${176 + i * 90}px`, width: '756px', height: '90px' }, box);
        text({ position: 'absolute', left: '0', top: '10px', fontFamily: SANS, fontWeight: '600', fontSize: '24px', color: COLORS.muted }, r, String(row.rank));
        text({ position: 'absolute', left: '36px', top: '4px', maxWidth: '560px', fontFamily: SERIF, fontWeight: '600', fontSize: '30px', lineHeight: '38px', whiteSpace: 'nowrap' }, r, shortName(row.name), { 'data-oneline': '1' });
        text({ position: 'absolute', left: '36px', top: '42px', fontFamily: SANS, fontWeight: '500', fontSize: '20px', color: COLORS.muted }, r, row.serving);
        const val = text({ position: 'absolute', right: '0', top: '4px', fontFamily: SANS, fontWeight: '600', fontSize: '30px', lineHeight: '38px' }, r, '');
        const track = el('div', { position: 'absolute', left: '36px', top: '72px', width: '720px', height: '10px', borderRadius: '5px', background: COLORS.greenWash }, r);
        const fill = el('div', { width: '0px', height: '10px', borderRadius: '5px', background: COLORS.green }, track);
        return { r, val, fill };
      });
      draw = (t) => rs.forEach((x, i) => {
        const p = E(seg(t, at(i), at(i) + 0.6));
        set(x.r, 'opacity', r2(seg(t, at(i) - 0.1, at(i) + 0.1)));
        x.val.textContent = `${fmt(rows[i].amount * p)} ${unit}`;
        set(x.fill, 'width', `${r2(720 * (rows[i].amount / max) * p)}px`);
      });
    } else if (v === 'columns') {
      const n = rows.length, slot = 756 / n, maxH = 270;
      const rs = rows.map((row, i) => {
        const col = el('div', { position: 'absolute', left: `${r2(28 + i * slot)}px`, top: '186px', width: `${r2(slot)}px`, height: '520px' }, box);
        const val = text({ position: 'absolute', left: '0', width: '100%', textAlign: 'center', fontFamily: SANS, fontWeight: '600', fontSize: '26px' }, col, '');
        const bar = el('div', { position: 'absolute', left: `${r2(slot / 2 - 30)}px`, bottom: '170px', width: '60px', height: '0px', borderRadius: '8px 8px 0 0', background: i === 0 ? COLORS.green : '#4f8a68' }, col);
        el('div', { position: 'absolute', left: '6px', right: '6px', bottom: '168px', height: '2px', background: COLORS.ink }, col);
        text({ position: 'absolute', left: '4px', right: '4px', top: '362px', textAlign: 'center', fontFamily: SERIF, fontWeight: '600', fontSize: '20px', lineHeight: '1.12' }, col, shortName(row.name));
        return { col, val, bar };
      });
      draw = (t) => rs.forEach((x, i) => {
        const p = E(seg(t, at(i), at(i) + 0.7));
        const h = maxH * (rows[i].amount / max) * p;
        set(x.col, 'opacity', r2(seg(t, at(i) - 0.1, at(i) + 0.1)));
        set(x.bar, 'height', `${r2(h)}px`);
        set(x.val, 'top', `${r2(350 - h - 38)}px`);
        x.val.textContent = fmt(rows[i].amount * p);
      });
    } else {
      // tiles: a 3 x 2 grid, each tile counts up with a small bar
      const rs = rows.slice(0, 6).map((row, i) => {
        const tile = el('div', { position: 'absolute', left: `${28 + (i % 3) * 258}px`, top: `${190 + Math.floor(i / 3) * 268}px`, width: '240px', height: '250px', border: `2px solid ${i === 0 ? COLORS.green : COLORS.hairline}`, borderRadius: '10px', padding: '16px 16px 0' }, box);
        text({ fontFamily: SANS, fontWeight: '600', fontSize: '20px', letterSpacing: '0.12em', color: COLORS.muted }, tile, `No. ${row.rank}`);
        const val = text({ fontFamily: SANS, fontWeight: '600', fontSize: '54px', lineHeight: '1.05', color: COLORS.green, marginTop: '6px', whiteSpace: 'nowrap' }, tile, '', { 'data-oneline': '1' });
        text({ fontFamily: SERIF, fontWeight: '600', fontSize: '25px', lineHeight: '1.15', marginTop: '8px' }, tile, shortName(row.name));
        const fill = el('div', { position: 'absolute', left: '16px', bottom: '18px', height: '8px', width: '0px', borderRadius: '4px', background: COLORS.green }, tile);
        return { tile, val, fill };
      });
      draw = (t) => rs.forEach((x, i) => {
        const p = E(seg(t, at(i), at(i) + 0.6));
        set(x.tile, 'opacity', r2(seg(t, at(i) - 0.1, at(i) + 0.1)));
        set(x.tile, 'transform', `translateY(${r2((1 - E(seg(t, at(i) - 0.1, at(i) + 0.3))) * 26)}px)`);
        x.val.textContent = `${fmt(rows[i].amount * p)} ${unit}`;
        set(x.fill, 'width', `${r2(208 * (rows[i].amount / max) * p)}px`);
      });
    }
    return {
      update(t) {
        if (ring) {
          const a = c.ringAt ?? Math.max(b.at + 0.45, Math.min(b.at + 1.0, b.until - 1.45));
          const p = E(seg(t, a, a + 0.75));
          const share = rows[0].amount / c.daily;
          ring.style.strokeDashoffset = String(r2(326.73 * (1 - Math.min(1, share) * p)));
          pct.textContent = `${Math.round(share * 100 * p)}%`;
        }
        draw(t);
      },
    };
  },
};

// ---------------------------------------------------------------- the end card, centred on the frame
function endCard(ctx, e) {
  const card = el('div', { position: 'absolute', zIndex: '20', left: '0', top: '0', width: `${W}px`, height: '1920px', background: COLORS.white, display: 'none' }, ctx.stage, { 'data-comp': 'end' });
  // symmetric 160 px margins: centred on x 540 and inside the platforms' safe area
  const col = el('div', { position: 'absolute', left: '160px', top: `${SAFE.t}px`, width: '760px', height: `${SAFE.b - SAFE.t}px`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }, card);
  const variant = e.variant ?? 'tiles';
  const centred = { 'data-center': '1' };
  let medal = null;
  if (variant === 'medallion' && e.medallion) {
    const ring = el('div', { width: '330px', height: '330px', borderRadius: '50%', border: `2px solid ${COLORS.ink}`, padding: '10px', marginBottom: '40px' }, col, centred);
    const disc = el('div', { width: '100%', height: '100%', borderRadius: '50%', overflow: 'hidden', position: 'relative', background: COLORS.white }, ring);
    const img = el('img', { position: 'absolute', left: '0', top: '0', transformOrigin: '0 0' }, disc, { src: e.medallion.url, alt: '' });
    const m = e.medallion;
    const sc = 306 / m.size;
    Object.assign(img.style, { width: `${m.width}px`, height: `${m.height}px`, transform: `translate(${r2(153 - m.x * sc)}px, ${r2(153 - m.y * sc)}px) scale(${sc})` });
    medal = ring;
  }
  const icon = variant === 'medallion' ? null : el('img', { width: variant === 'quiet' ? '190px' : '170px', height: variant === 'quiet' ? '190px' : '170px', borderRadius: '38px', display: 'block' }, col, { src: e.iconUrl, alt: 'Body Atlas app icon', ...centred });
  const name = el('div', { fontFamily: SERIF, fontWeight: '600', fontSize: variant === 'quiet' ? '140px' : '124px', lineHeight: '1', letterSpacing: '-0.01em', marginTop: icon ? '40px' : '0', padding: '0 6px 10px', whiteSpace: 'nowrap' }, col, { 'data-text': '1', 'data-oneline': '1', text: 'Body Atlas', ...centred });
  const tag = el('div', { fontFamily: SERIF, fontStyle: 'italic', fontWeight: '400', fontSize: '46px', color: COLORS.muted, marginTop: '6px' }, col, { 'data-text': '1', text: 'train & nutrition', ...centred });
  const rule = el('div', { height: '2px', background: COLORS.ink, width: '0px', margin: '44px 0' }, col, centred);
  let tiles = [];
  if (variant === 'tiles' && e.tiles) {
    const grid = el('div', { display: 'grid', gridTemplateColumns: `repeat(${e.tiles.length}, minmax(0, 1fr))`, gap: e.tiles.length > 3 ? '16px' : '24px', width: '760px' }, col, centred);
    tiles = e.tiles.map((tl) => {
      const box = el('div', { border: `2px solid ${COLORS.ink}`, borderRadius: '10px', padding: '20px 10px 24px', background: COLORS.white }, grid);
      const four = e.tiles.length > 3;
      const n = el('div', { fontFamily: SANS, fontWeight: '600', fontSize: four ? '42px' : '66px', lineHeight: '1', color: tone(tl.tone), whiteSpace: 'nowrap' }, box, { 'data-text': '1', 'data-oneline': '1' });
      el('div', { fontFamily: SERIF, fontWeight: '600', fontSize: four ? '27px' : '32px', lineHeight: '1.2', marginTop: '10px' }, box, { 'data-text': '1', text: tl.label });
      return { box, n, tl };
    });
  }
  const words = el('div', { fontFamily: SANS, fontWeight: '500', fontSize: '44px', letterSpacing: '0.02em', whiteSpace: 'nowrap', marginTop: tiles.length ? '56px' : '8px' }, col, { 'data-text': '1', 'data-oneline': '1', ...centred });
  const wordNodes = [];
  e.words.forEach((w, i) => {
    if (i) wordNodes.push({ node: el('span', { color: COLORS.crimson }, words, { text: ' · ' }), at: w.at });
    wordNodes.push({ node: el('span', {}, words, { text: w.text }), at: w.at });
  });
  const cta = el('div', { marginTop: '52px', background: COLORS.crimson, color: COLORS.white, borderRadius: '10px', padding: '22px 46px 24px', fontFamily: SANS, fontWeight: '600', fontSize: '40px', letterSpacing: '0.03em', whiteSpace: 'nowrap' }, col, { 'data-text': '1', 'data-oneline': '1', text: e.cta ?? 'Free on Google Play', ...centred });

  return {
    update(t) {
      const on = t >= e.at;
      set(card, 'display', on ? 'block' : 'none');
      if (!on) return;
      const kin = seg(t, e.at, e.at + 0.35);
      set(card, 'opacity', r2(kin));
      settling(card, kin < 1);
      set(col, 'transform', `translateY(${r2((1 - E(kin)) * 30)}px)`);
      const n0 = e.nameAt ?? e.at + 0.02, n1 = e.nameEnd ?? n0 + 0.8;
      if (icon) {
        set(icon, 'opacity', r2(seg(t, n0 - 0.05, n0 + 0.2)));
        set(icon, 'transform', `scale(${r2(0.88 + 0.12 * E(seg(t, n0 - 0.05, n0 + 0.35)))})`);
      }
      if (medal) {
        set(medal, 'opacity', r2(seg(t, e.at, e.at + 0.4)));
        set(medal, 'transform', `scale(${r2(0.94 + 0.06 * E(seg(t, e.at, e.at + 0.5)))})`);
      }
      set(name, 'clipPath', `inset(-10px ${r2((1 - E(seg(t, n0 + 0.05, n0 + 0.5))) * 100)}% -10px 0)`);
      set(tag, 'opacity', r2(seg(t, n1 - 0.4, n1 - 0.1)));
      set(rule, 'width', `${r2(520 * IO(seg(t, n1 - 0.25, n1 + 0.25)))}px`);
      tiles.forEach((x, i) => {
        const a = n1 - 0.1 + i * 0.15;
        const p = E(seg(t, a + 0.1, a + 0.8));
        set(x.box, 'opacity', r2(seg(t, a, a + 0.2)));
        set(x.box, 'transform', `translateY(${r2((1 - E(seg(t, a, a + 0.35))) * 30)}px)`);
        x.n.textContent = fmt(x.tl.value * p) + (p >= 1 ? x.tl.suffix ?? '' : '');
      });
      wordNodes.forEach((w) => set(w.node, 'opacity', r2(seg(t, w.at, w.at + 0.2))));
      const ca = e.ctaAt ?? (e.words.length ? e.words[e.words.length - 1].at + 0.45 : e.at + 1);
      set(cta, 'opacity', r2(seg(t, ca, ca + 0.3)));
      set(cta, 'transform', `translateY(${r2((1 - E(seg(t, ca, ca + 0.35))) * 18)}px)`);
    },
  };
}

const PARTS = { key, counter, panel };
