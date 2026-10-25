import Ionicons from '@expo/vector-icons/Ionicons';
import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { useState, useSyncExternalStore, type ComponentProps } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View, type ViewStyle } from 'react-native';
import Animated, { makeMutable, useAnimatedStyle } from 'react-native-reanimated';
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
  navigation,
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
  if (style?.display === 'none') return null;
  const tabs = (
    <View
      ref={target}
      collapsable={false}
      onLayout={(event) => {
        if (rail) return;
        setHeight(event.nativeEvent.layout.height);
        setBarHeight(event.nativeEvent.layout.height);
      }}
      style={[
        rail ? [styles.rail, { paddingTop: insets.top + 16, paddingBottom: insets.bottom }] : [styles.bar, { paddingBottom: insets.bottom }],
        // Along the bottom it meets the backdrop's last colour; down the side, the page's own.
        { backgroundColor: rail ? palette.background : palette.backdrop.gradient[palette.backdrop.gradient.length - 1], borderColor: palette.border },
      ]}
    >
      {state.routes.map((route, index) => {
        const item = items[route.name];
        if (!item) return null;
        const open = state.index === index;
        // The ink section reads as the page's text; the others as their colour, dark enough on paper.
        const color = item.section === 'body' ? palette.text : palette.dark ? shellColor(palette, item.section) : readableOnWhite(palette[item.section]);
        const onPress = () => {
          const event = navigation.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
          if (!open && !event.defaultPrevented) navigation.navigate(route.name, route.params);
        };
        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            onLongPress={() => navigation.emit({ type: 'tabLongPress', target: route.key })}
            accessibilityRole="tab"
            aria-selected={open}
            accessibilityLabel={descriptors[route.key].options.tabBarAccessibilityLabel ?? item.label}
            style={rail ? styles.railTab : styles.tab}
          >
            {({ pressed }) => (
              <>
                <View style={[styles.mark, { backgroundColor: open ? `${color}1f` : pressed ? palette.cardPressed : 'transparent' }]}>
                  <Ionicons name={open ? item.openIcon : item.icon} size={22} color={open ? color : palette.textMuted} />
                </View>
                <Text numberOfLines={1} style={[styles.label, { color: open ? color : palette.textMuted, fontWeight: open ? '600' : '500' }]}>
                  {item.label}
                </Text>
              </>
            )}
          </Pressable>
        );
      })}
    </View>
  );
  // The rail stays as it is: it's beside the screen, not over its bottom.
  return rail ? tabs : <Animated.View style={[floats && styles.floating, slide]}>{tabs}</Animated.View>;
}

const styles = StyleSheet.create({
  // Over the bottom of the screen, which then has the whole height.
  floating: { position: 'absolute', start: 0, end: 0, bottom: 0 },
  bar: { flexDirection: 'row', borderTopWidth: StyleSheet.hairlineWidth },
  rail: { width: RAIL_WIDTH, alignItems: 'center', gap: 14, borderEndWidth: StyleSheet.hairlineWidth },
  tab: { flex: 1, alignItems: 'center', gap: 4, paddingTop: 10, paddingBottom: 10, minHeight: 64 },
  railTab: { alignItems: 'center', gap: 4, width: RAIL_WIDTH, paddingVertical: 4 },
  // Behind the open tab's icon: matte, with the 8px corners of the app's controls, never a pill.
  mark: { width: 56, height: 32, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 12, lineHeight: 15, paddingHorizontal: 2 },
});
