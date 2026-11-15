import Ionicons from '@expo/vector-icons/Ionicons';
import { useTour, useTourScroll, useTourTarget, type TourStep } from '../../tour';
import { router } from 'expo-router';
import { memo, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View, type ScrollViewInstance } from 'react-native';
import { amountOf, dayReport, helpsOf, kcalOf, MEALS, totalsOf, type AreaReport, type LoggedFood, type Meal } from '../../data/foodBenefits';
import { servingText } from '../../data/foods';
import { formatAmount, formatNumber, formatPercent, splitName } from '../../data/format';
import { dayKey } from '../../data/journal';
import { NUTRIENTS_BY_KEY, sectionNutrients, type NutrientKey } from '../../data/nutrients';
import { dateOf, dayMonth, dayTitle, weekdayTitle } from '../../dates';
import { CAPTION, DISPLAY, DISPLAY_BOLD } from '../../fonts';
import { dirIcon, listSeparator, t, tn } from '../../i18n';
import { updateDay, useJournalDay } from '../../journal';
import { saveMeal } from '../../meals';
import { useDayEnergy } from '../../dayEnergy';
import { useFoodUnit, useHasTargets, useMacroTargets, usePerson } from '../../profile';
import { isPersonal, targetOf } from '../../data/dailyTargets';
import { dangerColor, onShell, readableOnWhite, shellColor, usePalette, type Palette } from '../../theme';
import { useTabScreenBottomInset } from '../ui/TabBar';
import { inputFont, Text, MAX_TEXT_SCALE } from '../ui/Text';
import { AmountPicker, amountText } from './Amount';
import { MacroCalculator } from '../foods/MacroCalculator';
import { PlateFrame } from '../ui/PlateFrame';
import { barReading, NutrientBar, ulAmountOf } from '../ui/NutrientBar';
import { WaterBar } from './WaterBar';

/** The same empty list every time, so what's worked out from it isn't worked out again. */
export const NO_FOODS: LoggedFood[] = [];

export const foodInk = (palette: Palette) => (palette.dark ? shellColor(palette, 'food') : readableOnWhite(palette.food));

/**
 * A nutrient's name kept short, without the long one in brackets ("Vitamin K"), except for the B
 * vitamins, whose numbers alone say little ("Vitamin B9 (Folate)").
 */
export const shortName = (key: NutrientKey) => {
  const name = NUTRIENTS_BY_KEY[key].name;
  return /^Vitamin B/.test(name) ? t(name) : t(name).replace(/\s*[(（].*[)）]$/, '');
};

/**
 * Eat's first view: a day's meals as they're logged (today, or an earlier day with the arrows),
 * each food with its macros and the parts of the body it served; then every vitamin and mineral
 * against a day's needs, and what the whole day fed.
 */
