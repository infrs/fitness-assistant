// Water: how much is drunk each day, kept with the day in the journal (and so in its backup file),
// and the person's settings for it, kept on the phone: a daily goal and reminders through the day.

import { getDay, updateDay } from './journal';
import { foodUnitOf, useProfile, weightKgOf, type ProfileState } from './profile';
import { createStore } from './storage';

export const ML_PER_FL_OZ = 29.5735;

export interface WaterReminders {
  on: boolean;
  /** The first and last reminder of the day, on the hour. */
  from: number;
  to: number;
  /** How many reminders, spread evenly from `from` to `to`. */
  count: number;
  /** Millilitres each reminder suggests and adds; null works it out from the goal. */
  amount: number | null;
}

interface WaterSettings {
  /** Millilitres a day; null works it out from body weight. */
  goal: number | null;
  reminders: WaterReminders;
  /** The last notification response acted on, so one isn't counted again when the app reopens. */
  handled: string | null;
}

const store = createStore<WaterSettings>('water-v1', {
  goal: null,
  reminders: { on: false, from: 9, to: 21, count: 7, amount: null },
  handled: null,
});

export const loadWater = store.load;
export const getWater = store.get;
export const useWaterSettings = store.useValue;
export const useWaterLoaded = store.useLoaded;
export const updateWater = store.update;

const round = (ml: number, step: number) => Math.round(ml / step) * step;

/** About 35 ml for each kilogram, between 1.5 and 4 L, or 2 L until a weight is known. */
export function goalOf(settings: WaterSettings, profile: ProfileState): number {
  if (settings.goal) return settings.goal;
  const kg = weightKgOf(profile);
  return kg > 0 ? Math.min(4000, Math.max(1500, round(kg * 35, 250))) : 2000;
}

export function useWaterGoal(): number {
  return goalOf(useWaterSettings(), useProfile());
}

/** The hours and minutes of each reminder, evenly from the first to the last. */
export function reminderTimes(r: WaterReminders): { hour: number; minute: number }[] {
  const count = Math.max(1, r.count);
  const span = Math.max(0, r.to - r.from) * 60;
  return Array.from({ length: count }, (_, i) => {
    const at = r.from * 60 + (count === 1 ? 0 : Math.round(((span * i) / (count - 1)) / 15) * 15);
    return { hour: Math.floor(at / 60), minute: at % 60 };
  });
}

/** What each reminder suggests: the person's own amount, or the goal shared out, to 50 ml. */
export function reminderAmount(r: WaterReminders, goal: number): number {
  return r.amount ?? Math.max(50, round(goal / Math.max(1, r.count), 50));
}

/** The quick amounts to add, in millilitres: glasses and a bottle, in ml or in fl oz. */
export function quickAmounts(us: boolean): number[] {
  return us ? [8, 12, 16].map((oz) => oz * ML_PER_FL_OZ) : [150, 250, 500];
}

export const usesFlOz = (profile: ProfileState) => foodUnitOf(profile) === 'oz';

/** "250 ml", "1.5 L" or "8 fl oz". */
export function waterText(ml: number, us: boolean): string {
  if (us) return `${Math.round(ml / ML_PER_FL_OZ)} fl oz`;
  if (ml >= 1000) return `${Math.round(ml / 10) / 100} L`;
  return `${Math.round(ml)} ml`;
}

/** Adds (or, below zero, takes off) water on a day. */
export function addWater(date: string, ml: number) {
  updateDay(date, (day) => {
    const next = Math.max(0, Math.round((day.water ?? 0) + ml));
    return { water: next > 0 ? next : undefined };
  });
}

export const waterOn = (date: string) => getDay(date)?.water ?? 0;
