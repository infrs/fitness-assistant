// What a rewarded video gives, wherever it's watched (Themes & badges, or the offer on a page):
// one step toward the next theme, and one card the player doesn't have yet.

import { grantCard } from '../collection';
import { t } from '../i18n';
import { isThemeUnlocked, THEMES, type ThemeDef } from '../theme';
import { getSupport, perksOf, updateSupport, type SupportState } from './store';

/** The theme the videos are counting toward, if any is left to unlock. */
export function nextTheme(support: SupportState): ThemeDef | undefined {
  return perksOf(support).allThemes ? undefined : THEMES.find((t) => t.palette && !isThemeUnlocked(t, support));
}

/** A card to turn over, with the line above it. */
export interface Reveal {
  cardId: string;
  heading: string;
  note?: string;
}

/**
 * Rewards a video watched to the end: counts it toward the themes, switches to the theme it
 * unlocked if any, and gives one card the player doesn't have yet. Returns that card to turn
 * over, saying what the video also did for the themes, or null when every card is already found.
 */
export function rewardVideo(): Reveal | null {
  const before = getSupport();
  updateSupport((s) => ({ videosWatched: s.videosWatched + 1 }));
  const after = getSupport();
  const unlocked = THEMES.find((theme) => theme.palette && !isThemeUnlocked(theme, before) && isThemeUnlocked(theme, after));
  if (unlocked) updateSupport(() => ({ themeId: unlocked.id }));
  const toward = unlocked ? undefined : nextTheme(after);
  const cardId = grantCard();
  if (!cardId) return null;
  return {
    cardId,
    heading: t('New card'),
    note: unlocked
      ? t('Theme unlocked: {theme}', { theme: t(unlocked.name) })
      : toward
        ? t('+1 toward {theme}', { theme: t(toward.name) })
        : undefined,
  };
}
