import { StyleSheet, View } from 'react-native';
import type { Target } from '../../data/dailyTargets';
import type { NutrientDef, NutrientKey } from '../../data/nutrients';
import { dangerColor, usePalette } from '../../theme';

/** How far along the bar a limit sits, so going past it shows as more bar, in red. */
const LIMIT_AT = 0.8;

/**
 * How much of an amount an upper limit counts: all of it, the part from the person's own foods
 * (for limits on supplements), or the part that's another nutrient (vitamin A's retinol).
 */
export function ulAmountOf(def: NutrientDef, amount: number, partOf: (key: NutrientKey) => number, ownFoods: number): number {
  if (!def.ulCounts) return amount;
  return def.ulCounts === 'supplements' ? ownFoods : partOf(def.ulCounts);
}

export interface BarReading {
  /** How much of the bar is filled, 0 to 1. */
  fill: number;
  /** Where its marks go, 0 to 1: the need met, and the limit. */
  marks: { at: number; limit: boolean }[];
  /** At or past a limit, or an upper limit: drawn in red. */
  danger: boolean;
}

/**
 * How a nutrient's bar reads for an amount:
 * - against a need, filling up to it;
 * - once past the need, against its upper limit if it has one, with the need and the limit
 *   marked, red at the limit;
 * - for one to keep under (sodium, caffeine, oxalate), against that limit, marked, red at it.
 */
export function barReading(amount: number, target: Target | null, ul?: number, ulAmount = amount): BarReading | null {
  if (target?.limit) {
    const scale = target.amount / LIMIT_AT;
    return { fill: Math.min(1, amount / scale), marks: [{ at: LIMIT_AT, limit: true }], danger: amount >= target.amount };
  }
  // An upper limit that counts only part of the amount (supplements, or retinol) shows once there's some of that part.
  if (ul !== undefined && ulAmount > 0 && (!target || amount > target.amount)) {
    const scale = ul / LIMIT_AT;
    const marks = [{ at: LIMIT_AT, limit: true }, ...(target ? [{ at: target.amount / scale, limit: false }] : [])];
    return { fill: Math.min(1, amount / scale), marks, danger: ulAmount >= ul };
  }
  if (!target) return null;
  return { fill: Math.min(1, amount / target.amount), marks: [], danger: false };
}

/** A nutrient's bar, in `color` until a limit is reached, with its marks (see barReading). */
export function NutrientBar({ reading, color, height = 8, minFill = 0 }: { reading: BarReading; color: string; height?: number; minFill?: number }) {
  const palette = usePalette();
  const fill = reading.danger ? dangerColor(palette) : color;
  return (
    <View style={[styles.track, { height, borderRadius: height / 2, backgroundColor: palette.cardPressed }]}>
      <View style={{ height, borderRadius: height / 2, width: `${Math.max(minFill, reading.fill) * 100}%`, backgroundColor: fill }} />
      {reading.marks.map((mark) => (
        <View
          key={mark.at}
          style={[
            styles.mark,
            { start: `${mark.at * 100}%`, height: height + 6, top: -3, backgroundColor: mark.limit ? dangerColor(palette) : palette.textMuted },
          ]}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  // Not clipped, so the marks stand a little above and below it.
  track: { justifyContent: 'center' },
  mark: { position: 'absolute', width: 2, marginStart: -1, borderRadius: 1 },
});
