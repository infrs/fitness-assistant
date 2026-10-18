import Ionicons from '@expo/vector-icons/Ionicons';
import { startTransition, useOptimistic } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { dirIcon } from '../../i18n';
import { usePalette } from '../../theme';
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
  /**
   * The icon above a short label of up to two lines, sharing its row equally with the chips
   * beside it: for a row of filters that must fit on one line.
   */
  stacked?: boolean;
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
  stacked = false,
  onPress,
}: ChipProps) {
  const palette = usePalette();
  const [selected, setSelected] = useOptimistic(selectedProp);
  const textColor = selected ? palette.onAccent : active ? color : palette.text;
  const outlined = active && !selected;
  const padding = stacked
    ? { paddingHorizontal: outlined ? 3 : 4, paddingVertical: outlined ? 5 : 6 }
    : {
        paddingStart: (outlined ? 11 : 12) - (icon ? 2 : 0),
        paddingEnd: outlined ? 11 : 12,
        paddingVertical: outlined ? 7 : 8,
      };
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
        stacked && styles.stacked,
        padding,
        {
          backgroundColor: selected ? color : pressed ? palette.cardPressed : palette.card,
          borderColor: selected || active ? color : palette.border,
          borderWidth: outlined ? 2 : 1,
          opacity: pressed && selected ? 0.85 : 1,
        },
      ]}
    >
      {icon && <Ionicons name={dirIcon(icon)} size={stacked ? 18 : 16} color={textColor} />}
      {stacked ? (
        <Text
          numberOfLines={2}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
          maxFontSizeMultiplier={1.3}
          style={[styles.label, styles.stackedLabel, { color: textColor }]}
        >
          {label}
        </Text>
      ) : (
        <Text style={[styles.label, { color: textColor }]}>{label}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // Material's chip shape: a rectangle with small corners, rather than a pill.
  chip: { borderRadius: 8, flexDirection: 'row', alignItems: 'center', gap: 6, overflow: 'hidden' },
  label: { fontSize: 14, fontWeight: '500', letterSpacing: 0.1 },
  stacked: { flex: 1, flexDirection: 'column', justifyContent: 'center', gap: 3, minHeight: 54 },
  stackedLabel: { fontSize: 12, lineHeight: 15, letterSpacing: 0, textAlign: 'center' },
});
