// A small piece of state saved on the device with AsyncStorage, readable from any component.
// There are no accounts: it stays on this phone, and uninstalling the app clears it.

import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

/** How long a `soon` change waits before the screens hear of it. */
const SOON_MS = 600;

/** Read once at startup with `load`; every `update` is written back straight away. */
export function createStore<T extends object>(key: string, defaults: T) {
  let state = defaults;
  let loaded = false;
  let loading: Promise<void> | null = null;
  const listeners = new Set<() => void>();

  let soonTimer: ReturnType<typeof setTimeout> | null = null;
  const emit = () => {
    if (soonTimer) clearTimeout(soonTimer);
    soonTimer = null;
    for (const listener of listeners) listener();
  };
  const subscribe = (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  };
  const get = () => state;
  const isLoaded = () => loaded;

  return {
    /** Reads the saved state once; the app waits for this before its first screen. */
    load(): Promise<void> {
      loading ??= AsyncStorage.getItem(key)
        .then((json) => {
          if (json) state = { ...defaults, ...(JSON.parse(json) as Partial<T>) };
        })
        .catch(() => {}) // unreadable: start fresh
        .finally(() => {
          loaded = true;
          emit();
        });
      return loading;
    },
    get,
    /**
     * `soon` is for a screen that shows the change itself (an answer tapped): it's kept and saved
     * straight away, but the other screens draw it a moment after the last of a run of changes,
     * rather than all of them on each tap.
     */
    update(change: (current: T) => Partial<T>, { soon = false } = {}): Promise<void> {
      state = { ...state, ...change(state) };
      if (!soon) emit();
      else {
        if (soonTimer) clearTimeout(soonTimer);
        soonTimer = setTimeout(emit, SOON_MS);
      }
      // Returned for a background task, which must wait for the write before it ends.
      return AsyncStorage.setItem(key, JSON.stringify(state)).catch(() => {});
    },
    useValue: () => useSyncExternalStore(subscribe, get, get),
    /**
     * A part of the state, picked by `select`: the screen draws again only when that part changes,
     * not on every change to the rest. `select` returns a plain value, or the very same object
     * while nothing it's made of changed (see stableOf in profile.ts).
     */
    useSelect: <S>(select: (state: T) => S): S => {
      const pick = () => select(state);
      return useSyncExternalStore(subscribe, pick, pick);
    },
    useLoaded: () => useSyncExternalStore(subscribe, isLoaded, isLoaded),
  };
}
