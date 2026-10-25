import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { DISPLAY_BOLD } from '../../fonts';
import { Text } from '../ui/Text';
import { arc, curve, EngravedFigure, lines, place, roundedBox, strokes, type Engraving, type Point } from './Engraving';
import { Floating } from './Floating';
import { shown } from './plateClock';

/**
 * Foods that are among the app's richest sources of a mineral (per serving, in its own rankings),
 * each melting into that mineral's tile from the periodic table and out into the next food.
 */
const PAIRS = [
  // The leaf first: it's the one that reads as food at a glance in a single colour.
  { food: 'spinach', symbol: 'Fe', number: 26 },
  { food: 'milk', symbol: 'Ca', number: 20 },
  { food: 'potato', symbol: 'K', number: 19 },
  { food: 'seeds', symbol: 'Mg', number: 12 },
] as const;

type FoodShape = (typeof PAIRS)[number]['food'];

/** The tile all four minerals share. */
const TILE = { x: 22, y: 22, w: 56, h: 56 };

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

const FOODS: Record<FoodShape, () => Pick<Engraving, 'outlines' | 'lines'>> = { potato, milk, spinach, seeds };

interface FoodFigureProps {
  /** The food colour's wash and ink, for the foods. */
  wash: string;
  ink: string;
  /** The food colour on the tiles, and the text on it. */
  tile: string;
  onTile: string;
  clock: SharedValue<number>;
  size: number;
}

/** Foods and the minerals they're rich in, floating and blending into one another in turn. */
export function FoodFigure({ wash, ink, tile, onTile, clock, size }: FoodFigureProps) {
  const drawings = useMemo(
    () =>
      PAIRS.flatMap((pair): Engraving[] => [
        { ...FOODS[pair.food](), fill: wash, ink },
        { outlines: [roundedBox(TILE.x, TILE.y, TILE.w, TILE.h, 7)], lines: '', fill: tile, ink: tile },
      ]),
    [wash, ink, tile],
  );
  const unit = size / 100;
  return (
    <Floating clock={clock} steps={drawings.length} size={size}>
      <View style={{ width: size, height: size }}>
        <EngravedFigure drawings={drawings} clock={clock} size={size} />
        {PAIRS.map((pair, i) => (
          <MineralSymbol
            key={pair.symbol}
            symbol={pair.symbol}
            number={pair.number}
            picture={i * 2 + 1}
            steps={drawings.length}
            clock={clock}
            unit={unit}
            color={onTile}
          />
        ))}
      </View>
    </Floating>
  );
}

/** A mineral's symbol and atomic number, showing while its tile does. */
function MineralSymbol({
  symbol,
  number,
  picture,
  steps,
  clock,
  unit,
  color,
}: {
  symbol: string;
  number: number;
  picture: number;
  steps: number;
  clock: SharedValue<number>;
  unit: number;
  color: string;
}) {
  // Fades in only as the tile settles, and out as soon as it starts to change.
  const style = useAnimatedStyle(() => ({ opacity: shown(clock.get(), steps, picture) ** 3 }));
  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.symbol, { left: TILE.x * unit, top: TILE.y * unit, width: TILE.w * unit, height: TILE.h * unit }, style]}
    >
      <Text style={[styles.number, { color, top: 4 * unit, start: 5 * unit, fontSize: 9 * unit, lineHeight: 11 * unit }]}>
        {number}
      </Text>
      <Text style={{ color, fontFamily: DISPLAY_BOLD, fontSize: 24 * unit, lineHeight: 30 * unit }}>{symbol}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  symbol: { position: 'absolute', alignItems: 'center', justifyContent: 'center' },
  number: { position: 'absolute', fontWeight: '600' },
});
