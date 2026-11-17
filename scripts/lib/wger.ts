// wger's exercises: trimming the API download into the pinned snapshot (data/wger-exercises.json),
// and turning snapshot entries into rows shaped like the rest of the exercise data.
// See scripts/build-exercises.ts for how they are merged and de-duplicated.

import type { Equipment, ExerciseCategory, ExerciseRow, Muscle } from '../../src/data/types.ts';
import { BALL_TIP, EZ_BAR_TIP } from '../exercise-variations.ts';

/** One exercise as returned by https://wger.de/api/v2/exerciseinfo/, as far as we read it. */
export interface WgerApiExercise {
  id: number;
  category: { name: string };
  muscles: { id: number }[];
  muscles_secondary: { id: number }[];
  equipment: { name: string }[];
  license_author: string | null;
  translations: { name: string; language: number; description: string; license: number; license_author: string | null }[];
}

/** What the snapshot keeps of each exercise: the fields the build uses, and only the English text. */
export interface WgerExercise {
  id: number;
  category: string;
  muscles: number[];
  musclesSecondary: number[];
  equipment: string[];
  author: string | null;
  english: { name: string; description: string; license: number; author: string | null } | null;
}

export interface WgerSnapshot {
  fetchedAt: string;
  source: string;
  exercises: WgerExercise[];
}

const ENGLISH = 2;

export function trimWger(results: WgerApiExercise[]): WgerExercise[] {
  return results
    .map((e) => {
      const t = e.translations.find((tr) => tr.language === ENGLISH);
      return {
        id: e.id,
        category: e.category.name,
        muscles: e.muscles.map((m) => m.id),
        musclesSecondary: e.muscles_secondary.map((m) => m.id),
        equipment: e.equipment.map((q) => q.name),
        author: e.license_author,
        english: t ? { name: t.name, description: t.description, license: t.license, author: t.license_author } : null,
      };
    })
    .sort((a, b) => a.id - b.id);
}

/** One exercise per line, so updating the snapshot gives a readable diff. */
export function formatSnapshot(snapshot: WgerSnapshot): string {
  const lines = snapshot.exercises.map((e) => JSON.stringify(e));
  return (
    `{"fetchedAt":${JSON.stringify(snapshot.fetchedAt)},"source":${JSON.stringify(snapshot.source)},"exercises":[\n` +
    `${lines.join(',\n')}\n]}\n`
  );
}

/** wger's license ids (https://wger.de/api/v2/license/). All allow reuse with credit. */
const LICENSES: Record<number, NonNullable<ExerciseRow['license']>> = {
  1: 'CC BY-SA 3.0',
  2: 'CC BY-SA 4.0',
  3: 'CC0',
  4: 'CC BY 4.0',
  5: 'ODbL',
};

const MUSCLES: Record<number, Muscle> = {
  1: 'biceps', // Biceps brachii
  2: 'shoulders', // Anterior deltoid
  3: 'chest', // Serratus anterior
  4: 'chest', // Pectoralis major
  5: 'triceps', // Triceps brachii
  6: 'abdominals', // Rectus abdominis
  7: 'calves', // Gastrocnemius
  8: 'glutes', // Gluteus maximus
  9: 'traps', // Trapezius
  10: 'quadriceps', // Quadriceps femoris
  11: 'hamstrings', // Biceps femoris
  12: 'lats', // Latissimus dorsi
  13: 'biceps', // Brachialis
  14: 'abdominals', // Obliquus externus abdominis
  15: 'calves', // Soleus
};

/** wger categories that are a single muscle group ("Arms", "Back" and "Legs" are not). */
const CATEGORY_MUSCLES: Partial<Record<string, Muscle>> = {
  Abs: 'abdominals',
  Calves: 'calves',
  Chest: 'chest',
  Shoulders: 'shoulders',
};

/** What a wger exercise uses, in priority order when it lists several things. */
type WgerGear = Equipment | 'ezbar' | 'swissball';
const EQUIPMENT_PRIORITY: [string, WgerGear][] = [
  ['Barbell', 'barbell'],
  ['SZ-Bar', 'ezbar'],
  ['Dumbbell', 'dumbbell'],
  ['Kettlebell', 'kettlebells'],
  ['Cable machine', 'cable'],
  ['Resistance band', 'bands'],
  ['Swiss Ball', 'swissball'],
  ['Pull-up bar', 'other'],
  ['Bench', 'other'],
  ['Incline bench', 'other'],
  ['Gym mat', 'none'],
  ['none (bodyweight exercise)', 'none'],
];

