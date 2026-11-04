// The training plan: what the person tells us about themselves, the week of sessions the answers
// make (a first draft from fixed session templates of real exercises, adjusted for the answers),
// and from then on the person's own sessions, which they can change in every way. Kept on the device.

import { createStore } from '../storage';
import { TOP_PICKS_BY_GROUP, TOP_PICKS_BY_MUSCLE } from './exerciseRanking';
import { EXERCISES, getExercise, type Exercise } from './exercises';
import type { Equipment, Level, Muscle } from './types';

export type PlanGoal = 'muscle' | 'strength' | 'fatLoss' | 'fitness';
/** How the person likes to train, which sets the kind of exercises the plan is made of. */
export type TrainingStyle = 'weights' | 'calisthenics' | 'powerlifting' | 'conditioning' | 'mobility';
export type PlanEquipment = 'gym' | 'dumbbells' | 'bands' | 'none';
export type FocusArea = 'chest' | 'back' | 'shoulders' | 'arms' | 'core' | 'glutes' | 'legs';
export type AvoidArea = 'shoulders' | 'elbows' | 'wrists' | 'lowerBack' | 'knees';
/** The kit the person has; body weight always counts. 'other' is a pull-up bar, bench and the like. */
export type KitItem = Exclude<Equipment, 'none'>;
/** How the week's sessions are divided. 'auto' picks the usual one for the days a week. */
export type SplitChoice = 'auto' | 'fullBody' | 'upperLower' | 'ppl' | 'bro' | 'arnold';

