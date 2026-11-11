// The training and food journal: what was trained, eaten and weighed each day. It's kept on the
// phone (journalDb.ts), read once at startup and held here, so screens read it straight away and
// every change is written back shortly after. It can be saved to a file and read back on another
// phone (exportJournal, importJournal).

import { useSyncExternalStore } from 'react';
import { getCardio } from './data/cardio';
import { getExercise } from './data/exercises';
import type { AmountUnit, Meal } from './data/foodBenefits';
import { getFood } from './data/foods';
import type { DayLog, LoggedExercise, LoggedSet } from './data/journal';
import { getPlanner, updatePlanner, type PlanSettings } from './data/planner';
import { deleteDays, readDays, writeDays } from './journalDb';
import { getMeals, mergeMeals, type SavedMeal } from './meals';
import { getCustomFoods, mergeCustomFoods, type CustomFood } from './customFoods';
import { askForRatingSoon } from './support/rating';

/** A day as it's kept: ids and numbers only, so years of it stay small. */
export interface StoredDay {
  /** "2026-11-03", the phone's own date. */
  date: string;
  workout?: {
    name: string;
    trains?: string;
    /** The plan's session it was logged from, when one was picked for the day. */
    session?: string;
    minutes?: number;
    /** `seconds`: each set's reps are seconds held; `bodyweight`: done with no weight added. */
    exercises: { id: string; sets: LoggedSet[]; seconds?: boolean; bodyweight?: boolean }[];
    /** The plan's exercises taken off this day. */
    skipped?: string[];
  };
  /** Cardio sessions: the activity's id, its level (an index into its levels) and the minutes. */
  cardio?: StoredCardio[];
  foods: { id: number; meal: Meal; servings: number; unit?: AmountUnit }[];
  /** Kilograms. */
  bodyWeight?: number;
  /** Millilitres of water drunk. */
  water?: number;
  /** The person's own words about the day. */
  note?: string;
  /** When the day last changed, in ms: on import, the newer copy of a day wins. */
  updated: number;
}

export interface StoredCardio {
  id: string;
  level: number;
  minutes: number;
  /** The exact speed in km/h, when logged by pace. */
  kmh?: number;
}

let days = new Map<string, StoredDay>();
let version = 0;
let loaded = false;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();

const emit = () => {
  if (emitTimer) clearTimeout(emitTimer);
  emitTimer = null;
  version++;
  for (const listener of listeners) listener();
};

/** How long a change made while typing or ticking sets waits before the other screens hear of it. */
const SOON_MS = 600;
let emitTimer: ReturnType<typeof setTimeout> | null = null;
/** Tells the screens a moment after the last of a run of changes, once rather than on each. */
const emitSoon = () => {
  if (emitTimer) clearTimeout(emitTimer);
  emitTimer = setTimeout(emit, SOON_MS);
};
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};

/** Reads the journal from the phone once. */
export function loadJournal(): Promise<void> {
  loading ??= readDays()
    .then((stored) => {
      // Anything changed while it was loading wins over what was on disk.
      const merged = new Map(stored.map((d) => [d.date, d]));
      for (const [date, day] of days) merged.set(date, day);
      days = merged;
    })
    .catch(() => {})
    .finally(() => {
      loaded = true;
      emit();
    });
  return loading;
}

// Changes are written a moment after the last one, so typing a weight doesn't write every key.
const pending = new Set<string>();
let timer: ReturnType<typeof setTimeout> | null = null;

function scheduleWrite(date: string) {
  pending.add(date);
  if (timer) clearTimeout(timer);
  timer = setTimeout(flush, 400);
}

function flush(): Promise<unknown> {
  timer = null;
  const dates = [...pending];
  pending.clear();
  const kept = dates.map((d) => days.get(d)).filter((d): d is StoredDay => !!d && !isEmpty(d));
  const gone = dates.filter((d) => !days.get(d) || isEmpty(days.get(d)!));
  return Promise.all([kept.length && writeDays(kept).catch(() => {}), gone.length && deleteDays(gone).catch(() => {})]);
}

/**
 * Writes the changes waiting to be saved now rather than a moment later: for a background task
 * (a water reminder's button), which may be stopped as soon as it returns.
 */
export function saveJournalNow(): Promise<unknown> {
  if (timer) clearTimeout(timer);
  return flush();
}

const isEmpty = (day: StoredDay) => !day.workout && !day.cardio?.length && !day.foods.length && day.bodyWeight === undefined && !day.water && !day.note?.trim();

