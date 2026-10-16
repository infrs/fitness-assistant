import type { ReactNode } from 'react';
import { Text as NativeText, StyleSheet, type TextProps, type TextStyle } from 'react-native';
import { arabicFamily, bodyFont, JAPANESE_FAMILY, weightOf } from '../../fonts';
import { getLanguage } from '../../i18n';

const ARABIC_LETTER = /[؀-ۿ]/;
/** Kana, kanji and full-width forms. */
const JAPANESE_LETTER = /[぀-ヿ㐀-鿿＀-￯]/;

/** Whether the text right inside has letters of a script; nested Texts decide for themselves. */
function hasLetters(children: ReactNode, letters: RegExp): boolean {
  if (typeof children === 'string') return letters.test(children);
  if (Array.isArray(children)) return children.some((child) => hasLetters(child, letters));
  return false;
}

/**
 * React Native's Text in the app's fonts: Jost at the style's fontWeight, unless the style picks
 * a family itself (like DISPLAY for headings). Use this instead of importing Text from react-native.
 * In Arabic, text with Arabic letters takes the matching Arabic font, and in Japanese, text with
 * Japanese letters takes the phone's font, while names left in English keep the Latin one.
 */
export function Text({ style, children, ...props }: TextProps) {
  const { fontFamily, fontWeight, lineHeight } = StyleSheet.flatten(style) ?? {};
  const family = fontFamily ?? bodyFont(fontWeight);
  const language = getLanguage();
  let font: TextStyle = { fontFamily: family, fontWeight: 'normal' };
  if (language === 'ar' && hasLetters(children, ARABIC_LETTER)) {
    const arabic = arabicFamily(family);
    font = {
      fontFamily: arabic,
      fontWeight: 'normal',
      // Arabic letters join up, so they're never spaced apart, and there are no capitals.
      letterSpacing: 0,
      textTransform: 'none',
      // The Arabic book face reaches further down than Old Standard; room for it so it isn't clipped.
      ...(lineHeight ? { lineHeight: Math.round(lineHeight * (arabic.startsWith('NotoNaskh') ? 1.3 : 1.08)) } : null),
    };
  } else if (language === 'ja' && hasLetters(children, JAPANESE_LETTER)) {
    // Japanese isn't spaced apart either, and its letters are taller than Latin ones.
    font = {
      fontFamily: JAPANESE_FAMILY,
      fontWeight: weightOf(family),
      letterSpacing: 0,
      ...(lineHeight ? { lineHeight: Math.round(lineHeight * 1.1) } : null),
    };
  }
  return (
    <NativeText {...props} style={[style, font]}>
      {children}
    </NativeText>
  );
}

/** The font for a TextInput at a weight, in the app's language. */
export function inputFont(weight: TextStyle['fontWeight']): string {
  const family = bodyFont(weight);
  const language = getLanguage();
  return language === 'ar' ? arabicFamily(family) : language === 'ja' ? JAPANESE_FAMILY : family;
}
