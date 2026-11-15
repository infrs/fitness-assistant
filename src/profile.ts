// The person's settings and body details, kept on the device just as they were typed: the units
// and sex picked in the settings menu next to the language, and the macro calculator's details.

import type { BurnPerson } from './data/burn';
import { targetOf, type Person, type Target } from './data/dailyTargets';
import {
  BODY_LIMITS,
  CM_PER_INCH,
  isMacroKey,
  KCAL_PER_GRAM,
  KCAL_PER_KG,
  KG_PER_POUND,
  macroTargets,
  type Activity,
  type Body,
  type Goal,
  type MacroKey,
  type MacroTargets,
  type Sex,
} from './data/macros';
import type { NutrientDef, NutrientKey } from './data/nutrients';
import { createStore } from './storage';

/** Body weight (and the weights in the journal) in kilograms ('metric') or pounds ('us'). */
export type Units = 'metric' | 'us';
export type HeightUnit = 'cm' | 'ftin';
export type FoodUnit = 'g' | 'oz';
/** Distances and speeds: kilometres (km/h) or miles (mph). */
export type DistanceUnit = 'km' | 'mi';

export interface ProfileState {
  units: Units;
  /** Unset in details saved before it had its own setting: then it follows `units`. */
  heightUnit?: HeightUnit;
  /** Unset in details saved before it had its own setting: then it follows `units`. */
  foodUnit?: FoodUnit;
  /** Unset in details saved before it had its own setting: then it follows `units`. */
  distanceUnit?: DistanceUnit;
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
  /** Kilograms a week to lose or gain, as picked; unset takes the goal's starting pace. */
  pace?: number;
  /** The weight aimed for, as typed, in kg or lb by `units`; empty when none. */
  targetWeight?: string;
  /** The user's own calories a day, as typed; empty follows the calculator. */
  customKcal?: string;
  /** The user's own split of the calories in percent, as typed; unset follows the calculator. */
  customSplit?: MacroSplitText | null;
  /** The user's own daily needs by nutrient, as typed in each one's unit; a missing one follows the calculator. */
  customNeeds?: Partial<Record<NutrientKey, string>>;
}

export type SplitKey = Exclude<MacroKey, 'fiber'>;
export type MacroSplitText = Record<SplitKey, string>;
export const SPLIT_KEYS: readonly SplitKey[] = ['protein', 'carbs', 'fat'];

/** What can be typed as your own calories a day. */
export const KCAL_LIMITS = { min: 800, max: 8000 } as const;

/** The split until the calculator has worked one out: in the middle of the healthy ranges. */
const DEFAULT_SPLIT: Record<SplitKey, number> = { protein: 20, carbs: 50, fat: 30 };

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
export const getProfile = store.get;
export const updateProfile = store.update;

/** The whole profile: the screen draws again on any change to it. Prefer useProfileSelect. */
export function useProfile(): ProfileState {
  return store.useValue();
}

/**
 * A part of the profile (the units, the sex): the screen draws again only when that part changes.
 * Picking the pace on the calculator redrew every screen that showed a weight, a unit or a need,
 * the tabs kept drawn out of sight too, and the app's root, which made each tap lag.
 */
export const useProfileSelect = store.useSelect;

/**
 * `of` as a selector that keeps giving the very same object while what it works out comes to the
 * same (compared as JSON), so the screens using it don't draw again for a change to something else.
 */
function stableOf<T>(of: (profile: ProfileState) => T): (profile: ProfileState) => T {
  let lastProfile: ProfileState | undefined;
  let last: T;
  let lastKey: string | undefined;
  return (profile) => {
    if (profile === lastProfile) return last;
    lastProfile = profile;
    const next = of(profile);
    const key = JSON.stringify(next) ?? 'null';
    if (key !== lastKey) {
      lastKey = key;
      last = next;
    }
    return last;
  };
}

/**
 * The sex the 3D body is shown as: the one picked in the settings, else male, as the model's body
 * is. A woman's body has the female organs and genitals in place of the male ones.
 */
export function useBodySex(): Sex {
  return store.useSelect(bodySexOf);
}
const bodySexOf = (profile: ProfileState): Sex => profile.sex ?? 'male';

export function useProfileLoaded(): boolean {
  return store.useLoaded();
}

export const heightUnitOf = (profile: ProfileState): HeightUnit => profile.heightUnit ?? (profile.units === 'us' ? 'ftin' : 'cm');
export const foodUnitOf = (profile: ProfileState): FoodUnit => profile.foodUnit ?? (profile.units === 'us' ? 'oz' : 'g');
export const distanceUnitOf = (profile: ProfileState): DistanceUnit => profile.distanceUnit ?? (profile.units === 'us' ? 'mi' : 'km');

