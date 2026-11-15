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

/**
 * Every kind of equipment, listed the same everywhere: the planner's kit question, the exercise
 * search's filter and each exercise's page. 'other' is a pull-up bar, a bench and the like.
 */
export const KIT_OPTIONS = [
  { value: 'barbell', label: 'Barbell & plates', icon: 'barbell-outline' },
  { value: 'dumbbell', label: 'Dumbbells', icon: 'barbell-outline' },
  { value: 'kettlebells', label: 'Kettlebells', icon: 'fitness-outline' },
  { value: 'cable', label: 'Cable machine', icon: 'git-pull-request-outline' },
  { value: 'machine', label: 'Weight machines', icon: 'cog-outline' },
  { value: 'bands', label: 'Resistance bands', icon: 'git-commit-outline' },
  { value: 'other', label: 'Pull-up bar, bench & other', icon: 'remove-outline' },
  { value: 'medicine ball', label: 'Medicine ball', icon: 'basketball-outline' },
  { value: 'foam roll', label: 'Foam roller', icon: 'ellipse-outline' },
] as const satisfies readonly { value: Exclude<Equipment, 'none'>; label: string; icon: string }[];

/** The search's equipment filter: body weight only, then the same kit as the planner's. */
export const EQUIPMENT_FILTERS: readonly { value: Equipment; label: string; icon: string }[] = [
  { value: 'none', label: 'No equipment', icon: 'body-outline' },
  ...KIT_OPTIONS,
];

export type EquipmentFilter = Equipment;

const STRENGTH = new Set<ExerciseCategory>(['strength', 'powerlifting', 'olympic weightlifting']);

/**
 * The type chips. Calisthenics and flexibility are training styles that overlap the others:
 * calisthenics is bodyweight strength, and flexibility is every stretch plus mobility drills
 * and active flexibility work.
 */
export const TYPE_FILTERS = [
  { value: 'strength', label: 'Strength', matches: (e: Exercise) => STRENGTH.has(e.category) },
  { value: 'calisthenics', label: 'Calisthenics', matches: (e: Exercise) => e.tags?.includes('calisthenics') ?? false },
  { value: 'stretching', label: 'Stretching', matches: (e: Exercise) => e.category === 'stretching' },
  { value: 'flexibility', label: 'Flexibility', matches: (e: Exercise) => e.tags?.includes('flexibility') ?? false },
  { value: 'cardio', label: 'Cardio', matches: (e: Exercise) => e.category === 'cardio' },
] as const satisfies readonly { value: string; label: string; matches: (exercise: Exercise) => boolean }[];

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
 * Each exercise's place in A–Z order, the last tie-breaker, worked out once with a plain
 * comparison. Sorting with localeCompare on every pick made picking a muscle take about a
 * second on Android, where each call goes through Java.
 */
const NAME_ORDER = new Map(
  EXERCISES.map((exercise) => [exercise.name.toLowerCase(), exercise] as const)
    .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
    .map(([, exercise], order) => [exercise, order]),
);

type ScoredMatch = ExerciseMatch & { rank: number[] };

/** The exercises for the picked muscles that pass the filters, unsorted. */
function matchExercises({ muscles, equipment, types, levels }: ExerciseQuery): ScoredMatch[] {
  const picked = new Set(muscles);
  const groups = new Set(muscles.map((id) => MUSCLE_GROUP_BY_ID[SUB_MUSCLE_BY_ID[id].group].muscle));
  const allowedEquipment = new Set<Equipment>(
    equipment,
  );
  const typeFilters = TYPE_FILTERS.filter((f) => types.includes(f.value));
  const top = topPicks(muscles);

  const scored: ScoredMatch[] = [];
  for (const exercise of EXERCISES) {
    const focus = exercise.focus.filter((id) => picked.has(id));
    const groupHits = exercise.primary.filter((m) => groups.has(m)).length;
    const topRank = top.get(exercise.id);
    if (topRank === undefined && focus.length === 0 && groupHits === 0) continue;
    if (allowedEquipment.size && !allowedEquipment.has(exercise.equipment)) continue;
    if (typeFilters.length && !typeFilters.some((f) => f.matches(exercise))) continue;
    if (levels.length && !levels.includes(exercise.level)) continue;
    const rank =
      topRank !== undefined
        ? [0, topRank]
        : [tier(exercise, focus.length > 0), -(focus.length + groupHits), oddness(exercise), LEVEL_ORDER[exercise.level]];
    scored.push({ exercise, focus, topPick: topRank !== undefined, rank });
  }
  return scored;
}

