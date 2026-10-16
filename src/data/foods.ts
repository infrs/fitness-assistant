import { t } from '../i18n';
import { formatNumber } from './format';
import { isAffordable, isPopularFor } from './foodTags';
import raw from './foods.json';
import { NUTRIENTS_BY_KEY, type NutrientKey } from './nutrients';
import { DIET_ORDER, type Diet, type FoodGroup, type FoodsFile } from './types';

export interface Food {
  id: number;
  name: string;
  group: FoodGroup;
  diet: Diet;
  serving: { label: string; grams: number };
  kcal: number | null;
  /** Amount per 100 g; a missing key means USDA has no data (not zero). */
  per100g: Partial<Record<NutrientKey, number>>;
}

const data = raw as unknown as FoodsFile;

export const FOOD_SOURCE = data.source;

export const FOODS: readonly Food[] = data.foods.map((row) => {
  const per100g: Food['per100g'] = {};
  data.nutrients.forEach((key, i) => {
    const value = row.v[i];
    if (value !== null && value !== undefined) per100g[key] = value;
  });
  return {
    id: row.id,
    name: row.name,
    group: row.group,
    diet: row.diet,
    serving: { label: row.serving[0], grams: row.serving[1] },
    kcal: row.kcal,
    per100g,
  };
});

const FOOD_BY_ID = new Map(FOODS.map((f) => [f.id, f]));

export function getFood(id: number): Food | undefined {
  return FOOD_BY_ID.get(id);
}

/** "1 cup (243 g)", or just "170 g" when the serving is already given in grams. */
export function servingText(food: Food): string {
  const { label, grams } = food.serving;
  return /^[\d.]+ g$/.test(label) ? t(label) : `${t(label)} (${formatNumber(grams)} ${t('g')})`;
}

/** True when a food is suitable for someone following `diet`. */
export function fitsDiet(food: Food, diet: Diet): boolean {
  return DIET_ORDER.indexOf(food.diet) <= DIET_ORDER.indexOf(diet);
}

export interface RankOptions {
  diet?: Diet;
  /** Rank by a typical serving (default) or per 100 g. */
  basis?: 'serving' | '100g';
  /** The day's amount the percentages are of; the nutrient's Daily Value by default. */
  daily?: number;
  /** Only foods that usually cost little per serving. */
  affordable?: boolean;
  /** Only the foods people most often eat to get this nutrient. */
  popular?: boolean;
}

export interface RankedFood {
  food: Food;
  /** Amount of the nutrient in the chosen basis, in the nutrient's unit. */
  amount: number;
  /** Share of the day's amount (1 = 100%), when there is one. */
  dvFraction?: number;
}

export function rankFoods(nutrient: NutrientKey, options: RankOptions = {}): RankedFood[] {
  const {
    diet = 'omnivore',
    basis = 'serving',
    daily = NUTRIENTS_BY_KEY[nutrient].dv,
    affordable = false,
    popular = false,
  } = options;
  const ranked: RankedFood[] = [];
  for (const food of FOODS) {
    const per100g = food.per100g[nutrient];
    if (per100g === undefined || per100g <= 0) continue;
    if (!fitsDiet(food, diet)) continue;
    if ((affordable && !isAffordable(food)) || (popular && !isPopularFor(food, nutrient))) continue;
    const amount = basis === 'serving' ? (per100g * food.serving.grams) / 100 : per100g;
    ranked.push({ food, amount, dvFraction: daily ? amount / daily : undefined });
  }
  return ranked.sort((a, b) => b.amount - a.amount);
}
