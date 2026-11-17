// The website home's plates: the same four living figures as the app's home (src/components/home),
// drawn as static SVG and CSS so the page needs no script. The engraved drawings come from the
// app's own src/components/home/plateDrawings.ts; their outlines change into one another with SVG
// <animate> on the same timing as the app (src/components/home/plateClock.ts).

import { equipmentDrawings, flatten, FOODS, OUTLINES, PAIRS, POINTS, roundedBox, TILE, type Engraving } from '../../src/components/home/plateDrawings.ts';

/** As plateClock.ts: each picture's whole step, and the change into the next at its end (seconds). */
const STEP = 3.2;
const CHANGE = 0.9;
const HOLD = STEP - CHANGE;
/** The plates change one after another across the grid, this far apart. */
const WAVE = 0.8;

const n = (x: number) => Number(x.toFixed(4)).toString();

/** SVG path data for a flattened drawing, as Engraving.tsx's outlinePath draws it. */
function outlinePath(shape: number[]): string {
  let d = '';
  for (let o = 0; o < OUTLINES; o++) {
    for (let i = 0; i < POINTS; i++) {
      const k = (o * POINTS + i) * 2;
      d += `${i ? 'L' : 'M'}${shape[k].toFixed(2)} ${shape[k + 1].toFixed(2)}`;
    }
    d += 'Z';
  }
  return d;
}

/**
 * An <animate> for a value that is `at(picture)` while a picture holds and moves straight to the
 * next one's through each change (outline shapes, and how much a look shows).
 */
function stepAnimate(attr: string, values: string[], begin: number): string {
  const steps = values.length;
  const total = steps * STEP;
  const times: number[] = [];
  const vals: string[] = [];
  for (let i = 0; i < steps; i++) {
    times.push(i * STEP, i * STEP + HOLD);
    vals.push(values[i], values[i]);
  }
  times.push(total);
  vals.push(values[0]);
  const splines = times.slice(1).map(() => '0.42 0 0.58 1').join(';');
  return `<animate attributeName="${attr}" dur="${n(total)}s" begin="${n(begin)}s" repeatCount="indefinite" calcMode="spline" keyTimes="${times.map((t) => n(t / total)).join(';')}" keySplines="${splines}" values="${vals.join(';')}"/>`;
}

/**
 * Opacity for a picture's hatching (and a tile's symbol): there while it holds, gone in the first
 * moments of a change away and back in the last moments of the change into it, as Engraving.tsx.
 */
function linesAnimate(picture: number, steps: number, begin: number): string {
  const total = steps * STEP;
  const fade = 0.15 * CHANGE;
  const keys: [number, number][] = [];
  for (let i = 0; i < steps; i++) {
    const on = i === picture;
    const next = (i + 1) % steps === picture;
    keys.push([i * STEP, on ? 1 : 0], [i * STEP + HOLD, on ? 1 : 0], [i * STEP + HOLD + fade, 0], [(i + 1) * STEP - fade, 0]);
    if (next) keys.push([(i + 1) * STEP - 0.0001, 1]);
  }
  keys.push([total, picture === 0 ? 1 : 0]);
  const sorted = keys.sort((a, b) => a[0] - b[0]).filter((k, i, all) => i === 0 || k[0] > all[i - 1][0]);
  return `<animate attributeName="opacity" dur="${n(total)}s" begin="${n(begin)}s" repeatCount="indefinite" keyTimes="${sorted.map(([t]) => n(t / total)).join(';')}" values="${sorted.map(([, v]) => v).join(';')}"/>`;
}

/**
 * Engraved drawings changing into one another, as EngravedFigure in Engraving.tsx. Colours are
 * class names (see style.css), so the figure follows light and dark. `looks` maps a drawing's
 * fill to its class.
 */
function engravedSvg(drawings: Engraving[], begin: number, extra = ''): string {
  const shapes = drawings.map((d) => outlinePath(flatten(d)));
  const looks = [...new Set(drawings.map((d) => d.fill))];
  const outlines = looks
    .map((look) => {
      const shown = drawings.map((d) => (d.fill === look ? '1' : '0'));
      return `<path class="${look}" fill-rule="evenodd" d="${shapes[0]}" opacity="${shown[0]}">${stepAnimate('d', shapes, begin)}${looks.length > 1 ? stepAnimate('opacity', shown, begin) : ''}</path>`;
    })
    .join('');
  const hatching = drawings
    .map((d, i) => (d.lines ? `<path class="hatch ${d.fill}" d="${d.lines}" opacity="${i === 0 ? 1 : 0}">${linesAnimate(i, drawings.length, begin)}</path>` : ''))
    .join('');
  return `<svg class="engraving" viewBox="0 0 100 100" aria-hidden="true">${outlines}${hatching}${extra}</svg>`;
}

