import { useFocusEffect } from 'expo-router';
import { useCallback, type ReactNode } from 'react';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import { whenSettled } from '../../idleQueue';
import { SLIDE_MS } from '../ui/TabBar';
import { useHomeAwake } from './homeAwake';
import { STEP_MS } from './plateClock';

/** One sway to and fro; it bobs up and down twice in that time, about once every two pictures. */
const SWAY_MS = STEP_MS * 4;

/**
 * Its contents floating: bobbing gently up and down and swaying a little. It runs on a clock of
 * its own, as the plates' clocks sit still while a picture holds; like theirs, it stops while the
 * home screen is out of view and carries on from there, and stays still under reduce motion.
 * While the home screen rests (see homeAwake.ts) it finishes the sway it's in and settles.
 */
export function Floating({ size, children }: { size: number; children: ReactNode }) {
  const turn = useSharedValue(0);
  const reduceMotion = useReducedMotion();
  const awake = useHomeAwake();
  useFocusEffect(
    useCallback(() => {
      if (reduceMotion) return;
      if (!awake) {
        // Resting: on to the end of this sway, where it stands level, and still.
        const at = turn.get() % 1;
        if (at > 0) turn.set(withTiming(1, { easing: Easing.linear, duration: (1 - at) * SWAY_MS }));
        return () => cancelAnimation(turn);
      }
      let timer: ReturnType<typeof setTimeout> | undefined;
      // Still until the app has drawn its other tabs out of sight (see whenSettled), as the plates;
      // then, coming back to the home screen, until its tab has slid in.
      const cancelSettled = whenSettled(() => {
        timer = setTimeout(() => {
          const linear = { easing: Easing.linear };
          const round = withRepeat(withSequence(withTiming(0, { duration: 0 }), withTiming(1, { ...linear, duration: SWAY_MS })), -1);
          const at = turn.get() % 1;
          turn.set(at === 0 ? round : withSequence(withTiming(1, { ...linear, duration: (1 - at) * SWAY_MS }), round));
        }, SLIDE_MS);
      });
      return () => {
        cancelSettled();
        clearTimeout(timer);
        cancelAnimation(turn);
      };
    }, [turn, reduceMotion, awake]),
  );
  const style = useAnimatedStyle(() => {
    const angle = turn.get() * Math.PI * 2;
    return {
      transform: [{ translateY: Math.sin(angle * 2) * size * 0.035 }, { rotate: `${Math.sin(angle) * 3}deg` }],
    };
  });
  return <Animated.View style={style}>{children}</Animated.View>;
}
