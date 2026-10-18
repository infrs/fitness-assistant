import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { startTransition, useEffect, useRef } from 'react';
import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import Animated, { Easing, interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { usePalette } from '../../theme';

/** Each option's square, and its icon. */
const ITEM = 44;
const ICON = 24;
/** The track's padding, and the gap between options. */
const PAD = 3;
const GAP = 2;
const STEP = ITEM + GAP;

/** As in Segmented, so both kinds of switch move alike. */
const SLIDE = { duration: 220, easing: Easing.out(Easing.cubic) };
/** How long after a tap the screen starts updating for it, so the slide plays first. */
const SETTLE_MS = 120;

export interface RailOption<T extends string> {
  value: T;
  /** For screen readers; the option shows only its icon. */
  label: string;
  /** A Material Community icon, or a black-on-clear image of our own (tinted like the icons). */
  icon: keyof typeof MaterialCommunityIcons.glyphMap | ImageSourcePropType;
  /** The highlight's colour on this option, when the options differ. */
  color?: string;
}

interface SegmentedRailProps<T extends string> {
  options: readonly RailOption<T>[];
  value: T;
  /** The highlight's colour, for options without one of their own. */
  color?: string;
  /** The icon's colour on the highlight. */
  onColor: string;
  onChange: (value: T) => void;
}

/**
 * Segmented, standing up: a column of icons with a highlight that slides to the one you tap,
 * changing colour on the way when the options have colours of their own. Like Segmented, the
 * slide runs on the UI thread, so it moves straight away however busy the screen is.
 */
export function SegmentedRail<T extends string>({ options, value, color, onColor, onChange }: SegmentedRailProps<T>) {
  const palette = usePalette();
  const index = Math.max(
    0,
    options.findIndex((option) => option.value === value),
  );
  const colors = options.map((option) => option.color ?? color ?? palette.text);
  const stops = options.map((_, i) => i * STEP);

  const y = useSharedValue(index * STEP);
  const highlightStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: y.get() }],
    backgroundColor: colors.length > 1 ? interpolateColor(y.get(), stops, colors) : colors[0],
  }));
  // The icons again in the highlight's colour, sliding the other way, so the one under the
  // highlight turns that colour as it passes.
  const iconsStyle = useAnimatedStyle(() => ({ transform: [{ translateY: -y.get() }] }));

  /** The option the highlight is on, or sliding to. */
  const target = useRef(index);
  const pending = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Follows the value when it changes for another reason, like undo.
  useEffect(() => {
    if (target.current === index) return;
    target.current = index;
    y.set(withTiming(index * STEP, SLIDE));
  }, [index, y]);

  useEffect(
    () => () => {
      if (pending.current) clearTimeout(pending.current);
    },
    [],
  );

  const press = (i: number) => {
    if (target.current === i) return;
    target.current = i;
    y.set(withTiming(i * STEP, SLIDE));
    const next = options[i].value;
    if (pending.current) clearTimeout(pending.current);
    pending.current = setTimeout(() => {
      pending.current = null;
      startTransition(() => onChange(next));
    }, SETTLE_MS);
  };

  return (
    <View style={[styles.track, { backgroundColor: palette.card, borderColor: palette.border }]}>
      {options.map((option, i) => (
        <Pressable
          key={option.value}
          onPress={() => press(i)}
          accessibilityRole="button"
          accessibilityLabel={option.label}
          accessibilityState={{ selected: i === index }}
          style={({ pressed }) => [styles.item, pressed && i !== index && { backgroundColor: palette.cardPressed }]}
        >
          <RailIcon icon={option.icon} color={palette.text} />
        </Pressable>
      ))}

      <Animated.View
        accessibilityElementsHidden
        importantForAccessibility="no-hide-descendants"
        style={[styles.highlight, highlightStyle]}
      >
        <Animated.View style={[styles.highlightIcons, iconsStyle]}>
          {options.map((option) => (
            <View key={option.value} style={styles.item}>
              <RailIcon icon={option.icon} color={onColor} />
            </View>
          ))}
        </Animated.View>
      </Animated.View>
    </View>
  );
}

function RailIcon({ icon, color }: { icon: RailOption<string>['icon']; color: string }) {
  if (typeof icon === 'string') return <MaterialCommunityIcons name={icon} size={ICON} color={color} />;
  return <Image source={icon} style={[styles.image, { tintColor: color }]} />;
}

const styles = StyleSheet.create({
  image: { width: ICON, height: ICON },
  // The options sit 3 in from the edge, so their corners follow the track's.
  track: { width: ITEM + PAD * 2 + 2, padding: PAD, gap: GAP, borderRadius: 8, borderWidth: 1 },
  item: { height: ITEM, borderRadius: 5, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  highlight: {
    position: 'absolute',
    top: PAD,
    start: PAD,
    width: ITEM,
    height: ITEM,
    borderRadius: 5,
    overflow: 'hidden',
    pointerEvents: 'none',
  },
  highlightIcons: { position: 'absolute', top: 0, start: 0, width: ITEM, gap: GAP },
});
