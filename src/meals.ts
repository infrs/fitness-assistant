// Meals the person makes often, saved under a name so all their foods can be logged at once.
// Kept on the device, and in the journal's backup file.

import type { AmountUnit } from './data/foodBenefits';
import { createStore } from './storage';

export interface SavedMeal {
  id: string;
  name: string;
  foods: { id: number; servings: number; unit?: AmountUnit }[];
}

const store = createStore<{ meals: SavedMeal[] }>('meals-v1', { meals: [] });

export const loadMeals = store.load;
export const useMeals = () => store.useValue().meals;
export const getMeals = () => store.get().meals;

export function saveMeal(name: string, foods: SavedMeal['foods']) {
  const id = `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  store.update(({ meals }) => ({ meals: [{ id, name, foods }, ...meals] }));
}

export function removeMeal(id: string) {
  store.update(({ meals }) => ({ meals: meals.filter((m) => m.id !== id) }));
}

/** Adds meals from a backup file that this phone doesn't have yet. */
export function mergeMeals(incoming: SavedMeal[]): number {
  const mine = new Set(store.get().meals.map((m) => m.id));
  const added = incoming.filter((m) => m && typeof m.id === 'string' && typeof m.name === 'string' && Array.isArray(m.foods) && !mine.has(m.id));
  if (added.length) store.update(({ meals }) => ({ meals: [...meals, ...added] }));
  return added.length;
}
