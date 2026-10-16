import Ionicons from '@expo/vector-icons/Ionicons';
import { useEffect, useState, type ReactNode } from 'react';
import { Animated, Modal, Platform, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DISPLAY } from '../../fonts';
import { directionProps, isRTL, t } from '../../i18n';
import { usePalette } from '../../theme';
import { Text } from './Text';

const useNativeDriver = Platform.OS !== 'web';

/**
 * A panel that slides in from the right over a dimmed screen (the left in Arabic). Tapping
 * outside it, the close button or Android's back button slides it away again.
 */
export function SidePanel({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const panelWidth = Math.min(width * 0.88, 420);
  const rtl = isRTL();
  const directed = directionProps();
  const [progress] = useState(() => new Animated.Value(0));
  // Keeps the panel on screen while it slides out.
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    if (open) Animated.timing(progress, { toValue: 1, duration: 260, useNativeDriver }).start();
  }, [open, progress]);

  const close = () => {
    setClosing(true);
    Animated.timing(progress, { toValue: 0, duration: 200, useNativeDriver }).start(() => {
      setClosing(false);
      onClose();
    });
  };

  return (
    <Modal visible={open || closing} transparent animationType="none" statusBarTranslucent onRequestClose={close}>
      {/* A modal starts a new view tree, so it takes the reading direction again. */}
      <View {...directed} style={[directed.style, { flex: 1 }]}>
      <Animated.View style={[styles.backdrop, { opacity: progress }]}>
        <Pressable style={StyleSheet.absoluteFill} onPress={close} accessibilityLabel={t('Close')} />
      </Animated.View>
      <Animated.View
        style={[
          styles.panel,
          {
            width: panelWidth,
            paddingTop: insets.top + 12,
            backgroundColor: palette.background,
            borderColor: palette.border,
            boxShadow: `${rtl ? 12 : -12}px 0 40px rgba(0, 0, 0, 0.12)`,
            transform: [
              { translateX: progress.interpolate({ inputRange: [0, 1], outputRange: [rtl ? -panelWidth : panelWidth, 0] }) },
            ],
          },
        ]}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: palette.text }]}>{title}</Text>
          <Pressable onPress={close} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('Close')}>
            <Ionicons name="close" size={24} color={palette.text} />
          </Pressable>
        </View>
        <ScrollView contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 32 }]}>{children}</ScrollView>
      </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(0, 0, 0, 0.35)' },
  panel: {
    position: 'absolute',
    top: 0,
    end: 0,
    bottom: 0,
    borderStartWidth: StyleSheet.hairlineWidth,
  },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 20, paddingBottom: 8 },
  title: { flex: 1, fontFamily: DISPLAY, fontSize: 28 },
  content: { paddingHorizontal: 20, gap: 12 },
});