function TodayLogPage({ date: startDate, showFed = false, active = true }: { date?: string; showFed?: boolean; active?: boolean }) {
  const palette = usePalette();
  const bottom = useTabScreenBottomInset();

  const person = usePerson();
  const now = new Date();
  // How many days back from today; a day sent from the journal starts there.
  const [back, setBack] = useState(() =>
    startDate ? Math.max(0, Math.round((new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime() - dateOf(startDate).getTime()) / 86_400_000)) : 0,
  );
  const scroll = useRef<ScrollViewInstance>(null);
  const scrolled = useRef(false);
  const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - back);
  const key = dayKey(date);
  const day = useJournalDay(key);
  const entries = day?.foods ?? NO_FOODS;
  const report = dayReport(entries);
  // The day's name on top and its date under it, so the numbers never get cut off on a narrow phone.
  const headline = back === 0 ? t('Today') : back === 1 ? t('Yesterday') : weekdayTitle(date);
  // Only whether there are targets: with all of them, the whole tracker drew again on each change (the pace, say).
  const hasTargets = useHasTargets();
  // The calculator shows here until the day's needs are worked out, then goes (it stays on the food pages).
  const [calculating, setCalculating] = useState(() => !hasTargets);

  // The first time: the switch, the day, the tally and water, a meal and how food is added, then
  // what the day's food gave, or where that shows once there's some. Each step is on today.
  const toToday = () => setBack(0);
  const fed: TourStep[] =
    entries.length > 0
      ? [
          {
            key: 'nutrients',
            target: 'eat.nutrients',
            section: 'food',
            title: t('Vitamins, minerals and more'),
            text: t(
              'Every nutrient the day’s food gave, against what you need, in tabs: carbs, vitamins, minerals, fats, amino acids, water and things to keep low. A red mark is the most a day that’s safe. Tap a nutrient to see the foods richest in it.',
            ),
          },
          ...(report.length > 0
            ? [
                {
                  key: 'fed',
                  target: 'eat.fed',
                  section: 'food' as const,
                  title: t('What it fed'),
                  text: t('The parts of your body the day’s food helped most, and the nutrients that did it.'),
                },
              ]
            : []),
        ]
      : [
          {
            key: 'later',
            section: 'food',
            title: t('Then, what it did for you'),
            text: t(
              'Once you log some food, two panels appear under the meals: every vitamin and mineral it gave against what you need, and the parts of your body it fed.',
            ),
          },
        ];
  useTour(
    'eat',
    [
      {
        key: 'switch',
        target: 'eat.switch',
        section: 'food',
        enter: toToday,
        title: t('Tracker, or every food'),
        text: t('Switch here, or swipe sideways, between what you ate and every nutrient and food in the app, ranked by how much they give.'),
      },
      {
        key: 'day',
        target: 'eat.day',
        section: 'food',
        enter: toToday,
        title: t('Today, or a day before'),
        text: t('Step back with the arrows to log a day you missed; everything below follows the day shown.'),
      },
      {
        key: 'totals',
        target: 'eat.totals',
        section: 'food',
        title: t('The day’s tally'),
        text: hasTargets
          ? t('Calories, protein, carbs, fiber and fat eaten so far, each against what you need for your goal. Tap one to see how it adds up.')
          : t('Calories, protein, carbs, fiber and fat eaten so far. Set your daily needs and each one gets a bar showing how far along you are.'),
      },
      ...(calculating
        ? [
            {
              key: 'calculator',
              target: 'eat.calculator',
              section: 'food' as const,
              title: t('Your daily needs'),
              text: t('Fill in your sex, age, height, weight, how active you are and your goal, then tap Done. It works out your calories, protein, carbs and fat.'),
            },
          ]
        : []),
      {
        key: 'water',
        target: 'eat.water',
        section: 'food',
        title: t('Water'),
        text: t('Tap a glass size to count what you drink. Long press your own amount to change it, and tap the gear for a daily goal and reminders to drink.'),
      },
      {
        key: 'meal',
        target: 'eat.meal',
        section: 'food',
        title: t('Add food'),
        text: t(
          'Tap Add food beside a meal’s name, then search any food or one you made yourself, and pick the amount in servings, grams or ounces. Tap a logged food to see what it gave; with two or more, Save as a meal logs them again in one tap.',
        ),
      },
      ...fed,
    ],
    { enabled: active },
  );
  const { frame: scrollFrame, view: tourView, scroll: tourScroll } = useTourScroll('eat');
  const dayTarget = useTourTarget('eat.day');
  const totalsTarget = useTourTarget('eat.totals');
  const calculatorTarget = useTourTarget('eat.calculator');
  const waterTarget = useTourTarget('eat.water');
  const mealTarget = useTourTarget('eat.meal');
  const nutrientsTarget = useTourTarget('eat.nutrients');
  const fedTarget = useTourTarget('eat.fed');

  return (
    <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
      <ScrollView
        ref={(node) => {
          scroll.current = node;
          const done = tourView(node);
          return () => {
            scroll.current = null;
            done?.();
          };
        }}
        {...tourScroll}
        contentContainerStyle={[styles.content, { paddingBottom: 32 + bottom }]}
        keyboardShouldPersistTaps="handled"
      >
        <View ref={dayTarget} collapsable={false} style={styles.dayBar}>
          <DayButton icon={dirIcon('chevron-back')} label={t('Day before')} onPress={() => setBack((b) => b + 1)} />
          <View style={{ flex: 1, alignItems: 'center', gap: 2 }}>
            <Text style={[styles.headline, { color: palette.text }]} numberOfLines={1}>
              {headline}
            </Text>
            <Text style={[styles.caption, styles.dayDate, { color: palette.textMuted }]}>{back < 2 ? dayTitle(date) : dayMonth(date)}</Text>
          </View>
          <DayButton icon={dirIcon('chevron-forward')} label={t('Day after')} disabled={back === 0} onPress={() => setBack((b) => Math.max(0, b - 1))} />
        </View>

        <View ref={totalsTarget} collapsable={false}>
          <Totals date={key} entries={entries} calculating={calculating} onCalculate={() => setCalculating(true)} />
        </View>
        {/* Close under the macros, as part of the same tally. */}
        <View ref={waterTarget} collapsable={false} style={{ marginTop: -14 }}>
          <WaterBar date={key} />
        </View>

        {calculating && (
          <View ref={calculatorTarget} collapsable={false}>
            <PlateFrame section="food">
              <View style={styles.calculator}>
                <Text style={[styles.mealTitle, { color: palette.text }]}>{t('Daily needs calculator')}</Text>
                <MacroCalculator compact onDone={() => setCalculating(false)} />
              </View>
            </PlateFrame>
          </View>
        )}

        {MEALS.map((meal, i) => (
          <View key={meal.value} ref={i === 0 ? mealTarget : undefined} collapsable={false}>
            <MealSection date={key} meal={meal.value} label={t(meal.label)} foods={entries.filter((e) => e.meal === meal.value)} />
          </View>
        ))}

        {entries.length > 0 && (
          <View ref={nutrientsTarget} collapsable={false}>
            <Micronutrients date={key} entries={entries} drunk={day?.water ?? 0} />
          </View>
        )}
        {report.length > 0 && (
          <View
            ref={fedTarget}
            collapsable={false}
            onLayout={(event) => {
              // Sent to see what the day fed: scroll there once it's laid out.
              if (!showFed || scrolled.current) return;
              scrolled.current = true;
              scroll.current?.scrollTo({
                y: Math.max(0, event.nativeEvent.layout.y - 12),
                animated: true,
              });
            }}
          >
            <WhatItFed report={report} />
          </View>
        )}

        <Text style={[styles.footer, { color: palette.textMuted }]}>
          {t(
            isPersonal(person)
              ? 'Shares are of what your age and sex need each day (the US Dietary Reference Intakes). General information, not medical advice.'
              : 'Shares are of the FDA Daily Values for adults. General information, not medical advice.',
          )}
        </Text>
      </ScrollView>
    </View>
  );
}

