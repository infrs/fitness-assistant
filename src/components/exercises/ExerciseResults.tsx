import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { memo, useCallback, useDeferredValue, useMemo, useState, type ReactNode } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View, type ListRenderItemInfo } from 'react-native';
import {
  EQUIPMENT_FILTERS,
  equipmentLabel,
  findExercises,
  LEVEL_LABELS,
  TYPE_FILTERS,
  TYPE_NAMES,
  type EquipmentFilter,
  type ExerciseMatch,
  type TypeFilter,
} from '../../data/exercises';
import { MUSCLE_GROUP_BY_MUSCLE, SUB_MUSCLE_BY_ID, type SubMuscleId } from '../../data/muscles';
import type { Level } from '../../data/types';
import { CAPTION, DISPLAY } from '../../fonts';
import { count, dirIcon, t, tn } from '../../i18n';
import { usePalette } from '../../theme';
import { useTour, useTourScroll, useTourTarget } from '../../tour';
import { Chip } from '../ui/Chip';
import { useOpened } from '../ui/useOpened';
import { ExerciseThumb } from './ExerciseThumb';
import { Text } from '../ui/Text';

const LEVELS = Object.keys(LEVEL_LABELS) as Level[];
const ALL_EQUIPMENT = EQUIPMENT_FILTERS.map((f) => f.value);

function toggled<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

// Made once, so rows that are already showing don't redraw when only the chips above change.
const exerciseKey = (match: ExerciseMatch) => match.exercise.id;
const renderExercise = ({ item }: ListRenderItemInfo<ExerciseMatch>) => <ExerciseRow match={item} />;
const RowGap = () => <View style={styles.gap} />;

/**
 * The exercises for some muscles, best first, with equipment, type and level filters.
 * `header` goes above the filters, e.g. the muscle picker on a group's page.
 */
