import Ionicons from '@expo/vector-icons/Ionicons';
import { LinearGradient } from 'expo-linear-gradient';
import { router, useLocalSearchParams } from 'expo-router';
import { memo, useCallback, useDeferredValue, useMemo, useState, type ComponentProps, type ReactNode } from 'react';
import { FlatList, Pressable, StyleSheet, View, type ListRenderItemInfo } from 'react-native';
import { IntakeScale } from '../../../components/foods/IntakeScale';
import { PagePrompts } from '../../../components/PagePrompts';
import { ShareButton } from '../../../components/ShareButton';
import { Chip } from '../../../components/ui/Chip';
import { Segmented } from '../../../components/ui/Segmented';
import { Text } from '../../../components/ui/Text';
import { useOpened } from '../../../components/ui/useOpened';
import { BODY_AREA_BY_ID, type BodyAreaId } from '../../../data/bodyMap';
import { hasPopular, isPopularFor, priceOf, PRICE_LABELS } from '../../../data/foodTags';
import { HORMONE_ENZYME_BY_KEY, type HormoneEnzymeKey } from '../../../data/hormonesEnzymes';
import { rankFoods, servingText, weightText, type RankBasis, type RankedFood } from '../../../data/foods';
import { formatAmount, formatPercent } from '../../../data/format';
import { NUTRIENTS_BY_KEY, type NutrientDef, type NutrientKey } from '../../../data/nutrients';
import { needsOf } from '../../../data/organInfo';
import { isOrganPartId, ORGAN_PART_BY_ID } from '../../../data/organs';
import type { Diet } from '../../../data/types';
import { CAPTION, DISPLAY, DISPLAY_ITALIC } from '../../../fonts';
import { count, t, tn } from '../../../i18n';
import { dailyAmountOf, dailyTargetOf, useFoodUnit, useMacroTargets, usePerson } from '../../../profile';
import { APP_NAME, shareLines } from '../../../share';
import { usePalette } from '../../../theme';
import { useTour, useTourScroll, useTourTarget } from '../../../tour';

