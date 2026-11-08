// Cardio: activities logged by how long and how hard, not in sets. What each burns comes from its
// MET (how many times the resting rate it burns) in the Compendium of Physical Activities (Ainsworth
// et al. 2011, Herrmann et al. 2024), by pace, power or effort; see data/burn.ts for the sum.

import type Ionicons from '@expo/vector-icons/Ionicons';
import type { ComponentProps } from 'react';

export type CardioId =
  | 'walking'
  | 'running'
  | 'cycling'
  | 'stationary_bike'
  | 'swimming'
  | 'rowing'
  | 'elliptical'
  | 'jump_rope'
  | 'stair_climber'
  | 'hiking'
  | 'dance'
  | 'hiit'
  | 'boxing'
  | 'ski_machine'
  | 'basketball'
  | 'football'
  | 'tennis';

export type Effort = 'Easy' | 'Moderate' | 'Hard' | 'Very hard';

/** How hard it was done, and its MET at that. */
export interface CardioLevel {
  effort: Effort;
  met: number;
  /** A pace in km/h: shown in mph for US units. */
  kmh?: number | [from: number, to: number];
  /** Power on a machine's screen, in watts. */
  watts?: number;
  /** Skips a minute, for a jump rope. */
  perMinute?: [from: number, to: number];
}

export interface CardioActivity {
  id: CardioId;
  name: string;
  /** An exercise whose picture it shows, when there is one. */
  picture?: string;
  icon: ComponentProps<typeof Ionicons>['name'];
  levels: CardioLevel[];
  /** The level picked to start with. */
  start: number;
  /** A usual session, in minutes. */
  minutes: number;
}