/**
 * Exercises for the picked muscles, best first: hand-picked top exercises, then strength
 * exercises that especially target a picked muscle (e.g. incline presses for the upper
 * chest), then the rest of the group's strength exercises, then Olympic lifts, cardio and
 * stretches. Empty filter lists mean "any".
 */
export function findExercises(query: ExerciseQuery): ExerciseMatch[] {
  const key = queryKey(query);
  let found = FOUND.get(key);
  if (!found) {
    found = matchExercises(query)
      .sort((a, b) => {
        for (let i = 0; i < Math.max(a.rank.length, b.rank.length); i++) {
          const diff = (a.rank[i] ?? 0) - (b.rank[i] ?? 0);
          if (diff !== 0) return diff;
        }
        return (NAME_ORDER.get(a.exercise) ?? 0) - (NAME_ORDER.get(b.exercise) ?? 0);
      })
      .map(({ exercise, focus, topPick }) => ({ exercise, focus, topPick }));
    FOUND.set(key, found);
    if (FOUND.size > KEEP_FOUND) FOUND.delete(FOUND.keys().next().value as string);
  }
  return found;
}

/**
 * The last searches, by what they asked, each list kept as it was made (nothing changes one): an
 * area's page asks the same each time it opens, and its count asks it too, which went through all
 * 1,251 exercises twice on every open. Exercises never change while the app runs.
 */
const FOUND = new Map<string, ExerciseMatch[]>();
const KEEP_FOUND = 32;
const queryKey = ({ muscles, equipment, types, levels }: ExerciseQuery) => `${muscles.join()}|${equipment.join()}|${types.join()}|${levels.join()}`;

/** How many exercises the picked muscles have, before filtering. */
export function countExercises(muscles: SubMuscleId[]): number {
  return findExercises({ muscles, equipment: [], types: [], levels: [] }).length;
}

/** An exercise's equipment, named as the kit lists it. */
export const EQUIPMENT_NAMES = Object.fromEntries([...EQUIPMENT_FILTERS].map((o) => [o.value, o.label])) as Record<Equipment, string>;

/** Moves done hanging from a bar: pull-ups, chin-ups, hangs, levers, hanging raises, muscle-ups. */
const ON_A_BAR = /pull-?ups?|chin-?ups?|\bchins\b|hanging|\bhang\b|toes-to-bar|muscle.?up|lever|rope climb|skin the cat/i;

/**
 * What an exercise needs, as exactly as it's known: a bar move says "Pull-up bar" and a dip "Dip
 * bars" rather than the kit list's "Pull-up bar, bench & other".
 */
export function equipmentLabel(exercise: Pick<Exercise, 'equipment' | 'name'>): string {
  if (exercise.equipment === 'other') {
    if (/\bring\b|\brings\b/i.test(exercise.name)) return EXACT_KIT.rings.label;
    if (ON_A_BAR.test(exercise.name)) return EXACT_KIT.bar.label;
    if (/\bdips?\b/i.test(exercise.name) && !/bench/i.test(exercise.name)) return EXACT_KIT.dips.label;
  }
  return EQUIPMENT_NAMES[exercise.equipment];
}

/** The exact names equipmentLabel gives for 'other' kit. */
const EXACT_KIT = {
  rings: { label: 'Gymnastic rings' },
  bar: { label: 'Pull-up bar' },
  dips: { label: 'Dip bars' },
};

export const TYPE_NAMES: Record<ExerciseCategory, string> = {
  strength: 'Strength',
  stretching: 'Stretching',
  cardio: 'Cardio',
  powerlifting: 'Powerlifting',
  'olympic weightlifting': 'Olympic lifting',
};
