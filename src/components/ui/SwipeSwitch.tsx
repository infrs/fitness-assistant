import { isValidElement, useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import { PanResponder, Platform, StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { isRTL } from '../../i18n';
import { whenIdle } from '../../idleQueue';

/** How a page slides in: as the tabs do, and as long as the switch's highlight takes, so they arrive together. */
export const PAGE_SLIDE = { duration: 200, easing: Easing.out(Easing.cubic) };

/** How far a finger has to travel sideways, and how much more sideways than up or down. */
const DISTANCE = 60;
const sideways = (dx: number, dy: number) => Math.abs(dx) > 24 && Math.abs(dx) > Math.abs(dy) * 2;


/**
 * A screen with a switch at its top (plan or all exercises, today or the library, month or list):
 * its pages lie side by side and the one picked slides into view, as the tabs do. A sideways swipe
 * drags the pages with the finger and lets go onto the nearer one, mirrored in Arabic. Up-and-down
 * scrolling inside is left alone. Every page stays drawn once it has been, so coming back is instant.
 */
export function SwipeSwitch<T extends string>({
  options,
  value,
  onChange,
  pages,
}: {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
  /** Each option's page. */
  pages: Record<T, ReactNode>;
}) {
  const [width, setWidth] = useState(0);
  const index = Math.max(0, options.indexOf(value));
  // Which way a page further along the switch lies: to the right, or the left in Arabic.
  const sign = isRTL() ? 1 : -1;
  const offset = useSharedValue(0);
  const dragging = useSharedValue(false);

  // Pages drawn so far: the one shown, then the rest once the app is idle (see idleQueue.ts), so
  // the first switch slides straight away. On a timer, as it was, a heavy page (the food library)
  // could be drawn just as a tab was tapped, and held that up.
  const [drawn, setDrawn] = useState<Set<T>>(() => new Set([value]));
  if (!drawn.has(value)) setDrawn(new Set([...drawn, value]));
  const id = useId();
  useEffect(() => whenIdle(`switch:${id}`, () => setDrawn(new Set(options)), 6), [id, options]);
  // To the page picked: slid there, or put there before the width is known.
  const placed = useRef(false);
  useEffect(() => {
    if (!width) return;
    const to = sign * index * width;
    if (!placed.current) {
      placed.current = true;
      offset.set(to);
    } else if (!dragging.get()) {
      offset.set(withTiming(to, PAGE_SLIDE));
    }
  }, [index, width, sign, offset, dragging]);

  // Made again when the switch changes, so a swipe always starts from the page shown.
  const responder = useMemo(() => {
    const base = sign * index * width;
    const last = options.length - 1;
    const settle = (dx: number, dy: number) => {
      dragging.set(false);
      const forward = dx < 0 !== isRTL();
      const next = index + (Math.abs(dx) >= Math.min(DISTANCE, width / 4) && sideways(dx, dy) ? (forward ? 1 : -1) : 0);
      const target = Math.min(last, Math.max(0, next));
      if (target !== index) onChange(options[target]);
      else offset.set(withTiming(base, PAGE_SLIDE));
    };
    return PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, g) => sideways(g.dx, g.dy),
      onPanResponderGrant: () => {
        dragging.set(true);
      },
      onPanResponderMove: (_, g) => {
        if (!width) return;
        // Past the first or last page it gives a little, then stops.
        const forward = g.dx < 0 !== isRTL();
        const atEnd = (forward && index === last) || (!forward && index === 0);
        offset.set(base + (atEnd ? g.dx * 0.25 : g.dx));
      },
      onPanResponderRelease: (_, g) => settle(g.dx, g.dy),
      onPanResponderTerminate: (_, g) => settle(g.dx, g.dy),
      onPanResponderTerminationRequest: () => true,
    });
  }, [options, index, width, sign, onChange, offset, dragging]);

  const row = useAnimatedStyle(() => ({ transform: [{ translateX: offset.get() }] }));

  return (
    <View style={styles.frame} onLayout={(event) => event.nativeEvent.layout.width > 0 && setWidth(event.nativeEvent.layout.width)} {...responder.panHandlers}>
      <Animated.View style={[styles.row, { width: width * options.length || '100%' }, row]}>
        {options.map((option) => {
          const shown = option === value;
          return (
            <View
              key={option}
              style={{ width: width || '100%' }}
              // Only the page shown is read out and takes taps. Not on the web build, where turning
              // taps off cascades to every element of the page and worked all of their styles out
              // again on each switch, a cost a phone doesn't have (the page out of view is off the
              // screen anyway).
              pointerEvents={Platform.OS === 'web' ? undefined : shown ? 'auto' : 'none'}
              importantForAccessibility={shown ? 'auto' : 'no-hide-descendants'}
              accessibilityElementsHidden={!shown}
            >
              {drawn.has(option) ? <Page shown={shown}>{pages[option]}</Page> : null}
            </View>
          );
        })}
      </Animated.View>
    </View>
  );
}

/**
 * A page that draws again only when it's in view and what's on it changed: a change (a set ticked
 * on the page in view) draws only that page, and a switch draws neither page, unless the one coming
 * in changed while it was away. Drawing both made each switch wait for them, about a second on a
 * phone, before the page could start to slide. Handing React the very element it drew last time
 * is what lets it skip the page. (Pages that follow the app's data themselves still keep up.)
 */
function Page({ shown, children }: { shown: boolean; children: ReactNode }) {
  const last = useRef(children);
  // eslint-disable-next-line react-hooks/refs -- what the page last drew, kept on purpose
  if (shown && !sameNode(last.current, children)) last.current = children;
  // eslint-disable-next-line react-hooks/refs
  return last.current;
}

/** Whether two pages would draw the same: the same components given the same things. */
function sameNode(a: unknown, b: unknown, depth = 6): boolean {
  if (Object.is(a, b)) return true;
  if (depth === 0 || typeof a !== 'object' || typeof b !== 'object' || !a || !b) return false;
  if (Array.isArray(a)) return Array.isArray(b) && a.length === b.length && a.every((item, i) => sameNode(item, b[i], depth - 1));
  if (isValidElement(a)) {
    return isValidElement(b) && a.type === b.type && a.key === b.key && sameNode(a.props, b.props, depth - 1);
  }
  // Props and styles: plain objects with the same things in them.
  if (Object.getPrototypeOf(a) !== Object.prototype || Object.getPrototypeOf(b) !== Object.prototype) return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every((key) => sameNode((a as Record<string, unknown>)[key], (b as Record<string, unknown>)[key], depth - 1))
  );
}

const styles = StyleSheet.create({
  frame: { flex: 1, overflow: 'hidden' },
  row: { flex: 1, flexDirection: 'row' },
});
