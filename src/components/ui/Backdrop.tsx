import { useState, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { backdropSvg, type Backdrop as BackdropLook } from '../../backdrops';
import { usePalette } from '../../theme';

/**
 * A theme's backdrop (gradient, glows and texture), filling its parent behind what's in it; with
 * its texture at `scale` for a miniature of a screen. With `afterLayout`, nothing is drawn until
 * its size is known, so it's drawn once rather than twice: for the many small ones on the themes
 * screen, where drawing each twice made the screen stutter as it opened.
 */
export function Backdrop({ backdrop, scale = 1, afterLayout = false }: { backdrop: BackdropLook; scale?: number; afterLayout?: boolean }) {
  // Sized from its own layout: on Android an SVG sized "100%" keeps the size it first had, so a
  // backdrop whose box then grew (the home's themes plate, as its words came in) stopped short.
  const [size, setSize] = useState<{ width: number; height: number } | null>(null);
  return (
    <View
      style={styles.fill}
      onLayout={(event) => {
        const { width, height } = event.nativeEvent.layout;
        setSize((s) => (s && s.width === width && s.height === height ? s : { width, height }));
      }}
    >
      {afterLayout && !size ? null : <SvgXml key={size ? `${size.width}x${size.height}` : 'fill'} xml={backdropSvg(backdrop, scale)} width={size?.width ?? '100%'} height={size?.height ?? '100%'} />}
    </View>
  );
}

/**
 * A screen on the theme's backdrop. The navigators wrap every screen in one, so each screen
 * carries its own and a screen sliding in over another never shows the one under it.
 */
export function BackdropPage({ children }: { children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={styles.page}>
      <Backdrop backdrop={palette.backdrop} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' },
  page: { flex: 1 },
});
