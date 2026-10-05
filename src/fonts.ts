// The app's two typefaces: Playfair Display, a high-contrast serif, for titles and headings,
// and Jost, a geometric sans in the spirit of Futura, for everything else.
// To try other fonts, install another @expo-google-fonts package and change the names here.

import { Jost_400Regular, Jost_500Medium, Jost_600SemiBold, Jost_700Bold } from '@expo-google-fonts/jost';
import {
  PlayfairDisplay_400Regular_Italic,
  PlayfairDisplay_600SemiBold,
  PlayfairDisplay_700Bold,
} from '@expo-google-fonts/playfair-display';
import type { TextStyle } from 'react-native';

/** Loaded once at startup (see app/_layout.tsx), keyed by the family name used in styles. */
export const FONT_FILES = {
  Jost_400Regular,
  Jost_500Medium,
  Jost_600SemiBold,
  Jost_700Bold,
  PlayfairDisplay_400Regular_Italic,
  PlayfairDisplay_600SemiBold,
  PlayfairDisplay_700Bold,
};

/** Serif for screen titles, section headings and card titles. */
export const DISPLAY = 'PlayfairDisplay_600SemiBold';
export const DISPLAY_BOLD = 'PlayfairDisplay_700Bold';
export const DISPLAY_ITALIC = 'PlayfairDisplay_400Regular_Italic';

/**
 * Jost at a style's weight. A custom font has one family per weight (setting fontWeight on a
 * single family fakes the bold on Android), so the weight picks the family instead.
 */
export function bodyFont(weight: TextStyle['fontWeight']): string {
  switch (String(weight ?? '400')) {
    case '500':
      return 'Jost_500Medium';
    case '600':
      return 'Jost_600SemiBold';
    case '700':
    case '800':
    case '900':
    case 'bold':
      return 'Jost_700Bold';
    default:
      return 'Jost_400Regular';
  }
}
