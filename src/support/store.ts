// What the user has unlocked, saved on the device. There are no accounts: badges come back
// from Google Play after a reinstall, but videos watched and tips given live only here.

import { createStore } from '../storage';
import type { ThemeId } from '../theme';
import { DIAMOND_TIPS_USD, GOLD_TIPS_USD } from './config';

export interface SupportState {
  /** Rewarded videos watched to the end. */
  videosWatched: number;
  themeId: ThemeId;
  /** The theme whose background goes behind the theme's colours; null for the theme's own. */
  backgroundId: ThemeId | null;
  /** The theme whose app icon is picked; null for the default, Light's, whatever the theme (see appIcons.ts). */
  iconId: ThemeId | null;
  /** Bought the Gold supporter badge. */
  gold: boolean;
  /** Bought the Diamond supporter badge. */
  diamond: boolean;
  /** All tips so far, in US dollars (each tip's list price). */
  tipsUsd: number;
  /** Google Play order numbers already credited, so no purchase counts twice; sent with the credits name. */
  orders: string[];
  /** Name sent for the credits. */
  creditName: string | null;
  /** Saw the thank-you that asks for a name for the credits (shown once, when the credits are earned). */
  creditsAsked: boolean;
}

const DEFAULTS: SupportState = {
  videosWatched: 0,
  themeId: 'light',
  backgroundId: null,
  iconId: null,
  gold: false,
  diamond: false,
  tipsUsd: 0,
  orders: [],
  creditName: null,
  creditsAsked: false,
};

const store = createStore<SupportState>('support-v1', DEFAULTS);

export const loadSupport = store.load;
export const getSupport = store.get;
export const updateSupport = store.update;

export function useSupport(): SupportState {
  return store.useValue();
}

export function useSupportLoaded(): boolean {
  return store.useLoaded();
}

export interface Perks {
  /** Every theme, whatever the videos watched. */
  allThemes: boolean;
  /** No pop-ups on pages asking to share the app or offering a video for a card. */
  noPrompts: boolean;
  /** A place in the app's credits. */
  credits: boolean;
  badge: 'gold' | 'diamond' | null;
}

/** Diamond includes everything in Gold. Tips that add up to a badge's price give its rewards, without the badge. */
export function perksOf(support: SupportState): Perks {
  const gold = support.gold || support.diamond || support.tipsUsd >= GOLD_TIPS_USD;
  return {
    allThemes: gold,
    noPrompts: gold,
    credits: support.diamond || support.tipsUsd >= DIAMOND_TIPS_USD,
    badge: support.diamond ? 'diamond' : support.gold ? 'gold' : null,
  };
}