/** Plate II: a dumbbell, a kettlebell, a weight plate and an incline bench, in the exercise colour. */
export function equipmentFigure(): string {
  return `<div class="float">${engravedSvg(equipmentDrawings('ex', 'ex'), WAVE)}</div>`;
}

/** Plate III: foods melting into the tile of the mineral they're rich in, and out into the next food. */
export function foodFigure(): string {
  const drawings = PAIRS.flatMap((pair): Engraving[] => [
    { ...FOODS[pair.food](), fill: 'food', ink: 'food' },
    { outlines: [roundedBox(TILE.x, TILE.y, TILE.w, TILE.h, 7)], lines: '', fill: 'tile', ink: 'tile' },
  ]);
  const begin = WAVE * 2;
  const symbols = PAIRS.map(
    (pair, i) =>
      `<g class="symbol" opacity="0">${linesAnimate(i * 2 + 1, drawings.length, begin)}<text x="${TILE.x + 5}" y="${TILE.y + 12}" class="num">${pair.number}</text><text x="50" y="${TILE.y + TILE.h / 2 + 8.5}" text-anchor="middle" class="sym">${pair.symbol}</text></g>`,
  ).join('');
  return `<div class="float">${engravedSvg(drawings, begin, symbols)}</div>`;
}

/** Plate IV: a daybook's month, as JournalFigure.tsx: workouts washed, food days ruled. */
export function journalFigure(): string {
  const days = 'wf.wfwfwf.f..wfwf.wf.wfwfwfwff.wfwf.'.split('');
  const gap = 2;
  // Seven days across the page's inside (x 14 to 86).
  const cell = (72 - gap * 6) / 7;
  const x0 = 14;
  const y0 = 26;
  const weeks = Array.from({ length: 5 }, (_, w) => {
    const cells = days
      .slice(w * 7, w * 7 + 7)
      .map((day, d) => {
        const x = x0 + d * (cell + gap);
        const y = y0 + w * (cell * 1.15 + gap);
        const h = cell * 1.15;
        return (
          `<rect x="${n(x)}" y="${n(y)}" width="${cell}" height="${n(h)}" rx="0.8" class="day${day === 'w' ? ' worked' : ''}"/>` +
          (day !== '.' ? `<line x1="${n(x + 1.8)}" x2="${n(x + cell - 1.8)}" y1="${n(y + h - 1.4)}" y2="${n(y + h - 1.4)}" class="rule"/>` : '') +
          (day === 'w' ? `<rect x="${n(x + cell / 2 - 0.9)}" y="${n(y + h * 0.22)}" width="1.8" height="${n(cell * 0.42)}" rx="0.6" class="mark"/>` : '')
        );
      })
      .join('');
    return `<g class="week" style="--w:${w}">${cells}</g>`;
  }).join('');
  return `<div class="float"><svg class="journal" viewBox="0 0 100 100" aria-hidden="true"><rect x="9" y="8" width="82" height="86" rx="2.5" class="page"/><line x1="14" x2="86" y1="15" y2="15" class="heading thick"/><line x1="14" x2="86" y1="18" y2="18" class="heading"/>${weeks}</svg></div>`;
}

/** Plate I: the body's layers in turn, a line sweeping head to hips over each, as AnatomyFigure.tsx. */
export function anatomyFigure(): string {
  const layer = (name: string) => `<img src="/img/plates/${name}.webp" width="600" height="660" alt="">`;
  return `<div class="anatomy" aria-hidden="true">
            ${layer('muscles')}
            <div class="sweep s1">${layer('organs')}</div>
            <div class="sweep s2">${layer('bones')}</div>
            <div class="sweep s3">${layer('muscles')}</div>
            <i class="sweep-line"></i>
            <span class="layer-name l0"><b class="dot ex"></b>Muscles</span>
            <span class="layer-name l1"><b class="dot food"></b>Organs</span>
            <span class="layer-name l2"><b class="dot bone"></b>Bones</span>
          </div>`;
}