/** Common words from translations filed as English by mistake. */
const NOT_ENGLISH = /\b(de|del|con|alle|traseras|patadas|isometria|parallele|bizeps|mit|und|sentadillas?|flexiones|abdominales|übung)\b/i;
/** Swimming drills and breathing exercises, which don't fit a muscle-based exercise finder. */
const OFF_TOPIC = /swim|kickboard|kick with board|bobbing|stroke-and-roll|breathing|radio taiso/i;
/** Equipment named in the exercise name wins over wger's equipment list, which is sometimes wrong. */
const NAMED_EQUIPMENT: [RegExp, Equipment][] = [
  [/\bbarbell\b|\bbb\b/i, 'barbell'],
  [/\bdumbb?ells?\b|\bdb\b/i, 'dumbbell'],
  [/\bkettlebells?\b|\bkb\b/i, 'kettlebells'],
  [/\bcable\b/i, 'cable'],
  [/\bbands?\b|\belastic\b/i, 'bands'],
];

const MACHINE_NAME = /machine|leg press|smith|hackenschmi|hack squat|pec deck|butterfly|chest press|leg extension|leg curl/i;
const CABLE_NAME = /cable|pulley|pull ?down|push ?down|face ?pull/i;
const JUMP_NAME = /\b(jump|jumping|jumps|plyo|plyometric|hops?|bounds?|bounding)\b/i;

export interface WgerCandidate {
  row: Omit<ExerciseRow, 'focus'>;
  /** Uses an EZ/SZ bar, an exercise ball, or is a jumping version: fold into a plain exercise if there is one. */
  variant?: 'ezbar' | 'swissball' | 'jump';
}

export type SkipReason = 'license' | 'not English' | 'off-topic' | 'no muscle' | 'short description' | 'wrong description';

/** Text wger fills in when an importer had no description to give. */
const PLACEHOLDER = /^Custom description created by the .* importer/i;
/** Exercises whose description is not about the exercise, by wger id. */
const WRONG_DESCRIPTION = new Set([
  1717, // "Neck Extension", described as a cable triceps exercise
  1838, // "Banded Shoulder Drills", which only point to a video
  2639, // "Roman Chair RDLS", a note from someone whose description wouldn't save
]);

function decode(html: string): string {
  return html
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&rsquo;/g, '’')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&[a-z]+;/g, ' ');
}

/**
 * Plain text without links or translator credits, which the app can't open or doesn't need:
 * "Start at an active hang: https://…" keeps "Start at an active hang".
 */
