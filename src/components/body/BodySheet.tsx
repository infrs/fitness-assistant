import { createContext, useContext, type ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, { interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { t } from '../../i18n';
import { usePalette } from '../../theme';

interface Sheet {
  open: boolean;
  toggle: () => void;
  /** 0 when down, 1 when up. */
  progress: SharedValue<number>;
  onHeaderHeight: (height: number) => void;
}

const SheetContext = createContext<Sheet | null>(null);

function useSheet(): Sheet {
  const sheet = useContext(SheetContext);
  if (!sheet) throw new Error('SheetHeader and SheetBody belong inside a BodySheet.');
  return sheet;
}

/**
 * The panel over the bottom of the 3D body. Down, only its header shows, so the body gets the
 * screen; tapping the header slides it up to the chips and descriptions, and back down. The
 * layer panels fill it with a SheetHeader and a SheetBody.
 */
export function BodySheet({
  open,
  onToggle,
  progress,
  height,
  peek,
  away,
  paddingBottom,
  onHeaderHeight,
  children,
}: {
  open: boolean;
  onToggle: () => void;
  progress: SharedValue<number>;
  /** Full height, when up. */
  height: number;
  /** How much of it shows when down. */
  peek: number;
  /** 1 to slide it off the bottom of the screen entirely, 0 to bring it back. */
  away: SharedValue<number>;
  paddingBottom: number;
  onHeaderHeight: (height: number) => void;
  children: ReactNode;
}) {
  const palette = usePalette();
  const slide = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(progress.get(), [0, 1], [height - peek, 0]) + away.get() * (height + 32) }],
  }));
  return (
    <SheetContext value={{ open, toggle: onToggle, progress, onHeaderHeight }}>
      <Animated.View
        style={[
          styles.sheet,
          { height, paddingBottom, backgroundColor: palette.background, borderColor: palette.border },
          slide,
        ]}
      >
        {children}
      </Animated.View>
    </SheetContext>
  );
}

/** The always-visible top of the sheet: a handle, then the panel's title row. Tapping it slides the sheet. */
export function SheetHeader({ children }: { children: ReactNode }) {
  const palette = usePalette();
  const sheet = useSheet();
  return (
    <Pressable
      onPress={sheet.toggle}
      onLayout={(event) => sheet.onHeaderHeight(event.nativeEvent.layout.height)}
      // The buttons in the title row stay reachable on their own; the handle is the screen reader's toggle.
      accessible={false}
      style={styles.header}
    >
      <Pressable
        onPress={sheet.toggle}
        hitSlop={{ top: 12, bottom: 8, left: 40, right: 40 }}
        accessibilityRole="button"
        accessibilityLabel={t(sheet.open ? 'Hide the list' : 'Show the list')}
        accessibilityState={{ expanded: sheet.open }}
        style={styles.handleArea}
      >
        <View style={[styles.handle, { backgroundColor: palette.textMuted }]} />
      </Pressable>
      {children}
    </Pressable>
  );
}

/** The rest of the sheet, faded out (and not tappable) while it's down. */
export function SheetBody({ children }: { children: ReactNode }) {
  const sheet = useSheet();
  const { progress } = sheet;
  const fade = useAnimatedStyle(() => ({ opacity: progress.get() }));
  return (
    <Animated.View style={[styles.body, { pointerEvents: sheet.open ? 'auto' : 'none' }, fade]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    gap: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: 0,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    boxShadow: '0 -6px 24px rgba(0, 0, 0, 0.08)',
  },
  header: { paddingTop: 8, gap: 6 },
  handleArea: { alignSelf: 'center', paddingVertical: 4, paddingHorizontal: 12 },
  handle: { width: 38, height: 4, borderRadius: 2, opacity: 0.45 },
  body: { flex: 1, gap: 10 },
});