const DIET_OPTIONS = [
  { value: 'omnivore', label: 'All' },
  { value: 'pescatarian', label: 'Pescatarian' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
] as const satisfies readonly { value: Diet; label: string }[];

const BASIS_OPTIONS = [
  { value: 'serving', label: 'Per serving' },
  { value: '100g', label: 'Per 100 g' },
  { value: '100kcal', label: 'Per 100 kcal' },
] as const satisfies readonly { value: RankBasis; label: string }[];

// Made once, so rows that are already showing don't redraw when only the buttons above change.
const foodKey = (item: RankedFood) => String(item.food.id);
const RowGap = () => <View style={styles.gap} />;
/** The rows drawn as the page slides in: what its first screen shows under the buttons, two on a phone. */
const FIRST_ROWS = 3;

export default function NutrientFoods() {
  const palette = usePalette();
  const foodUnit = useFoodUnit();
  const params = useLocalSearchParams<{ key: string; area?: string; part?: string; hormoneEnzyme?: string; date?: string }>();
  const nutrient: NutrientDef | undefined = NUTRIENTS_BY_KEY[params.key as NutrientKey];
  const area = params.area ? BODY_AREA_BY_ID[params.area as BodyAreaId] : undefined;
  // Opened from a part on the 3D body: its own reason, else its area's. Or from a hormone or enzyme.
  const part = params.part && isOrganPartId(params.part) ? ORGAN_PART_BY_ID[params.part] : undefined;
  const partReason = part && needsOf(part.id).find((n) => n.key === nutrient?.key)?.why;
  const hormoneEnzyme = params.hormoneEnzyme ? HORMONE_ENZYME_BY_KEY[params.hormoneEnzyme as HormoneEnzymeKey] : undefined;
  const hormoneEnzymeReason = hormoneEnzyme?.needs.find((n) => n.key === nutrient?.key)?.why;
  const reason = hormoneEnzymeReason ?? partReason ?? area?.nutrients.find((n) => n.key === nutrient?.key)?.why;
  const reasonLabel = hormoneEnzymeReason
    ? hormoneEnzyme && t(hormoneEnzyme.name)
    : partReason
      ? part && tn(part.label)
      : area && t(area.label);

  const [diet, setDiet] = useState<Diet>('omnivore');
  const [basis, setBasis] = useState<RankBasis>('serving');
  const [affordable, setAffordable] = useState(false);
  const [popular, setPopular] = useState(false);
  const [lowSaltSugarFat, setLowSaltSugarFat] = useState(false);
  const [completeProtein, setCompleteProtein] = useState(false);
  // Only on the lists where it means something: protein and its amino acids.
  const proteinList = nutrient !== undefined && (nutrient.key === 'protein' || nutrient.category === 'aminoAcid');
  // A tapped button lights up straight away; the list catches up right after, without holding it up.
  const shownDiet = useDeferredValue(diet);
  const shownBasis = useDeferredValue(basis);

  // Protein, carbs, fat and fiber follow the user's own needs once the macro calculator is filled
  // in, and the rest what their age and sex need once those are set.
  const targets = useMacroTargets();
  const person = usePerson();
  const daily = nutrient ? dailyAmountOf(nutrient, targets, person) : undefined;
  const personal = nutrient !== undefined && daily !== nutrient.dv;

  const ranked = useMemo(
    () =>
      nutrient
        ? rankFoods(nutrient.key, {
            diet: shownDiet,
            basis: shownBasis,
            daily,
            affordable,
            popular,
            lowSaltSugarFat,
            completeProtein: proteinList && completeProtein,
          })
        : [],
    [nutrient, shownDiet, shownBasis, daily, affordable, popular, lowSaltSugarFat, proteinList, completeProtein],
  );
  const top = ranked[0]?.amount ?? 1;
  // The rows past the first screen are added once the page has slid in.
  const opened = useOpened();
  const listed = useMemo(() => (opened ? ranked : ranked.slice(0, FIRST_ROWS)), [opened, ranked]);
  const firstFood = useTourTarget('nutrient.first');
  const renderFood = useCallback(
    ({ item, index }: ListRenderItemInfo<RankedFood>) => {
      if (!nutrient) return null;
      const row = <FoodRow item={item} rank={index + 1} nutrient={nutrient} basis={shownBasis} top={top} personal={personal} />;
      // The tutorial points at the first one.
      return index === 0 ? (
        <View ref={firstFood} collapsable={false}>
          {row}
        </View>
      ) : (
        row
      );
    },
    [nutrient, shownBasis, top, personal, firstFood],
  );

  // The first time a nutrient opens: what it does, then the buttons that sort and filter its foods.
  useTour(
    'nutrient',
    [
      {
        key: 'about',
        target: 'nutrient.about',
        section: 'food',
        title: t('What it does'),
        text: t('What this nutrient does in your body. Tap Show more for tips on getting enough of it and facts worth knowing.'),
      },
      {
        key: 'diet',
        target: 'nutrient.diet',
        section: 'food',
        title: t('Your diet'),
        text: t('Vegetarian, vegan or pescatarian? Pick your diet, and only the foods that fit it are listed.'),
      },
      {
        key: 'basis',
        target: 'nutrient.basis',
        section: 'food',
        title: t('How foods are compared'),
        text: t('Rank the foods by a usual serving, by 100 g, or by 100 kcal to find the ones that give the most for their calories.'),
      },
      {
        key: 'filters',
        target: 'nutrient.filters',
        section: 'food',
        title: t('Filters'),
        text: t(
          'Narrow the list down to foods that usually cost little, the ones people eat most for this nutrient, or ones not high in salt, sugar or saturated fat. Tap a filter again to turn it off.',
        ),
      },
      {
        key: 'foods',
        target: 'nutrient.first',
        section: 'food',
        title: t('The richest foods first'),
        text: t('Foods come ranked, the richest first, with how much of a day’s worth each one gives. Tap one to see everything in it.'),
      },
    ],
    { enabled: nutrient !== undefined },
  );
  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('nutrient');
  const dietTarget = useTourTarget('nutrient.diet');
  const basisTarget = useTourTarget('nutrient.basis');
  const filtersTarget = useTourTarget('nutrient.filters');

  if (!nutrient) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>{t('Unknown nutrient.')}</Text>
      </View>
    );
  }

  const header = (
    <View style={styles.header}>
      <Text style={[styles.title, { color: palette.text }]}>{t(nutrient.name)}</Text>
      {nutrient.subtitle && <Text style={[styles.subtitle, { color: palette.textMuted }]}>{t(nutrient.subtitle)}</Text>}

      {reasonLabel && reason && (
        <View style={[styles.reason, { backgroundColor: palette.foodSoft }]}>
          <Text style={[styles.reasonText, { color: palette.text }]}>
            <Text style={{ fontWeight: '700' }}>{reasonLabel}: </Text>
            {t(reason)}
          </Text>
        </View>
      )}

      <Text style={[styles.summary, { color: palette.text }]}>{t(nutrient.summary)}</Text>

      <NutrientAbout nutrient={nutrient} />

      {nutrient.avoidWith && <AvoidWith nutrient={nutrient} />}

      {personal && daily ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push('/foods/macros')}
          style={({ pressed }) => [styles.yours, { backgroundColor: pressed ? palette.cardPressed : palette.foodSoft }]}
        >
          <Text style={[styles.yoursText, { color: palette.text }]}>
            <Text style={{ fontWeight: '700' }}>
              {t('Your daily need: {amount}.', { amount: formatAmount(daily, nutrient.unit) })}{' '}
            </Text>
            {t('From the needs calculator; percentages below are of this amount.')}
          </Text>
          <Text style={[styles.yoursLink, { color: palette.food }]}>{t('Adjust')}</Text>
        </Pressable>
      ) : (
        <Text style={[styles.dv, { color: palette.textMuted }]}>
          {nutrient.limit
            ? nutrient.dv
              ? t('Daily limit: {amount}. These are the foods highest in it; percentages are of the limit.', {
                  amount: formatAmount(nutrient.dv, nutrient.unit),
                })
              : t('Keep it as low as you can. These are the foods highest in it.')
            : nutrient.dv
              ? t('Daily Value: {amount}. Percentages below are of this amount.', {
                  amount: formatAmount(nutrient.dv, nutrient.unit),
                })
              : nutrient.dailyNote
                ? `${t(nutrient.dailyNote)}.`
                : t('There is no official Daily Value for this nutrient.')}
        </Text>
      )}
      {/* The day on a scale: the need, the upper limit in red, and what was had today. */}
      <IntakeScale nutrient={nutrient} need={dailyTargetOf(nutrient, targets, person)} date={params.date} />
      {nutrient.estimated && (
        <Text style={[styles.dv, { color: palette.textMuted }]}>
          {t('USDA doesn’t measure it, so amounts are estimates from {source}, for the foods they cover.', { source: t(nutrient.estimated) })}
        </Text>
      )}
      {nutrient.derived && <Text style={[styles.dv, { color: palette.textMuted }]}>{t(nutrient.derived)}</Text>}

      <View style={styles.controls}>
        <View ref={dietTarget} collapsable={false}>
          <Segmented
            options={DIET_OPTIONS.map((option) => ({ ...option, label: t(option.label) }))}
            value={diet}
            color={palette.food}
            onChange={setDiet}
          />
        </View>
        <View ref={basisTarget} collapsable={false}>
          <Segmented
            options={BASIS_OPTIONS.map((option) => ({ ...option, label: t(option.value === '100g' && foodUnit === 'oz' ? 'Per 3.5 oz' : option.label) }))}
            value={basis}
            color={palette.food}
            onChange={setBasis}
          />
        </View>
        {/* One line, however many there are: they share it equally, each its icon over its name. */}
        <View ref={filtersTarget} style={styles.filterRow}>
          <Chip
            label={t('Affordability')}
            icon="pricetag"
            selected={affordable}
            toggles
            stacked
            color={palette.food}
            accessibilityLabel={t('Only foods that usually cost little')}
            onPress={() => setAffordable((on) => !on)}
          />
          {hasPopular(nutrient.key) && (
            <Chip
              label={t('Popular')}
              icon="people"
              selected={popular}
              toggles
              stacked
              color={palette.food}
              accessibilityLabel={t('Only the foods people most often eat for this nutrient')}
              onPress={() => setPopular((on) => !on)}
            />
          )}
          <Chip
            label={t('Less salt, sugar & fat')}
            icon="trending-down"
            selected={lowSaltSugarFat}
            toggles
            stacked
            color={palette.food}
            accessibilityLabel={t('Only foods not high in salt, sugar or saturated fat')}
            onPress={() => setLowSaltSugarFat((on) => !on)}
          />
          {proteinList && (
            <Chip
              label={t('Complete protein')}
              icon="checkmark-circle"
              selected={completeProtein}
              toggles
              stacked
              color={palette.food}
              accessibilityLabel={t('Only foods whose protein is complete')}
              onPress={() => setCompleteProtein((on) => !on)}
            />
          )}
        </View>
      </View>
      <Text style={[styles.count, { color: palette.textMuted }]}>
        {t(nutrient.limit ? '{foods}, highest first' : '{foods}, richest first', { foods: count(ranked.length, 'food') })}
      </Text>
      {ranked.length === 0 && (
        <Text style={[styles.dv, { color: palette.textMuted }]}>
          {t('No foods match these filters. Try turning one off or picking another diet.')}
        </Text>
      )}
    </View>
  );

  return (
    <>
      <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
        <FlatList
          ref={scrollView}
          {...scroll}
          data={listed}
          keyExtractor={foodKey}
          ListHeaderComponent={header}
          renderItem={renderFood}
          ItemSeparatorComponent={RowGap}
          // A few screens of rows rather than the default ~20, so a new list draws quickly.
          initialNumToRender={FIRST_ROWS}
          maxToRenderPerBatch={6}
          windowSize={5}
          contentContainerStyle={styles.list}
          ListFooterComponent={
            <Text style={[styles.footer, { color: palette.textMuted }]}>
              {t(
                'Affordable foods usually cost little per serving compared with other foods; prices vary by country and season. Popular foods are the ones people most often eat to get this nutrient.',
              )}{' '}
              {t(
                'Less salt, sugar & fat leaves out foods that UK food labels mark high in any of them: over 1.5 g of salt, 22.5 g of sugars or 5 g of saturated fat per 100 g (half that for drinks).',
              )}{' '}
              {proteinList && `${t('Complete protein.')} ${t('Its protein has every essential amino acid in the amounts your body needs.')} `}
              {t('Per 100 kcal shows which foods give the most for their calories; foods with almost none, like black coffee, are left out.')}{' '}
              {t('Source: USDA FoodData Central. General information, not medical advice.')}
            </Text>
          }
        />
      </View>
      <PagePrompts />
    </>
  );
}

