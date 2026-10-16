import Ionicons from '@expo/vector-icons/Ionicons';
import { startTransition, useOptimistic } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { dirIcon } from '../../i18n';
import { usePalette } from '../../theme';
import { Sheen } from './Sheen';
import { Text } from './Text';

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
  /**
   * Pressing it switches `selected` on or off, like a filter. The chip then shows the switch
   * straight away, while the screen updates for it in the background.
   */
  toggles?: boolean;
  onPress: () => void;
}

export function Chip({
  label,
  selected: selectedProp = false,
  active = false,
  color,
  icon,
  accessibilityLabel,
  toggles = false,
  onPress,
}: ChipProps) {
  const palette = usePalette();
  const [selected, setSelected] = useOptimistic(selectedProp);
  const textColor = selected ? palette.onAccent : active ? color : palette.text;
  return (
    <Pressable
      onPress={
        toggles
          ? () =>
              startTransition(() => {
                setSelected(!selectedProp);
                onPress();
              })
          : onPress
      }
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.chip,
        {
          backgroundColor: selected ? color : pressed ? palette.cardPressed : palette.card,
          borderColor: selected || active ? color : palette.border,
          borderWidth: active && !selected ? 2 : 1,
          paddingStart: (active && !selected ? 13 : 14) - (icon ? 4 : 0),
          paddingEnd: active && !selected ? 13 : 14,
          paddingVertical: active && !selected ? 7 : 8,
          opacity: pressed && selected ? 0.85 : 1,
        },
      ]}
    >
      {selected && <Sheen />}
      {icon && <Ionicons name={dirIcon(icon)} size={16} color={textColor} />}
      <Text style={[styles.label, { color: textColor }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  chip: { borderRadius: 999, flexDirection: 'row', alignItems: 'center', gap: 4, overflow: 'hidden' },
  label: { fontSize: 14, fontWeight: '500', letterSpacing: 0.2 },
});
