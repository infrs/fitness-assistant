import { getLanguage, t, type Language } from '../i18n';
import type { NutrientUnit } from './nutrients';
import type { Diet, FoodGroup } from './types';

/** Thousands and decimal separators by language: "1,250.5" in English, "1.250,5" in German. */
const SEPARATORS: Record<Language, { thousands: string; decimal: string }> = {
  en: { thousands: ',', decimal: '.' },
  ar: { thousands: ',', decimal: '.' },
  ja: { thousands: ',', decimal: '.' },
  es: { thousands: '.', decimal: ',' },
  pt: { thousands: '.', decimal: ',' },
  de: { thousands: '.', decimal: ',' },
  // A narrow no-break space, so the number never splits across lines.
  fr: { thousands: ' ', decimal: ',' },
};

/**
 * A number rounded to at most `decimals` places, without trailing zeros, with the language's
 * separators. Written out rather than using toLocaleString, which on Android sets up a new number
 * formatter in Java on every call and made long lists slow to redraw.
 */
function withCommas(value: number, decimals: number): string {
  const { thousands, decimal } = SEPARATORS[getLanguage()];
  const [whole, fraction = ''] = value.toFixed(decimals).split('.');
  const digits = fraction.replace(/0+$/, '');
  return whole.replace(/\B(?=(\d{3})+$)/g, thousands) + (digits ? `${decimal}${digits}` : '');
}

/** "12.3", "0.45", "1,250": about three significant digits, no trailing zeros. */
export function formatNumber(value: number): string {
  if (value === 0) return '0';
  const abs = Math.abs(value);
  const decimals = abs >= 100 ? 0 : abs >= 10 ? 1 : abs >= 1 ? 2 : 3;
  return withCommas(value, decimals);
}

export function formatAmount(value: number, unit: NutrientUnit): string {
  return `${formatNumber(value)} ${t(unit)}`;
}

/** Share of the Daily Value as a whole-number percentage, e.g. "45%". */
export function formatPercent(fraction: number): string {
  const percent = fraction * 100;
  // French and German put a space before the percent sign.
  const sign = getLanguage() === 'fr' || getLanguage() === 'de' ? ' %' : '%';
  if (percent > 0 && percent < 1) return `<1${sign}`;
  return `${withCommas(Math.round(percent), 0)}${sign}`;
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
  meals: 'Meals & fast food',
  other: 'Other',
};

export const DIET_LABELS: Record<Diet, string> = {
  vegan: 'Vegan',
  vegetarian: 'Vegetarian',
  pescatarian: 'Pescatarian',
  omnivore: 'Contains meat',
};

/**
 * A nutrient's name split from the longer one in brackets, so each can have a line of its own:
 * "Vitamin B5 (Pantothenic acid)" is "Vitamin B5" and "Pantothenic acid".
 */
export function splitName(full: string): { name: string; alias: string | null } {
  const match = full.match(/^(.*?)\s*[(（](.*)[)）]$/);
  return match ? { name: match[1], alias: match[2] } : { name: full, alias: null };
}
