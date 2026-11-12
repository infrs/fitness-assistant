// Work done ahead of time (drawing tabs and screens before they're opened) waits here and is done
// one piece at a time, only when the app has nothing else to do, with a pause after each piece
// for what it drew to settle. Done all at once, a moment after the app opened, it made the first
// seconds stutter.

type Task = { key: string; priority: number; run: () => void };

/** Nothing is done ahead in the app's first moments, while it's still drawing its first screen. */
const FIRST_MS = 1500;
/** The pause after each piece, so what it drew is laid out before the next one starts. */
const GAP_MS = 450;

const tasks: Task[] = [];
let waiting = false;
let nextAt = Date.now() + FIRST_MS;

type IdleCallback = (callback: () => void, options?: { timeout: number }) => number;

/** Runs `callback` once the JS thread is idle (or after a short while at most, should it never be). */
function onIdle(callback: () => void) {
  const idle = (globalThis as { requestIdleCallback?: IdleCallback }).requestIdleCallback;
  if (typeof idle === 'function') idle(callback, { timeout: 1500 });
  else setTimeout(callback, 0);
}

function pump() {
  if (waiting || !tasks.length) return;
  waiting = true;
  setTimeout(
    () =>
      onIdle(() => {
        waiting = false;
        const task = tasks.shift();
        nextAt = Date.now() + GAP_MS;
        if (task) {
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
