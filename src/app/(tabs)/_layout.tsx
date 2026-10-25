import { Tabs } from 'expo-router/js-tabs';
import { Platform, useWindowDimensions } from 'react-native';
import { RAIL_FROM, TabBar, type TabItem } from '../../components/ui/TabBar';
import { arabicFamily, DISPLAY_BOLD, JAPANESE_FAMILY, weightOf } from '../../fonts';
import { direction, t, useLanguageSettings } from '../../i18n';
import { onShell, shellColor, usePalette, type Section } from '../../theme';

// Back from any tab comes to the main menu first, as it's the one the app opens on.
export const unstable_settings = { initialRouteName: 'index' };

/**
 * The app's tabs, along the bottom (down the side on a tablet): the 3D body first, then
 * exercises, the main menu in the middle, nutrients and foods, and themes. Each tab but the main
 * menu has its section's header bar, as do the screens it opens.
 */
export default function TabsLayout() {
  const palette = usePalette();
  const { language } = useLanguageSettings();
  const rail = useWindowDimensions().width >= RAIL_FROM;
  const bar = (section: Section, title: string) => ({ title, headerStyle: { backgroundColor: shellColor(palette, section) } });
  const items: Record<string, TabItem> = {
    body: { label: t('Anatomy'), section: 'body', icon: 'body-outline', openIcon: 'body' },
    exercises: { label: t('Exercises'), section: 'exercise', icon: 'barbell-outline', openIcon: 'barbell' },
    index: { label: t('Home'), section: 'body', icon: 'book-outline', openIcon: 'book' },
    foods: { label: t('Foods'), section: 'food', icon: 'nutrition-outline', openIcon: 'nutrition' },
    themes: { label: t('Themes'), section: 'anatomy', icon: 'color-palette-outline', openIcon: 'color-palette' },
  };
  return (
    <Tabs
      backBehavior="initialRoute"
      tabBar={(props) => <TabBar {...props} items={items} rail={rail} />}
      screenOptions={({ navigation }) => ({
        // The rail goes on the start side; in Arabic the layout mirrors and takes it to the right.
        tabBarPosition: rail ? 'left' : 'bottom',
        headerShadowVisible: false,
        headerTintColor: onShell(palette),
        headerTitleStyle:
          language === 'ja'
            ? { fontFamily: JAPANESE_FAMILY, fontWeight: weightOf(DISPLAY_BOLD), fontSize: 20 }
            : { fontFamily: language === 'ar' ? arabicFamily(DISPLAY_BOLD) : DISPLAY_BOLD, fontSize: 20 },
        // See-through, over the theme's backdrop that the root stack paints behind the tabs. The
        // tabs left open stay mounted just behind the one shown. On a phone react-native-screens
        // takes them off screen; on the web nothing does, so they're hidden here, or they'd show
        // through it. (Hiding them on a phone too made it lay a whole tab out again each time.)
        sceneStyle: {
          backgroundColor: 'transparent',
          direction: direction(),
          ...(Platform.OS === 'web' && { display: navigation.isFocused() ? 'flex' : 'none' }),
        },
        // A tab out of view doesn't draw again until it's back, so a change of theme, say, only
        // draws the one in view straight away.
        freezeOnBlur: Platform.OS !== 'web',
      })}
    >
      {/* The body's bar takes the open layer's colour; see body.tsx. */}
      <Tabs.Screen name="body" options={bar('body', t('Body Anatomy'))} />
      <Tabs.Screen name="exercises" options={bar('exercise', t('Exercises'))} />
      <Tabs.Screen name="index" options={{ headerShown: false }} />
      <Tabs.Screen name="foods" options={bar('food', t('Nutrients & Foods'))} />
      <Tabs.Screen name="themes" options={bar('anatomy', t('Themes & badges'))} />
    </Tabs>
  );
}
