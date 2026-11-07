import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import type { AmountUnit } from '../../data/foodBenefits';
import { GRAMS_PER_OUNCE, weightText, type Food } from '../../data/foods';
import { formatNumber } from '../../data/format';
import { t } from '../../i18n';
import { useFoodUnit, type FoodUnit } from '../../profile';
import { usePalette } from '../../theme';
import { Segmented } from '../ui/Segmented';
import { inputFont, Text, MAX_TEXT_SCALE } from '../ui/Text';

export { GRAMS_PER_OUNCE };

/** An amount eaten: how many of the food's servings, and the unit it was given in. */
export interface Amount {
  servings: number;
  unit: AmountUnit;
}

/** The amount in its own unit: servings, grams or ounces. */
export function quantityOf(amount: Amount, food: Food): number {
  const grams = amount.servings * food.serving.grams;
  return amount.unit === 'g' ? grams : amount.unit === 'oz' ? grams / GRAMS_PER_OUNCE : amount.servings;
}

/** Servings from a quantity in a unit. */
function servingsOf(quantity: number, unit: AmountUnit, food: Food): number {
  const grams = unit === 'g' ? quantity : unit === 'oz' ? quantity * GRAMS_PER_OUNCE : quantity * food.serving.grams;
  return grams / food.serving.grams;
}

/** "150 g", "5.3 oz" or "1.5 × 1 cup (234 g)"; a weight in `weightUnit`, the settings' one. */
export function amountText(given: Amount, food: Food, serving: string, weightUnit: FoodUnit): string {
  const amount = given.unit === 'serving' ? given : { ...given, unit: weightUnit };
  const q = quantityOf(amount, food);
  if (amount.unit === 'g') return `${formatNumber(Math.round(q))} ${t('g')}`;
  if (amount.unit === 'oz') return `${formatNumber(Math.round(q * 10) / 10)} ${t('oz')}`;
  return amount.servings === 1 ? serving : `${formatNumber(amount.servings)} × ${serving}`;
}

const STEP: Record<AmountUnit, number> = { serving: 0.5, g: 10, oz: 0.5 };
const QUICK: Record<AmountUnit, number[]> = { serving: [0.5, 1, 1.5, 2], g: [50, 100, 150, 200], oz: [1, 3, 4, 6] };

/**
 * How much was eaten, in servings or by weight (grams or ounces, as the settings say): a box to
 * type it, steps either side, and a few common amounts. Switching keeps the amount and shows it
 * the new way. An amount given in the other weight unit shows in the settings' one.
 */
export function AmountPicker({ food, value: given, onChange, color }: { food: Food; value: Amount; onChange: (a: Amount) => void; color: string }) {
  const palette = usePalette();
  const weightUnit = useFoodUnit();
  const value = given.unit !== 'serving' && given.unit !== weightUnit ? { ...given, unit: weightUnit } : given;
  const quantity = quantityOf(value, food);
  const shown = value.unit === 'g' ? String(Math.round(quantity)) : String(Math.round(quantity * 10) / 10);
  // What's being typed, so "1." stays as it is until the next digit.
  const [typing, setTyping] = useState<string | null>(null);
  const set = (q: number, unit = value.unit) => onChange({ unit, servings: Math.max(0.01, servingsOf(q, unit, food)) });
  const step = STEP[value.unit];

  return (
    <View style={{ gap: 10 }}>
      <Segmented
        options={[
          { value: 'serving', label: t('Servings') },
          weightUnit === 'oz' ? { value: 'oz', label: t('Ounces') } : { value: 'g', label: t('Grams') },
        ]}
        value={value.unit}
        color={color}
        onChange={(unit) => onChange({ ...value, unit })}
      />
      <View style={styles.row}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('Less')}
          onPress={() => set(Math.max(step, Math.round((quantity - step) / step) * step))}
          style={({ pressed }) => [styles.step, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
        >
          <Ionicons name="remove" size={20} color={palette.text} />
        </Pressable>
        <View style={[styles.box, { borderColor: palette.border, backgroundColor: palette.card }]}>
          <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
            value={typing ?? shown}
            onChangeText={(text) => {
              const clean = text.replace(',', '.').replace(/[^\d.]/g, '');
              setTyping(clean);
              const q = Number(clean);
              if (q > 0) set(q);
            }}
            onBlur={() => setTyping(null)}
            keyboardType="decimal-pad"
            maxLength={6}
            selectTextOnFocus
            accessibilityLabel={t('Amount')}
            style={[styles.input, { color: palette.text, fontFamily: inputFont('600') }]}
          />
          <Text style={[styles.unit, { color: palette.textMuted }]}>
            {value.unit === 'g' ? t('g') : value.unit === 'oz' ? t('oz') : t('servings')}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('More')}
          onPress={() => set(Math.round((quantity + step) / step) * step)}
          style={({ pressed }) => [styles.step, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
        >
          <Ionicons name="add" size={20} color={palette.text} />
        </Pressable>
      </View>
      <View style={styles.quick}>
        {QUICK[value.unit].map((q) => {
          const on = Math.abs(q - quantity) < 0.01;
          return (
            <Pressable
              key={q}
              accessibilityRole="button"
              onPress={() => set(q)}
              style={({ pressed }) => [
                styles.quickChip,
                { borderColor: on ? color : palette.border, backgroundColor: on ? color : pressed ? palette.cardPressed : palette.card },
              ]}
            >
              <Text style={[styles.quickLabel, { color: on ? palette.onAccent : palette.text }]}>
                {formatNumber(q)}
                {value.unit === 'g' ? ` ${t('g')}` : value.unit === 'oz' ? ` ${t('oz')}` : ''}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {value.unit === 'serving' ? (
        <Text style={[styles.note, { color: palette.textMuted }]}>{t('A serving is {serving}.', { serving: `${t(food.serving.label)} (${weightText(food.serving.grams, weightUnit)})` })}</Text>
      ) : (
        <Text style={[styles.note, { color: palette.textMuted }]}>{t('About {n} servings.', { n: formatNumber(Math.round(value.servings * 10) / 10) })}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  step: { width: 48, height: 48, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  box: { flex: 1, flexDirection: 'row', alignItems: 'center', height: 48, borderRadius: 8, borderWidth: 1, paddingHorizontal: 12, gap: 6 },
  input: { flex: 1, flexBasis: 0, minWidth: 0, fontSize: 18, textAlign: 'center' },
  unit: { fontSize: 14, fontWeight: '600' },
  quick: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  quickChip: { minHeight: 40, paddingHorizontal: 14, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  quickLabel: { fontSize: 14, fontWeight: '600', fontVariant: ['tabular-nums'] },
  note: { fontSize: 13, lineHeight: 18 },
});
