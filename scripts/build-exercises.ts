// Builds src/data/exercises.json from three sources:
//   1. free-exercise-db (public domain). Its EZ-bar, exercise-ball and jumping moves become
//      variations of their plain exercise (scripts/exercise-variations.ts).
//   2. Exercises written for this app (scripts/authored-exercises.ts).
//   3. wger (CC BY-SA 4.0 / CC0), minus anything the first two already have.
// Usage: npm run data:exercises [-- --report]

import { existsSync } from 'node:fs';
import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { TOP_PICKS_BY_GROUP, TOP_PICKS_BY_MUSCLE } from '../src/data/exerciseRanking.ts';
import { MUSCLE_GROUP_BY_ID, SUB_MUSCLES, type FocusRule, type SubMuscleId } from '../src/data/muscles.ts';
import { LADDERS } from '../src/data/progressions.ts';
import type {
  Equipment,
  ExerciseCategory,
  ExerciseRow,
  ExercisesFile,
  ExerciseTag,
  ExerciseVariation,
  Muscle,
} from '../src/data/types.ts';
import { AUTHORED_EXERCISES } from './authored-exercises.ts';
import { HELPER_MUSCLES, ISOLATION } from './exercise-helpers.ts';
import { BALL_TIP, EZ_BAR_TIP, FOLD, RELABEL } from './exercise-variations.ts';
import { nameTokens, sameExercise, sameTokens } from './lib/exercise-names.ts';
import { EXERCISE_DB, OUT_DIR, WGER } from './lib/paths.ts';
import { convertWger, type SkipReason, type WgerSnapshot } from './lib/wger.ts';

const showReport = process.argv.includes('--report');

interface SourceExercise {
  id: string;
  name: string;
  force: ExerciseRow['force'];
  level: ExerciseRow['level'];
  mechanic: ExerciseRow['mechanic'];
  equipment: string | null;
  primaryMuscles: Muscle[];
  secondaryMuscles: Muscle[];
  instructions: string[];
  category: ExerciseCategory | 'plyometrics' | 'strongman';
}

if (!existsSync(WGER.snapshot)) {
  console.error('The pinned wger snapshot is missing. Run `npm run data:fetch -- --update-wger`.');
  process.exit(1);
}
const source: SourceExercise[] = JSON.parse(await readFile(EXERCISE_DB.file, 'utf8'));
const wger: WgerSnapshot = JSON.parse(await readFile(WGER.snapshot, 'utf8'));

type Draft = Omit<ExerciseRow, 'focus'>;

const tidy = (s: string) => s.replace(/\s+/g, ' ').trim();
/** A step without what was typed by mistake after its last full stop: "…your legs. 3", "…position.v". */
const tidyStep = (s: string) => tidy(s).replace(/([.!?])(\s\d|[a-z])$/, '$1');

function fail(message: string): never {
  console.error(`\n✗ ${message}`);
  process.exit(1);
}

// ---------------------------------------------------------------------------
// 1. free-exercise-db

const freeDb = source
  // Strongman moves need gear like atlas stones and yokes that almost nobody has.
  .filter((e) => e.category !== 'strongman')
  .filter((e) => e.instructions.length > 0);
const freeDbById = new Map(freeDb.map((e) => [e.id, e]));

const rows = new Map<string, Draft>();
const relabelled: string[] = [];

for (const e of freeDb) {
  if (e.id in FOLD) continue;
  const override = RELABEL[e.id] ?? {};
  let equipment: Equipment;
  const tips: string[] = [];
  if (e.equipment === null) equipment = 'other';
  else if (e.equipment === 'body only') equipment = 'none';
  else if (e.equipment === 'e-z curl bar') {
    equipment = 'barbell';
    tips.push(override.tip ?? EZ_BAR_TIP);
  } else if (e.equipment === 'exercise ball') {
    equipment = 'other';
    tips.push(override.tip ?? BALL_TIP);
  } else equipment = e.equipment as Equipment;
  let category = e.category as ExerciseCategory | 'plyometrics';
  if (category === 'plyometrics') category = override.category ?? 'cardio';
  if (tips.length || e.category === 'plyometrics') relabelled.push(`${e.name} → ${category}, ${equipment}`);

  rows.set(e.id, {
    id: e.id,
    name: tidy(e.name),
    level: e.level,
    category,
    equipment: override.equipment ?? equipment,
    primary: e.primaryMuscles,
    secondary: e.secondaryMuscles,
    force: e.force,
    mechanic: e.mechanic,
    steps: e.instructions.map(tidyStep).filter(Boolean),
    ...(tips.length ? { tips } : {}),
  });
}

