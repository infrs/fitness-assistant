import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { memo, useDeferredValue, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SaveButton } from '../../../components/SaveButton';
import { HeaderActions, ShareButton } from '../../../components/ShareButton';
import { PagePrompts } from '../../../components/PagePrompts';
import { Chip } from '../../../components/ui/Chip';
import { Segmented } from '../../../components/ui/Segmented';
import { Text } from '../../../components/ui/Text';
import { popularNutrientsOf, priceOf, PRICE_LABELS } from '../../../data/foodTags';
import { getFood, servingText, type Food } from '../../../data/foods';
import { DIET_LABELS, FOOD_GROUP_LABELS, formatAmount, formatNumber, formatPercent } from '../../../data/format';
import { NUTRIENTS, NUTRIENTS_BY_KEY, type NutrientCategory, type NutrientDef, type NutrientKey } from '../../../data/nutrients';
import { proteinQuality } from '../../../data/proteinQuality';
import { CAPTION, DISPLAY } from '../../../fonts';
import { dirIcon, getLanguage, listSeparator, t } from '../../../i18n';
import { dailyAmountOf, useMacroTargets } from '../../../profile';
import { toggleSavedFood, useSaved } from '../../../saved';
import { APP_NAME, shareLines } from '../../../share';
import { usePalette } from '../../../theme';

const BASIS_OPTIONS = [
  { value: 'serving', label: 'Per serving' },
  { value: '100g', label: 'Per 100 g' },
] as const;

type Basis = (typeof BASIS_OPTIONS)[number]['value'];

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
  const targets = useMacroTargets();
  const [basis, setBasis] = useState<Basis>('serving');
  // The switch lights up straight away; the tables catch up right after, without holding it up.
  const shownBasis = useDeferredValue(basis);

  if (!food) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>{t('This food could not be found.')}</Text>
      </View>
    );
  }

  const scale = shownBasis === 'serving' ? food.serving.grams / 100 : 1;

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <Stack.Screen
          options={{
            title: '',
            headerRight: () => (
              <HeaderActions>
                <ShareButton onPress={() => shareFood(food)} />
                <SaveButton saved={saved.foods.includes(food.id)} onToggle={() => toggleSavedFood(food.id)} />
              </HeaderActions>
            ),
          }}
        />
        <Text style={[styles.title, { color: palette.text }]}>{t(food.name)}</Text>
        <Text style={[styles.meta, { color: palette.textMuted }]}>
          {t(FOOD_GROUP_LABELS[food.group])} · {t(DIET_LABELS[food.diet])} · {t(PRICE_LABELS[priceOf(food)])}
        </Text>

        <PopularFor food={food} />

        <View style={[styles.servingCard, { backgroundColor: palette.foodSoft }]}>
          <Text style={[styles.servingLabel, { color: palette.text }]}>
            {t('One serving: {serving}', { serving: servingText(food) })}
          </Text>
          {food.kcal !== null && (
            <Text style={[styles.kcal, { color: palette.textMuted }]}>
              {t(shownBasis === 'serving' ? '{kcal} kcal per serving' : '{kcal} kcal per 100 g', {
                kcal: Math.round(food.kcal * scale),
              })}
              {targets &&
                ` · ${t('{percent} of your {kcal} kcal a day', {
                  percent: formatPercent((food.kcal * scale) / targets.kcal),
                  kcal: formatNumber(targets.kcal),
                })}`}
            </Text>
          )}
        </View>

        <Segmented
          options={BASIS_OPTIONS.map((option) => ({ ...option, label: t(option.label) }))}
          value={basis}
          color={palette.food}
          onChange={setBasis}
        />

        <NutrientTables food={food} basis={shownBasis} />

        <Text style={[styles.footer, { color: palette.textMuted }]}>
          {t(
            targets
              ? '% = share of a day: of your own needs from the macro calculator for protein, carbs, fat and fiber, and of the Daily Value for the rest.'
              : '% = share of the Daily Value.',
          )}{' '}
          {t(
            'Grey percentages are of a daily limit, for nutrients to keep low. Source: USDA FoodData Central (food #{id}).',
            { id: food.id },
          )}
        </Text>
      </ScrollView>
      <PagePrompts />
    </View>
  );
}

/**
 * Every nutrient the food has, by section. Memoized: it's most of the page, so a tap on the
 * serving switch draws the switch first and these right after.
 */
const NutrientTables = memo(function NutrientTables({ food, basis }: { food: Food; basis: Basis }) {
  const palette = usePalette();
  const targets = useMacroTargets();
  const scale = basis === 'serving' ? food.serving.grams / 100 : 1;
  const rowsFor = (category: NutrientCategory, byDailyValue = false): Row[] => {
    const rows = NUTRIENTS.filter((def) => def.category === category).flatMap((def) => {
      const per100g = food.per100g[def.key];
      if (per100g === undefined) return [];
      const amount = per100g * scale;
      const daily = dailyAmountOf(def, targets);
      return [{ def, amount, dvFraction: daily ? amount / daily : undefined }];
    });
    return byDailyValue ? rows.sort((a, b) => (b.dvFraction ?? -1) - (a.dvFraction ?? -1)) : rows;
  };

  return SECTIONS.map(({ category, title, byDailyValue }) => {
    const rows = rowsFor(category, byDailyValue);
    // Where USDA has no amino acids at all, estimates can still rate the protein: the note comes alone.
    const rated = category === 'aminoAcid' && proteinQuality(food) !== undefined;
    if (rows.length === 0 && !rated) return null;
    return (
      <View key={category} style={{ gap: 8 }}>
        <Text style={[styles.sectionTitle, { color: palette.text }]}>{t(title)}</Text>
        {category === 'macro' && <MacroBasis personal={targets !== null} />}
        {category === 'aminoAcid' && <ProteinQualityNote food={food} />}
        {rows.length > 0 && (
          <View style={[styles.table, { backgroundColor: palette.card, borderColor: palette.border }]}>
            {rows.map((row, i) => (
              <NutrientRow key={row.def.key} row={row} first={i === 0} />
            ))}
          </View>
        )}
      </View>
    );
  });
});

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
        <Text style={[styles.nutrient, { color: palette.text }]}>{t(def.name)}</Text>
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