export function ExerciseResults({
  muscles,
  header,
  firstRows = 8,
}: {
  muscles: SubMuscleId[];
  header?: ReactNode;
  /** How many rows to draw with the page, enough to fill the screen under what's above them; the rest follow a few at a time. */
  firstRows?: number;
}) {
  const palette = usePalette();
  const [equipment, setEquipment] = useState<EquipmentFilter[]>([]);
  const [types, setTypes] = useState<TypeFilter[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);

  // A tapped chip lights up straight away; the list catches up right after, without holding it up.
  const query = useMemo(() => ({ muscles, equipment, types, levels }), [muscles, equipment, types, levels]);
  const shown = useDeferredValue(query);
  const results = useMemo(() => findExercises(shown), [shown]);
  const filtered = equipment.length + types.length + levels.length > 0;
  const topPicks = results.filter((r) => r.topPick).length;
  // Top picks and exercises that especially target the picked muscles, which come first.
  const best = results.filter((r) => r.topPick || r.focus.length > 0).length;

  // The first time: the filters, picked one by one as an example, then the exercises themselves.
  useTour(
    'exercise-results',
    [
      {
        key: 'equipment',
        target: 'results.equipment',
        section: 'exercise',
        enter: () => setEquipment(['dumbbell']),
        title: t('Your equipment'),
        text: t(
          'Pick the equipment you have, like dumbbells here, and only the exercises you can do with it stay. You can pick more than one.',
        ),
      },
      {
        key: 'type',
        target: 'results.type',
        section: 'exercise',
        enter: () => setTypes(['strength']),
        title: t('The kind of training'),
        text: t('Then the kind of training you want: strength, calisthenics, stretching, flexibility or cardio.'),
      },
      {
        key: 'level',
        target: 'results.level',
        section: 'exercise',
        enter: () => setLevels(['beginner']),
        title: t('Your level'),
        text: t('And your level. Here that leaves beginner strength exercises with dumbbells, still best first. Tap a chip again to turn it off.'),
      },
      {
        key: 'exercise',
        target: 'results.first',
        section: 'exercise',
        title: t('Open an exercise'),
        text: t('Tap one to see how to do it, step by step. Its Progress tab shows how to make it harder as you get stronger.'),
      },
    ],
    {
      // The example filters were the tutorial's, not the user's.
      onEnd: () => {
        setEquipment([]);
        setTypes([]);
        setLevels([]);
      },
    },
  );
  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('exercise-results');
  const firstRow = useTourTarget('results.first');
  // The equipment row scrolls sideways and shows three or four on a phone: the rest come once the
  // page is in, rather than holding up its slide.
  const opened = useOpened();
  const equipmentShown = opened ? EQUIPMENT_FILTERS : EQUIPMENT_FILTERS.slice(0, 3);
  const renderItem = useCallback(
    (info: ListRenderItemInfo<ExerciseMatch>) =>
      info.index === 0 ? (
        <View ref={firstRow} collapsable={false}>
          {renderExercise(info)}
        </View>
      ) : (
        renderExercise(info)
      ),
    [firstRow],
  );

  const filters = (
    <View style={styles.filters}>
      {header}
      <FilterRow label={t('Equipment')} target="results.equipment">
        {/* As in the planner: a whole gym at once, then each kind of equipment. */}
        <Chip
          label={t('Full gym')}
          icon={'business-outline' as never}
          color={palette.exercise}
          selected={equipment.length === ALL_EQUIPMENT.length}
          onPress={() => setEquipment((e) => (e.length === ALL_EQUIPMENT.length ? [] : [...ALL_EQUIPMENT]))}
        />
        {equipmentShown.map((f) => (
          <Chip
            key={f.value}
            label={t(f.label)}
            icon={f.icon as never}
            color={palette.exercise}
            selected={equipment.includes(f.value)}
            toggles
            onPress={() => setEquipment((e) => toggled(e, f.value))}
          />
        ))}
      </FilterRow>
      <FilterRow label={t('Type')} target="results.type">
        {TYPE_FILTERS.map((f) => (
          <Chip
            key={f.value}
            label={t(f.label)}
            color={palette.exercise}
            selected={types.includes(f.value)}
            toggles
            onPress={() => setTypes((t) => toggled(t, f.value))}
          />
        ))}
      </FilterRow>
      <FilterRow label={t('Level')} target="results.level">
        {LEVELS.map((level) => (
          <Chip
            key={level}
            label={t(LEVEL_LABELS[level])}
            color={palette.exercise}
            selected={levels.includes(level)}
            toggles
            onPress={() => setLevels((l) => toggled(l, level))}
          />
        ))}
      </FilterRow>
      <View style={styles.countRow}>
        <Text style={[styles.count, { color: palette.textMuted }]}>
          {count(results.length, 'exercise')}
          {best > 0 &&
            best < results.length &&
            ` · ${t(shown.muscles.length === 1 ? '{n} best for this muscle' : '{n} best for your picks', { n: best })}`}
        </Text>
        {filtered && (
          <Pressable
            onPress={() => {
              setEquipment([]);
              setTypes([]);
              setLevels([]);
            }}
            hitSlop={8}
          >
            <Text style={[styles.reset, { color: palette.exercise }]}>{t('Reset filters')}</Text>
          </Pressable>
        )}
      </View>
      <Text style={[styles.explain, { color: palette.textMuted }]}>
        {t(
          topPicks > 0
            ? 'Top picks, the most effective exercises for what you chose, come first. Then exercises that especially target your muscles, then the rest of the group, with stretches last.'
            : 'First come exercises that especially target your muscles, then the rest of the group, with stretches last.',
        )}
      </Text>
      {types.includes('calisthenics') && (
        <StyleNote
          icon="body"
          text={t(
            'Calisthenics is strength training with your own body weight, on the floor, a pull-up bar, rings or parallel bars. Beyond push-ups and pull-ups it builds up to skills like the handstand, muscle-up, front lever and planche: an exercise’s Progress tab shows the steps.',
          )}
        />
      )}
      {types.includes('flexibility') && (
        <StyleNote
          icon="leaf"
          text={t(
            'Flexibility work: stretches, mobility drills and strength at the end of your range. Stretch when you’re warm, ease in slowly and never into pain, and hold stretches for 30–60 seconds, most days. The Progress tab shows the steps toward the splits and the bridge.',
          )}
        />
      )}
    </View>
  );

  return (
    <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
      <FlatList
        ref={scrollView}
        {...scroll}
        data={results}
        keyExtractor={exerciseKey}
        ListHeaderComponent={filters}
        renderItem={renderItem}
        ItemSeparatorComponent={RowGap}
        // Only the rows on the first screen rather than the default ~20, so a new list draws
        // quickly; then a few at a time, each between two frames.
        initialNumToRender={firstRows}
        maxToRenderPerBatch={4}
        windowSize={5}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: palette.textMuted }]}>{t('No exercises match these filters. Try removing one.')}</Text>
        }
      />
    </View>
  );
}

