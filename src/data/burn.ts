// Calories burned, estimated the way the Compendium of Physical Activities sets out: the activity's
// MET (how many times the resting rate it burns; Ainsworth et al. 2011, Herrmann et al. 2024) times
// the person's resting rate times the time. The Compendium's own resting rate is 1 kcal per kg an
// hour, but most people burn less than that at rest, so once sex, age and height are known the
// person's own resting rate is used (Mifflin–St Jeor), as the 2024 Compendium advises. It's an
// estimate, like a fitness watch's: the real number depends on how hard you actually worked.

import { levelOf } from './cardio';
import type { CardioDone, DayLog, Workout } from './journal';
import type { Sex } from './macros';
import type { ExerciseCategory } from './types';

/** MET by kind of exercise: resistance training, weightlifting, cardio and stretching. */
const MET: Record<ExerciseCategory, number> = {
  strength: 5,
  powerlifting: 6,
  'olympic weightlifting': 6,
  cardio: 7.5,
  stretching: 2.3,
};
/** Body-weight circuits (calisthenics) are worked harder than machine and dumbbell work. */
const CALISTHENICS_MET = 6;
/** Used when no weight has been logged or set in the profile. */
const DEFAULT_KG = 70;

/** What the resting rate is worked out from; NaN or null for what isn't known. */
export interface BurnPerson {
  /** The weight set in the profile, in kg (the journal's latest weight goes first). */
  kg: number;
  sex: Sex | null;
  age: number;
  heightCm: number;
}

/** Kilocalories burned a minute at rest: the person's own resting rate, or 1 kcal per kg an hour. */
export function restingPerMinute(person: BurnPerson, kg: number): number {
  const { sex, age, heightCm } = person;
  if (sex && age >= 10 && age <= 100 && heightCm >= 100 && heightCm <= 250) {
    const rmr = 10 * kg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161);
    if (rmr > 0) return rmr / 1440;
  }
  return kg / 60;
}

/** Kilocalories a cardio session burned, at that resting rate. */
export function cardioKcal(done: CardioDone, perMinute: number): number {
  return levelOf(done.activity, done.level).met * perMinute * done.minutes;
}

/** Kilocalories a workout burned, at that resting rate; 0 when it has no exercises. */
export function workoutKcal(workout: Workout, perMinute: number): number {
  // The workout's MET, the exercises' MET weighted by the sets done of each.
  let sets = 0;
  let metSets = 0;
  for (const done of workout.exercises) {
    const n = Math.max(1, done.sets.length);
    const { category, tags } = done.exercise;
    const met = category === 'strength' && tags?.includes('calisthenics') ? CALISTHENICS_MET : MET[category];
    sets += n;
    metSets += met * n;
  }
  if (!sets) return 0;
  // The session's own minutes, or about two and a half minutes a set (the set and its rest).
  const minutes = workout.minutes > 0 ? workout.minutes : sets * 2.5;
  return (metSets / sets) * perMinute * minutes;
}

/** The body weight on a day: the last logged on or before it, else the profile's, else 70 kg. */
export function weightOn(journal: Map<string, DayLog>, date: string, profileKg: number): number {
  let kg: number | undefined;
  let latest = '';
  for (const day of journal.values()) {
    if (day.bodyWeight !== undefined && day.date <= date && day.date > latest) {
      latest = day.date;
      kg = day.bodyWeight;
    }
  }
  return kg ?? (profileKg > 0 ? profileKg : DEFAULT_KG);
}

/** What a day burned, split into its workout and its cardio, each session apart. */
export interface DayBurn {
  workout: number;
  cardio: number[];
  total: number;
}

/** What a day's training burned, or undefined on a day with none logged. */
export function burnOf(journal: Map<string, DayLog>, date: string, person: BurnPerson): DayBurn | undefined {
  const day = journal.get(date);
  if (!day?.workout && !day?.cardio?.length) return undefined;
  const perMinute = restingPerMinute(person, weightOn(journal, date, person.kg));
  const workout = day.workout ? workoutKcal(day.workout, perMinute) : 0;
  const cardio = (day.cardio ?? []).map((c) => cardioKcal(c, perMinute));
  const total = workout + cardio.reduce((a, b) => a + b, 0);
  return total > 0 ? { workout, cardio, total } : undefined;
}

/** Kilocalories burned on a day by its workout and cardio; undefined on a day with neither. */
export function burnedOn(journal: Map<string, DayLog>, date: string, person: BurnPerson): number | undefined {
  return burnOf(journal, date, person)?.total;
}
