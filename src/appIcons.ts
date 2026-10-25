// Each theme's app icon, which the player can pick on its own, whatever theme they use. The icon
// stays the default, Light's, until one is picked: a new theme brings its colours and background,
// never its icon. The one in use goes on the phone's home screen (see phoneIcon.ts) and on the
// start screen.

import type { ImageSourcePropType } from 'react-native';
import type { SupportState } from './support/store';
import { isThemeUnlocked, themeById, type ThemeDef, type ThemeId } from './theme';

/**
 * A theme's app icon: the default icon's figure flexing on an open book, in `ink` on a round
 * `plate`, with an edge of `ink` around the plate. `npm run app-icon` builds the pictures from these
 * colours (keep each entry on one line, the script reads them): `tile` is the small one the Themes
 * screen shows, and `start` the plate alone, for the start screen on a field of `ink`.
 */
export interface AppIcon {
  plate: string;
  ink: string;
  tile: ImageSourcePropType;
  start: ImageSourcePropType;
}

/** Every theme's icon but Automatic's, which is Light's. */
export const APP_ICONS: Record<Exclude<ThemeId, 'auto'>, AppIcon> = {
  // The default icon: the atlas's muscle crimson on white.
  light: { plate: '#ffffff', ink: '#9e1b32', tile: require('../assets/theme-icons/light-tile.png'), start: require('../assets/theme-icons/light-start.png') },
  blue: { plate: '#eaf1fa', ink: '#2b6be0', tile: require('../assets/theme-icons/blue-tile.png'), start: require('../assets/theme-icons/blue-start.png') },
  dark: { plate: '#181c21', ink: '#ff7448', tile: require('../assets/theme-icons/dark-tile.png'), start: require('../assets/theme-icons/dark-start.png') },
  white: { plate: '#ffffff', ink: '#0b0b0b', tile: require('../assets/theme-icons/white-tile.png'), start: require('../assets/theme-icons/white-start.png') },
  forest: { plate: '#eef4ef', ink: '#2e8b57', tile: require('../assets/theme-icons/forest-tile.png'), start: require('../assets/theme-icons/forest-start.png') },
  rose: { plate: '#181b24', ink: '#f2636e', tile: require('../assets/theme-icons/rose-tile.png'), start: require('../assets/theme-icons/rose-start.png') },
  sunset: { plate: '#fff4ec', ink: '#e8573c', tile: require('../assets/theme-icons/sunset-tile.png'), start: require('../assets/theme-icons/sunset-start.png') },
  ocean: { plate: '#071a24', ink: '#22b8cf', tile: require('../assets/theme-icons/ocean-tile.png'), start: require('../assets/theme-icons/ocean-start.png') },
  sakura: { plate: '#fff0f6', ink: '#ec4899', tile: require('../assets/theme-icons/sakura-tile.png'), start: require('../assets/theme-icons/sakura-start.png') },
  neon: { plate: '#000000', ink: '#ff2bd6', tile: require('../assets/theme-icons/neon-tile.png'), start: require('../assets/theme-icons/neon-start.png') },
  mocha: { plate: '#201812', ink: '#e0975a', tile: require('../assets/theme-icons/mocha-tile.png'), start: require('../assets/theme-icons/mocha-start.png') },
  aurora: { plate: '#0a0e1a', ink: '#9d7bff', tile: require('../assets/theme-icons/aurora-tile.png'), start: require('../assets/theme-icons/aurora-start.png') },
  black: { plate: '#000000', ink: '#f4f4f2', tile: require('../assets/theme-icons/black-tile.png'), start: require('../assets/theme-icons/black-start.png') },
};

/** A theme's own icon; Automatic has Light's. */
export function iconOf(theme: ThemeDef): AppIcon {
  return APP_ICONS[theme.id === 'auto' ? 'light' : theme.id];
}

/** The theme whose icon is chosen, or null for the default (as for a locked one). */
export function chosenIcon(support: SupportState): ThemeDef | null {
  const theme = support.iconId && support.iconId !== 'auto' ? themeById(support.iconId) : undefined;
  return theme && isThemeUnlocked(theme, support) ? theme : null;
}

/** The theme whose icon is in use: the one chosen, or Light, whose icon is the default. */
export function iconInUse(support: SupportState): ThemeDef {
  return chosenIcon(support) ?? (themeById('light') as ThemeDef);
}
