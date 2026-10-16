import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SearchBar } from '../../components/ui/SearchBar';
import { Sheen } from '../../components/ui/Sheen';
import { Text } from '../../components/ui/Text';
import { searchFoods, searchNutrients } from '../../data/foodSearch';
import { priceOf, PRICE_LABELS } from '../../data/foodTags';
import { FOODS, servingText, type Food } from '../../data/foods';
import { FOOD_GROUP_LABELS, formatAmount, formatNumber } from '../../data/format';
import { isMacroKey } from '../../data/macros';
import { NUTRIENT_SECTIONS, NUTRIENTS, type NutrientDef } from '../../data/nutrients';
import { DISPLAY } from '../../fonts';
import { count, dirIcon, t } from '../../i18n';
import { useMacroTargets } from '../../profile';
import { usePalette } from '../../theme';

/**
 * Every nutrient the body needs each day, by section; picking one lists the foods richest in
 * it. The search at the top finds foods (and nutrients) by name.
 */
export default function NutrientList() {
  const palette = usePalette();
  const [query, setQuery] = useState('');
  const searching = query.trim().length > 0;

  return (
    <View style={{ flex: 1 }}>
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder={t('Search {things}', { things: count(FOODS.length, 'food') })}
        accessibilityLabel={t('Search foods')}
      />

      <ScrollView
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
            {NUTRIENT_SECTIONS.map((section) => {
              const nutrients = NUTRIENTS.filter((n) => n.listed === section.id);
              return (
                <View key={section.id} style={styles.section}>
                  <Text style={[styles.sectionTitle, { color: palette.text }]}>{t(section.title)}</Text>
                  {section.note && <Text style={[styles.note, { color: palette.textMuted }]}>{t(section.note)}</Text>}
                  {section.id === 'macro' && <MacroCard />}
                  <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
                    {nutrients.map((nutrient, i) => (
                      <NutrientRow key={nutrient.key} nutrient={nutrient} first={i === 0} />
                    ))}
                  </View>
                </View>
              );
            })}
            <Text style={[styles.footer, { color: palette.textMuted }]}>
              {t('Daily amounts are the FDA Daily Values for adults. General information, not medical advice.')}
            </Text>
          </>
        )}
      </ScrollView>
    </View>
  );
}

function SearchResults({ query }: { query: string }) {
  const palette = usePalette();
  const foods = useMemo(() => searchFoods(query), [query]);
  const nutrients = useMemo(() => searchNutrients(query), [query]);

  if (!foods.length && !nutrients.length) {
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
          {t(FOOD_GROUP_LABELS[food.group])} · {servingText(food)} · {t(PRICE_LABELS[priceOf(food)])}
        </Text>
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
      onPress={() => router.push('/foods/macros')}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.macroCard,
        { backgroundColor: pressed ? palette.cardPressed : palette.foodSoft, borderColor: palette.border },
      ]}
    >
      <View style={[styles.macroIcon, { backgroundColor: palette.food }]}>
        <Sheen />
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
  const yours = targets && isMacroKey(nutrient.key) ? targets.grams[nutrient.key] : undefined;
  const daily =
    yours !== undefined
      ? t('For you {amount}', { amount: formatAmount(yours, nutrient.unit) })
      : nutrient.dv
        ? t(nutrient.limit ? 'Limit {amount}' : 'Daily {amount}', { amount: formatAmount(nutrient.dv, nutrient.unit) })
        : nutrient.dailyNote
          ? t(nutrient.dailyNote)
          : nutrient.limit
            ? t('Keep low')
            : null;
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
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.name, { color: palette.text }]}>{t(nutrient.name)}</Text>
        {nutrient.subtitle && <Text style={[styles.subtitle, { color: palette.textMuted }]}>{t(nutrient.subtitle)}</Text>}
      </View>
      {daily && <Text style={[styles.daily, { color: palette.textMuted }]}>{daily}</Text>}
      <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.food} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingTop: 8, paddingBottom: 40, gap: 22 },
  intro: { fontSize: 15, lineHeight: 21 },
  section: { gap: 8 },
  sectionTitle: { fontFamily: DISPLAY, fontSize: 22 },
  note: { fontSize: 13, lineHeight: 18, marginTop: -2 },
  list: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 12 },
  name: { fontSize: 16, fontWeight: '700' },
  subtitle: { fontSize: 13 },
  daily: { fontSize: 13, fontWeight: '600' },
  macroCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, borderWidth: 1 },
  macroIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  macroTitle: { fontSize: 16, fontWeight: '700' },
  empty: { fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: 24 },
  footer: { fontSize: 12, lineHeight: 18, textAlign: 'center' },
});