/** Kilometres or miles, for cardio's distances and speeds. */
export function useDistanceUnit(): DistanceUnit {
  return store.useSelect(distanceUnitOf);
}

export function setDistanceUnit(distanceUnit: DistanceUnit) {
  updateProfile(() => ({ distanceUnit }));
}

/** Grams or ounces, for food amounts. */
export function useFoodUnit(): FoodUnit {
  return store.useSelect(foodUnitOf);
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

/** The weight aimed for, in kg; NaN when none is typed. */
export function targetWeightKgOf(profile: ProfileState): number {
  const weight = parse(profile.targetWeight ?? '');
  return profile.units === 'metric' ? weight : weight * KG_PER_POUND;
}

export function ageOf(profile: ProfileState): number {
  return parse(profile.age);
}

/** What calories burned are worked out from (see data/burn.ts). */
export function burnPersonOf(profile: ProfileState): BurnPerson {
  return { kg: weightKgOf(profile), sex: profile.sex, age: ageOf(profile), heightCm: heightCmOf(profile) };
}

export function useBurnPerson(): BurnPerson {
  return store.useSelect(stableBurnPerson);
}
const stableBurnPerson = stableOf(burnPersonOf);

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
  return { sex: profile.sex, age, heightCm, weightKg, activity: profile.activity, goal: profile.goal, paceKg: profile.pace };
}

/** The daily targets, with what the user set by hand in place of the calculator's. */
export interface DailyTargets extends MacroTargets {
  /** The calculator's own targets, or null until it's filled in. */
  calculated: MacroTargets | null;
  ownKcal: boolean;
  ownSplit: boolean;
  /** Percent of the calories from each, adding up to 100. */
  split: Record<SplitKey, number>;
}

/** The user's own calories, or null while there are none or they're out of range. */
export function ownKcalOf(profile: ProfileState): number | null {
  const kcal = parse(profile.customKcal ?? '');
  return Number.isNaN(kcal) || !inRange(kcal, KCAL_LIMITS) ? null : kcal;
}

/** The total of a typed split, NaN while a part is left empty. */
export function splitTotalOf(split: MacroSplitText): number {
  return SPLIT_KEYS.reduce((sum, key) => sum + parse(split[key]), 0);
}

/** The user's own split, or null while there's none or it doesn't add up to 100%. */
export function ownSplitOf(profile: ProfileState): Record<SplitKey, number> | null {
  const split = profile.customSplit;
  if (!split || Math.abs(splitTotalOf(split) - 100) > 0.01) return null;
  return { protein: parse(split.protein), carbs: parse(split.carbs), fat: parse(split.fat) };
}

/** The user's own needs that are set to a number above nothing. */
export function ownNeedsOf(profile: ProfileState): Partial<Record<NutrientKey, number>> {
  const needs: Partial<Record<NutrientKey, number>> = {};
  for (const [key, text] of Object.entries(profile.customNeeds ?? {})) {
    const amount = parse(text ?? '');
    if (amount > 0) needs[key as NutrientKey] = amount;
  }
  return needs;
}

/** Each part's share of the calories in the calculator's targets, in percent. */
export function splitOf(targets: MacroTargets): Record<SplitKey, number> {
  const kcal = (key: SplitKey) => targets.grams[key] * KCAL_PER_GRAM[key];
  const total = kcal('protein') + kcal('carbs') + kcal('fat');
  return { protein: (kcal('protein') / total) * 100, carbs: (kcal('carbs') / total) * 100, fat: (kcal('fat') / total) * 100 };
}

/**
 * The calories and macros a day: the calculator's, with the user's own calories, split and fiber
 * in their place where set. Null while there's neither the calculator nor calories of their own.
 */
