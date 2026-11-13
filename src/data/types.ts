import type { SubMuscleId } from './muscles';
import type { NutrientKey } from './nutrients';

export type FoodGroup =
  | 'vegetables'
  | 'fruits'
  | 'legumes'
  | 'nutsSeeds'
  | 'grains'
  | 'dairyEggs'
  | 'meat'
  | 'poultry'
  | 'seafood'
  | 'herbsSpices'
  | 'fatsOils'
  | 'snacksSweets'
  | 'drinks'
  | 'condiments'
  /** Ready meals, fast food and dishes: what people log, left out of the best-sources lists. */
  | 'meals'
  | 'other';

/**
 * The strictest diet a food fits. Diets are ordered: a vegan food also suits
 * vegetarians, pescatarians and omnivores.
 */
export type Diet = 'vegan' | 'vegetarian' | 'pescatarian' | 'omnivore';

export const DIET_ORDER: readonly Diet[] = ['vegan', 'vegetarian', 'pescatarian', 'omnivore'];

/** Compact on-disk shape of src/data/foods.json, written by scripts/build-foods.ts. */
export interface FoodsFile {
  version: number;
  source: string;
  /** Order of the values in each food's `v` array. */
  nutrients: NutrientKey[];
  foods: FoodRow[];
}

export interface FoodRow {
  /**
   * FoodData Central id, so any number can be traced back to the source; for a dish worked out
   * from a recipe (`recipe`), an id of its own from 9,000,000 up.
   */
  id: number;
  name: string;
  /** Other names it goes by, in English, for search: "doner" finds the gyro. */
  aka?: string;
  /** Worked out from a typical recipe of USDA foods, as USDA has no figures for the dish itself. */
  recipe?: true;
  group: FoodGroup;
  diet: Diet;
  /** Household serving: [label, grams]. */
  serving: [string, number];
  kcal: number | null;
  /** Amount per 100 g for each entry in `FoodsFile.nutrients`; null when USDA has no data. */
  v: (number | null)[];
  /**
   * Per 100 g, amino acids USDA left out or got wrong, estimated from the same food's other cuts;
   * only for judging whether its protein is complete (see CuratedFood.aminoAcidsFrom in the build).
   */
  aminoEstimates?: Partial<Record<NutrientKey, number>>;
}

export type Muscle =
  | 'abdominals'
  | 'abductors'
  | 'adductors'
  | 'biceps'
  | 'calves'
  | 'chest'
  | 'forearms'
  | 'glutes'
  | 'hamstrings'
  | 'lats'
  | 'lower back'
  | 'middle back'
  | 'neck'
  | 'quadriceps'
  | 'shoulders'
  | 'traps'
  | 'triceps';

/**
 * There is no separate EZ-bar or exercise-ball equipment, and no plyometrics type: those
 * moves are folded into their plain exercise as variations (see scripts/exercise-variations.ts).
 */
export type Equipment =
  | 'none'
  | 'dumbbell'
  | 'barbell'
  | 'kettlebells'
  | 'cable'
  | 'machine'
  | 'bands'
  | 'medicine ball'
  | 'foam roll'
  | 'other';

export type Level = 'beginner' | 'intermediate' | 'expert';

export type ExerciseCategory = 'strength' | 'stretching' | 'cardio' | 'powerlifting' | 'olympic weightlifting';

/** On-disk shape of src/data/exercises.json, written by scripts/build-exercises.ts. */
export interface ExercisesFile {
  version: number;
  source: string;
  exercises: ExerciseRow[];
}

/** Another way to do an exercise, shown on its page instead of as its own entry. */
export interface ExerciseVariation {
  name: string;
  /** Other equipment (EZ bar, exercise ball…) or an explosive (jumping, throwing) version. */
  kind: 'equipment' | 'explosive';
  /** One line on what changes. */
  tip: string;
  steps: string[];
}

export interface ExerciseRow {
  id: string;
  name: string;
  level: Level;
  category: ExerciseCategory;
  equipment: Equipment;
  primary: Muscle[];
  secondary: Muscle[];
  force: 'push' | 'pull' | 'static' | null;
  mechanic: 'compound' | 'isolation' | null;
  steps: string[];
  /** Detailed muscles this exercise especially targets (see SUB_MUSCLES focus rules). */
  focus: SubMuscleId[];
  /** Where it comes from. Absent means free-exercise-db. */
  source?: 'authored' | 'wger';
  /** Credited author and license of the text, for wger exercises. */
  author?: string;
  license?: 'CC BY-SA 3.0' | 'CC BY-SA 4.0' | 'CC0' | 'CC BY 4.0' | 'ODbL';
  /** Short notes shown with the steps, e.g. that an EZ bar works too. */
  tips?: string[];
  variations?: ExerciseVariation[];
  /** Training styles it belongs to, for the type filter (see scripts/build-exercises.ts). */
  tags?: ExerciseTag[];
}

/**
 * Calisthenics: strength and skills with your own body weight, on the floor, a bar, rings or
 * parallel bars. Flexibility: stretches, mobility drills and active flexibility work.
 */
export type ExerciseTag = 'calisthenics' | 'flexibility';
