import { Tabs } from 'expo-router/js-tabs';
import { router, usePathname } from 'expo-router';
import { getHeaderTitle, Header } from 'expo-router/react-navigation';
import { memo, useEffect, useMemo, useState, type ComponentProps } from 'react';
import { Animated, BackHandler, Easing, Platform, useWindowDimensions } from 'react-native';
import { takeBackStep } from '../../backSteps';
import { whenIdle } from '../../idleQueue';
import { KeepTabsDrawn } from '../../components/ui/KeepTabsDrawn';
import { KeyboardRoom } from '../../components/ui/KeyboardRoom';
import { RAIL_FROM, SLIDE_MS, TabBar, type TabItem } from '../../components/ui/TabBar';
import { arabicFamily, DISPLAY_BOLD, JAPANESE_FAMILY, weightOf } from '../../fonts';
import { direction, isRTL, t, useLanguageSettings } from '../../i18n';
import { onShell, shellColor, usePalette, type Section } from '../../theme';

// Back from any tab comes to the main menu first, as it's the one the app opens on.
export const unstable_settings = { anchor: 'index' };

/**
 * How a tab slides in: as long as the tab bar's mark takes to reach the tab tapped, and eased
 * the same way, so the page and the mark arrive together. It starts fast, so it answers the tap.
 */
const SLIDE = { animation: 'timing', config: { duration: SLIDE_MS, easing: Easing.out(Easing.cubic) } } as const;

/**
 * The tabs not yet opened are drawn out of sight, so none waits on its first tap: one at a time,
 * while the app is idle (see idleQueue.ts), the 3D body last as it's by far the heaviest. All at
 * once, a moment after the app opened, they made its first seconds stutter.
 */
const WARM_ORDER = ['train', 'eat', 'journal', 'body'];

/**
 * The app's tabs, along the bottom (down the side on a tablet): the 3D body first, then training,
 * the main menu in the middle, food, and the journal of both. Each tab but the main menu has its
 * section's header bar, as do the screens it opens.
 */
