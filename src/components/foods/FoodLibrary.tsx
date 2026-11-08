import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { SearchBar } from '../../components/ui/SearchBar';
import { Text } from '../../components/ui/Text';
import { searchFoods, searchHormonesEnzymes, searchNutrients } from '../../data/foodSearch';
import { priceOf, PRICE_LABELS } from '../../data/foodTags';
import { FOODS, servingText, type Food } from '../../data/foods';
import { FOOD_GROUP_LABELS, formatAmount, formatNumber } from '../../data/format';
import type { HormoneEnzyme } from '../../data/hormonesEnzymes';
import { isMacroKey } from '../../data/macros';
import { NUTRIENT_SECTIONS, OTHER_AMINO_ACIDS, sectionNutrients, type NutrientDef } from '../../data/nutrients';
import { CAPTION, DISPLAY } from '../../fonts';
import { count, dirIcon, t } from '../../i18n';
import { dailyTargetOf, useFoodUnit, useMacroTargets, usePerson } from '../../profile';
import { isPersonal } from '../../data/dailyTargets';
import { usePalette } from '../../theme';
import { useTour, useTourScroll, useTourTarget } from '../../tour';

/**
 * Every nutrient the body needs each day, by section; picking one lists the foods richest in
 * it. The search at the top finds foods (and nutrients) by name.
 */