/**
 * The nutrient's share button in its header bar. Set by the stack itself (see app/_layout.tsx), so
 * the header is whole before the page slides in. Shares the nutrient as a teaser: the question the
 * page answers and why the nutrient matters, then an invitation to see the ranking in the app.
 */
export function NutrientHeader({ nutrientKey }: { nutrientKey: string | undefined }) {
  const nutrient: NutrientDef | undefined = NUTRIENTS_BY_KEY[nutrientKey as NutrientKey];
  if (!nutrient) return null;
  const share = () =>
    shareLines(
      [t('Which foods have the most {nutrient}?', { nutrient: t(nutrient.name) }), t(nutrient.summary)],
      t('See the foods ranked, with what it does in your body, in {name}. It’s free on Google Play:', { name: APP_NAME }),
    );
  return <ShareButton onPress={share} />;
}

/**
 * What the nutrient does, cut to its first few lines with the last one fading out, and
 * "Show more" for the whole text with the tips and facts.
 */
function NutrientAbout({ nutrient }: { nutrient: NutrientDef }) {
  const palette = usePalette();
  const [open, setOpen] = useState(false);

  return (
    <View ref={useTourTarget('nutrient.about')} style={[styles.about, { backgroundColor: palette.card, borderColor: palette.border }]}>
      <View style={[styles.aboutBody, !open && styles.clipped]}>
        <AboutSection title={t('What it does')}>
          <Text style={[styles.aboutText, { color: palette.text }]}>{t(nutrient.about)}</Text>
        </AboutSection>
        {open && (
          <>
            <AboutSection title={t('Tips')}>
              {nutrient.tips.map((tip) => (
                <Bullet key={tip} icon="bulb-outline" text={t(tip)} />
              ))}
            </AboutSection>
            {nutrient.facts.length > 0 && (
              <AboutSection title={t('Good to know')}>
                {nutrient.facts.map((fact) => (
                  <Bullet key={fact} icon="information-circle-outline" text={t(fact)} />
                ))}
              </AboutSection>
            )}
          </>
        )}
        {!open && <LinearGradient colors={[`${palette.card}00`, palette.card]} style={styles.fade} />}
      </View>
      <Pressable
        onPress={() => setOpen((o) => !o)}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        style={styles.more}
      >
        <Text style={[styles.moreLabel, { color: palette.text }]}>{t(open ? 'Show less' : 'Show more')}</Text>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={16} color={palette.text} />
      </Pressable>
    </View>
  );
}

