import { Pressable, StyleSheet, Text, View } from 'react-native';
import { usePalette } from '../../theme';

interface SegmentedProps<T extends string> {
  options: readonly { value: T; label: string }[];
  value: T;
  color: string;
  onChange: (value: T) => void;
}

export function Segmented<T extends string>({ options, value, color, onChange }: SegmentedProps<T>) {
  const palette = usePalette();
  return (
    <View style={[styles.track, { backgroundColor: palette.cardPressed }]}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <Pressable
            key={option.value}
            onPress={() => onChange(option.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={[styles.segment, active && { backgroundColor: palette.card, borderColor: palette.border }]}
          >
            <Text style={[styles.label, { color: active ? color : palette.textMuted }]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', borderRadius: 10, padding: 3, gap: 3 },
  segment: {
    flex: 1,
    paddingVertical: 7,
    borderRadius: 8,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  label: { fontSize: 13, fontWeight: '600' },
});
