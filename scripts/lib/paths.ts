import { join } from 'node:path';

export const ROOT = join(import.meta.dirname, '..', '..');
export const RAW_DIR = join(ROOT, 'data', 'raw');
export const OUT_DIR = join(ROOT, 'src', 'data');

export const SR_LEGACY = {
  url: 'https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_sr_legacy_food_csv_2018-04.zip',
  zip: join(RAW_DIR, 'sr_legacy.zip'),
  dir: join(RAW_DIR, 'sr_legacy', 'FoodData_Central_sr_legacy_food_csv_2018-04'),
};

// USDA's Food and Nutrient Database for Dietary Studies (2021–2023): foods as people report
// eating them, so it has the dishes SR Legacy lacks (kebabs, shawarma, falafel, biryani…).
export const FNDDS = {
  url: 'https://fdc.nal.usda.gov/fdc-datasets/FoodData_Central_survey_food_csv_2024-10-31.zip',
  zip: join(RAW_DIR, 'fndds.zip'),
  dir: join(RAW_DIR, 'fndds', 'FoodData_Central_survey_food_csv_2024-10-31'),
};

// Pinned to a commit so rebuilding the app data is reproducible.
const EXERCISE_DB_COMMIT = 'f00c92c7dcf1216a928a52c3706c7ce8e2f71ed5';

export const EXERCISE_DB = {
  commit: EXERCISE_DB_COMMIT,
  url: `https://raw.githubusercontent.com/yuhonas/free-exercise-db/${EXERCISE_DB_COMMIT}/dist/exercises.json`,
  file: join(RAW_DIR, 'exercises.json'),
};

// wger's open exercise database. Its API has no versions, so the data is pinned by keeping
// a trimmed copy in the repo; `npm run data:fetch -- --update-wger` replaces it on purpose.
export const WGER = {
  url: 'https://wger.de/api/v2/exerciseinfo/?limit=100',
  snapshot: join(ROOT, 'data', 'wger-exercises.json'),
};

// Z-Anatomy's FBX exports, from the Unity app repository (CC BY-SA 4.0).
const Z_ANATOMY_COMMIT = '6c7f9016bd5899ac8edafd31b9900c151df42ed6';
const Z_ANATOMY_DIR = join(RAW_DIR, 'z-anatomy');
const zAnatomyFile = (name: string) => ({
  url: `https://raw.githubusercontent.com/LluisV/Z-Anatomy/${Z_ANATOMY_COMMIT}/Resources/Models/FBX/${encodeURIComponent(name)}`,
  file: join(Z_ANATOMY_DIR, name),
});

export const Z_ANATOMY = {
  commit: Z_ANATOMY_COMMIT,
  muscles: zAnatomyFile('MuscularSystem100.fbx'),
  skeleton: zAnatomyFile('SkeletalSystem100.fbx'),
  organs: zAnatomyFile('VisceralSystem100.fbx'),
  heart: zAnatomyFile('CardioVascular41.fbx'),
  nervous: zAnatomyFile('NervousSystem100.fbx'),
  lymphoid: zAnatomyFile('LymphoidOrgans100.fbx'),
  skin: zAnatomyFile('Regions of human body100.fbx'),
};

export const ANATOMY_MODEL_OUT = join(ROOT, 'src', 'components', 'anatomy', 'model.generated.ts');
