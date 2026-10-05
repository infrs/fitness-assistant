import { Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ExerciseResults } from '../../../components/exercises/ExerciseResults';
import { GroupCard } from '../../../components/exercises/GroupCard';
import { Chip } from '../../../components/ui/Chip';
import { Text } from '../../../components/ui/Text';
import { countExercises } from '../../../data/exercises';
import { GROUP_ABOUT, MUSCLE_ABOUT } from '../../../data/muscleInfo';
import {
  MUSCLE_GROUP_BY_ID,
  SUB_MUSCLE_BY_ID,
  subMusclesOf,
  type MuscleGroupId,
  type SubMuscleId,
} from '../../../data/muscles';
import { DISPLAY } from '../../../fonts';
import { usePalette } from '../../../theme';

/**
 * A muscle group's exercises. The muscles in it are listed by name: pick one to see the
 * exercises for just that muscle, or "All" for the whole group.
 */
export default function MuscleGroupExercises() {
  const palette = usePalette();
  const params = useLocalSearchParams<{ group: string }>();
  const group = MUSCLE_GROUP_BY_ID[params.group as MuscleGroupId];
  const parts = useMemo(() => (group ? subMusclesOf(group.id) : []), [group]);
  const all = useMemo(() => parts.map((m) => m.id), [parts]);
  const total = useMemo(() => countExercises(all), [all]);
  const [muscle, setMuscle] = useState<SubMuscleId | null>(null);
  const muscles = useMemo(() => (muscle ? [muscle] : all), [muscle, all]);

  if (!group) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>Unknown muscle group.</Text>
      </View>
    );
  }

  const picked = muscle ? SUB_MUSCLE_BY_ID[muscle] : null;

  const header = (
    <View style={styles.header}>
      <GroupCard group={group} count={total} />
      {/* The muscles to pick first, then the group's description, then the picked muscle's. */}
      <Text style={[styles.label, { color: palette.textMuted }]}>Muscles</Text>
      <View style={styles.chips}>
        <Chip label="All" color={palette.exercise} selected={!muscle} onPress={() => setMuscle(null)} />
        {parts.map((part) => (
          <Chip
            key={part.id}
            label={part.label}
            color={palette.exercise}
            selected={part.id === muscle}
            onPress={() => setMuscle(part.id === muscle ? null : part.id)}
          />
        ))}
      </View>
      <Text style={[styles.summary, { color: palette.textMuted }]}>{GROUP_ABOUT[group.id]}</Text>
      {picked && (
        <>
          <Text style={[styles.muscleName, { color: palette.text }]}>{picked.label}</Text>
          <Text style={[styles.about, { color: palette.text }]}>{MUSCLE_ABOUT[picked.id]}</Text>
        </>
      )}
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ title: '' }} />
      <ExerciseResults muscles={muscles} header={header} />
    </>
  );
}

const styles = StyleSheet.create({
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { gap: 12, marginBottom: 8 },
  label: { fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1.6, marginTop: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  summary: { fontSize: 15, lineHeight: 22 },
  muscleName: { fontFamily: DISPLAY, fontSize: 24, marginTop: 4 },
  about: { fontSize: 15, lineHeight: 22, marginTop: -6 },
});
