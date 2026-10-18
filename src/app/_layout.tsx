import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, LocaleProvider, Stack, ThemeProvider, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { loadCollection, useCollectionLoaded } from '../collection';
import { TourHost } from '../components/tour/TourHost';
import { arabicFamily, ARABIC_FONT_FILES, DISPLAY_BOLD, FONT_FILES, JAPANESE_FAMILY, weightOf } from '../fonts';
import { direction, directionProps, loadLanguage, t, useLanguageLoaded, useLanguageSettings } from '../i18n';
import { loadProfile, useProfileLoaded } from '../profile';
import { loadSaved, useSavedLoaded } from '../saved';
import { startPurchases } from '../support/purchases';
import { loadSupport, useSupportLoaded } from '../support/store';
import { onShell, shellColor, shellTextIsLight, usePalette, type Section } from '../theme';
import { loadTour, useTourLoaded } from '../tour';

export default function RootLayout() {
  const palette = usePalette();
  const base = palette.dark ? DarkTheme : DefaultTheme;
  const { language, localNames } = useLanguageSettings();
  // Every screen but home has a header bar in its section's colour, with icons above it to match its text.
  const home = usePathname() === '/';
  const [fontsLoaded, fontError] = useFonts(FONT_FILES);
  // The Arabic fonts load in the background, and are only waited for in Arabic.
  const [arabicFontsLoaded, arabicFontError] = useFonts(ARABIC_FONT_FILES);
  const supportLoaded = useSupportLoaded();
  const savedLoaded = useSavedLoaded();
  const profileLoaded = useProfileLoaded();
  const collectionLoaded = useCollectionLoaded();
  const languageLoaded = useLanguageLoaded();
  const tourLoaded = useTourLoaded();
  const loaded =
    supportLoaded &&
    savedLoaded &&
    profileLoaded &&
    collectionLoaded &&
    languageLoaded &&
    tourLoaded &&
    (fontsLoaded || fontError !== null) &&
    (language !== 'ar' || arabicFontsLoaded || arabicFontError !== null);

  useEffect(() => {
    loadSupport();
    loadSaved();
    loadProfile();
    loadCollection();
    loadLanguage();
    loadTour();
    // Credits purchases that finished while the app was closed, and restores badges after a reinstall.
    startPurchases();
  }, []);

  // Wait for the saved theme, language and fonts, so the app doesn't flash in another look.
  if (!loaded) return null;

  // Arabic mirrors the layout. It's set on the views rather than with I18nManager, which needs a
  // restart (and doesn't work in Expo Go), so a new language shows straight away.
  const dir = direction();
  /** A screen's header bar, in its section's colour like the tabs on an atlas's page edges. */
  const bar = (section: Section, title: string) => ({ title, headerStyle: { backgroundColor: shellColor(palette, section) } });

  return (
    // A new language, or names switched to it or back, draws the app again from the home
    // screen, in the new words and direction.
    <View key={`${language}-${localNames}`} {...directionProps()} style={{ flex: 1, direction: dir }}>
      <LocaleProvider direction={dir}>
        <ThemeProvider
          value={{
            ...base,
            colors: {
              ...base.colors,
              background: palette.background,
              card: palette.background,
              text: palette.text,
              border: palette.border,
              primary: palette.exercise,
            },
          }}
        >
          <StatusBar style={(home ? palette.dark : shellTextIsLight(palette)) ? 'light' : 'dark'} />
          <Stack
            screenOptions={{
              headerShadowVisible: false,
              headerTintColor: onShell(palette),
              headerTitleStyle:
                language === 'ja'
                  ? { fontFamily: JAPANESE_FAMILY, fontWeight: weightOf(DISPLAY_BOLD), fontSize: 20 }
                  : { fontFamily: language === 'ar' ? arabicFamily(DISPLAY_BOLD) : DISPLAY_BOLD, fontSize: 20 },
              contentStyle: { backgroundColor: palette.background, direction: dir },
            }}
          >
            <Stack.Screen name="index" options={{ headerShown: false }} />
            {/* The body's bar takes the open layer's colour; see body.tsx. */}
            <Stack.Screen name="body" options={bar('body', t('Body Anatomy'))} />
            <Stack.Screen name="exercises/index" options={bar('exercise', t('Exercises'))} />
            <Stack.Screen name="exercises/area/[area]" options={bar('exercise', '')} />
            <Stack.Screen name="exercises/list" options={bar('exercise', t('Exercises'))} />
            <Stack.Screen name="exercises/[id]" options={bar('exercise', '')} />
            <Stack.Screen name="foods/nutrients" options={bar('food', t('Nutrients & Foods'))} />
            <Stack.Screen name="foods/macros" options={bar('food', t('Macro calculator'))} />
            <Stack.Screen name="foods/nutrient/[key]" options={bar('food', '')} />
            <Stack.Screen name="foods/item/[id]" options={bar('food', '')} />
            <Stack.Screen name="themes" options={bar('anatomy', t('Themes & badges'))} />
            <Stack.Screen name="collection" options={bar('anatomy', t('Collection'))} />
            <Stack.Screen name="saved" options={bar('body', t('Saved'))} />
          </Stack>
        </ThemeProvider>
      </LocaleProvider>
      {/* The tutorial, over every screen and its header bar. */}
      <TourHost />
    </View>
  );
}
