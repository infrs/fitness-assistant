// The training and food journal, a day at a time. Until logging is built, the journal holds sample
// days: five weeks of a four-day plan with real exercises and real foods, so its screens can be
// laid out and read. Screens that show it say it's a sample.

import type { CardioActivity } from './cardio';
import type { Exercise } from './exercises';
import { MEALS, type LoggedFood, type Meal } from './foodBenefits';
import { getFood } from './foods';
import { makePlan, type PlanSettings } from './planner';

export interface LoggedSet {
  /** Kilograms, or null for a body-weight exercise. */
  kg: number | null;
  reps: number;
}

export interface LoggedExercise {
  exercise: Exercise;
  /** Each set's `reps` is seconds held instead. */
  seconds?: boolean;
  sets: LoggedSet[];
}

export interface Workout {
  name: string;
  /** The plan's session it was logged from, when it was picked rather than the day's own. */
  session?: string;
  trains: string;
  minutes: number;
  exercises: LoggedExercise[];
}

/** A cardio session: what it was, how hard (an index into its levels) and for how long. */
export interface CardioDone {
  activity: CardioActivity;
  level: number;
  /** May have a part of a minute: seconds are kept as sixtieths. */
  minutes: number;
  /** The exact speed in km/h, for walking, running and cycling logged by pace. */
  kmh?: number;
}

export interface DayLog {
  /** "2026-11-03", the phone's own date. */
  date: string;
  workout?: Workout;
  /** Cardio done that day, in the order logged. */
  cardio?: CardioDone[];
  foods: LoggedFood[];
  /** Kilograms, when weighed that morning. */
  bodyWeight?: number;
  /** Millilitres of water drunk. */
  water?: number;
  /** The person's own words about the day. */
  note?: string;
}

