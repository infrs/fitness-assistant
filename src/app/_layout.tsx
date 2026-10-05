import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { usePalette } from '../theme';

export default function RootLayout() {
  const palette = usePalette();
  const base = palette.dark ? DarkTheme : DefaultTheme;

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
          headerTitleStyle: { fontWeight: '700' },
          contentStyle: { backgroundColor: palette.background },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="exercises/index" options={{ title: 'Pick muscles' }} />
        <Stack.Screen name="exercises/list" options={{ title: 'Exercises' }} />
        <Stack.Screen name="exercises/[id]" options={{ title: '' }} />
        <Stack.Screen name="foods/index" options={{ title: 'Pick a body part' }} />
        <Stack.Screen name="foods/nutrients" options={{ title: 'Nutrients' }} />
        <Stack.Screen name="foods/nutrient/[key]" options={{ title: '' }} />
        <Stack.Screen name="foods/item/[id]" options={{ title: '' }} />
        <Stack.Screen name="about" options={{ title: 'About' }} />
      </Stack>
    </ThemeProvider>
  );
}
