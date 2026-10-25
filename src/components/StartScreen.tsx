import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { Image, StyleSheet } from 'react-native';
import Animated, { FadeOut } from 'react-native-reanimated';
import type { AppIcon } from '../appIcons';
import { readableOnWhite } from '../theme';

/** The least time the start screen stays, so it reads as a screen and not a flicker. */
const SHOWN_MS = 700;

/**
 * The start screen: the app icon's plate on its ink, where and how big the phone's splash screen
 * shows it. The splash screen is built into the app with the default icon, so this takes over from
 * it on every phone, in the icon in use, once its plate is drawn (`onShown`). When the app is
 * `ready` and the screen has been up long enough it calls `onDone`, and fades out as it goes.
 */
export function StartScreen({
  icon,
  ready,
  onShown,
  onDone,
}: {
  icon: AppIcon;
  ready: boolean;
  onShown: () => void;
  onDone: () => void;
}) {
  const [longEnough, setLongEnough] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setLongEnough(true), SHOWN_MS);
    return () => clearTimeout(timer);
  }, []);
  useEffect(() => {
    if (ready && longEnough) onDone();
  }, [ready, longEnough, onDone]);

  return (
    <Animated.View
      exiting={FadeOut.duration(250)}
      importantForAccessibility="no-hide-descendants"
      style={[StyleSheet.absoluteFill, styles.screen, { backgroundColor: icon.ink }]}
    >
      <StatusBar style={readableOnWhite(icon.ink) === icon.ink ? 'light' : 'dark'} />
      <Image source={icon.start} onLoadEnd={onShown} style={styles.plate} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  screen: { alignItems: 'center', justifyContent: 'center' },
  // The splash screen's imageWidth in app.json.
  plate: { width: 200, height: 200 },
});
