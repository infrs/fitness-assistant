// The tutorial: a few steps that point at a screen's controls and say what they do, shown the
// first time each part of the app opens. Home starts with the language, then the parts of the
// app; the body, Train, Eat, Journal and themes screens each have their own short tour, and so do
// the exercise and food libraries the first time their page is switched to.
//
// A screen describes its steps with useTour and marks what they point at with useTourTarget;
// TourHost, over the whole app, dims the screen around the step's target and shows its card.
// Which tours have been seen is kept on the phone; the step a tour is on is not, so a tour that
// was cut short starts again from the beginning.

import { useNavigation } from 'expo-router';
import { useCallback, useEffect, useLayoutEffect, useMemo, useReducer, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { createStore } from './storage';
import type { Section } from './theme';

export type TourId =
  | 'home'
  | 'body'
  | 'train'
  | 'plan'
  | 'plan-setup'
  | 'exercises'
  | 'exercise-results'
  | 'exercise'
  | 'eat'
  | 'foods'
  | 'nutrient'
  | 'journal'
  | 'profile'
  | 'themes';

export interface TourStep {
  /** Tells the steps apart. */
  key: string;
  /** What it points at, as given to useTourTarget; left out, the card shows on its own. */
  target?: string;
  /** Another target the ring stays inside, like the panel a list of chips scrolls in. */
  within?: string;
  title: string;
  text: string;
  /** Drawn under the text, like the gestures for turning the body. */
  art?: ReactNode;
  /** The ring and the Next button take this section's colour. */
  section?: Section;
  /** The user taps the target itself to go on, instead of Next. */
  tap?: boolean;
  /** With `tap`, Next shows too, to go on without the tap (like keeping the language the app is in). */
  optional?: boolean;
  /** The screen explains this step itself (in the language menu): nothing is drawn over it. */
  offstage?: boolean;
  /** True once the step is over, to go on by itself, like when the menu it waits for has closed. */
  done?: boolean;
  /**
   * The screen is left to be touched: nothing is dimmed and the card sits at the bottom, so the
   * user can try what it says.
   */
  free?: boolean;
  /** Runs as the step begins, to get the screen ready: open a panel, switch a layer. */
  enter?: () => void;
}

// --- Which tours have been seen, kept on the phone ---------------------------------------

// Named for the build whose tours everyone should see again: v2 came with the Train, Eat and Journal
// tabs, so a phone updating to it starts every tour afresh. Bump it again to do the same.
const store = createStore<{ seen: TourId[] }>('tour-v2', { seen: [] });

export const loadTour = store.load;

export function useTourLoaded(): boolean {
  return store.useLoaded();
}

/** Every tour shows again, starting with home's. */
/** Whether the tours were asked for again, from About: a step that waits for a tap can then just go on. */
let replayed = false;

export function toursReplayed(): boolean {
  return replayed;
}

export function replayTours() {
  replayed = true;
  resumeAt.clear();
  setRunning(null);
  store.update(() => ({ seen: [] }));
}

// --- The tour showing now, and its step ---------------------------------------------------

export interface Running {
  id: TourId;
  index: number;
}

let running: Running | null = null;
const runningListeners = new Set<() => void>();

function setRunning(next: Running | null) {
  running = next;
  for (const listener of runningListeners) listener();
}

const subscribeRunning = (listener: () => void) => {
  runningListeners.add(listener);
  return () => {
    runningListeners.delete(listener);
  };
};
const getRunning = () => running;

/**
 * Whether these tours have all been seen. A page that's one of two behind a switch only needs to
 * know it's the one shown (`active`) while its tour has yet to run; once it has, the page is told
 * it's active all the time, so flipping the switch doesn't draw it all again for nothing.
 */
export function useToursSeen(...ids: TourId[]): boolean {
  const { seen } = store.useValue();
  return ids.every((id) => seen.includes(id));
}

export function useRunningTour(): Running | null {
  return useSyncExternalStore(subscribeRunning, getRunning, getRunning);
}

// --- Each screen's steps, for TourHost to draw --------------------------------------------

export interface TourScreen {
  steps: TourStep[];
  onEnd?: () => void;
}

const screens = new Map<TourId, TourScreen>();
const screenListeners = new Set<() => void>();
let screensVersion = 0;

function screensChanged() {
  screensVersion++;
  for (const listener of screenListeners) listener();
}

const subscribeScreens = (listener: () => void) => {
  screenListeners.add(listener);
  return () => {
    screenListeners.delete(listener);
  };
};
const getScreensVersion = () => screensVersion;

/** The steps of a tour whose screen is showing; undefined while it isn't. */
export function useTourScreen(id: TourId | undefined): TourScreen | undefined {
  useSyncExternalStore(subscribeScreens, getScreensVersion, getScreensVersion);
  return id ? screens.get(id) : undefined;
}

/** Moves the tour on a step, or ends it after the last. */
export function nextStep(id: TourId) {
  if (running?.id !== id) return;
  const steps = screens.get(id)?.steps ?? [];
  if (running.index + 1 < steps.length) setRunning({ id, index: running.index + 1 });
  else endTour(id);
}

/** Ends a tour, after its last step or skipped, so it doesn't show again. */
export function endTour(id: TourId) {
  if (running?.id !== id) return;
  setRunning(null);
  store.update(({ seen }) => ({ seen: seen.includes(id) ? seen : [...seen, id] }));
  screens.get(id)?.onEnd?.();
}

/**
 * Whether the screen is in view. It draws the screen again as it comes and goes only while
 * `watch` is true: a whole screen drawn again on every change of tab made each tap feel slow.
 */
function useFocused(watch: boolean): boolean {
  const navigation = useNavigation();
  const [, redraw] = useReducer((n: number) => n + 1, 0);
  useEffect(() => {
    if (!watch) return;
    const offFocus = navigation.addListener('focus', redraw);
    const offBlur = navigation.addListener('blur', redraw);
    return () => {
      offFocus();
      offBlur();
    };
  }, [navigation, watch]);
  return navigation.isFocused();
}

/** The step a tour was on when its screen was left, to carry on from there when it's back. */
const resumeAt = new Map<TourId, number>();

/** How long a screen has to settle (its slide in, its first layout) before its tour starts. */
const START_DELAY = 450;

/**
 * A screen's tour: starts the first time the screen shows (once `enabled`), runs each step's
 * `enter`, and moves on by itself when a step is `done`. The steps are made on every render, so
 * their callbacks always see the screen as it is. `onEnd` runs when the tour ends or is skipped.
 * A screen out of view, under another or behind another tab, counts as left: its tour stops and
 * shows again when it's back.
 */
export function useTour(
  id: TourId,
  steps: TourStep[],
  { enabled = true, onEnd }: { enabled?: boolean; onEnd?: () => void } = {},
): { running: boolean; step: TourStep | null } {
  const seen = store.useValue().seen.includes(id);
  const now = useRunningTour();
  const index = now?.id === id ? now.index : -1;
  // Coming and going only matters while the tour has yet to start, or is running.
  const focused = useFocused(!seen || index >= 0);
  const latest = useRef<TourScreen>({ steps, onEnd });

  // TourHost draws from the latest steps; it's told when what it shows has changed.
  const shape = steps
    .map((s) => [s.key, s.target, s.within, s.title, s.text, s.tap, s.optional, s.offstage, s.free, s.section].join('\u0001'))
    .join('\u0002');
  useLayoutEffect(() => {
    latest.current.steps = steps;
    latest.current.onEnd = onEnd;
  });
  useLayoutEffect(() => {
    if (!focused) return;
    const screen = latest.current;
    screens.set(id, screen);
    screensChanged();
    return () => {
      if (screens.get(id) === screen) screens.delete(id);
      screensChanged();
      // Left mid-tour (another tab, a swipe back on iOS): stop the tour so other screens' can
      // start; it carries on from the same step when the screen is back. Not straight away, since
      // a new language draws the screen again at once and its tour carries on.
      setTimeout(() => {
        if (running?.id === id && !screens.has(id)) {
          resumeAt.set(id, running.index);
          setRunning(null);
        }
      }, 1000);
    };
  }, [id, focused]);
  useLayoutEffect(() => {
    screensChanged();
  }, [shape]);

  useEffect(() => {
    if (!enabled || !focused || seen || running) return;
    const timer = setTimeout(() => {
      if (running || store.get().seen.includes(id)) return;
      const from = Math.min(resumeAt.get(id) ?? 0, Math.max(latest.current.steps.length - 1, 0));
      resumeAt.delete(id);
      setRunning({ id, index: from });
    }, START_DELAY);
    return () => clearTimeout(timer);
  }, [enabled, focused, seen, now, id]);

  useEffect(() => {
    if (index >= 0) latest.current.steps[index]?.enter?.();
  }, [index]);

  const done = index >= 0 && !!steps[index]?.done;
  useEffect(() => {
    if (done) nextStep(id);
  }, [done, index, id]);

  return { running: index >= 0, step: index >= 0 ? (steps[index] ?? null) : null };
}

// --- What the steps point at ----------------------------------------------------------------

/** A view on screen that can say where it is. */
export interface Measurable {
  measureInWindow(callback: (x: number, y: number, width: number, height: number) => void): void;
}

const targets = new Map<string, Measurable>();

export function tourTarget(name: string): Measurable | undefined {
  return targets.get(name);
}

/**
 * A ref for a view a step can point at: `<View ref={useTourTarget('home.language')} collapsable={false}>`.
 * Without a name it marks nothing.
 */
export function useTourTarget(name: string | undefined) {
  return useCallback(
    (node: Measurable | null) => {
      if (!node || !name) return;
      targets.set(name, node);
      return () => {
        if (targets.get(name) === node) targets.delete(name);
      };
    },
    [name],
  );
}

// --- Scrolling a target into view -----------------------------------------------------------

/** A ScrollView, or a FlatList, which scrolls by offset instead. */
interface ScrollView {
  scrollTo?(options: { y: number; animated?: boolean }): void;
  scrollToOffset?(options: { offset: number; animated?: boolean }): void;
}

interface Scroller {
  /** The scroll view's frame: the part of the screen its content shows in. */
  frame: Measurable | null;
  view: ScrollView | null;
  offset: number;
}

const scrollers = new Map<TourId, Scroller>();

function scrollerOf(id: TourId): Scroller {
  let scroller = scrollers.get(id);
  if (!scroller) {
    scroller = { frame: null, view: null, offset: 0 };
    scrollers.set(id, scroller);
  }
  return scroller;
}

/** The scroll view of a tour's screen, to bring a target into view; undefined when it has none. */
export function tourScroller(id: TourId): { frame: Measurable | null; scrollBy: (dy: number) => void } | undefined {
  const scroller = scrollers.get(id);
  const view = scroller?.view;
  if (!scroller || !view) return undefined;
  return {
    frame: scroller.frame,
    scrollBy: (dy) => {
      const y = Math.max(0, scroller.offset + dy);
      if (view.scrollToOffset) view.scrollToOffset({ offset: y, animated: true });
      else view.scrollTo?.({ y, animated: true });
    },
  };
}

/**
 * For a screen whose steps point at things further down a scroll view, so the tour can scroll
 * each one into view: `frame` goes on a view around the ScrollView, `view` on the ScrollView
 * itself, with `scroll` spread on it to follow where it's scrolled to. That's noted a few times a
 * second and where each scroll stops, not on every frame, which made lists scroll less smoothly.
 */
export function useTourScroll(id: TourId) {
  const frame = useCallback(
    (node: Measurable | null) => {
      const scroller = scrollerOf(id);
      scroller.frame = node;
      return () => {
        if (scroller.frame === node) scroller.frame = null;
      };
    },
    [id],
  );
  const view = useCallback(
    (node: ScrollView | null) => {
      const scroller = scrollerOf(id);
      scroller.view = node;
      scroller.offset = 0;
      return () => {
        if (scroller.view === node) scroller.view = null;
      };
    },
    [id],
  );
  const scroll = useMemo(() => {
    const note = (event: { nativeEvent: { contentOffset: { y: number } } }) => {
      scrollerOf(id).offset = event.nativeEvent.contentOffset.y;
    };
    return { onScroll: note, onScrollEndDrag: note, onMomentumScrollEnd: note, scrollEventThrottle: 250 };
  }, [id]);
  return { frame, view, scroll };
}
