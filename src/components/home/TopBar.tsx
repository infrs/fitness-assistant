import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { getLanguage, LANGUAGE_NAMES, t } from '../../i18n';
import { useSaved } from '../../saved';
import { perksOf, useSupport } from '../../support/store';
import { usePalette } from '../../theme';
import { useTourTarget } from '../../tour';
import { unitLabel, useWeightUnit } from '../../weightUnits';
import { SupporterBadge } from '../ui/SupporterBadge';
import { Text } from '../ui/Text';

/** The top of the home screen: a supporter's badge, then the language, themes, saved and about buttons. */
export function TopBar({ onLanguage, onAbout }: { onLanguage: () => void; onAbout: () => void }) {
  const saved = useSaved();
  const { badge } = perksOf(useSupport());
  const savedCount = saved.exercises.length + saved.foods.length;
  return (
    <View style={styles.bar}>
      <View style={{ flex: 1, alignItems: 'flex-start' }}>{badge && <SupporterBadge badge={badge} />}</View>
      <LanguageButton onPress={onLanguage} />
      <TopButton icon="color-palette-outline" label={t('Themes & badges')} onPress={() => router.push('/themes')} />
      <TopButton
        icon="bookmark-outline"
        label={t('Saved, {n} items', { n: savedCount })}
        count={savedCount}
        onPress={() => router.push('/saved')}
      />
      <TopButton icon="information-circle-outline" label={t('About and credits')} onPress={onAbout} />
    </View>
  );
}

/** Shows the app's language and units, and opens the settings: the language, how names are shown, the units and sex. */
function LanguageButton({ onPress }: { onPress: () => void }) {
  const palette = usePalette();
  const language = LANGUAGE_NAMES[getLanguage()];
  const units = unitLabel(useWeightUnit());
  return (
    <Pressable
      ref={useTourTarget('home.language')}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${t('Settings')}: ${language}, ${t('Units')}: ${units}`}
      style={({ pressed }) => [
        styles.language,
        { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
      ]}
    >
      <Ionicons name="language" size={18} color={palette.text} />
      <Text style={[styles.languageLabel, { color: palette.text }]}>{language}</Text>
      {/* The units live in the same settings, so the button says so. */}
      <View style={[styles.unitsRule, { backgroundColor: palette.border }]} />
      <Text style={[styles.unitsLabel, { color: palette.textMuted }]}>{units}</Text>
    </Pressable>
  );
}

/** An icon button for the top of the home screen, with an optional count. */
function TopButton({
  icon,
  label,
  count = 0,
  onPress,
}: {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  count?: number;
  onPress: () => void;
}) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
      ]}
    >
      <Ionicons name={icon} size={22} color={palette.text} />
      {count > 0 && (
        <View style={[styles.count, { backgroundColor: palette.text }]}>
          <Text style={[styles.countLabel, { color: palette.background }]}>{count}</Text>
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 },
  button: { width: 44, height: 44, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  count: {
    position: 'absolute',
    top: -5,
    end: -5,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countLabel: { fontSize: 10, fontWeight: '700' },
  language: { flexDirection: 'row', alignItems: 'center', gap: 6, height: 44, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1 },
  languageLabel: { fontSize: 14, fontWeight: '600' },
  unitsRule: { width: StyleSheet.hairlineWidth * 2, height: 16, marginHorizontal: 2 },
  unitsLabel: { fontSize: 13, fontWeight: '600' },
});
