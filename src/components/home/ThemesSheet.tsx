import Ionicons from '@expo/vector-icons/Ionicons';
import { useIsFocused } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { BackHandler, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { Easing, FadeIn, useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ThemesBody } from '../../app/themes';
import { DISPLAY_BOLD } from '../../fonts';
import { t } from '../../i18n';
import { usePalette } from '../../theme';
import { useTourScroll } from '../../tour';
import { ScreenBackdrop } from '../ui/Backdrop';
import { Text } from '../ui/Text';

/** How long it takes to come up, and to go back down: quick, eased out so it answers at once. */
const UP_MS = 220;
const DOWN_MS = 180;

/**
 * Themes & badges on the home screen: a page that slides up over the plates from their themes
 * button or plate, and back down from its own button (or Android's back). It isn't scrolled to:
 * Home scrolls on its own as before.
 *
 * What it holds is drawn only once it's up, and let go once it's back down. Drawn ahead and
 * kept, hidden, on the home screen, as it was for a while, it went on working out of sight (the
 * supporter's seal sparkling, the free card's countdown ticking every second, a video ad loading)
 * and slowed everything on every tab. It slides up with its title alone, so nothing is drawn while
 * it moves. It's active while it's up and Home is the tab in view: its tutorial waits for that,
 * and a theme being tried goes back to the chosen one when it's put away. It follows Home coming
 * and going itself, so Home (all its plates) isn't drawn again each time a tab is changed.
 */
export function ThemesSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const palette = usePalette();
  const focused = useIsFocused();
  const active = open && focused;
  const { height } = useWindowDimensions();
  const shown = useSharedValue(0);
  const { frame, view, scroll } = useTourScroll('themes');

  // While it's up, Android's back button puts it away first.
  useEffect(() => {
    if (Platform.OS !== 'android' || !active) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      onClose();
      return true;
    });
    return () => subscription.remove();
  }, [active, onClose]);

  // What it holds: drawn once it has come up, let go once it has gone down.
  const [drawn, setDrawn] = useState(false);
  useEffect(() => {
    shown.set(withTiming(open ? 1 : 0, { duration: open ? UP_MS : DOWN_MS, easing: Easing.out(Easing.cubic) }));
    const timer = setTimeout(() => setDrawn(open), open ? UP_MS : DOWN_MS);
    return () => clearTimeout(timer);
  }, [open, shown]);

  // Drawn again only when it changes, not each time Home comes and goes.
  const body = useMemo(
    () =>
      drawn && (
        <Animated.View entering={FadeIn.duration(140)} style={styles.body}>
          <ThemesBody active={active} />
        </Animated.View>
      ),
    [drawn, active],
  );

  const slide = useAnimatedStyle(() => {
    const at = shown.get();
    // All the way down it's not painted at all.
    return { opacity: at === 0 ? 0 : 1, transform: [{ translateY: (1 - at) * height }] };
  });

  return (
    <Animated.View pointerEvents={open ? 'auto' : 'none'} accessibilityElementsHidden={!open} importantForAccessibility={open ? 'auto' : 'no-hide-descendants'} style={[styles.sheet, slide]}>
      <ScreenBackdrop backdrop={palette.backdrop} />
      <SafeAreaView edges={['top']} style={styles.fill}>
        <View ref={frame} collapsable={false} style={styles.fill}>
          <ScrollView ref={view} {...scroll} contentContainerStyle={styles.content}>
            <View style={[styles.head, { borderColor: palette.text }]}>
              <Text style={[styles.title, { color: palette.text }]} numberOfLines={1}>
                {t('Themes & badges')}
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel={t('Home')}
                onPress={onClose}
                hitSlop={6}
                style={({ pressed }) => [styles.close, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
              >
                <Ionicons name="chevron-down" size={20} color={palette.text} />
              </Pressable>
            </View>
            {body}
          </ScrollView>
        </View>
      </SafeAreaView>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sheet: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
  fill: { flex: 1 },
  // Spaced like the page it sits in.
  body: { gap: 24 },
  content: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 48, gap: 24, width: '100%', maxWidth: 680, alignSelf: 'center' },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingBottom: 10, borderBottomWidth: 2 },
  title: { flex: 1, fontFamily: DISPLAY_BOLD, fontSize: 30, lineHeight: 38 },
  close: { width: 44, height: 44, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
