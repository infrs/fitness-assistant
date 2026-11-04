// Puts the app icon in use (see appIcons.ts) on the phone's home screen, with the
// expo-alternate-app-icons native module. Every icon but Light's is an alternate one, built into
// the app by its config plugin in app.json under the theme's name in PascalCase ("Blue").

import { requireOptionalNativeModule } from 'expo';
import { useEffect } from 'react';
import { AppState, Platform } from 'react-native';
import { setSplashTheme } from '../modules/splash-theme';
import type { ThemeId } from './theme';

interface AlternateAppIcons {
  getAppIconName(): string | null;
  setAlternateAppIcon(name: string | null): Promise<string | null>;
}

// Not in Expo Go or on the web, where the phone's icon can't change.
const native = requireOptionalNativeModule<AlternateAppIcons>('ExpoAlternateAppIcons');

/** The native module's name for a theme's icon; null for Light's, the app's own. */
function iconName(id: ThemeId): string | null {
  return id === 'light' || id === 'auto' ? null : id[0].toUpperCase() + id.slice(1);
}

function apply(name: string | null) {
  try {
    if (native && native.getAppIconName() !== name) native.setAlternateAppIcon(name).catch(() => {});
  } catch {
    // An icon that can't be changed now is changed the next time; the app goes on either way.
  }
}

/**
 * Keeps the phone's icon the one in use, given by its theme's id, or leaves it alone while that's
 * not known yet (null). Android swaps the launcher entry when the app goes to the background, since
 * swapping the one the app is running from can close it; iOS needs the app in front, and tells the
 * user itself.
 */
export function usePhoneIcon(id: ThemeId | null) {
  useEffect(() => {
    // The phone's own splash screen, the next time the app opens, in the same icon (Android 13+).
    if (id !== null) setSplashTheme(id === 'auto' ? 'light' : id);
    if (!native || id === null) return;
    const name = iconName(id);
    if (Platform.OS === 'ios') {
      apply(name);
      return;
    }
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') apply(name);
    });
    return () => subscription.remove();
  }, [id]);
}
