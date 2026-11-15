import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { memo, useCallback, useDeferredValue, useMemo, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AmountPicker, amountText, type Amount } from '../../components/eat/Amount';
import { foodInk } from '../../components/eat/TodayLog';
import { SearchBar } from '../../components/ui/SearchBar';
import { useOpened } from '../../components/ui/useOpened';
import { Segmented } from '../../components/ui/Segmented';
import { Text } from '../../components/ui/Text';
import { kcalOf, MEALS, type Meal } from '../../data/foodBenefits';
import { searchFoods } from '../../data/foodSearch';
import { FOODS, getFood, servingText, type Food } from '../../data/foods';
import { formatNumber } from '../../data/format';
import { CAPTION, DISPLAY } from '../../fonts';
import { count, t, tn } from '../../i18n';
import type { DayLog } from '../../data/journal';
import { updateDay, useJournal } from '../../journal';
import { asFood, useCustomFoods } from '../../customFoods';
import { removeMeal, useMeals, type SavedMeal } from '../../meals';
import { useFoodUnit } from '../../profile';
import { useSaved } from '../../saved';
import { onShell, shellColor, usePalette } from '../../theme';

/** About as many foods as fit on the first screen, under the meal and the search. */
const FIRST_SCREEN_ROWS = 8;

/** The meal of the day it is now, for a food added without one. */
function mealNow(): Meal {
  const hour = new Date().getHours();
  return hour < 11 ? 'breakfast' : hour < 16 ? 'lunch' : hour < 21 ? 'dinner' : 'snacks';
}

/**
 * Adds food to a day's meal. Before any search: meals you saved (all their foods at once), foods
 * you saved, and foods you've eaten before; or any food by name. Picking a food opens how much,
 * in servings, grams or ounces; its page button shows what's in it first.
 */
