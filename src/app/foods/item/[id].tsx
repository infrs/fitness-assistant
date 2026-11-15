import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { memo, useDeferredValue, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { AmountPicker, amountText, type Amount } from '../../../components/eat/Amount';
import { SaveButton } from '../../../components/SaveButton';
import { HeaderActions, ShareButton } from '../../../components/ShareButton';
import { PagePrompts } from '../../../components/PagePrompts';
import { Chip } from '../../../components/ui/Chip';
import { barReading, NutrientBar, ulAmountOf } from '../../../components/ui/NutrientBar';
import { Text } from '../../../components/ui/Text';
import { useOpened, useStaged } from '../../../components/ui/useOpened';
import { popularNutrientsOf, priceOf, PRICE_LABELS } from '../../../data/foodTags';
import { getFood, servingText, type Food } from '../../../data/foods';
import { DIET_LABELS, FOOD_GROUP_LABELS, formatAmount, formatNumber, formatPercent, splitName } from '../../../data/format';
import { NUTRIENT_SECTIONS, NUTRIENTS_BY_KEY, OTHER_AMINO_ACIDS, sectionNutrients, type NutrientDef, type NutrientKey, type NutrientSectionId } from '../../../data/nutrients';
import { proteinQuality } from '../../../data/proteinQuality';
import { CAPTION, DISPLAY } from '../../../fonts';
import { dirIcon, getLanguage, listSeparator, t } from '../../../i18n';
import { isPersonal, type Target } from '../../../data/dailyTargets';
import { dailyTargetOf, useFoodUnit, useMacroTargets, usePerson } from '../../../profile';
import { toggleSavedFood, useSaved } from '../../../saved';
import { APP_NAME, shareLines } from '../../../share';
import { dangerColor, usePalette } from '../../../theme';

/**
 * The page's sections: the Nutrients menu's, in its order and under its names, each listing its
 * nutrients in the same order as there and in Eat, so a nutrient is always found in the same place.
 * The amino acids the body makes, which only a food's page lists, follow the essential ones.
 */
type Section = NutrientSectionId | 'otherAmino';
const SECTIONS: { id: Section; title: string }[] = NUTRIENT_SECTIONS.flatMap((section): { id: Section; title: string }[] =>
  section.id === 'essentialAmino'
    ? [
        { id: section.id, title: section.title },
        { id: 'otherAmino' as const, title: 'Other amino acids' },
      ]
    : [{ id: section.id, title: section.title }],
);

const nutrientsOf = (section: Section): readonly NutrientDef[] => (section === 'otherAmino' ? OTHER_AMINO_ACIDS : sectionNutrients(section));

/** Shown indented under fiber in the carbohydrates, since they are part of it. */
const PART_OF_FIBER = new Set<NutrientKey>(['solubleFiber', 'insolubleFiber']);

interface Row {
  def: NutrientDef;
  amount: number;
  /** USDA measured it in this food; when not, the row says so rather than showing a 0 it doesn't know. */
  known: boolean;
  dvFraction?: number;
  /** The share is of a limit to stay under. */
  limit: boolean;
  /** The day's need or limit it's measured against. */
  daily: Target | null;
  /** The part of the amount its upper limit counts. */
  ulAmount: number;
}

/** The amount the page opens at: the one passed in when it's a real one, else one serving. */
function startAmount(servings: string | undefined, unit: string | undefined): Amount {
  const n = Number(servings);
  if (!(n > 0) || !Number.isFinite(n)) return { servings: 1, unit: 'serving' };
  return { servings: n, unit: unit === 'g' || unit === 'oz' ? unit : 'serving' };
}

export default function FoodDetail() {
  const palette = usePalette();
  const params = useLocalSearchParams<{ id: string; servings?: string; unit?: string }>();
  const food = getFood(Number(params.id));
  const targets = useMacroTargets();
  const person = usePerson();
  const foodUnit = useFoodUnit();
  // Opened from a food logged in the tracker, it starts at the amount logged; else one serving.
  const [amount, setAmount] = useState<Amount>(() => startAmount(params.servings, params.unit));
  // The picker answers straight away; the tables catch up right after, without holding it up.
  const shownAmount = useDeferredValue(amount);
  // The tables under the first are drawn once the page has slid in.
  const opened = useOpened();

  if (!food) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>{t('This food could not be found.')}</Text>
      </View>
    );
  }

  const grams = shownAmount.servings * food.serving.grams;
  const scale = grams / 100;
  // The picker says once what a serving is; below it, an amount in servings is just '1 serving'.
  const amountLabel =
    shownAmount.unit === 'serving'
      ? shownAmount.servings === 1
        ? t('1 serving')
        : t('{n} servings', { n: formatNumber(shownAmount.servings) })
      : amountText(shownAmount, food, servingText(food, foodUnit), foodUnit);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: palette.text }]}>{t(food.name)}</Text>
        <Text style={[styles.meta, { color: palette.textMuted }]}>
          {t(FOOD_GROUP_LABELS[food.group])} · {t(DIET_LABELS[food.diet])} · {t(PRICE_LABELS[priceOf(food)])}
        </Text>

        <PopularFor food={food} />

        <View style={[styles.servingCard, { backgroundColor: palette.foodSoft }]}>
          <Text style={[styles.servingLabel, { color: palette.text }]}>{t('How much?')}</Text>
          <AmountPicker food={food} value={amount} onChange={setAmount} color={palette.food} />
          {food.kcal !== null && (
            <Text style={[styles.kcal, { color: palette.textMuted }]}>
              {t('{kcal} kcal in {amount}', { kcal: formatNumber(Math.round(food.kcal * scale)), amount: amountLabel })}
              {targets &&
                ` · ${t('{percent} of your {kcal} kcal a day', {
                  percent: formatPercent((food.kcal * scale) / targets.kcal),
                  kcal: formatNumber(targets.kcal),
                })}`}
            </Text>
          )}
        </View>

        <Text style={[styles.basisText, { color: palette.textMuted }]}>{t('Every amount below is for {amount}.', { amount: amountLabel })}</Text>

        <NutrientTables food={food} grams={grams} all={opened} />

        <Text style={[styles.footer, { color: palette.textMuted }]}>
          {t(
            targets
              ? isPersonal(person)
                ? '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of what your age and sex need for the rest.'
                : '% = share of a day: of your own needs from the needs calculator for protein, carbs, fat and fiber, and of the Daily Value for the rest.'
              : isPersonal(person)
                ? '% = share of a day: of what your age and sex need, and of the Daily Value for protein, carbs, fat and fiber.'
                : '% = share of the Daily Value.',
          )}{' '}
          {food.recipe
            ? t(
                'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: worked out from a typical recipe of USDA FoodData Central foods, so homemade and restaurant versions will differ.',
              )
            : t(
                'Grey percentages are of a daily limit, for nutrients to keep low; a red mark is the most a day that’s safe, and the bar turns red at it. Source: USDA FoodData Central (food #{id}); amounts marked estimate are from published tables.',
                { id: food.id },
              )}
        </Text>
      </ScrollView>
      <PagePrompts />
    </View>
  );
}

