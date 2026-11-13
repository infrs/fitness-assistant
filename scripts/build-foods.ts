// Builds src/data/foods.json from USDA SR Legacy, USDA FNDDS (for dishes) and the curated food
// list, plus the dishes USDA has no figures for, worked out from recipes of its foods.
// Usage: npm run data:foods [-- --report]

import { writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { NUTRIENTS, type NutrientDef } from '../src/data/nutrients.ts';
import type { FoodRow, FoodsFile } from '../src/data/types.ts';
import { CURATED_FOODS, DEFAULT_DIET, SERVING_TARGET_G, type CuratedFood } from './curated-foods.ts';
import { estimateOf, solubleShareOf, type EstimatedKey } from './estimated-nutrients.ts';
import { readCsv } from './lib/csv.ts';
import { FNDDS, OUT_DIR, SR_LEGACY } from './lib/paths.ts';
import { RECIPE_FOODS, RECIPE_ID_START, type RecipeFood } from './recipe-foods.ts';

const ENERGY_KCAL_ID = 1008;
const showReport = process.argv.includes('--report');

// ---------------------------------------------------------------------------
// 1. Resolve curated descriptions to FoodData Central ids

// Many descriptions carry this suffix; matching ignores it so the curated list stays readable.
const FDP_SUFFIX = " (Includes foods for USDA's Food Distribution Program)";

type Source = 'sr' | 'fndds';
const SOURCE_DIRS: Record<Source, string> = { sr: SR_LEGACY.dir, fndds: FNDDS.dir };

async function descriptionsOf(source: Source): Promise<Map<string, number>> {
  const map = new Map<string, number>();
  for await (const row of readCsv(join(SOURCE_DIRS[source], 'food.csv'))) {
    const description = row.description.replace(FDP_SUFFIX, '');
    if (map.has(description)) throw new Error(`Ambiguous description: ${description}`);
    map.set(description, Number(row.fdc_id));
  }
  return map;
}

const descriptions: Record<Source, Map<string, number>> = { sr: await descriptionsOf('sr'), fndds: await descriptionsOf('fndds') };
const descriptionToId = descriptions.sr;
const sourceOf = (food: CuratedFood): Source => food.source ?? 'sr';

/** A recipe ingredient: an SR Legacy description, or an FNDDS one after "fndds:". */
function parseIngredient(ingredient: string): [Source, string] {
  return ingredient.startsWith('fndds:') ? ['fndds', ingredient.slice('fndds:'.length)] : ['sr', ingredient];
}

function suggestions(wanted: string, limit = 3, source: Source = 'sr'): string[] {
  const tokens = (s: string) => new Set(s.toLowerCase().split(/[^a-z0-9%]+/).filter(Boolean));
  const want = tokens(wanted);
  return [...descriptions[source].keys()]
    .map((d) => {
      const have = tokens(d);
      const shared = [...want].filter((t) => have.has(t)).length;
      return { d, score: shared / (want.size + have.size - shared) };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.d);
}

const resolved: { food: CuratedFood; id: number }[] = [];
const missing: CuratedFood[] = [];
const seenIds = new Set<number>();
for (const food of CURATED_FOODS) {
  const id = descriptions[sourceOf(food)].get(food.sr);
  if (id === undefined) {
    missing.push(food);
    continue;
  }
  if (seenIds.has(id)) throw new Error(`Duplicate curated food: ${food.sr}`);
  seenIds.add(id);
  resolved.push({ food, id });
}

/** The other cuts each food's missing amino acids are estimated from (see CuratedFood.aminoAcidsFrom). */
const aminoSources = new Map<number, number[]>();
for (const { food, id } of resolved) {
  if (food.aminoAcidsOff && !food.aminoAcidsFrom) throw new Error(`aminoAcidsOff without aminoAcidsFrom: ${food.sr}`);
  if (!food.aminoAcidsFrom) continue;
  const ids = food.aminoAcidsFrom.flatMap((sr) => {
    const source = descriptionToId.get(sr);
    if (source === undefined) missing.push({ ...food, sr });
    return source === undefined ? [] : [source];
  });
  aminoSources.set(id, ids);
}

/** Each recipe's ingredients as FoodData Central ids, with their grams. */
const recipeIngredients = new Map<RecipeFood, { id: number; grams: number }[]>();
const recipeIds = new Set<number>();
for (const recipe of RECIPE_FOODS) {
  if (recipe.id < RECIPE_ID_START || recipeIds.has(recipe.id)) throw new Error(`Bad recipe id ${recipe.id}: ${recipe.name}`);
  recipeIds.add(recipe.id);
  recipeIngredients.set(
    recipe,
    recipe.ingredients.flatMap(([ingredient, grams]) => {
      const [source, description] = parseIngredient(ingredient);
      const id = descriptions[source].get(description);
      if (id === undefined) missing.push({ sr: description, source: source === 'fndds' ? 'fndds' : undefined, name: recipe.name, group: recipe.group });
      return id === undefined ? [] : [{ id, grams }];
    }),
  );
}

if (missing.length > 0) {
  console.error(`\n${missing.length} curated descriptions not found in SR Legacy or FNDDS:\n`);
  for (const food of missing) {
    console.error(`  ✗ ${food.sr}${food.source ? ' (FNDDS)' : ''}`);
    for (const s of suggestions(food.sr, 3, sourceOf(food))) console.error(`      ? ${s}`);
  }
  process.exit(1);
}

// ---------------------------------------------------------------------------
// 2. Load nutrient amounts and portions for the selected foods

const wantedNutrientIds = new Set([ENERGY_KCAL_ID, ...NUTRIENTS.flatMap((n) => [...n.fdcIds, ...(n.fallbackIds ?? [])])]);
const wantedFoodIds = new Set([
  ...seenIds,
  ...[...aminoSources.values()].flat(),
  ...[...recipeIngredients.values()].flat().map((i) => i.id),
]);
const amounts = new Map<number, Map<number, number>>(); // fdcId -> nutrientId -> amount per 100 g
// FNDDS lists nutrients by their old USDA numbers ("203" for protein) rather than their ids.
const idOfNumber = new Map<string, number>();
for await (const row of readCsv(join(SR_LEGACY.dir, 'nutrient.csv'))) idOfNumber.set(row.nutrient_nbr, Number(row.id));
for (const source of ['sr', 'fndds'] as const) {
  for await (const row of readCsv(join(SOURCE_DIRS[source], 'food_nutrient.csv'))) {
    const fdcId = Number(row.fdc_id);
    if (!wantedFoodIds.has(fdcId)) continue;
    const nutrientId = source === 'sr' ? Number(row.nutrient_id) : idOfNumber.get(row.nutrient_id);
    if (nutrientId === undefined || !wantedNutrientIds.has(nutrientId)) continue;
    let perFood = amounts.get(fdcId);
    if (!perFood) amounts.set(fdcId, (perFood = new Map()));
    perFood.set(nutrientId, Number(row.amount));
  }
}

interface Portion {
  amount: number;
  label: string;
  grams: number;
}
const portions = new Map<number, Portion[]>();
for await (const row of readCsv(join(SR_LEGACY.dir, 'food_portion.csv'))) {
  const fdcId = Number(row.fdc_id);
  if (!seenIds.has(fdcId)) continue;
  const grams = Number(row.gram_weight);
  const amount = Number(row.amount) || 1;
  const label = (row.modifier || row.portion_description).trim();
  if (!label || !(grams > 0)) continue;
  const list = portions.get(fdcId) ?? [];
  list.push({ amount, label, grams });
  portions.set(fdcId, list);
}
// FNDDS says the amount in the description: "1 sandwich", "1/2 cup".
for await (const row of readCsv(join(FNDDS.dir, 'food_portion.csv'))) {
  const fdcId = Number(row.fdc_id);
  if (!seenIds.has(fdcId)) continue;
  const grams = Number(row.gram_weight);
  const match = /^(\d+(?:\.\d+)?)(?:\/(\d+))?\s+(.+)$/.exec(row.portion_description.trim());
  if (!match || !(grams > 0)) continue;
  const amount = Number(match[1]) / (match[2] ? Number(match[2]) : 1);
  const list = portions.get(fdcId) ?? [];
  list.push({ amount, label: match[3], grams });
  portions.set(fdcId, list);
}

// ---------------------------------------------------------------------------
// 3. Pick a household serving close to the target weight

const CONTINUOUS_UNIT = /^(cups?|tbsp|tsp|oz|fl oz)\b/i;
const CONTINUOUS_MULTIPLIERS = [1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4, 1, 1.5, 2, 3, 4];
const DISCRETE_MULTIPLIERS = [1 / 2, 1, 2, 3];
// Portions whose labels make no sense out of context.
const UNUSABLE_LABEL = /\b(unit|with hulls|yields?)\b/i;
const NO_PLURAL = new Set(['oz', 'fl', 'tbsp', 'tsp', 'lb', 'medium', 'large', 'small', 'extra', 'jumbo']);
const FRACTIONS: Record<string, string> = {
  '0.13': '1/8',
  '0.25': '1/4',
  '0.33': '1/3',
  '0.5': '1/2',
  '0.67': '2/3',
  '0.75': '3/4',
  '1.5': '1 1/2',
};

function formatAmount(n: number): string {
  const key = String(Math.round(n * 100) / 100);
  return FRACTIONS[key] ?? key;
}

function normalizeLabel(label: string): string {
  return label
    .replace(/\s*\([^)]*\)/g, '') // drop parentheticals like (3" dia)
    .replace(/\btablespoons?\b/gi, 'tbsp')
    .replace(/\bteaspoons?\b/gi, 'tsp')
    .replace(/^NLEA serving$/i, 'serving')
    .trim();
}

function formatServing(label: string, quantity: number): string {
  // "serving 1 tbsp" already says how much.
  const nested = /^serving,?\s+(\d.*)$/i.exec(label);
  if (nested && quantity === 1) return nested[1];
  let text = label;
  if (quantity > 1) {
    // Pluralize the unit only when it stands alone ("date, pitted" -> "dates, pitted"),
    // so phrases like "cantaloupe balls" are left alone.
    text = text.replace(/^([a-z]+)(?=$|,)|^cup\b/i, (word) => {
      if (NO_PLURAL.has(word.toLowerCase()) || word.endsWith('s')) return word;
      return /[^aeiou]y$/i.test(word) ? `${word.slice(0, -1)}ies` : `${word}s`; // patty -> patties
    });
  }
  return `${formatAmount(quantity)} ${text}`;
}

function pickServing(fdcId: number, target: number): [string, number] {
  let best: { score: number; label: string; grams: number } | undefined;
  for (const p of portions.get(fdcId) ?? []) {
    if (UNUSABLE_LABEL.test(p.label)) continue;
    const label = normalizeLabel(p.label);
    const gramsPerUnit = p.grams / p.amount;
    const continuous = CONTINUOUS_UNIT.test(label);
    // Nudge toward the measures people actually picture: "1 medium", "1 slice".
    const natural = /^(medium|slice)\b/i.test(label);
    const vague = /^serving\b/i.test(label);
    for (const m of continuous ? CONTINUOUS_MULTIPLIERS : DISCRETE_MULTIPLIERS) {
      const quantity = p.amount * m;
      const grams = gramsPerUnit * quantity;
      const bias =
        (m === 1 ? (natural ? -0.25 : 0) : 0.08) +
        (vague ? 0.2 : 0) +
        (quantity < 0.25 ? 0.3 : 0); // e.g. "1/8 cup"
      const score = Math.abs(Math.log(grams / target)) + bias;
      if (!best || score < best.score) best = { score, label: formatServing(label, quantity), grams };
    }
  }
  if (best && Math.abs(Math.log(best.grams / target)) <= Math.log(2)) {
    return [best.label, round(best.grams)];
  }
  return [`${target} g`, target];
}

// ---------------------------------------------------------------------------
// 4. Assemble and write

function round(n: number): number {
  if (n === 0) return 0;
  const digits = Math.max(0, 2 - Math.floor(Math.log10(Math.abs(n))));
  return Number(n.toFixed(Math.min(digits, 4)));
}

function nutrientValue(perFood: Map<number, number> | undefined, def: NutrientDef): number | null {
  const sum = (ids: number[]) => {
    const parts = ids.map((id) => perFood?.get(id)).filter((v): v is number => v !== undefined);
    return parts.length === 0 ? null : parts.reduce((a, b) => a + b, 0);
  };
  const value = sum(def.fdcIds) ?? (def.fallbackIds ? sum(def.fallbackIds) : null);
  return value === null ? null : round(value * (def.factor ?? 1));
}

const PROTEIN = NUTRIENTS.find((n) => n.key === 'protein')!;
const AMINO_ACIDS = NUTRIENTS.filter((n) => n.category === 'aminoAcid');

const median = (values: number[]) => {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = sorted.length / 2;
  return sorted.length % 2 ? sorted[Math.floor(middle)] : (sorted[middle - 1] + sorted[middle]) / 2;
};

/**
 * Per 100 g of a food, the amino acids USDA left out of it or got wrong (`off`): the food's
 * protein times the median amount per gram of protein in its other cuts. A protein's make-up
 * hardly changes with the cut or the cooking, only how much of it there is.
 */
function aminoEstimates(id: number, off: CuratedFood['aminoAcidsOff']): FoodRow['aminoEstimates'] {
  const sources = aminoSources.get(id);
  const protein = nutrientValue(amounts.get(id), PROTEIN);
  if (!sources || !protein) return undefined;
  const estimates: NonNullable<FoodRow['aminoEstimates']> = {};
  for (const def of AMINO_ACIDS) {
    const wrong = off === 'all' || off?.includes(def.key);
    if (!wrong && nutrientValue(amounts.get(id), def) !== null) continue;
    const perGram = sources.flatMap((source) => {
      const amount = nutrientValue(amounts.get(source), def);
      const sourceProtein = nutrientValue(amounts.get(source), PROTEIN);
      return amount !== null && sourceProtein ? [amount / sourceProtein] : [];
    });
    if (perGram.length) estimates[def.key] = round(median(perGram) * protein);
  }
  return Object.keys(estimates).length ? estimates : undefined;
}

const at = (key: string) => NUTRIENTS.findIndex((n) => n.key === key);
const [CARBS, SUGARS, FIBER, STARCH, SOLUBLE, INSOLUBLE] = ['carbs', 'sugars', 'fiber', 'starch', 'solubleFiber', 'insolubleFiber'].map(at);

/**
 * What carbohydrates are made of, where USDA doesn't say: starch as the carbohydrates less the
 * sugars and fiber (most of what's left is starch), and the fiber split into soluble and
 * insoluble by the usual share for that kind of food.
 */
function fillCarbs(row: FoodRow, name: string, group: CuratedFood['group']) {
  const carbs = row.v[CARBS];
  const sugars = row.v[SUGARS];
  const fiber = row.v[FIBER];
  if (row.v[STARCH] === null && carbs !== null && fiber !== null && sugars !== null) row.v[STARCH] = round(Math.max(0, carbs - sugars - fiber));
  const share = fiber === null ? null : fiber === 0 ? 0 : solubleShareOf(name, group);
  row.v[SOLUBLE] = share === null || fiber === null ? null : round(fiber * share);
  row.v[INSOLUBLE] = share === null || fiber === null ? null : round(fiber - fiber * share);
}

const foods: FoodRow[] = resolved.map(({ food, id }) => {
  const perFood = amounts.get(id);
  const kcal = perFood?.get(ENERGY_KCAL_ID);
  const row: FoodRow = {
    id,
    name: food.name,
    group: food.group,
    diet: food.diet ?? DEFAULT_DIET[food.group],
    serving: food.serving ?? pickServing(id, food.target ?? SERVING_TARGET_G[food.group]),
    kcal: kcal === undefined ? null : Math.round(kcal),
    // What USDA doesn't measure comes from the published tables in estimated-nutrients.ts.
    v: NUTRIENTS.map((def) =>
      def.estimated ? estimateOf(food.name, food.group, def.key as EstimatedKey) : nutrientValue(perFood, def),
    ),
  };
  if (food.aka) row.aka = food.aka;
  fillCarbs(row, food.name, food.group);
  const estimates = aminoEstimates(id, food.aminoAcidsOff);
  if (estimates) row.aminoEstimates = estimates;
  return row;
});

/**
 * Below this share of a dish's weight, an ingredient USDA has no figure for counts as none of the
 * nutrient (a pinch of spice); above it, the dish's amount is unknown.
 */
const MAX_UNKNOWN_SHARE = 0.1;

/** Per 100 g of a dish, the weighted average of its ingredients, as eaten. */
function recipeRow(recipe: RecipeFood): FoodRow {
  const ingredients = recipeIngredients.get(recipe)!;
  const total = ingredients.reduce((sum, i) => sum + i.grams, 0);
  const average = (valueOf: (perFood: Map<number, number> | undefined) => number | null) => {
    let sum = 0;
    let unknown = 0;
    for (const { id, grams } of ingredients) {
      const value = valueOf(amounts.get(id));
      if (value === null) unknown += grams;
      else sum += value * grams;
    }
    return unknown / total > MAX_UNKNOWN_SHARE ? null : sum / total;
  };
  const kcal = average((perFood) => perFood?.get(ENERGY_KCAL_ID) ?? null);
  const row: FoodRow = {
    id: recipe.id,
    name: recipe.name,
    recipe: true,
    group: recipe.group,
    diet: recipe.diet,
    serving: recipe.serving,
    kcal: kcal === null ? null : Math.round(kcal),
    v: NUTRIENTS.map((def) => {
      if (def.estimated) return estimateOf(recipe.name, recipe.group, def.key as EstimatedKey);
      const value = average((perFood) => nutrientValue(perFood, def));
      return value === null ? null : round(value);
    }),
  };
  if (recipe.aka) row.aka = recipe.aka;
  fillCarbs(row, recipe.name, recipe.group);
  return row;
}

foods.push(...RECIPE_FOODS.map(recipeRow));

const file: FoodsFile = {
  version: 3,
  source: 'USDA FoodData Central: SR Legacy (April 2018) and FNDDS 2021–2023',
  nutrients: NUTRIENTS.map((n) => n.key),
  foods,
};

const outPath = join(OUT_DIR, 'foods.json');
await writeFile(outPath, JSON.stringify(file) + '\n');
console.log(`Wrote ${foods.length} foods to ${outPath}`);

const missingCounts = NUTRIENTS.map((n, i) => [n.name, foods.filter((f) => f.v[i] === null).length] as const)
  .filter(([, count]) => count > 0)
  .map(([name, count]) => `${name}: ${count}`);
if (missingCounts.length) console.log(`Foods without data — ${missingCounts.join(', ')}`);

if (showReport) {
  console.log('\nServings:');
  for (const f of foods) console.log(`  ${f.name.padEnd(42)} ${f.serving[0]} (${f.serving[1]} g)`);
  console.log('\nTop 6 foods per serving:');
  NUTRIENTS.forEach((def, i) => {
    const top = foods
      .filter((f) => f.v[i] !== null)
      .map((f) => ({ f, amount: (f.v[i]! * f.serving[1]) / 100 }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 6)
      .map(({ f, amount }) => `${f.name} ${round(amount)}${def.unit}${def.dv ? ` (${Math.round((amount / def.dv) * 100)}%)` : ''}`);
    console.log(`  ${def.name}: ${top.join(' | ')}`);
  });
}
