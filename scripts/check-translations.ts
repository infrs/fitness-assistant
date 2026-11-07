// Lists English texts that have no translation, for each language in src/i18n/<language>/: in
// ui.ts, every literal passed to t() in the app and the labels in the data files the app
// translates where it shows them, and the counted form of every noun; in content.ts, every
// description; in names.ts, every name of a muscle, bone, organ or ache; in exercise-names.json,
// every exercise name; in exercise-text.json, every exercise's instructions, line for line; in
// foods.json, every food name and serving size; in cards.json, every card's title and text.
//
// Run with `npm run check:translations` for every language, or name some:
// `npm run check:translations -- es fr`. --summary prints only the counts; --only=<list>
// (interface, descriptions, names, exercise names, instructions, foods, cards) checks one list.
// It exits with an error when any text is missing.

import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { CARDS } from '../src/data/cards.ts';
import { descriptions, exerciseNames, exercises, foodWords, names } from './lib/translatable.ts';

const LANGUAGES = ['ar', 'es', 'pt', 'fr', 'de', 'ja'];
const NOUNS = ['exercise', 'muscle', 'muscle group', 'body area', 'nutrient', 'food', 'video', 'card'];

const args = process.argv.slice(2);
const summary = args.includes('--summary');
const only = args.find((arg) => arg.startsWith('--only='))?.slice('--only='.length);
const chosen = args.filter((arg) => !arg.startsWith('--'));
for (const language of chosen) {
  if (!LANGUAGES.includes(language)) throw new Error(`Unknown language ${language}; pick from ${LANGUAGES.join(', ')}`);
}

const json = (file: string) => JSON.parse(readFileSync(file, 'utf8'));

const SRC = 'src';

function sourceFiles(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith('.generated.ts') ? [path] : [];
  });
}

/** A JavaScript string literal's text: quotes off, escapes resolved. */
function unquote(literal: string): string {
  return literal.slice(1, -1).replace(/\\(.)/g, '$1');
}

const STRING = String.raw`'(?:[^'\\]|\\.)*'|"(?:[^"\\]|\\.)*"`;
const needed = new Map<string, string>();
const need = (text: string, where: string) => {
  if (!needed.has(text)) needed.set(text, where);
};

/**
 * The string literals in one argument of a call, from `start` to its comma or closing
 * parenthesis: both texts of t(cond ? 'a' : 'b'), but not a value compared against, as in
 * t(goal === 'lose' ? … : …).
 */
function argumentLiterals(source: string, start: number): string[] {
  const texts: string[] = [];
  let depth = 0;
  for (let i = start; i < source.length; i++) {
    const char = source[i];
    if (char === "'" || char === '"') {
      // A string: read to its closing quote, skipping escaped characters.
      let end = i + 1;
      while (end < source.length && source[end] !== char) end += source[end] === '\\' ? 2 : 1;
      if (!/[=!]=\s*$/.test(source.slice(start, i))) texts.push(unquote(source.slice(i, end + 1)));
      i = end;
    } else if (char === '(' || char === '{' || char === '[') depth++;
    else if (char === ')' || char === '}' || char === ']') {
      if (depth === 0) break;
      depth--;
    } else if (char === ',' && depth === 0) break;
  }
  return texts;
}

