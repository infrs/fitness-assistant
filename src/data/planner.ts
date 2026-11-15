// The training plan: what the person tells us about themselves, the week of sessions the answers
// make (a first draft from fixed session templates of real exercises, adjusted for the answers),
// and from then on the person's own sessions, which they can change in every way. Kept on the device.

import { getProfile } from '../profile';
import { createStore } from '../storage';
import { askForRatingSoon } from '../support/rating';
import { TOP_PICKS_BY_GROUP, TOP_PICKS_BY_MUSCLE } from './exerciseRanking';
import { EXERCISES, getExercise, KIT_OPTIONS, type Exercise } from './exercises';
import type { Equipment, Level, Muscle } from './types';

export type PlanGoal = 'muscle' | 'strength' | 'fatLoss' | 'fitness';
/** How the person likes to train, which sets the kind of exercises the plan is made of. */
export type TrainingStyle = 'weights' | 'calisthenics' | 'powerlifting' | 'conditioning' | 'mobility';
export type PlanEquipment = 'gym' | 'dumbbells' | 'bands' | 'none';
export type FocusArea = 'chest' | 'back' | 'shoulders' | 'arms' | 'core' | 'glutes' | 'legs';
export type AvoidArea = 'shoulders' | 'elbows' | 'wrists' | 'lowerBack' | 'knees';
/** The kit the person has; body weight always counts. 'other' is a pull-up bar, bench and the like. */
export type KitItem = Exclude<Equipment, 'none'>;
/** Who the plan is made for: men (the usual plan), or women (more glute, hip and leg work, shorter rests). */
export type PlanAudience = 'general' | 'women';
/** How the week's sessions are divided. 'auto' picks the usual one for the days a week. */
export type SplitChoice = 'auto' | 'fullBody' | 'upperLower' | 'ppl' | 'bro' | 'arnold';

export interface PlanSettings {
  style: TrainingStyle;
  goal: PlanGoal | null;
  level: Level | null;
  /** Who it's for; plans made before the choice are for anyone. */
  audience?: PlanAudience;
  /** Training days a week. */
  days: number;
  /** Minutes a session. */
  minutes: number;
  /** The older single answer, read when `kit` isn't set (plans made before it). */
  equipment: PlanEquipment;
  /** Every kind of equipment the person has; empty is body weight only. */
  kit?: KitItem[];
  /** How the week is divided (weights and calisthenics). */
  split?: SplitChoice;
  focus: FocusArea[];
  avoid: AvoidArea[];
  /** The person has made a plan, so Train opens on it rather than on the questions. */
  made: boolean;
  /** The plan's sessions as the person has them, made from the answers and then changed freely. */
  sessions: StoredSession[];
  /** The person deleted every session, so an empty plan is meant (see loadPlanner). */
  emptied?: boolean;
  /** A notification on each training day, at this time of day, when the person asked for one. */
  reminders?: { on: boolean; hour: number; minute: number };
  /**
   * When set, the plan repeats every this many days instead of every week, counted from
   * `cycleStart` (its day 1); each session's `weekday` is then its day in the cycle.
   */
  cycle?: number;
  cycleStart?: string;
  /**
   * Days the person skipped (YYYY-MM-DD): each is a rest day, and the plan carries on from the day
   * after it where it left off, so a missed day doesn't throw the order of the sessions out.
   */
  skipped?: string[];
}

/**
 * An exercise's dose in the plan: sets, reps ("8–12"; ending in " s" when it's held or timed, like
 * "30 s"), rest in seconds, and the weight to start with: kilograms, or body weight.
 */
export interface Dose {
  sets: number;
  reps: string;
  rest: number;
  kg?: number;
  bodyweight?: boolean;
}

/**
 * Exercises done for time rather than reps: holds (planks, wall sits, hangs, L-sits), carries, and
 * static stretches. Their sets are in seconds wherever they appear in a plan.
 */
const HELD = /Plank|Hold|_Hang$|^Dead_Hang|Wall_Sit|Carry|L-Sit$|Stretch|Childs_Pose|Downward_Dog|Couch_Stretch|90_90/;
export const isHeld = (exercise: Exercise) =>
  HELD.test(exercise.id) || (exercise.force === 'static' && exercise.category === 'stretching');

/** Reps that are seconds held or worked ("30 s", "30–45 s"). */
export const isTimed = (reps: string) => /s$/.test(reps.trim());

/** The first number of a dose's reps, the one a set starts from ("8" of "8–12"). */
export function repsStart(reps: string): number | null {
  const n = Number(/\d+/.exec(reps)?.[0]);
  return n > 0 ? n : null;
}

/** A session as it's kept: its exercises by id, each with its sets, reps and rest. */
export interface StoredSession {
  id: string;
  name: string;
  trains?: string;
  /** 0 is Monday (or, in a plan by days, its first day); null when it's not on a day yet. */
  weekday: number | null;
  exercises: ({ id: string } & Dose)[];
}

const store = createStore<PlanSettings>('planner-v1', {
  style: 'weights',
  goal: null,
  level: null,
  days: 3,
  minutes: 45,
  equipment: 'gym',
  focus: [],
  avoid: [],
  made: false,
  sessions: [],
});

/**
 * Reads the plan once. A plan made before sessions could be changed kept only the answers, so its
 * sessions are made from them now.
 */
export const loadPlanner = () =>
  store.load().then(() => {
    const s = store.get();
    if (s.made && !s.sessions.length && !s.emptied) makePlanFromAnswers();
  });
export const updatePlanner = store.update;
export const usePlanner = store.useValue;
export const getPlanner = store.get;

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI'];

/** The sessions' marks in the week and on their plates, numbered like an atlas's plates: I, II, III… */
export const sessionNumeral = (index: number) => ROMAN[index] ?? String(index + 1);