/** The phone's date, as the journal keys it. */
export function dayKey(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Monday 0 to Sunday 6. */
export const weekdayOf = (date: Date) => (date.getDay() + 6) % 7;

const SAMPLE_PLAN: PlanSettings = {
  style: 'weights',
  goal: 'muscle',
  level: 'intermediate',
  days: 4,
  minutes: 60,
  equipment: 'gym',
  focus: [],
  avoid: [],
  made: true,
  sessions: [],
};

/** Each exercise's first working weight in the sample, in kg; body-weight moves have none. */
const START_KG: Record<string, number> = {
  'Dumbbell_Bench_Press': 24,
  'One-Arm_Dumbbell_Row': 26,
  'Dumbbell_Shoulder_Press': 18,
  'Chin-Up': 0,
  'Dumbbell_Bicep_Curl': 12,
  'Lying_Triceps_Press': 25,
  'Barbell_Deadlift': 110,
  'Front_Squat_Clean_Grip': 60,
  'Barbell_Hip_Thrust': 90,
  'Dumbbell_Lunges': 16,
  'Seated_Leg_Curl': 40,
  'Seated_Calf_Raise': 50,
};

/** Days of the sample's meals; each day takes the next, so no two days in a row are the same. */
const MENUS: [number, number][][][] = [
  [[[173905, 1], [173944, 1], [171267, 1]], [[171477, 2], [168483, 1], [169967, 1]], [[175168, 1], [173757, 1], [171705, 1]], [[170567, 1]]],
  [[[173424, 2], [169097, 1]], [[172421, 2], [168463, 1], [173424, 1]], [[168665, 1], [169737, 1], [170379, 1]], [[171688, 1], [172470, 1]]],
  [[[173904, 1], [171711, 1], [170567, 1]], [[171998, 1], [170093, 1], [168462, 1]], [[172388, 1], [168914, 1], [168463, 1]], [[173944, 1]]],
  [[[173905, 1], [171711, 1]], [[171477, 2], [170438, 2], [170379, 1]], [[175168, 1], [169737, 1], [169967, 1]], [[167536, 1], [169097, 1]]],
];

/** A steady, made-up number for a day, so the sample is the same every time it's drawn. */
function noise(seed: number): number {
  const x = Math.sin(seed * 12.9898) * 43758.5453;
  return x - Math.floor(x);
}

let cache: { key: string; days: Map<string, DayLog> } | null = null;

/** The sample journal: the five weeks up to `today`, with today's breakfast and lunch logged so far. */
export function sampleJournal(today: Date): Map<string, DayLog> {
  const todayKey = dayKey(today);
  if (cache?.key === todayKey) return cache.days;
  const plan = makePlan(SAMPLE_PLAN);
  const days = new Map<string, DayLog>();
  const DAYS = 35;
  /** How many times each exercise has been done so far, to move its weight and reps on. */
  const done = new Map<string, number>();
  for (let back = DAYS - 1; back >= 0; back--) {
    const date = new Date(today.getFullYear(), today.getMonth(), today.getDate() - back);
    const key = dayKey(date);
    const seed = Math.floor(date.getTime() / 86_400_000);
    const log: DayLog = { date: key, foods: [] };

    const planned = plan.find((s) => s.weekday === weekdayOf(date));
    // One planned day in nine is missed, as happens.
    if (planned && noise(seed) > 0.11) {
      log.workout = {
        name: planned.name,
        trains: planned.trains,
        minutes: 50 + Math.round(noise(seed + 1) * 20),
        exercises: planned.exercises.map(({ exercise, sets }) => {
          const n = done.get(exercise.id) ?? 0;
          done.set(exercise.id, n + 1);
          const start = START_KG[exercise.id];
          const compound = exercise.mechanic === 'compound';
          // Double progression: more reps at a weight, then more weight and back down in reps.
          // Up 2.5 kg every other time on the big lifts, 1 kg every other time on the small ones.
          const kg = start ? start + Math.floor(n / 2) * (compound ? 2.5 : 1) : null;
          return {
            exercise,
            sets: Array.from({ length: sets }, (_, i) => ({
              kg,
              reps: kg === null ? 8 + Math.floor(n / 2) - i : (n % 2 ? 12 : 10) - i,
            })),
          };
        }),
      };
    }

    // Food logged on most days; today only up to lunch.
    if (back === 0 || noise(seed + 7) > 0.15) {
      const menu = MENUS[(seed % MENUS.length + MENUS.length) % MENUS.length];
      const meals: Meal[] = back === 0 ? ['breakfast', 'lunch'] : MEALS.map((m) => m.value);
      for (const meal of meals) {
        const index = MEALS.findIndex((m) => m.value === meal);
        for (const [id, servings] of menu[index]) {
          const food = getFood(id);
          if (food) log.foods.push({ food, meal, servings });
        }
      }
    }

    if (noise(seed + 3) > 0.55) log.bodyWeight = Math.round((79.6 - (DAYS - back) * 0.035 + noise(seed + 5) * 0.4) * 10) / 10;
    days.set(key, log);
  }
  cache = { key: todayKey, days };
  return days;
}

export interface Progress {
  /** Kilograms more (or less) on the top set than last time. */
  kg?: number;
  /** Reps more (or less) in all, for a body-weight exercise or the same weight. */
  reps?: number;
  /** Done for the first time in the journal. */
  first?: boolean;
}

/** How an exercise on a day compares with the last time it was done before it. */
export function progressOf(journal: Map<string, DayLog>, date: string, done: LoggedExercise): Progress {
  const earlier = [...journal.values()].filter((d) => d.date < date && d.workout).reverse();
  for (const day of earlier) {
    const last = day.workout!.exercises.find((e) => e.exercise.id === done.exercise.id);
    if (last) return progressSince(last.sets, done.sets);
  }
  return { first: true };
}

/** How sets went against the ones done the time before (none: the first time). */
export function progressSince(before: LoggedSet[] | undefined, sets: LoggedSet[]): Progress {
  if (!before) return { first: true };
  const top = (list: LoggedSet[]) => Math.max(...list.map((s) => s.kg ?? 0));
  const reps = (list: LoggedSet[]) => list.reduce((n, s) => n + s.reps, 0);
  const kg = top(sets) - top(before);
  return kg !== 0 ? { kg } : { reps: reps(sets) - reps(before) };
}

/** Kilograms lifted in all on a day: weight times reps, over every set. */
export function volumeOf(workout: Workout): number {
  return workout.exercises.reduce((sum, e) => sum + e.sets.reduce((n, s) => n + (s.kg ?? 0) * s.reps, 0), 0);
}
