import { router } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { AreaCard } from '../../components/exercises/AreaCard';
import { REGION_IMAGES } from '../../components/exercises/groupImages.generated';
import { Text } from '../../components/ui/Text';
import { countExercises } from '../../data/exercises';
import { subMusclesOf } from '../../data/muscles';
import { REGIONS } from '../../data/regions';
import { usePalette } from '../../theme';

/** The training areas as cards; each opens its best exercises, then its groups and muscles. */
export default function TrainingAreas() {
  const palette = usePalette();
  const counts = useMemo(
    () =>
      Object.fromEntries(
        REGIONS.map((r) => [r.id, countExercises(r.groups.flatMap((g) => subMusclesOf(g).map((m) => m.id)))]),
      ),
    [],
  );

  return (
    <FlatList
      data={REGIONS}
      keyExtractor={(r) => r.id}
      contentContainerStyle={styles.content}
      ListHeaderComponent={
        <Text style={[styles.intro, { color: palette.textMuted }]}>
          Pick an area to see its best exercises, then narrow it down to a muscle group or a single muscle.
        </Text>
      }
      renderItem={({ item }) => {
        const muscles = item.groups.reduce((n, g) => n + subMusclesOf(g).length, 0);
        return (
          <AreaCard
            title={item.label}
            image={REGION_IMAGES[item.id]}
            stats={[
              `${counts[item.id]} exercises`,
              item.groups.length > 1 ? `${item.groups.length} muscle groups` : `${muscles} muscles`,
            ]}
            onPress={() => router.push({ pathname: '/exercises/area/[area]', params: { area: item.id } })}
          />
        );
      }}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
  intro: { fontSize: 15, lineHeight: 21, marginBottom: 16 },
});
