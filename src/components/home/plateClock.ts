import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import {
  cancelAnimation,
  Easing,
  ReduceMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';

/** How long a plate shows each of its pictures, the change into the next included. */
export const STEP_MS = 3200;
/** How long the change into the next picture takes, at the end of each step. */
export const CHANGE_MS = 900;
/** How long a plate holds each picture before it starts changing. */
const HOLD_MS = STEP_MS - CHANGE_MS;

/** How far the plates' changes are apart, so they run across the grid one after another. */
export const WAVE_MS = 800;

/**
 * A plate's clock: counts up from 0 to `steps` once a picture and starts again, so its pictures go
 * round on the UI thread. It sits still on a whole number while a picture holds and only moves
 * through the change into the next, so the plates' many animated styles (the themes plate alone
 * has dozens) aren't worked out again on every frame while nothing on them changes. It stops
 * while the home screen is out of view (another tab, or a screen
 * opened over it), and carries on from where it stopped when the screen is back, rather than
 * starting the pictures again.
 *
 * It runs even when the phone asks for reduced motion. Android says so whenever its transition
 * animations are off, which many tablets do in battery saver, and the plates then sat still on
 * their first pictures. A picture changing in place isn't motion that moves across the screen;
 * the floating drawings (Floating.tsx) still keep still.
 */
export function usePlateClock(steps: number, delay: number): SharedValue<number> {
  const clock = useSharedValue(0);
  useFocusEffect(
    useCallback(() => {
      const never = ReduceMotion.Never;
      const linear = { easing: Easing.linear, reduceMotion: never };
      /** Holds the picture showing, then changes into picture `i`. */
      const stepTo = (i: number) => withDelay(HOLD_MS, withTiming(i, { ...linear, duration: CHANGE_MS }), never);
      const pictures = Array.from({ length: steps }, (_, i) => i + 1);
      // Round and round: from the first picture (`steps` and 0 show the same one) to the last.
      const round = withRepeat(withSequence(never, withTiming(0, { duration: 0, reduceMotion: never }), ...pictures.map(stepTo)), -1, false, undefined, never);
      const at = clock.get() % steps;
      if (at === 0) {
        // The first time, a little after the plate before it, so the changes run across the grid.
        clock.set(withDelay(delay, round, never));
      } else {
        // Back on the screen: the change it stopped in finished, the rest of the round, then on as before.
        const whole = Math.floor(at);
        const finish = at > whole ? [withTiming(whole + 1, { ...linear, duration: (whole + 1 - at) * CHANGE_MS })] : [];
        const rest = pictures.filter((i) => i > Math.ceil(at)).map(stepTo);
        clock.set(withSequence(never, ...finish, ...rest, round));
      }
      return () => cancelAnimation(clock);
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
