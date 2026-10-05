import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState, type ComponentProps, type ReactNode } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Chip } from '../../../components/ui/Chip';
import { Segmented } from '../../../components/ui/Segmented';
import { BODY_AREA_BY_ID, type BodyAreaId } from '../../../data/bodyMap';
import { rankFoods, servingText, type RankedFood } from '../../../data/foods';
import { formatAmount, formatPercent } from '../../../data/format';
import { NUTRIENTS_BY_KEY, type NutrientDef, type NutrientKey } from '../../../data/nutrients';
import type { Diet } from '../../../data/types';
import { usePalette } from '../../../theme';

const DIET_OPTIONS = [
  { value: 'omnivore', label: 'All' },
  { value: 'pescatarian', label: 'Pescatarian' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
] as const satisfies readonly { value: Diet; label: string }[];

const BASIS_OPTIONS = [
  { value: 'serving', label: 'Per serving' },
  { value: '100g', label: 'Per 100 g' },
] as const;

export default function NutrientFoods() {
  const palette = usePalette();
  const params = useLocalSearchParams<{ key: string; area?: string }>();
  const nutrient: NutrientDef | undefined = NUTRIENTS_BY_KEY[params.key as NutrientKey];
  const area = params.area ? BODY_AREA_BY_ID[params.area as BodyAreaId] : undefined;
  const reason = area?.nutrients.find((n) => n.key === nutrient?.key)?.why;

  const [diet, setDiet] = useState<Diet>('omnivore');
  const [basis, setBasis] = useState<'serving' | '100g'>('serving');
  const [includeFortified, setIncludeFortified] = useState(true);

  const ranked = useMemo(
    () => (nutrient ? rankFoods(nutrient.key, { diet, basis, includeFortified }) : []),
    [nutrient, diet, basis, includeFortified],
  );

  if (!nutrient) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>Unknown nutrient.</Text>
      </View>
    );
  }

  const top = ranked[0]?.amount ?? 1;

  const header = (
    <View style={styles.header}>
      <Text style={[styles.title, { color: palette.text }]}>{nutrient.name}</Text>
      {nutrient.subtitle && <Text style={[styles.subtitle, { color: palette.textMuted }]}>{nutrient.subtitle}</Text>}

      {area && reason && (
        <View style={[styles.reason, { backgroundColor: palette.foodSoft }]}>
          <Text style={[styles.reasonText, { color: palette.text }]}>
            <Text style={{ fontWeight: '700' }}>{area.label}: </Text>
            {reason}
          </Text>
        </View>
      )}

      <Text style={[styles.summary, { color: palette.text }]}>{nutrient.summary}</Text>

      <View style={[styles.about, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <AboutSection title="What it does">
          <Text style={[styles.aboutText, { color: palette.text }]}>{nutrient.about}</Text>
        </AboutSection>
        <AboutSection title="Tips">
          {nutrient.tips.map((tip) => (
            <Bullet key={tip} icon="bulb-outline" text={tip} />
          ))}
        </AboutSection>
        {nutrient.facts.length > 0 && (
          <AboutSection title="Good to know">
            {nutrient.facts.map((fact) => (
              <Bullet key={fact} icon="information-circle-outline" text={fact} />
            ))}
          </AboutSection>
        )}
      </View>

      <Text style={[styles.dv, { color: palette.textMuted }]}>
        {nutrient.limit
          ? nutrient.dv
            ? `Daily limit: ${formatAmount(nutrient.dv, nutrient.unit)}. These are the foods highest in it; percentages are of the limit.`
            : 'Keep it as low as you can. These are the foods highest in it.'
          : nutrient.dv
            ? `Daily Value: ${formatAmount(nutrient.dv, nutrient.unit)}. Percentages below are of this amount.`
            : 'There is no official Daily Value for this nutrient.'}
      </Text>

      <View style={styles.controls}>
        <Segmented options={DIET_OPTIONS} value={diet} color={palette.food} onChange={setDiet} />
        <Segmented options={BASIS_OPTIONS} value={basis} color={palette.food} onChange={setBasis} />
        <View style={{ flexDirection: 'row' }}>
          <Chip
            label={includeFortified ? 'Including fortified foods' : 'Natural sources only'}
            color={palette.food}
            selected={!includeFortified}
            onPress={() => setIncludeFortified((v) => !v)}
          />
        </View>
      </View>
      <Text style={[styles.count, { color: palette.textMuted }]}>{ranked.length} foods, {nutrient.limit ? 'highest' : 'richest'} first</Text>
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ title: '' }} />
      <FlatList
        data={ranked}
        keyExtractor={(r) => String(r.food.id)}
        ListHeaderComponent={header}
        renderItem={({ item, index }) => (
          <FoodRow item={item} rank={index + 1} nutrient={nutrient} basis={basis} top={top} />
        )}
        ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
        contentContainerStyle={styles.list}
        ListFooterComponent={
          <Text style={[styles.footer, { color: palette.textMuted }]}>
            Source: USDA FoodData Central. General information, not medical advice.
          </Text>
        }
      />
    </>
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

function FoodRow({
  item,
  rank,
  nutrient,
  basis,
  top,
}: {
  item: RankedFood;
  rank: number;
  nutrient: NutrientDef;
  basis: 'serving' | '100g';
  top: number;
}) {
  const palette = usePalette();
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
      <Text style={[styles.rank, { color: palette.textMuted }]}>{rank}</Text>
      <View style={{ flex: 1, gap: 6 }}>
        <View style={styles.rowTop}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.foodName, { color: palette.text }]}>{food.name}</Text>
            <Text style={[styles.serving, { color: palette.textMuted }]}>
              {basis === 'serving' ? servingText(food) : 'per 100 g'}
              {food.fortified.has(nutrient.key) ? ' · fortified' : ''}
            </Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={[styles.amount, { color: palette.text }]}>{formatAmount(amount, nutrient.unit)}</Text>
            {dvFraction !== undefined && (
              <Text style={[styles.percent, { color: accent }]}>
                {formatPercent(dvFraction)} {nutrient.limit ? 'of limit' : 'DV'}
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
}

const styles = StyleSheet.create({
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  list: { padding: 16, paddingBottom: 40 },
  header: { gap: 10, marginBottom: 14 },
  title: { fontSize: 28, fontWeight: '800', letterSpacing: -0.3 },
  subtitle: { fontSize: 14, marginTop: -6 },
  reason: { borderRadius: 12, padding: 12 },
  reasonText: { fontSize: 14, lineHeight: 20 },
  summary: { fontSize: 16, lineHeight: 23, fontWeight: '600' },
  about: { borderRadius: 14, borderWidth: 1, padding: 14, gap: 16 },
  aboutTitle: { fontSize: 12, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.6 },
  aboutText: { fontSize: 14, lineHeight: 21 },
  tip: { flexDirection: 'row', gap: 8 },
  tipText: { flex: 1, fontSize: 14, lineHeight: 20 },
  dv: { fontSize: 13, lineHeight: 18 },
  controls: { gap: 10, marginTop: 6 },
  count: { fontSize: 13, fontWeight: '600', marginTop: 4 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 14, borderWidth: 1 },
  rank: { width: 24, textAlign: 'center', fontSize: 14, fontWeight: '700' },
  rowTop: { flexDirection: 'row', gap: 10 },
  foodName: { fontSize: 15, fontWeight: '700' },
  serving: { fontSize: 12, marginTop: 2 },
  amount: { fontSize: 15, fontWeight: '700' },
  percent: { fontSize: 12, fontWeight: '700', marginTop: 2 },
  barTrack: { height: 5, borderRadius: 3, overflow: 'hidden' },
  barFill: { height: 5, borderRadius: 3 },
  footer: { fontSize: 12, textAlign: 'center', marginTop: 20 },
});