/** What the macro percentages are of, leading to the calculator to set or change it. */
function MacroBasis({ personal }: { personal: boolean }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push('/foods/macros')}
      hitSlop={6}
      style={styles.basis}
    >
      <Text style={[styles.basisText, { color: palette.textMuted }]}>
        {t(personal ? 'Protein, carbs, fat and fiber: % of your own daily needs' : '% of the standard Daily Value')}
      </Text>
      <Text style={[styles.basisLink, { color: palette.food }]}>{t(personal ? 'Adjust' : 'Use your needs')}</Text>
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
          <Text style={{ fontWeight: '700' }}>{t('Complete protein.')} </Text>
          {t('Its protein has every essential amino acid in the amounts your body needs.')}
        </Text>
      </View>
    );
  }

  const { label, key, fraction } = quality.limiting;
  // English names it in lower case inside the sentence; other languages by its translated name.
  const amino = getLanguage() === 'en' ? label : t(NUTRIENTS_BY_KEY[key].name);
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key } })}
      style={({ pressed }) => [styles.quality, { backgroundColor: pressed ? palette.cardPressed : palette.foodSoft }]}
    >
      <Ionicons name="information-circle" size={20} color={palette.food} />
      <Text style={[styles.qualityText, { color: palette.text }]}>
        <Text style={{ fontWeight: '700' }}>
          {fraction >= 0.9 ? `${t('Nearly complete protein.')} ` : ''}
          {t('Lowest in {amino}:', { amino })}{' '}
        </Text>
        {t('{percent} of what you need per gram of protein.', { percent: formatPercent(fraction) })}
        {fraction < 0.9 ? ` ${t('Pair it with foods rich in {amino}.', { amino })}` : ''}
      </Text>
      <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.food} />
    </Pressable>
  );
}

/** How many of a food's popular nutrients to show. */
const POPULAR_SHOWN = 5;

/**
 * The nutrients people commonly eat this food for: the few a serving gives the most of, by share
 * of the Daily Value. Those without one (the omega fats) count as a full day, since a food is
 * only popular for them when it's a main source.
 */
function popularFor(food: Food): NutrientKey[] {
  const share = (key: NutrientKey) => {
    const { dv } = NUTRIENTS_BY_KEY[key];
    return dv ? ((food.per100g[key] ?? 0) * food.serving.grams) / 100 / dv : 1;
  };
  return popularNutrientsOf(food)
    .sort((a, b) => share(b) - share(a))
    .slice(0, POPULAR_SHOWN);
}

/**
 * Shares the food as a teaser: its name and what it's popular for, then an invitation to see
 * everything a serving gives in the app.
 */
function shareFood(food: Food) {
  const lines = [t('What’s in {food}?', { food: t(food.name) })];
  const popular = popularFor(food);
  if (popular.length) {
    const nutrients = popular.map((key) => t(NUTRIENTS_BY_KEY[key].name)).join(listSeparator());
    lines.push(t('Popular for: {nutrients}', { nutrients }));
  }
  shareLines(
    lines,
    t('See every vitamin and mineral in a serving, and how much of your day it covers, in {name}. It’s free on Google Play:', {
      name: APP_NAME,
    }),
  );
}

/** What the food is popular for, each opening its list of foods. */
function PopularFor({ food }: { food: Food }) {
  const palette = usePalette();
  const keys = popularFor(food);
  if (!keys.length) return null;
  return (
    <View style={styles.popular}>
      <Text style={[styles.popularLabel, { color: palette.textMuted }]}>{t('Popular for')}</Text>
      <View style={styles.popularChips}>
        {keys.map((key) => (
          <Chip
            key={key}
            label={t(NUTRIENTS_BY_KEY[key].name)}
            icon="people"
            color={palette.food}
            onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key } })}
          />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 20, gap: 14, paddingBottom: 48 },
  title: { fontFamily: DISPLAY, fontSize: 32, lineHeight: 39 },
  meta: { fontSize: 14, marginTop: -8 },
  popular: { gap: 8 },
  popularLabel: CAPTION,
  popularChips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  servingCard: { borderRadius: 10, padding: 14, gap: 4 },
  servingLabel: { fontSize: 15, fontWeight: '600' },
  kcal: { fontSize: 14 },
  sectionTitle: { fontFamily: DISPLAY, fontSize: 23, lineHeight: 29, marginTop: 6 },
  basis: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: -4 },
  basisText: { flex: 1, fontSize: 13 },
  basisLink: { fontSize: 13, fontWeight: '700' },
  table: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  row: { paddingHorizontal: 14, paddingVertical: 10, gap: 6 },
  indented: { paddingStart: 30 },
  rowTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  nutrient: { flex: 1, fontSize: 15, fontWeight: '600' },
  amount: { fontSize: 14, fontWeight: '600' },
  percent: { width: 52, textAlign: 'right', fontSize: 14, fontWeight: '700' },
  barTrack: { height: 4, borderRadius: 2, overflow: 'hidden' },
  barFill: { height: 4, borderRadius: 2 },
  quality: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 8, padding: 12 },
  qualityText: { flex: 1, fontSize: 14, lineHeight: 20 },
  footer: { fontSize: 12, lineHeight: 18 },
});
