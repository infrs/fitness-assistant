// Foods the person adds themselves, with whatever nutrients they know, kept on the device and in
// the journal's backup file. They take negative ids so they never clash with USDA's, and they're
// found, logged and shown like any other food.

import { withDerived } from './data/derivedNutrients';
import type { Food } from './data/foods';
import type { NutrientKey } from './data/nutrients';
import { createStore } from './storage';

export interface CustomFood {
  /** Negative, unlike USDA's. */
  id: number;
  name: string;
  serving: { label: string; grams: number };
  /** Per 100 g, like the rest of the food data. */
  kcal: number | null;
  per100g: Partial<Record<NutrientKey, number>>;
}

const store = createStore<{ foods: CustomFood[] }>('custom-foods-v1', { foods: [] });

export const loadCustomFoods = store.load;
export const getCustomFoods = () => store.get().foods;
export const useCustomFoods = () => store.useValue().foods;

/** A custom food in the shape of the app's foods. */
export function asFood(custom: CustomFood): Food {
  return { id: custom.id, name: custom.name, group: 'other', diet: 'omnivore', serving: custom.serving, kcal: custom.kcal, per100g: withDerived(custom.per100g) };
}

export function customFoodById(id: number): Food | undefined {
  if (id >= 0) return undefined;
  const custom = store.get().foods.find((f) => f.id === id);
  return custom && asFood(custom);
}

/** Adds or replaces a food; returns its id. */
export function saveCustomFood(food: Omit<CustomFood, 'id'> & { id?: number }): number {
  const id = food.id ?? -Date.now();
  store.update(({ foods }) => ({ foods: [{ ...food, id }, ...foods.filter((f) => f.id !== id)] }));
  return id;
}

export function removeCustomFood(id: number) {
  store.update(({ foods }) => ({ foods: foods.filter((f) => f.id !== id) }));
}

/** Adds foods from a backup file that this phone doesn't have yet. */
export function mergeCustomFoods(incoming: CustomFood[]): number {
  const mine = new Set(store.get().foods.map((f) => f.id));
  const added = incoming.filter((f) => f && typeof f.id === 'number' && f.id < 0 && typeof f.name === 'string' && f.serving && !mine.has(f.id));
  if (added.length) store.update(({ foods }) => ({ foods: [...foods, ...added] }));
  return added.length;
}
