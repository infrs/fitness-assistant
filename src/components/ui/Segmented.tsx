import { startTransition, useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { isRTL } from '../../i18n';
import { usePalette } from '../../theme';
import { Text } from './Text';

/** The track's padding, and the gap between options. */
const SPACE = 3;

// As long as a page takes to slide in under it (SwipeSwitch's PAGE_SLIDE), so they arrive together.
const SLIDE = { duration: 200, easing: Easing.out(Easing.cubic) };

/**
 * How long after a tap the screen starts updating for it: the slide plays first, and tapping
 * through several options quickly updates the screen once, for the last.
 */
const SETTLE_MS = 120;

interface SegmentedProps<T extends string> {
  /** `color` is the highlight's colour on that option, when the options differ. */
  options: readonly { value: T; label: string; color?: string }[];
  /** Null while nothing is picked yet. */
  value: T | null;
  /** The highlight's colour, for options without one of their own. */
  color: string;
  onChange: (value: T) => void;
}

/**
 * Options side by side, with a highlight that slides to the one you tap, changing colour on the
 * way when the options have colours of their own. The slide runs on the UI thread and needs no
 * rendering, so it moves straight away, however busy the screen is.
 */
export function Segmented<T extends string>({ options, value, color, onChange }: SegmentedProps<T>) {
  const palette = usePalette();
  const index = options.findIndex((option) => option.value === value);

  const [trackWidth, setTrackWidth] = useState(0);
  const measured = trackWidth > 0;
  const inner = trackWidth - SPACE * 2;
  const segmentWidth = (inner - SPACE * (options.length - 1)) / options.length;
  const step = segmentWidth + SPACE;

  const colors = options.map((option) => option.color ?? color);
  const oneColor = colors.every((c) => c === colors[0]);
  const stops = options.map((_, i) => i * step);

  const x = useSharedValue(0);
  // Options run right to left in Arabic, so the highlight moves left from the first.
  const sign = isRTL() ? -1 : 1;
  const highlightStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: sign * x.get() }],
    backgroundColor: oneColor || step <= 0 ? colors[Math.max(0, index)] : interpolateColor(x.get(), stops, colors),
  }));
  const labelsStyle = useAnimatedStyle(() => ({ transform: [{ translateX: -sign * x.get() }] }));

  /** The option the highlight is on, or sliding to. */
  const target = useRef(-1);
  /** The segment size it was placed with, to jump into place after a (re)layout. */
  const placedStep = useRef(0);
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Follows the value: jumps into place on (re)layout, slides when it changes for another reason.
  useEffect(() => {
    if (!measured || index < 0) return;
    if (placedStep.current !== step) {
      placedStep.current = step;
      target.current = index;
      x.set(index * step);
    } else if (target.current !== index) {
      target.current = index;
      x.set(withTiming(index * step, SLIDE));
    }
  }, [index, step, measured, x]);

  useEffect(
    () => () => {
      if (pending.current) clearTimeout(pending.current);
    },
    [],
  );

  const press = (i: number) => {
    const next = options[i].value;
    if (!measured || index < 0) {
      // Nothing to slide from: the highlight appears in place once the value is set.
      target.current = i;
      x.set(i * step);
      onChange(next);
      return;
    }
    if (target.current === i) return;
    target.current = i;
    x.set(withTiming(i * step, SLIDE));
    if (pending.current) clearTimeout(pending.current);
    pending.current = setTimeout(() => {
      pending.current = null;
      startTransition(() => onChange(next));
    }, SETTLE_MS);
  };

  return (
    <View
      style={[styles.track, { backgroundColor: palette.card, borderColor: palette.border }]}
      // A hidden view measures nothing (0): kept as it was, rather than drawn again for it and again on coming back.
      onLayout={(event) => event.nativeEvent.layout.width > 0 && setTrackWidth(event.nativeEvent.layout.width)}
    >
      {options.map((option, i) => {
        // Until the track is measured, the picked option fills itself in.
        const filled = i === index && !measured;
        return (
          <Pressable
            key={option.value}
            onPress={() => press(i)}
            accessibilityRole="button"
            accessibilityState={{ selected: i === index }}
            style={[styles.segment, filled && { backgroundColor: colors[i], borderColor: colors[i] }]}
          >
            <Text style={[styles.label, { color: filled ? palette.onAccent : palette.text }]}>{option.label}</Text>
          </Pressable>
        );
      })}

      {measured && index >= 0 && (
        <Animated.View
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={[styles.highlight, { width: segmentWidth }, highlightStyle]}
        >
          {/* The labels again in the accent's text color, sliding the other way, so the part
              under the highlight reads in that color as it moves. */}
          <Animated.View style={[styles.highlightLabels, { width: inner }, labelsStyle]}>
            {options.map((option) => (
              <View key={option.value} style={styles.segment}>
                <Text style={[styles.label, { color: palette.onAccent }]}>{option.label}</Text>
              </View>
            ))}
          </Animated.View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  // Outlined, like Material's segmented buttons; the highlight's corners follow the track's.
  track: { flexDirection: 'row', borderRadius: 8, borderWidth: 1, padding: SPACE - 1, gap: SPACE },
  segment: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  highlight: {
    position: 'absolute',
    top: SPACE - 1,
    bottom: SPACE - 1,
    start: SPACE - 1,
    borderRadius: 6,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  highlightLabels: { position: 'absolute', top: 0, bottom: 0, start: 0, flexDirection: 'row', gap: SPACE },
  label: { fontSize: 13, fontWeight: '600', letterSpacing: 0.2 },
});
