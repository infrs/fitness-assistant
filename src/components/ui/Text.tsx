import { Text as NativeText, StyleSheet, type TextProps } from 'react-native';
import { bodyFont } from '../../fonts';

/**
 * React Native's Text in the app's fonts: Jost at the style's fontWeight, unless the style picks
 * a family itself (like DISPLAY for headings). Use this instead of importing Text from react-native.
 */
export function Text({ style, ...props }: TextProps) {
  const { fontFamily, fontWeight } = StyleSheet.flatten(style) ?? {};
  return <NativeText {...props} style={[style, { fontFamily: fontFamily ?? bodyFont(fontWeight), fontWeight: 'normal' }]} />;
}
