import { useMemo } from 'react';
import Animated, { useAnimatedProps, useDerivedValue, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { phase, shown } from './plateClock';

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
const OUTLINES = 4;
/** Points round each outline, the same for all, so they can move point to point. */
const POINTS = 56;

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
function resample(outline: Point[]): number[] {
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
function flatten(drawing: Engraving): number[] {
  if (drawing.outlines.length > OUTLINES) throw new Error(`A drawing has more than ${OUTLINES} outlines`);
  const shape = resample(drawing.outlines[0]);
  return Array.from({ length: OUTLINES }, (_, i) => {
    const outline = drawing.outlines[i];
    return outline ? resample(outline) : Array.from({ length: POINTS * 2 }, (_, k) => shape[k % 2]);
  }).flat();
}

/** SVG path data for the outlines part way from one drawing (`a`) to the next (`b`). */
function outlinePath(a: number[], b: number[], t: number): string {
  'worklet';
  let d = '';
  for (let o = 0; o < OUTLINES; o++) {
    for (let i = 0; i < POINTS; i++) {
      const k = (o * POINTS + i) * 2;
      const x = a[k] + (b[k] - a[k]) * t;
      const y = a[k + 1] + (b[k + 1] - a[k + 1]) * t;
      d += `${i ? 'L' : 'M'}${x.toFixed(2)} ${y.toFixed(2)}`;
    }
    d += 'Z';
  }
  return d;
}

const AnimatedPath = Animated.createAnimatedComponent(Path);

interface EngravedFigureProps {
  drawings: Engraving[];
  clock: SharedValue<number>;
  /** The side of the square the grid is drawn in. */
  size: number;
}

/**
 * Engraved drawings that change into one another in turn, as the clock goes round. Drawings in
 * other colours (a food and its mineral's tile) each have their own copy of the moving outline,
 * and the colours cross-fade between them.
 */
export function EngravedFigure({ drawings, clock, size }: EngravedFigureProps) {
  const shapes = useMemo(() => drawings.map(flatten), [drawings]);
  const looks = useMemo(() => [...new Set(drawings.map((d) => `${d.fill}|${d.ink}`))], [drawings]);
  // An ink line about 1.2 points wide whatever the size.
  const hairline = (1.2 * 100) / size;

  const outline = useDerivedValue(() => {
    const { from, to, change } = phase(clock.get(), shapes.length);
    return outlinePath(shapes[from], shapes[to], change);
  });

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      {looks.map((look) => {
        const [fill, ink] = look.split('|');
        const pictures = drawings.flatMap((d, i) => (`${d.fill}|${d.ink}` === look ? [i] : []));
        return <Outline key={look} d={outline} fill={fill} ink={ink} width={hairline} pictures={pictures} steps={drawings.length} clock={clock} />;
      })}
      {drawings.map((drawing, i) => (
        <Lines key={i} d={drawing.lines} ink={drawing.ink} width={hairline * 0.85} picture={i} steps={drawings.length} clock={clock} />
      ))}
    </Svg>
  );
}

/** The moving outline in one fill and ink, there as much as the drawings in those colours are. */
function Outline({
  d,
  fill,
  ink,
  width,
  pictures,
  steps,
  clock,
}: {
  d: SharedValue<string>;
  fill: string;
  ink: string;
  width: number;
  pictures: number[];
  steps: number;
  clock: SharedValue<number>;
}) {
  const props = useAnimatedProps(() => {
    const now = clock.get();
    return { d: d.get(), opacity: pictures.reduce((sum, picture) => sum + shown(now, steps, picture), 0) };
  });
  return <AnimatedPath animatedProps={props} fill={fill} stroke={ink} fillRule="evenodd" strokeWidth={width} strokeLinejoin="round" />;
}

/**
 * A drawing's hatching, there while it holds: it goes in the first moments of a change and comes
 * back in the last, so it never hangs outside an outline that's on its way to another shape.
 */
function Lines({ d, ink, width, picture, steps, clock }: { d: string; ink: string; width: number; picture: number; steps: number; clock: SharedValue<number> }) {
  const props = useAnimatedProps(() => {
    const { from, to, change } = phase(clock.get(), steps);
    const fade = (x: number) => Math.min(1, Math.max(0, x / 0.15));
    return { opacity: from === picture ? fade(0.15 - change) : to === picture ? fade(change - 0.85) : 0 };
  });
  if (!d) return null;
  return <AnimatedPath d={d} animatedProps={props} fill="none" stroke={ink} strokeWidth={width} strokeLinecap="round" />;
}
