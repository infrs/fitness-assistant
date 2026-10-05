import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SaveButton } from '../../../components/SaveButton';
import { SharePrompt } from '../../../components/SharePrompt';
import { Segmented } from '../../../components/ui/Segmented';
import { Text } from '../../../components/ui/Text';
import { getFood, servingText, type Food } from '../../../data/foods';
import { DIET_LABELS, FOOD_GROUP_LABELS, formatAmount, formatPercent } from '../../../data/format';
import { NUTRIENTS, NUTRIENTS_BY_KEY, type NutrientCategory, type NutrientDef, type NutrientKey } from '../../../data/nutrients';
import { proteinQuality } from '../../../data/proteinQuality';
import { DISPLAY } from '../../../fonts';
import { toggleSavedFood, useSaved } from '../../../saved';
import { usePalette } from '../../../theme';

const BASIS_OPTIONS = [
  { value: 'serving', label: 'Per serving' },
  { value: '100g', label: 'Per 100 g' },
] as const;

const SECTIONS: { category: NutrientCategory; title: string; byDailyValue?: boolean }[] = [
  { category: 'macro', title: 'Macronutrients' },
  { category: 'vitamin', title: 'Vitamins', byDailyValue: true },
  { category: 'mineral', title: 'Minerals', byDailyValue: true },
  { category: 'fat', title: 'Types of fat' },
  { category: 'aminoAcid', title: 'Protein quality & amino acids' },
];

/** Shown indented under carbohydrates, since they are part of it. */
const PART_OF_CARBS = new Set<NutrientKey>(['fiber', 'sugars']);

interface Row {
  def: NutrientDef;
  amount: number;
  dvFraction?: number;
}

export default function FoodDetail() {
  const palette = usePalette();
  const { id } = useLocalSearchParams<{ id: string }>();
  const food = getFood(Number(id));
  const saved = useSaved();
  const [basis, setBasis] = useState<'serving' | '100g'>('serving');

  if (!food) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>This food could not be found.</Text>
      </View>
    );
  }

  const scale = basis === 'serving' ? food.serving.grams / 100 : 1;
  const rowsFor = (category: NutrientCategory, byDailyValue = false): Row[] => {
    const rows = NUTRIENTS.filter((def) => def.category === category).flatMap((def) => {
      const per100g = food.per100g[def.key];
      if (per100g === undefined) return [];
      const amount = per100g * scale;
      return [{ def, amount, dvFraction: def.dv ? amount / def.dv : undefined }];
    });
    return byDailyValue ? rows.sort((a, b) => (b.dvFraction ?? -1) - (a.dvFraction ?? -1)) : rows;
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <Stack.Screen
          options={{
            title: '',
            headerRight: () => (
              <SaveButton saved={saved.foods.includes(food.id)} onToggle={() => toggleSavedFood(food.id)} />
            ),
          }}
        />
        <Text style={[styles.title, { color: palette.text }]}>{food.name}</Text>
        <Text style={[styles.meta, { color: palette.textMuted }]}>
          {FOOD_GROUP_LABELS[food.group]} · {DIET_LABELS[food.diet]}
        </Text>

        <View style={[styles.servingCard, { backgroundColor: palette.foodSoft }]}>
          <Text style={[styles.servingLabel, { color: palette.text }]}>
            One serving: {servingText(food)}
          </Text>
          {food.kcal !== null && (
            <Text style={[styles.kcal, { color: palette.textMuted }]}>
              {Math.round(food.kcal * scale)} kcal {basis === 'serving' ? 'per serving' : 'per 100 g'}
            </Text>
          )}
        </View>

        <Segmented options={BASIS_OPTIONS} value={basis} color={palette.food} onChange={setBasis} />

        {SECTIONS.map(({ category, title, byDailyValue }) => {
          const rows = rowsFor(category, byDailyValue);
          if (rows.length === 0) return null;
          return (
            <View key={category} style={{ gap: 8 }}>
              <Text style={[styles.sectionTitle, { color: palette.text }]}>{title}</Text>
              {category === 'aminoAcid' && <ProteinQualityNote food={food} />}
              <View style={[styles.table, { backgroundColor: palette.card, borderColor: palette.border }]}>
                {rows.map((row, i) => (
                  <NutrientRow key={row.def.key} row={row} first={i === 0} />
                ))}
              </View>
            </View>
          );
        })}

        <Text style={[styles.footer, { color: palette.textMuted }]}>
          % = share of the Daily Value. Grey percentages are of a daily limit, for nutrients to keep low. Nutrients
          USDA has no data for aren&apos;t shown. Source: USDA FoodData Central (food #{food.id}).
        </Text>
      </ScrollView>
      <SharePrompt />
    </View>
  );
}

