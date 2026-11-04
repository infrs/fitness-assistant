import { searchWordsOf, t } from '../i18n';
import { FOOD_GROUP_LABELS } from './format';
import { asFood, getCustomFoods } from '../customFoods';
import { FOODS, type Food } from './foods';
import { HORMONES_ENZYMES, type HormoneEnzyme } from './hormonesEnzymes';
import { NUTRIENTS, type NutrientDef } from './nutrients';
import { compareNames, nameRank, normalize, perLanguage, wordsOf } from './textSearch';

const foodIndex = perLanguage(() =>
  FOODS.map((food) => ({
    food,
    name: normalize(food.name),
    localName: normalize(searchWordsOf(food.name)),
    // The group in English and the app's language, so "fish" or "أسماك" finds every fish.
    group: normalize(`${FOOD_GROUP_LABELS[food.group]} ${t(FOOD_GROUP_LABELS[food.group])}`),
  })),
);

/**
 * Foods with every typed word in their name (English or the app's language) or food group
 * ("fish" finds the seafood). Names starting with the search come first, then names containing
 * it, then the rest.
 */
export function searchFoods(query: string): Food[] {
  const words = wordsOf(query);
  if (!words.length) return [];
  // The person's own foods first, by name.
  const own = getCustomFoods()
    .filter((f) => words.every((w) => normalize(f.name).includes(w)))
    .map(asFood);
  const rank = (entry: ReturnType<typeof foodIndex>[number]) =>
    Math.min(nameRank(entry.name, words), nameRank(entry.localName, words));
  const usda = foodIndex()
    .filter(({ name, localName, group }) => words.every((w) => name.includes(w) || localName.includes(w) || group.includes(w)))
    .sort((a, b) => rank(a) - rank(b) || compareNames(a.name, b.name))
    .map(({ food }) => food);
  return [...own, ...usda];
}

const nutrientIndex = perLanguage(() =>
  NUTRIENTS.filter((n) => n.listed).map((nutrient) => ({
    nutrient,
    // In English and the app's language.
    text: normalize(
      [nutrient.name, nutrient.subtitle, t(nutrient.name), nutrient.subtitle && t(nutrient.subtitle)].filter(Boolean).join(' '),
    ),
  })),
);

/** Nutrients in the Nutrients menu whose name or subtitle has every typed word. */
export function searchNutrients(query: string): NutrientDef[] {
  const words = wordsOf(query);
  if (!words.length) return [];
  return nutrientIndex()
    .filter(({ text }) => words.every((w) => text.includes(w)))
    .map(({ nutrient }) => nutrient);
}

const hormoneEnzymeIndex = perLanguage(() =>
  HORMONES_ENZYMES.map((item) => ({
    item,
    // In English and the app's language. The summary too, so "periods" finds estrogen.
    text: normalize(
      [item.name, item.subtitle, item.summary, t(item.name), t(item.subtitle), t(item.summary)].join(' '),
    ),
  })),
);

/** Hormones and enzymes whose name, subtitle or summary has every typed word. */
export function searchHormonesEnzymes(query: string): HormoneEnzyme[] {
  const words = wordsOf(query);
  if (!words.length) return [];
  return hormoneEnzymeIndex()
    .filter(({ text }) => words.every((w) => text.includes(w)))
    .map(({ item }) => item);
}
