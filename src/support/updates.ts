// Updates from Google Play, inside the app (Play's in-app updates, through expo-in-app-updates).
// The Play Store app on the phone knows when a newer version is out, so there's no server of our
// own: when the app opens, or comes back after a while, it asks Play.
//
// - An update that has to be had (priority 4 or 5, set when the release is published, or out for
//   FORCE_AFTER_DAYS days) opens Play's full-screen update, and until it's installed the app shows
//   a screen that only offers to update (UpdateGate).
// - Any other update downloads in the background when the person agrees, at most once a day, and
//   the app restarts into it once it's downloaded.
// - Offline, or installed from anywhere but Play, the check fails quietly and the app opens as usual.

import { requireOptionalNativeModule } from 'expo';
import { useSyncExternalStore } from 'react';
import { AppState, Platform } from 'react-native';
import { createStore } from '../storage';

/** After this many days out, any update has to be had. */
export const FORCE_AFTER_DAYS = 7;
/** Updates of this priority (0–5, set with the release) have to be had straight away. */
const FORCE_PRIORITY = 4;
/** An update that can wait is offered at most this often. */
const OFFER_EVERY_MS = 24 * 60 * 60_000;
/** Back after this long away checks again. */
const RECHECK_AFTER_MS = 30 * 60_000;

type InAppUpdates = typeof import('expo-in-app-updates');

/**
 * Play's in-app updates, or null where the phone's app has no such native module: Expo Go doesn't
 * include it, and importing it there throws as the app starts. Loaded on first use, not on import.
 */
let updates: InAppUpdates | null | undefined;
function inAppUpdates(): InAppUpdates | null {
  if (updates === undefined) {
    // Asked without loading the package: a failed load still shows an error in development.
    if (!requireOptionalNativeModule('ExpoInAppUpdates')) return (updates = null);
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      updates = require('expo-in-app-updates') as InAppUpdates;
    } catch {
      updates = null;
    }
  }
  return updates;
}

const store = createStore<{ lastOffered: number }>('updates-v1', { lastOffered: 0 });

// Whether an update has to be had: the app shows nothing but the way to it until it's installed.
let required = false;
const listeners = new Set<() => void>();
function setRequired(value: boolean) {
  if (required === value) return;
  required = value;
  listeners.forEach((l) => l());
}

/** Whether the app must be updated before it can be used. */
export function useUpdateRequired(): boolean {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => required,
  );
}

let checking = false;

async function check() {
  const play = inAppUpdates();
  if (checking || !play) return;
  const { checkForUpdate, startUpdate } = play;
  checking = true;
  try {
    const info = await checkForUpdate();
    if (!info.updateAvailable) {
      setRequired(false);
      return;
    }
    const mustHave = (info.serverPriority ?? 0) >= FORCE_PRIORITY || (info.daysSinceRelease ?? 0) >= FORCE_AFTER_DAYS;
    if (mustHave && info.immediateAllowed) {
      setRequired(true);
      await startUpdate(true);
      return;
    }
    // One that can wait, or one Play won't do full-screen: downloaded in the background, once a day.
    await store.load();
    if (info.updateInProgress || (info.flexibleAllowed && Date.now() - store.get().lastOffered > OFFER_EVERY_MS)) {
      store.update(() => ({ lastOffered: Date.now() }));
      await startUpdate(false);
    }
  } catch {
    // No connection, not installed from Play, or Play busy: try again next time.
  } finally {
    checking = false;
  }
}

/** Opens Play's update again, from the screen that asks for it. */
export function updateNow() {
  inAppUpdates()?.startUpdate(true).catch(() => {});
}

let started = false;

/** Checks for an update now, and again when the app comes back after a while. Android only. */
export function startUpdateChecks() {
  const play = Platform.OS === 'android' ? inAppUpdates() : null;
  if (started || !play) return;
  started = true;
  check();
  let left = 0;
  AppState.addEventListener('change', (state) => {
    if (state === 'background') left = Date.now();
    // An update that has to be had is checked every time, so finishing it lets the app open.
    else if (state === 'active' && (required || Date.now() - left > RECHECK_AFTER_MS)) check();
  });
  play.addUpdateListener('updateCompleted', () => setRequired(false));
}