export function FoodLibrary({ active = true }: { active?: boolean }) {
  const palette = usePalette();
  const person = usePerson();
  const [query, setQuery] = useState('');
  const searching = query.trim().length > 0;
  const sections = useTourTarget('foods.nutrients');
  useTour('foods', [
    {
      key: 'search',
      target: 'foods.search',
      section: 'food',
      title: t('Search'),
      text: t('Find any food by its name to see the nutrients in it, or a nutrient to see its foods.'),
    },
    {
      key: 'macros',
      target: 'foods.macros',
      section: 'food',
      title: t('Your daily needs'),
      text: t('Fill in your body and goal once, and the app works out the calories, protein, carbs and fat you need each day.'),
    },
    {
      key: 'nutrients',
      target: 'foods.nutrients',
      section: 'food',
      title: t('Pick a nutrient'),
      text: t('Each nutrient shows what it does, how much you need a day, and the foods richest in it, ranked by a realistic serving.'),
    },
  ], { enabled: active });
  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('foods');

  return (
    <View style={{ flex: 1 }}>
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder={t('Search {things}', { things: count(FOODS.length, 'food') })}
        accessibilityLabel={t('Search foods')}
        fieldRef={useTourTarget('foods.search')}
      />

      <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
        <ScrollView
          ref={scrollView}
          {...scroll}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
        >
          {searching ? (
            <SearchResults query={query} />
          ) : (
            <>
              <Text style={[styles.intro, { color: palette.textMuted }]}>
                {t('Search for a food above, or pick a nutrient to see the foods richest in it.')}
              </Text>
              <MacroCard />
              <View ref={sections} collapsable={false} style={styles.sections}>
                {NUTRIENT_SECTIONS.map((section) => {
                  // Each in every section it belongs to: sugars with the carbohydrates and with what to keep low.
                  const nutrients = sectionNutrients(section.id);
                  return (
                    <Section
                      key={section.id}
                      title={section.title}
                      note={section.note}
                      howMany={count(nutrients.length + (section.id === 'essentialAmino' ? OTHER_AMINO_ACIDS.length : 0), 'nutrient')}
                      // Protein, carbs, fiber and fat are what most people come for, so they show straight away.
                      startOpen={section.id === 'macro'}
                    >
                      {nutrients.map((nutrient) => (
                        <NutrientRow key={nutrient.key} nutrient={nutrient} first={false} />
                      ))}
                      {/* The ones the body makes itself, in a list of their own under the essential ones. */}
                      {section.id === 'essentialAmino' && (
                        <>
                          <View style={[styles.subHead, { borderColor: palette.border, backgroundColor: palette.cardPressed }]}>
                            <Text style={[styles.subTitle, { color: palette.text }]}>{t('Other amino acids')}</Text>
                            <Text style={[styles.rowNote, { color: palette.textMuted }]}>
                              {t('Your body makes these itself, so you don’t strictly need them from food.')}
                            </Text>
                          </View>
                          {OTHER_AMINO_ACIDS.map((nutrient) => (
                            <NutrientRow key={nutrient.key} nutrient={nutrient} first={false} />
                          ))}
                        </>
                      )}
                    </Section>
                  );
                })}
              </View>
              <Text style={[styles.footer, { color: palette.textMuted }]}>
                {t(
                  isPersonal(person)
                    ? 'Daily amounts are what your age and sex need (the US Dietary Reference Intakes), and your own from the needs calculator. General information, not medical advice.'
                    : 'Daily amounts are the FDA Daily Values for adults. General information, not medical advice.',
                )}
              </Text>
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

/** How a section slides open or shut, like the app's other slides. */
const SLIDE = { duration: 280, easing: Easing.out(Easing.cubic) };

/**
 * One section of the menu, shut unless `startOpen`: tapping its name slides its rows open or shut
 * below it. The rows are always laid out, out of sight when shut, so the slide knows how far to
 * open. `title` and `note` are in English; `howMany` ("13 nutrients") is already in the app's
 * language.
 */
function Section({
  title,
  note,
  howMany,
  startOpen = false,
  children,
}: {
  title: string;
  note: string;
  howMany?: string;
  startOpen?: boolean;
  children: ReactNode;
}) {
  const palette = usePalette();
  const [open, setOpen] = useState(startOpen);
  const progress = useSharedValue(startOpen ? 1 : 0);
  const rowsHeight = useSharedValue(0);
  const bodyStyle = useAnimatedStyle(() => ({ height: rowsHeight.get() * progress.get(), opacity: progress.get() }));
  const chevronStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${progress.get() * 180}deg` }] }));

  const toggle = () => {
    progress.set(withTiming(open ? 0 : 1, SLIDE));
    setOpen(!open);
  };

  return (
    <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
      <Pressable
        accessibilityRole="button"
        aria-expanded={open}
        onPress={toggle}
        style={({ pressed }) => [styles.sectionHeader, pressed && { backgroundColor: palette.cardPressed }]}
      >
        <View style={{ flex: 1, gap: 2 }}>
          <View style={styles.sectionName}>
            <Text style={[styles.sectionTitle, { color: palette.text }]}>{t(title)}</Text>
            {howMany && <Text style={[styles.daily, { color: palette.textMuted }]}>{howMany}</Text>}
          </View>
          <Text style={[styles.note, { color: palette.textMuted }]}>{t(note)}</Text>
        </View>
        <Animated.View style={chevronStyle}>
          <Ionicons name="chevron-down" size={20} color={palette.food} />
        </Animated.View>
      </Pressable>
      <Animated.View style={[styles.sectionBody, bodyStyle]} aria-hidden={!open}>
        <View style={styles.sectionRows} onLayout={(e) => rowsHeight.set(e.nativeEvent.layout.height)}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
}

function SearchResults({ query }: { query: string }) {
  const palette = usePalette();
  const foods = useMemo(() => searchFoods(query), [query]);
  const nutrients = useMemo(() => searchNutrients(query), [query]);
  const hormonesEnzymes = useMemo(() => searchHormonesEnzymes(query), [query]);

  if (!foods.length && !nutrients.length && !hormonesEnzymes.length) {
    return (
      <Text style={[styles.empty, { color: palette.textMuted }]}>
        {t('No foods match “{query}”. Try a simpler word, like “bean” or “cheese”.', { query: query.trim() })}
      </Text>
    );
  }

  return (
    <>
      {nutrients.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>{t('Nutrients')}</Text>
          <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
            {nutrients.map((nutrient, i) => (
              <NutrientRow key={nutrient.key} nutrient={nutrient} first={i === 0} />
            ))}
          </View>
        </View>
      )}
      {hormonesEnzymes.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>{t('Hormones & enzymes')}</Text>
          <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
            {hormonesEnzymes.map((item, i) => (
              <HormoneEnzymeRow key={item.key} item={item} first={i === 0} />
            ))}
          </View>
        </View>
      )}
      {foods.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>
            {count(foods.length, 'food')}
          </Text>
          <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
            {foods.map((food, i) => (
              <FoodRow key={food.id} food={food} first={i === 0} />
            ))}
          </View>
        </View>
      )}
    </>
  );
}

function FoodRow({ food, first }: { food: Food; first: boolean }) {
  const palette = usePalette();
  const foodUnit = useFoodUnit();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/foods/item/[id]', params: { id: String(food.id) } })}
      style={({ pressed }) => [
        styles.row,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
        pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.name, { color: palette.text }]}>{t(food.name)}</Text>
        <Text style={[styles.subtitle, { color: palette.textMuted }]}>
          {t(FOOD_GROUP_LABELS[food.group])} · {servingText(food, foodUnit)} · {t(PRICE_LABELS[priceOf(food)])}
        </Text>
      </View>
      <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.food} />
    </Pressable>
  );
}

function HormoneEnzymeRow({ item, first }: { item: HormoneEnzyme; first: boolean }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/foods/hormone-enzyme/[key]', params: { key: item.key } })}
      style={({ pressed }) => [
        styles.row,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
        pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.name, { color: palette.text }]}>{t(item.name)}</Text>
        <Text style={[styles.subtitle, { color: palette.textMuted }]}>{t(item.subtitle)}</Text>
      </View>
      <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.food} />
    </Pressable>
  );
}

/** Opens the macro calculator; once it's filled in, shows the user's daily calories and macros. */
function MacroCard() {
  const palette = usePalette();
  const targets = useMacroTargets();
  return (
    <Pressable
      ref={useTourTarget('foods.macros')}
      onPress={() => router.push('/foods/macros')}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.macroCard,
        { backgroundColor: pressed ? palette.cardPressed : palette.foodSoft, borderColor: palette.border },
      ]}
    >
      <View style={[styles.macroIcon, { backgroundColor: palette.food }]}>
        <Ionicons name="calculator" size={22} color={palette.onAccent} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.macroTitle, { color: palette.text }]}>
          {targets
            ? t('Your needs: {kcal} kcal a day', { kcal: formatNumber(targets.kcal) })
            : t('Adjust to your body’s needs')}
        </Text>
        <Text style={[styles.subtitle, { color: palette.textMuted }]}>
          {targets
            ? t('Protein {protein} g · Carbs {carbs} g · Fat {fat} g', targets.grams)
            : t('Work out how much protein, carbs and fat you need each day.')}
        </Text>
      </View>
      {targets && <Text style={[styles.daily, { color: palette.food }]}>{t('Adjust')}</Text>}
      <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.food} />
    </Pressable>
  );
}

function NutrientRow({ nutrient, first }: { nutrient: NutrientDef; first: boolean }) {
  const palette = usePalette();
  const targets = useMacroTargets();
  const person = usePerson();
  // The same day's need the tracker uses: the needs calculator's, else for the person's age and
  // sex, else the Daily Value. Short, at the end of the row; a long note goes under the name.
  const target = dailyTargetOf(nutrient, targets, person);
  const own = (targets && isMacroKey(nutrient.key)) || (isPersonal(person) && target !== null && !target.limit);
  const daily = target
    ? t(target.limit ? 'Limit {amount}' : own ? 'For you {amount}' : 'Daily {amount}', { amount: formatAmount(target.amount, nutrient.unit) })
    : nutrient.limit
      ? t('Keep low')
      : null;
  const note = !target && nutrient.dailyNote ? t(nutrient.dailyNote) : null;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key: nutrient.key } })}
      style={({ pressed }) => [
        styles.row,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
        pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
        <Text style={[styles.name, { color: palette.text }]}>{t(nutrient.name)}</Text>
        {nutrient.subtitle && <Text style={[styles.subtitle, { color: palette.textMuted }]}>{t(nutrient.subtitle)}</Text>}
        {note && <Text style={[styles.rowNote, { color: palette.textMuted }]}>{note}</Text>}
      </View>
      {daily && (
        <Text style={[styles.daily, styles.dailyEnd, { color: own ? palette.food : palette.textMuted }]} numberOfLines={2}>
          {daily}
        </Text>
      )}
      <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.food} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingTop: 8, paddingBottom: 40, gap: 22 },
  intro: CAPTION,
  section: { gap: 8 },
  sections: { gap: 10 },
  sectionTitle: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30 },
  sectionHeader: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 14 },
  sectionName: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: 10 },
  sectionBody: { overflow: 'hidden' },
  sectionRows: { position: 'absolute', top: 0, left: 0, right: 0 },
  note: { fontSize: 13, lineHeight: 18, marginTop: -2 },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 12 },
  name: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  subtitle: { fontSize: 13 },
  daily: { fontSize: 13, fontWeight: '600' },
  dailyEnd: { flexShrink: 1, maxWidth: '45%', textAlign: 'right' },
  rowNote: { fontSize: 12, lineHeight: 17 },
  subHead: { gap: 2, paddingHorizontal: 14, paddingVertical: 10, borderTopWidth: StyleSheet.hairlineWidth },
  subTitle: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  macroCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 10, borderWidth: 1 },
  macroIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  macroTitle: { fontSize: 16, fontWeight: '700' },
  empty: { fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: 24 },
  footer: { fontSize: 12, lineHeight: 18, textAlign: 'center' },
});
