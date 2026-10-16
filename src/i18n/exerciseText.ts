// An exercise's instructions in the app's language. The instructions are the largest translation
// in the app (<language>/exercise-text.json, by exercise id), so they load the first time an
// exercise is opened in that language rather than at startup. Variation names are names: see `tn`.

import type { Exercise } from '../data/exercises';
import { getLanguage, type Language } from '.';

interface TranslatedExercise {
  /** Steps. */
  s: string[];
  /** Tips. */
  t?: string[];
  /** Variations, in order: tip and steps. */
  v?: { t: string; s: string[] }[];
}

type Instructions = Record<string, TranslatedExercise>;

// Written out per language: the bundler needs every require to name its file.
const LOADERS: Record<Exclude<Language, 'en'>, () => Instructions> = {
  ar: () => require('./ar/exercise-text.json'),
  es: () => require('./es/exercise-text.json'),
  pt: () => require('./pt/exercise-text.json'),
  fr: () => require('./fr/exercise-text.json'),
  de: () => require('./de/exercise-text.json'),
  ja: () => require('./ja/exercise-text.json'),
};

const loaded = new Map<Language, Instructions>();

function translationOf(language: Exclude<Language, 'en'>, id: string): TranslatedExercise | undefined {
  let instructions = loaded.get(language);
  if (!instructions) {
    // Loaded on first use, not at startup.
    instructions = LOADERS[language]();
    loaded.set(language, instructions);
  }
  return instructions[id];
}

/** The translation when there is one for every line, otherwise the English as it is. */
function lines(english: readonly string[], translated: readonly string[] | undefined): string[] {
  return translated && translated.length === english.length ? [...translated] : [...english];
}

export interface ExerciseText {
  steps: string[];
  tips: string[];
  /** The variations' tips and steps, in the same order as `exercise.variations`. */
  variations: { tip: string; steps: string[] }[];
}

export function exerciseText(exercise: Exercise): ExerciseText {
  const variations = exercise.variations ?? [];
  const english: ExerciseText = {
    steps: exercise.steps,
    tips: exercise.tips ?? [],
    variations: variations.map((v) => ({ tip: v.tip, steps: v.steps })),
  };
  const language = getLanguage();
  if (language === 'en') return english;
  const translated = translationOf(language, exercise.id);
  if (!translated) return english;
  return {
    steps: lines(english.steps, translated.s),
    tips: lines(english.tips, translated.t),
    variations: english.variations.map((v, i) => {
      const variation = translated.v?.[i];
      return variation && variation.s.length === v.steps.length ? { tip: variation.t, steps: variation.s } : v;
    }),
  };
}
