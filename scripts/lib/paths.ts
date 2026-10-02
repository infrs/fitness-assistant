import { join } from 'node:path';

export const ROOT = join(import.meta.dirname, '..', '..');
export const RAW_DIR = join(ROOT, 'data', 'raw');
export const OUT_DIR = join(ROOT, 'src', 'data');

export const SR_LEGACY = {
  url: 'https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_csv_2018-04.zip',
  zip: join(RAW_DIR, 'sr_legacy.zip'),
  dir: join(RAW_DIR, 'sr_legacy', 'FoodData_Central_sr_legacy_food_csv_2018-04'),
};

// Pinned to a commit so rebuilding the app data is reproducible.
const EXERCISE_DB_COMMIT = 'f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5';

export const EXERCISE_DB = {
  commit: EXERCISE_DB_COMMIT,
  url: `https://raw.githubusercontent.com/yuhonas/free-exercise-db/${EXERCISE_DB_COMMIT}/dist/exercises.json`,
  file: join(RAW_DIR, 'exercises.json'),
};
