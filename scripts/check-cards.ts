// Checks the collectible cards in src/data/cards.ts before anyone reads them: the shape of each
// card, the length limits, a source on every card, words a health card must not use, links to
// pages that exist, and the draw rules (every card can be drawn, never twice). It also flags cards
// whose wording overlaps what the app already says, because a card must teach something new; a
// person reads every flagged card.
//
// Run with `npm run check:cards`. Errors make it exit with an error; overlaps and absolute words
// are warnings to read, not errors.

import { readFileSync } from 'node:fs';
import { CARD_CATEGORIES, CARD_KINDS, CARDS, type CardDef } from '../src/data/cards.ts';
import { descriptions, exercises } from './lib/translatable.ts';

// After translatable.ts, which teaches Node to resolve the data files' imports without ".ts".
const { drawCard, LIVE_CARDS } = await import('../src/data/cardDraw.ts');
const { NUTRIENTS } = await import('../src/data/nutrients.ts');

const TITLE_CHARACTERS = 36;
const BODY_CHARACTERS = 200;
const BODY_WORDS = 30;

/** Never on a card: promises, cures and wellness-industry words. */
const BANNED = [
  /\bcur(e|es|ed|ing)\b/i,
  /\bdetox/i,
  /\bmiracle/i,
  /\bguarantee/i,
  /\bsuperfoods?\b/i,
  /\btoxins?\b/i,
  /\bcleanse/i,
  /\bboost(s|ing)? (your )?immun/i,
  /\blose weight fast\b/i,
  /\bfat[- ]burning\b/i,
  /\bmelts? (away )?fat\b/i,
  /\banti-?ageing|anti-?aging/i,
  /\bprevents? (cancer|disease|dementia)/i,
  /\bsupplements?\b/i,
  /\bdos(e|es|age)\b/i,
];

/** Words that make a claim absolute; fine for plain anatomy, worth a second look anywhere else. */
const ABSOLUTE = /\b(always|never|all|every|proven|proves|only)\b/i;

const errors: string[] = [];
const warnings: string[] = [];
const error = (card: CardDef | string, message: string) =>
  errors.push(`error    ${typeof card === 'string' ? card : card.id}: ${message}`);
const warn = (card: CardDef, message: string) => warnings.push(`warning  ${card.id}: ${message}`);

// The shape of each card.
const categories = new Set(CARD_CATEGORIES.map((c) => c.id));
const kinds = new Set(CARD_KINDS.map((k) => k.id));
const nutrientKeys = new Set(NUTRIENTS.map((n: { key: string }) => n.key));
const foodIds = new Set(
  (JSON.parse(readFileSync('src/data/foods.json', 'utf8')) as { foods: { id: number }[] }).foods.map((f) => f.id),
);
const exerciseIds = new Set(exercises().map((e) => e.id));
const seenIds = new Set<string>();
const seenTitles = new Map<string, string>();

for (const card of CARDS) {
  if (seenIds.has(card.id)) error(card, 'the id is used twice');
  seenIds.add(card.id);
  if (!categories.has(card.category)) error(card, `unknown category "${card.category}"`);
  if (!kinds.has(card.kind)) error(card, `unknown kind "${card.kind}"`);
  if (!new RegExp(`^${card.category}-\\d{3}$`).test(card.id)) error(card, `the id should look like "${card.category}-001"`);
  if (card.retired) continue;

  const title = card.title.trim();
  const body = card.body.trim();
  if (!title) error(card, 'no title');
  if (title.length > TITLE_CHARACTERS) error(card, `the title has ${title.length} characters (up to ${TITLE_CHARACTERS})`);
  if (body.length > BODY_CHARACTERS) error(card, `the body has ${body.length} characters (up to ${BODY_CHARACTERS})`);
  const words = body.split(/\s+/).filter(Boolean).length;
  if (words > BODY_WORDS) error(card, `the body has ${words} words (up to ${BODY_WORDS})`);
  if (!card.source.trim()) error(card, 'no source');
  if (/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u.test(title + body)) error(card, 'emoji');
  if (/'/.test(title + body)) error(card, 'a straight apostrophe: the app writes ’');

  const lower = seenTitles.get(title.toLowerCase());
  if (lower) error(card, `the same title as ${lower}`);
  seenTitles.set(title.toLowerCase(), card.id);

  for (const pattern of BANNED) {
    const match = `${title} ${body}`.match(pattern);
    if (match) error(card, `"${match[0]}" is not for cards (see the plan's content rules)`);
  }
  const absolute = `${title} ${body}`.match(ABSOLUTE);
  if (absolute) warn(card, `"${absolute[0]}" makes it absolute: is it true without exception?`);

  const related = card.related;
  if (related?.to === 'nutrient' && !nutrientKeys.has(related.key)) error(card, `no nutrient "${related.key}"`);
  if (related?.to === 'food' && !foodIds.has(related.id)) error(card, `no food ${related.id}`);
  if (related?.to === 'exercise' && !exerciseIds.has(related.id)) error(card, `no exercise "${related.id}"`);
}

// Overlap with what the app already says.
const STOPWORDS = new Set(
  (
    'a an and are as at be because been but by can do does don’t for from had has have how i if in into is it its it’s ' +
    'just less like more most much no not of on one or so some than that the their them then there these they this ' +
    'those to too up us usually was we were what when where which while who why will with you your often tends tend ' +
    'about after before over under between each other any all also only very even'
  ).split(' '),
);

const tokens = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, '’')
    .replace(/[^a-z0-9’%-]+/g, ' ')
    .split(' ')
    .filter(Boolean);