export interface PlanSettings {
  style: TrainingStyle;
  goal: PlanGoal | null;
  level: Level | null;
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
  /** 0 is Monday; null when it's not on a day of the week yet. */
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

/** Makes the plan again from the answers, replacing the sessions the person had. */
export function makePlanFromAnswers() {
  store.update((s) => ({
    made: true,
    emptied: false,
    sessions: makePlan(s).map((session) => ({
      id: newId(),
      name: session.name,
      trains: session.trains,
      weekday: session.weekday,
      exercises: session.exercises.map(({ exercise, ...dose }) => ({ id: exercise.id, ...dose })),
    })),
  }));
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

/** The session on a day of the week, if there is one. */
export function sessionOn(plan: Session[], weekday: number): Session | undefined {
  return plan.find((s) => s.weekday === weekday);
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
function doseFor(exercise: Exercise | undefined, settings: Pick<PlanSettings, 'style' | 'goal'>): { sets: number; reps: string; rest: number } {
  const style = settings.style ?? 'weights';
  const dose = STYLE_DOSE[style] ?? DOSE[settings.goal ?? 'fitness'];
  if (!exercise) return dose;
  // Circuits are worked for time, whatever the move.
  if (style === 'conditioning') return dose;
  const held = isHeld(exercise);
  if (style === 'mobility') return held ? dose : { ...dose, reps: '8–10' };
  if (held) return { ...dose, reps: /Carry/.test(exercise.id) ? '40 s' : HOLD_SECONDS[style === 'powerlifting' ? 'strength' : (settings.goal ?? 'fitness')] };
  return dose;
}

/** The dose a newly added exercise starts with, from the person's goal (and body weight when it needs no equipment). */
export function startingDose(exercise?: Exercise): Dose {
  const dose = doseFor(exercise, store.get());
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

export const DAY_OPTIONS = [2, 3, 4, 5, 6] as const;
export const MINUTE_OPTIONS = [30, 45, 60, 75] as const;

/** Every kind of equipment to pick from, any number of them. */
export const KIT_OPTIONS: readonly { value: KitItem; label: string; icon: string }[] = [
  { value: 'barbell', label: 'Barbell & plates', icon: 'barbell-outline' },
  { value: 'dumbbell', label: 'Dumbbells', icon: 'barbell-outline' },
  { value: 'kettlebells', label: 'Kettlebells', icon: 'fitness-outline' },
  { value: 'cable', label: 'Cable machine', icon: 'git-pull-request-outline' },
  { value: 'machine', label: 'Weight machines', icon: 'cog-outline' },
  { value: 'bands', label: 'Resistance bands', icon: 'git-commit-outline' },
  { value: 'other', label: 'Pull-up bar & bench', icon: 'remove-outline' },
  { value: 'medicine ball', label: 'Medicine ball', icon: 'basketball-outline' },
  { value: 'foam roll', label: 'Foam roller', icon: 'ellipse-outline' },
];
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
  { value: 'auto', label: 'Best for my days', detail: 'Full body on 2 days, push/pull/legs on 3, upper/lower on 4…', styles: ['weights', 'calisthenics'] },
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
    ids: ['Barbell_Bench_Press_-_Medium_Grip', 'Standing_Military_Press', 'Incline_Dumbbell_Press', 'Side_Lateral_Raise', 'Triceps_Pushdown', 'Dips_-_Triceps_Version', 'Cable_Crossover'],
  },
  pull: {
    name: 'Pull',
    trains: 'Back, biceps, rear shoulders',
    ids: ['Pullups', 'Bent_Over_Barbell_Row', 'Seated_Cable_Rows', 'Face_Pull', 'Barbell_Curl', 'Hammer_Curls', 'Wide-Grip_Lat_Pulldown'],
  },
  legs: {
    name: 'Legs',
    trains: 'Thighs, glutes, calves',
    ids: ['Barbell_Squat', 'Romanian_Deadlift', 'Leg_Press', 'Bulgarian_Split_Squat', 'Lying_Leg_Curls', 'Standing_Calf_Raises', 'Hanging_Leg_Raise'],
  },
  upper: {
    name: 'Upper body',
    trains: 'Chest, back, shoulders, arms',
    ids: ['Dumbbell_Bench_Press', 'One-Arm_Dumbbell_Row', 'Dumbbell_Shoulder_Press', 'Chin-Up', 'Dumbbell_Bicep_Curl', 'Lying_Triceps_Press', 'Reverse_Flyes'],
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
    ids: ['Barbell_Deadlift', 'Dumbbell_Bench_Press', 'Pullups', 'Dumbbell_Lunges', 'Side_Lateral_Raise', 'Pallof_Press', 'Bird_Dog'],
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
    4: { templates: [CAL.upper, CAL.lower, { ...CAL.upper, name: 'Upper body B' }, { ...CAL.lower, name: 'Lower body B' }], weekdays: [0, 1, 3, 4] },
    5: { templates: [CAL.push, CAL.pull, CAL.legs, CAL.upper, CAL.lower], weekdays: [0, 1, 2, 4, 5] },
    6: { templates: [CAL.push, CAL.pull, CAL.legs, { ...CAL.push, name: 'Push B' }, { ...CAL.pull, name: 'Pull B' }, { ...CAL.legs, name: 'Legs B' }], weekdays: [0, 1, 2, 3, 4, 5] },
  },
  powerlifting: rotate([PL.squat, PL.bench, PL.deadlift, PL.volume]),
  conditioning: rotate([CON.a, CON.c, CON.b]),
  mobility: rotate([MOB.hips, MOB.spine, MOB.upper, MOB.flow]),
};

const SPLITS: Split = {
  2: { templates: [T.fullA, T.fullB], weekdays: [0, 3] },
  3: { templates: [T.push, T.pull, T.legs], weekdays: [0, 2, 4] },
  4: { templates: [T.upper, T.lower, { ...T.upper, name: 'Upper body B' }, { ...T.lower, name: 'Lower body B' }], weekdays: [0, 1, 3, 4] },
  5: { templates: [T.push, T.pull, T.legs, T.upper, T.lower], weekdays: [0, 1, 2, 4, 5] },
  6: { templates: [T.push, T.pull, T.legs, { ...T.push, name: 'Push B' }, { ...T.pull, name: 'Pull B' }, { ...T.legs, name: 'Legs B' }], weekdays: [0, 1, 2, 3, 4, 5] },
};

/** A split's sessions, the same rotation over however many days, named A, B… when they repeat. */
const lettered = (templates: Template[]): Split =>
  Object.fromEntries(
    Object.entries(WEEKDAYS).map(([days, weekdays]) => {
      const repeats = weekdays.length > templates.length;
      return [
        days,
        {
          weekdays,
          templates: weekdays.map((_, i) => {
            const t = templates[i % templates.length];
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
 * (compound or isolation), a staple if there is one, then the easier. Null when there's none.
 */
function swapFor(exercise: Exercise, allowed: (e: Exercise) => boolean, taken: Set<string>, level: Level | null): Exercise | null {
  const muscle = exercise.primary[0];
  const levels: Level[] = level === 'beginner' ? ['beginner'] : level === 'intermediate' ? ['beginner', 'intermediate'] : ['beginner', 'intermediate', 'expert'];
  const candidates = EXERCISES.filter(
    (e) =>
      e.primary[0] === muscle &&
      e.category === exercise.category &&
      (e.mechanic ?? null) === (exercise.mechanic ?? null) &&
      levels.includes(e.level) &&
      !taken.has(e.id) &&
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

/** The week the settings make. */
export function makePlan(settings: PlanSettings): Session[] {
  const style = settings.style ?? 'weights';
  const splits = chosenSplit(style, settings.split) ?? STYLE_SPLITS[style] ?? SPLITS;
  const split = splits[settings.days] ?? splits[3];
  // The kit limits weights, powerlifting and calisthenics (a bar, a bench); the others bring their own.
  const owned = new Set<Equipment>(['none', ...kitOf(settings)]);
  const kit = style === 'weights' || style === 'powerlifting' || style === 'calisthenics' ? owned : null;
  const avoided = new Set(settings.avoid.flatMap((a) => AVOID_OPTIONS.find((o) => o.value === a)?.muscles ?? []));
  const focused = new Set(settings.focus.flatMap((f) => FOCUS_OPTIONS.find((o) => o.value === f)?.muscles ?? []));
  const perSession = { 30: 4, 45: 5, 60: 6, 75: 7 }[settings.minutes] ?? 5;
  const dose = STYLE_DOSE[style] ?? DOSE[settings.goal ?? 'fitness'];
  // Beginners start with one set fewer.
  const sets = settings.level === 'beginner' ? dose.sets - 1 : dose.sets;

  const fits = (e: Exercise | undefined): e is Exercise =>
    !!e && (!kit || kit.has(e.equipment)) && !e.primary.some((m) => avoided.has(m));

  return split.templates.map((template, i) => {
    // Each move the kit rules out swaps for one it allows that trains the same, where there is one.
    const taken = new Set(template.ids);
    const picked: Exercise[] = [];
    for (const id of template.ids) {
      const e = getExercise(id);
      if (!e || e.primary.some((m) => avoided.has(m))) continue;
      const use = fits(e) ? e : kit ? swapFor(e, fits, taken, settings.level) : null;
      if (use && !picked.includes(use)) {
        picked.push(use);
        taken.add(use.id);
      }
    }
    for (const id of style === 'weights' || style === 'calisthenics' ? BODYWEIGHT : []) {
      if (picked.length >= perSession + 2) break;
      const e = getExercise(id);
      if (fits(e) && !picked.includes(e)) picked.push(e);
    }
    // Focus muscles first, the rest in the template's order.
    const order = (e: Exercise) => (e.primary.some((m) => focused.has(m)) ? 0 : 1);
    const chosen = [...picked].sort((a, b) => order(a) - order(b)).slice(0, perSession);
    return {
      name: template.name,
      trains: template.trains,
      weekday: split.weekdays[i],
      exercises: chosen.map((exercise) => {
        const own = doseFor(exercise, settings);
        return { exercise, sets: own.sets === dose.sets ? sets : own.sets, reps: own.reps, rest: own.rest, bodyweight: isBodyweight(exercise) || undefined };
      }),
    };
  });
}
