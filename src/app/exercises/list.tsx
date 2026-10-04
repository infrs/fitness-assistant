import Ionicons from '@expo/vector-icons/Ionicons';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState, type ReactNode } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { MUSCLE_GROUPS, type MuscleGroupId } from '../../components/anatomy/parts';
import { Chip } from '../../components/ui/Chip';
import { MUSCLE_GROUP_BY_ID, MUSCLE_GROUP_BY_MUSCLE } from '../../data/bodyMap';
import {
  EQUIPMENT_FILTERS,
  EQUIPMENT_NAMES,
  findExercises,
  LEVEL_LABELS,
  TYPE_FILTERS,
  TYPE_NAMES,
  type EquipmentFilter,
  type Exercise,
  type TypeFilter,
} from '../../data/exercises';
import type { Level } from '../../data/types';
import { usePalette } from '../../theme';

const LEVELS = Object.keys(LEVEL_LABELS) as Level[];

function toggled<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value];
}

export default function ExerciseList() {
  const palette = usePalette();
  const params = useLocalSearchParams<{ muscles?: string }>();
  const groups = useMemo(
    () => (params.muscles ?? '').split(',').filter((m): m is MuscleGroupId => (MUSCLE_GROUPS as readonly string[]).includes(m)),
    [params.muscles],
  );

  const [equipment, setEquipment] = useState<EquipmentFilter[]>([]);
  const [types, setTypes] = useState<TypeFilter[]>([]);
  const [levels, setLevels] = useState<Level[]>([]);

  const results = useMemo(
    () => findExercises({ groups, equipment, types, levels }),
    [groups, equipment, types, levels],
  );
  const filtered = equipment.length + types.length + levels.length > 0;
  const title = groups.map((g) => MUSCLE_GROUP_BY_ID[g].label).join(', ');

  const header = (
    <View style={styles.filters}>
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
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ title: title || 'Exercises' }} />
      <FlatList
        data={results}
        keyExtractor={(e) => e.id}
        ListHeaderComponent={header}
        renderItem={({ item }) => <ExerciseRow exercise={item} chosen={groups} />}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={[styles.empty, { color: palette.textMuted }]}>
            No exercises match these filters. Try removing one.
          </Text>
        }
      />
    </>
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

function ExerciseRow({ exercise, chosen }: { exercise: Exercise; chosen: MuscleGroupId[] }) {
  const palette = usePalette();
  const muscles = exercise.primary.map((m) => MUSCLE_GROUP_BY_MUSCLE[m]);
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
          {muscles.map((group) => {
            const hit = chosen.includes(group.id);
            return (
              <Text
                key={group.id}
                style={[
                  styles.tag,
                  hit
                    ? { backgroundColor: palette.exerciseSoft, color: palette.exercise }
                    : { backgroundColor: palette.cardPressed, color: palette.textMuted },
                ]}
              >
                {group.label}
              </Text>
            );
          })}
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={palette.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 40 },
  filters: { gap: 14, marginBottom: 14 },
  filterLabel: { fontSize: 12, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.6 },
  chipRow: { gap: 8, paddingRight: 16 },
  countRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 2 },
  count: { fontSize: 14, fontWeight: '600' },
  reset: { fontSize: 14, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 14, borderWidth: 1 },
  name: { fontSize: 16, fontWeight: '700' },
  meta: { fontSize: 13 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
  tag: { fontSize: 12, fontWeight: '600', paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, overflow: 'hidden' },
  empty: { textAlign: 'center', marginTop: 40, fontSize: 15 },
});
