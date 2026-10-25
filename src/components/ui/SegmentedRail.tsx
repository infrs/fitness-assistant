import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { startTransition, useEffect, useRef, type ReactNode } from 'react';
import { Image, Pressable, StyleSheet, View, type ImageSourcePropType, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { Easing, interpolateColor, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { usePalette } from '../../theme';

/**
 * Each option's square, and its icon. With the padding and border the track is 44 across, as
 * wide as the tool buttons beside it over the body.
 */
const ITEM = 38;
const ICON = 24;
/** The track's padding, and the gap between options. */
const PAD = 2;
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

/** How wide a track is with `columns` of square buttons: 44 for one, like the tool buttons. */
export function railWidth(columns = 1): number {
  return columns * ITEM + (columns - 1) * GAP + PAD * 2 + 2;
}

/**
 * The rail's track for buttons that act rather than choose, so they look like the switches beside
 * them: a column of them, or with `columns`, rows (RailRow) of that many.
 */
export function RailTrack({ columns = 1, style, children }: { columns?: number; style?: StyleProp<ViewStyle>; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={[styles.track, { width: railWidth(columns), backgroundColor: palette.card, borderColor: palette.border }, style]}>
      {children}
    </View>
  );
}

/** A row in a wide RailTrack, its buttons sharing the width. */
export function RailRow({ children }: { children: ReactNode }) {
  return <View style={styles.row}>{children}</View>;
}

/**
 * A button in a RailTrack, a square like the rail's options, or sharing a RailRow's width (`wide`).
 * `fill` paints it like the rail's highlight, for a button whose menu is open.
 */
export function RailButton({
  label,
  onPress,
  disabled = false,
  fill,
  expanded,
  wide = false,
  children,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  fill?: string;
  expanded?: boolean;
  wide?: boolean;
  /** Its icon, and in a row its label; faded here while it can't be pressed. */
  children: ReactNode;
}) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled, ...(expanded !== undefined && { expanded }) }}
      style={({ pressed }) => [
        styles.item,
        wide ? styles.wide : styles.square,
        fill ? { backgroundColor: fill } : pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      <View style={[styles.content, disabled && styles.disabled]}>{children}</View>
    </Pressable>
  );
}

/** How far a RailTrack's buttons are in from its outer edge: its border and padding. */
export const RAIL_INSET = PAD + 1;

const styles = StyleSheet.create({
  image: { width: ICON, height: ICON },
  // The options sit 2 in from the edge, so their corners follow the track's.
  track: { width: ITEM + PAD * 2 + 2, padding: PAD, gap: GAP, borderRadius: 8, borderWidth: 1 },
  item: { height: ITEM, borderRadius: 5, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  row: { flexDirection: 'row', gap: GAP },
  square: { width: ITEM },
  wide: { flexGrow: 1, flexBasis: 0, paddingHorizontal: 8 },
  content: { flexDirection: 'row', alignItems: 'center', gap: 5, maxWidth: '100%' },
  disabled: { opacity: 0.3 },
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