// ---------------------------------------------------------------------------
// 2. Hand-written exercises

for (const a of AUTHORED_EXERCISES) {
  if (rows.has(a.id) || freeDbById.has(a.id)) fail(`Authored exercise id already exists: ${a.id}`);
  const tokens = nameTokens(a.name, a.equipment);
  const twin = [...rows.values()].find((r) => sameTokens(nameTokens(r.name, r.equipment), tokens));
  if (twin) fail(`Authored "${a.name}" duplicates "${twin.name}" (${twin.id}).`);
  rows.set(a.id, { ...a, source: 'authored' });
}

// ---------------------------------------------------------------------------
// 3. Fold free-exercise-db variations into their plain exercise

function addVariation(base: Draft, variation: ExerciseVariation) {
  const tokens = nameTokens(variation.name);
  if ((base.variations ?? []).some((v) => sameTokens(nameTokens(v.name), tokens))) return false;
  base.variations = [...(base.variations ?? []), variation];
  return true;
}

for (const [id, fold] of Object.entries(FOLD)) {
  const variation = freeDbById.get(id);
  if (!variation) fail(`FOLD lists an unknown exercise: ${id}`);
  if (fold.of in FOLD) fail(`FOLD target ${fold.of} is itself folded.`);
  const base = rows.get(fold.of);
  if (!base) fail(`FOLD target not found: ${fold.of} (for ${id})`);
  addVariation(base, {
    name: tidy(variation.name),
    kind: fold.kind,
    tip: fold.tip,
    steps: variation.instructions.map(tidy).filter(Boolean),
  });
}

// ---------------------------------------------------------------------------
// 4. wger: skip what we already have, fold its EZ-bar/ball/jump moves the same way

const VARIANT_TOKENS = new Set(['ezbar', 'swissball', 'jump', 'jumping', 'plyo', 'plyometric', 'hop', 'bound', 'bounding']);
const VARIANT_TIPS = {
  ezbar: ['equipment', 'With an EZ bar: the angled grip is easier on the wrists.'],
  swissball: ['equipment', 'On an exercise (Swiss) ball, which also trains your balance.'],
  jump: ['explosive', 'A jumping version, for power. Land softly.'],
} as const;

const skipped: Record<SkipReason | 'duplicate', number> = {
  license: 0,
  'not English': 0,
  'off-topic': 0,
  'no muscle': 0,
  'short description': 0,
  'wrong description': 0,
  duplicate: 0,
};
/**
 * wger moves the app already has, which the duplicate check would drop because their name is one
 * word off one we have. wger files them under the SZ bar, so they were only kept apart by that until
 * their cable was recognised (lib/wger.ts): the drag pushdown keeps the rope against the body, the
 * rocking pushdown leans the whole body back with it, and the omni cross-over pulls one cable from
 * high and one from low.
 */
const KEEP_WGER = new Set(['wger-1481', 'wger-1484', 'wger-1485']);
let wgerAdded = 0;
let wgerFolded = 0;
const known = [...rows.values()].map((r) => ({ row: r, tokens: nameTokens(r.name, r.equipment) }));

const candidates = wger.exercises
  .map(convertWger)
  // Longest description first, so it wins when wger has the same exercise twice.
  .sort((a, b) =>
    typeof a === 'string' || typeof b === 'string' ? 0 : b.row.steps.join(' ').length - a.row.steps.join(' ').length,
  );

for (const candidate of candidates) {
  if (typeof candidate === 'string') {
    skipped[candidate]++;
    continue;
  }
  const { row, variant } = candidate;
  const tokens = nameTokens(row.name, row.equipment);
  if (variant === 'ezbar') tokens.add('ezbar');

  if (variant) {
    const plain = new Set([...tokens].filter((t) => !VARIANT_TOKENS.has(t)));
    const bases = known.filter((k) => k.row.source !== 'wger');
    const base =
      plain.size === 0
        ? undefined
        : (bases.find((k) => sameTokens(k.tokens, plain)) ??
          (plain.size >= 2
            ? bases.filter((k) => sameExercise(plain, k.tokens)).sort((a, b) => a.tokens.size - b.tokens.size)[0]
            : undefined));
    if (base) {
      const [kind, tip] = VARIANT_TIPS[variant];
      if (addVariation(base.row, { name: row.name, kind, tip, steps: row.steps })) wgerFolded++;
      else skipped.duplicate++;
      continue;
    }
  }

  if (!KEEP_WGER.has(row.id) && known.some((k) => sameExercise(tokens, k.tokens))) {
    skipped.duplicate++;
    continue;
  }

  // A jumping move with no plain version to fold into is a drill, like free-exercise-db's.
  if (variant === 'jump' && row.category === 'strength') row.category = 'cardio';
  rows.set(row.id, row);
  known.push({ row, tokens });
  wgerAdded++;
}

