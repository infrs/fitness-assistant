import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Segmented } from '../../../components/ui/Segmented';
import { getFood } from '../../../data/foods';
import { DIET_LABELS, FOOD_GROUP_LABELS, formatAmount, formatNumber, formatPercent } from '../../../data/format';
import { NUTRIENTS } from '../../../data/nutrients';
import { usePalette } from '../../../theme';

const BASIS_OPTIONS = [
  { value: 'serving', label: 'Per serving' },
  { value: '100g', label: 'Per 100 g' },
] as const;

export default function FoodDetail() {
  const palette = usePalette();
  const { id } = useLocalSearchParams<{ id: string }>();
  const food = getFood(Number(id));
  const [basis, setBasis] = useState<'serving' | '100g'>('serving');

  if (!food) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>This food could not be found.</Text>
      </View>
    );
  }

  const scale = basis === 'serving' ? food.serving.grams / 100 : 1;
  const rows = NUTRIENTS.flatMap((def) => {
    const per100g = food.per100g[def.key];
    if (per100g === undefined) return [];
    const amount = per100g * scale;
    return [{ def, amount, dvFraction: def.dv ? amount / def.dv : undefined }];
  }).sort((a, b) => (b.dvFraction ?? -1) - (a.dvFraction ?? -1));

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: '' }} />
      <Text style={[styles.title, { color: palette.text }]}>{food.name}</Text>
      <Text style={[styles.meta, { color: palette.textMuted }]}>
        {FOOD_GROUP_LABELS[food.group]} · {DIET_LABELS[food.diet]}
      </Text>

      <View style={[styles.servingCard, { backgroundColor: palette.foodSoft }]}>
        <Text style={[styles.servingLabel, { color: palette.text }]}>
          One serving: {food.serving.label} ({formatNumber(food.serving.grams)} g)
        </Text>
        {food.kcal !== null && (
          <Text style={[styles.kcal, { color: palette.textMuted }]}>
            {Math.round(food.kcal * scale)} kcal {basis === 'serving' ? 'per serving' : 'per 100 g'}
          </Text>
        )}
      </View>

      <Segmented options={BASIS_OPTIONS} value={basis} color={palette.food} onChange={setBasis} />

      <View style={[styles.table, { backgroundColor: palette.card, borderColor: palette.border }]}>
        {rows.map(({ def, amount, dvFraction }, i) => (
          <Pressable
            key={def.key}
            onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key: def.key } })}
            style={({ pressed }) => [
              styles.row,
              i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
              pressed && { backgroundColor: palette.cardPressed },
            ]}
          >
            <View style={styles.rowTop}>
              <Text style={[styles.nutrient, { color: palette.text }]}>
                {def.name}
                {food.fortified.has(def.key) ? <Text style={{ color: palette.textMuted }}> (added)</Text> : null}
              </Text>
              <Text style={[styles.amount, { color: palette.text }]}>{formatAmount(amount, def.unit)}</Text>
              <Text style={[styles.percent, { color: palette.food }]}>
                {dvFraction !== undefined ? formatPercent(dvFraction) : ''}
              </Text>
            </View>
            {dvFraction !== undefined && (
              <View style={[styles.barTrack, { backgroundColor: palette.cardPressed }]}>
                <View
                  style={[
                    styles.barFill,
                    { width: `${Math.min(100, Math.max(1, dvFraction * 100))}%`, backgroundColor: palette.food },
                  ]}
                />
              </View>
            )}
          </Pressable>
        ))}
      </View>

      <Text style={[styles.footer, { color: palette.textMuted }]}>
        % = share of the Daily Value. Nutrients USDA has no data for aren&apos;t shown. Source: USDA FoodData Central
        (food #{food.id}).
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, gap: 14, paddingBottom: 48 },
  title: { fontSize: 26, fontWeight: '800', letterSpacing: -0.3 },
  meta: { fontSize: 14, marginTop: -8 },
  servingCard: { borderRadius: 14, padding: 14, gap: 4 },
  servingLabel: { fontSize: 15, fontWeight: '600' },
  kcal: { fontSize: 14 },
  table: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  row: { paddingHorizontal: 14, paddingVertical: 10, gap: 6 },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nutrient: { flex: 1, fontSize: 15, fontWeight: '600' },
  amount: { fontSize: 14, fontWeight: '600' },
  percent: { width: 52, textAlign: 'right', fontSize: 14, fontWeight: '700' },
  barTrack: { height: 4, borderRadius: 2, overflow: 'hidden' },
  barFill: { height: 4, borderRadius: 2 },
  footer: { fontSize: 12, lineHeight: 18 },
});