for (const file of sourceFiles(SRC)) {
  if (file.includes(join('src', 'i18n'))) continue;
  const source = readFileSync(file, 'utf8');
  for (const call of source.matchAll(/(?<![\w.$])t\(/g)) {
    for (const text of argumentLiterals(source, call.index + call[0].length)) need(text, file);
  }
  // tc('context', …): the texts in that context.
  for (const call of source.matchAll(new RegExp(String.raw`(?<![\w.$])tc\(\s*(${STRING})\s*,`, 'g'))) {
    for (const text of argumentLiterals(source, call.index + call[0].length)) need(`${unquote(call[1])}::${text}`, file);
  }
}

// Labels the app passes to t() from data, by the property that holds them.
const DATA: [file: string, properties: string[]][] = [
  ['src/data/exercises.ts', ['label']],
  ['src/data/regions.ts', ['label']],
  ['src/data/bodyMap.ts', ['label']],
  ['src/data/macros.ts', ['label', 'detail']],
  ['src/data/nutrients.ts', ['name', 'subtitle', 'title', 'note', 'dailyNote', 'derived']],
  ['src/data/hormonesEnzymes.ts', ['name', 'subtitle', 'title', 'note']],
  ['src/data/cards.ts', ['name']],
  ['src/components/CreditsPanel.tsx', ['use', 'license']],
  ['src/components/ui/SupporterBadge.tsx', ['label']],
  ['src/theme.ts', ['name']],
  ['src/app/exercises/[id].tsx', ['label']],
  ['src/app/foods/item/[id].tsx', ['label', 'title']],
  ['src/app/foods/nutrient/[key].tsx', ['label']],
  ['src/app/foods/macros.tsx', ['label']],
  ['src/components/body/BoneLayer.tsx', ['label']],
  ['src/components/anatomy/BodyViewer.tsx', ['label']],
  ['src/data/planner.ts', ['label', 'detail', 'name', 'trains']],
  ['src/data/planCheck.ts', ['label', 'title', 'text']],
  ['src/data/foodBenefits.ts', ['label']],
  ['src/data/cardio.ts', ['name', 'effort']],
  // The kit and the search's filters: equipment, types.
  ['src/data/exercises.ts', ['label']],
];
for (const [file, properties] of DATA) {
  const source = readFileSync(file, 'utf8');
  for (const match of source.matchAll(new RegExp(String.raw`\b(?:${properties.join('|')}):\s*(${STRING})`, 'g'))) {
    need(unquote(match[1]), file);
  }
}

// Pain areas and their spots' chip labels (not the causes, which stay in English).
const pains = readFileSync('src/data/pains.ts', 'utf8');
for (const match of pains.matchAll(new RegExp(String.raw`^ {4}label:\s*(${STRING})|^ {8}label:\s*(${STRING})`, 'gm'))) {
  need(unquote(match[1] ?? match[2]), 'src/data/pains.ts');
}
need(unquote(pains.match(new RegExp(String.raw`PAIN_DISCLAIMER =\s*(${STRING})`))![1]), 'src/data/pains.ts');

// Value maps shown through t(): equipment, levels, types, food groups, diets, food prices.
for (const [file, name] of [
  ['src/data/foodTags.ts', 'PRICE_LABELS'],
  ['src/data/exercises.ts', 'TYPE_NAMES'],
  ['src/data/exercises.ts', 'LEVEL_LABELS'],
  ['src/data/format.ts', 'FOOD_GROUP_LABELS'],
  ['src/data/format.ts', 'DIET_LABELS'],
]) {
  const block = readFileSync(file, 'utf8').match(new RegExp(String.raw`${name}[^=]*=\s*\{([^}]*)\}`))![1];
  for (const match of block.matchAll(new RegExp(String.raw`:\s*(${STRING})`, 'g'))) need(unquote(match[1]), file);
}

// Units, from formatAmount.
for (const unit of ['g', 'mg', 'µg', 'kcal']) need(unit, 'src/data/format.ts');

// The name a workout logged off the plan gets.
need('Workout', 'src/components/journal/WorkoutEditor.tsx');

// Store errors shown through t().
need('The purchase did not go through.', 'src/support/purchases.ts');
need('Google Play is not available', 'src/support/purchases.ts');

const content = new Map<string, string>();
for (const [group, texts] of await descriptions()) for (const text of texts) content.set(text, `descriptions (${group})`);
const nameList = new Map((await names()).map((name) => [name, 'names']));

const exerciseNameList = new Map((await exerciseNames()).map((name) => [name, 'exercise names']));
const foodList = new Map(foodWords().map((word) => [word, 'foods']));

type Instructions = Record<string, { s: string[]; t?: string[]; v?: { t: string; s: string[] }[] }>;
type CardTexts = Record<string, { t?: string; b?: string }>;

const liveCards = CARDS.filter((card) => !card.retired);

/** Checks one language's lists; returns how many texts are missing. */
async function check(language: string): Promise<number> {
  const dir = `src/i18n/${language}`;
  const load = (file: string) => import(new URL(`../${dir}/${file}`, import.meta.url).href);
  const [ui, { CONTENT }, { NAMES }] = await Promise.all([load('ui.ts'), load('content.ts'), load('names.ts')]);
  const exerciseNamesIn: Record<string, string> = json(`${dir}/exercise-names.json`);
  const foods: Record<string, string> = json(`${dir}/foods.json`);
  const instructions: Instructions = json(`${dir}/exercise-text.json`);
  const cardTexts: CardTexts = json(`${dir}/cards.json`);

  /** Prints what a list lacks and what it has that nothing uses; returns how many are missing. */
  function compare(title: string, dictionary: Record<string, string>, wanted: Map<string, string>): number {
    if (only && only !== title) return 0;
    const missing = [...wanted].filter(([text]) => !(text in dictionary) && /[A-Za-z]/.test(text));
    const unused = Object.keys(dictionary).filter((text) => !wanted.has(text));
    if (!summary) {
      for (const [text, where] of missing) console.log(`missing  ${where}: ${JSON.stringify(text)}`);
      for (const text of unused) console.log(`unused   ${title}: ${JSON.stringify(text)}`);
    }
    console.log(`${language} ${title}: ${wanted.size} texts, ${missing.length} missing, ${unused.length} unused`);
    return missing.length;
  }

  /** Exercises whose instructions are missing or don't match the English line for line. */
  function compareInstructions(): number {
    if (only && only !== 'instructions') return 0;
    const lines = (english: readonly string[] | undefined, translated: readonly string[] | undefined) =>
      (english ?? []).length === (translated ?? []).length;
    const wrong = exercises().filter((e) => {
      const tr = instructions[e.id];
      if (!tr || !lines(e.steps, tr.s) || !lines(e.tips, tr.t)) return true;
      const variations = e.variations ?? [];
      return variations.length !== (tr.v ?? []).length || variations.some((v, i) => !lines(v.steps, tr.v![i].s));
    });
    const total = exercises().length;
    const unused = Object.keys(instructions).filter((id) => !exercises().some((e) => e.id === id));
    if (!summary) {
      for (const e of wrong) console.log(`missing  instructions: ${e.id}`);
      for (const id of unused) console.log(`unused   instructions: ${id}`);
    }
    console.log(`${language} instructions: ${total} exercises, ${wrong.length} missing, ${unused.length} unused`);
    return wrong.length;
  }

  /** Cards without both a translated title and text. */
  function compareCards(): number {
    if (only && only !== 'cards') return 0;
    const missing = liveCards.filter((card) => !cardTexts[card.id]?.t || !cardTexts[card.id]?.b);
    const unused = Object.keys(cardTexts).filter((id) => !liveCards.some((card) => card.id === id));
    if (!summary) {
      for (const card of missing) console.log(`missing  cards: ${card.id}`);
      for (const id of unused) console.log(`unused   cards: ${id}`);
    }
    console.log(`${language} cards: ${liveCards.length} cards, ${missing.length} missing, ${unused.length} unused`);
    return missing.length;
  }

  const nouns = NOUNS.filter((noun) => !ui.NOUNS?.[noun]?.other);
  for (const noun of nouns) console.log(`missing  ${dir}/ui.ts NOUNS: ${JSON.stringify(noun)}`);

  return (
    nouns.length +
    compare('interface', ui.UI, needed) +
    compare('descriptions', CONTENT, content) +
    compare('names', NAMES, nameList) +
    compare('exercise names', exerciseNamesIn, exerciseNameList) +
    compareInstructions() +
    compare('foods', foods, foodList) +
    compareCards()
  );
}

let missingCount = 0;
for (const language of chosen.length ? chosen : LANGUAGES) missingCount += await check(language);
if (missingCount) process.exitCode = 1;
