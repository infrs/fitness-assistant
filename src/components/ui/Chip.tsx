import { Pressable, StyleSheet, Text } from 'react-native';
import { usePalette } from '../../theme';

interface ChipProps {
  label: string;
  selected?: boolean;
  /** Accent used when selected. */
  color: string;
  onPress: () => void;
}

export function Chip({ label, selected = false, color, onPress }: ChipProps) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? color : pressed ? palette.cardPressed : palette.card,
          borderColor: selected ? color : palette.border,
        },
      ]}
    >
      <Text style={[styles.label, { color: selected ? palette.onAccent : palette.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  label: { fontSize: 14, fontWeight: '600' },
});
