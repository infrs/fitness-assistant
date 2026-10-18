import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable } from 'react-native';
import { t } from '../i18n';
import { onShell, usePalette } from '../theme';

/** A bookmark for a page's header bar: saves the exercise or food to the Saved screen, or removes it. */
export function SaveButton({ saved, onToggle }: { saved: boolean; onToggle: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onToggle}
      hitSlop={10}
      accessibilityRole="button"
      accessibilityLabel={t(saved ? 'Remove from saved' : 'Save')}
      accessibilityState={{ selected: saved }}
      style={({ pressed }) => ({ opacity: pressed ? 0.6 : 1, paddingHorizontal: 4 })}
    >
      <Ionicons name={saved ? 'bookmark' : 'bookmark-outline'} size={22} color={onShell(palette)} />
    </Pressable>
  );
}
