import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { DISPLAY_BOLD } from '../../fonts';
import { Text } from '../ui/Text';
import { EngravedFigure } from './Engraving';
import { FOODS, PAIRS, roundedBox, TILE, type Engraving } from './plateDrawings';
import { Floating } from './Floating';
import { shown } from './plateClock';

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
    <Floating size={size}>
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
