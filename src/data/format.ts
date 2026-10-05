import type { NutrientUnit } from './nutrients';
import type { Diet, FoodGroup } from './types';

/** "12.3", "0.45", "1,250": about three significant digits, no trailing zeros. */
export function formatNumber(value: number): string {
  if (value === 0) return '0';
  const abs = Math.abs(value);
  const decimals = abs >= 100 ? 0 : abs >= 10 ? 1 : abs >= 1 ? 2 : 3;
  return Number(value.toFixed(decimals)).toLocaleString('en-US', { maximumFractionDigits: decimals });
}

export function formatAmount(value: number, unit: NutrientUnit): string {
  return `${formatNumber(value)} ${unit}`;
}

/** Share of the Daily Value as a whole-number percentage, e.g. "45%". */
export function formatPercent(fraction: number): string {
  const percent = fraction * 100;
  if (percent > 0 && percent < 1) return '<1%';
  return `${Math.round(percent).toLocaleString('en-US')}%`;
}

export const FOOD_GROUP_LABELS: Record<FoodGroup, string> = {
  vegetables: 'Vegetables',
  fruits: 'Fruits',
  legumes: 'Beans & legumes',
  nutsSeeds: 'Nuts & seeds',
  grains: 'Grains',
  dairyEggs: 'Dairy & eggs',
  meat: 'Meat',
  poultry: 'Poultry',
  seafood: 'Fish & seafood',
  herbsSpices: 'Herbs & spices',
  fatsOils: 'Fats & oils',
  snacksSweets: 'Snacks & sweets',
  drinks: 'Drinks',
  condiments: 'Sauces & condiments',
  other: 'Other',
};

export const DIET_LABELS: Record<Diet, string> = {
  vegan: 'Vegan',
  vegetarian: 'Vegetarian',
  pescatarian: 'Pescatarian',
  omnivore: 'Contains meat',
};
