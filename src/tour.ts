// The tutorial: a few steps that point at a screen's controls and say what they do, shown the
// first time each part of the app opens. Home starts with the language, then the parts of the
// app; the body, exercises, foods and themes screens each have their own short tour.
//
// A screen describes its steps with useTour and marks what they point at with useTourTarget;
// TourHost, over the whole app, dims the screen around the step's target and shows its card.
// Which tours have been seen is kept on the phone; the step a tour is on is not, so a tour that
// was cut short starts again from the beginning.

import { useCallback, useEffect, useLayoutEffect, useRef, useSyncExternalStore, type ReactNode } from 'react';
import { createStore } from './storage';
import type { Section } from './theme';

export type TourId = 'home' | 'body' | 'exercises' | 'foods' | 'themes';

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

const store = createStore<{ seen: TourId[] }>('tour-v1', { seen: [] });

export const loadTour = store.load;

export function useTourLoaded(): boolean {
  return store.useLoaded();
}

/** Every tour shows again, starting with home's. */
export function replayTours() {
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

/** How long a screen has to settle (its slide in, its first layout) before its tour starts. */
const START_DELAY = 450;

/**
 * A screen's tour: starts the first time the screen shows (once `enabled`), runs each step's
 * `enter`, and moves on by itself when a step is `done`. The steps are made on every render, so
 * their callbacks always see the screen as it is. `onEnd` runs when the tour ends or is skipped.
 */
export function useTour(
  id: TourId,
  steps: TourStep[],
  { enabled = true, onEnd }: { enabled?: boolean; onEnd?: () => void } = {},
): { running: boolean; step: TourStep | null } {
  const seen = store.useValue().seen.includes(id);
  const now = useRunningTour();
  const index = now?.id === id ? now.index : -1;
  const latest = useRef<TourScreen>({ steps, onEnd });

  // TourHost draws from the latest steps; it's told when what it shows has changed.
  const shape = steps.map((s) => [s.key, s.target, s.within, s.title, s.text, s.tap, s.offstage, s.free, s.section].join('\u0001')).join('\u0002');
  useLayoutEffect(() => {
    latest.current.steps = steps;
    latest.current.onEnd = onEnd;
  });
  useLayoutEffect(() => {
    const screen = latest.current;
    screens.set(id, screen);
    screensChanged();
    return () => {
      if (screens.get(id) === screen) screens.delete(id);
      screensChanged();
    };
  }, [id]);
  useLayoutEffect(() => {
    screensChanged();
  }, [shape]);

  useEffect(() => {
    if (!enabled || seen || running) return;
    const timer = setTimeout(() => {
      if (!running && !store.get().seen.includes(id)) setRunning({ id, index: 0 });
    }, START_DELAY);
    return () => clearTimeout(timer);
  }, [enabled, seen, now, id]);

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

interface ScrollView {
  scrollTo(options: { y: number; animated?: boolean }): void;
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
  return { frame: scroller.frame, scrollBy: (dy) => view.scrollTo({ y: Math.max(0, scroller.offset + dy), animated: true }) };
}

/**
 * For a screen whose steps point at things further down a scroll view, so the tour can scroll
 * each one into view: `frame` goes on a view around the ScrollView, `view` on the ScrollView
 * itself, with `onScroll` (and scrollEventThrottle) to follow where it's scrolled to.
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
  const onScroll = useCallback(
    (event: { nativeEvent: { contentOffset: { y: number } } }) => {
      scrollerOf(id).offset = event.nativeEvent.contentOffset.y;
    },
    [id],
  );
  return { frame, view, onScroll };
}
