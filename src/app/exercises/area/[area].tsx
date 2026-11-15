import { Stack, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AreaCard } from '../../../components/exercises/AreaCard';
import { ExerciseResults } from '../../../components/exercises/ExerciseResults';
import { GROUP_IMAGES, REGION_IMAGES } from '../../../components/exercises/groupImages.generated';
import { Chip } from '../../../components/ui/Chip';
import { Text } from '../../../components/ui/Text';
import { countExercises } from '../../../data/exercises';
import { GROUP_ABOUT, MUSCLE_ABOUT, REGION_ABOUT } from '../../../data/muscleInfo';
import {
  MUSCLE_GROUP_BY_ID,
  SUB_MUSCLE_BY_ID,
  subMusclesOf,
  type MuscleGroupId,
  type SubMuscleId,
} from '../../../data/muscles';
import { REGION_BY_ID, type RegionId } from '../../../data/regions';
import { CAPTION, DISPLAY } from '../../../fonts';
import { count, getLanguage, t, tn } from '../../../i18n';
import { usePalette } from '../../../theme';

/**
 * A training area's exercises, best for the whole area first. Pick one of its muscle groups to
 * narrow them down, then one of that group's muscles. Areas with a single group (chest,
 * shoulders, abs, neck) go straight to its muscles.
 */
export default function TrainingArea() {
  const palette = usePalette();
  const params = useLocalSearchParams<{ area: string }>();
  const region = REGION_BY_ID[params.area as RegionId];
  const groups: readonly MuscleGroupId[] = useMemo(() => region?.groups ?? [], [region]);
  const single = groups.length === 1;
  const [pickedGroup, setPickedGroup] = useState<MuscleGroupId | null>(null);
  const [muscle, setMuscle] = useState<SubMuscleId | null>(null);

  // The group whose muscles are listed: the only one, or the one picked.
  const group = single ? groups[0] : pickedGroup;
  const parts = useMemo(() => (group ? subMusclesOf(group) : []), [group]);
  const areaMuscles = useMemo(() => groups.flatMap((g) => subMusclesOf(g).map((m) => m.id)), [groups]);
  const total = useMemo(() => countExercises(areaMuscles), [areaMuscles]);
  const muscles = useMemo(
    () => (muscle ? [muscle] : group ? parts.map((m) => m.id) : areaMuscles),
    [muscle, group, parts, areaMuscles],
  );

  if (!region) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>{t('Unknown training area.')}</Text>
      </View>
    );
  }

  const pickGroup = (id: MuscleGroupId | null) => {
    setPickedGroup(id);
    setMuscle(null);
  };
  const picked = muscle ? SUB_MUSCLE_BY_ID[muscle] : null;
  const about = !single && pickedGroup ? GROUP_ABOUT[pickedGroup] : (REGION_ABOUT[region.id] ?? GROUP_ABOUT[groups[0]]);
  const muscleCount = areaMuscles.length;

  const header = (
    <View style={styles.header}>
      <AreaCard
        title={t(region.label)}
        image={!single && pickedGroup ? GROUP_IMAGES[pickedGroup] : REGION_IMAGES[region.id]}
        stats={[count(total, 'exercise'), single ? count(muscleCount, 'muscle') : count(groups.length, 'muscle group')]}
      />

      {/* The selection first: groups, then the picked group's muscles. */}
      {!single && (
        <>
          <Text style={[styles.label, { color: palette.textMuted }]}>{t('Muscle groups')}</Text>
          <View style={styles.chips}>
            <Chip label={t('All')} color={palette.exercise} selected={!pickedGroup} onPress={() => pickGroup(null)} />
            {groups.map((id) => (
              <Chip
                key={id}
                label={tn(MUSCLE_GROUP_BY_ID[id].label)}
                color={palette.exercise}
                selected={id === pickedGroup}
                onPress={() => pickGroup(id === pickedGroup ? null : id)}
              />
            ))}
          </View>
        </>
      )}
      {group && (
        <>
          <Text style={[styles.label, { color: palette.textMuted }]}>
            {single ? t('Muscles') : t('Muscles of the {group}', {
                  // A name inside an English sentence is lower case; other languages keep it as it is.
                  group: getLanguage() === 'en' ? MUSCLE_GROUP_BY_ID[group].label.toLowerCase() : tn(MUSCLE_GROUP_BY_ID[group].label),
                })}
          </Text>
          <View style={styles.chips}>
            <Chip label={t('All')} color={palette.exercise} selected={!muscle} onPress={() => setMuscle(null)} />
            {parts.map((part) => (
              <Chip
                key={part.id}
                label={tn(part.label)}
                color={palette.exercise}
                selected={part.id === muscle}
                onPress={() => setMuscle(part.id === muscle ? null : part.id)}
              />
            ))}
          </View>
        </>
      )}

      {/* Then the general description, then the picked muscle's. */}
      <Text style={[styles.summary, { color: palette.textMuted }]}>{t(about)}</Text>
      {picked && (
        <>
          <Text style={[styles.muscleName, { color: palette.text }]}>{tn(picked.label)}</Text>
          <Text style={[styles.about, { color: palette.text }]}>{t(MUSCLE_ABOUT[picked.id])}</Text>
        </>
      )}
    </View>
  );

  return (
    <>
      <Stack.Screen options={{ title: '' }} />
      {/* The area's card, muscles and filters fill the first screen of a phone, and its rows start
          under it: one is drawn with the page, the rest right after, a few at a time. */}
      <ExerciseResults muscles={muscles} header={header} firstRows={1} />
    </>
  );
}

const styles = StyleSheet.create({
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  header: { gap: 12, marginBottom: 8 },
  label: { ...CAPTION, marginTop: 8 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  summary: { fontSize: 15, lineHeight: 22, marginTop: 4 },
  muscleName: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30, marginTop: 4 },
  about: { fontSize: 15, lineHeight: 22, marginTop: -6 },
});
