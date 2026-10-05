import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Text } from '../../components/ui/Text';
import { searchFoods, searchNutrients } from '../../data/foodSearch';
import { FOODS, servingText, type Food } from '../../data/foods';
import { FOOD_GROUP_LABELS, formatAmount } from '../../data/format';
import { NUTRIENT_SECTIONS, NUTRIENTS, type NutrientDef } from '../../data/nutrients';
import { bodyFont, DISPLAY } from '../../fonts';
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
      <View style={styles.searchBar}>
        <View style={[styles.search, { backgroundColor: palette.cardPressed }]}>
          <Ionicons name="search" size={18} color={palette.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder={`Search ${FOODS.length} foods`}
            placeholderTextColor={palette.textMuted}
            autoCorrect={false}
            autoCapitalize="none"
            returnKeyType="search"
            clearButtonMode="never"
            accessibilityLabel="Search foods"
            style={[styles.input, { color: palette.text }]}
          />
          {query.length > 0 && (
            <Pressable onPress={() => setQuery('')} hitSlop={10} accessibilityRole="button" accessibilityLabel="Clear search">
              <Ionicons name="close-circle" size={18} color={palette.textMuted} />
            </Pressable>
          )}
        </View>
      </View>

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
              Search for a food above, or pick a nutrient to see the foods richest in it.
            </Text>
            {NUTRIENT_SECTIONS.map((section) => {
              const nutrients = NUTRIENTS.filter((n) => n.listed === section.id);
              return (
                <View key={section.id} style={styles.section}>
                  <Text style={[styles.sectionTitle, { color: palette.text }]}>{section.title}</Text>
                  {section.note && <Text style={[styles.note, { color: palette.textMuted }]}>{section.note}</Text>}
                  <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
                    {nutrients.map((nutrient, i) => (
                      <NutrientRow key={nutrient.key} nutrient={nutrient} first={i === 0} />
                    ))}
                  </View>
                </View>
              );
            })}
            <Text style={[styles.footer, { color: palette.textMuted }]}>
              Daily amounts are the FDA Daily Values for adults. General information, not medical advice.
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
        No foods match “{query.trim()}”. Try a simpler word, like “bean” or “cheese”.
      </Text>
    );
  }

  return (
    <>
      {nutrients.length > 0 && (
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>Nutrients</Text>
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
            {foods.length} {foods.length === 1 ? 'food' : 'foods'}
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
        <Text style={[styles.name, { color: palette.text }]}>{food.name}</Text>
        <Text style={[styles.subtitle, { color: palette.textMuted }]}>
          {FOOD_GROUP_LABELS[food.group]} · {servingText(food)}
        </Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={palette.food} />
    </Pressable>
  );
}

function NutrientRow({ nutrient, first }: { nutrient: NutrientDef; first: boolean }) {
  const palette = usePalette();
  const daily = nutrient.dv
    ? `${nutrient.limit ? 'Limit' : 'Daily'} ${formatAmount(nutrient.dv, nutrient.unit)}`
    : (nutrient.dailyNote ?? (nutrient.limit ? 'Keep low' : null));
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
        <Text style={[styles.name, { color: palette.text }]}>{nutrient.name}</Text>
        {nutrient.subtitle && <Text style={[styles.subtitle, { color: palette.textMuted }]}>{nutrient.subtitle}</Text>}
      </View>
      {daily && <Text style={[styles.daily, { color: palette.textMuted }]}>{daily}</Text>}
      <Ionicons name="chevron-forward" size={18} color={palette.food} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  searchBar: { paddingHorizontal: 16, paddingTop: 8, paddingBottom: 8 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 14, paddingHorizontal: 14, height: 46 },
  // No focus ring on the web; the rounded box already shows where you're typing.
  input: { flex: 1, fontFamily: bodyFont('400'), fontSize: 16, paddingVertical: 0, outlineWidth: 0 },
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
  empty: { fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: 24 },
  footer: { fontSize: 12, lineHeight: 18, textAlign: 'center' },
});