/**
 * Every nutrient in the amount picked, by section. Memoized: it's most of the page, so a tap on
 * the amount picker draws the picker first and these right after. While the page slides in, only
 * the first table (the one on its first screen); then the rest, one a frame, so no one moment
 * holds the phone up just as the page starts to be scrolled.
 */
const NutrientTables = memo(function NutrientTables({ food, grams, all }: { food: Food; grams: number; all: boolean }) {
  const shown = useStaged(SECTIONS.length, all);
  return SECTIONS.slice(0, shown).map(({ id, title }) => <NutrientTable key={id} section={id} title={title} food={food} grams={grams} />);
});

/** One section's table. On its own, so the tables already showing aren't drawn again as the next comes in. */
const NutrientTable = memo(function NutrientTable({ section: id, title, food, grams }: { section: Section; title: string; food: Food; grams: number }) {
  const palette = usePalette();
  const targets = useMacroTargets();
  const person = usePerson();
  const scale = grams / 100;
  // Every nutrient, in the same order on every food. One USDA didn't measure in it shows 0 like one
  // it has none of (the owner's choice: "no data" read as the app lacking it).
  const rowsFor = (section: Section): Row[] =>
    nutrientsOf(section).map((def) => {
      const known = true;
      const amount = (food.per100g[def.key] ?? 0) * scale;
      const daily = dailyTargetOf(def, targets, person);
      // Limits on supplements count a food of the person's own (a multivitamin), not USDA's foods.
      const ulAmount = ulAmountOf(def, amount, (key) => (food.per100g[key] ?? 0) * scale, food.id < 0 ? amount : 0);
      return { def, amount, known, dvFraction: known && daily ? amount / daily.amount : undefined, limit: daily?.limit ?? !!def.limit, daily, ulAmount };
    });

  const rows = rowsFor(id);
  return (
    <View style={{ gap: 8 }}>
      <Text style={[styles.sectionTitle, { color: palette.text }]}>{t(title)}</Text>
      {id === 'macro' && <MacroBasis personal={targets !== null} />}
      {id === 'essentialAmino' && <ProteinQualityNote food={food} />}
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

function NutrientRow({ row, first }: { row: Row; first: boolean }) {
  const palette = usePalette();
  const { def, amount, known, dvFraction, limit, daily, ulAmount } = row;
  const bar = known ? barReading(amount, daily, def.ul, ulAmount) : null;
  // Red once a limit, or the upper limit, is reached.
  const accent = bar?.danger ? dangerColor(palette) : limit ? palette.textMuted : palette.food;
  const { name, alias } = splitName(t(def.name));
  return (
    <Pressable
      onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key: def.key } })}
      style={({ pressed }) => [
        styles.row,
        PART_OF_FIBER.has(def.key) && styles.indented,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
        pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      {/* The name and its longer one each on a line of their own, so long names never wrap. */}
      <View style={styles.rowTop}>
        <View style={styles.names}>
          <Text style={[styles.nutrient, { color: palette.text }]} numberOfLines={1}>
            {name}
          </Text>
          {(alias || def.estimated || def.derived) && (
            <Text style={[styles.alias, { color: palette.textMuted }]} numberOfLines={1}>
              {[alias, def.estimated || def.derived ? t('estimate') : null].filter(Boolean).join(' · ')}
            </Text>
          )}
        </View>
        <Text style={[styles.amount, { color: known ? palette.text : palette.textMuted }]} numberOfLines={1}>
          {known ? formatAmount(amount, def.unit) : t('No data')}
        </Text>
        <Text style={[styles.percent, { color: accent }]} numberOfLines={1}>
          {dvFraction !== undefined ? formatPercent(dvFraction) : ''}
        </Text>
      </View>
      {bar && <NutrientBar reading={bar} color={accent} height={4} minFill={0.01} />}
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
 * The food's buttons in its header bar: share and save. Set by the stack itself (see
 * app/_layout.tsx), so the header is whole before the page slides in.
 */
export function FoodHeader({ id }: { id: string | undefined }) {
  const saved = useSaved();
  const food = id ? getFood(Number(id)) : undefined;
  if (!food) return null;
  return (
    <HeaderActions>
      <ShareButton onPress={() => shareFood(food)} />
      <SaveButton saved={saved.foods.includes(food.id)} onToggle={() => toggleSavedFood(food.id)} />
    </HeaderActions>
  );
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
  servingCard: { borderRadius: 10, padding: 14, gap: 10 },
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
  names: { flex: 1, minWidth: 0 },
  nutrient: { fontSize: 15, fontWeight: '600' },
  alias: { fontSize: 13 },
  amount: { fontSize: 14, fontWeight: '600', textAlign: 'right', fontVariant: ['tabular-nums'] },
  percent: { width: 56, textAlign: 'right', fontSize: 14, fontWeight: '700', fontVariant: ['tabular-nums'] },
  quality: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 8, padding: 12 },
  qualityText: { flex: 1, fontSize: 14, lineHeight: 20 },
  footer: { fontSize: 12, lineHeight: 18 },
});
