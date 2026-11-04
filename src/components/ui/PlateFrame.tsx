import type { ReactNode } from 'react';
import { StyleSheet, View, type ViewStyle } from 'react-native';
import { shellColor, usePalette, type Section } from '../../theme';

/**
 * A block of a page framed like one of home's plates: paper in a hairline frame with 10px
 * corners, and a 4px head edge in its section's colour, so a page can hold a crimson training
 * block beside a green food one and keep them apart at a glance.
 */
export function PlateFrame({ section, style, children }: { section: Section; style?: ViewStyle; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={[styles.frame, { borderColor: palette.border, backgroundColor: palette.card }, style]}>
      <View style={[styles.edge, { backgroundColor: shellColor(palette, section) }]} />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  edge: { height: 4 },
});
