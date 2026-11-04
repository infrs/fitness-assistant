import { useMemo, type ReactNode } from "react";
import { PanResponder, View } from "react-native";
import { isRTL } from "../../i18n";

/** How far a finger has to travel sideways, and how much more sideways than up or down. */
const DISTANCE = 60;
const sideways = (dx: number, dy: number) =>
  Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(dy) * 2;

/**
 * A screen with a switch at its top (plan or all exercises, today or the library, month or list)
 * that a sideways swipe also turns: to the next option leftwards, the previous one rightwards,
 * mirrored in Arabic. Up-and-down scrolling inside is left alone.
 */
export function SwipeSwitch<T extends string>({
  options,
  value,
  onChange,
  children,
}: {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  children: ReactNode;
}) {
  // Made again when the switch changes, so a swipe always starts from the option shown.
  const responder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponderCapture: (_, g) => sideways(g.dx, g.dy),
        onPanResponderRelease: (_, g) => {
          if (Math.abs(g.dx) < DISTANCE || !sideways(g.dx, g.dy)) return;
          const forward = g.dx < 0 !== isRTL();
          const next = options.indexOf(value) + (forward ? 1 : -1);
          if (next >= 0 && next < options.length) onChange(options[next]);
        },
        onPanResponderTerminationRequest: () => true,
      }),
    [options, value, onChange],
  );

  return (
    <View style={{ flex: 1 }} {...responder.panHandlers}>
      {children}
    </View>
  );
}