function NutrientRow({ row, first }: { row: Row; first: boolean }) {
  const palette = usePalette();
  const { def, amount, dvFraction } = row;
  const accent = def.limit ? palette.textMuted : palette.food;
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key: def.key } })}
      style={({ pressed }) => [
        styles.row,
        PART_OF_CARBS.has(def.key) && styles.indented,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
        pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      <View style={styles.rowTop}>
        <Text style={[styles.nutrient, { color: palette.text }]}>{def.name}</Text>
        <Text style={[styles.amount, { color: palette.text }]}>{formatAmount(amount, def.unit)}</Text>
        <Text style={[styles.percent, { color: accent }]}>
          {dvFraction !== undefined ? formatPercent(dvFraction) : ''}
        </Text>
      </View>
      {dvFraction !== undefined && (
        <View style={[styles.barTrack, { backgroundColor: palette.cardPressed }]}>
          <View
            style={[styles.barFill, { width: `${Math.min(100, Math.max(1, dvFraction * 100))}%`, backgroundColor: accent }]}
          />
        </View>
      )}
    </Pressable>
  );
}

function ProteinQualityNote({ food }: { food: Food }) {
  const palette = usePalette();
  const quality = proteinQuality(food);
  if (!quality) return null;

  if (quality.complete) {
    return (
      <View style={[styles.quality, { backgroundColor: palette.foodSoft }]}>
        <Ionicons name="checkmark-circle" size={20} color={palette.food} />
        <Text style={[styles.qualityText, { color: palette.text }]}>
          <Text style={{ fontWeight: '700' }}>Complete protein. </Text>
          Its protein has every essential amino acid in the amounts your body needs.
        </Text>
      </View>
    );
  }

  const { label, key, fraction } = quality.limiting;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key } })}
      style={({ pressed }) => [styles.quality, { backgroundColor: pressed ? palette.cardPressed : palette.foodSoft }]}
    >
      <Ionicons name="information-circle" size={20} color={palette.food} />
      <Text style={[styles.qualityText, { color: palette.text }]}>
        <Text style={{ fontWeight: '700' }}>
          {fraction >= 0.9 ? 'Nearly complete protein. ' : ''}Lowest in {label}:{' '}
        </Text>
        {formatPercent(fraction)} of what you need per gram of protein.
        {fraction < 0.9 ? ` Pair it with foods rich in ${NUTRIENTS_BY_KEY[key].name.toLowerCase()}.` : ''}
      </Text>
      <Ionicons name="chevron-forward" size={18} color={palette.food} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, gap: 14, paddingBottom: 48 },
  title: { fontFamily: DISPLAY, fontSize: 30, lineHeight: 38 },
  meta: { fontSize: 14, marginTop: -8 },
  servingCard: { borderRadius: 14, padding: 14, gap: 4 },
  servingLabel: { fontSize: 15, fontWeight: '600' },
  kcal: { fontSize: 14 },
  sectionTitle: { fontFamily: DISPLAY, fontSize: 20, marginTop: 6 },
  table: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  row: { paddingHorizontal: 14, paddingVertical: 10, gap: 6 },
  indented: { paddingLeft: 30 },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nutrient: { flex: 1, fontSize: 15, fontWeight: '600' },
  amount: { fontSize: 14, fontWeight: '600' },
  percent: { width: 52, textAlign: 'right', fontSize: 14, fontWeight: '700' },
  barTrack: { height: 4, borderRadius: 2, overflow: 'hidden' },
  barFill: { height: 4, borderRadius: 2 },
  quality: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 12, padding: 12 },
  qualityText: { flex: 1, fontSize: 14, lineHeight: 20 },
  footer: { fontSize: 12, lineHeight: 18 },
});