export default function TabsLayout() {
  const palette = usePalette();
  const { language } = useLanguageSettings();
  const { width } = useWindowDimensions();
  const rail = width >= RAIL_FROM;
  const [warm, setWarm] = useState<ReadonlySet<string>>(() => new Set(['index']));
  useEffect(() => {
    const cancels = WARM_ORDER.map((name, i) => whenIdle(`tab:${name}`, () => setWarm((w) => new Set(w).add(name)), 1 + i));
    return () => cancels.forEach((cancel) => cancel());
  }, []);
  // The pages lie side by side in the tabs' order, and the one tapped slides across into view
  // while the one left slides out the other way, on the native driver, with the tab bar's mark.
  // Each page's progress runs from -1 (off to the start side) through 0 (in view) to 1 (off to
  // the end side). Arabic mirrors the tabs, so the pages slide the other way. A page all the way
  // out of view is see-through as well (opacity 0, on the same native driver), so the phone skips
  // drawing it altogether, whatever is on it: only the page in view, and the two on the move during
  // a slide, are ever drawn.
  const slide = useMemo(() => {
    const across = width * (isRTL() ? -1 : 1);
    return ({ current }: { current: { progress: Animated.AnimatedInterpolation<number> } }) => ({
      sceneStyle: {
        opacity: current.progress.interpolate({ inputRange: [-1, -0.999, 0.999, 1], outputRange: [0, 1, 1, 0] }),
        transform: [{ translateX: current.progress.interpolate({ inputRange: [-1, 0, 1], outputRange: [-across, 0, across] }) }],
      },
    });
    // The language's direction comes with `language`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, language]);
  const bar = (section: Section, title: string) => ({ title, headerStyle: { backgroundColor: shellColor(palette, section) } });
  // Made once a language, not on each tap, so the headers below see the same style and stay drawn.
  const headerTitleStyle = useMemo(
    () =>
      language === 'ja'
        ? { fontFamily: JAPANESE_FAMILY, fontWeight: weightOf(DISPLAY_BOLD), fontSize: 20 }
        : { fontFamily: language === 'ar' ? arabicFamily(DISPLAY_BOLD) : DISPLAY_BOLD, fontSize: 20 },
    [language],
  );
  // See-through, over the theme's backdrop that the root stack paints behind the tabs. The
  // language's direction comes with `language`.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const sceneStyle = useMemo(() => ({ backgroundColor: 'transparent', direction: direction() }), [language]);
  const items: Record<string, TabItem> = {
    body: { label: t('Anatomy'), section: 'body', icon: 'body-outline', openIcon: 'body' },
    train: { label: t('Train'), section: 'exercise', icon: 'barbell-outline', openIcon: 'barbell' },
    index: { label: t('Home'), section: 'body', icon: 'book-outline', openIcon: 'book' },
    eat: { label: t('Eat'), section: 'food', icon: 'restaurant-outline', openIcon: 'restaurant' },
    journal: { label: t('Journal'), section: 'anatomy', icon: 'calendar-outline', openIcon: 'calendar' },
  };
  return (
    <KeepTabsDrawn>
    {/* On its own: it follows the route, and here it drew all the tabs and their bars again on each tap. */}
    <BackToHome />
    <Tabs
      backBehavior="initialRoute"
      // Every tab stays on the window once drawn, out of view and see-through (see `slide` and
      // KeepTabsDrawn), so a tap only slides two pages that are already drawn. Taken off the window
      // as it left (the default), a tab was drawn again from nothing each time it came back, its
      // pictures and drawings with it: the moment's freeze before Home or the Journal slid in, on a
      // phone. It once made everything slow down instead, while things kept moving on the tabs out of
      // view (the supporter's seal, the home plates, the panel's handle): now each of those stops
      // out of view.
      detachInactiveScreens={false}
      // Each tab makes room for the keyboard while it is the one in view.
      screenLayout={({ children, navigation }) => <KeyboardRoom navigation={navigation}>{children}</KeyboardRoom>}
      tabBar={(props) => <TabBar {...props} items={items} rail={rail} />}
      screenOptions={({ route }) => ({
        // The rail goes on the start side; in Arabic the layout mirrors and takes it to the right.
        tabBarPosition: rail ? 'left' : 'bottom',
        headerShadowVisible: false,
        headerTintColor: onShell(palette),
        headerTitleStyle,
        header: ({ layout, options, route: shown }) => (
          <TabHeader
            layout={layout}
            title={getHeaderTitle(options, shown.name)}
            headerStyle={options.headerStyle}
            headerTintColor={options.headerTintColor}
            headerTitleStyle={options.headerTitleStyle}
          />
        ),
        // Sliding, unless the phone asks for less motion. A page out of view sits a screen's width
        // away, so the see-through tabs never show through one another.
        // Always, even when the phone asks for reduced motion: Android does whenever its transition
        // animations are off (many tablets in battery saver), and the pages then just jumped.
        transitionSpec: SLIDE,
        sceneStyleInterpolator: slide,
        // Drawn ahead while the app is idle (see WARM_ORDER), so a first tap slides straight away.
        lazy: !warm.has(route.name),
        sceneStyle,
      })}
    >
      {/* The body's bar takes the open layer's colour; see body.tsx. */}
      <Tabs.Screen name="body" options={bar('body', t('Body Anatomy'))} />
      <Tabs.Screen name="train" options={bar('exercise', t('Train'))} />
      <Tabs.Screen name="index" options={{ headerShown: false }} />
      <Tabs.Screen name="eat" options={bar('food', t('Eat'))} />
      <Tabs.Screen name="journal" options={bar('anatomy', t('Journal'))} />
    </Tabs>
    </KeepTabsDrawn>
  );
}

/**
 * A tab's header bar, drawn again only when its title or colours change. The tabs' view makes
 * every tab's header anew on each tap (as the slide starts and again as it ends), which drew all
 * four of them again each time.
 */
const TabHeader = memo(function TabHeader(props: Pick<ComponentProps<typeof Header>, 'layout' | 'title' | 'headerStyle' | 'headerTintColor' | 'headerTitleStyle'>) {
  return <Header {...props} headerShadowVisible={false} />;
});

/** The tabs' own screens, where Android's back button goes to the main menu. */
const TAB_PATHS = new Set(['/body', '/train', '/eat', '/journal']);

/**
 * Android's back button on a tab takes you to the main menu, wherever the tabs' history says; on
 * the main menu it leaves the app as usual, and on a screen opened over the tabs it goes back a
 * screen. A screen's own handler, added later (the 3D body bringing its buttons back), comes first.
 */
function BackToHome() {
  const path = usePathname();
  useEffect(() => {
    if (Platform.OS !== 'android' || !TAB_PATHS.has(path)) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      // A step of the screen's own first, like lowering the body's panel (see backSteps.ts).
      if (takeBackStep()) return true;
      router.navigate('/');
      return true;
    });
    return () => subscription.remove();
  }, [path]);
  return null;
}
