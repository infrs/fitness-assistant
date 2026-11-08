// Asking for a rating: Google Play's own review sheet (expo-store-review), shown at most once, at
// a good moment. That's when someone who has used the app for at least two days, over four or more
// sessions, has just logged food or a day in the journal, or changed their plan. Google also
// decides on its own whether to show the sheet, and never shows it too often.

import * as StoreReview from 'expo-store-review';
import { AppState, Platform } from 'react-native';
import { createStore } from '../storage';

interface RatingState {
  /** When the app was first opened (ms), or null before that. */
  firstOpen: number | null;
  /** Times the app was opened, counting a return after a while away as a new time. */
  sessions: number;
  /** When the app last went to the background, to tell a new session from a quick switch. */
  lastLeft: number;
  /** The review sheet was asked for once already. */
  asked: boolean;
}

const store = createStore<RatingState>('rating-v1', { firstOpen: null, sessions: 0, lastLeft: 0, asked: false });

const DAY_MS = 24 * 60 * 60_000;
const MIN_DAYS = 2;
const MIN_SESSIONS = 4;
/** Back after this long away counts as a new session. */
const SESSION_GAP_MS = 30 * 60_000;
/** A moment after the action, so what was just done finishes drawing first. */
const DELAY_MS = 1500;

const supported = Platform.OS === 'android' || Platform.OS === 'ios';

function arrive() {
  const now = Date.now();
  store.update((s) => ({
    firstOpen: s.firstOpen ?? now,
    sessions: now - s.lastLeft > SESSION_GAP_MS ? s.sessions + 1 : s.sessions,
  }));
}

let counting = false;

/** Counts the app's sessions. Called once, from the root layout. */
export function startRatingCount() {
  if (!supported || counting) return;
  counting = true;
  store.load().then(arrive);
  AppState.addEventListener('change', (state) => {
    if (state === 'active') arrive();
    else if (state === 'background') store.update(() => ({ lastLeft: Date.now() }));
  });
}

let timer: ReturnType<typeof setTimeout> | null = null;

/**
 * A good moment to ask: food or a day logged, or the plan changed. Asks once the app has been
 * used long enough, with the app open (never from a background task, such as a reminder's button).
 */
export function askForRatingSoon() {
  if (!supported || timer || AppState.currentState !== 'active') return;
  const s = store.get();
  if (s.asked || s.firstOpen === null) return;
  if (Date.now() - s.firstOpen < MIN_DAYS * DAY_MS || s.sessions < MIN_SESSIONS) return;
  timer = setTimeout(async () => {
    timer = null;
    try {
      if (!(await StoreReview.hasAction())) return;
      store.update(() => ({ asked: true }));
      await StoreReview.requestReview();
    } catch {
      // No review sheet on this phone: nothing to show.
    }
  }, DELAY_MS);
}
