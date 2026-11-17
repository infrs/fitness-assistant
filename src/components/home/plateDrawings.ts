// The engraved drawings on home's Plates II and III and the helpers that draw them, free of React
// Native (and of imports), so the website build (scripts/site) can draw the same pictures as the app.

/** A point on the drawings' 100 x 100 grid. */
export type Point = readonly [number, number];

/**
 * A figure drawn like an engraving, on the 100 x 100 grid: closed outlines filled with a wash
 * and edged in ink (an outline inside another is a hole), and hatching and inner lines in ink.
 * The outlines change smoothly into the next drawing's; the lines fade out and the next ones in.
 */
export interface Engraving {
  /** Up to OUTLINES of them, the shape first. */
  outlines: Point[][];
  /** SVG path data for the hatching and inner lines; see `lines`. */
  lines: string;
  fill: string;
  ink: string;
}

/** Every drawing has this many outlines, so each can change into another; unused ones are a point. */
export const OUTLINES = 4;
/** Points round each outline, the same for all, so they can move point to point. */
export const POINTS = 56;

// --- Drawing helpers ------------------------------------------------------------------------

/** Points round an ellipse turned `turn` degrees, from angle `from` to `to` (0 is right, 90 down). */
export function arc(cx: number, cy: number, rx: number, ry: number, from: number, to: number, turn = 0, steps = 24): Point[] {
  const t = (turn * Math.PI) / 180;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const a = ((from + ((to - from) * i) / steps) * Math.PI) / 180;
    const x = rx * Math.cos(a);
    const y = ry * Math.sin(a);
    return [cx + x * Math.cos(t) - y * Math.sin(t), cy + x * Math.sin(t) + y * Math.cos(t)] as const;
  });
}

/** A box with rounded corners. */
export function roundedBox(x: number, y: number, w: number, h: number, r: number): Point[] {
  return [
    ...arc(x + w - r, y + r, r, r, 270, 360, 0, 6),
    ...arc(x + w - r, y + h - r, r, r, 0, 90, 0, 6),
    ...arc(x + r, y + h - r, r, r, 90, 180, 0, 6),
    ...arc(x + r, y + r, r, r, 180, 270, 0, 6),
  ];
}

/** Points along a quadratic curve from `a` to `b`, pulled towards `pull`, leaving out `a`. */
export function curve(a: Point, pull: Point, b: Point, steps = 8): Point[] {
  return Array.from({ length: steps }, (_, i) => {
    const t = (i + 1) / steps;
    const u = 1 - t;
    return [u * u * a[0] + 2 * u * t * pull[0] + t * t * b[0], u * u * a[1] + 2 * u * t * pull[1] + t * t * b[1]] as const;
  });
}

/** Points turned `turn` degrees about the origin, then moved to `to`. */
export function place(points: Point[], turn: number, to: Point): Point[] {
  const t = (turn * Math.PI) / 180;
  return points.map(([x, y]) => [to[0] + x * Math.cos(t) - y * Math.sin(t), to[1] + x * Math.sin(t) + y * Math.cos(t)] as const);
}

