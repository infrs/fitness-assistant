import { useSyncExternalStore } from 'react';

// Work done ahead of time (drawing tabs and screens before they're opened) waits here and is done
// one piece at a time, only when the app has nothing else to do, with a pause after each piece
// for what it drew to settle. Done all at once, a moment after the app opened, it made the first
// seconds stutter.

type Task = { key: string; priority: number; run: () => void };

/** Nothing is done ahead in the app's first moments, while it's still drawing its first screen. */
const FIRST_MS = 1500;
/** The pause after each piece, so what it drew is laid out before the next one starts. */
const GAP_MS = 350;
/** The most the app waits for its first round of work ahead to be done (see whenSettled). */
const SETTLE_AT_MOST_MS = 9000;

const tasks: Task[] = [];
let waiting = false;
let nextAt = Date.now() + FIRST_MS;
/** Whether a piece has been done yet. */
let ran = false;
/** Whether the first round of work ahead is done (see whenSettled). */
let settled = false;
const settledListeners = new Set<() => void>();

function settle() {
  if (settled) return;
  settled = true;
  for (const listener of [...settledListeners]) listener();
  settledListeners.clear();
}
setTimeout(settle, SETTLE_AT_MOST_MS);

type IdleCallback = (callback: () => void, options?: { timeout: number }) => number;

/** Runs `callback` once the JS thread is idle (or after a short while at most, should it never be). */
function onIdle(callback: () => void) {
  const idle = (globalThis as { requestIdleCallback?: IdleCallback }).requestIdleCallback;
  if (typeof idle === 'function') idle(callback, { timeout: 1500 });
  else setTimeout(callback, 0);
}

function pump() {
  if (waiting) return;
  if (!tasks.length) {
    // Done, once nothing more has come in for a moment: a piece drawn can bring more (the other
    // half of a page with a switch).
    if (ran && !settled) setTimeout(() => !tasks.length && !waiting && settle(), GAP_MS);
    return;
  }
  waiting = true;
  setTimeout(
    () =>
      onIdle(() => {
        waiting = false;
        const task = tasks.shift();
        nextAt = Date.now() + GAP_MS;
        if (task) {
          ran = true;
          try {
            task.run();
          } catch {
            // Not done ahead: it's done when it's asked for, as it always was.
          }
        }
        pump();
      }),
    Math.max(0, nextAt - Date.now()),
  );
}

/**
 * Does `run` when the app is idle, after the pieces with a lower `priority` (and then those added
 * before it). Adding the same `key` again replaces it. Returns a way to take it back.
 */
export function whenIdle(key: string, run: () => void, priority = 10): () => void {
  const at = tasks.findIndex((t) => t.key === key);
  if (at >= 0) tasks.splice(at, 1);
  const task = { key, priority, run };
  const before = tasks.findIndex((t) => t.priority > priority);
  tasks.splice(before < 0 ? tasks.length : before, 0, task);
  pump();
  return () => {
    const i = tasks.indexOf(task);
    if (i >= 0) tasks.splice(i, 1);
  };
}

/**
 * Runs `run` once the first round of work ahead is done: the tabs and their pages drawn, out of
 * sight, as the app opens (or after a few seconds at most). The home screen's drawings start
 * moving only then: moving while the app drew the rest, they stuttered through its first seconds.
 * Returns a way to take it back.
 */
export function whenSettled(run: () => void): () => void {
  if (settled) {
    run();
    return () => {};
  }
  settledListeners.add(run);
  return () => {
    settledListeners.delete(run);
  };
}

/** Whether the first round of work ahead is done (see whenSettled), as a value that redraws when it is. */
export function useSettled(): boolean {
  return useSyncExternalStore(subscribeSettled, isSettled, isSettled);
}
const isSettled = () => settled;
const subscribeSettled = (listener: () => void) => whenSettled(listener);
