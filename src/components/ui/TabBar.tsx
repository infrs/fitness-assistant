import Ionicons from '@expo/vector-icons/Ionicons';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ComponentProps } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View, type ViewStyle } from 'react-native';
import Animated, { Easing, interpolateColor, makeMutable, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { readableOnWhite, shellColor, usePalette, type Section } from '../../theme';
import { useTourTarget } from '../../tour';
import { Text } from './Text';

type IconName = ComponentProps<typeof Ionicons>['name'];

/** From this width on (a tablet), the tabs run down the side as a rail instead of along the bottom. */
export const RAIL_FROM = 600;
/** How wide the rail is. */
export const RAIL_WIDTH = 88;

/**
 * How much of the phone's bottom edge (the home indicator, the navigation buttons) a tab's
 * screen has to keep clear itself: none over the bottom bar, which keeps it clear, all of it
 * beside the rail.
 */
export function useTabScreenBottomInset(): number {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return width >= RAIL_FROM ? insets.bottom : 0;
}

/**
 * A screen can have the bottom bar float over it (`tabBarStyle: { position: 'absolute' }`) and
 * slide it down off the screen: this is how far, from 0 (showing) to 1 (gone). The 3D body puts
 * the bar away as its panel comes up, to give the panel the room.
 */
export const tabBarAway = makeMutable(0);

let barHeight = 0;
const barListeners = new Set<() => void>();

/** The bottom bar's height, its safe area included, for a screen it floats over to keep clear. */
export function useTabBarHeight(): number {
  return useSyncExternalStore(
    (listener) => {
      barListeners.add(listener);
      return () => {
        barListeners.delete(listener);
      };
    },
    () => barHeight,
  );
}

function setBarHeight(height: number) {
  if (Math.abs(height - barHeight) < 0.5) return;
  barHeight = height;
  barListeners.forEach((listener) => listener());
}

/**
 * How long a tab's page takes to slide in, and the mark to reach it. Eased out, so half the way is
 * covered in the first 50 ms: it answers the tap at once, with enough frames after that (a dozen
 * at 60 a second) to read as one smooth slide rather than a jump.
 */
export const SLIDE_MS = 200;

/** The open tab's mark: the matte tile behind its icon. */
const MARK_WIDTH = 56;
const MARK_HEIGHT = 32;
/** How far down its tab the mark sits, along the bottom and down the rail. */
const MARK_TOP = { bar: 10, rail: 4 };

/** "#rrggbb" (or "#rgb") as rgba at `alpha`, so tints can be blended on the UI thread. */
function tint(color: string, alpha: number): string {
  const hex = color.replace('#', '');
  const full = hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex.slice(0, 6);
  const n = parseInt(full, 16);
  if (Number.isNaN(n)) return color;
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

/** A tab: its label, its icon outlined and filled (open), and the section whose colour marks it open. */
export interface TabItem {
  label: string;
  section: Section;
  icon: IconName;
  openIcon: IconName;
}

/**
 * The tabs, on the page's paper with a hairline between them and the screen: along the bottom
 * on a phone, down the start side as a rail on a tablet. The open tab takes its section's
 * colour, like the coloured tabs on an atlas's page edge, over a tint of it.
 */
export function TabBar({
  state,
  descriptors,
  emitter,
  navigateToTab,
  insets,
  items,
  rail,
}: BottomTabBarProps & { items: Record<string, TabItem>; rail: boolean }) {
  const palette = usePalette();
  // What the home tutorial points at last.
  const target = useTourTarget('home.tabs');
  // A screen can put the tabs away, as the 3D body does to show only the body, or have the bar
  // float over it and slide away (see tabBarAway).
  const { tabBarStyle } = descriptors[state.routes[state.index].key].options;
  const style = StyleSheet.flatten(tabBarStyle) as ViewStyle | undefined;
  const floats = !rail && style?.position === 'absolute';
  const [height, setHeight] = useState(0);
  const slide = useAnimatedStyle(() => ({ transform: [{ translateY: floats ? tabBarAway.get() * height : 0 }] }));

  // The open tab's mark slides to the tab tapped, and its tint turns into the new tab's colour.
  // It only moves (a transform), so nothing is laid out again on any frame of the slide: moving
  // its edges, as it did, laid the bar out afresh 60 times a second while the page was drawing.
  const [spots, setSpots] = useState<Record<number, Spot>>({});
  const spotsNow = useRef(spots);
  useLayoutEffect(() => {
    spotsNow.current = spots;
  }, [spots]);
  const start = useSharedValue(-1);
  const tintAt = useSharedValue(state.index);
  const placed = useRef(false);
  /** The tab the mark was last sent to, straight from the touch, before the app has drawn anything. */
  const aimed = useRef(-1);
  const spot = spots[state.index];
  /** Sends the mark to a tab, on the UI thread. */
  const aim = useCallback(
    (index: number, at = spotsNow.current[index]) => {
      if (!at) return;
      aimed.current = index;
      const to = rail ? at.y + MARK_TOP.rail : at.x + (at.width - MARK_WIDTH) / 2;
      const ease = { duration: SLIDE_MS, easing: Easing.out(Easing.cubic) };
      start.set(withTiming(to, ease));
      tintAt.set(withTiming(index, ease));
    },
    [rail, start, tintAt],
  );
  useEffect(() => {
    if (!spot) return;
    if (!placed.current) {
      placed.current = true;
      const from = rail ? spot.y + MARK_TOP.rail : spot.x + (spot.width - MARK_WIDTH) / 2;
      start.set(from);
      tintAt.set(state.index);
      return;
    }
    // Already on its way since the touch: left to arrive. Otherwise (a tab opened another way,
    // like the back button), sent now.
    if (aimed.current === state.index) return;
    aim(state.index, spot);
  }, [spot, state.index, rail, start, tintAt, aim]);
  // The same list from tap to tap, so the mark's style isn't set up again on each one.
  const tints = useMemo(
    () =>
      state.routes.map((route) => {
        const item = items[route.name];
        return item ? tint(inkOf(palette, item.section), 0.14) : 'transparent';
      }),
    [state.routes, items, palette],
  );
  const markTop = rail ? 0 : MARK_TOP.bar;
  const mark = useAnimatedStyle(() => {
    const a = start.get();
    const color = tints.length > 1 ? interpolateColor(tintAt.get(), tints.map((_, i) => i), tints) : tints[0];
    return { opacity: a < 0 ? 0 : 1, backgroundColor: color, transform: rail ? [{ translateY: Math.max(0, a) }] : [{ translateX: Math.max(0, a) }] };
  });

  // What the buttons do, the same from draw to draw (reading the latest tabs when pressed), so a
  // tap draws again only the two buttons whose look changes, not all five.
  const latest = useRef({ state, emitter, navigateToTab, aim });
  useLayoutEffect(() => {
    latest.current = { state, emitter, navigateToTab, aim };
  });
  const go = useCallback((index: number) => {
    const { state: now, emitter: events, navigateToTab: open, aim: send } = latest.current;
    if (now.index === index) return;
    const key = now.routes[index].key;
    const event = events.emit({ type: 'tabPress', target: key, canPreventDefault: true });
    if (event.defaultPrevented) return;
    send(index);
    open(key);
  }, []);
  const hold = useCallback((index: number) => {
    const { state: now, emitter: events } = latest.current;
    events.emit({ type: 'tabLongPress', target: now.routes[index].key });
  }, []);
  const place = useCallback((index: number, at: Spot) => {
    if (at.width <= 0) return;
    setSpots((all) => {
      const old = all[index];
      return old && old.x === at.x && old.y === at.y && old.width === at.width && old.height === at.height ? all : { ...all, [index]: at };
    });
  }, []);

  if (style?.display === 'none') return null;
  const tabs = (
    <View
      ref={target}
      collapsable={false}
      onLayout={(event) => {
        // A hidden view measures nothing (0): kept as it was, rather than drawn again for it and again on coming back.
        if (rail || event.nativeEvent.layout.height <= 0) return;
        setHeight(event.nativeEvent.layout.height);
        setBarHeight(event.nativeEvent.layout.height);
      }}
      style={[
        rail ? [styles.rail, { paddingTop: insets.top + 16, paddingBottom: insets.bottom }] : [styles.bar, { paddingBottom: insets.bottom }],
        // Along the bottom it meets the backdrop's last colour; down the side, the page's own.
        { backgroundColor: rail ? palette.background : palette.backdrop.gradient[palette.backdrop.gradient.length - 1], borderColor: palette.border },
      ]}
    >
      <Animated.View
        pointerEvents="none"
        style={[styles.slider, rail ? { left: (RAIL_WIDTH - MARK_WIDTH) / 2, top: 0 } : { left: 0, top: markTop }, mark]}
      />
      {state.routes.map((route, index) => {
        const item = items[route.name];
        if (!item) return null;
        return (
          <TabButton
            key={route.key}
            index={index}
            item={item}
            open={state.index === index}
            color={inkOf(palette, item.section)}
            muted={palette.textMuted}
            pressedColor={palette.cardPressed}
            label={descriptors[route.key].options.tabBarAccessibilityLabel ?? item.label}
            rail={rail}
            onGo={go}
            onHold={hold}
            onPlace={place}
          />
        );
      })}
    </View>
  );
  // The rail stays as it is: it's beside the screen, not over its bottom.
  return rail ? tabs : <Animated.View style={[floats && styles.floating, slide]}>{tabs}</Animated.View>;
}

/** Where a tab sits in the bar, for the mark to go to it. */
interface Spot {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** The ink section reads as the page's text; the others as their colour, dark enough on paper. */
function inkOf(palette: ReturnType<typeof usePalette>, section: Section): string {
  return section === 'body' ? palette.text : palette.dark ? shellColor(palette, section) : readableOnWhite(palette[section]);
}

/**
 * One tab: drawn again only when its own look changes (opened or left), not on every tap of the
 * others. It goes the moment a finger touches it, not when it lifts: the mark sets off on the UI
 * thread straight away, and the page follows as soon as it's drawn.
 */
const TabButton = memo(function TabButton({
  index,
  item,
  open,
  color,
  muted,
  pressedColor,
  label,
  rail,
  onGo,
  onHold,
  onPlace,
}: {
  index: number;
  item: TabItem;
  open: boolean;
  color: string;
  muted: string;
  pressedColor: string;
  label: string;
  rail: boolean;
  onGo: (index: number) => void;
  onHold: (index: number) => void;
  onPlace: (index: number, at: Spot) => void;
}) {
  /** A finger came down on the tab, which went there already: its lift does nothing more. */
  const touched = useRef(false);
  return (
    <Pressable
      onPressIn={() => {
        touched.current = true;
        onGo(index);
      }}
      // A screen reader activates a tab without touching it down; a touch has already gone.
      onPress={() => {
        if (!touched.current) onGo(index);
        touched.current = false;
      }}
      onLongPress={() => onHold(index)}
      accessibilityRole="tab"
      aria-selected={open}
      accessibilityLabel={label}
      onLayout={(event) => {
        const { x, y, width, height } = event.nativeEvent.layout;
        onPlace(index, { x, y, width, height });
      }}
      style={rail ? styles.railTab : styles.tab}
    >
      {({ pressed }) => (
        <>
          <View style={[styles.mark, { backgroundColor: !open && pressed ? pressedColor : 'transparent' }]}>
            <Ionicons name={open ? item.openIcon : item.icon} size={22} color={open ? color : muted} />
          </View>
          <Text numberOfLines={1} style={[styles.label, { color: open ? color : muted, fontWeight: open ? '600' : '500' }]}>
            {item.label}
          </Text>
        </>
      )}
    </Pressable>
  );
});

const styles = StyleSheet.create({
  // Over the bottom of the screen, which then has the whole height.
  floating: { position: 'absolute', start: 0, end: 0, bottom: 0 },
  bar: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth },
  rail: { width: RAIL_WIDTH, alignItems: 'center', gap: 14, borderEndWidth: StyleSheet.hairlineWidth },
  tab: { flex: 1, alignItems: 'center', gap: 4, paddingTop: 10, paddingBottom: 10, minHeight: 64 },
  railTab: { alignItems: 'center', gap: 4, width: RAIL_WIDTH, paddingVertical: 4 },
  // Behind the open tab's icon: matte, with the 8px corners of the app's controls, never a pill.
  mark: { width: MARK_WIDTH, height: MARK_HEIGHT, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  // The open tab's mark, sliding behind the icons from tab to tab.
  slider: { position: 'absolute', width: MARK_WIDTH, height: MARK_HEIGHT, borderRadius: 8 },
  label: { fontSize: 12, lineHeight: 15, paddingHorizontal: 2 },
});
