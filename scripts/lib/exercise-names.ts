// Name matching for merging exercise sources: "Barbell Bench Press - Medium Grip" and
// wger's "Bench Press" (barbell) should count as the same exercise.

import type { Equipment } from '../../src/data/types.ts';

const SYNONYMS: [RegExp, string][] = [
  [/\b(ez|sz)[- ]?(curl )?bar\b/g, 'ezbar'],
  [/\bdb\b/g, 'dumbbell'],
  [/\bbb\b/g, 'barbell'],
  [/\bkb\b/g, 'kettlebell'],
  [/\bkettlebells\b/g, 'kettlebell'],
  [/\bpush[- ]?ups?\b/g, 'pushup'],
  [/\bpull[- ]?ups?\b/g, 'pullup'],
  [/\bchin[- ]?ups?\b/g, 'chinup'],
  [/\bsit[- ]?ups?\b/g, 'situp'],
  [/\bstep[- ]?ups?\b/g, 'stepup'],
  [/\bpull[- ]?downs?\b/g, 'pulldown'],
  [/\bpush[- ]?downs?\b/g, 'pushdown'],
  [/\bbench ?press\b/g, 'benchpress'],
  [/\bflyes\b|\bflys\b|\bflies\b/g, 'fly'],
  [/\bskull ?crushers?\b/g, 'skullcrusher'],
  [/\b(swiss|stability|physio|exercise) ?ball\b/g, 'swissball'],
  [/\brdls?\b/g, 'romanian deadlift'],
  [/\bpress[- ]?ups?\b/g, 'pushup'],
  [/\baustralian pullup\b/g, 'inverted row'],
  [/\bab wheel\b/g, 'ab roller'],
  [/\bdead ?bugs?\b/g, 'deadbug'],
  [/\bface ?pulls?\b/g, 'facepull'],
  [/\bunilateral\b|\bone[- ]?(arm|leg)(ed)?\b|\bsingle[- ]?(arm|leg)\b/g, 'single'],
  [/\b(front|high) plank\b/g, 'plank'],
  [/\bwall squat\b/g, 'wall sit'],
  // Older wger names, translated from German.
  [/\browing\b/g, 'row'],
  [/\bpendelay\b/g, 'pendlay'],
  [/\bsitting\b/g, 'seated'],
  [/\bmulti ?press\b/g, 'smith machine'],
  [/\bhackensch(mitt|midt)\b/g, 'hack squat'],
  [/\bcross[- ]over\b/g, 'crossover'],
  [/\bwood ?(chopper|chop)s?\b/g, 'woodchop'],
  [/\bhammer ?curls?\b/g, 'hammer curl'],
  [/\bnegative crunch/g, 'decline crunch'],
  [/\brack deadlifts?\b/g, 'rack pull'],
  [/\bbetween two benches\b/g, 'bench'],
  // The side you train, or wger's video-quality marker, doesn't make a different exercise.
  [/\b(left|right)( leg| arm| side)?\b/g, ' '],
  [/\bhd\b/g, ' '],
];

const STOPWORDS = new Set([
  'with', 'the', 'a', 'an', 'on', 'of', 'to', 'and', 'using', 'medium', 'grip', 'version', 'exercise', 'in', 'from',
  'your', 'for', 'bicep', 'tricep', 'abdominal',
]);

const EQUIPMENT_TOKEN: Partial<Record<Equipment, string>> = {
  barbell: 'barbell',
  dumbbell: 'dumbbell',
  kettlebells: 'kettlebell',
  cable: 'cable',
  bands: 'band',
  machine: 'machine',
};

function singular(token: string): string {
  if (token.length <= 3 || !token.endsWith('s') || token.endsWith('ss')) return token;
  return /(ch|sh|x|ss)es$/.test(token) ? token.slice(0, -2) : token.slice(0, -1);
}

/** The words of a name that matter for matching, plus the equipment it uses. */
export function nameTokens(name: string, equipment?: Equipment): Set<string> {
  let text = name.toLowerCase().replace(/\([^)]*\)/g, ' ');
  for (const [pattern, replacement] of SYNONYMS) text = text.replace(pattern, replacement);
  const tokens = new Set(
    text
      .split(/[^a-z0-9]+/)
      .map(singular)
      .filter((t) => t && !STOPWORDS.has(t)),
  );
  const equipmentToken = equipment && EQUIPMENT_TOKEN[equipment];
  if (equipmentToken) tokens.add(equipmentToken);
  return tokens;
}

export function sameTokens(a: Set<string>, b: Set<string>): boolean {
  return a.size === b.size && [...a].every((t) => b.has(t));
}

/** True when every token of `a` is in `b`: `a` is a more generic name for the same move. */
export function isSubset(a: Set<string>, b: Set<string>): boolean {
  return [...a].every((t) => b.has(t));
}

/**
 * Whether `candidate` names the same exercise as `existing`: the same words, a more generic
 * name ("Dips" for "Parallel Bar Dip"), or one extra word ("Reverse Nordic Curl").
 */
export function sameExercise(candidate: Set<string>, existing: Set<string>): boolean {
  return (
    sameTokens(candidate, existing) ||
    isSubset(candidate, existing) ||
    (existing.size >= 2 && candidate.size - existing.size <= 1 && isSubset(existing, candidate))
  );
}
