import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, LocaleProvider, router, Stack, ThemeProvider, usePathname, type Href } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Platform, View } from 'react-native';
import { iconInUse, iconOf } from '../appIcons';
import { loadCollection, useCollectionLoaded } from '../collection';
import { StartScreen } from '../components/StartScreen';
import { ReducedMotionConfig, ReduceMotion } from 'react-native-reanimated';
import { TourHost } from '../components/tour/TourHost';
import { Celebration } from '../components/ui/Celebration';
import { CreditsWelcome } from '../components/CreditsName';
import { celebrate } from '../support/celebration';

import { BackdropPage } from '../components/ui/Backdrop';
import { KeyboardRoom, type ScreenNavigation } from '../components/ui/KeyboardRoom';
import { arabicFamily, ARABIC_FONT_FILES, DISPLAY_BOLD, FONT_FILES, JAPANESE_FAMILY, weightOf } from '../fonts';
import { direction, directionProps, isRTL, loadLanguage, t, useLanguageLoaded, useLanguageSettings } from '../i18n';
import { usePhoneIcon } from '../phoneIcon';
import { loadPlanner } from '../data/planner';
import { loadJournal } from '../journal';
import { loadMeals } from '../meals';
import { loadCustomFoods } from '../customFoods';
import { useWaterReminders, useWorkoutReminders } from '../reminders';
import { loadWater, useWaterLoaded } from '../water';
import { loadProfile, useProfileLoaded } from '../profile';
import { loadSaved, useSavedLoaded } from '../saved';
import { startPurchases } from '../support/purchases';
import { startRatingCount } from '../support/rating';
import { startUpdateChecks } from '../support/updates';
import { UpdateGate } from '../components/UpdateGate';
import { loadSupport, useSupport, useSupportLoaded } from '../support/store';
import { onShell, shellColor, shellTextIsLight, usePalette, type Section } from '../theme';
import { loadTour, useTourLoaded } from '../tour';
import { whenIdle } from '../idleQueue';
import { ExerciseHeader } from './exercises/[id]';
import { HormoneEnzymeHeader } from './foods/hormone-enzyme/[key]';
import { FoodHeader } from './foods/item/[id]';
import { NutrientHeader } from './foods/nutrient/[key]';

/** A route's parameter as text, for a header that's set up from the route before its page draws. */
function paramOf(route: { params?: object }, name: string): string | undefined {
  const value = (route.params as Record<string, unknown> | undefined)?.[name];
  return typeof value === 'string' ? value : Array.isArray(value) ? String(value[0]) : undefined;
}

// In development, the celebrations can be watched without buying: __celebrate('diamond') in the console.
if (__DEV__) (globalThis as { __celebrate?: typeof celebrate }).__celebrate = celebrate;

// Whatever screen the app opens on, from a link, the tabs are under it to come back to.
export const unstable_settings = { anchor: '(tabs)' };

// The phone's splash screen (the default icon's plate on crimson) stays until the start screen, in
// the icon in use, is drawn over it; that stays until the app has loaded and drawn its first
// screen, rather than leaving an empty screen between them.
void SplashScreen.preventAutoHideAsync();

function backdropLayout({ children, route, navigation }: { children: ReactNode; route: { name: string }; navigation: ScreenNavigation }) {
  // Each page makes room for the keyboard while it is on top; the tabs, each on their own (see (tabs)/_layout.tsx).
  return <BackdropPage>{route.name === '(tabs)' ? children : <KeyboardRoom navigation={navigation}>{children}</KeyboardRoom>}</BackdropPage>;
}

/**
 * Keeps the reminders in step with the plan and the water goal. On its own, so a change to the
 * plan (each answer tapped while tailoring it) doesn't draw the whole app again.
 */
function Reminders() {
  useWorkoutReminders();
  useWaterReminders();
  return null;
}

/**
 * The status bar's icons: over the home screen they match its page, elsewhere the header bar in its
 * section's colour. On its own, so following the route doesn't draw the whole app again on each one.
 */
function AppStatusBar() {
  const palette = usePalette();
  const home = usePathname() === '/';
  return <StatusBar style={(home ? palette.dark : shellTextIsLight(palette)) ? 'light' : 'dark'} />;
}

/** The screens opened from the main menu and its top bar, drawn ahead of time (see ScreensAhead). */
const AHEAD: Href[] = ['/collection', '/saved', '/profile', '/foods/macros', '/journal/chart'];
/** The tabs' own paths: a screen is only drawn ahead while one of them is on top. */
const TABS = new Set(['/', '/body', '/train', '/eat', '/journal']);

/**
 * Draws the screens the main menu opens before they're asked for, out of sight, so each opens
 * the moment it's tapped. One at a time, after the tabs, and only while the app is idle, so it
 * never holds up what's on screen. A screen that was opened and closed is drawn ahead again, as closing it lets it go.
 */