/**
 * Changes one day; an empty day is dropped. `soon` is for a screen that already shows the change
 * itself (a set ticked, a weight typed): the day is changed and saved straight away, but the other
 * screens draw it a moment after the last change, so each tap or key doesn't draw them all again.
 */
export function updateDay(date: string, change: (day: StoredDay) => Partial<StoredDay>, { soon = false } = {}) {
  const current = days.get(date) ?? { date, foods: [], updated: 0 };
  const next = { ...current, ...change(current), date, updated: Date.now() };
  const copy = new Map(days);
  if (isEmpty(next)) copy.delete(date);
  else copy.set(date, next);
  days = copy;
  if (soon) emitSoon();
  else emit();
  scheduleWrite(date);
  askForRatingSoon();
}

export function getDay(date: string): StoredDay | undefined {
  return days.get(date);
}

// The journal ready to show is worked out once for each change, however many screens read it,
// and a day that didn't change keeps the very same object, so what's drawn from it can skip it.
let resolved: { version: number; map: Map<string, DayLog> } | null = null;
let resolvedDays = new WeakMap<StoredDay, DayLog>();
/** The person's own foods the days were looked up with: when they change, the days are looked up again. */
let resolvedWith: CustomFood[] | null = null;

function resolvedJournal(): Map<string, DayLog> {
  const own = getCustomFoods();
  if (own !== resolvedWith) {
    resolvedWith = own;
    resolvedDays = new WeakMap();
    resolved = null;
  }
  if (resolved?.version !== version) resolved = { version, map: resolve(days) };
  return resolved.map;
}

/** The journal ready to show: each day with its exercises and foods looked up. */
export function useJournal(): Map<string, DayLog> {
  useSyncExternalStore(subscribe, () => version, () => version);
  return resolvedJournal();
}

export const useJournalLoaded = () => useSyncExternalStore(subscribe, () => loaded, () => loaded);

/**
 * One day of the journal ready to show. A day keeps the very same object until it changes, so a
 * screen that shows one day doesn't draw again when another day changes.
 */
export function useJournalDay(date: string): DayLog | undefined {
  const get = () => resolvedJournal().get(date);
  return useSyncExternalStore(subscribe, get, get);
}

/** How many days have a workout, and how many anything logged: draws again only when they change. */
export function useJournalCounts(): { workouts: number; days: number; kept: number } {
  const workouts = useSyncExternalStore(subscribe, countWorkouts, countWorkouts);
  const days = useSyncExternalStore(subscribe, countLogged, countLogged);
  const kept = useSyncExternalStore(subscribe, countKept, countKept);
  return { workouts, days, kept };
}
const countWorkouts = () => {
  let n = 0;
  for (const day of resolvedJournal().values()) if (day.workout || day.cardio?.length) n++;
  return n;
};
const countLogged = () => {
  let n = 0;
  for (const day of resolvedJournal().values()) if (day.workout || day.cardio?.length || day.foods.length) n++;
  return n;
};
const countKept = () => days.size;

function resolve(stored: Map<string, StoredDay>): Map<string, DayLog> {
  const out = new Map<string, DayLog>();
  for (const day of [...stored.values()].sort((a, b) => (a.date < b.date ? -1 : 1))) {
    const cached = resolvedDays.get(day);
    if (cached) {
      out.set(day.date, cached);
      continue;
    }
    const exercises = (day.workout?.exercises ?? []).flatMap((e): LoggedExercise[] => {
      const exercise = getExercise(e.id);
      return exercise ? [{ exercise, sets: e.sets, seconds: e.seconds }] : [];
    });
    out.set(day.date, {
      date: day.date,
      workout: day.workout && exercises.some((e) => e.sets.length) ? {
        name: day.workout.name,
        session: day.workout.session,
        trains: day.workout.trains ?? '',
        minutes: day.workout.minutes ?? 0,
        exercises,
      } : undefined,
      cardio: day.cardio?.length
        ? day.cardio.flatMap((c) => {
            const activity = getCardio(c.id);
            return activity && c.minutes > 0 ? [{ activity, level: c.level, minutes: c.minutes, kmh: typeof c.kmh === 'number' && c.kmh > 0 ? c.kmh : undefined }] : [];
          })
        : undefined,
      foods: day.foods.flatMap((f, position) => {
        const food = getFood(f.id);
        return food ? [{ food, meal: f.meal, servings: f.servings, unit: f.unit, position }] : [];
      }),
      bodyWeight: day.bodyWeight,
      water: day.water,
      note: typeof day.note === 'string' && day.note.trim() ? day.note : undefined,
    });
    resolvedDays.set(day, out.get(day.date)!);
  }
  return out;
}