function DayButton({ icon, label, disabled = false, onPress }: { icon: 'chevron-back' | 'chevron-forward'; label: string; disabled?: boolean; onPress: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.dayButton,
        {
          borderColor: palette.border,
          backgroundColor: pressed ? palette.cardPressed : palette.card,
          opacity: disabled ? 0.35 : 1,
        },
      ]}
    >
      <Ionicons name={icon} size={20} color={palette.text} />
    </Pressable>
  );
}

/** A meal's foods, a way to add more, and to save the lot as a meal of your own. */
function MealSection({ date, meal, label, foods }: { date: string; meal: Meal; label: string; foods: LoggedFood[] }) {
  const palette = usePalette();
  const [naming, setNaming] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const ink = foodInk(palette);
  const kcal = foods.reduce((sum, e) => sum + kcalOf(e), 0);
  return (
    <View style={styles.group}>
      {/* Add sits beside the meal's name, so it stays in the same place however many foods are logged. */}
      <View style={[styles.mealHead, styles.mealHeadAdd]}>
        <View style={styles.mealName}>
          <Text style={[styles.mealTitle, { color: palette.text }]} numberOfLines={1}>
            {label}
          </Text>
          {foods.length > 0 && <Text style={[styles.mealKcal, { color: palette.textMuted }]}>{t('{kcal} kcal', { kcal: formatNumber(Math.round(kcal)) })}</Text>}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${t('Add food')}: ${label}`}
          onPress={() => router.push({ pathname: '/eat/add', params: { date, meal } })}
          hitSlop={4}
          style={({ pressed }) => [styles.addPill, { borderColor: ink, backgroundColor: pressed ? palette.foodSoft : palette.card }]}
        >
          <Ionicons name="add" size={18} color={ink} />
          <Text style={[styles.addLabel, { color: ink }]}>{t('Add food')}</Text>
        </Pressable>
      </View>
      {(foods.length > 0 || naming !== null) && (
      <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
        {foods.map((entry, i) => (
          <FoodRow key={`${entry.food.id}-${entry.position}`} entry={entry} date={date} first={i === 0} />
        ))}
        {foods.length > 1 && naming === null && (
        <View
          style={[
            styles.mealActions,
            {
              borderTopWidth: StyleSheet.hairlineWidth,
              borderColor: palette.border,
            },
          ]}
        >
            <Pressable
              accessibilityRole="button"
              onPress={() => setNaming(label)}
              style={({ pressed }) => [styles.add, styles.addWide, pressed && { backgroundColor: palette.cardPressed }]}
            >
              <Ionicons name={saved ? 'checkmark' : 'bookmark-outline'} size={16} color={palette.textMuted} />
              <Text style={[styles.addLabel, { color: palette.textMuted }]}>{saved ? t('Saved as a meal') : t('Save as a meal')}</Text>
            </Pressable>
        </View>
        )}
        {naming !== null && (
          <View
            style={[
              styles.naming,
              {
                borderColor: palette.border,
                backgroundColor: palette.foodSoft,
              },
            ]}
          >
            <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
              value={naming}
              onChangeText={setNaming}
              autoFocus
              maxLength={40}
              placeholder={t('Name this meal')}
              placeholderTextColor={palette.textMuted}
              accessibilityLabel={t('Name this meal')}
              style={[
                styles.nameInput,
                {
                  color: palette.text,
                  borderColor: palette.border,
                  backgroundColor: palette.card,
                  fontFamily: inputFont('500'),
                },
              ]}
            />
            <Pressable
              accessibilityRole="button"
              disabled={!naming.trim()}
              onPress={() => {
                saveMeal(
                  naming.trim(),
                  foods.map((f) => ({
                    id: f.food.id,
                    servings: f.servings,
                    unit: f.unit,
                  })),
                );
                setNaming(null);
                setSaved(true);
              }}
              style={({ pressed }) => [
                styles.save,
                {
                  backgroundColor: shellColor(palette, 'food'),
                  opacity: !naming.trim() ? 0.4 : pressed ? 0.88 : 1,
                },
              ]}
            >
              <Text style={[styles.saveLabel, { color: onShell(palette) }]}>{t('Save')}</Text>
            </Pressable>
            <Pressable accessibilityRole="button" accessibilityLabel={t('Cancel')} onPress={() => setNaming(null)} style={styles.cancel}>
              <Ionicons name="close" size={20} color={palette.textMuted} />
            </Pressable>
          </View>
        )}
      </View>
      )}
    </View>
  );
}

/**
 * Calories and the macros, each against the day's target once the macro calculator is filled in.
 * The calories' target counts the exercise logged when the activity level doesn't (see
 * data/energy.ts). Each opens a page of its own: where the calories go, or where a macro came from.
 */
function Totals({ date, entries, calculating, onCalculate }: { date: string; entries: LoggedFood[]; calculating: boolean; onCalculate: () => void }) {
  const palette = usePalette();
  const targets = useMacroTargets();
  const person = usePerson();
  const energy = useDayEnergy(date, entries);
  const totals = totalsOf(entries);
  const macro = (key: 'protein' | 'carbs' | 'fiber' | 'fat') => () => router.push({ pathname: '/eat/macro/[key]', params: { key, date } });
  const rows = [
    {
      label: t('Calories'),
      value: totals.kcal,
      target: energy.target ?? undefined,
      unit: t('kcal'),
      open: () => router.push({ pathname: '/eat/calories', params: { date } }),
    },
    {
      label: t('Protein'),
      value: totals.protein,
      target: targets?.grams.protein,
      unit: t('g'),
      open: macro('protein'),
    },
    {
      label: t('Carbs'),
      value: totals.carbs,
      target: targets?.grams.carbs,
      unit: t('g'),
      open: macro('carbs'),
    },
    // Fiber's need follows the calories (14 g a 1,000 kcal); until they're set, your own or the Daily Value's 28 g.
    {
      label: t('Fiber'),
      value: totals.fiber,
      target: targets?.grams.fiber ?? targetOf(NUTRIENTS_BY_KEY.fiber, person)?.amount ?? 28,
      unit: t('g'),
      open: macro('fiber'),
    },
    {
      label: t('Fat'),
      value: totals.fat,
      target: targets?.grams.fat,
      unit: t('g'),
      open: macro('fat'),
    },
  ];
  return (
    <View style={styles.group}>
      <View style={[styles.list, styles.totals, { borderColor: palette.border, backgroundColor: palette.card }]}>
        {rows.map((row, i) => (
          <Pressable
            key={row.label}
            accessibilityRole="button"
            accessibilityHint={t(i === 0 ? 'Shows where your calories go' : 'Shows where it came from')}
            onPress={row.open}
            style={({ pressed }) => [styles.total, i === 0 && styles.totalFirst, pressed && { opacity: 0.6 }]}
          >
            <View style={styles.totalHead}>
              <Text style={[i === 0 ? styles.totalNameLarge : styles.totalName, { color: palette.text }]}>{row.label}</Text>
              <Text style={[i === 0 ? styles.totalValueLarge : styles.totalValue, styles.totalValueEnd, { color: palette.text }]}>
                {formatNumber(Math.round(row.value))}
                <Text style={[styles.totalOf, { color: palette.textMuted }]}>
                  {row.target ? ` / ${formatNumber(Math.round(row.target))} ${row.unit}` : ` ${row.unit}`}
                </Text>
              </Text>
              <Ionicons name={dirIcon('chevron-forward')} size={i === 0 ? 18 : 14} color={palette.textMuted} />
            </View>
            {row.target !== undefined && (
              <View style={[styles.track, { backgroundColor: palette.cardPressed }]}>
                <View
                  style={[
                    styles.fill,
                    {
                      backgroundColor: foodInk(palette),
                      width: `${Math.min(100, (row.value / row.target) * 100)}%`,
                    },
                  ]}
                />
              </View>
            )}
          </Pressable>
        ))}
      </View>
      {!targets && !calculating && (
        <Pressable accessibilityRole="button" onPress={onCalculate} style={styles.textAction}>
          <Text style={[styles.textActionLabel, { color: foodInk(palette) }]}>{t('Set your daily needs to see how far along you are')}</Text>
          <Ionicons name={dirIcon('arrow-forward')} size={16} color={foodInk(palette)} />
        </Pressable>
      )}
    </View>
  );
}

const PANELS = [
  { id: 'carbs', label: 'Carbs' },
  { id: 'vitamin', label: 'Vitamins' },
  { id: 'mineral', label: 'Minerals' },
  { id: 'essentialFat', label: 'Fats' },
  { id: 'essentialAmino', label: 'Amino acids' },
  { id: 'general', label: 'Water & more' },
  { id: 'keepLow', label: 'Keep low' },
] as const;

type Panel = (typeof PANELS)[number]['id'];

/**
 * Every vitamin, mineral, essential fat and essential amino acid against a day's need, and the
 * ones to keep low against their limit, a section at a time. Names are given in full, like
 * "Vitamin B9 (Folate)".
 */
function Micronutrients({ date, entries, drunk }: { date: string; entries: LoggedFood[]; drunk: number }) {
  const palette = usePalette();
  const person = usePerson();
  const [panel, setPanel] = useState<Panel>('vitamin');
  const ink = foodInk(palette);
  // Sodium and retinol are a mineral and a vitamin to keep under a limit: they show there and with the limits both.
  // A nutrient shows in each section it belongs to: trans fat with the fats and with what to keep low.
  const list = sectionNutrients(panel);
  // Water counts what was drunk (the water card's) as well as what was in the food, a gram a millilitre.
  const sum = (key: NutrientKey, of = entries) => of.reduce((s, e) => s + amountOf(e, key), 0) + (key === 'water' && of === entries ? drunk : 0);
  // The person's own foods (a multivitamin, say), which limits on supplements count.
  const own = entries.filter((e) => e.food.id < 0);
  const rows = list.map((n) => {
    const amount = sum(n.key);
    return {
      def: n,
      amount,
      target: targetOf(n, person),
      ulAmount: ulAmountOf(n, amount, (key) => sum(key), sum(n.key, own)),
    };
  });
  // Each name on a line of its own and the longer one in brackets on the next, the same height in
  // every cell of a panel that has any, so the bars line up across the two columns.
  const aliased = rows.some(({ def }) => splitName(t(def.name)).alias);
  const goals = rows.filter((r) => r.target && !r.target.limit);
  const met = goals.filter((r) => r.amount >= r.target!.amount).length;
  const over = rows.filter((r) => r.target?.limit && r.amount > r.target.amount).length;
  // Past an upper limit, on any panel: said in red in the head.
  const tooMuch = rows.filter((r) => r.def.ul !== undefined && !r.def.limit && r.ulAmount >= r.def.ul).length;
  const anyEstimated = rows.some((r) => r.def.estimated || r.def.derived);

  return (
    <View style={styles.group}>
      <View style={styles.mealHead}>
        <Text style={[styles.mealTitle, { color: palette.text }]}>{t('Nutrients')}</Text>
        <Text
          style={[
            styles.mealKcal,
            {
              color: over || tooMuch ? dangerColor(palette) : palette.textMuted,
            },
          ]}
        >
          {tooMuch
            ? t('{n} past the upper limit', { n: tooMuch })
            : panel === 'keepLow'
              ? over
                ? t('{n} over the limit', { n: over })
                : t('All under the limit')
              : t('{n} of {total} met', { n: met, total: goals.length })}
        </Text>
      </View>
      <View style={styles.switchRow}>
        {PANELS.map((p) => (
          <Pressable
            key={p.id}
            accessibilityRole="tab"
            accessibilityState={{ selected: panel === p.id }}
            onPress={() => setPanel(p.id)}
            style={[
              styles.tab,
              {
                borderColor: panel === p.id ? ink : palette.border,
                backgroundColor: panel === p.id ? palette.foodSoft : palette.card,
              },
            ]}
          >
            <Text style={[styles.tabLabel, { color: panel === p.id ? ink : palette.text }]}>{t(p.label)}</Text>
          </Pressable>
        ))}
      </View>
      <View style={[styles.list, styles.micros, { borderColor: palette.border, backgroundColor: palette.card }]}>
        {rows.map(({ def: n, amount, target, ulAmount }) => {
          const share = target ? amount / target.amount : 0;
          const bar = barReading(amount, target, n.ul, ulAmount);
          // A need met reads in the food green; a limit reached, in red.
          const strong = target ? !target.limit && share >= 1 : false;
          const color = bar?.danger ? dangerColor(palette) : strong ? ink : palette.textMuted;
          return (
            <Pressable
              key={n.key}
              accessibilityRole="link"
              accessibilityLabel={`${t(n.name)}: ${target ? formatPercent(share) : formatAmount(amount, n.unit)}`}
              onPress={() =>
                router.push({
                  pathname: '/foods/nutrient/[key]',
                  // The day shown here, so the page's "eaten" bar is this day's too.
                  params: { key: n.key, date },
                })
              }
              style={({ pressed }) => [styles.micro, pressed && { backgroundColor: palette.cardPressed }]}
            >
              <View style={styles.microHead}>
                <Text style={[styles.microName, { color: palette.text }]} numberOfLines={1}>
                  {splitName(t(n.name)).name}
                </Text>
                {target && <Text style={[styles.microValue, { color }]}>{formatPercent(share)}</Text>}
              </View>
              {aliased && (
                <Text style={[styles.microAmount, { color: palette.textMuted }]} numberOfLines={1}>
                  {splitName(t(n.name)).alias ?? ' '}
                </Text>
              )}
              {bar ? (
                <NutrientBar reading={bar} color={strong ? ink : palette.textMuted} />
              ) : (
                <View style={[styles.microTrack, { backgroundColor: palette.cardPressed }]} />
              )}
              <Text style={[styles.microAmount, { color: palette.textMuted }]} numberOfLines={1}>
                {target
                  ? `${formatAmount(amount, n.unit)} ${target.limit ? t('of at most') : '/'} ${formatAmount(target.amount, n.unit)}`
                  : panel === 'keepLow'
                    ? `${formatAmount(amount, n.unit)} · ${t('as little as you can')}`
                    : formatAmount(amount, n.unit)}
                {n.estimated || n.derived ? ` · ${t('est.')}` : ''}
                {n.ul !== undefined && !n.limit && ulAmount > 0 && target && amount > target.amount
                  ? ` · ${t(n.ulCounts === 'supplements' ? 'supplement limit {amount}' : 'limit {amount}', { amount: formatAmount(n.ul, n.unit) })}`
                  : ''}
              </Text>
            </Pressable>
          );
        })}
      </View>
      {panel === 'essentialAmino' && (
        <Text style={[styles.panelNote, { color: palette.textMuted }]}>
          {t('Needs are per kg of body weight (WHO), for your weight in the needs calculator or 70 kg.')}
        </Text>
      )}
      {panel === 'keepLow' && (
        <Text style={[styles.panelNote, { color: palette.textMuted }]}>
          {t('Sugars are all sugars in the food; the 50 g limit is for added sugar, so it’s a guide only.')}
        </Text>
      )}
      {/* The marks: past the need a bar measures up to the upper limit, the red mark, and turns red there. */}
      <Text style={[styles.panelNote, { color: palette.textMuted }]}>
        {t('A red mark on a bar is the most a day that’s safe; the bar turns red when you reach it.')}
        {anyEstimated ? ` ${t('Amounts marked est. are estimates from published tables, for the foods they cover.')}` : ''}
      </Text>
    </View>
  );
}

/** A food eaten: its name, amount and calories, and the parts of the body it served; tap for more. */
function FoodRow({ entry, date, first }: { entry: LoggedFood; date: string; first: boolean }) {
  const palette = usePalette();
  const [open, setOpen] = useState(false);
  const helps = helpsOf(entry);
  const ink = foodInk(palette);
  const amount = {
    servings: entry.servings,
    unit: entry.unit ?? 'serving',
  } as const;
  const foodUnit = useFoodUnit();
  const macro = (key: NutrientKey) => `${formatNumber(Math.round(amountOf(entry, key) * 10) / 10)} ${t('g')}`;
  const [removing, setRemoving] = useState(false);
  const remove = () =>
    updateDay(date, (day) => ({
      foods: day.foods.filter((_, i) => i !== entry.position),
    }));
  return (
    <View
      style={
        !first && {
          borderTopWidth: StyleSheet.hairlineWidth,
          borderColor: palette.border,
        }
      }
    >
      <View style={styles.foodRow}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          onPress={() => setOpen((o) => !o)}
          style={({ pressed }) => [styles.food, { flex: 1 }, pressed && { backgroundColor: palette.cardPressed }]}
        >
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[styles.foodName, { color: palette.text }]}>{tn(entry.food.name)}</Text>
            <Text style={[styles.serving, { color: palette.textMuted }]}>{amountText(amount, entry.food, servingText(entry.food, foodUnit), foodUnit)}</Text>
            {helps.length > 0 && (
              <View style={styles.helps}>
                {helps.slice(0, 3).map((help) => (
                  <View key={help.area.id} style={styles.help}>
                    <View style={[styles.dot, { backgroundColor: ink }]} />
                    <Text style={[styles.helpLabel, { color: ink }]}>{t(help.area.label)}</Text>
                  </View>
                ))}
                {helps.length > 3 && <Text style={[styles.helpLabel, { color: palette.textMuted }]}>+{helps.length - 3}</Text>}
              </View>
            )}
          </View>
          <View style={styles.foodEnd}>
            <Text style={[styles.kcal, { color: palette.text }]}>{formatNumber(Math.round(kcalOf(entry)))}</Text>
            <Text style={[styles.kcalUnit, { color: palette.textMuted }]}>{t('kcal')}</Text>
          </View>
          <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={palette.textMuted} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={removing ? t('Tap again to remove') : `${t('Remove')}: ${tn(entry.food.name)}`}
          onPress={() => (removing ? remove() : setRemoving(true))}
          hitSlop={4}
          style={({ pressed }) => [styles.removeFood, { borderColor: removing ? palette.text : palette.border }, pressed && { backgroundColor: palette.cardPressed }]}
        >
          {removing ? (
            <Text style={[styles.removeSure, { color: palette.text }]}>{t('Remove')}</Text>
          ) : (
            <Ionicons name="trash-outline" size={17} color={palette.textMuted} />
          )}
        </Pressable>
      </View>
      {open && (
        <View style={[styles.why, { backgroundColor: palette.foodSoft }]}>
          {/* Its macros first, then what it did for the body, a line each. */}
          <View style={styles.macros}>
            {(
              [
                ['protein', t('Protein')],
                ['carbs', t('Carbs')],
                ['fat', t('Fat')],
                ['fiber', t('Fiber')],
              ] as const
            ).map(([key, label]) => (
              <View
                key={key}
                style={[
                  styles.macro,
                  {
                    borderColor: palette.border,
                    backgroundColor: palette.card,
                  },
                ]}
              >
                <Text style={[styles.macroValue, { color: palette.text }]}>{macro(key)}</Text>
                <Text style={[styles.macroLabel, { color: palette.textMuted }]}>{label}</Text>
              </View>
            ))}
          </View>
          {helps.slice(0, 5).map((help) => (
            <Text key={help.area.id} style={[styles.whyLine, { color: palette.text }]}>
              <Text style={[styles.whyArea]}>{t(help.area.label)}</Text>
              <Text style={{ color: ink }}>{`  ${shortName(help.key)} ${formatPercent(help.share)}  `}</Text>
              <Text style={{ color: palette.textMuted }}>{t(help.why)}</Text>
            </Text>
          ))}
          <AmountPicker
            food={entry.food}
            value={amount}
            color={palette.food}
            onChange={(a) =>
              updateDay(date, (day) => ({
                foods: day.foods.map((f, i) => (i === entry.position ? { ...f, servings: a.servings, unit: a.unit } : f)),
              }))
            }
          />
          <View style={styles.editRow}>
            <Pressable
              accessibilityRole="link"
              onPress={() =>
                router.push({
                  pathname: '/foods/item/[id]',
                  // Opens at the amount logged, so what's in it is what was eaten.
                  params: { id: String(entry.food.id), servings: String(amount.servings), unit: amount.unit },
                })
              }
              style={styles.textAction}
            >
              <Text style={[styles.textActionLabel, { color: ink }]}>{t('Everything in it')}</Text>
              <Ionicons name={dirIcon('arrow-forward')} size={16} color={ink} />
            </Pressable>
            {entry.food.id < 0 && (
              <Pressable
                accessibilityRole="link"
                onPress={() =>
                  router.push({
                    pathname: '/eat/custom',
                    params: { id: String(entry.food.id) },
                  })
                }
                style={styles.textAction}
              >
                <Ionicons name="create-outline" size={16} color={ink} />
                <Text style={[styles.textActionLabel, { color: ink }]}>{t('Edit this food')}</Text>
              </Pressable>
            )}
            <Pressable accessibilityRole="button" onPress={remove} style={styles.textAction}>
              <Ionicons name="trash-outline" size={16} color={palette.textMuted} />
              <Text style={[styles.textActionLabel, { color: palette.textMuted }]}>{t('Remove')}</Text>
            </Pressable>
          </View>
        </View>
      )}
    </View>
  );
}

/**
 * The day's key, kept short: each part of the body on a line with the nutrients it got; tap a
 * line for why they matter and which foods gave them.
 */
export function WhatItFed({ report, limit = 8 }: { report: AreaReport[]; limit?: number }) {
  const palette = usePalette();
  const [all, setAll] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const ink = foodInk(palette);
  const shown = all ? report : report.slice(0, limit);
  return (
    <View style={styles.group}>
      <Text style={[styles.caption, { color: palette.textMuted }]}>{t('What it fed')}</Text>
      <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
        {shown.map((area, i) => {
          const isOpen = open === area.area.id;
          return (
            <Pressable
              key={area.area.id}
              accessibilityRole="button"
              accessibilityState={{ expanded: isOpen }}
              onPress={() => setOpen(isOpen ? null : area.area.id)}
              style={({ pressed }) => [
                styles.area,
                i > 0 && {
                  borderTopWidth: StyleSheet.hairlineWidth,
                  borderColor: palette.border,
                },
                pressed && { backgroundColor: palette.cardPressed },
              ]}
            >
              <View style={styles.areaHead}>
                <View style={[styles.areaDot, { backgroundColor: ink }]} />
                <Text style={[styles.areaName, { color: palette.text }]}>{t(area.area.label)}</Text>
                <Text style={[styles.areaShares, { color: ink }]} numberOfLines={isOpen ? undefined : 1}>
                  {area.nutrients
                    .slice(0, 3)
                    .map((n) => `${shortName(n.key)} ${formatPercent(n.share)}`)
                    .join(' · ')}
                </Text>
              </View>
              {isOpen &&
                area.nutrients.slice(0, 3).map((n) => (
                  <Text key={n.key} style={[styles.areaWhy, { color: palette.textMuted }]}>
                    <Text style={{ color: palette.text, fontWeight: '600' }}>{shortName(n.key)}: </Text>
                    {t(n.why)}{' '}
                    {t('From {foods}.', {
                      foods: n.foods
                        .slice(0, 3)
                        .map((f) => tn(f.name))
                        .join(listSeparator()),
                    })}
                  </Text>
                ))}
            </Pressable>
          );
        })}
        {report.length > limit && (
          <Pressable
            accessibilityRole="button"
            onPress={() => setAll((a) => !a)}
            style={({ pressed }) => [
              styles.add,
              {
                borderTopWidth: StyleSheet.hairlineWidth,
                borderColor: palette.border,
              },
              pressed && { backgroundColor: palette.cardPressed },
            ]}
          >
            <Text style={[styles.addLabel, { color: ink }]}>{all ? t('Show fewer') : t('Show all {n}', { n: report.length })}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingTop: 16,
    gap: 24,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  headline: { fontFamily: DISPLAY, fontSize: 32, lineHeight: 38 },
  caption: CAPTION,
  dayBar: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  dayButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  group: { gap: 8 },
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  totals: { paddingVertical: 6 },
  total: { paddingHorizontal: 14, paddingVertical: 8, gap: 6 },
  totalFirst: { paddingTop: 10, paddingBottom: 12 },
  totalHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8,
  },
  totalNameLarge: { fontFamily: DISPLAY_BOLD, fontSize: 20, lineHeight: 26 },
  totalName: { fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  totalValueLarge: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  totalValue: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  totalOf: { fontSize: 13, fontWeight: '500' },
  // The number sits at the end, by the chevron, however long the name.
  totalValueEnd: { marginStart: 'auto' },
  track: { height: 6, borderRadius: 3, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  mealHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8,
  },
  mealTitle: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30, flexShrink: 1 },
  // A meal's head with its Add button: the name and calories on the start side, the button at the end.
  mealHeadAdd: { alignItems: 'center' },
  mealName: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  addPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minHeight: 40,
    paddingStart: 10,
    paddingEnd: 14,
    borderWidth: 1.5,
    borderRadius: 20,
  },
  mealKcal: {
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.2,
    fontVariant: ['tabular-nums'],
  },
  mealActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'stretch',
  },
  addWide: { flexGrow: 1, flexBasis: 160 },
  naming: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    padding: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  nameInput: {
    flex: 1,
    flexBasis: 0,
    minWidth: 0,
    height: 44,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 15,
  },
  save: {
    height: 44,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveLabel: { fontSize: 14, fontWeight: '600' },
  cancel: {
    width: 40,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  food: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  foodName: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  serving: { fontSize: 13, lineHeight: 18 },
  helps: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: 10,
    rowGap: 2,
    marginTop: 3,
  },
  help: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  dot: { width: 6, height: 6, borderRadius: 3 },
  helpLabel: { fontSize: 13, lineHeight: 18, fontWeight: '600' },
  foodEnd: { alignItems: 'flex-end', minWidth: 44 },
  kcal: {
    fontSize: 16,
    lineHeight: 20,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  kcalUnit: { fontSize: 12, lineHeight: 15 },
  why: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 6, gap: 8 },
  macros: { flexDirection: 'row', gap: 6, marginBottom: 2 },
  macro: {
    flex: 1,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 6,
    alignItems: 'center',
  },
  macroValue: {
    fontSize: 14,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  macroLabel: { fontSize: 11, lineHeight: 14 },
  whyLine: { fontSize: 13, lineHeight: 18 },
  whyArea: { fontFamily: DISPLAY_BOLD, fontSize: 14 },
  editRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    flexWrap: 'wrap',
  },
  add: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    minHeight: 48,
  },
  addLabel: { fontSize: 14, fontWeight: '600' },
  textAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
  },
  textActionLabel: { flexShrink: 1, fontSize: 14, fontWeight: '600' },
  switchRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  panelNote: { fontSize: 12, lineHeight: 17 },
  tab: {
    flexGrow: 1,
    paddingHorizontal: 12,
    minHeight: 40,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabLabel: { fontSize: 14, fontWeight: '600' },
  micros: { flexDirection: 'row', flexWrap: 'wrap', padding: 6 },
  micro: {
    width: '50%',
    paddingHorizontal: 8,
    paddingVertical: 9,
    gap: 5,
    borderRadius: 6,
  },
  microHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 6,
  },
  microName: {
    flex: 1,
    fontFamily: DISPLAY_BOLD,
    fontSize: 16,
    lineHeight: 21,
  },
  microValue: {
    fontSize: 14,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  microTrack: { height: 8, borderRadius: 4, overflow: 'hidden' },
  microFill: { height: 8, borderRadius: 4 },
  microAmount: { fontSize: 12, lineHeight: 16, fontVariant: ['tabular-nums'] },
  area: { paddingHorizontal: 12, paddingVertical: 9, gap: 6 },
  areaHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  areaDot: { width: 7, height: 7, borderRadius: 3.5 },
  areaName: { fontFamily: DISPLAY, fontSize: 16, lineHeight: 21 },
  areaShares: {
    flex: 1,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '600',
    textAlign: 'right',
  },
  areaWhy: { fontSize: 13, lineHeight: 18, paddingStart: 15 },
  foodRow: { flexDirection: 'row', alignItems: 'center', paddingEnd: 10 },
  removeFood: {
    minWidth: 40,
    height: 40,
    paddingHorizontal: 6,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  removeSure: { fontSize: 13, fontWeight: '700' },
  calculator: { padding: 14, gap: 12 },
  dayDate: { textAlign: 'center' },
  footer: { fontSize: 13, lineHeight: 19, textAlign: 'center' },
});

/**
 * Drawn again only when what it's given changes. Its tab's screen is drawn again each time the
 * tab comes into view, and without this, all of this page (and the switch's other page) with it.
 */
export const TodayLog = memo(TodayLogPage);