const stem = (word: string) => word.replace(/’s$/, '').replace(/(ies)$/, 'y').replace(/(es|s)$/, '');
const contentWords = (text: string) => new Set(tokens(text).filter((w) => !STOPWORDS.has(w)).map(stem));

/** Runs of five words, keeping only runs with at least three words that carry meaning. */
function shingles(text: string): Set<string> {
  const words = tokens(text);
  const runs = new Set<string>();
  for (let i = 0; i + 5 <= words.length; i++) {
    const run = words.slice(i, i + 5);
    if (run.filter((w) => !STOPWORDS.has(w)).length >= 3) runs.add(run.join(' '));
  }
  return runs;
}

const corpus: { text: string; where: string }[] = [];
for (const [group, texts] of await descriptions()) {
  for (const text of texts) corpus.push({ text, where: group });
}
for (const exercise of exercises()) {
  for (const line of [...exercise.steps, ...(exercise.tips ?? [])]) corpus.push({ text: line, where: `exercise ${exercise.id}` });
}
// Sentences, so one long description doesn't match everything.
const sentences = corpus.flatMap(({ text, where }) =>
  text
    .split(/(?<=[.!?])\s+/)
    .filter((s) => s.split(' ').length >= 5)
    .map((sentence) => ({ sentence, where, words: contentWords(sentence) })),
);
const corpusRuns = new Map<string, string>();
for (const { sentence, where } of sentences) for (const run of shingles(sentence)) if (!corpusRuns.has(run)) corpusRuns.set(run, where);

const live = CARDS.filter((card) => !card.retired);
for (const card of live) {
  const text = `${card.title}. ${card.body}`;
  for (const run of shingles(text)) {
    const where = corpusRuns.get(run);
    if (where) warn(card, `says "${run}", as the app does in ${where}`);
  }
  const words = contentWords(text);
  for (const { sentence, where, words: other } of sentences) {
    const shared = [...words].filter((w) => other.has(w));
    const similarity = shared.length / (words.size + other.size - shared.length);
    if (shared.length >= 5 && similarity >= 0.3) {
      warn(card, `shares ${shared.length} words (${shared.join(', ')}) with ${where}: "${sentence}"`);
    }
  }
}
// And between cards.
for (let i = 0; i < live.length; i++) {
  for (let j = i + 1; j < live.length; j++) {
    const a = contentWords(`${live[i].title}. ${live[i].body}`);
    const b = contentWords(`${live[j].title}. ${live[j].body}`);
    const shared = [...a].filter((w) => b.has(w));
    if (shared.length >= 5 && shared.length / (a.size + b.size - shared.length) >= 0.3) {
      warn(live[j], `close to ${live[i].id}: shares ${shared.join(', ')}`);
    }
  }
}

// The draw: from nothing, every card comes once, in some order, and then nothing.
{
  let seed = 7;
  const random = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const owned: string[] = [];
  for (let i = 0; i < LIVE_CARDS.length; i++) {
    const id = drawCard(owned, 'any', random);
    if (!id) error('draw', `stopped after ${owned.length} of ${LIVE_CARDS.length} cards`);
    else if (owned.includes(id)) error('draw', `gave ${id} twice`);
    else owned.push(id);
  }
  if (drawCard(owned, 'any', random) !== null) error('draw', 'gave a card after every card was found');
  for (const { id } of CARD_CATEGORIES) {
    const card = drawCard([], id, random);
    if (card && !card.startsWith(`${id}-`)) error('draw', `drew ${card} for ${id}`);
  }
  // An id the cards no longer have doesn't stop the draw.
  if (!drawCard(['gone-999'], 'any', random)) error('draw', 'an unknown owned id stopped the draw');
}

for (const line of [...errors, ...warnings]) console.log(line);

const byKind = CARD_KINDS.map(({ id }) => `${live.filter((c) => c.kind === id).length} ${id}`).join(', ');
const byCategory = CARD_CATEGORIES.map(({ id }) => `${live.filter((c) => c.category === id).length} ${id}`).join(', ');
console.log(`\n${live.length} cards (${byKind}; ${byCategory}): ${errors.length} errors, ${warnings.length} warnings`);
if (errors.length) process.exitCode = 1;
