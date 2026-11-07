import Ionicons from '@expo/vector-icons/Ionicons';
import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, View, type StyleProp, type TextStyle } from 'react-native';
import Animated, { FadeIn } from 'react-native-reanimated';
import { CAPTION } from '../../fonts';
import { usePalette } from '../../theme';
import { Text } from './Text';

interface CollapsibleProps {
  title: string;
  /** The title's look, so it matches the screen's other headings. */
  titleStyle?: StyleProp<TextStyle>;
  /** A line under the title saying what's inside, there whether it's open or not. */
  summary?: string;
  /** Shown under the title while it's closed, like a glimpse of what's inside; tapping it opens it. */
  closed?: ReactNode;
  /** Opened or closed from outside, like a button elsewhere that opens it; left to itself otherwise. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: ReactNode;
}

/**
 * A section that folds away under its title, closed to start with: the title, a line saying
 * what's inside, and a chevron stay; tapping them opens or closes the rest.
 */
export function Collapsible({ title, titleStyle, summary, closed, open: openProp, onOpenChange, children }: CollapsibleProps) {
  const palette = usePalette();
  const [openOwn, setOpenOwn] = useState(false);
  const open = openProp ?? openOwn;
  const setOpen = (next: boolean) => {
    setOpenOwn(next);
    onOpenChange?.(next);
  };
  return (
    <View style={styles.section}>
      <Pressable
        onPress={() => setOpen(!open)}
        accessibilityRole="button"
        accessibilityLabel={summary ? `${title}. ${summary}` : title}
        accessibilityState={{ expanded: open }}
        aria-expanded={open}
        hitSlop={6}
        style={({ pressed }) => [styles.header, pressed && { opacity: 0.6 }]}
      >
        <View style={styles.titles}>
          <Text style={[titleStyle, { color: palette.text }]}>{title}</Text>
          {summary ? <Text style={[CAPTION, { color: palette.textMuted }]}>{summary}</Text> : null}
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={palette.textMuted} />
      </Pressable>
      {!open && closed}
      {open && (
        <Animated.View entering={FadeIn.duration(180)} style={styles.section}>
          {children}
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { gap: 10 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  titles: { flex: 1, gap: 2 },
});
