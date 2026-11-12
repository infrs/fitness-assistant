import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useDeferredValue, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ExerciseThumb } from '../../components/exercises/ExerciseThumb';
import { trainInkOf } from '../../components/plan/ink';
import { SearchBar } from '../../components/ui/SearchBar';
import { Text } from '../../components/ui/Text';
import { searchExercises } from '../../data/exerciseSearch';
import { equipmentLabel, EXERCISES, getExercise, type Exercise } from '../../data/exercises';
import { startingDose, updateSession } from '../../data/planner';
import { CAPTION, DISPLAY } from '../../fonts';
import { count, t, tn } from '../../i18n';
import { updateDay } from '../../journal';
import { useSaved } from '../../saved';
import { usePalette } from '../../theme';

/** Picks an exercise to add to a session: the ones you saved first, or any by name. */
export default function PickExercise() {
  const palette = usePalette();
  // Adds to a plan's session, or straight to a day of the journal.
  const { session, date } = useLocalSearchParams<{ session?: string; date?: string }>();
  const [query, setQuery] = useState('');
  const shown = useDeferredValue(query);
  const saved = useSaved();
  const searching = shown.trim().length > 0;
  const list = useMemo(
    () => (searching ? searchExercises(shown) : saved.exercises.flatMap((id) => getExercise(id) ?? [])),
    [searching, shown, saved.exercises],
  );

  const add = (exercise: Exercise) => {
    if (date) {
      updateDay(date, (d) => ({
        workout: {
          name: d.workout?.name ?? 'Workout',
          trains: d.workout?.trains,
          exercises: [...(d.workout?.exercises ?? []), { id: exercise.id, sets: [] }],
        },
      }));
    } else if (session) {
      updateSession(session, (s) => ({ exercises: [...s.exercises, { id: exercise.id, ...startingDose(exercise) }] }));
    }
    router.back();
  };

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <View style={{ height: 12 }} />
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder={t('Search {things}', { things: count(EXERCISES.length, 'exercise') })}
        accessibilityLabel={t('Search exercises')}
      />
      <FlatList
        data={list}
        keyExtractor={(e) => e.id}
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        initialNumToRender={10}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          list.length ? (
            <Text style={[styles.caption, { color: palette.textMuted }]}>{searching ? count(list.length, 'exercise') : t('Saved exercises')}</Text>
          ) : undefined
        }
        ListEmptyComponent={
          <Text style={[styles.empty, { color: palette.textMuted }]}>
            {searching
              ? t('No exercises match “{query}”. Try a simpler word, like “curl” or “squat”.', { query: shown.trim() })
              : t('Search for an exercise above. Exercises you save show here.')}
          </Text>
        }
        renderItem={({ item, index }) => (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('Add {exercise}', { exercise: tn(item.name) })}
            onPress={() => add(item)}
            style={({ pressed }) => [
              styles.row,
              { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card },
              index === 0 && styles.first,
              index === list.length - 1 && styles.last,
              index > 0 && { borderTopWidth: StyleSheet.hairlineWidth },
            ]}
          >
            <ExerciseThumb id={item.id} size={48} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[styles.name, { color: palette.text }]}>{tn(item.name)}</Text>
              <Text style={[styles.detail, { color: palette.textMuted }]}>{t(equipmentLabel(item))}</Text>
            </View>
            {/* Its page, to see how it's done before adding it. */}
            <Pressable
              accessibilityRole="link"
              accessibilityLabel={`${t('How to do it')}: ${tn(item.name)}`}
              hitSlop={6}
              onPress={() => router.push({ pathname: '/exercises/[id]', params: { id: item.id } })}
              style={({ pressed }) => [styles.info, pressed && { backgroundColor: palette.cardPressed }]}
            >
              <Ionicons name="information-circle-outline" size={24} color={palette.textMuted} />
            </Pressable>
            <Ionicons name="add-circle-outline" size={24} color={trainInkOf(palette)} />
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingTop: 8, paddingBottom: 40, width: '100%', maxWidth: 680, alignSelf: 'center' },
  caption: { ...CAPTION, marginBottom: 8 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, paddingVertical: 10, borderStartWidth: 1, borderEndWidth: 1 },
  first: { borderTopWidth: 1, borderTopStartRadius: 10, borderTopEndRadius: 10 },
  last: { borderBottomWidth: 1, borderBottomStartRadius: 10, borderBottomEndRadius: 10 },
  name: { fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  detail: { fontSize: 13, lineHeight: 18 },
  info: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  empty: { fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: 24, paddingHorizontal: 16 },
});
