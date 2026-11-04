import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';
import { t } from '../../i18n';
import { usePalette } from '../../theme';
import { Text } from './Text';

/** Says what a screen shows is a sample, while the logging behind it is still to be built. */
export function SampleTag({ label = t('Sample days') }: { label?: string }) {
  const palette = usePalette();
  return (
    <View style={[styles.tag, { backgroundColor: palette.cardPressed }]}>
      <Ionicons name="flask-outline" size={12} color={palette.textMuted} />
      <Text style={[styles.text, { color: palette.textMuted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tag: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 4, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 4 },
  text: { fontSize: 12, fontWeight: '600' },
});
