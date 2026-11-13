import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { memo, useDeferredValue, useMemo, useState, type ReactNode } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View, type ListRenderItemInfo } from 'react-native';
import { AreaCard } from '../../components/exercises/AreaCard';
import { ExerciseRow } from '../../components/exercises/ExerciseResults';
import { REGION_IMAGES } from '../../components/exercises/groupImages.generated';
import { Chip } from '../../components/ui/Chip';
import { SearchBar } from '../../components/ui/SearchBar';
import { Text } from '../../components/ui/Text';
import { searchExercises } from '../../data/exerciseSearch';
import { countExercises, EQUIPMENT_FILTERS, EXERCISES, type EquipmentFilter, type Exercise, type ExerciseMatch } from '../../data/exercises';
import { MUSCLE_GROUP_BY_ID, MUSCLE_GROUP_INFO, subMusclesOf, type MuscleGroupId } from '../../data/muscles';
import { REGIONS } from '../../data/regions';
import { CAPTION, DISPLAY } from '../../fonts';
import { count, t, tn } from '../../i18n';
import { usePalette } from '../../theme';
import { useTour, useTourTarget } from '../../tour';

/** Every exercise A–Z by its English name, for the filters with nothing typed. Plain comparison: localeCompare is slow on Android. */
const BY_NAME = [...EXERCISES].sort((a, b) => (a.name.toLowerCase() < b.name.toLowerCase() ? -1 : 1));

function toggled<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

/**
 * The training areas as cards; each opens its best exercises, then its groups and muscles.
 * The search at the top finds any exercise (and muscle) by name, and its filters narrow every
 * exercise down by the muscle it works and the equipment it needs.
 */
function ExerciseLibraryPage({ active = true }: { active?: boolean }) {
  const palette = usePalette();
  const [query, setQuery] = useState('');
  const [groups, setGroups] = useState<MuscleGroupId[]>([]);
  const [equipment, setEquipment] = useState<EquipmentFilter[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const filterCount = groups.length + equipment.length;
  const searching = query.trim().length > 0 || filterCount > 0;
  const firstArea = useTourTarget('exercises.area');
  useTour('exercises', [
    {
      key: 'search',
      target: 'exercises.search',
      section: 'exercise',
      title: t('Search'),
      text: t('Find any exercise by its name, or open Filters to pick a muscle and your equipment.'),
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
      <View style={styles.filterBar}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: filtersOpen }}
          onPress={() => setFiltersOpen((o) => !o)}
          style={({ pressed }) => [
            styles.filterButton,
            { borderColor: filterCount ? palette.exercise : palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card },
          ]}
        >
          <Ionicons name="options-outline" size={18} color={filterCount ? palette.exercise : palette.text} />
          <Text style={[styles.filterButtonLabel, { color: filterCount ? palette.exercise : palette.text }]}>
            {filterCount ? t('Filters ({n})', { n: filterCount }) : t('Filters')}
          </Text>
          <Ionicons name={filtersOpen ? 'chevron-up' : 'chevron-down'} size={16} color={palette.textMuted} />
        </Pressable>
        {filterCount > 0 && (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              setGroups([]);
              setEquipment([]);
            }}
            hitSlop={8}
            style={styles.reset}
          >
            <Text style={[styles.resetLabel, { color: palette.exercise }]}>{t('Reset filters')}</Text>
          </Pressable>
        )}
      </View>
      {filtersOpen && (
        <View style={styles.filters}>
          <FilterRow label={t('Muscle')}>
            {MUSCLE_GROUP_INFO.map((g) => (
              <Chip
                key={g.id}
                label={tn(g.label)}
                color={palette.exercise}
                selected={groups.includes(g.id)}
                toggles
                onPress={() => setGroups((list) => toggled(list, g.id))}
              />
            ))}
          </FilterRow>
          <FilterRow label={t('Equipment')}>
            {EQUIPMENT_FILTERS.map((f) => (
              <Chip
                key={f.value}
                label={t(f.label)}
                icon={f.icon as never}
                color={palette.exercise}
                selected={equipment.includes(f.value)}
                toggles
                onPress={() => setEquipment((list) => toggled(list, f.value))}
              />
            ))}
          </FilterRow>
        </View>
      )}
      {searching ? (
        <SearchResults query={query} groups={groups} equipment={equipment} />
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

/** A filter's name over its chips, which scroll sideways. */
function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={{ gap: 6 }}>
      <Text style={[styles.filterLabel, { color: palette.textMuted }]}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={styles.chipRow}>
        {children}
      </ScrollView>
    </View>
  );
}

/** Whether an exercise works one of the muscle groups and needs one of the kinds of equipment; nothing picked lets all through. */
function passes(exercise: Exercise, groups: MuscleGroupId[], equipment: EquipmentFilter[]): boolean {
  if (equipment.length && !equipment.includes(exercise.equipment)) return false;
  if (groups.length && !groups.some((g) => exercise.primary.includes(MUSCLE_GROUP_BY_ID[g].muscle))) return false;
  return true;
}

/** Every exercise that matches the search and the filters (the muscle filter, not a list of muscles, narrows by muscle). */
function SearchResults({ query, groups, equipment }: { query: string; groups: MuscleGroupId[]; equipment: EquipmentFilter[] }) {
  const palette = usePalette();
  // Letters and chips show straight away; the list catches up right after.
  const shown = useDeferredValue(useMemo(() => ({ query, groups, equipment }), [query, groups, equipment]));
  const typed = shown.query.trim().length > 0;
  const exercises = useMemo(
    () =>
      (typed ? searchExercises(shown.query) : BY_NAME)
        .filter((exercise) => passes(exercise, shown.groups, shown.equipment))
        .map((exercise): ExerciseMatch => ({ exercise, focus: [], topPick: false })),
    [shown, typed],
  );
  if (!exercises.length) {
    return (
      <Text style={[styles.empty, { color: palette.textMuted }]}>
        {typed
          ? t('No exercises match “{query}”. Try a simpler word, like “curl” or “squat”.', { query: shown.query.trim() })
          : t('No exercises match these filters. Try removing one.')}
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
  filterBar: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, paddingBottom: 8 },
  filterButton: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 40, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1 },
  filterButtonLabel: { fontSize: 14, fontWeight: '600' },
  reset: { minHeight: 40, justifyContent: 'center' },
  resetLabel: { fontSize: 14, fontWeight: '600' },
  filters: { gap: 10, paddingBottom: 8 },
  filterLabel: { ...CAPTION, paddingHorizontal: 16 },
  chipRow: { gap: 8, paddingHorizontal: 16 },
  empty: { fontSize: 15, lineHeight: 22, textAlign: 'center', marginTop: 24, paddingHorizontal: 16 },
});

/**
 * Drawn again only when what it's given changes. Its tab's screen is drawn again each time the
 * tab comes into view, and without this, all of this page (and the switch's other page) with it.
 */
export const ExerciseLibrary = memo(ExerciseLibraryPage);
