// The person's settings and body details, kept on the device just as they were typed: the units
// and sex picked in the settings menu next to the language, and the macro calculator's details.

import { useMemo } from 'react';
import { targetOf, type Person, type Target } from './data/dailyTargets';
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

/** Body weight (and the weights in the journal) in kilograms ('metric') or pounds ('us'). */
export type Units = 'metric' | 'us';
export type HeightUnit = 'cm' | 'ftin';
export type FoodUnit = 'g' | 'oz';

export interface ProfileState {
  units: Units;
  /** Unset in details saved before it had its own setting: then it follows `units`. */
  heightUnit?: HeightUnit;
  /** Unset in details saved before it had its own setting: then it follows `units`. */
  foodUnit?: FoodUnit;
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

export const heightUnitOf = (profile: ProfileState): HeightUnit => profile.heightUnit ?? (profile.units === 'us' ? 'ftin' : 'cm');
export const foodUnitOf = (profile: ProfileState): FoodUnit => profile.foodUnit ?? (profile.units === 'us' ? 'oz' : 'g');

/** Grams or ounces, for food amounts. */
export function useFoodUnit(): FoodUnit {
  return foodUnitOf(useProfile());
}

/** A typed number, accepting a decimal comma; NaN when there's nothing. */
function parse(text: string): number {
  return text.trim() ? Number(text.replace(',', '.')) : NaN;
}

export function heightCmOf(profile: ProfileState): number {
  if (heightUnitOf(profile) === 'cm') return parse(profile.heightCm);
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

/** What the daily needs of vitamins, minerals and the rest depend on, as far as it's known. */
export function personOf(profile: ProfileState): Person {
  const age = ageOf(profile);
  const weightKg = weightKgOf(profile);
  return {
    sex: profile.sex,
    age: inRange(age, BODY_LIMITS.age) && !Number.isNaN(age) ? age : null,
    weightKg: inRange(weightKg, BODY_LIMITS.weightKg) && !Number.isNaN(weightKg) ? weightKg : null,
  };
}

export function usePerson(): Person {
  const profile = useProfile();
  return useMemo(() => personOf(profile), [profile]);
}

/**
 * A day's worth of a nutrient for this user: their own protein, carbs, fat and fiber once the
 * macro calculator is filled in, and for the rest the need for their age and sex (see
 * data/dailyTargets.ts), or the Daily Value until those are set.
 */
export function dailyTargetOf(def: NutrientDef, targets: MacroTargets | null, person: Person): Target | null {
  if (targets && isMacroKey(def.key)) return { amount: targets.grams[def.key], limit: false };
  return targetOf(def, person);
}

/** The amount of `dailyTargetOf`, for the screens that only need the number. */
export function dailyAmountOf(def: NutrientDef, targets: MacroTargets | null, person: Person): number | undefined {
  return dailyTargetOf(def, targets, person)?.amount;
}

const text = (value: number, decimals = 0) => (Number.isNaN(value) ? '' : String(Number(value.toFixed(decimals))));

/** Switches body weight between kg and lb, converting what's been typed. */
export function setUnits(units: Units) {
  updateProfile((current) => {
    if (current.units === units) return {};
    // Height and food amounts keep what they followed until now.
    const keep = { heightUnit: heightUnitOf(current), foodUnit: foodUnitOf(current) };
    const weightKg = weightKgOf(current);
    return { ...keep, units, weight: units === 'us' ? text(weightKg / KG_PER_POUND) : text(weightKg, 1) };
  });
}

/** Switches height between cm and feet and inches, converting what's been typed. */
export function setHeightUnit(heightUnit: HeightUnit) {
  updateProfile((current) => {
    if (heightUnitOf(current) === heightUnit) return {};
    const heightCm = heightCmOf(current);
    if (heightUnit === 'ftin') {
      const inches = heightCm / CM_PER_INCH;
      const feet = Math.floor(Math.round(inches) / 12);
      return {
        heightUnit,
        heightFt: text(Number.isNaN(inches) ? NaN : feet),
        heightIn: text(Number.isNaN(inches) ? NaN : Math.round(inches) - feet * 12),
      };
    }
    return { heightUnit, heightCm: text(heightCm) };
  });
}

export function setFoodUnit(foodUnit: FoodUnit) {
  updateProfile(() => ({ foodUnit }));
}

export function setSex(sex: Sex) {
  updateProfile(() => ({ sex }));
}
