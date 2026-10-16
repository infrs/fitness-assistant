// Ad units, store products and contact details for themes, badges and tips.
// Before publishing, fill in LIVE_REWARDED_AD_UNIT and CREDITS_EMAIL, and create the products
// below in Play Console with the same ids.

/** Google's sample rewarded ad unit: it always shows test ads, so it's safe to tap in development. */
const TEST_REWARDED_AD_UNIT = 'ca-app-pub-3940256099942544/5224354917';

/** Your rewarded ad unit from AdMob (Apps → Ad units), like 'ca-app-pub-1234…/5678…'. */
const LIVE_REWARDED_AD_UNIT: string | null = 'ca-app-pub-3095418526265577/4723978448';

/** Development builds always use test ads; real ones would break AdMob's rules. */
export const REWARDED_AD_UNIT = !__DEV__ && LIVE_REWARDED_AD_UNIT ? LIVE_REWARDED_AD_UNIT : TEST_REWARDED_AD_UNIT;

/**
 * One-time products (Play Console → Monetize with Play → Products → One-time products), with
 * their price in US dollars. Badges are bought once and restored on reinstall; tips are
 * consumed, so they can be given again.
 */
export const GOLD_BADGE = { id: 'badge_gold', usd: 5 } as const;
export const DIAMOND_BADGE = { id: 'badge_diamond', usd: 10 } as const;
export const TIPS: readonly { id: string; usd: number }[] = [1, 2, 3, 4, 5, 7, 10, 15, 20].map((usd) => ({
  id: `tip_${usd}`,
  usd,
}));

/** Tips adding up to these amounts give everything Gold or Diamond gives, without the badge. */
export const GOLD_TIPS_USD = GOLD_BADGE.usd;
export const DIAMOND_TIPS_USD = DIAMOND_BADGE.usd;

/** Where Diamond supporters send the name they want in the credits. */
export const CREDITS_EMAIL = 'temporaldreams0@gmail.com';

/** How long someone reads a food or exercise before the share prompt shows. */
export const SHARE_PROMPT_DELAY_MS = 20_000;
