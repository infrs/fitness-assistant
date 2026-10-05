// Exercises and foods the user saved, as two separate lists, kept on the device.

import { createStore } from './storage';

export interface SavedState {
  /** Exercise ids, most recently saved first. */
  exercises: string[];
  /** USDA food ids, most recently saved first. */
  foods: number[];
}

const store = createStore<SavedState>('saved-v1', { exercises: [], foods: [] });

export const loadSaved = store.load;

export function useSaved(): SavedState {
  return store.useValue();
}

export function useSavedLoaded(): boolean {
  return store.useLoaded();
}

export function toggleSavedExercise(id: string) {
  store.update(({ exercises }) => ({
    exercises: exercises.includes(id) ? exercises.filter((e) => e !== id) : [id, ...exercises],
  }));
}

export function toggleSavedFood(id: number) {
  store.update(({ foods }) => ({
    foods: foods.includes(id) ? foods.filter((f) => f !== id) : [id, ...foods],
  }));
}
