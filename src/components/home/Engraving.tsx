import { useMemo } from 'react';
import Animated, { useAnimatedProps, useDerivedValue, type SharedValue } from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { phase, shown } from './plateClock';
import { flatten, OUTLINES, POINTS, type Engraving } from './plateDrawings';

export { arc, curve, lines, place, roundedBox, strokes, type Engraving, type Point } from './plateDrawings';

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