/** SVG path data for open lines, each a run of points. */
export function lines(...runs: Point[][]): string {
  return runs.map((run) => run.map(([x, y], i) => `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join('')).join('');
}

/** Straight lines, each from [x1, y1] to [x2, y2]. */
export function strokes(...pairs: (readonly [number, number, number, number])[]): string {
  return lines(...pairs.map(([x1, y1, x2, y2]) => [[x1, y1] as const, [x2, y2] as const]));
}

// --- Getting outlines ready to change ---------------------------------------------------------

/**
 * An outline as POINTS points evenly spaced along it, clockwise from its top, so that two
 * outlines change into each other without twisting.
 */
export function resample(outline: Point[]): number[] {
  const area = outline.reduce((sum, [x, y], i) => {
    const [nx, ny] = outline[(i + 1) % outline.length];
    return sum + x * ny - nx * y;
  }, 0);
  const ring = area < 0 ? [...outline].reverse() : outline;
  const top = ring.reduce((best, p, i) => (p[1] < ring[best][1] - 0.01 || (Math.abs(p[1] - ring[best][1]) <= 0.01 && p[0] < ring[best][0]) ? i : best), 0);
  const start = [...ring.slice(top), ...ring.slice(0, top)];
  const sides = start.map((p, i) => {
    const q = start[(i + 1) % start.length];
    return Math.hypot(q[0] - p[0], q[1] - p[1]);
  });
  const length = sides.reduce((a, b) => a + b, 0);
  const out: number[] = [];
  let side = 0;
  let walked = 0;
  for (let i = 0; i < POINTS; i++) {
    const at = (length * i) / POINTS;
    while (side < sides.length - 1 && walked + sides[side] < at) walked += sides[side++];
    const p = start[side];
    const q = start[(side + 1) % start.length];
    const t = sides[side] ? (at - walked) / sides[side] : 0;
    out.push(p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t);
  }
  return out;
}

/**
 * A drawing's outlines as one flat list of coordinates. Unused outlines are gathered at a point
 * on the shape's own edge (its top), where the ink they leave is hidden in the outline's.
 */
export function flatten(drawing: Engraving): number[] {
  if (drawing.outlines.length > OUTLINES) throw new Error(`A drawing has more than ${OUTLINES} outlines`);
  const shape = resample(drawing.outlines[0]);
  return Array.from({ length: OUTLINES }, (_, i) => {
    const outline = drawing.outlines[i];
    return outline ? resample(outline) : Array.from({ length: POINTS * 2 }, (_, k) => shape[k % 2]);
  }).flat();
}

// --- The drawings -----------------------------------------------------------------------------

/** Short upright strokes across x, from y1 to y2: hatching. */
function hatch(xs: number[], y1: number, y2: number) {
  return xs.map((x) => [x, y1, x, y2] as const);
}

/** A circle's outline, for the plate's rings. */
function ring(cx: number, cy: number, r: number): Point[] {
  return arc(cx, cy, r, r, 0, 360, 0, 40);
}

/** A dumbbell, a kettlebell, a weight plate and an incline bench, engraved in the exercise colour. */
export function equipmentDrawings(fill: string, ink: string): Engraving[] {
  // Kettlebell: a round bell with a flat base, and its handle, with the hole through it.
  const bell = (x: number, y: number): Point => [x, Math.min(y, 88)];
  const kettlebell: Point[] = [
    ...arc(50, 36, 20, 20, 180, 360),
    [70, 47.4],
    ...arc(50, 64, 26, 26, 320.3, 579.7, 0, 40).map(([x, y]) => bell(x, y)),
    [30, 36],
  ];
  const handleHole: Point[] = [...arc(50, 36, 12, 12, 180, 360, 0, 16), [62, 40.9], ...arc(50, 64, 26, 26, 297.5, 242.5, 0, 8), [38, 36]];

  return [
    {
      // Dumbbell from the side: two plates and a collar each end, the knurled grip between.
      outlines: [
        [
          [21, 30], [30, 30], [30, 47], [70, 47], [70, 30], [79, 30], [79, 36], [86, 36], [86, 46], [92, 46],
          [92, 54], [86, 54], [86, 64], [79, 64], [79, 70], [70, 70], [70, 53], [30, 53], [30, 70], [21, 70],
          [21, 64], [14, 64], [14, 54], [8, 54], [8, 46], [14, 46], [14, 36], [21, 36],
        ],
      ],
      lines: strokes(
        ...hatch([26.5, 28.2], 31.5, 68.5),
        ...hatch([75.5, 77.2], 31.5, 68.5),
        ...hatch([18.6, 19.9], 37.5, 62.5),
        ...hatch([83.6, 84.9], 37.5, 62.5),
        ...hatch([33, 67], 47.5, 52.5),
        ...hatch([38, 41, 44, 47, 50, 53, 56, 59, 62], 48.3, 51.7),
      ),
      fill,
      ink,
    },
    {
      outlines: [kettlebell, handleHole],
      lines: strokes(...[62, 65, 68, 71].map((x, i) => [x, 44 + i * 2.5, x, 85 - i * 3] as const), [40, 85.5, 60, 85.5]),
      fill,
      ink,
    },
    {
      // Weight plate, face on: the hub's hole and two grip slots go right through it.
      outlines: [ring(50, 50, 38), ring(50, 50, 6.5), roundedBox(39, 22, 22, 7, 3.5), roundedBox(39, 71, 22, 7, 3.5)],
      lines: lines(ring(50, 50, 33), ring(50, 50, 12)),
      fill,
      ink,
    },
    {
      // Incline bench from the side: the back raised, the seat, and the legs and feet of its frame.
      outlines: [
        [[14.8, 24.4], [21.2, 19.6], [44, 50], [86, 50], [88.5, 54], [86, 58], [39, 58]],
        [[76, 58], [80, 58], [80, 84], [90, 84], [90, 88], [68, 88], [68, 84], [76, 84]],
        [[44, 58], [48, 58], [48, 84], [58, 84], [58, 88], [34, 88], [34, 84], [44, 84]],
      ],
      lines: strokes([18.5, 22.5, 41, 53.5], [46, 54, 85, 54], [48, 66, 76, 60], ...hatch([52, 56, 60, 64, 68, 72], 55, 57.5)),
      fill,
      ink,
    },
  ];
}

/**
 * Foods that are among the app's richest sources of a mineral (per serving, in its own rankings),
 * each melting into that mineral's tile from the periodic table and out into the next food.
 */
export const PAIRS = [
  // The leaf first: it's the one that reads as food at a glance in a single colour.
  { food: 'spinach', symbol: 'Fe', number: 26 },
  { food: 'milk', symbol: 'Ca', number: 20 },
  { food: 'potato', symbol: 'K', number: 19 },
  { food: 'seeds', symbol: 'Mg', number: 12 },
] as const;

export type FoodShape = (typeof PAIRS)[number]['food'];

/** The tile all four minerals share. */
export const TILE = { x: 22, y: 22, w: 56, h: 56 };

/** A closed run of points, for an outline drawn as a line. */
const closed = (points: Point[]) => [...points, points[0]];

/**
 * A potato: a lumpy, tapering tuber with a sprout from one eye, its other eyes sunk in the skin,
 * the skin flecked, and shading along its underside.
 */
function potato(): Pick<Engraving, 'outlines' | 'lines'> {
  const lump = Array.from({ length: 72 }, (_, i) => {
    const a = (i / 72) * Math.PI * 2;
    const bump = 1 + 0.06 * Math.sin(3 * a + 0.6) + 0.03 * Math.sin(7 * a) + 0.08 * Math.cos(a);
    return [35 * bump * Math.cos(a), 21 * bump * Math.sin(a)] as const;
  });
  const eye = (x: number, y: number) => [...arc(x, y, 2.8, 1.4, 200, 340, -10, 6), ...arc(x, y - 0.4, 1.6, 0.9, 20, 160, -10, 4)];
  const flecks: Point[][] = [
    [30, 56], [40, 46], [47, 56], [52, 64], [58, 50], [66, 46], [70, 62], [38, 60], [61, 64], [44, 50],
  ].map(([x, y]) => [[x, y], [x + 1.4, y - 0.4]]);
  return {
    outlines: [place(lump, -10, [50, 54])],
    lines: lines(
      eye(34, 50),
      eye(55, 43),
      eye(66, 56),
      eye(45, 63),
      // A sprout from the eye at the top.
      [[55, 42], ...curve([55, 42], [55, 33], [61, 30], 6)],
      [[56.5, 35], ...curve([56.5, 35], [52, 32], [50, 34], 4)],
      ...flecks,
      arc(50, 54, 29.5, 17.6, 15, 75, -10, 12),
      arc(50, 54, 24.5, 14.6, 25, 65, -10, 10),
    ),
  };
}

/** A bottle of milk with its cap, its label, and shading down its side. */
function milk(): Pick<Engraving, 'outlines' | 'lines'> {
  const bottle: Point[] = [
    [43, 14],
    [57, 14],
    [57, 25],
    ...curve([57, 25], [68, 27], [68, 40]),
    [68, 84],
    ...curve([68, 84], [68, 90], [62, 90], 4),
    [38, 90],
    ...curve([38, 90], [32, 90], [32, 84], 4),
    [32, 40],
    ...curve([32, 40], [32, 27], [43, 25]),
  ];
  return {
    outlines: [bottle, roundedBox(41.5, 8, 17, 6, 1.5)],
    lines:
      strokes([43, 19, 57, 19], [62.5, 42, 62.5, 87], [64.5, 41, 64.5, 87], [66.3, 41, 66.3, 85]) +
      lines(closed([[36, 52], [58, 52], [58, 70], [36, 70]])),
  };
}

/** A spinach leaf on its stalk, with its midrib and veins. */
function spinach(): Pick<Engraving, 'outlines' | 'lines'> {
  const length = 60;
  const half = (t: number) => 17 * Math.sin(Math.PI * Math.min(1, t * 1.05)) ** 0.75 * (1 - 0.3 * t) * (1 + 0.04 * Math.sin(t * 28));
  const steps = Array.from({ length: 25 }, (_, i) => i / 24);
  const leaf: Point[] = [
    ...steps.map((t) => [half(t), -length * t] as const),
    ...[...steps].reverse().map((t) => [-half(t), -length * t] as const),
    [-1.3, 3],
    [-1.3, 15],
    [1.3, 15],
    [1.3, 3],
  ];
  const turn = 35;
  const base: Point = [36, 76];
  const veins = [0.18, 0.32, 0.46, 0.6, 0.74].flatMap((t) => [
    place([[0, -length * t], [0.75 * half(t + 0.1), -length * (t + 0.1)]], turn, base),
    place([[0, -length * t], [-0.75 * half(t + 0.1), -length * (t + 0.1)]], turn, base),
  ]);
  return {
    outlines: [place(leaf, turn, base)],
    lines: lines(place([[0, 0], [0, -length * 0.95]], turn, base), ...veins),
  };
}

/** Three pumpkin seeds, each with the raised rim round its edge. */
function seeds(): Pick<Engraving, 'outlines' | 'lines'> {
  const seed = Array.from({ length: 40 }, (_, i) => {
    const a = (i / 40) * Math.PI * 2;
    const taper = 1 - 0.75 * ((1 - Math.cos(a)) / 2) ** 2;
    return [10 * Math.sin(a) * taper, -16 * Math.cos(a)] as const;
  });
  const rim = seed.map(([x, y]) => [x * 0.72, y * 0.72 - 1] as const);
  const placed: [number, Point][] = [
    [-32, [31, 54]],
    [0, [50, 45]],
    [32, [69, 54]],
  ];
  return {
    outlines: placed.map(([turn, at]) => place(seed, turn, at)),
    lines: lines(...placed.map(([turn, at]) => closed(place(rim, turn, at)))),
  };
}

export const FOODS: Record<FoodShape, () => Pick<Engraving, 'outlines' | 'lines'>> = { potato, milk, spinach, seeds };
