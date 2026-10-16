import { muscleGroupWordsOf, searchWordsOf } from '../i18n';
import { EXERCISES, type Exercise } from './exercises';
import { MUSCLE_GROUP_BY_ID, MUSCLE_GROUP_BY_MUSCLE, MUSCLE_GROUP_INFO, SUB_MUSCLES, subMusclesOf, type SubMuscleId } from './muscles';
import { compareNames, nameRank, normalize, perLanguage, wordsOf } from './textSearch';

const exerciseIndex = perLanguage(() =>
  EXERCISES.map((exercise) => ({
    exercise,
    name: normalize(exercise.name),
    localName: normalize(searchWordsOf(exercise.name)),
    // The main muscles, by the data's name, the app's and in the app's language ("quadriceps", "quads", "فخذ").
    muscles: normalize(
      exercise.primary
        .map((m) => {
          const group = MUSCLE_GROUP_BY_MUSCLE[m];
          return `${m} ${group.label} ${muscleGroupWordsOf(group.id)}`;
        })
        .join(' '),
    ),
  })),
);

/**
 * Exercises with every typed word in their name (English or the app's language) or main muscles
 * ("biceps" also finds the curls that don't say it). Names starting with the search come first,
 * then names containing it, then the rest.
 */
export function searchExercises(query: string): Exercise[] {
  const words = wordsOf(query);
  if (!words.length) return [];
  return exerciseIndex()
    .filter(({ name, localName, muscles }) =>
      words.every((w) => name.includes(w) || localName.includes(w) || muscles.includes(w)),
    )
    .map((entry) => ({ ...entry, rank: Math.min(nameRank(entry.name, words), nameRank(entry.localName, words)) }))
    .sort((a, b) => a.rank - b.rank || compareNames(a.name, b.name))
    .map(({ exercise }) => exercise);
}

export interface MuscleMatch {
  key: string;
  label: string;
  /** The group a muscle is in; null for a muscle group itself. */
  group: string | null;
  /** The muscles whose exercises it opens. */
  muscles: SubMuscleId[];
}

const muscleIndex = perLanguage((): { text: string; match: MuscleMatch }[] => [
  ...MUSCLE_GROUP_INFO.map((group) => ({
    text: normalize(`${group.label} ${group.muscle} ${searchWordsOf(group.label)} ${muscleGroupWordsOf(group.id)}`),
    match: {
      key: group.id,
      label: group.label,
      group: null,
      muscles: subMusclesOf(group.id).map((m) => m.id),
    },
  })),
  ...SUB_MUSCLES.map((muscle) => ({
    text: normalize(`${muscle.label} ${searchWordsOf(muscle.label)}`),
    match: {
      key: muscle.id,
      label: muscle.label,
      group: MUSCLE_GROUP_BY_ID[muscle.group].label,
      muscles: [muscle.id],
    },
  })),
]);

/** Muscle groups and muscles whose name has every typed word, groups first. */
export function searchMuscles(query: string): MuscleMatch[] {
  const words = wordsOf(query);
  if (!words.length) return [];
  return muscleIndex().filter(({ text }) => words.every((w) => text.includes(w))).map(({ match }) => match);
}