export default function AddFood() {
  const palette = usePalette();
  const params = useLocalSearchParams<{ date: string; meal?: Meal }>();
  const [meal, setMeal] = useState<Meal>(params.meal ?? mealNow());
  const [query, setQuery] = useState('');
  const shown = useDeferredValue(query);
  // The journal as it was before anything was added here. Adding closes the page, and the add
  // itself changes the journal: "Eaten before" then re-sorted and redrew under the closing page,
  // which crashed the app on Android. The page now keeps showing what it showed while it leaves.
  const [leaving, setLeaving] = useState(false);
  const liveJournal = useJournal();
  const [journal, setJournal] = useState(liveJournal);
  if (!leaving && journal !== liveJournal) setJournal(liveJournal);
  const meals = useMeals();
  const saved = useSaved();
  const [open, setOpen] = useState<string | null>(null);
  const searching = shown.trim().length > 0;

  // The foods eaten most over the last few weeks, with the amount eaten last time.
  const recent = useMemo(() => {
    const counts = new Map<number, { n: number; amount: Amount }>();
    for (const day of [...journal.values()].slice(-42))
      for (const f of day.foods) counts.set(f.food.id, { n: (counts.get(f.food.id)?.n ?? 0) + 1, amount: { servings: f.servings, unit: f.unit ?? 'serving' } });
    return [...counts.entries()]
      .sort((a, b) => b[1].n - a[1].n)
      .slice(0, 15)
      .flatMap(([id, { amount }]) => {
        const food = getFood(id);
        return food ? [{ food, amount }] : [];
      });
  }, [journal]);
  const savedFoods = saved.foods.flatMap((id) => getFood(id) ?? []);
  const customFoods = useCustomFoods();
  // The same foods from draw to draw, so their rows aren't drawn again for nothing.
  const ownFoods = useMemo(() => customFoods.map(asFood), [customFoods]);
  const results = useMemo(() => (searching ? searchFoods(shown).slice(0, 60) : []), [searching, shown]);

  const addFood = useCallback(
    (food: Food, amount: Amount) => {
      setLeaving(true);
      updateDay(params.date, (day) => ({ foods: [...day.foods, { id: food.id, meal, servings: amount.servings, unit: amount.unit }] }));
      router.back();
    },
    [params.date, meal],
  );
  const toggle = useCallback((key: string) => setOpen((o) => (o === key ? null : key)), []);
  const addMeal = (saved: SavedMeal) => {
    setLeaving(true);
    updateDay(params.date, (day) => ({ foods: [...day.foods, ...saved.foods.filter((f) => getFood(f.id)).map((f) => ({ ...f, meal }))] }));
    router.back();
  };
  // The first screen's rows draw with the page, the rest once it's in: drawing all of them first
  // held the page back from sliding in.
  const opened = useOpened();
  const room = opened ? Infinity : FIRST_SCREEN_ROWS;
  const shownMeals = meals.slice(0, room);
  const shownOwn = ownFoods.slice(0, Math.max(0, room - shownMeals.length));
  const shownSaved = savedFoods.slice(0, Math.max(0, room - shownMeals.length - shownOwn.length));
  const shownRecent = recent.slice(0, Math.max(0, room - shownMeals.length - shownOwn.length - shownSaved.length));
  const row = (key: string, food: Food, amount: Amount = ONE_SERVING) => (
    <FoodChoice key={key} id={key} food={food} start={amount} open={open === key} onToggle={toggle} onAdd={addFood} />
  );

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <View style={styles.meal}>
        <Segmented options={MEALS.map((m) => ({ value: m.value, label: t(m.label) }))} value={meal} color={palette.food} onChange={setMeal} />
        {/* What the meal picked already has, so adding to the wrong one by mistake is plain to see. */}
        <InMeal date={params.date} meal={meal} day={journal.get(params.date)} />
      </View>
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder={t('Search {things}', { things: count(FOODS.length, 'food') })}
        accessibilityLabel={t('Search foods')}
      />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        {searching ? (
          <>
            {results.length ? (
              <Group title={count(results.length, 'food')}>{results.map((food) => row(`s${food.id}`, food))}</Group>
            ) : (
              <Text style={[styles.empty, { color: palette.textMuted }]}>
                {t('No foods match “{query}”. Try a simpler word, like “egg” or “rice”.', { query: shown.trim() })}
              </Text>
            )}
            <CreateOwn name={shown.trim()} />
          </>
        ) : (
          <>
            {shownMeals.length > 0 && (
              <Group title={t('Your meals')}>
                {shownMeals.map((m) => (
                  <MealChoice key={m.id} meal={m} onAdd={() => addMeal(m)} />
                ))}
              </Group>
            )}
            <CreateOwn />
            {shownOwn.length > 0 && <Group title={t('Your foods')}>{shownOwn.map((food) => row(`o${food.id}`, food))}</Group>}
            {shownSaved.length > 0 && <Group title={t('Saved foods')}>{shownSaved.map((food) => row(`v${food.id}`, food))}</Group>}
            {shownRecent.length > 0 && <Group title={t('Eaten before')}>{shownRecent.map(({ food, amount }) => row(`r${food.id}`, food, amount))}</Group>}
            {!meals.length && !savedFoods.length && !recent.length && (
              <Text style={[styles.empty, { color: palette.textMuted }]}>
                {t('Search for a food above. Foods you eat, foods you save and meals you save show here, ready to add.')}
              </Text>
            )}
            {!meals.length && (recent.length > 0 || savedFoods.length > 0) && (
              <Text style={[styles.hint, { color: palette.textMuted }]}>{t('Tip: log a meal you eat often, then tap “Save as a meal” under it to add it all at once next time.')}</Text>
            )}
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

/**
 * The foods already in the meal picked, as small tags, each with a cross to take it off; or a
 * line saying there are none yet.
 */
function InMeal({ date, meal, day }: { date: string; meal: Meal; day: DayLog | undefined }) {
  const palette = usePalette();
  const foods = (day?.foods ?? []).filter((f) => f.meal === meal);
  const label = t(MEALS.find((m) => m.value === meal)?.label ?? '');
  const ink = foodInk(palette);
  if (!foods.length) return <Text style={[styles.inMealNone, { color: palette.textMuted }]}>{t('Nothing in {meal} yet.', { meal: label })}</Text>;
  return (
    <View style={styles.inMeal}>
      <Text style={[styles.inMealTitle, { color: palette.textMuted }]}>{t('Already in {meal}:', { meal: label })}</Text>
      <View style={styles.inMealTags}>
        {foods.map((f) => (
          <View key={`${f.food.id}-${f.position}`} style={[styles.inMealTag, { borderColor: palette.border, backgroundColor: palette.foodSoft }]}>
            <Text style={[styles.inMealName, { color: palette.text }]} numberOfLines={1}>
              {tn(f.food.name)}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('Take {food} off {meal}', { food: tn(f.food.name), meal: label })}
              hitSlop={8}
              onPress={() => updateDay(date, (day) => ({ foods: day.foods.filter((_, i) => i !== f.position) }))}
            >
              <Ionicons name="close" size={14} color={ink} />
            </Pressable>
          </View>
        ))}
      </View>
    </View>
  );
}

/** Opens a food of your own to make, named after the search when there is one. */
function CreateOwn({ name }: { name?: string }) {
  const palette = usePalette();
  const ink = foodInk(palette);
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/eat/custom', params: name ? { name } : {} })}
      style={({ pressed }) => [styles.create, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
    >
      <Ionicons name="create-outline" size={18} color={ink} />
      <Text style={[styles.createLabel, { color: ink }]}>{name ? t('Make “{name}” a food of your own', { name }) : t('Make a food of your own')}</Text>
    </Pressable>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={{ gap: 8 }}>
      <Text style={[styles.caption, { color: palette.textMuted }]}>{title}</Text>
      <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>{children}</View>
    </View>
  );
}

/** Opens a food's page over the picker; back comes straight back to it, with the search kept. */
const openFoodPage = (food: Food) => router.push({ pathname: '/foods/item/[id]', params: { id: String(food.id) } });

const ONE_SERVING: Amount = { servings: 1, unit: 'serving' };

/**
 * A food to add: tap it to open how much, then add it; the page button shows what's in it first.
 * Drawn again only when it changes, not with every other row.
 */
const FoodChoice = memo(function FoodChoice({
  id,
  food,
  start,
  open,
  onToggle,
  onAdd,
}: {
  id: string;
  food: Food;
  start: Amount;
  open: boolean;
  onToggle: (id: string) => void;
  onAdd: (food: Food, amount: Amount) => void;
}) {
  const palette = usePalette();
  const [amount, setAmount] = useState<Amount>(start);
  const foodUnit = useFoodUnit();
  const kcal = kcalOf({ food, meal: 'lunch', servings: amount.servings });
  const ink = foodInk(palette);
  return (
    <View style={[styles.choice, { borderColor: palette.border }]}>
      <View style={styles.rowWrap}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: open }}
          onPress={() => onToggle(id)}
          style={({ pressed }) => [styles.row, { flex: 1 }, pressed && { backgroundColor: palette.cardPressed }]}
        >
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[styles.name, { color: palette.text }]}>{tn(food.name)}</Text>
            <Text style={[styles.detail, { color: palette.textMuted }]}>
              {amountText(start, food, servingText(food, foodUnit), foodUnit)}
              {food.kcal !== null && ` · ${t('{kcal} kcal', { kcal: formatNumber(Math.round(kcalOf({ food, meal: 'lunch', servings: start.servings }))) })}`}
            </Text>
          </View>
          <Ionicons name={open ? 'chevron-up' : 'add-circle-outline'} size={24} color={ink} />
        </Pressable>
        {/* The food's own page, to look at what's in it before adding it. */}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('See what’s in {food}', { food: tn(food.name) })}
          onPress={() => openFoodPage(food)}
          hitSlop={4}
          style={({ pressed }) => [styles.info, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.background }]}
        >
          <Ionicons name="document-text-outline" size={18} color={palette.textMuted} />
        </Pressable>
      </View>
      {open && (
        <View style={[styles.panel, { backgroundColor: palette.foodSoft }]}>
          <AmountPicker food={food} value={amount} onChange={setAmount} color={palette.food} />
          <Pressable accessibilityRole="button" onPress={() => openFoodPage(food)} style={({ pressed }) => [styles.pageLink, { opacity: pressed ? 0.6 : 1 }]}>
            <Ionicons name="document-text-outline" size={16} color={ink} />
            <Text style={[styles.pageLinkLabel, { color: ink }]}>{t('See its vitamins, minerals and more')}</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => onAdd(food, amount)}
            style={({ pressed }) => [styles.primary, { backgroundColor: shellColor(palette, 'food'), opacity: pressed ? 0.88 : 1 }]}
          >
            <Text style={[styles.primaryLabel, { color: onShell(palette) }]}>
              {t('Add {amount}', { amount: amountText(amount, food, servingText(food, foodUnit), foodUnit) })}
              {food.kcal !== null ? ` · ${t('{kcal} kcal', { kcal: formatNumber(Math.round(kcal)) })}` : ''}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
});

