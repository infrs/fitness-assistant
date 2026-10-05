import { FOOD_GROUP_LABELS } from './format';
import { FOODS, type Food } from './foods';
import { NUTRIENTS, type NutrientDef } from './nutrients';

/** Lower case without accents, so "creme" finds "crème". */
function normalize(text: string): string {
  return text.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}

function wordsOf(query: string): string[] {
  return normalize(query).split(/\s+/).filter(Boolean);
}

const FOOD_INDEX = FOODS.map((food) => ({
  food,
  name: normalize(food.name),
  group: normalize(FOOD_GROUP_LABELS[food.group]),
}));

/**
 * Foods with every typed word in their name or food group ("fish" finds the seafood). Names
 * starting with the search come first, then names containing it, then the rest.
 */
export function searchFoods(query: string): Food[] {
  const words = wordsOf(query);
  if (!words.length) return [];
  const phrase = words.join(' ');
  const rank = (name: string) =>
    name.startsWith(phrase) ? 0 : name.includes(phrase) ? 1 : words.every((w) => name.includes(w)) ? 2 : 3;
  return FOOD_INDEX.filter(({ name, group }) => words.every((w) => name.includes(w) || group.includes(w)))
    .sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name))
    .map(({ food }) => food);
}

/** Nutrients in the Nutrients menu whose name or subtitle has every typed word. */
export function searchNutrients(query: string): NutrientDef[] {
  const words = wordsOf(query);
  if (!words.length) return [];
  return NUTRIENTS.filter((n) => {
    const text = normalize(`${n.name} ${n.subtitle ?? ''}`);
    return n.listed && words.every((w) => text.includes(w));
  });
}
