// Every description and name in the app's data that has a translation, in each language's folder
// in src/i18n: the descriptions (content.ts); the names of muscles, bones, organs and aches
// (names.ts) and of exercises (exercise-names.json), which follow the language only when the user
// asks for it; exercise instructions (exercise-text.json); and food names and serving sizes
// (foods.json).

import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';

// The data files import each other without extensions, as the app's bundler allows; Node needs
// the ".ts" spelled out.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (/^\.\.?\//.test(specifier) && !/\.\w+$/.test(specifier)) {
      try {
        return nextResolve(`${specifier}.ts`, context);
      } catch {
        // Not a TypeScript file: resolve it as written.
      }
    }
    return nextResolve(specifier, context);
  },
});

const data = (file: string) => import(new URL(`../../src/data/${file}`, import.meta.url).href);

/** Descriptions, by where they're from, in the order they appear in the data. */
export async function descriptions(): Promise<Map<string, string[]>> {
  const [nutrients, hormonesEnzymes, muscleInfo, muscles, organInfo, bodyMap, pains, progressions, joints] = await Promise.all([
    data('nutrients.ts'),
    data('hormonesEnzymes.ts'),
    data('muscleInfo.ts'),
    data('muscles.ts'),
    data('organInfo.ts'),
    data('bodyMap.ts'),
    data('pains.ts'),
    data('progressions.ts'),
    data('joints.ts'),
  ]);
  const groups = new Map<string, string[]>();

  groups.set(
    'nutrients',
    nutrients.NUTRIENTS.flatMap(
      (n: { summary: string; about: string; tips: string[]; facts: string[]; avoidWith?: { what: string; why: string }[] }) => [
        n.summary,
        n.about,
        ...n.tips,
        ...n.facts,
        ...(n.avoidWith ?? []).flatMap((item) => [item.what, item.why]),
      ],
    ),
  );

  groups.set(
    'hormones and enzymes',
    hormonesEnzymes.HORMONES_ENZYMES.flatMap(
      (h: { summary: string; about: string; needs: { why: string }[]; tips: string[]; facts: string[]; training?: string[] }) => [
        h.summary,
        h.about,
        ...h.needs.map((need) => need.why),
        ...h.tips,
        ...h.facts,
        ...(h.training ?? []),
      ],
    ),
  );

  groups.set('muscles', [
    ...Object.values(muscleInfo.REGION_ABOUT as Record<string, string>),
    ...Object.values(muscleInfo.GROUP_ABOUT as Record<string, string>),
    ...Object.values(muscleInfo.MUSCLE_ABOUT as Record<string, string>),
    ...muscles.SUB_MUSCLES.map((m: { detail: string }) => m.detail),
  ]);

  type Need = { why: string };
  groups.set('body', [
    organInfo.SKELETON_ABOUT,
    ...Object.values(organInfo.ORGAN_INFO as Record<string, { about: string; needs?: Need[] }>).flatMap((info) => [
      info.about,
      ...(info.needs ?? []).map((need) => need.why),
    ]),
    ...joints.JOINTS.map((joint: { about: string }) => joint.about),
    ...bodyMap.BODY_AREAS.flatMap((area: { summary: string; note?: string; nutrients: Need[] }) => [
      area.summary,
      ...(area.note ? [area.note] : []),
      ...area.nutrients.map((need) => need.why),
    ]),
  ]);

  type Cause = { feels: string; means: string };
  type Spot = { where: string; causes: Cause[] };
  groups.set(
    'pains',
    pains.PAIN_AREAS.flatMap((area: { summary: string; warnings: string[]; spots: Spot[] }) => [
      area.summary,
      ...area.spots.flatMap((spot) => [spot.where, ...spot.causes.flatMap((cause) => [cause.feels, cause.means])]),
      ...area.warnings,
    ]),
  );

  // Every general tip harderTips() gives, from one made-up exercise per kind.
  const kinds = [
    { category: 'stretching' },
    { category: 'cardio' },
    { category: 'olympic weightlifting' },
    { category: 'strength', force: 'static' },
    ...['barbell', 'dumbbell', 'kettlebells', 'cable', 'machine', 'bands', 'none'].map((equipment) => ({
      category: 'strength',
      equipment,
    })),
  ];
  groups.set('progressions', [
    ...progressions.LADDERS.flatMap((ladder: { moveOn: string; tips?: string[] }) => [ladder.moveOn, ...(ladder.tips ?? [])]),
    ...kinds.flatMap((kind) => progressions.harderTips({ id: '', equipment: 'none', force: null, ...kind })),
  ]);

  for (const [name, texts] of groups) groups.set(name, [...new Set(texts)]);
  return groups;
}

interface ExerciseData {
  id: string;
  name: string;
  steps: string[];
  tips?: string[];
  variations?: { name: string; tip: string; steps: string[] }[];
}

/** The exercises as stored, with their instructions. */
export function exercises(): ExerciseData[] {
  return JSON.parse(readFileSync(new URL('../../src/data/exercises.json', import.meta.url), 'utf8')).exercises;
}

/** Names of exercises and their variations, and the titles of the progression ladders. */
export async function exerciseNames(): Promise<string[]> {
  const progressions = await data('progressions.ts');
  return [
    ...new Set<string>([
      ...exercises().flatMap((e) => [e.name, ...(e.variations ?? []).map((v) => v.name)]),
      ...progressions.LADDERS.map((ladder: { title: string }) => ladder.title),
    ]),
  ];
}

/** Food names and serving sizes. */
export function foodWords(): string[] {
  const { foods } = JSON.parse(readFileSync(new URL('../../src/data/foods.json', import.meta.url), 'utf8'));
  return [...new Set<string>(foods.flatMap((f: { name: string; serving: [string, number] }) => [f.name, f.serving[0]]))];
}

/** Names of muscle groups, muscles, bones, joints and organs, and aches and their other names. */
export async function names(): Promise<string[]> {
  const [muscles, organs, pains, joints] = await Promise.all([
    data('muscles.ts'),
    data('organs.ts'),
    data('pains.ts'),
    data('joints.ts'),
  ]);
  type Cause = { name: string; aka?: string };
  return [
    ...new Set<string>([
      ...muscles.MUSCLE_GROUP_INFO.map((g: { label: string }) => g.label),
      ...muscles.SUB_MUSCLES.map((m: { label: string }) => m.label),
      ...organs.ORGAN_PARTS.map((p: { label: string }) => p.label),
      ...joints.JOINTS.map((joint: { label: string }) => joint.label),
      ...pains.PAIN_AREAS.flatMap((area: { spots: { causes: Cause[] }[] }) =>
        area.spots.flatMap((spot) => spot.causes.flatMap((cause) => [cause.name, ...(cause.aka ? [cause.aka] : [])])),
      ),
    ]),
  ];
}
