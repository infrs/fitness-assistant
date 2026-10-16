import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, LocaleProvider, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { View } from 'react-native';
import { arabicFamily, ARABIC_FONT_FILES, DISPLAY, FONT_FILES, JAPANESE_FAMILY, weightOf } from '../fonts';
import { direction, directionProps, loadLanguage, t, useLanguageLoaded, useLanguageSettings } from '../i18n';
import { loadProfile, useProfileLoaded } from '../profile';
import { loadSaved, useSavedLoaded } from '../saved';
import { startPurchases } from '../support/purchases';
import { loadSupport, useSupportLoaded } from '../support/store';
import { usePalette } from '../theme';

export default function RootLayout() {
  const palette = usePalette();
  const base = palette.dark ? DarkTheme : DefaultTheme;
  const { language, localNames } = useLanguageSettings();
  const [fontsLoaded, fontError] = useFonts(FONT_FILES);
  // The Arabic fonts load in the background, and are only waited for in Arabic.
  const [arabicFontsLoaded, arabicFontError] = useFonts(ARABIC_FONT_FILES);
  const supportLoaded = useSupportLoaded();
  const savedLoaded = useSavedLoaded();
  const profileLoaded = useProfileLoaded();
  const languageLoaded = useLanguageLoaded();
  const loaded =
    supportLoaded &&
    savedLoaded &&
    profileLoaded &&
    languageLoaded &&
    (fontsLoaded || fontError !== null) &&
    (language !== 'ar' || arabicFontsLoaded || arabicFontError !== null);

  useEffect(() => {
    loadSupport();
    loadSaved();
    loadProfile();
    loadLanguage();
    // Credits purchases that finished while the app was closed, and restores badges after a reinstall.
    startPurchases();
  }, []);

  // Wait for the saved theme, language and fonts, so the app doesn't flash in another look.
  if (!loaded) return null;

  // Arabic mirrors the layout. It's set on the views rather than with I18nManager, which needs a
  // restart (and doesn't work in Expo Go), so a new language shows straight away.
  const dir = direction();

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
          <StatusBar style={palette.dark ? 'light' : 'dark'} />
          <Stack
            screenOptions={{
              headerShadowVisible: false,
              headerStyle: { backgroundColor: palette.background },
              headerTintColor: palette.text,
              headerTitleStyle:
                language === 'ja'
                  ? { fontFamily: JAPANESE_FAMILY, fontWeight: weightOf(DISPLAY), fontSize: 20 }
                  : { fontFamily: language === 'ar' ? arabicFamily(DISPLAY) : DISPLAY, fontSize: 20 },
              contentStyle: { backgroundColor: palette.background, direction: dir },
            }}
          >
            <Stack.Screen name="index" options={{ headerShown: false }} />
            <Stack.Screen name="body" options={{ title: t('Body Anatomy') }} />
            <Stack.Screen name="exercises/index" options={{ title: t('Exercises') }} />
            <Stack.Screen name="exercises/area/[area]" options={{ title: '' }} />
            <Stack.Screen name="exercises/list" options={{ title: t('Exercises') }} />
            <Stack.Screen name="exercises/[id]" options={{ title: '' }} />
            <Stack.Screen name="foods/nutrients" options={{ title: t('Nutrients & Foods') }} />
            <Stack.Screen name="foods/macros" options={{ title: t('Macro calculator') }} />
            <Stack.Screen name="foods/nutrient/[key]" options={{ title: '' }} />
            <Stack.Screen name="foods/item/[id]" options={{ title: '' }} />
            <Stack.Screen name="themes" options={{ title: t('Themes & badges') }} />
            <Stack.Screen name="saved" options={{ title: t('Saved') }} />
          </Stack>
        </ThemeProvider>
      </LocaleProvider>
    </View>
  );
}
