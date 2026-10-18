// The cards the player has found, kept on the device. There are no accounts or backups: clearing
// the app's data or uninstalling it starts the collection again, like the videos watched.

import { CARD_CATEGORIES, type CardCategory } from './data/cards';
import { CARDS_BY_CATEGORY, drawCard, getCard, LIVE_CARDS } from './data/cardDraw';
import { createStore } from './storage';

export interface CollectionState {
  /** Card ids, in the order found. May hold ids of cards since retired: see `ownedIds`. */
  owned: string[];
  /** Found cards the player has opened, so the rest can show as new. */
  seen: string[];
  /** The day the last free card was opened, 'YYYY-MM-DD' on the phone's clock. */
  lastFreeDay: string | null;
}

const store = createStore<CollectionState>('collection-v1', { owned: [], seen: [], lastFreeDay: null });

export const loadCollection = store.load;

export function useCollection(): CollectionState {
  return store.useValue();
}

export function useCollectionLoaded(): boolean {
  return store.useLoaded();
}

/** The cards found that are still in play, so a retired card never counts. */
export function ownedIds(state: CollectionState): string[] {
  return state.owned.filter((id) => getCard(id));
}

export interface Progress {
  found: number;
  total: number;
}

export function collectionProgress(state: CollectionState): Progress & { byCategory: Record<CardCategory, Progress> } {
  const owned = new Set(ownedIds(state));
  const byCategory = Object.fromEntries(
    CARD_CATEGORIES.map(({ id }) => [
      id,
      { found: CARDS_BY_CATEGORY[id].filter((card) => owned.has(card.id)).length, total: CARDS_BY_CATEGORY[id].length },
    ]),
  ) as Record<CardCategory, Progress>;
  return { found: owned.size, total: LIVE_CARDS.length, byCategory };
}

/**
 * Gives one card the player doesn't have, picked at random from all categories, for a video
 * watched to the end. Draws and saves in one step, so two quick rewards can't give the same card.
 * Returns its id, or null when every card is found.
 */
export function grantCard(): string | null {
  let granted: string | null = null;
  store.update((state) => {
    granted = drawCard(state.owned, 'any');
    return granted ? { owned: [...state.owned, granted] } : {};
  });
  return granted;
}

/** 'YYYY-MM-DD' for a moment, on the phone's clock. */
export function dayKey(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** The coming midnight on the phone's clock, when the next free card is ready. */
export function nextMidnight(now: Date): Date {
  return new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
}

/**
 * Whether today's free card is waiting: once per calendar day on the phone's clock. A day that's
 * still ahead (the phone's clock was set back) holds the card back, except when it's more than a
 * day ahead, which means the clock was wrong when it was opened.
 */
export function freeCardReady(state: CollectionState, now: Date): boolean {
  const last = state.lastFreeDay;
  if (!last) return true;
  const today = dayKey(now);
  return last < today || last > dayKey(nextMidnight(now));
}

/** Opens today's free card: no video needed. Returns its id, or null if it isn't ready or none is left. */
export function claimFreeCard(now: Date = new Date()): string | null {
  let granted: string | null = null;
  store.update((state) => {
    if (!freeCardReady(state, now)) return {};
    granted = drawCard(state.owned, 'any');
    return granted ? { owned: [...state.owned, granted], lastFreeDay: dayKey(now) } : {};
  });
  return granted;
}

/** Marks a found card as opened, so it no longer shows as new. */
export function markCardSeen(id: string) {
  if (store.get().seen.includes(id)) return;
  store.update(({ seen }) => ({ seen: [...seen, id] }));
}
