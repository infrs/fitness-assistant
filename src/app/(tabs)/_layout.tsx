import { Tabs } from 'expo-router/js-tabs';
import { router, usePathname } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { Animated, BackHandler, Easing, Platform, useWindowDimensions } from 'react-native';
import { takeBackStep } from '../../backSteps';
import { RAIL_FROM, TabBar, type TabItem } from '../../components/ui/TabBar';
import { arabicFamily, DISPLAY_BOLD, JAPANESE_FAMILY, weightOf } from '../../fonts';
import { direction, isRTL, t, useLanguageSettings } from '../../i18n';
import { onShell, shellColor, usePalette, type Section } from '../../theme';

// Back from any tab comes to the main menu first, as it's the one the app opens on.
export const unstable_settings = { anchor: 'index' };

/**
 * How a tab slides in: as long as the tab bar's mark takes to reach the tab tapped, and eased
 * the same way, so the page and the mark arrive together. It starts fast, so it answers the tap.
 */
const SLIDE = { animation: 'timing', config: { duration: 360, easing: Easing.out(Easing.cubic) } } as const;

/** A moment after the app opens, the tabs not yet opened are drawn out of sight, so none waits on its first tap. */
const WARM_AFTER_MS = 1500;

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
  useBackToHome();
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setWarm(true), WARM_AFTER_MS);
    return () => clearTimeout(timer);
  }, []);
  // The pages lie side by side in the tabs' order, and the one tapped slides across into view
  // while the one left slides out the other way, on the native driver, with the tab bar's mark.
  // Each page's progress runs from -1 (off to the start side) through 0 (in view) to 1 (off to
  // the end side). Arabic mirrors the tabs, so the pages slide the other way.
  const slide = useMemo(() => {
    const across = width * (isRTL() ? -1 : 1);
    return ({ current }: { current: { progress: Animated.AnimatedInterpolation<number> } }) => ({
      sceneStyle: { transform: [{ translateX: current.progress.interpolate({ inputRange: [-1, 0, 1], outputRange: [-across, 0, across] }) }] },
    });
    // The language's direction comes with `language`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [width, language]);
  const bar = (section: Section, title: string) => ({ title, headerStyle: { backgroundColor: shellColor(palette, section) } });
  const items: Record<string, TabItem> = {
    body: { label: t('Anatomy'), section: 'body', icon: 'body-outline', openIcon: 'body' },
    train: { label: t('Train'), section: 'exercise', icon: 'barbell-outline', openIcon: 'barbell' },
    index: { label: t('Home'), section: 'body', icon: 'book-outline', openIcon: 'book' },
    eat: { label: t('Eat'), section: 'food', icon: 'restaurant-outline', openIcon: 'restaurant' },
    journal: { label: t('Journal'), section: 'anatomy', icon: 'calendar-outline', openIcon: 'calendar' },
  };
  return (
    <Tabs
      backBehavior="initialRoute"
      tabBar={(props) => <TabBar {...props} items={items} rail={rail} />}
      screenOptions={() => ({
        // The rail goes on the start side; in Arabic the layout mirrors and takes it to the right.
        tabBarPosition: rail ? 'left' : 'bottom',
        headerShadowVisible: false,
        headerTintColor: onShell(palette),
        headerTitleStyle:
          language === 'ja'
            ? { fontFamily: JAPANESE_FAMILY, fontWeight: weightOf(DISPLAY_BOLD), fontSize: 20 }
            : { fontFamily: language === 'ar' ? arabicFamily(DISPLAY_BOLD) : DISPLAY_BOLD, fontSize: 20 },
        // Sliding, unless the phone asks for less motion. A page out of view sits a screen's width
        // away, so the see-through tabs never show through one another.
        // Always, even when the phone asks for reduced motion: Android does whenever its transition
        // animations are off (many tablets in battery saver), and the pages then just jumped.
        transitionSpec: SLIDE,
        sceneStyleInterpolator: slide,
        // Drawn ahead once the app has settled (see WARM_AFTER_MS), so a first tap slides straight away.
        lazy: !warm,
        // See-through, over the theme's backdrop that the root stack paints behind the tabs.
        sceneStyle: {
          backgroundColor: 'transparent',
          direction: direction(),
        },
        // A tab out of view doesn't draw again until it's back, so a change of theme, say, only
        // draws the one in view straight away.
        freezeOnBlur: Platform.OS !== 'web',
      })}
    >
      {/* The body's bar takes the open layer's colour; see body.tsx. */}
      <Tabs.Screen name="body" options={bar('body', t('Body Anatomy'))} />
      <Tabs.Screen name="train" options={bar('exercise', t('Train'))} />
      <Tabs.Screen name="index" options={{ headerShown: false }} />
      <Tabs.Screen name="eat" options={bar('food', t('Eat'))} />
      <Tabs.Screen name="journal" options={bar('anatomy', t('Journal'))} />
    </Tabs>
  );
}

/** The tabs' own screens, where Android's back button goes to the main menu. */
const TAB_PATHS = new Set(['/body', '/train', '/eat', '/journal']);

/**
 * Android's back button on a tab takes you to the main menu, wherever the tabs' history says; on
 * the main menu it leaves the app as usual, and on a screen opened over the tabs it goes back a
 * screen. A screen's own handler, added later (the 3D body bringing its buttons back), comes first.
 */
function useBackToHome() {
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
}
