// The app's own data and ranking functions (src/data/*.ts), loaded straight from the source so a
// reel always shows what the app shows today: no copied numbers, no stale screenshots.
// Node strips the TypeScript types itself; this hook only adds what the app's bundler does:
// extensionless imports ('./foods' → './foods.ts') and plain JSON imports.

import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from '../../fonts.mjs';

// The few app-only packages the data files reach through src/i18n and src/storage. Outside the
// app they are stand-ins: English, and an empty store.
const STUBS = {
  'expo-localization': `export const getLocales = () => [{ languageCode: 'en', languageTag: 'en-US' }];
    export default { getLocales };`,
  'react-native': `export const Platform = { OS: 'web', select: (o) => (o.web ?? o.default) };
    export const AppState = { currentState: 'active', addEventListener: () => ({ remove() {} }) };
    export default { Platform, AppState };`,
  '@react-native-async-storage/async-storage': `const AsyncStorage = {
      getItem: async () => null, setItem: async () => {}, removeItem: async () => {},
      getAllKeys: async () => [], multiGet: async () => [], multiSet: async () => {}, clear: async () => {} };
    export default AsyncStorage;`,
};

let hooked = false;
function hook() {
  if (hooked) return;
  hooked = true;
  registerHooks({
    resolve(specifier, context, next) {
      if (STUBS[specifier]) return { url: `atlas-stub:${specifier}`, shortCircuit: true };
      try {
        return next(specifier, context);
      } catch (error) {
        if (!specifier.startsWith('.')) throw error;
        for (const ext of ['.ts', '.tsx', '/index.ts']) {
          try {
            return next(specifier + ext, context);
          } catch {
            // try the next ending
          }
        }
        throw error;
      }
    },
    load(url, context, next) {
      if (url.startsWith('atlas-stub:')) return { format: 'module', source: STUBS[url.slice(11)], shortCircuit: true };
      if (url.endsWith('.json')) {
        const text = readFileSync(new URL(url), 'utf8');
        return { format: 'module', source: `export default ${text};`, shortCircuit: true };
      }
      return next(url, context);
    },
  });
}

const DATA = join(ROOT, 'src', 'data');
const load = async (name) => {
  hook();
  return import(pathToFileURL(join(DATA, `${name}.ts`)).href);
};

/** Everything a reel spec may ask about. Each function returns plain data (numbers, names). */
export async function appData() {
  const [foods, nutrients, organInfo, organs, muscles, ranking, exercises, targets, progressions] = await Promise.all([
    load('foods'), load('nutrients'), load('organInfo'), load('organs'), load('muscles'),
    load('exerciseRanking'), load('exercises'), load('dailyTargets'), load('progressions'),
  ]);
  const nutrientDef = (key) => {
    const def = nutrients.NUTRIENTS_BY_KEY?.[key] ?? nutrients.NUTRIENTS.find((n) => n.key === key);
    if (!def) throw new Error(`No nutrient "${key}" in src/data/nutrients.ts`);
    return def;
  };
  const adult = { sex: null, age: null };

  return {
    /** Counts for end cards and counters. */
    counts: {
      muscles: muscles.SUB_MUSCLES.length,
      exercises: exercises.EXERCISES.length,
      foods: foods.FOODS.length,
      organParts: organs.ORGAN_PARTS.length,
      // the nutrients the app lists in its sections (src/data/nutrients.ts `listed`)
      nutrients: nutrients.NUTRIENTS.filter((n) => n.listed).length,
      // read from the source text: these modules pull in app-only code
      languages: (readFileSync(join(ROOT, 'src', 'i18n', 'index.ts'), 'utf8').match(/export const LANGUAGES[^=]*=\s*\[([^\]]*)\]/)?.[1].match(/'[a-z]+'/g) ?? []).length,
      // colour themes: every THEMES entry with a palette (Automatic has none)
      themes: (readFileSync(join(ROOT, 'src', 'theme.ts'), 'utf8').match(/\{ id: '[a-z]+', name: '[^']+', videos: \d+, palette: (?!null)[a-z]+ \}/g) ?? []).length,
    },
    nutrient(key) {
      const def = nutrientDef(key);
      const target = targets.standardTargetOf?.(def, adult) ?? targets.targetOf(def, adult);
      return { key, name: def.name ?? def.label ?? key, unit: def.unit, daily: target ? target.amount ?? target.value ?? target.target ?? null : null, target };
    },
    /**
     * Foods ranked for a nutrient exactly as the app ranks them (rankFoods), per real serving by
     * default. Each row: { rank, name, serving, amount, unit }.
     */
    foodsFor(key, { basis = 'serving', count = 6 } = {}) {
      const unit = nutrientDef(key).unit;
      return foods.rankFoods(key, { basis }).slice(0, count).map((row, i) => ({
        rank: i + 1,
        name: row.food.name,
        serving: foods.servingText(row.food),
        amount: Math.round((row.amount ?? row.value) * 10) / 10,
        unit,
      }));
    },
    /** What a picked organ part needs, from organInfo.needsOf: [{ key, name, why }]. */
    needsOf(partId) {
      return organInfo.needsOf(partId).map((n) => ({ key: n.key, name: nutrientDef(n.key).name ?? n.key, why: n.why }));
    },
    organPart(partId) {
      return organs.ORGAN_PART_BY_ID[partId];
    },
    /** A muscle (sub-muscle id like 'pec_major_sternocostal') or a muscle group ('chest'). */
    muscle(id) {
      const sub = muscles.SUB_MUSCLE_BY_ID[id];
      if (sub) return { id, label: sub.label, group: sub.group, detail: sub.detail };
      const group = muscles.MUSCLE_GROUP_BY_ID[id];
      if (group) return { id, label: group.label, group: id };
      throw new Error(`No muscle or muscle group "${id}" in src/data/muscles.ts`);
    },
    /**
     * The app's top picks ("best first") for a sub-muscle or a muscle group, in the app's order,
     * with their start/end picture files (assets/exercise-pictures).
     */
    topPicks(id, count = 3) {
      const sub = muscles.SUB_MUSCLE_BY_ID[id];
      const ids = ranking.TOP_PICKS_BY_MUSCLE[id] ?? ranking.TOP_PICKS_BY_GROUP[id] ?? (sub ? ranking.TOP_PICKS_BY_GROUP[sub.group] : undefined);
      if (!ids) throw new Error(`No top picks for "${id}" in src/data/exerciseRanking.ts`);
      return ids.slice(0, count).map((exId) => {
        const ex = exercises.getExercise(exId);
        return { id: exId, name: ex?.name ?? exId.replace(/_/g, ' '), start: `${exId}-start.webp`, end: `${exId}-end.webp` };
      });
    },
    /** How many exercises the app lists for these sub-muscles (exercises.countExercises). */
    exerciseCount(subMuscleIds) {
      return exercises.countExercises(subMuscleIds);
    },
    /** An easier → harder ladder from the exercise page's Progress tab (progressions.LADDERS), easiest first. */
    ladder(id) {
      const l = progressions.LADDERS.find((x) => x.id === id);
      if (!l) throw new Error(`No ladder "${id}" (have: ${progressions.LADDERS.map((x) => x.id).join(', ')})`);
      return { id, title: l.title, moveOn: l.moveOn, steps: l.steps.map((exId) => ({ id: exId, name: exercises.getExercise(exId)?.name ?? exId.replace(/_/g, ' '), start: `${exId}-start.webp`, end: `${exId}-end.webp` })) };
    },
    raw: { foods, nutrients, organInfo, organs, muscles, ranking, exercises, targets, progressions },
  };
}