/** Foods and drinks that lower how much of the nutrient you absorb from the same meal. */
function AvoidWith({ nutrient }: { nutrient: NutrientDef }) {
  const palette = usePalette();
  return (
    <View style={[styles.about, { backgroundColor: palette.card, borderColor: palette.border }]}>
      <AboutSection title={t('Avoid in the same meal')}>
        {nutrient.avoidWith?.map((item) => (
          <View key={item.what} style={styles.tip}>
            <Ionicons name="remove-circle-outline" size={16} color={palette.food} style={{ marginTop: 2 }} />
            <Text style={[styles.tipText, { color: palette.text }]}>
              <Text style={{ fontWeight: '700' }}>{t(item.what)}: </Text>
              {t(item.why)}
            </Text>
          </View>
        ))}
        <Text style={[styles.avoidNote, { color: palette.textMuted }]}>
          {t('You don’t need to cut these out. Just have them at a different time when this nutrient matters to you.')}
        </Text>
      </AboutSection>
    </View>
  );
}

function AboutSection({ title, children }: { title: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={{ gap: 8 }}>
      <Text style={[styles.aboutTitle, { color: palette.food }]}>{title}</Text>
      {children}
    </View>
  );
}

function Bullet({ icon, text }: { icon: ComponentProps<typeof Ionicons>['name']; text: string }) {
  const palette = usePalette();
  return (
    <View style={styles.tip}>
      <Ionicons name={icon} size={16} color={palette.food} style={{ marginTop: 2 }} />
      <Text style={[styles.tipText, { color: palette.text }]}>{text}</Text>
    </View>
  );
}

