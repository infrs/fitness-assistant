// The body details the macro calculator remembers, kept on the device just as they were typed.

import { useMemo } from 'react';
import {
  BODY_LIMITS,
  CM_PER_INCH,
  isMacroKey,
  KG_PER_POUND,
  macroTargets,
  type Activity,
  type Body,
  type Goal,
  type MacroTargets,
  type Sex,
} from './data/macros';
import type { NutrientDef } from './data/nutrients';
import { createStore } from './storage';

export type Units = 'metric' | 'us';

export interface ProfileState {
  units: Units;
  sex: Sex | null;
  /** Numbers as typed, so a half-typed one stays as it is. */
  age: string;
  heightCm: string;
  heightFt: string;
  heightIn: string;
  /** In kg or lb, by `units`. */
  weight: string;
  activity: Activity | null;
  goal: Goal;
}

const store = createStore<ProfileState>('profile-v1', {
  units: 'metric',
  sex: null,
  age: '',
  heightCm: '',
  heightFt: '',
  heightIn: '',
  weight: '',
  activity: null,
  goal: 'maintain',
});

export const loadProfile = store.load;
export const updateProfile = store.update;

export function useProfile(): ProfileState {
  return store.useValue();
}

export function useProfileLoaded(): boolean {
  return store.useLoaded();
}

/** A typed number, accepting a decimal comma; NaN when there's nothing. */
function parse(text: string): number {
  return text.trim() ? Number(text.replace(',', '.')) : NaN;
}

export function heightCmOf(profile: ProfileState): number {
  if (profile.units === 'metric') return parse(profile.heightCm);
  const inches = parse(profile.heightFt) * 12 + (parse(profile.heightIn) || 0);
  return inches * CM_PER_INCH;
}

export function weightKgOf(profile: ProfileState): number {
  const weight = parse(profile.weight);
  return profile.units === 'metric' ? weight : weight * KG_PER_POUND;
}

export function ageOf(profile: ProfileState): number {
  return parse(profile.age);
}

/** Whether a value is in the calculator's range; NaN (nothing typed yet) counts as fine. */
export function inRange(value: number, limits: { min: number; max: number }): boolean {
  return Number.isNaN(value) || (value >= limits.min && value <= limits.max);
}

/** The body the details describe, or null while something is missing or out of range. */
export function bodyOf(profile: ProfileState): Body | null {
  const age = ageOf(profile);
  const heightCm = heightCmOf(profile);
  const weightKg = weightKgOf(profile);
  if (!profile.sex || !profile.activity) return null;
  if ([age, heightCm, weightKg].some(Number.isNaN)) return null;
  if (!inRange(age, BODY_LIMITS.age) || !inRange(heightCm, BODY_LIMITS.heightCm) || !inRange(weightKg, BODY_LIMITS.weightKg)) {
    return null;
  }
  return { sex: profile.sex, age, heightCm, weightKg, activity: profile.activity, goal: profile.goal };
}

/** The user's daily targets, or null until the calculator is filled in. */
export function useMacroTargets(): MacroTargets | null {
  const profile = useProfile();
  return useMemo(() => {
    const body = bodyOf(profile);
    return body ? macroTargets(body) : null;
  }, [profile]);
}

/**
 * A day's worth of a nutrient for this user: their own protein, carbs, fat and fiber once the
 * macro calculator is filled in, otherwise the Daily Value.
 */
export function dailyAmountOf(def: NutrientDef, targets: MacroTargets | null): number | undefined {
  return targets && isMacroKey(def.key) ? targets.grams[def.key] : def.dv;
}

/** Switches units, converting what's been typed so nothing has to be entered again. */
export function setUnits(units: Units) {
  updateProfile((current) => {
    if (current.units === units) return {};
    const heightCm = heightCmOf(current);
    const weightKg = weightKgOf(current);
    const text = (value: number, decimals = 0) => (Number.isNaN(value) ? '' : String(Number(value.toFixed(decimals))));
    if (units === 'us') {
      const inches = heightCm / CM_PER_INCH;
      const feet = Math.floor(Math.round(inches) / 12);
      return {
        units,
        heightFt: text(Number.isNaN(inches) ? NaN : feet),
        heightIn: text(Number.isNaN(inches) ? NaN : Math.round(inches) - feet * 12),
        weight: text(weightKg / KG_PER_POUND),
      };
    }
    return { units, heightCm: text(heightCm), weight: text(weightKg, 1) };
  });
}
