import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { formatAmount } from '../../data/format';
import { NUTRIENT_SECTIONS, NUTRIENTS, type NutrientDef } from '../../data/nutrients';
import { usePalette } from '../../theme';

/** Every nutrient the body needs each day, by section. Picking one lists the foods richest in it. */
export default function NutrientList() {
  const palette = usePalette();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={[styles.intro, { color: palette.textMuted }]}>
        Pick a nutrient to see the foods richest in it.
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
    </ScrollView>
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
  content: { padding: 16, paddingBottom: 40, gap: 22 },
  intro: { fontSize: 15, lineHeight: 21 },
  section: { gap: 8 },
  sectionTitle: { fontSize: 18, fontWeight: '800' },
  note: { fontSize: 13, lineHeight: 18, marginTop: -2 },
  list: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 12 },
  name: { fontSize: 16, fontWeight: '700' },
  subtitle: { fontSize: 13 },
  daily: { fontSize: 13, fontWeight: '600' },
  footer: { fontSize: 12, lineHeight: 18, textAlign: 'center' },
});