/** What a training style is, shown while its type chip is on. */
function StyleNote({ icon, text }: { icon: 'body' | 'leaf'; text: string }) {
  const palette = usePalette();
  return (
    <View style={[styles.note, { backgroundColor: palette.exerciseSoft }]}>
      <Ionicons name={icon} size={16} color={palette.exercise} style={{ marginTop: 1 }} />
      <Text style={[styles.noteText, { color: palette.text }]}>{text}</Text>
    </View>
  );
}

function FilterRow({ label, target, children }: { label: string; target?: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View ref={useTourTarget(target)} style={{ gap: 8 }}>
      <Text style={[styles.filterLabel, { color: palette.textMuted }]}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
        {children}
      </ScrollView>
    </View>
  );
}

/**
 * An exercise to open, with its start picture (the 3D body posed) beside its name, as in the
 * plan and the journal. Redraws only when what it shows changes: each search makes new match objects.
 */
export const ExerciseRow = memo(
  function ExerciseRow({ match }: { match: ExerciseMatch }) {
    const palette = usePalette();
    const { exercise, focus, topPick } = match;
    const groups = exercise.primary.map((m) => MUSCLE_GROUP_BY_MUSCLE[m]);
    return (
      <Pressable
        onPress={() => router.push({ pathname: '/exercises/[id]', params: { id: exercise.id } })}
        style={({ pressed }) => [
          styles.row,
          { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
        ]}
      >
        <ExerciseThumb id={exercise.id} size={68} />
        <View style={{ flex: 1, gap: 4 }}>
          <Text style={[styles.name, { color: palette.text }]}>{tn(exercise.name)}</Text>
          <Text style={[styles.meta, { color: palette.textMuted }]}>
            {t(equipmentLabel(exercise))} · {t(LEVEL_LABELS[exercise.level])} · {t(TYPE_NAMES[exercise.category])}
          </Text>
          <View style={styles.tags}>
            {topPick && (
              <View style={[styles.focusTag, { backgroundColor: palette.exerciseSoft }]}>
                <Ionicons name="star" size={12} color={palette.exercise} />
                <Text style={[styles.focusLabel, { color: palette.exercise }]}>{t('Top pick')}</Text>
              </View>
            )}
            {focus.map((id: SubMuscleId) => (
              <View key={id} style={[styles.focusTag, { backgroundColor: palette.exercise }]}>
                <Ionicons name="locate" size={12} color={palette.onAccent} />
                <Text style={[styles.focusLabel, { color: palette.onAccent }]}>{tn(SUB_MUSCLE_BY_ID[id].label)}</Text>
              </View>
            ))}
            {groups.map((group) => (
              <Text key={group.id} style={[styles.tag, { backgroundColor: palette.cardPressed, color: palette.textMuted }]}>
                {tn(group.label)}
              </Text>
            ))}
          </View>
        </View>
        <Ionicons name={dirIcon('chevron-forward')} size={20} color={palette.textMuted} />
      </Pressable>
    );
  },
  (a, b) =>
    a.match.exercise === b.match.exercise &&
    a.match.topPick === b.match.topPick &&
    a.match.focus.join() === b.match.focus.join(),
);


const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 40 },
  gap: { height: 8 },
  filters: { gap: 14, marginBottom: 14 },
  filterLabel: CAPTION,
  chipRow: { gap: 8, paddingEnd: 16 },
  countRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 },
  count: { fontSize: 14, fontWeight: '600' },
  reset: { fontSize: 14, fontWeight: '600' },
  explain: { fontSize: 13, lineHeight: 18, marginTop: -6 },
  note: { flexDirection: 'row', gap: 8, borderRadius: 8, padding: 12 },
  noteText: { flex: 1, fontSize: 13, lineHeight: 19 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 10, borderWidth: 1 },
  name: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  meta: { fontSize: 13 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  tag: { fontSize: 12, fontWeight: '600', paddingHorizontal: 7, paddingVertical: 3, borderRadius: 4, overflow: 'hidden' },
  focusTag: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 4 },
  focusLabel: { fontSize: 12, fontWeight: '700' },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 15 },
});