// ---------------------------------------------------------------------------
// 4b. Helper muscles for exercises whose source gives none (scripts/exercise-helpers.ts)

for (const [id, helpers] of Object.entries(HELPER_MUSCLES)) {
  const row = rows.get(id);
  if (!row) fail(`HELPER_MUSCLES lists an unknown exercise: ${id}`);
  if (row.secondary.some((m) => !row.primary.includes(m))) fail(`HELPER_MUSCLES lists ${id}, which has helper muscles already: ${row.secondary.join(', ')}`);
  if (helpers.some((m) => row.primary.includes(m))) fail(`HELPER_MUSCLES gives ${id} one of its main muscles`);
  row.secondary = helpers;
}
for (const id of ISOLATION) {
  const row = rows.get(id);
  if (!row) fail(`ISOLATION lists an unknown exercise: ${id}`);
  if (row.secondary.some((m) => !row.primary.includes(m))) fail(`ISOLATION lists ${id}, which has helper muscles`);
}

// ---------------------------------------------------------------------------
// 5. Check the hand-made lists: top picks and ladders may only point at exercises that
//    exist and aren't from wger (whose ids can change between downloads).

const references = [
  ...Object.entries(TOP_PICKS_BY_GROUP).flatMap(([key, ids]) => ids.map((id) => ({ where: `top picks for ${key}`, id }))),
  ...Object.entries(TOP_PICKS_BY_MUSCLE).flatMap(([key, ids]) => (ids ?? []).map((id) => ({ where: `top picks for ${key}`, id }))),
  ...LADDERS.flatMap((ladder) => ladder.steps.map((id) => ({ where: `ladder "${ladder.id}"`, id }))),
];
const broken = references.filter(({ id }) => rows.get(id)?.source === 'wger' || !rows.has(id));
if (broken.length > 0) {
  console.error(`\n${broken.length} unknown exercise ids in src/data/exerciseRanking.ts or progressions.ts:\n`);
  for (const { where, id } of broken) {
    const wanted = nameTokens(id.replace(/_/g, ' '));
    const close = [...rows.values()]
      .filter((r) => r.source !== 'wger')
      .map((r) => ({ id: r.id, shared: [...nameTokens(r.name)].filter((t) => wanted.has(t)).length }))
      .sort((a, b) => b.shared - a.shared)
      .slice(0, 3)
      .map((r) => r.id);
    console.error(`  ✗ ${id} (${where})  ? ${close.join(' | ')}`);
  }
  process.exit(1);
}

// ---------------------------------------------------------------------------
// 6. Focus muscles and output

/** Detailed muscles an exercise especially targets, from the focus rules in src/data/muscles.ts. */
function focusOf(name: string, primary: Muscle[]): SubMuscleId[] {
  const lower = name.toLowerCase();
  const focus: SubMuscleId[] = [];
  for (const sub of SUB_MUSCLES) {
    if (!('focus' in sub)) continue;
    const rule: FocusRule = sub.focus;
    const groups = rule.groups ?? [MUSCLE_GROUP_BY_ID[sub.group].muscle];
    if (primary.some((m) => groups.includes(m)) && rule.pattern.test(lower)) focus.push(sub.id);
  }
  return focus;
}

/** Bar, ring and parallel-bar moves: calisthenics, though their equipment is "other". */
const CALISTHENICS_GEAR =
  /pull-?ups?|chin|\bdips?\b|muscle.?up|lever|planche|flag|l-sit|v-sit|inverted row|hang|toes-to-bar|knee raise|leg raise|support hold|\brings?\b|parallel bars?|skin the cat|handstand|rope climb|suspended|trx|body-?ups?/i;
/** Bodyweight conditioning that calisthenics workouts use. */
const CALISTHENICS_CARDIO = /burpee|jumping jack|mountain climber|squat thrust|bear|crawl|tuck jump|star jump|plank jack|skater|high knee/i;
/** Floor exercises that aren't really strength training. */
const NOT_CALISTHENICS = /kegel|pelvic|neck/i;
/** Mobility drills filed as strength. */
const FLEXIBILITY_NAMES =
  /pancake|side splits|dislocates|90\/90|\bcars\b|dorsiflexion|elephant walk|wall angels|thoracic rotation|sit & reach|yoga|cow-cat/i;

