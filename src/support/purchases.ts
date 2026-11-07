// Supporter badges and tips through Google Play Billing (expo-iap), which needs a development
// or store build: on the web (purchases.web.ts) and in Expo Go, buying is unavailable.

import { isRunningInExpoGo } from 'expo';
import type * as ExpoIap from 'expo-iap';
import { useEffect, useState } from 'react';
import { DIAMOND_BADGE, GOLD_BADGE, TIPS } from './config';
import { celebrate } from './celebration';
import { getSupport, loadSupport, updateSupport } from './store';

/** The billing SDK, or null in Expo Go, which doesn't include its native code. */
function iapSdk(): typeof ExpoIap | null {
  if (isRunningInExpoGo()) return null;
  try {
    // Required on first use, not imported, because loading it without its native code throws.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('expo-iap') as typeof ExpoIap;
  } catch {
    return null;
  }
}

const SKUS = [GOLD_BADGE.id, DIAMOND_BADGE.id, ...TIPS.map((t) => t.id)];
const TIP_USD = new Map(TIPS.map((t) => [t.id, t.usd]));

/** Badges asked for in this session: only those are celebrated when they come through, not ones restored. */
const requested = new Set<string>();

/** Gives the purchase's reward once, then tells Google Play it's done. */
async function credit(iap: typeof ExpoIap, purchase: ExpoIap.Purchase) {
  // A pending payment (e.g. cash at a shop) is credited when Google Play reports it paid.
  if (purchase.purchaseState !== 'purchased') return;
  const tip = TIP_USD.get(purchase.productId);
  const isNew = !getSupport().orders.includes(purchase.id);
  if (purchase.productId === GOLD_BADGE.id || purchase.productId === DIAMOND_BADGE.id || (tip !== undefined && isNew)) {
    const before = getSupport();
    const newBadge =
      purchase.productId === DIAMOND_BADGE.id && !before.diamond ? 'diamond' : purchase.productId === GOLD_BADGE.id && !before.gold && !before.diamond ? 'gold' : null;
    updateSupport((s) => ({
      gold: s.gold || purchase.productId === GOLD_BADGE.id,
      diamond: s.diamond || purchase.productId === DIAMOND_BADGE.id,
      tipsUsd: s.tipsUsd + (tip !== undefined && isNew ? tip : 0),
      orders: isNew ? [...s.orders, purchase.id] : s.orders,
    }));
    // A badge just bought gets its celebration; one restored after a reinstall doesn't.
    if (newBadge && requested.delete(purchase.productId)) celebrate(newBadge);
  }
  // Badges are acknowledged (Google refunds a purchase left unacknowledged for 3 days);
  // tips are consumed, so the same amount can be given again.
  const acknowledged = 'isAcknowledgedAndroid' in purchase && purchase.isAcknowledgedAndroid;
  if (tip !== undefined || !acknowledged) {
    await iap.finishTransaction({ purchase, isConsumable: tip !== undefined }).catch(() => {});
  }
}

let started: Promise<boolean> | null = null;

/**
 * Connects to Google Play once per launch and credits every purchase it reports: new ones,
 * ones paid while the app was closed, and badges bought before a reinstall.
 */
export function startPurchases(): Promise<boolean> {
  started ??= (async () => {
    const iap = iapSdk();
    if (!iap) return false;
    try {
      await loadSupport(); // so credited purchases aren't overwritten by the saved state
      await iap.initConnection();
      iap.purchaseUpdatedListener((purchase) => void credit(iap, purchase));
      for (const purchase of await iap.getAvailablePurchases()) await credit(iap, purchase);
      return true;
    } catch {
      return false;
    }
  })();
  return started;
}

export type StoreStatus = 'unavailable' | 'loading' | 'ready';

/** Prices from Google Play (in the buyer's currency), and buying and restoring. */
export function usePurchases() {
  const [status, setStatus] = useState<StoreStatus>(() => (iapSdk() ? 'loading' : 'unavailable'));
  const [prices, setPrices] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const iap = iapSdk();
    if (!iap) return;
    let active = true;
    const errors = iap.purchaseErrorListener((e) => {
      if (active && !iap.isUserCancelledError(e)) setError(e.message);
    });
    startPurchases()
      .then(async (ok) => {
        if (!ok) throw new Error('Google Play is not available');
        const products = (await iap.fetchProducts({ skus: SKUS, type: 'in-app' })) ?? [];
        if (!active) return;
        setPrices(Object.fromEntries(products.map((p) => [p.id, p.displayPrice])));
        setStatus('ready');
      })
      .catch(() => active && setStatus('unavailable'));
    return () => {
      active = false;
      errors.remove();
    };
  }, []);

  return {
    status,
    error,
    /** The local price, once Google Play has sent it. */
    price: (id: string): string | undefined => prices[id],
    buy(id: string) {
      const iap = iapSdk();
      if (!iap || status !== 'ready') return;
      setError(null);
      requested.add(id);
      // The result arrives through purchaseUpdatedListener in startPurchases.
      iap.requestPurchase({ request: { google: { skus: [id] }, apple: { sku: id } }, type: 'in-app' }).catch((e) => {
        if (!iap.isUserCancelledError(e)) setError(e instanceof Error ? e.message : 'The purchase did not go through.');
      });
    },
    async restore() {
      const iap = iapSdk();
      if (!iap || status !== 'ready') return;
      for (const purchase of await iap.getAvailablePurchases()) await credit(iap, purchase);
    },
  };
}