export const CARDIO: CardioActivity[] = [
  {
    id: 'walking',
    name: 'Walking',
    picture: 'Walking_Treadmill',
    icon: 'walk-outline',
    levels: [
      { effort: 'Easy', met: 2.8, kmh: 3.2 },
      { effort: 'Moderate', met: 3.5, kmh: 4.8 },
      { effort: 'Hard', met: 4.3, kmh: 5.6 },
      { effort: 'Very hard', met: 5.0, kmh: 6.4 },
    ],
    start: 1,
    minutes: 30,
  },
  {
    id: 'running',
    name: 'Running',
    picture: 'Running_Treadmill',
    icon: 'walk-outline',
    levels: [
      { effort: 'Easy', met: 6.0, kmh: 6.4 },
      { effort: 'Easy', met: 8.3, kmh: 8 },
      { effort: 'Moderate', met: 9.8, kmh: 9.7 },
      { effort: 'Moderate', met: 11.0, kmh: 11.3 },
      { effort: 'Hard', met: 11.8, kmh: 12.9 },
      { effort: 'Very hard', met: 12.8, kmh: 14.5 },
      { effort: 'Very hard', met: 14.5, kmh: 16.1 },
    ],
    start: 2,
    minutes: 30,
  },
  {
    id: 'cycling',
    name: 'Cycling',
    picture: 'Bicycling',
    icon: 'bicycle-outline',
    levels: [
      { effort: 'Easy', met: 4.0, kmh: [10, 16] },
      { effort: 'Moderate', met: 6.8, kmh: [16, 19] },
      { effort: 'Hard', met: 8.0, kmh: [19, 22] },
      { effort: 'Very hard', met: 10.0, kmh: [22, 25] },
    ],
    start: 1,
    minutes: 45,
  },
  {
    id: 'stationary_bike',
    name: 'Exercise bike',
    picture: 'Bicycling_Stationary',
    icon: 'bicycle-outline',
    levels: [
      { effort: 'Easy', met: 3.5, watts: 50 },
      { effort: 'Moderate', met: 6.8, watts: 100 },
      { effort: 'Hard', met: 8.8, watts: 150 },
      { effort: 'Very hard', met: 11.0, watts: 200 },
    ],
    start: 1,
    minutes: 30,
  },
  {
    id: 'swimming',
    name: 'Swimming',
    icon: 'water-outline',
    levels: [
      { effort: 'Easy', met: 5.8 },
      { effort: 'Moderate', met: 8.3 },
      { effort: 'Hard', met: 9.8 },
    ],
    start: 0,
    minutes: 30,
  },
  {
    id: 'rowing',
    name: 'Rowing machine',
    picture: 'Rowing_Stationary',
    icon: 'boat-outline',
    levels: [
      { effort: 'Easy', met: 4.8 },
      { effort: 'Moderate', met: 7.0, watts: 100 },
      { effort: 'Hard', met: 8.5, watts: 150 },
      { effort: 'Very hard', met: 12.0, watts: 200 },
    ],
    start: 1,
    minutes: 20,
  },
  {
    id: 'elliptical',
    name: 'Elliptical',
    picture: 'Elliptical_Trainer',
    icon: 'speedometer-outline',
    levels: [
      { effort: 'Moderate', met: 5.0 },
      { effort: 'Hard', met: 6.8 },
    ],
    start: 0,
    minutes: 30,
  },
  {
    id: 'jump_rope',
    name: 'Jump rope',
    picture: 'Rope_Jumping',
    icon: 'infinite-outline',
    levels: [
      { effort: 'Moderate', met: 8.8, perMinute: [60, 100] },
      { effort: 'Hard', met: 11.8, perMinute: [100, 120] },
      { effort: 'Very hard', met: 12.3, perMinute: [120, 160] },
    ],
    start: 0,
    minutes: 10,
  },
  {
    id: 'stair_climber',
    name: 'Stair climber',
    picture: 'Stairmaster',
    icon: 'trending-up-outline',
    levels: [
      { effort: 'Moderate', met: 6.8 },
      { effort: 'Hard', met: 9.0 },
    ],
    start: 1,
    minutes: 20,
  },
  {
    id: 'hiking',
    name: 'Hiking',
    picture: 'Trail_Running_Walking',
    icon: 'trail-sign-outline',
    levels: [
      { effort: 'Moderate', met: 6.0 },
      { effort: 'Hard', met: 7.3 },
    ],
    start: 0,
    minutes: 90,
  },
  {
    id: 'dance',
    name: 'Dance workout',
    icon: 'musical-notes-outline',
    levels: [
      { effort: 'Moderate', met: 5.0 },
      { effort: 'Hard', met: 7.3 },
    ],
    start: 0,
    minutes: 45,
  },
  {
    id: 'hiit',
    name: 'Circuit or HIIT',
    picture: 'Burpee',
    icon: 'flash-outline',
    levels: [
      { effort: 'Moderate', met: 4.3 },
      { effort: 'Hard', met: 8.0 },
    ],
    start: 1,
    minutes: 20,
  },
  {
    id: 'boxing',
    name: 'Boxing',
    picture: 'wger-1092',
    icon: 'hand-left-outline',
    levels: [
      { effort: 'Moderate', met: 5.5 },
      { effort: 'Hard', met: 7.8 },
    ],
    start: 0,
    minutes: 30,
  },
  {
    id: 'ski_machine',
    name: 'Ski machine',
    picture: 'wger-1526',
    icon: 'snow-outline',
    levels: [
      { effort: 'Moderate', met: 6.8 },
      { effort: 'Hard', met: 9.0 },
    ],
    start: 0,
    minutes: 20,
  },
  {
    id: 'basketball',
    name: 'Basketball',
    icon: 'basketball-outline',
    levels: [
      { effort: 'Moderate', met: 6.5 },
      { effort: 'Hard', met: 8.0 },
    ],
    start: 0,
    minutes: 60,
  },
  {
    id: 'football',
    name: 'Football (soccer)',
    icon: 'football-outline',
    levels: [
      { effort: 'Moderate', met: 7.0 },
      { effort: 'Hard', met: 10.0 },
    ],
    start: 0,
    minutes: 60,
  },
  {
    id: 'tennis',
    name: 'Tennis',
    icon: 'tennisball-outline',
    levels: [
      { effort: 'Moderate', met: 6.0 },
      { effort: 'Hard', met: 8.0 },
    ],
    start: 1,
    minutes: 60,
  },
];

