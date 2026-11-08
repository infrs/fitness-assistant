import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DISPLAY } from '../fonts';
import { t } from '../i18n';
import { updateNow, useUpdateRequired } from '../support/updates';
import { onShell, shellColor, usePalette } from '../theme';
import { Text } from './ui/Text';

/**
 * Over everything while an update has to be had (see support/updates.ts): what's going on, and a
 * button back into Google Play's update. Nothing at all otherwise.
 */
export function UpdateGate() {
  const palette = usePalette();
  const required = useUpdateRequired();
  if (!required) return null;
  return (
    <View style={[StyleSheet.absoluteFill, { backgroundColor: palette.background }]} accessibilityViewIsModal>
      <SafeAreaView style={styles.page}>
        <View style={[styles.icon, { backgroundColor: palette.foodSoft }]}>
          <Ionicons name="cloud-download-outline" size={34} color={palette.text} />
        </View>
        <Text style={[styles.title, { color: palette.text }]} accessibilityRole="header">
          {t('Time to update')}
        </Text>
        <Text style={[styles.text, { color: palette.textMuted }]}>
          {t('This version of the app is out of date. Update it from Google Play to keep going: your journal, plan and settings stay as they are.')}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={updateNow}
          style={({ pressed }) => [styles.button, { backgroundColor: shellColor(palette, 'food'), opacity: pressed ? 0.88 : 1 }]}
        >
          <Text style={[styles.buttonLabel, { color: onShell(palette) }]}>{t('Update now')}</Text>
        </Pressable>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 32, gap: 16 },
  icon: { width: 72, height: 72, borderRadius: 36, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: DISPLAY, fontSize: 30, lineHeight: 36, textAlign: 'center' },
  text: { fontSize: 15, lineHeight: 22, textAlign: 'center', maxWidth: 360 },
  button: { minHeight: 48, borderRadius: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 28, marginTop: 8 },
  buttonLabel: { fontSize: 16, fontWeight: '700' },
});
