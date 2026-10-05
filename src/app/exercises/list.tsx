import { Stack, useLocalSearchParams } from 'expo-router';
import { useMemo } from 'react';
import { ExerciseResults } from '../../components/exercises/ExerciseResults';
import { describeMuscles, parseMuscles } from '../../data/muscleSelection';

/** Exercises for the muscles picked on the 3D body. */
export default function ExerciseList() {
  const params = useLocalSearchParams<{ muscles?: string }>();
  const muscles = useMemo(() => parseMuscles(params.muscles), [params.muscles]);

  return (
    <>
      <Stack.Screen options={{ title: describeMuscles(muscles) || 'Exercises' }} />
      <ExerciseResults muscles={muscles} />
    </>
  );
}
