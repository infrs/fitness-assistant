import type { ReactNode } from 'react';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

/** About how long one bob up and down takes. */
const BOB_STEPS = 2;

/**
 * Its contents floating: bobbing gently up and down and swaying a little, about one bob every
 * two pictures. Both come full circle as the clock does, so the loop has no seam.
 */
export function Floating({ clock, steps, size, children }: { clock: SharedValue<number>; steps: number; size: number; children: ReactNode }) {
  const bobs = Math.max(1, Math.round(steps / BOB_STEPS));
  const sways = Math.max(1, Math.round(bobs / 2));
  const style = useAnimatedStyle(() => {
    const turn = (clock.get() / steps) * Math.PI * 2;
    return {
      transform: [{ translateY: Math.sin(turn * bobs) * size * 0.035 }, { rotate: `${Math.sin(turn * sways) * 3}deg` }],
    };
  });
  return <Animated.View style={style}>{children}</Animated.View>;
}
