// Which card a video or the daily free card gives, and how the collection is counted. Pure
// functions with no React Native imports, so a Node script can test them.

import { CARD_CATEGORIES, CARDS, type CardCategory, type CardDef, type CardKind } from './cards';

/** The cards in play: every card that hasn't been retired, in collection order. */
export const LIVE_CARDS: readonly CardDef[] = CARDS.filter((card) => !card.retired);

const BY_ID = new Map(LIVE_CARDS.map((card) => [card.id, card]));

/** A card that's in play, or undefined for an unknown or retired id. */
export function getCard(id: string): CardDef | undefined {
  return BY_ID.get(id);
}

/** Each category's cards, in collection order. */
export const CARDS_BY_CATEGORY = {} as Record<CardCategory, readonly CardDef[]>;
for (const { id } of CARD_CATEGORIES) CARDS_BY_CATEGORY[id] = LIVE_CARDS.filter((card) => card.category === id);

/** A card's number in its category, from 1. */
export function cardNumber(card: CardDef): number {
  return CARDS_BY_CATEGORY[card.category].indexOf(card) + 1;
}

/** How many cards there are of each kind, for "How cards work". */
export function kindCounts(): Record<CardKind, number> {
  const counts: Record<CardKind, number> = { fact: 0, tip: 0, myth: 0 };
  for (const card of LIVE_CARDS) counts[card.kind]++;
  return counts;
}

/**
 * A card the player doesn't have yet, each equally likely, from one category or from all of them;
 * null when there's none left. Never a card they already own, so no video is wasted on a repeat.
 */
export function drawCard(
  ownedIds: readonly string[],
  category: CardCategory | 'any',
  random: () => number = Math.random,
): string | null {
  const owned = new Set(ownedIds);
  const pool = LIVE_CARDS.filter((card) => !owned.has(card.id) && (category === 'any' || card.category === category));
  if (pool.length === 0) return null;
  return pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))].id;
}
