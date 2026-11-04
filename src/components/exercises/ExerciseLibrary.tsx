import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useDeferredValue, useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, View, type ListRenderItemInfo } from 'react-native';
import { AreaCard } from '../../components/exercises/AreaCard';
import { ExerciseRow } from '../../components/exercises/ExerciseResults';
import { REGION_IMAGES } from '../../components/exercises/groupImages.generated';
import { SearchBar } from '../../components/ui/SearchBar';
import { Text } from '../../components/ui/Text';
import { searchExercises, searchMuscles, type MuscleMatch } from '../../data/exerciseSearch';
import { countExercises, EXERCISES, type ExerciseMatch } from '../../data/exercises';
import { subMusclesOf } from '../../data/muscles';
import { REGIONS } from '../../data/regions';
import { CAPTION, DISPLAY } from '../../fonts';
import { count, dirIcon, t, tn } from '../../i18n';
import { usePalette } from '../../theme';
import { useTour, useTourTarget } from '../../tour';

/**
 * The training areas as cards; each opens its best exercises, then its groups and muscles.
 * The search at the top finds any exercise (and muscle) by name.
 */
export function ExerciseLibrary({ active = true }: { active?: boolean }) {
  const palette = usePalette();
  const [query, setQuery] = useState('');
  const searching = query.trim().length > 0;
  const firstArea = useTourTarget('exercises.area');
  useTour('exercises', [
    {
      key: 'search',
      target: 'exercises.search',
      section: 'exercise',
      title: t('Search'),
      text: t('Find any exercise by its name, or a muscle to see all of its exercises.'),
    },
    {
      key: 'area',
      target: 'exercises.area',
      section: 'exercise',
      title: t('Start from an area'),
      text: t(
        'Or pick an area of the body. Its best exercises come first; narrow them down to a muscle group or a single muscle, and filter them by equipment, type and level.',
      ),
    },
  ], { enabled: active });
  const counts = useMemo(
    () =>
      Object.fromEntries(
        REGIONS.map((r) => [r.id, countExercises(r.groups.flatMap((g) => subMusclesOf(g).map((m) => m.id)))]),
      ),
    [],
  );

  return (
    <View style={{ flex: 1 }}>
      <SearchBar
        value={query}
        onChange={setQuery}
        placeholder={t('Search {things}', { things: count(EXERCISES.length, 'exercise') })}
        accessibilityLabel={t('Search exercises')}
        fieldRef={useTourTarget('exercises.search')}
      />
      {searching ? (
        <SearchResults query={query} />
      ) : (
        <FlatList
          data={REGIONS}
          keyExtractor={(r) => r.id}
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          ListHeaderComponent={
            <Text style={[styles.intro, { color: palette.textMuted }]}>
              {t(
                'Search for an exercise above, or pick an area to see its best exercises, then narrow it down to a muscle group or a single muscle.',
              )}
            </Text>
          }
          renderItem={({ item, index }) => {
            const muscles = item.groups.reduce((n, g) => n + subMusclesOf(g).length, 0);
            const card = (
              <AreaCard
                title={t(item.label)}
                image={REGION_IMAGES[item.id]}
                stats={[
                  count(counts[item.id], 'exercise'),
                  item.groups.length > 1 ? count(item.groups.length, 'muscle group') : count(muscles, 'muscle'),
                ]}
                onPress={() => router.push({ pathname: '/exercises/area/[area]', params: { area: item.id } })}
                // One list, its areas ruled off from each other, like the lists of nutrients.
                grouped={{ first: index === 0, last: index === REGIONS.length - 1 }}
              />
            );
            // The tutorial points at the first one.
            return index === 0 ? (
              <View ref={firstArea} collapsable={false}>
                {card}
              </View>
            ) : (
              card
            );
          }}
        />
      )}
    </View>
  );
}

const exerciseKey = (match: ExerciseMatch) => match.exercise.id;
const renderExercise = ({ item }: ListRenderItemInfo<ExerciseMatch>) => <ExerciseRow match={item} />;
const RowGap = () => <View style={styles.gap} />;

/** Muscles named like the search, then every exercise that matches it. */
function SearchResults({ query }: { query: string }) {
  const palette = usePalette();
  // Letters show in the field straight away; the list catches up right after.
  const shown = useDeferredValue(query);
  const exercises = useMemo(
    () => searchExercises(shown).map((exercise): ExerciseMatch => ({ exercise, focus: [], topPick: false })),
    [shown],
  );
  const muscles = useMemo(() => searchMuscles(shown), [shown]);

  if (!exercises.length && !muscles.length) {
    return (
      <Text style={[styles.empty, { color: palette.textMuted }]}>
        {t('No exercises match “{query}”. Try a simpler word, like “curl” or “squat”.', { query: shown.trim() })}
      </Text>
    );
  }

  return (
    <FlatList
      data={exercises}
      keyExtractor={exerciseKey}
      renderItem={renderExercise}
      ItemSeparatorComponent={RowGap}
      initialNumToRender={8}
      maxToRenderPerBatch={6}
      windowSize={5}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      keyboardDismissMode="on-drag"
      ListHeaderComponent={
        <View style={styles.header}>
          {muscles.length > 0 && (
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: palette.text }]}>{t('Muscles')}</Text>
              <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
                {muscles.map((muscle, i) => (
                  <MuscleRow key={muscle.key} muscle={muscle} first={i === 0} />
                ))}
              </View>
            </View>
          )}
          {exercises.length > 0 && (
            <Text style={[styles.sectionTitle, { color: palette.text }]}>
              {count(exercises.length, 'exercise')}
            </Text>
          )}
        </View>
      }
    />
  );
}

/** A muscle group or muscle; opens its exercises, best first. */
function MuscleRow({ muscle, first }: { muscle: MuscleMatch; first: boolean }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/exercises/list', params: { muscles: muscle.muscles.join(',') } })}
      style={({ pressed }) => [
        styles.row,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
        pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.name, { color: palette.text }]}>{tn(muscle.label)}</Text>
        <Text style={[styles.detail, { color: palette.textMuted }]}>{muscle.group ? tn(muscle.group) : t('Muscle group')}</Text>
      </View>
      <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.exercise} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingTop: 8, paddingBottom: 40 },
  intro: { ...CAPTION, marginBottom: 16 },
  gap: { height: 10 },
  header: { gap: 22, marginBottom: 12 },
  section: { gap: 8 },
  sectionTitle: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30 },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 12 },
  name: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  detail: { fontSize: 13 },
  empty: { fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: 24, paddingHorizontal: 16 },
});
