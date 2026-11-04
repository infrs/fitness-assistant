// What a day's food did for the body: each food's nutrients, as a share of a day's needs, linked
// to the body areas that rely on them (bodyMap.ts). The links and their wording come from the
// same well-established roles the 3D body uses; nutrients *support normal function* only.

import { BODY_AREAS, type BodyArea } from './bodyMap';
import type { Food } from './foods';
import { NUTRIENTS_BY_KEY, type NutrientKey } from './nutrients';

export type Meal = 'breakfast' | 'lunch' | 'dinner' | 'snacks';

export const MEALS: readonly { value: Meal; label: string }[] = [
  { value: 'breakfast', label: 'Breakfast' },
  { value: 'lunch', label: 'Lunch' },
  { value: 'dinner', label: 'Dinner' },
  { value: 'snacks', label: 'Snacks' },
];

/** The unit an amount was given in; it's kept as servings whatever the unit. */
export type AmountUnit = 'serving' | 'g' | 'oz';

export interface LoggedFood {
  food: Food;
  meal: Meal;
  /** How many of the food's household servings. */
  servings: number;
  unit?: AmountUnit;
  /** Where it is in its day's list in the journal, to change or remove it. */
  position?: number;
}

/** A share of a day's needs worth naming: a food giving less than this isn't said to have helped. */
const WORTH = 0.15;

/** Grams eaten. */
export const gramsOf = (entry: LoggedFood) => entry.food.serving.grams * entry.servings;

export function kcalOf(entry: LoggedFood): number {
  return entry.food.kcal === null ? 0 : (entry.food.kcal * gramsOf(entry)) / 100;
}

export function amountOf(entry: LoggedFood, key: NutrientKey): number {
  return ((entry.food.per100g[key] ?? 0) * gramsOf(entry)) / 100;
}

/** The share of a day's Daily Value; 0 for nutrients with none, or ones that are limits. */
export function shareOf(entry: LoggedFood, key: NutrientKey): number {
  const def = NUTRIENTS_BY_KEY[key];
  if (!def?.dv || def.limit) return 0;
  return amountOf(entry, key) / def.dv;
}

export interface Help {
  area: BodyArea;
  key: NutrientKey;
  why: string;
  /** The share of a day's needs, from this food or from the whole day. */
  share: number;
}

/** The areas one food helped, by the nutrient it gave most of for each, best first. */
export function helpsOf(entry: LoggedFood): Help[] {
  const helps: Help[] = [];
  for (const area of BODY_AREAS) {
    let best: Help | null = null;
    for (const need of area.nutrients) {
      const share = shareOf(entry, need.key);
      if (share >= WORTH && (!best || share > best.share)) best = { area, key: need.key, why: need.why, share };
    }
    if (best) helps.push(best);
  }
  return helps.sort((a, b) => b.share - a.share);
}

export interface AreaReport {
  area: BodyArea;
  /** The area's nutrients the day gave a worthwhile share of, best first, with the foods they came from. */
  nutrients: { key: NutrientKey; why: string; share: number; foods: Food[] }[];
}

/** What the whole day fed, area by area, the best-fed first. */
export function dayReport(entries: LoggedFood[]): AreaReport[] {
  const reports: AreaReport[] = [];
  for (const area of BODY_AREAS) {
    const nutrients: AreaReport['nutrients'] = [];
    for (const need of area.nutrients) {
      const givers = entries.filter((e) => shareOf(e, need.key) >= WORTH / 2);
      const share = entries.reduce((sum, e) => sum + shareOf(e, need.key), 0);
      if (share >= WORTH * 2 && givers.length) {
        const foods = [...new Set(givers.sort((a, b) => shareOf(b, need.key) - shareOf(a, need.key)).map((e) => e.food))];
        nutrients.push({ key: need.key, why: need.why, share, foods });
      }
    }
    if (nutrients.length) reports.push({ area, nutrients: nutrients.sort((a, b) => b.share - a.share) });
  }
  const best = (r: AreaReport) => r.nutrients.reduce((sum, n) => sum + Math.min(n.share, 1), 0);
  return reports.sort((a, b) => best(b) - best(a));
}

/** Calories and grams of protein, carbs and fat. */
export function totalsOf(entries: LoggedFood[]) {
  return {
    kcal: entries.reduce((sum, e) => sum + kcalOf(e), 0),
    protein: entries.reduce((sum, e) => sum + amountOf(e, 'protein'), 0),
    carbs: entries.reduce((sum, e) => sum + amountOf(e, 'carbs'), 0),
    fat: entries.reduce((sum, e) => sum + amountOf(e, 'fat'), 0),
    fiber: entries.reduce((sum, e) => sum + amountOf(e, 'fiber'), 0),
  };
}