const tidy = (s: string) =>
  decode(s.replace(/<[^>]+>/g, ' '))
    .replace(/Translated with www\.DeepL\.com\/Translator \(free version\)/gi, ' ')
    .replace(/[\s:]*\bhttps?:\/\/\S+[\s.]*/g, ' ')
    // Pointers to wger's pictures, which the app doesn't show.
    .replace(/\s*\(picture \d+\)|\s*\bSee (the )?pictures?\./gi, '')
    // Numbers typed into a list item, as in "Get into a crawling posture.2. Draw your abdomen in".
    .replace(/([.!?])\d+\.(?=\s)/g, '$1')
    // Sentences written without a space between them: "toes pointed up.Repeat", "(picture 1).Keeping".
    .replace(/([a-z)"’][.!?])(?=[A-Z(])/g, '$1 ')
    .replace(/"([A-Z][a-z]+:)/g, '" $1')
    .replace(/\s+/g, ' ')
    // The space a closing tag leaves before a stop: "<em>…round forwards</em>.".
    .replace(/ ([.,!?])(?=\s|$)/g, '$1')
    .replace(/^[-•*\d.)\s]+/, '')
    .trim()
    // A stray letter typed after the last full stop: "Grab the handles on the sides.b".
    .replace(/([.!?])[a-z]$/, '$1');

/** Sentences that only point to a video, which is gone with its link. */
const VIDEO_POINTER = /\b(click here|see the attached)\b.*\bvideo\b|\bvideo\b.*\bclick here\b/i;
/** Where one sentence ends and the next begins: a stop and a space, but not in "i.e. 45 seconds". */
const SENTENCE_BREAK = /(?<=[.!?])(?<!\b(?:e\.g|i\.e|etc|vs|approx)\.)\s+/;

/** List items if the description has them, otherwise sentences grouped into short steps. */
export function stepsFromHtml(html: string): string[] {
  const items = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((m) => tidy(m[1]))
    .filter((s) => s && !VIDEO_POINTER.test(s));
  if (items.length >= 2) return items;
  const text = tidy(html);
  // Splitting at breaks keeps every word, where "(e.g., your right leg)" once lost "e.g.".
  const sentences = text
    .split(SENTENCE_BREAK)
    .map((s) => s.trim())
    .filter((s) => s && !VIDEO_POINTER.test(s));
  const steps: string[] = [];
  for (const sentence of sentences) {
    const last = steps.at(-1);
    if (last && last.length + sentence.length < 140) steps[steps.length - 1] = `${last} ${sentence}`;
    else steps.push(sentence);
  }
  return steps.map((s) => s.charAt(0).toUpperCase() + s.slice(1));
}

/** Title Case like the rest of the data, without wger's "HD" and "- NB" markers. */
function cleanName(raw: string): string {
  return raw
    .replace(/\s+/g, ' ')
    .replace(/\s*-\s*NB$|\s+HD$|[:\s]+$/g, '')
    .trim()
    .replace(/(^|[\s(/-])([a-z])/g, (_, before: string, letter: string) => before + letter.toUpperCase());
}

export function convertWger(e: WgerExercise): WgerCandidate | SkipReason {
  const t = e.english;
  if (!t) return 'not English';
  const license = LICENSES[t.license];
  if (!license) return 'license';
  const name = cleanName(t.name);
  // Translations are sometimes filed under the wrong language.
  if (!/^[A-Za-z0-9 \-()/',.&+°:]+$/.test(name) || NOT_ENGLISH.test(name)) return 'not English';
  if (OFF_TOPIC.test(name)) return 'off-topic';

  // Without listed muscles, a category that names one muscle group still says what it trains.
  const listedMuscles = [...new Set(e.muscles.map((id) => MUSCLES[id]).filter(Boolean))];
  const primary = listedMuscles.length > 0 ? listedMuscles : CATEGORY_MUSCLES[e.category] ? [CATEGORY_MUSCLES[e.category]!] : [];
  if (primary.length === 0) return 'no muscle';
  const secondary = [...new Set(e.musclesSecondary.map((id) => MUSCLES[id]).filter(Boolean))].filter(
    (m) => !primary.includes(m),
  );

  if (WRONG_DESCRIPTION.has(e.id)) return 'wrong description';
  const steps = stepsFromHtml(t.description ?? '');
  if (steps.join(' ').length < 80 || PLACEHOLDER.test(steps.join(' '))) return 'short description';

  const listed = EQUIPMENT_PRIORITY.filter(([wgerName]) => e.equipment.includes(wgerName)).map(([, gear]) => gear);
  // Only a name that says so makes a move a variation; wger's equipment lists are sometimes wrong.
  const ezBarName = /\b(ez|sz)[- ]?bar\b/i.test(name);
  const ballName = /\b(swiss|stability|exercise|physio) ?ball\b/i.test(name);
  // A rope or cable move that wger also files under the SZ bar (as the pushdowns are) is a cable move.
  const cableMove = CABLE_NAME.test(name) || /cable|pulley|rope attachment/i.test(steps.join(' '));
  const ezBar = ezBarName || (listed.includes('ezbar') && !cableMove);
  // wger sometimes lists an exercise ball for a medicine ball.
  const ball = ballName || (listed.includes('swissball') && !/medicine ball/i.test(steps.join(' ')));
  const jump = JUMP_NAME.test(name);

  let equipment: Equipment = (listed.find((g) => g !== 'ezbar' && g !== 'swissball') as Equipment | undefined) ?? 'other';
  const named = NAMED_EQUIPMENT.find(([pattern]) => pattern.test(name));
  if (ezBar) equipment = 'barbell';
  else if (named) equipment = named[1];
  else if (equipment === 'other' || equipment === 'none') {
    if (MACHINE_NAME.test(name)) equipment = 'machine';
    else if (cableMove) equipment = 'cable';
  }

  let category: ExerciseCategory = 'strength';
  if (e.category === 'Cardio') category = 'cardio';
  else if (/stretch/i.test(name)) category = 'stretching';

  const variant = ezBarName ? 'ezbar' : ballName ? 'swissball' : jump ? 'jump' : undefined;
  const tips = ezBar ? [EZ_BAR_TIP] : ball && equipment === 'other' ? [BALL_TIP] : undefined;

  return {
    row: {
      id: `wger-${e.id}`,
      name,
      level: 'intermediate',
      category,
      equipment,
      primary,
      secondary,
      force: null,
      mechanic: null,
      steps,
      source: 'wger',
      author: (t.author || e.author || '').trim() || 'wger.de contributors',
      license,
      ...(tips ? { tips } : {}),
    },
    variant,
  };
}