/**
 * Mobility drills and stretches wger files as strength (only names with "stretch" in them come
 * through as stretching): moved to stretching, so a stretch like the elephant walk isn't offered
 * as strength work. The loaded ones (pancake good mornings, band dorsiflexion) stay strength.
 */
const MOBILITY_DRILLS =
  /elephant walk|thoracic rotation|90\/90 hip switch|dorsiflexion rocks|neck cars|shoulder dislocates|sit & reach|wall angels|cow-cat|side splits/i;

/** Training styles, for the type filter: the hand-written exercises' own, and these rules. */
function tagsOf(r: Draft): ExerciseTag[] {
  const tags = new Set(r.tags ?? []);
  const bodyweight =
    r.equipment === 'none' || ((r.equipment === 'other' || r.equipment === 'bands') && CALISTHENICS_GEAR.test(r.name));
  if (r.category === 'strength' && bodyweight && !NOT_CALISTHENICS.test(r.name)) tags.add('calisthenics');
  if (r.category === 'cardio' && r.equipment === 'none' && CALISTHENICS_CARDIO.test(r.name)) tags.add('calisthenics');
  if (r.category === 'stretching' || FLEXIBILITY_NAMES.test(r.name)) tags.add('flexibility');
  return (['calisthenics', 'flexibility'] as const).filter((tag) => tags.has(tag));
}

for (const r of rows.values()) if (r.category === 'strength' && MOBILITY_DRILLS.test(r.name)) r.category = 'stretching';

/**
 * Moves done hanging from a bar, which the sources file as needing nothing: they need a pull-up
 * bar ("other", the kit's "Pull-up bar & bench"), as do dips on parallel bars. Floor, chair and
 * bench dips stay body weight only.
 */
const ON_A_BAR = /pull-?ups?|chin-?ups?|hanging|toes-to-bar|muscle.?up/i;
const BAR_IDS = new Set(['Dips_-_Triceps_Version']);
/** Full pull-ups, chin-ups and bar dips take real strength: the sources call them "beginner". */
const NOT_FOR_BEGINNERS = new Set(['Pullups', 'Chin-Up', 'V-Bar_Pullup', 'Dips_-_Triceps_Version']);
for (const r of rows.values()) {
  if (r.equipment === 'none' && (ON_A_BAR.test(r.name) || BAR_IDS.has(r.id))) r.equipment = 'other';
  if (NOT_FOR_BEGINNERS.has(r.id) && r.level === 'beginner') r.level = 'intermediate';
}

const exercises: ExerciseRow[] = [...rows.values()]
  .map((r) => {
    const tags = tagsOf(r);
    // Left out of the JSON when empty.
    return { ...r, focus: focusOf(r.name, r.primary), tags: tags.length ? tags : undefined };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

const file: ExercisesFile = {
  version: 2,
  source:
    `free-exercise-db (github.com/yuhonas/free-exercise-db @ ${EXERCISE_DB.commit.slice(0, 7)}), ` +
    `exercises written for this app, wger.de (snapshot of ${wger.fetchedAt})`,
  exercises,
};

const outPath = join(OUT_DIR, 'exercises.json');
await writeFile(outPath, JSON.stringify(file) + '\n');

const bySource = (s: ExerciseRow['source']) => exercises.filter((e) => e.source === s).length;
console.log(`Wrote ${exercises.length} exercises to ${outPath}`);
console.log(
  `  free-exercise-db ${bySource(undefined)} (${Object.keys(FOLD).length} folded into variations, ${relabelled.length} relabelled), ` +
    `written for this app ${bySource('authored')}, wger ${wgerAdded} (+${wgerFolded} as variations)`,
);
console.log(`  wger skipped: ${Object.entries(skipped).map(([k, v]) => `${k} ${v}`).join(', ')}`);
const tagged = (tag: ExerciseTag) => exercises.filter((e) => e.tags?.includes(tag)).length;
console.log(`  calisthenics ${tagged('calisthenics')}, flexibility ${tagged('flexibility')}`);

const counts = SUB_MUSCLES.map((sub) => `${sub.id} ${exercises.filter((e) => e.focus.includes(sub.id)).length}`);
console.log(`Focus exercises per detailed muscle: ${counts.join(', ')}`);

if (showReport) {
  console.log(`\nRelabelled (no plain version to fold into):\n  ${relabelled.join('\n  ')}`);
  for (const sub of SUB_MUSCLES) {
    const names = exercises.filter((e) => e.focus.includes(sub.id)).map((e) => e.name);
    console.log(`\n${sub.id} (${names.length}): ${names.join(' | ')}`);
  }
}
