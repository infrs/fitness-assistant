import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import {
  cancelAnimation,
  Easing,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

/** How long a plate shows each of its pictures, the change into the next included. */
export const STEP_MS = 3200;
/** How long the change into the next picture takes, at the end of each step. */
export const CHANGE_MS = 900;
/** How far into its step a plate starts changing. */
const HOLD = 1 - CHANGE_MS / STEP_MS;

/** How far the plates' changes are apart, so they run across the grid one after another. */
export const WAVE_MS = 800;

/**
 * A plate's clock: counts up from 0 to `steps` once a picture and starts again, while the screen
 * is in view, so its pictures go round on the UI thread. Under reduce motion it stays at 0, on
 * the first picture.
 */
export function usePlateClock(steps: number, delay: number): SharedValue<number> {
  const clock = useSharedValue(0);
  const reduceMotion = useReducedMotion();
  useFocusEffect(
    useCallback(() => {
      if (reduceMotion) return;
      clock.set(0);
      clock.set(withDelay(delay, withRepeat(withTiming(steps, { duration: steps * STEP_MS, easing: Easing.linear }), -1)));
      return () => cancelAnimation(clock);
    }, [clock, steps, delay, reduceMotion]),
  );
  return clock;
}

/** Eases in and out, so a change starts and lands gently. */
function easeInOut(x: number): number {
  'worklet';
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
}

/**
 * Where a clock stands: the picture showing (`from`), the next (`to`), and how far the change
 * between them has got, from 0 (still holding) to 1.
 */
export function phase(clock: number, steps: number): { from: number; to: number; change: number } {
  'worklet';
  const whole = Math.floor(clock);
  const into = clock - whole;
  return {
    from: whole % steps,
    to: (whole + 1) % steps,
    change: into < HOLD ? 0 : easeInOut((into - HOLD) / (1 - HOLD)),
  };
}

/** How much a picture shows, from 0 to 1: fully while it holds, fading as it changes. */
export function shown(clock: number, steps: number, picture: number): number {
  'worklet';
  const { from, to, change } = phase(clock, steps);
  return (from === picture ? 1 - change : 0) + (to === picture ? change : 0);
}
