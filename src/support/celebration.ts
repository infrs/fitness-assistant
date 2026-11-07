// The celebration when a supporter badge is bought: which badge, while it plays. Started by the
// purchase being credited (purchases.ts), only for a badge bought just now, not one restored.

import { useSyncExternalStore } from 'react';

export type CelebratedBadge = 'gold' | 'diamond';

let current: { badge: CelebratedBadge; key: number } | null = null;
const listeners = new Set<() => void>();
const emit = () => {
  for (const listener of listeners) listener();
};

/** Plays the celebration for a badge, over whatever screen is showing. */
export function celebrate(badge: CelebratedBadge) {
  current = { badge, key: Date.now() };
  emit();
}

export function endCelebration() {
  current = null;
  emit();
}

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
const get = () => current;

export function useCelebration() {
  return useSyncExternalStore(subscribe, get, get);
}
