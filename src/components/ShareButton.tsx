import Ionicons from '@expo/vector-icons/Ionicons';
import type { ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { t } from '../i18n';
import { onShell, usePalette } from '../theme';

/** A share icon for a page's header bar, beside the bookmark: each platform's own share symbol. */
export function ShareButton({ onPress }: { onPress: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={t('Share')}
      style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, paddingHorizontal: 4 })}
    >
      <Ionicons name={Platform.OS === 'ios' ? 'share-outline' : 'share-social-outline'} size={22} color={onShell(palette)} />
    </Pressable>
  );
}

/** The buttons on the end of a page's header bar, side by side. */
export function HeaderActions({ children }: { children: ReactNode }) {
  return <View style={styles.actions}>{children}</View>;
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
