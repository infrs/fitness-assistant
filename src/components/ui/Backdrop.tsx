import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import { SvgXml } from 'react-native-svg';
import { backdropSvg, type Backdrop as BackdropLook } from '../../backdrops';
import { usePalette } from '../../theme';

/**
 * A theme's backdrop (gradient, glows and texture), filling its parent behind what's in it; with
 * its texture at `scale` for a miniature of a screen.
 */
export function Backdrop({ backdrop, scale = 1 }: { backdrop: BackdropLook; scale?: number }) {
  return (
    <View style={styles.fill}>
      <SvgXml xml={backdropSvg(backdrop, scale)} width="100%" height="100%" />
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