/** A saved meal: its foods, added all at once. */
function MealChoice({ meal, onAdd }: { meal: SavedMeal; onAdd: () => void }) {
  const palette = usePalette();
  const [removing, setRemoving] = useState(false);
  const foods = meal.foods.flatMap((f) => {
    const food = getFood(f.id);
    return food ? [{ food, servings: f.servings }] : [];
  });
  const kcal = foods.reduce((n, f) => n + kcalOf({ ...f, meal: 'lunch' }), 0);
  return (
    <View style={[styles.choice, { borderColor: palette.border }]}>
      <Pressable accessibilityRole="button" onPress={onAdd} style={({ pressed }) => [styles.row, pressed && { backgroundColor: palette.cardPressed }]}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={[styles.name, { color: palette.text }]}>{meal.name}</Text>
          <Text style={[styles.detail, { color: palette.textMuted }]} numberOfLines={2}>
            {foods.map((f) => tn(f.food.name)).join(', ')} · {t('{kcal} kcal', { kcal: formatNumber(Math.round(kcal)) })}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={removing ? t('Tap again to delete this meal') : t('Delete this meal')}
          onPress={() => (removing ? removeMeal(meal.id) : setRemoving(true))}
          style={styles.remove}
        >
          <Ionicons name={removing ? 'trash' : 'trash-outline'} size={18} color={removing ? palette.text : palette.textMuted} />
        </Pressable>
        <Ionicons name="add-circle-outline" size={24} color={foodInk(palette)} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  inMeal: { gap: 6 },
  inMealTitle: { fontSize: 12, lineHeight: 16, fontWeight: '600' },
  inMealNone: { fontSize: 12, lineHeight: 16 },
  inMealTags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  inMealTag: { flexDirection: 'row', alignItems: 'center', gap: 6, maxWidth: '100%', paddingStart: 10, paddingEnd: 8, minHeight: 28, borderRadius: 14, borderWidth: 1 },
  inMealName: { flexShrink: 1, fontSize: 13, fontWeight: '500' },
  meal: { paddingHorizontal: 16, paddingTop: 12, gap: 8, width: '100%', maxWidth: 680, alignSelf: 'center' },
  content: { padding: 16, paddingTop: 8, paddingBottom: 40, gap: 20, width: '100%', maxWidth: 680, alignSelf: 'center' },
  caption: CAPTION,
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  choice: { borderTopWidth: StyleSheet.hairlineWidth, marginTop: -StyleSheet.hairlineWidth },
  rowWrap: { flexDirection: 'row', alignItems: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 12 },
  name: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  detail: { fontSize: 13, lineHeight: 18 },
  panel: { padding: 14, gap: 12 },
  primary: { alignItems: 'center', justifyContent: 'center', minHeight: 48, borderRadius: 8, paddingHorizontal: 12 },
  primaryLabel: { fontSize: 15, fontWeight: '600', textAlign: 'center' },
  remove: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  info: { width: 40, height: 40, marginEnd: 10, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  pageLink: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 6, minHeight: 32 },
  pageLinkLabel: { fontSize: 14, fontWeight: '600' },
  empty: { fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: 24, paddingHorizontal: 16 },
  create: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 48, paddingHorizontal: 14, borderRadius: 10, borderWidth: 1, borderStyle: 'dashed' },
  createLabel: { flexShrink: 1, fontSize: 14, fontWeight: '600' },
  hint: { fontSize: 13, lineHeight: 19, textAlign: 'center', paddingHorizontal: 12 },
});
