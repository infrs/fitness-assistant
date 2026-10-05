import { useFonts } from 'expo-font';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { DISPLAY, FONT_FILES } from '../fonts';
import { loadSaved, useSavedLoaded } from '../saved';
import { startPurchases } from '../support/purchases';
import { loadSupport, useSupportLoaded } from '../support/store';
import { usePalette } from '../theme';

export default function RootLayout() {
  const palette = usePalette();
  const base = palette.dark ? DarkTheme : DefaultTheme;
  const [fontsLoaded, fontError] = useFonts(FONT_FILES);
  const supportLoaded = useSupportLoaded();
  const savedLoaded = useSavedLoaded();
  const loaded = supportLoaded && savedLoaded && (fontsLoaded || fontError !== null);

  useEffect(() => {
    loadSupport();
    loadSaved();
    // Credits purchases that finished while the app was closed, and restores badges after a reinstall.
    startPurchases();
  }, []);

  // Wait for the saved theme and the fonts, so the app doesn't flash in another look.
  if (!loaded) return null;

  return (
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
          headerTitleStyle: { fontFamily: DISPLAY, fontSize: 20 },
          contentStyle: { backgroundColor: palette.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="body" options={{ title: 'Body Anatomy' }} />
        <Stack.Screen name="exercises/index" options={{ title: 'Exercises' }} />
        <Stack.Screen name="exercises/group/[group]" options={{ title: '' }} />
        <Stack.Screen name="exercises/list" options={{ title: 'Exercises' }} />
        <Stack.Screen name="exercises/[id]" options={{ title: '' }} />
        <Stack.Screen name="foods/nutrients" options={{ title: 'Nutrients & Foods' }} />
        <Stack.Screen name="foods/nutrient/[key]" options={{ title: '' }} />
        <Stack.Screen name="foods/item/[id]" options={{ title: '' }} />
        <Stack.Screen name="themes" options={{ title: 'Themes & badges' }} />
        <Stack.Screen name="saved" options={{ title: 'Saved' }} />
      </Stack>
    </ThemeProvider>
  );
}
