// What Android's back button does on a tab before it goes to the main menu: lower a panel, bring
// the buttons back. The tabs' own back handler (in (tabs)/_layout.tsx) asks here first, so a
// screen's step always comes before the main menu, whichever handler the phone registered last
// (coming back to a tab registered the tabs' handler after the screen's, so back went home).

import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';

const steps: (() => void)[] = [];

/** While `active`, the back button runs `step` instead of leaving the tab; the newest step first. */
export function useBackStep(active: boolean, step: () => void) {
  const latest = useRef(step);
  useLayoutEffect(() => {
    latest.current = step;
  });
  useEffect(() => {
    if (!active) return;
    const run = () => latest.current();
    steps.push(run);
    return () => {
      const i = steps.indexOf(run);
      if (i >= 0) steps.splice(i, 1);
    };
  }, [active]);
}

/**
 * As useBackStep, but only while the screen is in view: it follows the screen coming into view
 * and going out of it without drawing the screen again, as useIsFocused would (both times you
 * switch tabs, the whole 3D body screen and its panel drew again for this alone).
 */
export function useFocusedBackStep(active: boolean, step: () => void) {
  const latest = useRef(step);
  useLayoutEffect(() => {
    latest.current = step;
  });
  useFocusEffect(
    useCallback(() => {
      if (!active) return;
      const run = () => latest.current();
      steps.push(run);
      return () => {
        const i = steps.indexOf(run);
        if (i >= 0) steps.splice(i, 1);
      };
    }, [active]),
  );
}

/** Runs the newest step, if there is one; whether one ran. */
export function takeBackStep(): boolean {
  const step = steps[steps.length - 1];
  if (!step) return false;
  step();
  return true;
}
