import type { ReactNode } from 'react';
import { Text as NativeText, StyleSheet, type StyleProp, type TextProps, type TextStyle } from 'react-native';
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
 * The most the app's words grow with the phone's font size. Past it, rows, buttons and plates
 * (whose boxes and icons don't grow) got crowded and overlapped; up to it, larger text still
 * helps those who set it. Every Text and text field keeps to it, even one asking for more.
 */
export const MAX_TEXT_SCALE = 1.25;

/**
 * React Native's Text in the app's fonts: Jost at the style's fontWeight, unless the style picks
 * a family itself (like DISPLAY for headings). Use this instead of importing Text from react-native.
 * In Arabic, text with Arabic letters takes the matching Arabic font, and in Japanese, text with
 * Japanese letters takes the phone's font, while names left in English keep the Latin one.
 */
export function Text({ style, children, maxFontSizeMultiplier, ...props }: TextProps) {
  const scale = Math.min(maxFontSizeMultiplier ?? MAX_TEXT_SCALE, MAX_TEXT_SCALE);
  const { fontFamily, fontWeight, lineHeight } = fontParts(style, {});
  const family = fontFamily ?? bodyFont(fontWeight);
  const language = getLanguage();
  let font: TextStyle;
  if (language === 'ar' && hasLetters(children, ARABIC_LETTER)) {
    const arabic = arabicFamily(family);
    font = fontStyle(`ar ${arabic} ${lineHeight ?? ''}`, () => ({
      fontFamily: arabic,
      fontWeight: 'normal',
      // Arabic letters join up, so they're never spaced apart, and there are no capitals.
      letterSpacing: 0,
      textTransform: 'none',
      // The Arabic book face reaches further down than Source Serif; room for it so it isn't clipped.
      ...(lineHeight ? { lineHeight: Math.round(lineHeight * (arabic.startsWith('NotoNaskh') ? 1.3 : 1.08)) } : null),
    }));
  } else if (language === 'ja' && hasLetters(children, JAPANESE_LETTER)) {
    // Japanese isn't spaced apart either, and its letters are taller than Latin ones.
    font = fontStyle(`ja ${family} ${lineHeight ?? ''}`, () => ({
      fontFamily: JAPANESE_FAMILY,
      fontWeight: weightOf(family),
      letterSpacing: 0,
      ...(lineHeight ? { lineHeight: Math.round(lineHeight * 1.1) } : null),
    }));
  } else {
    font = fontStyle(family, () => ({ fontFamily: family, fontWeight: 'normal' }));
  }
  return (
    <NativeText {...props} maxFontSizeMultiplier={scale} style={[style, font]}>
      {children}
    </NativeText>
  );
}

interface FontParts {
  fontFamily?: string;
  fontWeight?: TextStyle['fontWeight'];
  lineHeight?: number;
}

/**
 * The font family, weight and line height a style sets, the last one set winning as when it's
 * flattened, but without making a new style of all of it on every draw of every word.
 */
function fontParts(style: StyleProp<TextStyle>, into: FontParts): FontParts {
  if (!style) return into;
  if (Array.isArray(style)) {
    for (const part of style) fontParts(part as StyleProp<TextStyle>, into);
    return into;
  }
  const { fontFamily, fontWeight, lineHeight } = style as TextStyle;
  if (fontFamily !== undefined) into.fontFamily = fontFamily;
  if (fontWeight !== undefined) into.fontWeight = fontWeight;
  if (lineHeight !== undefined) into.lineHeight = lineHeight;
  return into;
}

/**
 * The font styles in use, each made once: the same style for every word in the same font, rather
 * than a new one with each draw, which the web build works out afresh every time and the phone
 * compares again.
 */
const FONT_STYLES = new Map<string, TextStyle>();
function fontStyle(key: string, make: () => TextStyle): TextStyle {
  let font = FONT_STYLES.get(key);
  if (!font) {
    font = StyleSheet.create({ font: make() }).font;
    FONT_STYLES.set(key, font);
  }
  return font;
}

/** The font for a TextInput at a weight, in the app's language. */
export function inputFont(weight: TextStyle['fontWeight']): string {
  const family = bodyFont(weight);
  const language = getLanguage();
  return language === 'ar' ? arabicFamily(family) : language === 'ja' ? JAPANESE_FAMILY : family;
}
