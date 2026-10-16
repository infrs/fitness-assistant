import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { StyleSheet, View } from 'react-native';
import { t } from '../../i18n';
import { Text } from './Text';

/** The badges look the same in every theme. */
export const BADGES = {
  gold: { label: 'Gold supporter', icon: 'medal', color: '#d4a017' },
  diamond: { label: 'Diamond supporter', icon: 'diamond-stone', color: '#2fa8de' },
} as const satisfies Record<string, { label: string; icon: keyof typeof MaterialCommunityIcons.glyphMap; color: string }>;

export function SupporterBadge({ badge }: { badge: keyof typeof BADGES }) {
  const { label, icon, color } = BADGES[badge];
  return (
    <View style={[styles.badge, { borderColor: color, backgroundColor: color + '1f' }]}>
      <MaterialCommunityIcons name={icon} size={16} color={color} />
      <Text style={[styles.label, { color }]}>{t(label)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  label: { fontSize: 13, fontWeight: '700' },
});
