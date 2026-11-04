import Ionicons from '@expo/vector-icons/Ionicons';
import { useRef, useState, type ReactNode } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, useWindowDimensions, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CAPTION, DISPLAY } from '../fonts';
import {
  directionProps,
  getLanguage,
  getLocalNames,
  LANGUAGE_NAMES,
  LANGUAGES,
  nameIn,
  setLanguage,
  t,
  type Language,
} from '../i18n';
import {
  foodUnitOf,
  heightUnitOf,
  setFoodUnit,
  setHeightUnit,
  setSex,
  setUnits,
  useProfile,
  type FoodUnit,
  type HeightUnit,
  type Units,
} from '../profile';
import type { Sex } from '../data/macros';
import { usePalette } from '../theme';
import { Segmented } from './ui/Segmented';
import { Text } from './ui/Text';

/** Names shown as examples of each names choice. */
const EXAMPLE_NAMES = ['Barbell Curl', 'Biceps', 'Tennis elbow'];

/**
 * The app's settings: its language and, for any but English, whether the names of exercises,
 * muscles, bones, organs and aches follow it or stay in English; then the units and the sex the
 * whole app uses. The language applies on "Done", since it redraws the whole app; the units and
 * sex straight away. Mount it only while open, so it starts from the current settings each time.
 * During the tutorial (`guide`) it says what each choice does.
 */