const newId = () => `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/**
 * Who the plan is for: the one picked in the setup, else from the sex set in the profile (a
 * women's plan for a woman), else the usual plan.
 */
export function audienceOf(settings: Pick<PlanSettings, 'audience'>, sex: 'male' | 'female' | null): PlanAudience {
  return settings.audience ?? (sex === 'female' ? 'women' : 'general');
}

/** The answers, with who it's for filled in from the profile when it wasn't picked. */
const withAudience = (s: PlanSettings): PlanSettings => ({ ...s, audience: audienceOf(s, getProfile().sex) });

/** Makes the plan again from the answers, replacing the sessions the person had. */
export function makePlanFromAnswers() {
  store.update((s) => ({
    made: true,
    emptied: false,
    sessions: makePlan(withAudience(s)).map((session) => ({
      id: newId(),
      name: session.name,
      trains: session.trains,
      weekday: session.weekday,
      exercises: session.exercises.map(({ exercise, ...dose }) => ({ id: exercise.id, ...dose })),
    })),
  }));
  askForRatingSoon();
}

/** The plan's sessions with their exercises looked up, in the order they were made. */
export function usePlan(): Session[] {
  const { sessions } = store.useValue();
  return sessions.map((s) => ({
    id: s.id,
    name: s.name,
    trains: s.trains ?? '',
    weekday: s.weekday,
    exercises: s.exercises.flatMap((e) => {
      const exercise = getExercise(e.id);
      return exercise ? [{ exercise, sets: e.sets, reps: e.reps, rest: e.rest, kg: e.kg, bodyweight: e.bodyweight }] : [];
    }),
  }));
}

/** The session on a day of the plan (a weekday, or a day of the cycle), if there is one. */
export function sessionOn(plan: Session[], weekday: number): Session | undefined {
  return plan.find((s) => s.weekday === weekday);
}

/** The shortest and longest plan by days. */
export const CYCLE_MIN = 2;
export const CYCLE_MAX = 14;

const dayNumber = (date: Date) => Math.round(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000);
const dateOfKey = (key: string) => {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
};
const keyOf = (date: Date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

/** How many days the plan's pattern lasts before it repeats: 7, or the cycle's length. */
export const planLength = (settings: Pick<PlanSettings, 'cycle'>) => settings.cycle ?? 7;

type PlanTiming = Pick<PlanSettings, 'cycle' | 'cycleStart' | 'skipped'>;

/** How many skipped days come before a date: the plan runs that many days late by then. */
const skippedBefore = (date: Date, skipped: readonly string[] | undefined) => {
  const key = keyOf(date);
  return skipped?.filter((k) => k < key).length ?? 0;
};

/** Whether a date was skipped (see PlanSettings.skipped): a rest day, with the plan moved on a day. */
export const isSkippedDay = (date: Date, settings: PlanTiming = store.get()) => settings.skipped?.includes(keyOf(date)) ?? false;

/**
 * The day of the plan a date falls on: its weekday (Monday 0), or its day in the cycle (day 1 is 0),
 * a day later for each day skipped before it.
 */
export function planDayOf(date: Date, settings: PlanTiming = store.get()): number {
  const late = skippedBefore(date, settings.skipped);
  if (!settings.cycle) return (((date.getDay() + 6 - late) % 7) + 7) % 7;
  const n = settings.cycle;
  const start = settings.cycleStart ? dateOfKey(settings.cycleStart) : date;
  return (((dayNumber(date) - late - dayNumber(start)) % n) + n) % n;
}

/** The first date of the cycle (or week) a date is in. */
export function planPeriodStart(date: Date, settings: PlanTiming = store.get()): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - planDayOf(date, settings));
}

/** The session planned for a date, if there is one (none on a skipped day). */
export function sessionOnDate(plan: Session[], date: Date, settings: PlanTiming = store.get()): Session | undefined {
  return isSkippedDay(date, settings) ? undefined : sessionOn(plan, planDayOf(date, settings));
}

/**
 * Skips a day, or takes the skip back: a skipped day is a rest day and its session, and every one
 * after it, moves a day later, so the plan picks up where it was left off.
 */
export function toggleSkippedDay(date: Date) {
  const key = keyOf(date);
  store.update(({ skipped = [] }) => ({
    skipped: skipped.includes(key) ? skipped.filter((k) => k !== key) : [...skipped, key].sort(),
  }));
}

/** Whether the plan has days skipped, so it no longer falls on the same weekdays every week. */
export const hasSkippedDays = (settings: PlanTiming) => (settings.skipped?.length ?? 0) > 0;

/**
 * Makes the plan repeat every `days` days, or every week again (null). Switching from weeks, the
 * cycle starts on this week's Monday, so this week's sessions stay where they are; changing its
 * length keeps its start. Sessions keep their day number; those past the new end come off their day.
 */
export function setPlanCycle(days: number | null) {
  store.update(({ sessions, cycle, cycleStart }) => {
    const length = days ?? 7;
    const fit = (s: StoredSession) => (s.weekday !== null && s.weekday >= length ? { ...s, weekday: null } : s);
    if (days === null) return { cycle: undefined, cycleStart: undefined, sessions: sessions.map(fit) };
    const start = cycle && cycleStart ? cycleStart : keyOf(planPeriodStart(new Date(), {}));
    return { cycle: days, cycleStart: start, sessions: sessions.map(fit) };
  });
}

export function getSession(id: string): StoredSession | undefined {
  return store.get().sessions.find((s) => s.id === id);
}

/** Changes one session. Taking a day another session has moves that one off it. */
export function updateSession(id: string, change: (session: StoredSession) => Partial<StoredSession>) {
  store.update(({ sessions }) => {
    const current = sessions.find((s) => s.id === id);
    if (!current) return {};
    const next = { ...current, ...change(current), id };
    return {
      sessions: sessions.map((s) =>
        s.id === id ? next : next.weekday !== null && s.weekday === next.weekday ? { ...s, weekday: null } : s,
      ),
    };
  });
  askForRatingSoon();
}

/** A new, empty session, on a day if one is given; returns its id. */
export function addSession(weekday: number | null): string {
  const id = newId();
  store.update(({ sessions }) => ({
    made: true,
    sessions: [
      ...sessions.map((s) => (weekday !== null && s.weekday === weekday ? { ...s, weekday: null } : s)),
      { id, name: `Session ${sessionNumeral(sessions.length)}`, weekday, exercises: [] },
    ],
  }));
  askForRatingSoon();
  return id;
}

export function removeSession(id: string) {
  store.update(({ sessions }) => {
    const left = sessions.filter((s) => s.id !== id);
    return { sessions: left, emptied: left.length === 0 };
  });
}

/** An exercise done with the body's own weight, needing no equipment. */
export const isBodyweight = (exercise: Exercise) => exercise.equipment === 'none';

/**
 * An exercise's dose for the kind of training and the goal: reps for one done for reps, seconds
 * for a hold or a stretch, so a session that mixes both gives each the right one.
 */
type DoseSettings = Pick<PlanSettings, 'style' | 'goal'> & Partial<Pick<PlanSettings, 'level' | 'audience'>>;

function doseFor(exercise: Exercise | undefined, settings: DoseSettings): { sets: number; reps: string; rest: number } {
  const style = settings.style ?? 'weights';
  const dose = adjusted(STYLE_DOSE[style] ?? DOSE[settings.goal ?? 'fitness'], settings);
  if (!exercise) return dose;
  // Circuits are worked for time, whatever the move.
  if (style === 'conditioning') return dose;
  const held = isHeld(exercise);
  if (style === 'mobility') return held ? dose : { ...dose, reps: '8–10' };
  if (held) return { ...dose, reps: /Carry/.test(exercise.id) ? '40 s' : HOLD_SECONDS[style === 'powerlifting' ? 'strength' : (settings.goal ?? 'fitness')] };
  return dose;
}

/**
 * A beginner's dose has a set fewer, as it always has; a beginner's plan is otherwise as long and
 * as full as anyone's, with easier exercises in it (BEGINNER_SWAPS). A woman's plan rests a
 * little less, as women tire less from set to set and recover between sets faster (powerlifting's
 * long rests stay).
 */
function adjusted(dose: { sets: number; reps: string; rest: number }, settings: DoseSettings) {
  let { sets, rest } = dose;
  const { reps } = dose;
  const style = settings.style ?? 'weights';
  if (settings.level === 'beginner') sets = Math.max(1, sets - 1);
  if (settings.audience === 'women' && style !== 'powerlifting' && style !== 'mobility') rest = Math.max(20, rest - 15);
  return { sets, reps, rest };
}

/** The dose a newly added exercise starts with, from the person's goal (and body weight when it needs no equipment). */
export function startingDose(exercise?: Exercise): Dose {
  const dose = doseFor(exercise, withAudience(store.get()));
  return exercise && isBodyweight(exercise) ? { ...dose, bodyweight: true } : dose;
}

export const STYLE_OPTIONS: readonly { value: TrainingStyle; label: string; detail: string; icon: string }[] = [
  { value: 'weights', label: 'Weights', detail: 'Barbells, dumbbells, cables and machines', icon: 'barbell-outline' },
  { value: 'calisthenics', label: 'Calisthenics', detail: 'Your own body weight: floor, bar and dips', icon: 'body-outline' },
  { value: 'powerlifting', label: 'Powerlifting', detail: 'Squat, bench press and deadlift, heavy', icon: 'trophy-outline' },
  { value: 'conditioning', label: 'Conditioning', detail: 'Jumps, sprints and circuits for fitness', icon: 'flash-outline' },
  { value: 'mobility', label: 'Mobility & stretching', detail: 'Flexibility, joints and recovery', icon: 'leaf-outline' },
];

export const GOAL_OPTIONS: readonly { value: PlanGoal; label: string; detail: string }[] = [
  { value: 'muscle', label: 'Build muscle', detail: 'Moderate weights, 8 to 12 reps' },
  { value: 'strength', label: 'Get stronger', detail: 'Heavy weights, 4 to 6 reps' },
  { value: 'fatLoss', label: 'Lose fat', detail: 'Lighter weights, 12 to 15 reps, short rests' },
  { value: 'fitness', label: 'Stay fit', detail: 'A bit of everything, 10 reps' },
];

export const LEVEL_OPTIONS: readonly { value: Level; label: string }[] = [
  { value: 'beginner', label: 'Beginner' },
  { value: 'intermediate', label: 'Intermediate' },
  { value: 'expert', label: 'Advanced' },
];

export const AUDIENCE_OPTIONS: readonly { value: PlanAudience; label: string }[] = [
  { value: 'general', label: 'Men' },
  { value: 'women', label: 'Women' },
];

export const DAY_OPTIONS = [2, 3, 4, 5, 6] as const;
export const MINUTE_OPTIONS = [30, 45, 60, 75] as const;

/** Every kind of equipment to pick from, any number of them: the same list the exercise search filters by. */
export { KIT_OPTIONS };
export const ALL_KIT: readonly KitItem[] = KIT_OPTIONS.map((o) => o.value);

/** What the older single answer meant, for plans made before several could be picked. */
const KIT_OF_EQUIPMENT: Record<PlanEquipment, readonly KitItem[]> = {
  gym: ALL_KIT,
  dumbbells: ['dumbbell', 'kettlebells', 'other'],
  bands: ['bands', 'other'],
  none: [],
};

/** The person's kit: what they picked, or what their older answer meant. */
export const kitOf = (settings: Pick<PlanSettings, 'kit' | 'equipment'>): readonly KitItem[] =>
  settings.kit ?? KIT_OF_EQUIPMENT[settings.equipment] ?? ALL_KIT;

/** The ways to divide the week most programmes use. */
export const SPLIT_OPTIONS: readonly { value: SplitChoice; label: string; detail: string; styles: TrainingStyle[] }[] = [
  { value: 'auto', label: 'Best for my days', detail: 'Full body on 2 days; on more, push, pull and legs, with one leg day a week', styles: ['weights', 'calisthenics'] },
  { value: 'fullBody', label: 'Full body', detail: 'Every muscle each session', styles: ['weights', 'calisthenics'] },
  { value: 'upperLower', label: 'Upper / lower', detail: 'Upper body one day, legs the next', styles: ['weights', 'calisthenics'] },
  { value: 'ppl', label: 'Push / pull / legs', detail: 'Pushing muscles, pulling muscles, then legs', styles: ['weights', 'calisthenics'] },
  { value: 'arnold', label: 'Arnold split', detail: 'Chest & back, shoulders & arms, legs', styles: ['weights'] },
  { value: 'bro', label: 'Body-part split', detail: 'Chest, back, shoulders, arms and legs, a day each', styles: ['weights'] },
];

export const FOCUS_OPTIONS: readonly { value: FocusArea; label: string; muscles: Muscle[] }[] = [
  { value: 'chest', label: 'Chest', muscles: ['chest'] },
  { value: 'back', label: 'Back', muscles: ['lats', 'middle back', 'traps'] },
  { value: 'shoulders', label: 'Shoulders', muscles: ['shoulders'] },
  { value: 'arms', label: 'Arms', muscles: ['biceps', 'triceps', 'forearms'] },
  { value: 'core', label: 'Core', muscles: ['abdominals'] },
  { value: 'glutes', label: 'Glutes', muscles: ['glutes'] },
  { value: 'legs', label: 'Legs', muscles: ['quadriceps', 'hamstrings', 'calves'] },
];

/** Areas to go easy on, and the muscles whose main exercises load them. */
export const AVOID_OPTIONS: readonly { value: AvoidArea; label: string; muscles: Muscle[] }[] = [
  { value: 'shoulders', label: 'Shoulders', muscles: ['shoulders'] },
  { value: 'elbows', label: 'Elbows', muscles: ['triceps'] },
  { value: 'wrists', label: 'Wrists', muscles: ['forearms'] },
  { value: 'lowerBack', label: 'Lower back', muscles: ['lower back'] },
  { value: 'knees', label: 'Knees', muscles: ['quadriceps'] },
];

export interface PlannedExercise extends Dose {
  exercise: Exercise;
}

export interface Session {
  /** Set once the session is the person's own; absent on a draft from the answers. */
  id?: string;
  /** "Push", "Lower B"… */
  name: string;
  /** What it trains, in a few words. */
  trains: string;
  /** 0 is Monday; null when it's not on a day of the week. */
  weekday: number | null;
  exercises: PlannedExercise[];
}

type Template = { name: string; trains: string; ids: string[] };

const T = {
  push: {
    name: 'Push',
    trains: 'Chest, shoulders, triceps',
    ids: ['Barbell_Bench_Press_-_Medium_Grip', 'Standing_Military_Press', 'Incline_Dumbbell_Press', 'Side_Lateral_Raise', 'Triceps_Pushdown', 'Dips_-_Triceps_Version', 'Cable_Crossover', 'Cable_Crunch'],
  },
  pull: {
    name: 'Pull',
    trains: 'Back, biceps, rear shoulders',
    ids: ['Pullups', 'Bent_Over_Barbell_Row', 'Seated_Cable_Rows', 'Face_Pull', 'Barbell_Curl', 'Hammer_Curls', 'Wide-Grip_Lat_Pulldown', 'Hanging_Knee_Raise'],
  },
  legs: {
    name: 'Legs',
    trains: 'Thighs, glutes, calves',
    ids: ['Barbell_Squat', 'Romanian_Deadlift', 'Leg_Extensions', 'Lying_Leg_Curls', 'Dumbbell_Lunges', 'Barbell_Hip_Thrust', 'Standing_Calf_Raises', 'Plank'],
  },
  upper: {
    name: 'Upper body',
    trains: 'Chest, back, shoulders, arms',
    ids: ['Dumbbell_Bench_Press', 'One-Arm_Dumbbell_Row', 'Dumbbell_Shoulder_Press', 'Chin-Up', 'Dumbbell_Bicep_Curl', 'Lying_Triceps_Press', 'Reverse_Flyes', 'Dead_Bug'],
  },
  lower: {
    name: 'Lower body',
    trains: 'Thighs, glutes, core',
    ids: ['Barbell_Deadlift', 'Front_Squat_Clean_Grip', 'Barbell_Hip_Thrust', 'Dumbbell_Lunges', 'Seated_Leg_Curl', 'Seated_Calf_Raise', 'Ab_Roller'],
  },
  fullA: {
    name: 'Full body A',
    trains: 'Every major muscle',
    ids: ['Goblet_Squat', 'Pushups', 'Bent_Over_Barbell_Row', 'Romanian_Deadlift', 'Dumbbell_Shoulder_Press', 'Dead_Bug', 'Farmers_Carry'],
  },
  fullB: {
    name: 'Full body B',
    trains: 'Every major muscle',
    ids: ['Barbell_Deadlift', 'Dumbbell_Bench_Press', 'Pullups', 'Dumbbell_Lunges', 'Side_Lateral_Raise', 'Pallof_Press', 'Standing_Calf_Raises', 'Bird_Dog'],
  },
} satisfies Record<string, Template>;

/** The body-part and Arnold splits' days. */
const PART = {
  chest: { name: 'Chest', trains: 'Chest, front shoulders, triceps', ids: ['Barbell_Bench_Press_-_Medium_Grip', 'Incline_Dumbbell_Press', 'Barbell_Incline_Bench_Press_-_Medium_Grip', 'Dumbbell_Flyes', 'Cable_Crossover', 'Dips_-_Chest_Version', 'Pushups'] },
  back: { name: 'Back', trains: 'Lats, middle back, rear shoulders', ids: ['Pullups', 'Bent_Over_Barbell_Row', 'Wide-Grip_Lat_Pulldown', 'Seated_Cable_Rows', 'One-Arm_Dumbbell_Row', 'Face_Pull', 'Barbell_Shrug'] },
  shoulders: { name: 'Shoulders', trains: 'Front, side and rear shoulders, traps', ids: ['Standing_Military_Press', 'Dumbbell_Shoulder_Press', 'Side_Lateral_Raise', 'Reverse_Flyes', 'Arnold_Dumbbell_Press', 'Front_Dumbbell_Raise', 'Face_Pull'] },
  arms: { name: 'Arms', trains: 'Biceps, triceps, forearms', ids: ['Barbell_Curl', 'Lying_Triceps_Press', 'Hammer_Curls', 'Triceps_Pushdown', 'Incline_Dumbbell_Curl', 'Cable_Rope_Overhead_Triceps_Extension', 'Preacher_Curl'] },
  chestBack: { name: 'Chest & back', trains: 'Chest, back', ids: ['Barbell_Bench_Press_-_Medium_Grip', 'Pullups', 'Incline_Dumbbell_Press', 'Bent_Over_Barbell_Row', 'Dumbbell_Flyes', 'Wide-Grip_Lat_Pulldown', 'Seated_Cable_Rows'] },
  shouldersArms: { name: 'Shoulders & arms', trains: 'Shoulders, biceps, triceps', ids: ['Standing_Military_Press', 'Barbell_Curl', 'Lying_Triceps_Press', 'Side_Lateral_Raise', 'Hammer_Curls', 'Triceps_Pushdown', 'Reverse_Flyes'] },
} satisfies Record<string, Template>;

/**
 * A woman's weights week: more of it for the glutes, hips and legs, which most women train for,
 * with the upper body (back and shoulders most) still every week. Hip thrusts, Romanian deadlifts,
 * split squats, abduction and kickbacks lead the lower days.
 */
const W = {
  glutes: {
    name: 'Glutes & hamstrings',
    trains: 'Glutes, hamstrings, hips',
    ids: ['Barbell_Hip_Thrust', 'Romanian_Deadlift', 'Bulgarian_Split_Squat', 'Thigh_Abductor', 'One-Legged_Cable_Kickback', 'Seated_Leg_Curl', 'Dead_Bug'],
  },
  legs: {
    name: 'Legs & glutes',
    trains: 'Thighs, glutes, calves',
    ids: ['Goblet_Squat', 'Leg_Press', 'Dumbbell_Lunges', 'Glute_Kickback', 'Side-Lying_Hip_Abduction', 'Standing_Calf_Raises', 'Plank'],
  },
  upper: {
    name: 'Upper body',
    trains: 'Back, shoulders, arms, chest',
    ids: ['Wide-Grip_Lat_Pulldown', 'Seated_Cable_Rows', 'Dumbbell_Shoulder_Press', 'Side_Lateral_Raise', 'Incline_Dumbbell_Press', 'Face_Pull', 'Triceps_Pushdown'],
  },
  upperB: {
    name: 'Upper body B',
    trains: 'Back, shoulders, arms, chest',
    ids: ['One-Arm_Dumbbell_Row', 'Dumbbell_Bench_Press', 'Close-Grip_Front_Lat_Pulldown', 'Reverse_Flyes', 'Dumbbell_Bicep_Curl', 'Side_Lateral_Raise', 'Dead_Bug'],
  },
  fullA: {
    name: 'Full body A',
    trains: 'Glutes, legs, back, shoulders',
    ids: ['Goblet_Squat', 'Barbell_Hip_Thrust', 'Wide-Grip_Lat_Pulldown', 'Romanian_Deadlift', 'Dumbbell_Shoulder_Press', 'Seated_Cable_Rows', 'Dead_Bug'],
  },
  fullB: {
    name: 'Full body B',
    trains: 'Glutes, legs, chest, back',
    ids: ['Dumbbell_Lunges', 'Barbell_Glute_Bridge', 'Dumbbell_Bench_Press', 'One-Arm_Dumbbell_Row', 'Thigh_Abductor', 'Side_Lateral_Raise', 'Plank'],
  },
} satisfies Record<string, Template>;

const WOMEN_SPLITS: Split = {
  2: { templates: [W.fullA, W.fullB], weekdays: [0, 3] },
  3: { templates: [W.glutes, W.upper, W.legs], weekdays: [0, 2, 4] },
  4: { templates: [W.glutes, W.upper, W.legs, W.upperB], weekdays: [0, 1, 3, 4] },
  5: { templates: [W.glutes, W.upper, W.legs, W.upperB, { ...W.glutes, name: 'Glutes & hamstrings B' }], weekdays: [0, 1, 2, 4, 5] },
  6: {
    templates: [W.glutes, W.upper, W.legs, W.upperB, { ...W.glutes, name: 'Glutes & hamstrings B' }, { ...W.legs, name: 'Legs & glutes B' }],
    weekdays: [0, 1, 2, 3, 4, 5],
  },
};

/** Glute and hip moves that need nothing, to fill a woman's body-weight session first. */
const WOMEN_BODYWEIGHT = ['Single_Leg_Glute_Bridge', 'Glute_Kickback', 'Side-Lying_Hip_Abduction', 'Butt_Lift_Bridge', 'Reverse_Lunge'];

/**
 * For a beginner, the hard moves the plans are built on, each with easier ones that train the
 * same (the first the kit allows), before any other easier move for the same muscle.
 */
const BEGINNER_SWAPS: Record<string, string[]> = {
  Pullups: ['Wide-Grip_Lat_Pulldown', 'Band_Assisted_Pull-Up', 'Inverted_Row'],
  'Chin-Up': ['Close-Grip_Front_Lat_Pulldown', 'Band_Assisted_Pull-Up', 'Inverted_Row'],
  'Dips_-_Triceps_Version': ['Triceps_Pushdown', 'Bench_Dips'],
  'Dips_-_Chest_Version': ['Dumbbell_Bench_Press', 'Incline_Push-Up'],
  Pushups: ['Incline_Push-Up'],
  Barbell_Squat: ['Goblet_Squat', 'Leg_Press', 'Bodyweight_Squat'],
  Front_Squat_Clean_Grip: ['Goblet_Squat', 'Leg_Press', 'Bodyweight_Squat'],
  Barbell_Deadlift: ['Trap_Bar_Deadlift', 'Stiff-Legged_Dumbbell_Deadlift', 'Butt_Lift_Bridge'],
  Romanian_Deadlift: ['Stiff-Legged_Dumbbell_Deadlift', 'Butt_Lift_Bridge'],
  'Single-Leg_Romanian_Deadlift': ['Stiff-Legged_Dumbbell_Deadlift', 'Butt_Lift_Bridge'],
  Bulgarian_Split_Squat: ['Reverse_Lunge', 'Bodyweight_Step-Up'],
  Bent_Over_Barbell_Row: ['Seated_Cable_Rows', 'One-Arm_Dumbbell_Row', 'Inverted_Row'],
  Lying_Triceps_Press: ['Triceps_Pushdown'],
  Face_Pull: ['Reverse_Flyes'],
  Dumbbell_Shoulder_Press: ['Machine_Shoulder_Military_Press', 'Standing_Military_Press'],
  Arnold_Dumbbell_Press: ['Machine_Shoulder_Military_Press', 'Standing_Military_Press'],
  Nordic_Curl_Negative: ['Lying_Leg_Curls', 'Butt_Lift_Bridge'],
  'Single-Leg_Hip_Thrust': ['Butt_Lift_Bridge'],
  Sissy_Squat: ['Wall_Sit', 'Bodyweight_Squat'],
  Cossack_Squat: ['Bodyweight_Squat'],
  Hanging_Leg_Raise: ['Reverse_Crunch', 'Dead_Bug'],
  Hanging_Knee_Raise: ['Reverse_Crunch', 'Dead_Bug'],
  'Toes-to-Bar': ['Reverse_Crunch', 'Dead_Bug'],
  Ab_Roller: ['Plank', 'Dead_Bug'],
  Bench_Jump: ['Bodyweight_Step-Up'],
  Burpee: ['Bodyweight_Squat'],
  Jefferson_Curl: ['Standing_Toe_Touches'],
  German_Hang: ['Standing_Biceps_Stretch'],
};

/** Moves that need nothing but the floor, to fill a session when the kit rules others out. */
const BODYWEIGHT = ['Pushups', 'Bodyweight_Squat', 'Inverted_Row', 'Reverse_Lunge', 'Single_Leg_Glute_Bridge', 'Bench_Dips', 'Superman', 'Mountain_Climbers', 'Bodyweight_Step-Up', 'Crunches', 'Bird_Dog', 'Dead_Bug'];

/** Body-weight sessions, from the calisthenics exercises: floor, a pull-up bar and dip bars. */
const CAL = {
  push: { name: 'Push', trains: 'Chest, shoulders, triceps', ids: ['Pushups', 'Dips_-_Chest_Version', 'Dips_-_Triceps_Version', 'Bench_Dips', 'Hanging_Knee_Raise', 'Dead_Bug', 'Reverse_Crunch'] },
  pull: { name: 'Pull', trains: 'Back, biceps, core', ids: ['Pullups', 'Chin-Up', 'Inverted_Row', 'Hanging_Leg_Raise', 'Superman', 'Toes-to-Bar', 'Bird_Dog'] },
  legs: { name: 'Legs', trains: 'Thighs, glutes, calves', ids: ['Bulgarian_Split_Squat', 'Bodyweight_Squat', 'Nordic_Curl_Negative', 'Single-Leg_Romanian_Deadlift', 'Single-Leg_Hip_Thrust', 'Single-Leg_Calf_Raise', 'Reverse_Lunge'] },
  upper: { name: 'Upper body', trains: 'Chest, back, shoulders, arms', ids: ['Pullups', 'Pushups', 'Inverted_Row', 'Dips_-_Chest_Version', 'Chin-Up', 'Dips_-_Triceps_Version', 'Hanging_Knee_Raise'] },
  lower: { name: 'Lower body', trains: 'Thighs, glutes, core', ids: ['Bulgarian_Split_Squat', 'Nordic_Curl_Negative', 'Cossack_Squat', 'Single_Leg_Glute_Bridge', 'Sissy_Squat', 'Single-Leg_Calf_Raise', 'Dead_Bug'] },
  fullA: { name: 'Full body A', trains: 'Every major muscle', ids: ['Pushups', 'Pullups', 'Bulgarian_Split_Squat', 'Inverted_Row', 'Single-Leg_Romanian_Deadlift', 'Dips_-_Triceps_Version', 'Hanging_Knee_Raise'] },
  fullB: { name: 'Full body B', trains: 'Every major muscle', ids: ['Dips_-_Chest_Version', 'Chin-Up', 'Bodyweight_Squat', 'Nordic_Curl_Negative', 'Single-Leg_Hip_Thrust', 'Bench_Dips', 'Dead_Bug'] },
} satisfies Record<string, Template>;

/** The big three first, then the lifts that build them. */
const PL = {
  squat: { name: 'Squat day', trains: 'Squat, legs, core', ids: ['Barbell_Squat', 'Front_Squat_Clean_Grip', 'Leg_Press', 'Romanian_Deadlift', 'Standing_Calf_Raises', 'Ab_Roller'] },
  bench: { name: 'Bench day', trains: 'Bench press, chest, triceps', ids: ['Barbell_Bench_Press_-_Medium_Grip', 'Close-Grip_Barbell_Bench_Press', 'Standing_Military_Press', 'Bent_Over_Barbell_Row', 'Triceps_Pushdown', 'Face_Pull'] },
  deadlift: { name: 'Deadlift day', trains: 'Deadlift, back, hamstrings', ids: ['Barbell_Deadlift', 'Rack_Pulls', 'Good_Morning', 'Pullups', 'Barbell_Hip_Thrust', 'Hanging_Leg_Raise'] },
  volume: { name: 'Bench & squat volume', trains: 'Bench press and squat, lighter', ids: ['Barbell_Bench_Press_-_Medium_Grip', 'Barbell_Squat', 'Incline_Dumbbell_Press', 'Bulgarian_Split_Squat', 'Seated_Cable_Rows', 'Lying_Triceps_Press'] },
} satisfies Record<string, Template>;

/** Circuits of jumps, sprints and body-weight moves. */
const CON = {
  a: { name: 'Circuit A', trains: 'Whole body, heart and lungs', ids: ['Burpee', 'Jumping_Jacks', 'Mountain_Climbers', 'Bodyweight_Squat', 'Pushups', 'Rope_Jumping', 'Star_Jump'] },
  b: { name: 'Circuit B', trains: 'Legs, power, heart and lungs', ids: ['Bench_Jump', 'Lateral_Bound', 'Fast_Skipping', 'Reverse_Lunge', 'Standing_Long_Jump', 'Double_Leg_Butt_Kick', 'Inverted_Row'] },
  c: { name: 'Steady cardio', trains: 'Heart and lungs, easy pace', ids: ['Rowing_Stationary', 'Bicycling_Stationary', 'Elliptical_Trainer', 'Walking_Treadmill', 'Jogging_Treadmill', 'Stairmaster', 'Recumbent_Bike'] },
} satisfies Record<string, Template>;

/** Stretches and joint work, a part of the body at a time. */
const MOB = {
  hips: { name: 'Hips & legs', trains: 'Hips, hamstrings, quads, calves', ids: ['Deep_Squat_Hold', 'Couch_Stretch', '90_90_Hamstring', 'Butterfly_Stretch', 'Hip_CARs', 'Calf_Stretch_Hands_Against_Wall', 'Cossack_Squat'] },
  spine: { name: 'Back & spine', trains: 'Spine, lower and middle back', ids: ['Cat_Stretch', 'Childs_Pose', 'Foam_Roller_Thoracic_Extension', 'Jefferson_Curl', 'Hug_Knees_To_Chest', 'Superman', 'Dynamic_Back_Stretch'] },
  upper: { name: 'Shoulders & chest', trains: 'Shoulders, chest, arms', ids: ['Arm_Circles', 'Chest_And_Front_Of_Shoulder_Stretch', 'German_Hang', 'Dynamic_Chest_Stretch', 'Elbow_Circles', 'Kneeling_Forearm_Stretch', 'Behind_Head_Chest_Stretch'] },
  flow: { name: 'Full flow', trains: 'Every joint, gently', ids: ['Inchworm', 'Downward_Dog', 'Groiners', 'Hip_CARs', 'Arm_Circles', 'Cat_Stretch', 'Ankle_Circles'] },
} satisfies Record<string, Template>;

/** The week's sessions by days a week, and the weekdays they fall on. */
type Split = Record<number, { templates: Template[]; weekdays: number[] }>;

const WEEKDAYS: Record<number, number[]> = { 2: [0, 3], 3: [0, 2, 4], 4: [0, 1, 3, 4], 5: [0, 1, 2, 4, 5], 6: [0, 1, 2, 3, 4, 5] };
/** The same rotation of templates, spread over however many days a week. */
const rotate = (templates: Template[]): Split =>
  Object.fromEntries(
    Object.entries(WEEKDAYS).map(([days, weekdays]) => [
      days,
      {
        weekdays,
        templates: weekdays.map((_, i) => {
          const t = templates[i % templates.length];
          const round = Math.floor(i / templates.length);
          return round ? { ...t, name: `${t.name} ${round + 1}` } : t;
        }),
      },
    ]),
  );

const STYLE_SPLITS: Partial<Record<TrainingStyle, Split>> = {
  calisthenics: {
    2: { templates: [CAL.fullA, CAL.fullB], weekdays: [0, 3] },
    3: { templates: [CAL.push, CAL.pull, CAL.legs], weekdays: [0, 2, 4] },
    4: { templates: [CAL.push, CAL.pull, CAL.legs, CAL.upper], weekdays: [0, 1, 3, 4] },
    5: { templates: [CAL.push, CAL.pull, CAL.legs, CAL.upper, { ...CAL.pull, name: 'Pull B' }], weekdays: [0, 1, 2, 4, 5] },
    6: { templates: [CAL.push, CAL.pull, CAL.legs, { ...CAL.push, name: 'Push B' }, { ...CAL.pull, name: 'Pull B' }, CAL.upper], weekdays: [0, 1, 2, 3, 4, 5] },
  },
  powerlifting: rotate([PL.squat, PL.bench, PL.deadlift, PL.volume]),
  conditioning: rotate([CON.a, CON.c, CON.b]),
  mobility: rotate([MOB.hips, MOB.spine, MOB.upper, MOB.flow]),
};

/**
 * The usual week for the days a week: full body on 2 days, then push, pull and legs, with the
 * days past 3 for the upper body, shoulders and arms. One leg day a week: legs recover slowly and
 * one hard day trains them well enough for most people (two days with legs only in full body).
 */
const SPLITS: Split = {
  2: { templates: [T.fullA, T.fullB], weekdays: [0, 3] },
  3: { templates: [T.push, T.pull, T.legs], weekdays: [0, 2, 4] },
  4: { templates: [T.push, T.pull, T.legs, T.upper], weekdays: [0, 1, 3, 4] },
  5: { templates: [T.push, T.pull, T.legs, T.upper, PART.shouldersArms], weekdays: [0, 1, 2, 4, 5] },
  6: { templates: [T.push, T.pull, T.legs, { ...T.push, name: 'Push B' }, { ...T.pull, name: 'Pull B' }, PART.shouldersArms], weekdays: [0, 1, 2, 3, 4, 5] },
};

/**
 * A split's sessions, the same rotation over however many days, named A, B… when they repeat.
 * Days already lettered (Full body A and B) go on through the alphabet: A, B, C, D…
 */
const lettered = (templates: Template[]): Split =>
  Object.fromEntries(
    Object.entries(WEEKDAYS).map(([days, weekdays]) => {
      const repeats = weekdays.length > templates.length;
      const already = templates.every((t) => / [A-F]$/.test(t.name));
      return [
        days,
        {
          weekdays,
          templates: weekdays.map((_, i) => {
            const t = templates[i % templates.length];
            if (already) return { ...t, name: `${t.name.slice(0, -2)} ${'ABCDEF'[i]}` };
            return repeats ? { ...t, name: `${t.name} ${'ABC'[Math.floor(i / templates.length)]}` } : t;
          }),
        },
      ];
    }),
  );

/** The splits the person can pick, by kind of training. */
function chosenSplit(style: TrainingStyle, split: SplitChoice | undefined): Split | null {
  const k = style === 'calisthenics' ? CAL : style === 'weights' ? T : null;
  if (!k || !split || split === 'auto') return null;
  switch (split) {
    case 'fullBody':
      return lettered([k.fullA, k.fullB]);
    case 'upperLower':
      return lettered([k.upper, k.lower]);
    case 'ppl':
      return lettered([k.push, k.pull, k.legs]);
    case 'arnold':
      return style === 'weights' ? lettered([PART.chestBack, PART.shouldersArms, T.legs]) : null;
    case 'bro':
      return style === 'weights' ? lettered([PART.chest, PART.back, T.legs, PART.shoulders, PART.arms]) : null;
  }
}

/** The words of an exercise's name that say the movement, not the kit or the grip. */
const KIT_WORDS = new Set(['barbell', 'dumbbell', 'dumbbells', 'cable', 'machine', 'kettlebell', 'band', 'smith', 'ez', 'bar', 'medium', 'grip', 'wide', 'close', 'seated', 'standing', 'lying', 'one', 'arm', 'two', 'with', 'the', 'on', 'and', 'version', 'a', 'b']);
const movementWords = (id: string) => new Set(id.toLowerCase().split(/[_-]+/).filter((w) => w.length > 2 && !KIT_WORDS.has(w)));

/** The muscle group a swap ranks its staples by: the muscle's own, or the nearest for the backs. */
function groupPicks(muscle: Muscle): readonly string[] {
  const near: Partial<Record<Muscle, string>> = { 'middle back': 'lats', 'lower back': 'hamstrings' };
  const key = (near[muscle] ?? muscle) as keyof typeof TOP_PICKS_BY_GROUP;
  return TOP_PICKS_BY_GROUP[key] ?? [];
}

/** Seconds a hold is done for, by goal. */
const HOLD_SECONDS: Record<PlanGoal, string> = { muscle: '30–45 s', strength: '20–30 s', fatLoss: '30 s', fitness: '30 s' };

/** The best-known exercises, which a swap for one the kit rules out picks from first. */
const STAPLES = new Set([...Object.values(TOP_PICKS_BY_GROUP).flat(), ...Object.values(TOP_PICKS_BY_MUSCLE).flat()]);

/**
 * An exercise the kit allows for one it doesn't: the same main muscle and the same kind of move
 * (compound or isolation) and the same direction (a pull for a pull), a staple if there is one,
 * then the easier. With `wellKnown`, only staples (or, for a calisthenics move, calisthenics). Null
 * when there's none.
 */
function swapFor(exercise: Exercise, allowed: (e: Exercise) => boolean, taken: Set<string>, level: Level | null, wellKnown = false): Exercise | null {
  const muscle = exercise.primary[0];
  const levels = LEVELS.slice(0, LEVELS.indexOf(levelCap(level)) + 1);
  const candidates = EXERCISES.filter(
    (e) =>
      e.primary[0] === muscle &&
      e.category === exercise.category &&
      (e.mechanic ?? null) === (exercise.mechanic ?? null) &&
      levels.includes(e.level) &&
      !taken.has(e.id) &&
      // A pull stays a pull and a push a push, so a pull day never gets a press.
      (!exercise.force || !e.force || e.force === exercise.force) &&
      (!wellKnown || STAPLES.has(e.id) || (!!exercise.tags?.includes('calisthenics') && !!e.tags?.includes('calisthenics'))) &&
      allowed(e),
  );
  // The same movement first (a bench press for a bench press, a squat for a squat), then the
  // group's best-ranked staples, then weights the person has over body weight alone.
  const words = movementWords(exercise.id);
  const best = groupPicks(muscle);
  const score = (e: Exercise) => {
    const shared = [...movementWords(e.id)].some((w) => words.has(w)) ? 0 : 4;
    const rank = best.indexOf(e.id);
    return shared + (rank >= 0 ? rank * 0.1 : STAPLES.has(e.id) ? 1 : 2) + (e.equipment === 'none' ? 0.5 : 0);
  };
  return candidates.sort((a, b) => score(a) - score(b))[0] ?? null;
}

const LEVELS: readonly Level[] = ['beginner', 'intermediate', 'expert'];

/**
 * The hardest exercises a plan gives: the person's level, or an intermediate's when it isn't set.
 * Advanced moves (front levers, toes-to-bar) are for those who say they're advanced.
 */
const levelCap = (level: Level | null): Level => level ?? 'intermediate';
const withinLevel = (e: Exercise, level: Level | null) => LEVELS.indexOf(e.level) <= LEVELS.indexOf(levelCap(level));

/** Kinds of training whose repeated days get other exercises, so no two days of the week are the same. */
const VARIED: ReadonlySet<TrainingStyle> = new Set(['weights', 'calisthenics']);

const DOSE: Record<PlanGoal, { sets: number; reps: string; rest: number }> = {
  muscle: { sets: 3, reps: '8–12', rest: 90 },
  strength: { sets: 4, reps: '4–6', rest: 180 },
  fatLoss: { sets: 3, reps: '12–15', rest: 45 },
  fitness: { sets: 3, reps: '10', rest: 60 },
};

/** Kinds of training with a dose of their own, whatever the goal. */
const STYLE_DOSE: Partial<Record<TrainingStyle, { sets: number; reps: string; rest: number }>> = {
  powerlifting: { sets: 5, reps: '3–5', rest: 180 },
  conditioning: { sets: 3, reps: '40 s', rest: 20 },
  mobility: { sets: 2, reps: '30–45 s', rest: 15 },
};

/**
 * How the week's sets are shared out between the muscles, the big ones most: the chest, back and
 * thighs, then the shoulders, then the arms, calves and core. A plan aims each muscle at its share
 * of all the week's sets, so none is trained far past what helps while another gets nothing.
 */
const SHARE: Partial<Record<Muscle, number>> = {
  chest: 12,
  lats: 9,
  'middle back': 9,
  shoulders: 10,
  biceps: 6,
  triceps: 6,
  quadriceps: 11,
  hamstrings: 8,
  glutes: 8,
  calves: 5,
  abdominals: 6,
  'lower back': 3,
  traps: 3,
  forearms: 2,
  abductors: 2,
  adductors: 2,
};

/** A woman's shares: more for the glutes, hips and hamstrings, less for the chest and arms. */
const WOMEN_SHARE: Partial<Record<Muscle, number>> = {
  ...SHARE,
  chest: 6,
  lats: 8,
  'middle back': 8,
  shoulders: 9,
  biceps: 4,
  triceps: 4,
  glutes: 14,
  hamstrings: 10,
  abductors: 4,
};

/** Small muscles, which stop gaining from more sets sooner (about 10 a week) than the big ones (about 20). */
const SMALL: ReadonlySet<Muscle> = new Set(['calves', 'abdominals', 'lower back', 'traps', 'forearms', 'abductors', 'adductors', 'neck']);

/**
 * Helping muscles that a move barely trains (the calves in a squat, the grip in a row), which don't
 * count towards their week. Other helping muscles count for part of a set (a third or less), so a
 * muscle's own moves are what make up most of its week.
 */
const NOT_COUNTED: ReadonlySet<Muscle> = new Set(['calves', 'forearms', 'neck']);

/** The share of a muscle's week a move adds, per set: all of it for its main muscles, about a third for helpers. */
function credits(e: Exercise): [Muscle, number][] {
  // A hold trains its main muscle only. A move with a long list of helpers (a deadlift) shares one
  // set between them, so the list's length doesn't make a move count for more than it does; the
  // front of the shoulder, which a press works, is a quarter of the whole shoulder's.
  const helpers = isHeld(e) ? [] : e.secondary.filter((m) => !NOT_COUNTED.has(m) && !e.primary.includes(m));
  const each = Math.min(0.35, 0.7 / Math.max(1, helpers.length));
  return [
    ...e.primary.map((m): [Muscle, number] => [m, 1]),
    ...helpers.map((m): [Muscle, number] => [m, m === 'shoulders' ? each / 2 : each]),
  ];
}

/**
 * The muscles whose days a focus muscle joins: glutes go to the days that train the thighs,
 * biceps to the pulling days, triceps to the pushing days. The core goes with every day.
 */
const FOCUS_JOINS: Partial<Record<Muscle, Muscle[]>> = {
  chest: ['chest', 'triceps'],
  shoulders: ['shoulders', 'chest', 'lats', 'middle back'],
  lats: ['lats', 'middle back'],
  'middle back': ['lats', 'middle back'],
  traps: ['lats', 'middle back', 'shoulders'],
  biceps: ['biceps', 'lats', 'middle back'],
  triceps: ['triceps', 'chest', 'shoulders'],
  forearms: ['biceps', 'lats', 'middle back'],
  glutes: ['glutes', 'quadriceps', 'hamstrings'],
  quadriceps: ['quadriceps', 'glutes', 'hamstrings'],
  hamstrings: ['hamstrings', 'glutes', 'quadriceps'],
  calves: ['quadriceps', 'hamstrings', 'glutes', 'calves'],
};

/** "Other" kit that only a gym has: plates, battle ropes, sleds, chains, tyres and the like. */
const GYM_ONLY = /plate|rope|sled|chain|tire|tyre|sandbag|svend|\blog\b|keg|yoke|atlas|landmine|prowler/i;

/** The core and lower back, which any day can train whatever its direction. */
const CORE: ReadonlySet<Muscle> = new Set(['abdominals', 'lower back']);

/** Words of a move's name too common to say two moves are the same one ("press", "raise"). */
const GENERIC_WORDS: ReadonlySet<string> = new Set(['press', 'raise', 'raises', 'curl', 'curls', 'row', 'rows', 'extension', 'flyes', 'fly', 'pull', 'incline', 'decline', 'reverse', 'single', 'leg', 'legged', 'dumbbells']);

/** The week the settings make. */
export function makePlan(settings: PlanSettings): Session[] {
  const style = settings.style ?? 'weights';
  const women = settings.audience === 'women';
  const auto = !settings.split || settings.split === 'auto';
  // The kit limits weights, powerlifting and calisthenics; the others bring their own.
  // Calisthenics is body weight, with a bar and a bench at most.
  const owned = new Set<Equipment>(['none', ...kitOf(settings)]);
  const kit =
    style === 'weights' || style === 'powerlifting'
      ? owned
      : style === 'calisthenics'
        ? new Set([...owned].filter((k) => k === 'none' || k === 'other'))
        : null;
  const avoided = new Set(settings.avoid.flatMap((a) => AVOID_OPTIONS.find((o) => o.value === a)?.muscles ?? []));
  // "Other" kit is a bar, a bench and the like; its moves with plates, ropes, sleds or chains need a gym.
  const gym = owned.has('barbell') && owned.has('machine');
  const fits = (e: Exercise | undefined): e is Exercise =>
    !!e &&
    (!kit || kit.has(e.equipment)) &&
    (e.equipment !== 'other' || gym || !GYM_ONLY.test(e.name)) &&
    !e.primary.some((m) => avoided.has(m));
  /** Fits the kit and the person's level. */
  const suits = (e: Exercise | undefined): e is Exercise => fits(e) && withinLevel(e, settings.level);
  const lifts = (e: Exercise) => e.category === 'strength' || e.category === 'powerlifting';
  const splits =
    chosenSplit(style, settings.split) ??
    (women && style === 'weights' && auto ? WOMEN_SPLITS : null) ??
    STYLE_SPLITS[style] ??
    SPLITS;
  const split = splits[settings.days] ?? splits[3];
  // A woman's plan leads with the glutes and legs unless she picked muscles of her own.
  const focusAreas: FocusArea[] = settings.focus.length || !women ? settings.focus : ['glutes', 'legs'];
  const focused = new Set(focusAreas.flatMap((f) => FOCUS_OPTIONS.find((o) => o.value === f)?.muscles ?? []));
  const perSession = { 30: 4, 45: 5, 60: 6, 75: 7 }[settings.minutes] ?? 5;
  // A set fewer for beginners; shorter rests for women (see adjusted).
  const { sets } = adjusted(STYLE_DOSE[style] ?? DOSE[settings.goal ?? 'fitness'], settings);
  const dosed = (exercise: Exercise): PlannedExercise => {
    const own = doseFor(exercise, settings);
    return { exercise, sets: own.sets === sets ? sets : own.sets, reps: own.reps, rest: own.rest, bodyweight: isBodyweight(exercise) || undefined };
  };

  // Powerlifting, circuits and stretching keep their days as they are: the big three and their
  // helpers, or a set list of moves, with a swap for each the kit or the level rules out.
  if (!VARIED.has(style)) {
    return split.templates.map((template, i) => {
      const taken = new Set(template.ids);
      const picked: Exercise[] = [];
      for (const id of template.ids) {
        const found = getExercise(id);
        if (!found || found.primary.some((m) => avoided.has(m))) continue;
        const easier = suits(found) ? undefined : (BEGINNER_SWAPS[id] ?? []).map(getExercise).find((x) => suits(x) && !picked.includes(x));
        const use = easier ?? (suits(found) ? found : kit || !withinLevel(found, settings.level) ? swapFor(found, suits, taken, settings.level) : null);
        if (use && !picked.includes(use)) {
          picked.push(use);
          taken.add(use.id);
        }
      }
      return { name: template.name, trains: template.trains, weekday: split.weekdays[i], exercises: picked.slice(0, perSession).map(dosed) };
    });
  }

  // What each day is for: the main muscles of its exercises ("Push" is the chest, shoulders and
  // triceps), and so the muscles the week trains.
  const dayTargets = split.templates.map(
    (template) => new Set(template.ids.flatMap((id) => getExercise(id)?.primary ?? []).filter((m) => !avoided.has(m))),
  );
  // A muscle the person wants to focus on joins every day that trains the muscles next to it
  // (glutes the leg days, biceps the pulling days, the core every day), or every day when none does.
  for (const m of focused) {
    if (avoided.has(m)) continue;
    const joins = FOCUS_JOINS[m];
    const days = joins ? dayTargets.filter((d) => joins.some((j) => d.has(j))) : dayTargets;
    for (const d of days.length ? days : dayTargets) d.add(m);
    // Twice a week at least, which a muscle grows best from: a muscle on one day only (the glutes
    // on the leg day) also goes on the day furthest from it in the week, for the most rest between.
    const on = dayTargets.flatMap((d, i) => (d.has(m) ? [i] : []));
    if (on.length === 1 && dayTargets.length > 1) {
      const gap = (i: number) => Math.min(...on.map((j) => Math.min(Math.abs(split.weekdays[i] - split.weekdays[j]), 7 - Math.abs(split.weekdays[i] - split.weekdays[j]))));
      const far = dayTargets.map((_, i) => i).filter((i) => !on.includes(i)).sort((a, b) => gap(b) - gap(a))[0];
      dayTargets[far].add(m);
    }
  }
  const trained = new Set(dayTargets.flatMap((d) => [...d]));
  // Each muscle's aim for the week: its share of all the week's sets, twice as much for a muscle
  // the person wants to focus on, and no more than helps (about 20 sets, 10 for a small one; a
  // focus muscle a few more).
  const shares = women ? WOMEN_SHARE : SHARE;
  const shareOf = (m: Muscle) => (shares[m] ?? 1) * (focused.has(m) ? 2 : 1);
  const totalShare = [...trained].reduce((sum, m) => sum + shareOf(m), 0) || 1;
  // A set of a move adds about 1.4 sets across its main and helping muscles.
  const weekSets = split.templates.length * perSession * sets * 1.4;
  const most = (m: Muscle) => (SMALL.has(m) ? 10 : 20) * (focused.has(m) ? 1.3 : 1);
  const aim = (m: Muscle) => Math.min(most(m), Math.max(3, (shareOf(m) / totalShare) * weekSets));
  const done = new Map<Muscle, number>();
  // What a set more is worth to a muscle: most to one far from its aim, little once it's there,
  // and less than nothing once it's well past it.
  const worth = (m: Muscle) => {
    const r = (done.get(m) ?? 0) / aim(m);
    return r < 1 ? 1 - 0.6 * r : r < 1.5 ? 0.2 : -0.5;
  };
  const hasWeights = !!kit && [...kit].some((k) => k !== 'none' && k !== 'other');
  const fill = new Set(women ? [...WOMEN_BODYWEIGHT, ...BODYWEIGHT] : BODYWEIGHT);
  // What earlier days of the week already have, so a later day (Push B, Upper body) trains the
  // same muscles with other exercises rather than repeating them.
  const week = new Set<string>();

  return split.templates.map((template, i) => {
    const targets = dayTargets[i];
    // The moves the day can have, each with how much the plan prefers it: the day's own (the
    // first most), easier or kit-friendly swaps for those, other moves for the same muscles for a
    // day that repeats an earlier one, then the best-known moves for the day's muscles.
    const options = new Map<string, { e: Exercise; bonus: number }>();
    const offer = (e: Exercise | null | undefined, bonus: number) => {
      if (!e || !suits(e) || !lifts(e) || !sameWay(e)) return;
      const had = options.get(e.id);
      if (!had || had.bonus < bonus) options.set(e.id, { e, bonus });
    };
    const own = new Set(template.ids);
    // A push day stays pushing and a pull day pulling (the core aside), so a pull day that trains
    // the rear shoulders never gets a shoulder press.
    const forces = new Set(
      template.ids.flatMap((id) => {
        const e = getExercise(id);
        return e?.force && e.force !== 'static' && !CORE.has(e.primary[0]) ? [e.force] : [];
      }),
    );
    const sameWay = (e: Exercise) => forces.size !== 1 || CORE.has(e.primary[0]) || !e.force || e.force === 'static' || forces.has(e.force);
    template.ids.forEach((id, n) => {
      const found = getExercise(id);
      if (!found || found.primary.some((m) => avoided.has(m))) return;
      const preferred = 3 - n * 0.15;
      if (suits(found)) offer(found, preferred);
      else {
        // An easier move that trains the same, for a move above the person's level (a beginner's
        // pull-ups), or one the kit allows: the plan's own pick first.
        const easier = (BEGINNER_SWAPS[id] ?? []).map(getExercise).find(suits);
        offer(easier ?? swapFor(found, suits, own, settings.level), preferred - 0.4);
      }
      offer(swapFor(found, suits, own, settings.level, true), preferred - 1.2);
    });
    for (const e of EXERCISES) {
      if (!targets.has(e.primary[0]) || e.id.startsWith('wger-')) continue;
      // The best-known moves for a focus muscle the day's own list has none of rank with the day's own.
      const forFocus = focused.has(e.primary[0]) && !template.ids.some((id) => getExercise(id)?.primary[0] === e.primary[0]);
      if (STAPLES.has(e.id)) offer(e, forFocus ? 2 : 0.5);
      else if (fill.has(e.id) || (style === 'calisthenics' && e.tags?.includes('calisthenics'))) offer(e, 0.2);
    }

    const picked: Exercise[] = [];
    const perMuscle = new Map<Muscle, number>();
    // No more than a fair part of the session on one muscle: a chest day is all chest, a push day
    // about two moves each for the chest, shoulders and triceps.
    // One calf, core or grip move a session is plenty; a focus muscle may have one move more.
    const even = targets.size <= 1 ? perSession : Math.max(2, Math.ceil(perSession / targets.size));
    const cap = (m: Muscle) => (SMALL.has(m) ? 1 : even) + (focused.has(m) ? 1 : 0);
    const score = ({ e, bonus }: { e: Exercise; bonus: number }) => {
      const words = movementWords(e.id);
      const sameMove = picked.some(
        (p) => p.primary[0] === e.primary[0] && [...movementWords(p.id)].some((w) => words.has(w) && !GENERIC_WORDS.has(w)),
      );
      // A second move of the same kind for the same muscle (two shoulder presses, two hinges)
      // counts for less than a different one (a press and a raise).
      const sameKind = picked.some((p) => p.primary[0] === e.primary[0] && p.mechanic === e.mechanic);
      return (
        credits(e).reduce((sum, [m, part]) => sum + sets * part * worth(m), 0) +
        bonus +
        (e.mechanic === 'compound' && !CORE.has(e.primary[0]) ? 1 : 0) +
        (e.primary.some((m) => focused.has(m)) ? 1.5 : 0) -
        (week.has(e.id) ? 3 : 0) -
        (sameMove ? 2 : 0) -
        (sameKind ? 1 : 0) -
        (hasWeights && e.equipment === 'none' && !isHeld(e) ? 0.5 : 0)
      );
    };
    for (let round = 0; round < 2; round++) {
      // A day the kit leaves too few moves for (a pull day with no bar or weights) is filled with
      // the body-weight moves anyone can do.
      if (round === 1) {
        if (picked.length >= perSession) break;
        for (const id of fill) {
          const e = getExercise(id);
          if (suits(e) && !options.has(e.id)) options.set(e.id, { e, bonus: 0 });
        }
      }
    while (picked.length < perSession) {
      let best: { e: Exercise; bonus: number } | null = null;
      let bestScore = -Infinity;
      for (const option of options.values()) {
        if (picked.includes(option.e) || (perMuscle.get(option.e.primary[0]) ?? 0) >= cap(option.e.primary[0])) continue;
        const s = score(option);
        if (s > bestScore) {
          best = option;
          bestScore = s;
        }
      }
      if (!best) break;
      picked.push(best.e);
      perMuscle.set(best.e.primary[0], (perMuscle.get(best.e.primary[0]) ?? 0) + 1);
      for (const [m, part] of credits(best.e)) done.set(m, (done.get(m) ?? 0) + sets * part);
    }
    }
    for (const e of picked) week.add(e.id);

    // Big compound lifts first, while fresh (the focus muscles first among them), then the smaller
    // moves, and holds last.
    const kind = (e: Exercise) => (e.mechanic === 'compound' ? 0 : 1) + (isHeld(e) ? 1 : 0);
    const order = (e: Exercise) => (e.primary.some((m) => focused.has(m)) ? 0 : 1);
    const chosen = [...picked].sort((a, b) => kind(a) - kind(b) || order(a) - order(b));
    return { name: template.name, trains: template.trains, weekday: split.weekdays[i], exercises: chosen.map(dosed) };
  });
}
