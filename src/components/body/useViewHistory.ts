import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import type { CameraPose } from '../anatomy/parts';

/** The most steps kept to undo. */
const LIMIT = 60;

interface Step<S> {
  state: S;
  pose: CameraPose;
}

const samePose = (a: CameraPose, b: CameraPose) => {
  const x = [...a.position, ...a.target];
  const y = [...b.position, ...b.target];
  return x.every((n, i) => Math.abs(n - y[i]) < 1e-3);
};

/**
 * Undo and redo for the 3D body. A step is what was picked plus where the camera was, saved
 * each time the camera comes to rest: after every pick (the camera flies to it) and after every
 * turn, zoom or pan. So a pick undoes together with the camera move it made.
 *
 * `restore` puts a step's picks back and flies the camera to its view; `onAction` must run before
 * any other camera command, so that command's rest counts as a new step.
 */
export function useViewHistory<S>(state: S, restore: (state: S, pose: CameraPose) => void) {
  const [history, setHistory] = useState<{ steps: Step<S>[]; index: number }>({ steps: [], index: -1 });
  const latest = useRef({ state, history, restore });
  useLayoutEffect(() => {
    latest.current = { state, history, restore };
  });
  /** Undo or redo sent the camera back: where it comes to rest belongs to that step, not a new one. */
  const restoring = useRef(false);

  const onSettled = useCallback((pose: CameraPose, byUser: boolean) => {
    const current = latest.current.state;
    const backToStep = restoring.current && !byUser;
    restoring.current = false;
    setHistory((previous) => {
      const { steps, index } = previous;
      const top = steps[index];
      if (backToStep && top) {
        const next = steps.slice();
        next[index] = { ...top, pose };
        return { steps: next, index };
      }
      if (top && samePose(top.pose, pose) && JSON.stringify(top.state) === JSON.stringify(current)) return previous;
      // A new step drops the ones that were undone.
      const next = [...steps.slice(0, index + 1), { state: current, pose }].slice(-LIMIT);
      return { steps: next, index: next.length - 1 };
    });
  }, []);

  const go = (offset: -1 | 1) => {
    const { steps, index } = latest.current.history;
    const step = steps[index + offset];
    if (!step) return;
    restoring.current = true;
    setHistory({ steps, index: index + offset });
    latest.current.restore(step.state, step.pose);
  };

  const onAction = useCallback(() => {
    restoring.current = false;
  }, []);

  const { steps, index } = history;
  return {
    /** Forgets every step: the next place the camera rests is the first. */
    clear: () => setHistory({ steps: [], index: -1 }),
    canUndo: index > 0,
    canRedo: index < steps.length - 1,
    undo: () => go(-1),
    redo: () => go(1),
    /** Where the camera last came to rest. */
    pose: steps[index]?.pose ?? null,
    onSettled,
    onAction,
  };
}
