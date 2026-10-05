import { Pressable, StyleSheet, View } from 'react-native';
import { usePalette } from '../../theme';
import { Sheen } from './Sheen';
import { Text } from './Text';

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
            style={[styles.segment, active && { backgroundColor: color, borderColor: color }]}
          >
            {active && <Sheen />}
            <Text style={[styles.label, { color: active ? palette.onAccent : palette.textMuted }]}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  track: { flexDirection: 'row', borderRadius: 12, padding: 3, gap: 3 },
  segment: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 9,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
    overflow: 'hidden',
  },
  label: { fontSize: 13, fontWeight: '500', letterSpacing: 0.3 },
});
