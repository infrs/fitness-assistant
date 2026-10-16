// The app's two typefaces: Old Standard, the "modern" serif of late 19th-century science books
// (the anatomy atlases' own era), for titles, the names of parts and captions; and Jost, a
// geometric sans in the spirit of Futura, for controls, numbers and everything else.
// To try other fonts, install another @expo-google-fonts package and change the names here.

import {
  IBMPlexSansArabic_400Regular,
  IBMPlexSansArabic_500Medium,
  IBMPlexSansArabic_600SemiBold,
  IBMPlexSansArabic_700Bold,
} from '@expo-google-fonts/ibm-plex-sans-arabic';
import { Jost_400Regular, Jost_500Medium, Jost_600SemiBold, Jost_700Bold } from '@expo-google-fonts/jost';
import { NotoNaskhArabic_600SemiBold, NotoNaskhArabic_700Bold } from '@expo-google-fonts/noto-naskh-arabic';
import {
  OldStandardTT_400Regular,
  OldStandardTT_400Regular_Italic,
  OldStandardTT_700Bold,
} from '@expo-google-fonts/old-standard-tt';
import { Platform, type TextStyle } from 'react-native';

/** Loaded once at startup (see app/_layout.tsx), keyed by the family name used in styles. */
export const FONT_FILES = {
  Jost_400Regular,
  Jost_500Medium,
  Jost_600SemiBold,
  Jost_700Bold,
  OldStandardTT_400Regular,
  OldStandardTT_400Regular_Italic,
  OldStandardTT_700Bold,
};

/**
 * For Arabic: IBM Plex Sans Arabic in Jost's place, at the same weights, and Noto Naskh Arabic, a
 * classic book face, in Old Standard's. Loaded in the background, and waited for only in Arabic.
 */
export const ARABIC_FONT_FILES = {
  IBMPlexSansArabic_400Regular,
  IBMPlexSansArabic_500Medium,
  IBMPlexSansArabic_600SemiBold,
  IBMPlexSansArabic_700Bold,
  NotoNaskhArabic_600SemiBold,
  NotoNaskhArabic_700Bold,
};

const ARABIC_FAMILIES: Record<string, keyof typeof ARABIC_FONT_FILES> = {
  Jost_400Regular: 'IBMPlexSansArabic_400Regular',
  Jost_500Medium: 'IBMPlexSansArabic_500Medium',
  Jost_600SemiBold: 'IBMPlexSansArabic_600SemiBold',
  Jost_700Bold: 'IBMPlexSansArabic_700Bold',
  OldStandardTT_400Regular: 'NotoNaskhArabic_600SemiBold',
  OldStandardTT_400Regular_Italic: 'NotoNaskhArabic_600SemiBold',
  OldStandardTT_700Bold: 'NotoNaskhArabic_700Bold',
};

/**
 * For Japanese: the phone's own font, which has the kana and kanji that Jost and Old Standard lack
 * (a Japanese font file would add megabytes per weight). The weight comes from the style instead
 * of the family, see `weightOf`.
 */
export const JAPANESE_FAMILY = Platform.select({
  ios: 'System',
  android: 'sans-serif',
  default: '"Hiragino Sans", "Noto Sans JP", "Yu Gothic", system-ui, sans-serif',
});

const FAMILY_WEIGHTS: Record<string, TextStyle['fontWeight']> = {
  Jost_400Regular: '400',
  Jost_500Medium: '500',
  Jost_600SemiBold: '600',
  Jost_700Bold: '700',
  // Headings are set in a serif; in Japanese they're the bold of the system font instead.
  OldStandardTT_400Regular: '700',
  OldStandardTT_400Regular_Italic: '400',
  OldStandardTT_700Bold: '700',
};

/** The weight one of the app's families stands for, for a font that picks it by fontWeight. */
export function weightOf(family: string): TextStyle['fontWeight'] {
  return FAMILY_WEIGHTS[family] ?? '400';
}

/** The Arabic family standing in for one of the app's fonts. */
export function arabicFamily(family: string): string {
  return ARABIC_FAMILIES[family] ?? family;
}

/** Serif for screen titles, section headings and the names of parts, foods and exercises. */
export const DISPLAY = 'OldStandardTT_400Regular';
/** For titles on a coloured bar or block, where the regular's hairlines thin out. */
export const DISPLAY_BOLD = 'OldStandardTT_700Bold';
/** Captions: what a list or a group of controls is, set like the legend under an atlas plate. */
export const DISPLAY_ITALIC = 'OldStandardTT_400Regular_Italic';

/** The style of those captions, in the muted text color, in place of small capital labels. */
export const CAPTION: TextStyle = { fontFamily: DISPLAY_ITALIC, fontSize: 15, lineHeight: 20 };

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