const BY_ID = new Map(CARDIO.map((a) => [a.id, a]));

export function getCardio(id: string): CardioActivity | undefined {
  return BY_ID.get(id as CardioId);
}

/** A level that's in the activity, whatever was kept (an older or a changed list). */
export function levelOf(activity: CardioActivity, level: number): CardioLevel {
  return activity.levels[Math.max(0, Math.min(activity.levels.length - 1, Math.round(level)))];
}

/** The speeds an activity can be logged at, in km/h, for the ones logged by pace. */
export const SPEED_LIMITS: Partial<Record<CardioId, { min: number; max: number }>> = {
  walking: { min: 1, max: 10 },
  running: { min: 4, max: 30 },
  cycling: { min: 5, max: 60 },
};

/** Whether an activity is logged by its exact speed rather than how hard it felt. */
export const bySpeed = (activity: CardioActivity) => SPEED_LIMITS[activity.id] !== undefined;

/** A level's speed in km/h: the middle of a range. */
const levelKmh = (level: CardioLevel) => (Array.isArray(level.kmh) ? (level.kmh[0] + level.kmh[1]) / 2 : level.kmh);

/**
 * The MET at an exact speed, read off the Compendium's paces for the activity: between two of its
 * paces, in proportion; past the first or last, along the slope of the nearest two, never under 2.
 */
export function metAtSpeed(activity: CardioActivity, kmh: number): number {
  const points = activity.levels
    .flatMap((l) => (l.kmh === undefined ? [] : [{ kmh: levelKmh(l)!, met: l.met }]))
    .sort((a, b) => a.kmh - b.kmh);
  if (points.length < 2) return levelOf(activity, activity.start).met;
  let i = points.findIndex((p) => p.kmh >= kmh);
  if (i <= 0) i = i === 0 ? 1 : points.length - 1;
  const a = points[i - 1];
  const b = points[i];
  const met = a.met + ((kmh - a.kmh) / (b.kmh - a.kmh)) * (b.met - a.met);
  return Math.max(2, met);
}

/** The level nearest a speed, for what still goes by level (and older versions of the app). */
export function levelAtSpeed(activity: CardioActivity, kmh: number): number {
  let best = 0;
  activity.levels.forEach((l, i) => {
    const at = levelKmh(l);
    const bestAt = levelKmh(activity.levels[best]);
    if (at !== undefined && (bestAt === undefined || Math.abs(at - kmh) < Math.abs(bestAt - kmh))) best = i;
  });
  return best;
}

/** A session's MET: at its exact speed when it has one, else its level's. */
export function cardioMet(done: { activity: CardioActivity; level: number; kmh?: number }): number {
  return done.kmh !== undefined && bySpeed(done.activity) ? metAtSpeed(done.activity, done.kmh) : levelOf(done.activity, done.level).met;
}

/** The minutes a session can be logged as. */
export const CARDIO_MINUTES = { min: 1, max: 600 } as const;

/**
 * Vigorous from 6 METs, as the WHO and the Compendium count it: a vigorous minute counts as two
 * toward the 150 minutes of moderate activity a week the WHO advises for adults.
 */
export const VIGOROUS_MET = 6;
export const WEEKLY_ACTIVE_MINUTES = 150;

/** Active minutes toward the week's 150: moderate minutes as they are, vigorous ones twice. */
export function activeMinutes(met: number, minutes: number): number {
  if (met < 3) return 0;
  return met >= VIGOROUS_MET ? minutes * 2 : minutes;
}