export function LanguageMenu({ open, guide = false, onClose }: { open: boolean; guide?: boolean; onClose: () => void }) {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [language, setPendingLanguage] = useState<Language>(getLanguage);
  const [localNames, setLocalNames] = useState(getLocalNames);
  const directed = directionProps();
  const scroll = useRef<ScrollViewInstance>(null);
  /** Whether the names choice was showing, so the tutorial can scroll to it as it appears. */
  const namesShown = useRef(language !== 'en');

  const done = () => {
    onClose();
    if (language !== getLanguage() || localNames !== getLocalNames()) setLanguage(language, localNames);
  };

  return (
    <Modal visible={open} transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View {...directed} style={[directed.style, { flex: 1 }]}>
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel={t('Close')} />
        <View
          style={[
            styles.card,
            {
              top: insets.top + 64,
              // On a short screen the options scroll, so "Done" stays in view.
              maxHeight: height - insets.top - 64 - insets.bottom - 16,
              backgroundColor: palette.background,
              borderColor: palette.border,
            },
          ]}
        >
          <Text style={[styles.title, { color: palette.text }]}>{t('Settings')}</Text>
          <ScrollView
            ref={scroll}
            style={styles.scroll}
            contentContainerStyle={styles.scrollContent}
            onContentSizeChange={() => {
              const shown = language !== 'en';
              if (guide && shown && !namesShown.current) scroll.current?.scrollToEnd({ animated: true });
              namesShown.current = shown;
            }}
          >
            <Text style={[styles.label, { color: palette.textMuted }]}>{t('Language')}</Text>
            {guide && <GuideNote text={t('Pick the language for the whole app. You can change it here any time.')} />}
            <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
              {LANGUAGES.map((value, i) => (
                <Option
                  key={value}
                  label={LANGUAGE_NAMES[value]}
                  selected={language === value}
                  first={i === 0}
                  onPress={() => setPendingLanguage(value)}
                />
              ))}
            </View>

            {language === 'en' && guide && (
              <GuideNote
                text={t(
                  'Pick any other language and you can also choose whether the names of muscles, bones and exercises follow it or stay in English.',
                )}
              />
            )}

            {language !== 'en' && (
              <>
                <Text style={[styles.label, { color: palette.textMuted }]}>{t('Names of exercises, muscles, bones and aches')}</Text>
                {guide && (
                  <GuideNote
                    text={t(
                      'Keep these names in English, the way most trainers and doctors know them, or have them follow the language. The examples under each choice show the difference.',
                    )}
                  />
                )}
                <View
                  style={[
                    styles.list,
                    { backgroundColor: palette.card, borderColor: palette.border },
                    // Outlined while the tutorial points it out.
                    guide && { borderWidth: 2, borderColor: palette.exercise },
                  ]}
                >
                  <Option
                    label={t('Keep in English')}
                    example={EXAMPLE_NAMES.join(' · ')}
                    selected={!localNames}
                    first
                    onPress={() => setLocalNames(false)}
                  />
                  <Option
                    label={t('Follow the language')}
                    example={EXAMPLE_NAMES.map((name) => nameIn(language, name)).join(' · ')}
                    selected={localNames}
                    onPress={() => setLocalNames(true)}
                  />
                </View>
                <Text style={[styles.note, { color: palette.textMuted }]}>
                  {t('Descriptions, exercise instructions and food names are translated either way.')}
                </Text>
              </>
            )}

            <UnitsAndSex guide={guide} />
          </ScrollView>

          <Pressable
            onPress={done}
            accessibilityRole="button"
            style={({ pressed }) => [styles.done, { backgroundColor: palette.exercise, opacity: pressed ? 0.85 : 1 }]}
          >
            <Text style={[styles.doneLabel, { color: palette.onAccent }]}>{t('Done')}</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const WEIGHT_OPTIONS = [
  { value: 'metric', label: 'kg' },
  { value: 'us', label: 'lb' },
] as const satisfies readonly { value: Units; label: string }[];

const HEIGHT_OPTIONS = [
  { value: 'cm', label: 'cm' },
  { value: 'ftin', label: 'ft · in' },
] as const satisfies readonly { value: HeightUnit; label: string }[];

const FOOD_OPTIONS = [
  { value: 'g', label: 'g' },
  { value: 'oz', label: 'oz' },
] as const satisfies readonly { value: FoodUnit; label: string }[];

const SEX_OPTIONS = [
  { value: 'female', label: 'Female' },
  { value: 'male', label: 'Male' },
] as const satisfies readonly { value: Sex; label: string }[];

/** The units and the sex, used by the calculator, the tracker, the food pages and the journal. */
function UnitsAndSex({ guide }: { guide: boolean }) {
  const palette = usePalette();
  const profile = useProfile();
  const translated = <T extends string>(options: readonly { value: T; label: string }[]) =>
    options.map((option) => ({ ...option, label: t(option.label) }));
  return (
    <>
      <Text style={[styles.label, { color: palette.textMuted }]}>{t('Units')}</Text>
      {guide && <GuideNote text={t('The units the whole app uses: in the journal, the food tracker, the food pages and the calculator.')} />}
      <View style={[styles.list, styles.units, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <UnitRow label={t('Body weight')}>
          <Segmented options={translated(WEIGHT_OPTIONS)} value={profile.units} color={palette.exercise} onChange={setUnits} />
        </UnitRow>
        <UnitRow label={t('Height')}>
          <Segmented options={translated(HEIGHT_OPTIONS)} value={heightUnitOf(profile)} color={palette.exercise} onChange={setHeightUnit} />
        </UnitRow>
        <UnitRow label={t('Food')}>
          <Segmented options={translated(FOOD_OPTIONS)} value={foodUnitOf(profile)} color={palette.exercise} onChange={setFoodUnit} />
        </UnitRow>
      </View>

      <Text style={[styles.label, { color: palette.textMuted }]}>{t('Sex')}</Text>
      <Segmented options={translated(SEX_OPTIONS)} value={profile.sex} color={palette.exercise} onChange={setSex} />
      <Text style={[styles.note, { color: palette.textMuted }]}>
        {t('Your daily needs of calories, vitamins and minerals depend on it, and on your age in the calculator.')}
      </Text>
    </>
  );
}

function UnitRow({ label, children }: { label: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={styles.unitRow}>
      <Text style={[styles.unitLabel, { color: palette.text }]} numberOfLines={1}>
        {label}
      </Text>
      <View style={styles.unitChoice}>{children}</View>
    </View>
  );
}

/** What a part of the menu is for, while the tutorial runs. */
function GuideNote({ text }: { text: string }) {
  const palette = usePalette();
  return (
    <View style={[styles.guide, { backgroundColor: palette.exerciseSoft }]}>
      <Ionicons name="information-circle" size={18} color={palette.exercise} style={{ marginTop: 1 }} />
      <Text style={[styles.guideText, { color: palette.text }]}>{text}</Text>
    </View>
  );
}

function Option({
  label,
  example,
  selected,
  first = false,
  onPress,
}: {
  label: string;
  /** What names look like with this choice. */
  example?: string;
  selected: boolean;
  first?: boolean;
  onPress: () => void;
}) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      style={({ pressed }) => [
        styles.option,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
        pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.optionLabel, { color: palette.text }]}>{label}</Text>
        {example && <Text style={[styles.example, { color: palette.textMuted }]}>{example}</Text>}
      </View>
      <Ionicons
        name={selected ? 'radio-button-on' : 'radio-button-off'}
        size={22}
        color={selected ? palette.exercise : palette.textMuted}
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: 'rgba(0, 0, 0, 0.35)' },
  card: {
    position: 'absolute',
    start: 16,
    end: 16,
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    padding: 16,
    gap: 10,
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.18)',
  },
  title: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30 },
  scroll: { flexShrink: 1 },
  scrollContent: { gap: 10 },
  label: { ...CAPTION, marginTop: 6 },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12 },
  optionLabel: { fontSize: 16, fontWeight: '600' },
  example: { fontSize: 13 },
  note: { fontSize: 12, lineHeight: 17 },
  units: { paddingVertical: 4 },
  unitRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 6 },
  unitLabel: { flex: 1, fontSize: 16, fontWeight: '600' },
  unitChoice: { width: 150 },
  guide: { flexDirection: 'row', gap: 8, padding: 12, borderRadius: 10 },
  guideText: { flex: 1, fontSize: 14, lineHeight: 20 },
  done: { alignItems: 'center', paddingVertical: 12, borderRadius: 8, overflow: 'hidden', marginTop: 4 },
  doneLabel: { fontSize: 15, fontWeight: '700' },
});
