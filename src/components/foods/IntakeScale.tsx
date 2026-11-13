import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, View, type TextStyle } from 'react-native';
import { amountOf } from '../../data/foodBenefits';
import { formatAmount } from '../../data/format';
import { dayKey } from '../../data/journal';
import type { Target } from '../../data/dailyTargets';
import type { NutrientDef } from '../../data/nutrients';
import { CAPTION, DISPLAY, DISPLAY_ITALIC } from '../../fonts';
import { t } from '../../i18n';
import { useJournalDay } from '../../journal';
import { dangerColor, readableOnWhite, usePalette } from '../../theme';
import { ulAmountOf } from '../ui/NutrientBar';
import { Text } from '../ui/Text';

/** The bar's height; its marks stand this much above and below it, as the food lists' bars do. */
const BAR = 6;
const MARK_OVER = 4;
/** How wide a mark's name may be. */
const NAME = 90;

/**
 * A nutrient's day measured off like a scale on a plate: a flat bar filled in the food's green
 * with what's been eaten today, a graphite mark where there's enough, and a red mark at the most to
 * have, past which the bar turns red. For one to keep low, the red mark is the line to stay under.
 * A tap opens the numbers and what the red mark means.
 */
export function IntakeScale({ nutrient, need }: { nutrient: NutrientDef; need: Target | null }) {
  const palette = usePalette();
  const [open, setOpen] = useState(false);
  const [width, setWidth] = useState(0);
  const day = useJournalDay(dayKey(new Date()));
  const foods = day?.foods ?? [];
  const today = foods.reduce((sum, e) => sum + amountOf(e, nutrient.key), 0) + (nutrient.key === 'water' ? (day?.water ?? 0) : 0);
  const ownFoods = foods.filter((e) => e.food.id < 0).reduce((sum, e) => sum + amountOf(e, nutrient.key), 0);
  const ulToday = ulAmountOf(nutrient, today, (key) => foods.reduce((sum, e) => sum + amountOf(e, key), 0), ownFoods);

  const keepLow = !!need?.limit;
  const most = keepLow ? need!.amount : nutrient.ul;
  const enough = need && !need.limit ? need.amount : undefined;
  if (most === undefined && enough === undefined) return null;

  // The scale runs a little past the furthest of the marks and today's amount.
  const end = Math.max(most ?? (enough ?? 0) * 1.6, enough ?? 0, today) * (most !== undefined ? 1.2 : 1.1);
  const at = (amount: number) => Math.min(100, (amount / end) * 100);
  /**
   * Where a mark's name sits: centred under it, or set from the mark's side near either end of the
   * scale. When the other mark is too close for both names to be centred, each name runs outward from
   * its own mark: the left one ends at it, the right one starts at it.
   */
  const nameAt = (amount: number, other: number | undefined): TextStyle => {
    const x = (at(amount) / 100) * width;
    if (other !== undefined) {
      const xOther = (at(other) / 100) * width;
      if (Math.abs(x - xOther) < NAME) {
        // Each name gets the room between its mark and its end of the scale.
        return x <= xOther
          ? { width: 'auto', start: 0, end: Math.max(0, width - x - 3), textAlign: 'right' }
          : { width: 'auto', start: Math.max(0, x - 3), end: 0, textAlign: 'left' };
      }
    }
    if (x < NAME / 2) return { start: Math.max(0, x - 4), textAlign: 'left' };
    if (x > width - NAME / 2) return { end: Math.max(0, width - x - 4), textAlign: 'right' };
    return { start: x - NAME / 2 };
  };
  const red = dangerColor(palette);
  const green = palette.dark ? palette.food : readableOnWhite(palette.food);
  const over = most !== undefined && ulToday >= most;
  // In red past the most; graphite for one to keep low, as in the food lists; else the food's green.
  const ink = over ? red : keepLow ? palette.textMuted : green;
  const unit = nutrient.unit;
  const mostName = keepLow ? t('Keep under, a day') : t('The most to have, a day');

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      accessibilityLabel={[
        `${t('Eaten today')}: ${formatAmount(today, unit)}`,
        enough !== undefined && `${t('Enough for you, a day')}: ${formatAmount(enough, unit)}`,
        most !== undefined && `${mostName}: ${formatAmount(most, unit)}`,
      ]
        .filter(Boolean)
        .join(', ')}
      onPress={() => setOpen((o) => !o)}
      style={({ pressed }) => [styles.plate, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
    >
      <View style={styles.head}>
        <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Eaten today')}</Text>
        <Text style={[styles.amount, { color: ink }]}>{formatAmount(today, unit)}</Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={palette.textMuted} />
      </View>

      {/* The scale: today's amount filled in, the marks standing over it. */}
      <View style={styles.scale}>
        <View style={[styles.track, { backgroundColor: palette.cardPressed }]}>
          <View style={[styles.fill, { width: `${at(today)}%`, backgroundColor: ink }]} />
        </View>
        {enough !== undefined && <View style={[styles.mark, { start: `${at(enough)}%`, backgroundColor: palette.text }]} />}
        {most !== undefined && <View style={[styles.mark, { start: `${at(most)}%`, backgroundColor: red }]} />}
      </View>
      {/* Each mark named under it in italic, like the labels on a plate. */}
      <View style={styles.names} onLayout={(event) => event.nativeEvent.layout.width > 0 && setWidth(event.nativeEvent.layout.width)}>
        {enough !== undefined && (
          <Text style={[styles.markName, nameAt(enough, most), { color: palette.text }]} numberOfLines={1}>
            {t('enough')}
          </Text>
        )}
        {most !== undefined && (
          <Text style={[styles.markName, nameAt(most, enough), { color: red }]} numberOfLines={1}>
            {keepLow ? t('keep under') : t('the most')}
          </Text>
        )}
      </View>

      {open && (
        <View style={[styles.details, { borderColor: palette.border }]}>
          <Row label={t('Eaten today')} value={formatAmount(today, unit)} color={ink} first />
          {enough !== undefined && <Row label={t('Enough for you, a day')} value={formatAmount(enough, unit)} />}
          {most !== undefined && <Row label={mostName} value={formatAmount(most, unit)} color={red} />}
          <Text style={[styles.explain, { color: palette.textMuted }]}>
            {keepLow
              ? t('Health guidelines advise staying under this each day. Past it, the bar turns red.')
              : nutrient.ulCounts === 'supplements'
                ? t('This is the most that’s safe a day from supplements and fortified foods. Ordinary food is safe, so only your own foods, like a multivitamin, count toward it.')
                : nutrient.ulCounts === 'retinol'
                  ? t('Only retinol counts toward the most a day: the ready-made vitamin A in animal foods and supplements. Beta-carotene from plants doesn’t.')
                  : most !== undefined
                    ? t('This is the most a day that’s safe for nearly everyone, from food and supplements together. Anywhere from enough up to it is fine.')
                    : t('No safe maximum a day has been set for it.')}
          </Text>
        </View>
      )}
    </Pressable>
  );
}

/** A line of the numbers: its name in the serif, the amount in the sans, under a hairline rule. */
function Row({ label, value, color, first = false }: { label: string; value: string; color?: string; first?: boolean }) {
  const palette = usePalette();
  return (
    <View style={[styles.row, !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border }]}>
      <Text style={[styles.rowLabel, { color: palette.text }]}>{label}</Text>
      <Text style={[styles.rowValue, { color: color ?? palette.text }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  plate: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 14, paddingTop: 10, paddingBottom: 8 },
  head: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginBottom: 10 },
  caption: { ...CAPTION, flex: 1 },
  amount: { fontSize: 15, fontWeight: '600', fontVariant: ['tabular-nums'] },
  // Not clipped, so the marks stand above and below the bar.
  scale: { height: BAR + MARK_OVER * 2, justifyContent: 'center' },
  track: { height: BAR, overflow: 'hidden' },
  fill: { height: BAR },
  mark: { position: 'absolute', top: 0, bottom: 0, width: 2, marginStart: -1 },
  names: { height: 20 },
  markName: { position: 'absolute', top: 2, width: NAME, textAlign: 'center', fontFamily: DISPLAY_ITALIC, fontSize: 13, lineHeight: 17 },
  details: { marginTop: 6, borderTopWidth: 1, paddingTop: 2 },
  row: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 12, paddingVertical: 8 },
  rowLabel: { flexShrink: 1, fontFamily: DISPLAY, fontSize: 16, lineHeight: 21 },
  rowValue: { fontSize: 14, fontWeight: '600', fontVariant: ['tabular-nums'] },
  explain: { fontSize: 13, lineHeight: 19, paddingTop: 4, paddingBottom: 4 },
});
