import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState, type ReactNode } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import {
  EQUIPMENT_FILTERS,
  EQUIPMENT_NAMES,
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
import { usePalette } from '../../theme';
import { Chip } from '../ui/Chip';
import { Text } from '../ui/Text';

const LEVELS = Object.keys(LEVEL_LABELS) as Level[];

function toggled<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

/**
 * The exercises for some muscles, best first, with equipment, type and level filters.
 * `header` goes above the filters, e.g. the muscle picker on a group's page.
 */
export function ExerciseResults({ muscles, header }: { muscles: SubMuscleId[]; header?: ReactNode }) {
  const palette = usePalette();
  const [equipment, setEquipment] = useState<EquipmentFilter[]>([]);
  const [types, setTypes] = useState<TypeFilter[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);

  const results = useMemo(
    () => findExercises({ muscles, equipment, types, levels }),
    [muscles, equipment, types, levels],
  );
  const filtered = equipment.length + types.length + levels.length > 0;
  const topPicks = results.filter((r) => r.topPick).length;
  // Top picks and exercises that especially target the picked muscles, which come first.
  const best = results.filter((r) => r.topPick || r.focus.length > 0).length;

  const filters = (
    <View style={styles.filters}>
      {header}
      <FilterRow label="Equipment">
        {EQUIPMENT_FILTERS.map((f) => (
          <Chip
            key={f.value}
            label={f.label}
            color={palette.exercise}
            selected={equipment.includes(f.value)}
            onPress={() => setEquipment((e) => toggled(e, f.value))}
          />
        ))}
      </FilterRow>
      <FilterRow label="Type">
        {TYPE_FILTERS.map((f) => (
          <Chip
            key={f.value}
            label={f.label}
            color={palette.exercise}
            selected={types.includes(f.value)}
            onPress={() => setTypes((t) => toggled(t, f.value))}
          />
        ))}
      </FilterRow>
      <FilterRow label="Level">
        {LEVELS.map((level) => (
          <Chip
            key={level}
            label={LEVEL_LABELS[level]}
            color={palette.exercise}
            selected={levels.includes(level)}
            onPress={() => setLevels((l) => toggled(l, level))}
          />
        ))}
      </FilterRow>
      <View style={styles.countRow}>
        <Text style={[styles.count, { color: palette.textMuted }]}>
          {results.length} {results.length === 1 ? 'exercise' : 'exercises'}
          {best > 0 && best < results.length && ` · ${best} best for ${muscles.length === 1 ? 'this muscle' : 'your picks'}`}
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
            <Text style={[styles.reset, { color: palette.exercise }]}>Reset filters</Text>
          </Pressable>
        )}
      </View>
      <Text style={[styles.explain, { color: palette.textMuted }]}>
        {topPicks > 0 ? 'Top picks, the most effective exercises for what you chose, come first. Then ' : 'First come '}
        exercises that especially target your muscles, then the rest of the group, with stretches last.
      </Text>
    </View>
  );

  return (
    <FlatList
      data={results}
      keyExtractor={(r) => r.exercise.id}
      ListHeaderComponent={filters}
      renderItem={({ item }) => <ExerciseRow match={item} />}
      ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      contentContainerStyle={styles.list}
      ListEmptyComponent={
        <Text style={[styles.empty, { color: palette.textMuted }]}>No exercises match these filters. Try removing one.</Text>
      }
    />
  );
}

function FilterRow({ label, children }: { label: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={{ gap: 8 }}>
      <Text style={[styles.filterLabel, { color: palette.textMuted }]}>{label}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chipRow}>
        {children}
      </ScrollView>
    </View>
  );
}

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
      <View style={{ flex: 1, gap: 4 }}>
        <Text style={[styles.name, { color: palette.text }]}>{exercise.name}</Text>
        <Text style={[styles.meta, { color: palette.textMuted }]}>
          {EQUIPMENT_NAMES[exercise.equipment]} · {LEVEL_LABELS[exercise.level]} · {TYPE_NAMES[exercise.category]}
        </Text>
        <View style={styles.tags}>
          {topPick && (
            <View style={[styles.focusTag, { backgroundColor: palette.exerciseSoft }]}>
              <Ionicons name="star" size={12} color={palette.exercise} />
              <Text style={[styles.focusLabel, { color: palette.exercise }]}>Top pick</Text>
            </View>
          )}
          {focus.map((id: SubMuscleId) => (
            <View key={id} style={[styles.focusTag, { backgroundColor: palette.exercise }]}>
              <Ionicons name="locate" size={12} color={palette.onAccent} />
              <Text style={[styles.focusLabel, { color: palette.onAccent }]}>{SUB_MUSCLE_BY_ID[id].label}</Text>
            </View>
          ))}
          {groups.map((group) => (
            <Text key={group.id} style={[styles.tag, { backgroundColor: palette.cardPressed, color: palette.textMuted }]}>
              {group.label}
            </Text>
          ))}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={palette.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 40 },
  filters: { gap: 14, marginBottom: 14 },
  filterLabel: { fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1.6 },
  chipRow: { gap: 8, paddingRight: 16 },
  countRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 },
  count: { fontSize: 14, fontWeight: '600' },
  reset: { fontSize: 14, fontWeight: '600' },
  explain: { fontSize: 13, lineHeight: 18, marginTop: -6 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, borderWidth: 1 },
  name: { fontSize: 16, fontWeight: '700' },
  meta: { fontSize: 13 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  tag: { fontSize: 12, fontWeight: '600', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, overflow: 'hidden' },
  focusTag: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  focusLabel: { fontSize: 12, fontWeight: '700' },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 15 },
});
