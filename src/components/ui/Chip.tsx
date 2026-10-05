import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text } from 'react-native';
import { usePalette } from '../../theme';

interface ChipProps {
  label: string;
  /** Filled with the accent color. */
  selected?: boolean;
  /** Outlined with the accent color, e.g. the group whose details are showing. */
  active?: boolean;
  /** Accent used when selected or active. */
  color: string;
  /** Icon before the label. */
  icon?: keyof typeof Ionicons.glyphMap;
  accessibilityLabel?: string;
  onPress: () => void;
}

export function Chip({ label, selected = false, active = false, color, icon, accessibilityLabel, onPress }: ChipProps) {
  const palette = usePalette();
  const textColor = selected ? palette.onAccent : active ? color : palette.text;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? color : pressed ? palette.cardPressed : palette.card,
          borderColor: selected || active ? color : palette.border,
          borderWidth: active && !selected ? 2 : 1,
          paddingLeft: (active && !selected ? 13 : 14) - (icon ? 4 : 0),
          paddingRight: active && !selected ? 13 : 14,
          paddingVertical: active && !selected ? 7 : 8,
          opacity: pressed && selected ? 0.85 : 1,
        },
      ]}
    >
      {icon && <Ionicons name={icon} size={16} color={textColor} />}
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { borderRadius: 999, flexDirection: 'row', alignItems: 'center', gap: 4 },
  label: { fontSize: 14, fontWeight: '600' },
});
