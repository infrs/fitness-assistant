import { router } from 'expo-router';
import { useMemo } from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { GroupCard } from '../../components/exercises/GroupCard';
import { Text } from '../../components/ui/Text';
import { countExercises } from '../../data/exercises';
import { MUSCLE_GROUP_INFO, subMusclesOf } from '../../data/muscles';
import { usePalette } from '../../theme';

/** Every muscle group as a card; each opens the group's muscles and exercises. */
export default function ExerciseGroups() {
  const palette = usePalette();
  const counts = useMemo(
    () => Object.fromEntries(MUSCLE_GROUP_INFO.map((g) => [g.id, countExercises(subMusclesOf(g.id).map((m) => m.id))])),
    [],
  );

  return (
    <FlatList
      data={MUSCLE_GROUP_INFO}
      keyExtractor={(g) => g.id}
      contentContainerStyle={styles.content}
      ListHeaderComponent={
        <Text style={[styles.intro, { color: palette.textMuted }]}>
          Pick a muscle group, then the exact muscle you want to train.
        </Text>
      }
      renderItem={({ item }) => (
        <GroupCard
          group={item}
          count={counts[item.id]}
          onPress={() => router.push({ pathname: '/exercises/group/[group]', params: { group: item.id } })}
        />
      )}
      ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40 },
  intro: { fontSize: 15, lineHeight: 21, marginBottom: 16 },
});
