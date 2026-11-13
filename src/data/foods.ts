import { customFoodById } from '../customFoods';
import { t } from '../i18n';
import { withDerived } from './derivedNutrients';
import { formatNumber } from './format';
import { isAffordable, isLowInSaltSugarFat, isPopularFor } from './foodTags';
import raw from './foods.json';
import { NUTRIENTS_BY_KEY, type NutrientKey } from './nutrients';
import { proteinQuality } from './proteinQuality';
import { DIET_ORDER, type Diet, type FoodGroup, type FoodsFile } from './types';

export interface Food {
  id: number;
  name: string;
  /** Other names it goes by, in English, for search. */
  aka?: string;
  /** Worked out from a typical recipe of USDA foods rather than measured by USDA. */
  recipe?: true;
  group: FoodGroup;
  diet: Diet;
  serving: { label: string; grams: number };
  kcal: number | null;
  /** Amount per 100 g; a missing key means USDA has no data (not zero). */
  per100g: Partial<Record<NutrientKey, number>>;
  /** Per 100 g, amino acids USDA left out or got wrong, estimated from other cuts; only for judging the protein. */
  aminoEstimates?: Partial<Record<NutrientKey, number>>;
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
    aka: row.aka,
    recipe: row.recipe,
    group: row.group,
    diet: row.diet,
    serving: { label: row.serving[0], grams: row.serving[1] },
    kcal: row.kcal,
    per100g: withDerived(per100g),
    aminoEstimates: row.aminoEstimates,
  };
});

const FOOD_BY_ID = new Map(FOODS.map((f) => [f.id, f]));

/** A food by id: USDA's, or one the person added (negative ids). */
export function getFood(id: number): Food | undefined {
  return FOOD_BY_ID.get(id) ?? customFoodById(id);
}

/** "1 cup (243 g)", or just "170 g" when the serving is already given in grams. */
/** Grams in an ounce. */
export const GRAMS_PER_OUNCE = 28.3495;

/** A weight of food in the settings' unit: "234 g", or "8.3 oz" for someone who weighs food in ounces. */
export function weightText(grams: number, unit: 'g' | 'oz' = 'g'): string {
  return unit === 'oz' ? `${formatNumber(Math.round((grams / GRAMS_PER_OUNCE) * 10) / 10)} ${t('oz')}` : `${formatNumber(Math.round(grams))} ${t('g')}`;
}

/** A food's serving, "1 cup (234 g)", its weight in the settings' unit: "1 cup (8.3 oz)". */
export function servingText(food: Food, unit: 'g' | 'oz' = 'g'): string {
  const { label, grams } = food.serving;
  // A serving that's only a weight ("100 g") is said in the unit alone.
  if (/^[\d.]+ g$/.test(label)) return unit === 'oz' ? weightText(grams, unit) : t(label);
  return `${t(label)} (${weightText(grams, unit)})`;
}

/** True when a food is suitable for someone following `diet`. */
export function fitsDiet(food: Food, diet: Diet): boolean {
  return DIET_ORDER.indexOf(food.diet) <= DIET_ORDER.indexOf(diet);
}

/** What the amounts are of: a typical serving, 100 g, or 100 kcal (the most for the calories). */
export type RankBasis = 'serving' | '100g' | '100kcal';

export interface RankOptions {
  diet?: Diet;
  /** A typical serving by default. */
  basis?: RankBasis;
  /** The day's amount the percentages are of; the nutrient's Daily Value by default. */
  daily?: number;
  /** Only foods that usually cost little per serving. */
  affordable?: boolean;
  /** Only the foods people most often eat to get this nutrient. */
  popular?: boolean;
  /** Only foods not high in salt, sugar or saturated fat. */
  lowSaltSugarFat?: boolean;
  /** Only foods whose protein is complete. */
  completeProtein?: boolean;
}

/** Below this, there's too little energy for amounts per 100 kcal to mean much (black coffee would top the potassium list). */
const MIN_KCAL_PER_100G = 10;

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
    lowSaltSugarFat = false,
    completeProtein = false,
  } = options;
  const ranked: RankedFood[] = [];
  for (const food of FOODS) {
    // Meals are for logging what was eaten: a plate of biryani isn't a source to seek out.
    if (food.group === 'meals') continue;
    const per100g = food.per100g[nutrient];
    if (per100g === undefined || per100g <= 0) continue;
    if (!fitsDiet(food, diet)) continue;
    if ((affordable && !isAffordable(food)) || (popular && !isPopularFor(food, nutrient))) continue;
    if ((lowSaltSugarFat && !isLowInSaltSugarFat(food)) || (completeProtein && !proteinQuality(food)?.complete)) continue;
    let amount: number;
    if (basis === '100kcal') {
      if (food.kcal === null || food.kcal < MIN_KCAL_PER_100G) continue;
      amount = (per100g / food.kcal) * 100;
    } else {
      amount = basis === 'serving' ? (per100g * food.serving.grams) / 100 : per100g;
    }
    ranked.push({ food, amount, dvFraction: daily ? amount / daily : undefined });
  }
  return ranked.sort((a, b) => b.amount - a.amount);
}