function ScreensAhead() {
  const onTabs = TABS.has(usePathname());
  useEffect(() => {
    if (!onTabs) return;
    // After the tabs, one at a time while the app is idle (see idleQueue.ts).
    const cancels = AHEAD.map((href, i) => whenIdle(`ahead:${String(href)}`, () => router.prefetch(href), 10 + i));
    return () => cancels.forEach((cancel) => cancel());
  }, [onTabs]);
  return null;
}

export default function RootLayout() {
  const palette = usePalette();
  const base = palette.dark ? DarkTheme : DefaultTheme;
  const { language, localNames } = useLanguageSettings();
  const [fontsLoaded, fontError] = useFonts(FONT_FILES);
  // The Arabic fonts load in the background, and are only waited for in Arabic.
  const [arabicFontsLoaded, arabicFontError] = useFonts(ARABIC_FONT_FILES);
  const supportLoaded = useSupportLoaded();
  const support = useSupport();
  const savedLoaded = useSavedLoaded();
  const profileLoaded = useProfileLoaded();
  const collectionLoaded = useCollectionLoaded();
  const languageLoaded = useLanguageLoaded();
  const tourLoaded = useTourLoaded();
  const waterLoaded = useWaterLoaded();
  const loaded =
    supportLoaded &&
    savedLoaded &&
    profileLoaded &&
    collectionLoaded &&
    languageLoaded &&
    tourLoaded &&
    waterLoaded &&
    (fontsLoaded || fontError !== null) &&
    (language !== 'ar' || arabicFontsLoaded || arabicFontError !== null);

  useEffect(() => {
    loadSupport();
    loadSaved();
    loadProfile();
    loadPlanner();
    loadJournal();
    loadMeals();
    loadCustomFoods();
    loadWater();
    loadCollection();
    loadLanguage();
    loadTour();
    // Credits purchases that finished while the app was closed, and restores badges after a reinstall.
    startPurchases();
    // Counts sessions for the one-time rating request (support/rating.ts).
    startRatingCount();
    // Asks Google Play for a newer version, and makes one that has to be had come first (support/updates.ts).
    startUpdateChecks();
  }, []);

  // The icon in use, once the saved choice is known: on the phone's home screen and the start screen.
  const icon = supportLoaded ? iconInUse(support) : null;
  usePhoneIcon(icon?.id ?? null);
  const [starting, setStarting] = useState(true);
  const hideSplash = useCallback(() => SplashScreen.hide(), []);
  const endStart = useCallback(() => setStarting(false), []);

  // Kept the same from render to render, so screens and headers don't all draw again with each one.
  const navigationTheme = useMemo(
    () => ({
      ...base,
      colors: {
        ...base.colors,
        background: palette.background,
        card: palette.background,
        text: palette.text,
        border: palette.border,
        primary: palette.exercise,
      },
    }),
    [base, palette],
  );
  const screenOptions = useMemo(
    () => ({
      headerShadowVisible: false,
      headerTintColor: onShell(palette),
      headerTitleStyle:
        language === 'ja'
          ? { fontFamily: JAPANESE_FAMILY, fontWeight: weightOf(DISPLAY_BOLD), fontSize: 20 }
          : { fontFamily: language === 'ar' ? arabicFamily(DISPLAY_BOLD) : DISPLAY_BOLD, fontSize: 20 },
      contentStyle: { backgroundColor: palette.background, direction: direction() },
      // One clean slide in from the side, over 200 ms. Android 13's own transition (the default)
      // fades the new page in a tenth of the way across, over the old one, then slides both for
      // 450 ms: for a moment both pages show at once, which looked like the page opening twice.
      // In Arabic the pages turn the other way, so they come in from the left.
      animation: isRTL() ? ('ios_from_left' as const) : ('ios_from_right' as const),
      // A screen under the one on top doesn't draw again until it's back on top, so logging a set on a
      // day's page doesn't redraw the tabs under it each time.
      freezeOnBlur: Platform.OS !== 'web',
    }),
    [palette, language],
  );

  // Should the start screen's plate never draw, the splash screen goes once the app is ready.
  useEffect(() => {
    if (loaded) SplashScreen.hide();
  }, [loaded]);

  // The reminders come first in each of the returns below, so they stay put as the app loads.
  if (!icon) {
    return (
      <>
        <Reminders />
      </>
    );
  }
  // Over the app, in the same place whether the app is drawn yet or not, so it isn't drawn anew.
  const start = starting ? <StartScreen icon={iconOf(icon)} ready={loaded} onShown={hideSplash} onDone={endStart} /> : null;
  // Wait for the saved theme, language and fonts, so the app doesn't flash in another look.
  if (!loaded) {
    return (
      <>
        <Reminders />
        {null}
        {start}
      </>
    );
  }

  // Arabic mirrors the layout. It's set on the views rather than with I18nManager, which needs a
  // restart (and doesn't work in Expo Go), so a new language shows straight away.
  const dir = direction();
  /** A screen's header bar, in its section's colour like the tabs on an atlas's page edges. */
  const bar = (section: Section, title: string) => ({ title, headerStyle: { backgroundColor: shellColor(palette, section) } });

  const app = (
    // A new language, or names switched to it or back, draws the app again from the home
    // screen, in the new words and direction.
    <View key={`${language}-${localNames}`} {...directionProps()} style={{ flex: 1, direction: dir }}>
      <LocaleProvider direction={dir}>
        <ThemeProvider value={navigationTheme}>
          <AppStatusBar />
          {!starting && <ScreensAhead />}
          {/* Every screen on the theme's backdrop, the tabs too (their scenes are see-through). */}
          <Stack screenLayout={backdropLayout} screenOptions={screenOptions}>
            {/* The main menu and the four parts of the app, as tabs; their bars are set in (tabs)/_layout.tsx. */}
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            {/* What the tabs open, over them. */}
            <Stack.Screen name="exercises/area/[area]" options={bar('exercise', '')} />
            <Stack.Screen name="exercises/list" options={bar('exercise', t('Exercises'))} />
            {/* The detail pages' header buttons are set here, not by the pages as they draw, so the
                header is whole before the page slides in rather than changing as it slides. */}
            <Stack.Screen
              name="exercises/[id]"
              options={({ route }) => ({ ...bar('exercise', ''), headerRight: () => <ExerciseHeader id={paramOf(route, 'id')} /> })}
            />
            <Stack.Screen name="foods/macros" options={bar('food', t('Daily needs calculator'))} />
            <Stack.Screen
              name="foods/nutrient/[key]"
              options={({ route }) => ({ ...bar('food', ''), headerRight: () => <NutrientHeader nutrientKey={paramOf(route, 'key')} /> })}
            />
            <Stack.Screen
              name="foods/item/[id]"
              options={({ route }) => ({ ...bar('food', ''), headerRight: () => <FoodHeader id={paramOf(route, 'id')} /> })}
            />
            <Stack.Screen
              name="foods/hormone-enzyme/[key]"
              options={({ route }) => ({ ...bar('food', ''), headerRight: () => <HormoneEnzymeHeader itemKey={paramOf(route, 'key')} /> })}
            />
            <Stack.Screen name="collection" options={bar('anatomy', t('Collection'))} />
            <Stack.Screen name="saved" options={bar('body', t('Saved'))} />
            {/* Fades in, quicker than the other screens' slide (150 ms against 450 on Android): it's drawn ahead (see ScreensAhead), so there's nothing to wait for. */}
            <Stack.Screen name="themes" options={{ ...bar('body', t('Themes & badges')), animation: 'fade' }} />
            <Stack.Screen name="train/setup" options={bar('exercise', t('Tailor your plan'))} />
            <Stack.Screen name="journal/[date]" options={bar('anatomy', '')} />
            <Stack.Screen name="journal/chart" options={bar('anatomy', t('Charts'))} />
            <Stack.Screen name="profile" options={bar('body', t('Your profile'))} />
            <Stack.Screen name="eat/add" options={bar('food', t('Add food'))} />
            <Stack.Screen name="eat/custom" options={bar('food', t('Your own food'))} />
            <Stack.Screen name="eat/calories" options={bar('food', t('Calories'))} />
            <Stack.Screen name="eat/macro/[key]" options={bar('food', '')} />
            <Stack.Screen name="train/session/[id]" options={bar('exercise', t('Edit session'))} />
            <Stack.Screen name="train/pick" options={bar('exercise', t('Add an exercise'))} />
          </Stack>
        </ThemeProvider>
      </LocaleProvider>
      {/* The tutorial, over every screen and its header bar. */}
      <TourHost />
      {/* Panels, pages and switches slide even when the phone asks for reduced motion: Android does
          whenever its transition animations are off (many tablets in battery saver), and they then
          jumped. What moves just for show (the floating drawings, confetti) still checks for itself. */}
      <ReducedMotionConfig mode={ReduceMotion.Never} />
      {/* A badge just bought, celebrated over everything. */}
      <Celebration />
      {/* A Diamond supporter's name for the credits, asked once the celebration is over. */}
      <CreditsWelcome />
      {/* An update that has to be had, over everything until it's installed. */}
      <UpdateGate />
    </View>
  );

  return (
    <>
      <Reminders />
      {app}
      {start}
    </>
  );
}