/** A shown day back to how it's kept, e.g. to keep the sample days. */
export function storedOf(log: DayLog, updated = Date.now()): StoredDay {
  return {
    date: log.date,
    workout: log.workout && {
      name: log.workout.name,
      trains: log.workout.trains,
      minutes: log.workout.minutes,
      exercises: log.workout.exercises.map((e) => ({ id: e.exercise.id, sets: e.sets, seconds: e.seconds })),
    },
    cardio: log.cardio?.map((c) => ({ id: c.activity.id, level: c.level, minutes: c.minutes, kmh: c.kmh })),
    foods: log.foods.map((f) => ({ id: f.food.id, meal: f.meal, servings: f.servings, unit: f.unit })),
    bodyWeight: log.bodyWeight,
    water: log.water,
    note: log.note,
    updated,
  };
}

// ---------------------------------------------------------------------------
// The backup file

/** The backup file's format; a newer app reads every older one. */
const FILE_VERSION = 1;

interface JournalFile {
  app: 'Body Atlas';
  kind: 'journal';
  version: number;
  exported: string;
  days: StoredDay[];
  /** Saved meals and the training plan, so a new phone gets them too. */
  meals?: SavedMeal[];
  plan?: PlanSettings;
  foods?: CustomFood[];
}

/** The whole journal as a backup file's text, and the file's name. */
export function exportJournal(now = new Date()): { name: string; text: string; days: number } {
  const file: JournalFile = {
    app: 'Body Atlas',
    kind: 'journal',
    version: FILE_VERSION,
    exported: now.toISOString(),
    days: [...days.values()].sort((a, b) => (a.date < b.date ? -1 : 1)),
    meals: getMeals(),
    plan: getPlanner(),
    foods: getCustomFoods(),
  };
  const stamp = now.toISOString().slice(0, 10);
  return { name: `body-atlas-journal-${stamp}.json`, text: JSON.stringify(file), days: file.days.length };
}

export type ImportResult =
  | { ok: true; added: number; replaced: number; kept: number; meals: number; plan: boolean }
  | { ok: false; reason: 'notJournal' | 'tooNew' };

const DATE = /^\d{4}-\d{2}-\d{2}$/;

/** Whether something read from a file looks like a kept day. */
function isDay(value: unknown): value is StoredDay {
  const day = value as StoredDay;
  return (
    !!day &&
    typeof day.date === 'string' &&
    DATE.test(day.date) &&
    Array.isArray(day.foods) &&
    typeof day.updated === 'number' &&
    (day.workout === undefined || Array.isArray(day.workout.exercises)) &&
    (day.cardio === undefined || Array.isArray(day.cardio))
  );
}

/**
 * Reads a backup file into the journal. Days it doesn't have are added; for a day it has, the
 * copy changed last wins, so importing the same file twice changes nothing.
 */
export function importJournal(text: string): ImportResult {
  let file: JournalFile;
  try {
    file = JSON.parse(text) as JournalFile;
  } catch {
    return { ok: false, reason: 'notJournal' };
  }
  if (file?.kind !== 'journal' || !Array.isArray(file.days)) return { ok: false, reason: 'notJournal' };
  if (typeof file.version !== 'number' || file.version > FILE_VERSION) return { ok: false, reason: 'tooNew' };

  let added = 0;
  let replaced = 0;
  let kept = 0;
  const copy = new Map(days);
  const changed: StoredDay[] = [];
  for (const day of file.days.filter(isDay)) {
    const mine = copy.get(day.date);
    if (mine && mine.updated >= day.updated) {
      kept++;
      continue;
    }
    if (mine) replaced++;
    else added++;
    copy.set(day.date, day);
    changed.push(day);
  }
  days = copy;
  emit();
  if (changed.length) writeDays(changed).catch(() => {});

  // The person's own foods first, so the days and meals that use them find them.
  if (Array.isArray(file.foods)) mergeCustomFoods(file.foods);
  const meals = Array.isArray(file.meals) ? mergeMeals(file.meals) : 0;
  // The plan comes over only to a phone that has none of its own yet.
  const takePlan = !!file.plan && Array.isArray(file.plan.sessions) && !getPlanner().sessions.length;
  if (takePlan) updatePlanner(() => file.plan!);
  return { ok: true, added, replaced, kept, meals, plan: takePlan };
}
