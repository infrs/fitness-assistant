import raw from './exercises.json';
import { TOP_PICKS_BY_GROUP, TOP_PICKS_BY_MUSCLE } from './exerciseRanking';
import { MUSCLE_GROUP_BY_ID, SUB_MUSCLE_BY_ID, subMusclesOf, type MuscleGroupId, type SubMuscleId } from './muscles';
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
  { value: 'barbell', label: 'Barbell', matches: ['barbell'] },
  { value: 'kettlebells', label: 'Kettlebells', matches: ['kettlebells'] },
  { value: 'bands', label: 'Bands', matches: ['bands'] },
  { value: 'gym', label: 'Gym machines', matches: ['cable', 'machine'] },
  { value: 'other', label: 'Other', matches: ['medicine ball', 'foam roll', 'other'] },
] as const satisfies readonly { value: string; label: string; matches: readonly Equipment[] }[];

export type EquipmentFilter = (typeof EQUIPMENT_FILTERS)[number]['value'];

export const TYPE_FILTERS = [
  { value: 'strength', label: 'Strength', matches: ['strength', 'powerlifting', 'olympic weightlifting'] },
  { value: 'stretching', label: 'Stretching', matches: ['stretching'] },
  { value: 'cardio', label: 'Cardio', matches: ['cardio'] },
] as const satisfies readonly { value: string; label: string; matches: readonly ExerciseCategory[] }[];

export type TypeFilter = (typeof TYPE_FILTERS)[number]['value'];

export const LEVEL_LABELS: Record<Level, string> = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  expert: 'Advanced',
};

const LEVEL_ORDER: Record<Level, number> = { beginner: 0, intermediate: 1, expert: 2 };

export interface ExerciseQuery {
  /** Detailed muscles the user picked. */
  muscles: SubMuscleId[];
  equipment: EquipmentFilter[];
  types: TypeFilter[];
  levels: Level[];
}

export interface ExerciseMatch {
  exercise: Exercise;
  /** Picked muscles this exercise especially targets. */
  focus: SubMuscleId[];
  /** One of the hand-picked best exercises for the picked muscles. */
  topPick: boolean;
}

/**
 * Hand-picked best exercises for the picked muscles, best first: a whole group's list when
 * every muscle in it is picked, otherwise each picked muscle's own list (or its group's).
 * The lists are taken in turn, so each picked muscle's best move comes near the top, and an
 * exercise on several lists moves up.
 */
function topPicks(muscles: SubMuscleId[]): Map<string, number> {
  const picked = new Set(muscles);
  const groups = [...new Set(muscles.map((id) => SUB_MUSCLE_BY_ID[id].group))] as MuscleGroupId[];
  const lists: (readonly string[])[] = [];
  for (const group of groups) {
    const subs = subMusclesOf(group);
    const chosen = subs.filter((s) => picked.has(s.id));
    if (chosen.length === subs.length) lists.push(TOP_PICKS_BY_GROUP[group]);
    else for (const sub of chosen) lists.push(TOP_PICKS_BY_MUSCLE[sub.id] ?? TOP_PICKS_BY_GROUP[group]);
  }
  const best = new Map<string, { position: number; lists: number }>();
  lists.forEach((list, listIndex) =>
    list.forEach((id, i) => {
      // Round-robin position: the i-th pick of every list comes before any (i+1)-th pick.
      const position = i * lists.length + listIndex;
      const seen = best.get(id);
      best.set(id, { position: Math.min(seen?.position ?? Infinity, position), lists: (seen?.lists ?? 0) + 1 });
    }),
  );
  // Being on another list moves an exercise up one full round.
  const key = (pick: { position: number; lists: number }) => pick.position - (pick.lists - 1) * lists.length;
  const ranked = [...best].sort(([, a], [, b]) => key(a) - key(b));
  return new Map(ranked.map(([id], rank) => [id, rank]));
}

/** Lower is better: proper strength work first, stretches last. */
function tier(exercise: Exercise, focused: boolean): number {
  switch (exercise.category) {
    case 'strength':
    case 'powerlifting':
      return focused ? 1 : 2;
    case 'olympic weightlifting':
      return 3;
    case 'cardio':
      return 4;
    case 'stretching':
      return 5;
  }
}

/** Small tie-breaker against odd variants: wger entries, throws, "other" gear, band and chain set-ups. */
function oddness(exercise: Exercise): number {
  return (
    (exercise.source === 'wger' ? 2 : 0) +
    (exercise.equipment === 'other' || exercise.equipment === 'medicine ball' ? 1 : 0) +
    (/with (bands|chains)|reverse band|from (pins|blocks)/i.test(exercise.name) ? 1 : 0)
  );
}

/**
 * Exercises for the picked muscles, best first: hand-picked top exercises, then strength
 * exercises that especially target a picked muscle (e.g. incline presses for the upper
 * chest), then the rest of the group's strength exercises, then Olympic lifts, cardio and
 * stretches. Empty filter lists mean "any".
 */
export function findExercises({ muscles, equipment, types, levels }: ExerciseQuery): ExerciseMatch[] {
  const picked = new Set(muscles);
  const groups = new Set(muscles.map((id) => MUSCLE_GROUP_BY_ID[SUB_MUSCLE_BY_ID[id].group].muscle));
  const allowedEquipment = new Set<Equipment>(
    EQUIPMENT_FILTERS.filter((f) => equipment.includes(f.value)).flatMap((f) => f.matches),
  );
  const allowedTypes = new Set<ExerciseCategory>(
    TYPE_FILTERS.filter((f) => types.includes(f.value)).flatMap((f) => f.matches),
  );
  const top = topPicks(muscles);

  const scored: (ExerciseMatch & { rank: number[] })[] = [];
  for (const exercise of EXERCISES) {
    const focus = exercise.focus.filter((id) => picked.has(id));
    const groupHits = exercise.primary.filter((m) => groups.has(m)).length;
    const topRank = top.get(exercise.id);
    if (topRank === undefined && focus.length === 0 && groupHits === 0) continue;
    if (allowedEquipment.size && !allowedEquipment.has(exercise.equipment)) continue;
    if (allowedTypes.size && !allowedTypes.has(exercise.category)) continue;
    if (levels.length && !levels.includes(exercise.level)) continue;
    const rank =
      topRank !== undefined
        ? [0, topRank]
        : [tier(exercise, focus.length > 0), -(focus.length + groupHits), oddness(exercise), LEVEL_ORDER[exercise.level]];
    scored.push({ exercise, focus, topPick: topRank !== undefined, rank });
  }
  return scored
    .sort((a, b) => {
      for (let i = 0; i < Math.max(a.rank.length, b.rank.length); i++) {
        const diff = (a.rank[i] ?? 0) - (b.rank[i] ?? 0);
        if (diff !== 0) return diff;
      }
      return a.exercise.name.localeCompare(b.exercise.name);
    })
    .map(({ exercise, focus, topPick }) => ({ exercise, focus, topPick }));
}

/** How many exercises the picked muscles have, before filtering. */
export function countExercises(muscles: SubMuscleId[]): number {
  return findExercises({ muscles, equipment: [], types: [], levels: [] }).length;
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
  'foam roll': 'Foam roller',
  other: 'Other equipment',
};

export const TYPE_NAMES: Record<ExerciseCategory, string> = {
  strength: 'Strength',
  stretching: 'Stretching',
  cardio: 'Cardio',
  powerlifting: 'Powerlifting',
  'olympic weightlifting': 'Olympic lifting',
};
