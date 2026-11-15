import { memo, useMemo, useState, type ReactNode } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { backdropSvg, type Backdrop as BackdropLook } from '../../backdrops';
import { CachedSvgXml } from './CachedSvgXml';
import { usePalette } from '../../theme';

/**
 * A theme's backdrop (gradient, glows and texture), filling its parent behind what's in it; with
 * its texture at `scale` for a miniature of a screen. With `afterLayout`, nothing is drawn until
 * its size is known, so it's drawn once rather than twice: for the many small ones on the themes
 * screen, where drawing each twice made the screen stutter as it opened.
 */
export function Backdrop({
  backdrop,
  scale = 1,
  afterLayout = false,
  width,
  height,
}: {
  backdrop: BackdropLook;
  scale?: number;
  afterLayout?: boolean;
  /**
   * Its size, when what it's in knows it: drawn at that size straight away, once, rather than
   * filling first and drawn again at the size it then measured, two drawings for every one.
   */
  width?: number;
  height?: number;
}) {
  // Sized from its own layout: on Android an SVG sized "100%" keeps the size it first had, so a
  // backdrop whose box then grew (the home's themes plate, as its words came in) stopped short.
  const [measured, setMeasured] = useState<{ width: number; height: number } | null>(null);
  const given = width !== undefined && height !== undefined && width > 0 && height > 0;
  const size = given ? { width, height } : measured;
  const xml = useMemo(() => backdropSvg(backdrop, scale), [backdrop, scale]);
  return (
    <View
      style={styles.fill}
      onLayout={
        given
          ? undefined
          : (event) => {
              const { width: w, height: h } = event.nativeEvent.layout;
              // A hidden view measures nothing (0): kept as it was, rather than drawn again for it and again on coming back.
              if (w <= 0 || h <= 0) return;
              setMeasured((s) => (s && s.width === w && s.height === h ? s : { width: w, height: h }));
            }
      }
    >
      {afterLayout && !size ? null : <CachedSvgXml key={size ? `${size.width}x${size.height}` : 'fill'} xml={xml} width={size?.width ?? '100%'} height={size?.height ?? '100%'} />}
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
      <ScreenBackdrop backdrop={palette.backdrop} />
      {children}
    </View>
  );
}

/**
 * A screen's backdrop, drawn once at the size of the screen as it slides in. Sized from its own
 * layout like the others, it was drawn at one size, measured, then drawn all over again a moment
 * later, while the page was still sliding: the page seemed to open twice. A screen is never
 * bigger than the window, so the window's size covers it, and what's past its foot is clipped.
 */
export const ScreenBackdrop = memo(function ScreenBackdrop({ backdrop }: { backdrop: BackdropLook }) {
  const { width, height } = useWindowDimensions();
  const xml = useMemo(() => backdropSvg(backdrop, 1), [backdrop]);
  return (
    <View style={[styles.fill, styles.clip]}>
      <CachedSvgXml xml={xml} width={width} height={height} />
    </View>
  );
});

const styles = StyleSheet.create({
  fill: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, pointerEvents: 'none' },
  page: { flex: 1 },
  clip: { overflow: 'hidden' },
});
