import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef } from 'react';
import { cancelAnimation, Easing, ReduceMotion, useSharedValue, withTiming, type SharedValue } from 'react-native-reanimated';
import { whenSettled } from '../../idleQueue';
import { SLIDE_MS } from '../ui/TabBar';

/** How long a plate shows each of its pictures, the change into the next included. */
export const STEP_MS = 3200;
/** How long the change into the next picture takes, at the end of each step. */
export const CHANGE_MS = 900;
/** How long a plate holds each picture before it starts changing. */
const HOLD_MS = STEP_MS - CHANGE_MS;

/** How long the first picture holds once the app has settled (see usePlateClock). */
const FIRST_HOLD_MS = 600;

/** How far the plates' changes are apart, so they run across the grid one after another. */
export const WAVE_MS = 800;

/**
 * A plate's clock: counts up from 0 to `steps` once a picture and starts again, so its pictures go
 * round on the UI thread. It sits still on a whole number while a picture holds and only moves
 * through the change into the next.
 *
 * The holds are timed on the JS thread, with no animation running through them. Held by an
 * animation (a delay before each change), the clock was set again on every frame of the hold, and
 * every drawing on the plates (the engravings' paths, the themes plate's dozens of styles) was
 * worked out and drawn again with it, every frame the home screen showed: on a phone, the plates
 * changed at 18 frames a second, and everything else on the screen slowed with them. Now the work
 * is done only while a picture changes, under a second out of every three.
 *
 * It stops while the home screen is out of view (another tab, or a screen opened over it), and
 * carries on from where it stopped when the screen is back, rather than starting the pictures again.
 *
 * It runs even when the phone asks for reduced motion. Android says so whenever its transition
 * animations are off, which many tablets do in battery saver, and the plates then sat still on
 * their first pictures. A picture changing in place isn't motion that moves across the screen;
 * the floating drawings (Floating.tsx) still keep still.
 */
export function usePlateClock(steps: number, delay: number, awake = true): SharedValue<number> {
  const clock = useSharedValue(0);
  const started = useRef(false);
  // While the screen rests (see homeAwake.ts) the clock stops at its next hold; waking it starts
  // the changes again, a plate's `delay` apart so they still run across the grid as a wave.
  const awakeNow = useRef(awake);
  const resume = useRef<(() => void) | null>(null);
  useEffect(() => {
    awakeNow.current = awake;
    if (awake) resume.current?.();
  }, [awake]);
  useFocusEffect(
    useCallback(() => {
      const linear = { easing: Easing.linear, reduceMotion: ReduceMotion.Never };
      let timer: ReturnType<typeof setTimeout> | undefined;
      let cancelSettled: (() => void) | undefined;
      // Read back once, on coming back; from then on the count is kept here, as reading the clock
      // from the JS thread waits on the UI thread.
      const at = clock.get();
      const whole = Math.floor(at);
      let next = whole + 1;
      /** Changes into the next picture, then holds it until the next change. */
      const change = () => {
        if (!awakeNow.current) {
          // Resting: holds this picture until the screen wakes.
          timer = undefined;
          resume.current = () => {
            resume.current = null;
            timer = setTimeout(change, delay + FIRST_HOLD_MS);
          };
          return;
        }
        // `steps` shows the same picture as 0: back to 0, so the count stays small.
        if (next > steps) {
          clock.set(0);
          next = 1;
        }
        clock.set(withTiming(next, { ...linear, duration: CHANGE_MS }));
        next += 1;
        timer = setTimeout(change, STEP_MS);
      };
      if (at > whole + 1e-6) {
        // Back on the screen in the middle of a change: that change finished once the tab has slid
        // in (rather than while it slides), then on as before.
        const left = (whole + 1 - at) * CHANGE_MS;
        next = whole + 2;
        timer = setTimeout(() => {
          clock.set(withTiming(whole + 1, { ...linear, duration: left }));
          timer = setTimeout(change, left + HOLD_MS);
        }, SLIDE_MS);
      } else if (!started.current) {
        // The first time: once the app has drawn its other tabs out of sight (see whenSettled), so
        // the plates don't change while the phone is busiest; then a little after the plate before
        // it, so the changes run across the grid.
        cancelSettled = whenSettled(() => {
          timer = setTimeout(change, delay + FIRST_HOLD_MS);
        });
      } else {
        timer = setTimeout(change, HOLD_MS);
      }
      started.current = true;
      return () => {
        cancelSettled?.();
        clearTimeout(timer);
        resume.current = null;
        cancelAnimation(clock);
      };
    }, [clock, steps, delay]),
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
    // The clock holds on whole numbers, so all of its fraction is the change.
    change: easeInOut(into),
  };
}

/** How much a picture shows, from 0 to 1: fully while it holds, fading as it changes. */
export function shown(clock: number, steps: number, picture: number): number {
  'worklet';
  const { from, to, change } = phase(clock, steps);
  return (from === picture ? 1 - change : 0) + (to === picture ? change : 0);
}