/**
 * Redraws only when what it shows changes: a new filter mostly keeps the top rows as they are,
 * though their data comes in new objects.
 */
const FoodRow = memo(
  function FoodRow({
    item,
    rank,
    nutrient,
    basis,
    top,
    personal,
  }: {
    item: RankedFood;
    rank: number;
    nutrient: NutrientDef;
    basis: RankBasis;
    top: number;
    /** The percentage is of the user's own need rather than the Daily Value. */
    personal: boolean;
  }) {
    const palette = usePalette();
    const foodUnit = useFoodUnit();
    const { food, amount, dvFraction } = item;
    const fill = Math.min(1, dvFraction ?? amount / top);
    const accent = nutrient.limit ? palette.textMuted : palette.food;
    return (
      <Pressable
        onPress={() => router.push({ pathname: '/foods/item/[id]', params: { id: String(food.id) } })}
        style={({ pressed }) => [
          styles.row,
          { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
        ]}
      >
        <Text style={[styles.rank, { color: palette.textMuted }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7} maxFontSizeMultiplier={1.3}>{rank}</Text>
        <View style={{ flex: 1, gap: 6 }}>
          <View style={styles.rowTop}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.foodName, { color: palette.text }]}>
                {t(food.name)}
                {isPopularFor(food, nutrient.key) && (
                  <>
                    {' '}
                    <Ionicons name="people" size={13} color={palette.food} accessibilityLabel={t('Popular')} />
                  </>
                )}
              </Text>
              <Text style={[styles.serving, { color: palette.textMuted }]}>
                {basis === 'serving'
                  ? servingText(food, foodUnit)
                  : basis === '100g'
                    ? foodUnit === 'oz'
                      ? t('per 3.5 oz')
                      : t('per 100 g')
                    : `${t('per 100 kcal')} (${weightText((100 / (food.kcal ?? 100)) * 100, foodUnit)})`}{' '}
                · {t(PRICE_LABELS[priceOf(food)])}
              </Text>
            </View>
            <View style={{ alignItems: 'flex-end' }}>
              <Text style={[styles.amount, { color: palette.text }]}>{formatAmount(amount, nutrient.unit)}</Text>
              {dvFraction !== undefined && (
                <Text style={[styles.percent, { color: accent }]}>
                  {formatPercent(dvFraction)} {t(nutrient.limit ? 'of limit' : personal ? 'of your need' : 'DV')}
                </Text>
              )}
            </View>
          </View>
          <View style={[styles.barTrack, { backgroundColor: palette.cardPressed }]}>
            <View style={[styles.barFill, { width: `${Math.max(2, fill * 100)}%`, backgroundColor: accent }]} />
          </View>
        </View>
      </Pressable>
    );
  },
  (a, b) =>
    a.item.food === b.item.food &&
    a.item.amount === b.item.amount &&
    a.item.dvFraction === b.item.dvFraction &&
    a.personal === b.personal &&
    a.rank === b.rank &&
    a.basis === b.basis &&
    a.top === b.top &&
    a.nutrient === b.nutrient,
);


