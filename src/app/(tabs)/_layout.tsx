import { Tabs, type BottomTabHeaderProps } from 'expo-router/js-tabs';
import { getHeaderTitle, Header } from 'expo-router/react-navigation';
import { router, useIsFocused, usePathname } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { BackHandler, Platform, useWindowDimensions, View } from 'react-native';
import { RAIL_FROM, TabBar, type TabItem } from '../../components/ui/TabBar';
import { arabicFamily, DISPLAY_BOLD, JAPANESE_FAMILY, weightOf } from '../../fonts';
import { direction, t, useLanguageSettings } from '../../i18n';
import { onShell, shellColor, usePalette, type Section } from '../../theme';

// Back from any tab comes to the main menu first, as it's the one the app opens on.
export const unstable_settings = { anchor: 'index' };

/**
 * The app's tabs, along the bottom (down the side on a tablet): the 3D body first, then training,
 * the main menu in the middle, food, and the journal of both. Each tab but the main menu has its
 * section's header bar, as do the screens it opens.
 */
export default function TabsLayout() {
  const palette = usePalette();
  const { language } = useLanguageSettings();
  const rail = useWindowDimensions().width >= RAIL_FROM;
  useBackToHome();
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
      screenLayout={Platform.OS === 'web' ? ({ children }) => <WebScene>{children}</WebScene> : undefined}
      screenOptions={() => ({
        // The rail goes on the start side; in Arabic the layout mirrors and takes it to the right.
        tabBarPosition: rail ? 'left' : 'bottom',
        headerShadowVisible: false,
        headerTintColor: onShell(palette),
        headerTitleStyle:
          language === 'ja'
            ? { fontFamily: JAPANESE_FAMILY, fontWeight: weightOf(DISPLAY_BOLD), fontSize: 20 }
            : { fontFamily: language === 'ar' ? arabicFamily(DISPLAY_BOLD) : DISPLAY_BOLD, fontSize: 20 },
        // See-through, over the theme's backdrop that the root stack paints behind the tabs. The
        // tabs left open stay mounted just behind the one shown; on the web WebScene and
        // webHeader hide them and their header bars.
        ...(Platform.OS === 'web' && { header: webHeader }),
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
      router.navigate('/');
      return true;
    });
    return () => subscription.remove();
  }, [path]);
}

/**
 * On a phone react-native-screens takes the tabs out of view off screen; on the web nothing does,
 * so the see-through tabs behind would show through the one open. This hides them, reading focus
 * with the hook, which is up to date (asking the navigation while drawing lags a tab behind).
 * (Hiding them on a phone too made it lay a whole tab out again each time.)
 */
function WebScene({ children }: { children: ReactNode }) {
  const focused = useIsFocused();
  return <View style={{ flex: 1, display: focused ? 'flex' : 'none' }}>{children}</View>;
}

/** The usual header bar, shown only while its tab is open (the header sits outside the scene). */
function webHeader({ navigation, options, route, layout }: BottomTabHeaderProps) {
  return (
    <FocusedOnly navigation={navigation}>
      <Header {...options} layout={layout} title={getHeaderTitle(options, route.name)} />
    </FocusedOnly>
  );
}

function FocusedOnly({ navigation, children }: { navigation: BottomTabHeaderProps['navigation']; children: ReactNode }) {
  const [focused, setFocused] = useState(() => navigation.isFocused());
  useEffect(() => {
    const offFocus = navigation.addListener('focus', () => setFocused(true));
    const offBlur = navigation.addListener('blur', () => setFocused(false));
    return () => {
      offFocus();
      offBlur();
    };
  }, [navigation]);
  return focused ? children : null;
}
