import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { Segmented } from '../components/ui/Segmented';
import { Text } from '../components/ui/Text';
import { equipmentLabel, getExercise, LEVEL_LABELS } from '../data/exercises';
import { getFood, servingText } from '../data/foods';
import { useFoodUnit } from '../profile';
import { FOOD_GROUP_LABELS } from '../data/format';
import { DISPLAY } from '../fonts';
import { t, tn } from '../i18n';
import { toggleSavedExercise, toggleSavedFood, useSaved } from '../saved';
import { usePalette } from '../theme';

type Tab = 'exercises' | 'foods';

interface Row {
  key: string;
  title: string;
  meta: string;
  open: () => void;
  remove: () => void;
}

/** The exercises and foods you bookmarked, as two separate lists. Saved on this phone. */
export default function Saved() {
  const palette = usePalette();
  const foodUnit = useFoodUnit();
  const saved = useSaved();
  const [tab, setTab] = useState<Tab>('exercises');

  // Skip anything no longer in the app's data.
  const exercises: Row[] = saved.exercises.flatMap((id) => {
    const exercise = getExercise(id);
    if (!exercise) return [];
    return [
      {
        key: id,
        title: tn(exercise.name),
        meta: `${t(equipmentLabel(exercise))} · ${t(LEVEL_LABELS[exercise.level])}`,
        open: () => router.push({ pathname: '/exercises/[id]', params: { id } }),
        remove: () => toggleSavedExercise(id),
      },
    ];
  });
  const foods: Row[] = saved.foods.flatMap((id) => {
    const food = getFood(id);
    if (!food) return [];
    return [
      {
        key: String(id),
        title: t(food.name),
        meta: `${t(FOOD_GROUP_LABELS[food.group])} · ${servingText(food, foodUnit)}`,
        open: () => router.push({ pathname: '/foods/item/[id]', params: { id: String(id) } }),
        remove: () => toggleSavedFood(id),
      },
    ];
  });
  const rows = tab === 'exercises' ? exercises : foods;

  return (
    <FlatList
      data={rows}
      keyExtractor={(row) => row.key}
      contentContainerStyle={styles.content}
      ListHeaderComponent={
        <View style={styles.tabs}>
          <Segmented
            // Each list in its side's colour: the highlight turns from the exercises' to the foods' as it slides.
            options={[
              { value: 'exercises', label: `${t('Exercises')} · ${exercises.length}`, color: palette.exercise },
              { value: 'foods', label: `${t('Foods')} · ${foods.length}`, color: palette.food },
            ]}
            value={tab}
            color={palette.exercise}
            onChange={setTab}
          />
        </View>
      }
      renderItem={({ item }) => (
        <Pressable
          onPress={item.open}
          style={({ pressed }) => [
            styles.row,
            { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
          ]}
        >
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[styles.title, { color: palette.text }]}>{item.title}</Text>
            <Text style={[styles.meta, { color: palette.textMuted }]}>{item.meta}</Text>
          </View>
          <Pressable
            onPress={item.remove}
            hitSlop={10}
            accessibilityRole="button"
            accessibilityLabel={t('Remove {name} from saved', { name: item.title })}
          >
            <Ionicons name="bookmark" size={20} color={palette.text} />
          </Pressable>
        </Pressable>
      )}
      ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
      ListEmptyComponent={
        <View style={styles.empty}>
          <Ionicons name="bookmark-outline" size={36} color={palette.textMuted} />
          <Text style={[styles.emptyTitle, { color: palette.text }]}>
            {t(tab === 'exercises' ? 'No saved exercises yet' : 'No saved foods yet')}
          </Text>
          <Text style={[styles.emptyText, { color: palette.textMuted }]}>
            {t(
              tab === 'exercises'
                ? 'Tap the bookmark at the top of any exercise to keep it here. Saved items stay on this phone and work offline.'
                : 'Tap the bookmark at the top of any food to keep it here. Saved items stay on this phone and work offline.',
            )}
          </Text>
        </View>
      }
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
  tabs: { marginBottom: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 10, borderWidth: 1 },
  title: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  meta: { fontSize: 13 },
  empty: { alignItems: 'center', gap: 8, paddingTop: 48, paddingHorizontal: 24 },
  emptyTitle: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30, textAlign: 'center' },
  emptyText: { fontSize: 14, lineHeight: 20, textAlign: 'center' },
});