const styles = StyleSheet.create({
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  list: { padding: 16, paddingBottom: 40 },
  gap: { height: 8 },
  header: { gap: 10, marginBottom: 14 },
  title: { fontFamily: DISPLAY, fontSize: 34, lineHeight: 41 },
  subtitle: { fontFamily: DISPLAY_ITALIC, fontSize: 16, lineHeight: 21, marginTop: -6 },
  reason: { borderRadius: 8, padding: 12 },
  reasonText: { fontSize: 14, lineHeight: 20 },
  summary: { fontSize: 16, lineHeight: 23, fontWeight: '600' },
  about: { borderRadius: 10, borderWidth: 1, padding: 14, gap: 10 },
  aboutBody: { gap: 16 },
  // About three lines of "What it does", the last fading into the card.
  clipped: { maxHeight: 96, overflow: 'hidden' },
  fade: { position: 'absolute', left: 0, right: 0, bottom: 0, height: 44 },
  more: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start' },
  moreLabel: { fontSize: 14, fontWeight: '600' },
  aboutTitle: CAPTION,
  aboutText: { fontSize: 14, lineHeight: 21 },
  tip: { flexDirection: 'row', gap: 8 },
  tipText: { flex: 1, fontSize: 14, lineHeight: 20 },
  dv: { fontSize: 13, lineHeight: 18 },
  yours: { flexDirection: 'row', alignItems: 'center', gap: 10, borderRadius: 8, padding: 12 },
  yoursText: { flex: 1, fontSize: 13, lineHeight: 18 },
  yoursLink: { fontSize: 13, fontWeight: '700' },
  avoidNote: { fontSize: 12, lineHeight: 17 },
  controls: { gap: 10, marginTop: 6 },
  filterRow: { flexDirection: 'row', alignItems: 'stretch', gap: 6 },
  count: { fontSize: 13, fontWeight: '600', marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 10, borderWidth: 1 },
  rank: { width: 34, textAlign: 'center', fontSize: 14, fontWeight: '700' },
  rowTop: { flexDirection: 'row', gap: 10 },
  foodName: { fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  serving: { fontSize: 12, marginTop: 2 },
  amount: { fontSize: 15, fontWeight: '700' },
  percent: { fontSize: 12, fontWeight: '700', marginTop: 2 },
  barTrack: { height: 3, borderRadius: 2, overflow: 'hidden' },
  barFill: { height: 3, borderRadius: 2 },
  footer: { fontSize: 12, textAlign: 'center', marginTop: 20 },
});
