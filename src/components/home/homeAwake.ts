import { useFocusEffect } from 'expo-router';
import { createContext, useCallback, useContext, useRef, useState } from 'react';

/**
 * How long the home screen's pictures keep moving after it comes into view or is last touched.
 * Then the plates finish the change they're in and rest, and the floating drawings settle: left
 * moving, the screen was drawn again on most frames for as long as it stayed open, which warmed
 * the phone and slowed everything down after a few minutes. A touch anywhere on it starts them again.
 */
export const HOME_REST_MS = 30_000;

/** Whether the home screen's pictures are moving (see HOME_REST_MS). */
export const HomeAwakeContext = createContext(true);
export const useHomeAwake = () => useContext(HomeAwakeContext);

/**
 * Awake from the moment the screen comes into view, until `restMs` after it was last poked. The
 * poke goes on the screen's touches; a poke while awake only moves the time on, drawing nothing.
 */
export function useAwakeTimer(restMs: number): [boolean, () => void] {
  const [awake, setAwake] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const poke = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setAwake(false), restMs);
    setAwake(true);
  }, [restMs]);
  useFocusEffect(
    useCallback(() => {
      poke();
      return () => clearTimeout(timer.current);
    }, [poke]),
  );
  return [awake, poke];
}
