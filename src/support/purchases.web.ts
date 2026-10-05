// Google Play Billing has no web SDK, so on the web buying is unavailable. Same API as purchases.ts.

export type StoreStatus = 'unavailable' | 'loading' | 'ready';

export function startPurchases(): Promise<boolean> {
  return Promise.resolve(false);
}

export function usePurchases() {
  return {
    status: 'unavailable' as StoreStatus,
    error: null as string | null,
    price: (_id: string): string | undefined => undefined,
    buy(_id: string) {},
    async restore() {},
  };
}
