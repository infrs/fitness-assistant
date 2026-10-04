import type { MuscleGroupId } from '../components/anatomy/parts';
import { MUSCLE_GROUP_BY_ID } from './bodyMap';
import raw from './exercises.json';
import type { Equipment, ExerciseCategory, ExerciseRow, ExercisesFile, Level } from './types';

const data = raw as unknown as ExercisesFile;

export type Exercise = ExerciseRow;

export const EXERCISE_SOURCE = data.source;

export const EXERCISES: readonly Exercise[] = data.exercises;

const EXERCISE_BY_ID = new Map(EXERCISES.map((e) => [e.id, e]));

export function getExercise(id: string): Exercise | undefined {
  return EXERCISE_BY_ID.get(id);
}

/** Equipment as people think about it, grouping the dataset's finer categories. */
export const EQUIPMENT_FILTERS = [
  { value: 'none', label: 'No equipment', matches: ['none'] },
  { value: 'dumbbell', label: 'Dumbbells', matches: ['dumbbell'] },
  { value: 'barbell', label: 'Barbell', matches: ['barbell', 'e-z curl bar'] },
  { value: 'kettlebells', label: 'Kettlebells', matches: ['kettlebells'] },
  { value: 'bands', label: 'Bands', matches: ['bands'] },
  { value: 'gym', label: 'Gym machines', matches: ['cable', 'machine'] },
  { value: 'other', label: 'Other', matches: ['medicine ball', 'exercise ball', 'foam roll', 'other'] },
] as const satisfies readonly { value: string; label: string; matches: readonly Equipment[] }[];

export type EquipmentFilter = (typeof EQUIPMENT_FILTERS)[number]['value'];

export const TYPE_FILTERS = [
  { value: 'strength', label: 'Strength', matches: ['strength', 'powerlifting', 'olympic weightlifting'] },
  { value: 'stretching', label: 'Stretching', matches: ['stretching'] },
  { value: 'cardio', label: 'Cardio', matches: ['cardio', 'plyometrics'] },
] as const satisfies readonly { value: string; label: string; matches: readonly ExerciseCategory[] }[];

export type TypeFilter = (typeof TYPE_FILTERS)[number]['value'];

export const LEVEL_LABELS: Record<Level, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  expert: 'Advanced',
};

const LEVEL_ORDER: Record<Level, number> = { beginner: 0, intermediate: 1, expert: 2 };

export interface ExerciseQuery {
  groups: MuscleGroupId[];
  equipment: EquipmentFilter[];
  types: TypeFilter[];
  levels: Level[];
}

/**
 * Exercises whose main muscles include any of the chosen groups. Ones that hit more of the
 * chosen groups come first, then easier ones. Empty filter lists mean "any".
 */
export function findExercises({ groups, equipment, types, levels }: ExerciseQuery): Exercise[] {
  const wanted = new Set(groups.map((g) => MUSCLE_GROUP_BY_ID[g].muscle));
  const allowedEquipment = new Set<Equipment>(
    EQUIPMENT_FILTERS.filter((f) => equipment.includes(f.value)).flatMap((f) => f.matches),
  );
  const allowedTypes = new Set<ExerciseCategory>(
    TYPE_FILTERS.filter((f) => types.includes(f.value)).flatMap((f) => f.matches),
  );

  const scored: { exercise: Exercise; hits: number }[] = [];
  for (const exercise of EXERCISES) {
    const hits = exercise.primary.filter((m) => wanted.has(m)).length;
    if (hits === 0) continue;
    if (allowedEquipment.size && !allowedEquipment.has(exercise.equipment)) continue;
    if (allowedTypes.size && !allowedTypes.has(exercise.category)) continue;
    if (levels.length && !levels.includes(exercise.level)) continue;
    scored.push({ exercise, hits });
  }
  return scored
    .sort(
      (a, b) =>
        b.hits - a.hits ||
        LEVEL_ORDER[a.exercise.level] - LEVEL_ORDER[b.exercise.level] ||
        a.exercise.name.localeCompare(b.exercise.name),
    )
    .map((s) => s.exercise);
}

/** How many exercises target each group, for showing counts before filtering. */
export function countExercises(groups: MuscleGroupId[]): number {
  return findExercises({ groups, equipment: [], types: [], levels: [] }).length;
}

export const EQUIPMENT_NAMES: Record<Equipment, string> = {
  none: 'No equipment',
  dumbbell: 'Dumbbells',
  barbell: 'Barbell',
  kettlebells: 'Kettlebells',
  cable: 'Cable machine',
  machine: 'Machine',
  bands: 'Resistance bands',
  'medicine ball': 'Medicine ball',
  'exercise ball': 'Exercise ball',
  'foam roll': 'Foam roller',
  'e-z curl bar': 'EZ curl bar',
  other: 'Other equipment',
};

export const TYPE_NAMES: Record<ExerciseCategory, string> = {
  strength: 'Strength',
  stretching: 'Stretching',
  cardio: 'Cardio',
  plyometrics: 'Plyometrics',
  powerlifting: 'Powerlifting',
  'olympic weightlifting': 'Olympic lifting',
};
