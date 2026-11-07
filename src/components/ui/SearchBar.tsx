import Ionicons from '@expo/vector-icons/Ionicons';
import type { Ref } from 'react';
import { Pressable, StyleSheet, TextInput, View, type ViewInstance } from 'react-native';
import { t } from '../../i18n';
import { usePalette } from '../../theme';
import { inputFont, MAX_TEXT_SCALE } from './Text';

/** A search field for the top of a screen, with a button to clear it. */
export function SearchBar({
  value,
  onChange,
  placeholder,
  accessibilityLabel,
  fieldRef,
}: {
  value: string;
  onChange: (text: string) => void;
  placeholder: string;
  accessibilityLabel: string;
  /** For the field itself, like the tutorial pointing at it. */
  fieldRef?: Ref<ViewInstance>;
}) {
  const palette = usePalette();
  return (
    <View style={styles.bar}>
      <View ref={fieldRef} style={[styles.search, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <Ionicons name="search" size={18} color={palette.textMuted} />
        <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
          value={value}
          onChangeText={onChange}
          placeholder={placeholder}
          placeholderTextColor={palette.textMuted}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="search"
          clearButtonMode="never"
          accessibilityLabel={accessibilityLabel}
          style={[styles.input, { color: palette.text, fontFamily: inputFont('400') }]}
        />
        {value.length > 0 && (
          <Pressable onPress={() => onChange('')} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('Clear search')}>
            <Ionicons name="close-circle" size={18} color={palette.textMuted} />
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  search: { flexDirection: 'row', alignItems: 'center', gap: 8, borderRadius: 8, borderWidth: 1, paddingHorizontal: 14, height: 48 },
  // No focus ring on the web; the box already shows where you're typing.
  input: { flex: 1, fontSize: 16, paddingVertical: 0, outlineWidth: 0 },
});