export function dailyTargetsOf(profile: ProfileState): DailyTargets | null {
  const body = bodyOf(profile);
  const calculated = body ? macroTargets(body) : null;
  const ownKcal = ownKcalOf(profile);
  const ownSplit = ownSplitOf(profile);
  const ownFiber = ownNeedsOf(profile).fiber;
  const kcal = ownKcal ?? calculated?.kcal;
  if (kcal === undefined) return null;

  const split = ownSplit ?? (calculated ? splitOf(calculated) : DEFAULT_SPLIT);
  const grams =
    calculated && ownKcal === null && !ownSplit
      ? { ...calculated.grams }
      : {
          protein: Math.round((kcal * split.protein) / 100 / KCAL_PER_GRAM.protein),
          carbs: Math.round((kcal * split.carbs) / 100 / KCAL_PER_GRAM.carbs),
          fat: Math.round((kcal * split.fat) / 100 / KCAL_PER_GRAM.fat),
          // 14 g per 1,000 kcal, as the calculator works it out.
          fiber: Math.round((kcal / 1000) * 14),
        };
  if (ownFiber) grams.fiber = Math.round(ownFiber * 10) / 10;
  const weightKg = personOf(profile).weightKg;

  return {
    calculated,
    ownKcal: ownKcal !== null,
    ownSplit: ownSplit !== null,
    split,
    kcal: Math.round(kcal),
    bmr: calculated?.bmr ?? NaN,
    maintenance: calculated?.maintenance ?? Math.round(kcal),
    // With calories of their own, the pace is what they come to against the calculator's steady weight.
    paceKg: ownKcal !== null && calculated ? ((kcal - calculated.maintenance) * 7) / KCAL_PER_KG : (calculated?.paceKg ?? 0),
    paceHeld: ownKcal === null && !!calculated?.paceHeld,
    grams,
    proteinPerKg: weightKg ? Math.round((grams.protein / weightKg) * 10) / 10 : NaN,
    bmi: calculated?.bmi ?? NaN,
  };
}

/** The user's daily targets, or null until the calculator is filled in or their own calories are set. */
export function useMacroTargets(): DailyTargets | null {
  return store.useSelect(stableTargets);
}
const stableTargets = stableOf(dailyTargetsOf);

/**
 * The profile but the pace: for the details form, which the pace picker under it changes no part
 * of, so picking a pace draws the picker and the results, not the whole form again.
 */
export function useProfileDetails(): ProfileState {
  return store.useSelect(stableDetails);
}
const stableDetails = stableOf((profile: ProfileState): ProfileState => ({ ...profile, pace: undefined }));

/** Whether there are daily targets yet, for a screen that only shows something different until there are. */
export function useHasTargets(): boolean {
  return store.useSelect(hasTargetsOf);
}
const hasTargetsOf = (profile: ProfileState) => stableTargets(profile) !== null;

/** The calories a day the targets come to, or null: for a screen that shows only that. */
export function useTargetKcal(): number | null {
  return store.useSelect(targetKcalOf);
}
const targetKcalOf = (profile: ProfileState) => stableTargets(profile)?.kcal ?? null;

/**
 * A nutrient's day for this user, as dailyTargetOf works it out, but heard of only when it changes:
 * a list of every nutrient no longer draws each row again when the calories change (only protein,
 * carbs, fiber and fat follow them).
 */
export function useDailyTarget(def: NutrientDef): Target | null {
  const grams = store.useSelect((profile) => (isMacroKey(def.key) ? (stableTargets(profile)?.grams[def.key] ?? null) : null));
  const person = usePerson();
  return grams !== null ? { amount: grams, limit: false } : targetOf(def, person);
}

/** What the daily needs of vitamins, minerals and the rest depend on, as far as it's known, and the user's own. */
export function personOf(profile: ProfileState): Person {
  const age = ageOf(profile);
  const weightKg = weightKgOf(profile);
  return {
    sex: profile.sex,
    age: inRange(age, BODY_LIMITS.age) && !Number.isNaN(age) ? age : null,
    weightKg: inRange(weightKg, BODY_LIMITS.weightKg) && !Number.isNaN(weightKg) ? weightKg : null,
    custom: ownNeedsOf(profile),
  };
}

export function usePerson(): Person {
  return store.useSelect(stablePerson);
}
const stablePerson = stableOf(personOf);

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
    const keep = { heightUnit: heightUnitOf(current), foodUnit: foodUnitOf(current), distanceUnit: distanceUnitOf(current) };
    const weightKg = weightKgOf(current);
    const targetKg = targetWeightKgOf(current);
    const shown = (kg: number) => (units === 'us' ? text(kg / KG_PER_POUND) : text(kg, 1));
    return { ...keep, units, weight: shown(weightKg), targetWeight: shown(targetKg) };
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

/** Sets the user's own need of a nutrient, as typed; empty goes back to the worked-out one. */
export function setOwnNeed(key: NutrientKey, text: string) {
  updateProfile((current) => {
    const needs = { ...current.customNeeds };
    if (text) needs[key] = text;
    else delete needs[key];
    return { customNeeds: needs };
  });
}

export function setSex(sex: Sex) {
  updateProfile(() => ({ sex }));
}
