import Ionicons from '@expo/vector-icons/Ionicons';
import { useRef, useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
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
import { usePalette } from '../theme';
import { Text } from './ui/Text';

/** Names shown as examples of each names choice. */
const EXAMPLE_NAMES = ['Barbell Curl', 'Biceps', 'Tennis elbow'];

/**
 * Picks the app's language and, for any but English, whether the names of exercises, muscles,
 * bones, organs and aches follow it or stay in English. The choice applies on "Done": it redraws
 * the whole app. Mount it only while open, so it starts from the current settings each time.
 * During the tutorial (`guide`) it says what each choice does.
 */
export function LanguageMenu({ open, guide = false, onClose }: { open: boolean; guide?: boolean; onClose: () => void }) {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [language, setPendingLanguage] = useState<Language>(getLanguage);
  const [localNames, setLocalNames] = useState(getLocalNames);
  const directed = directionProps();
  const scroll = useRef<ScrollView>(null);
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
          <Text style={[styles.title, { color: palette.text }]}>{t('Language')}</Text>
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
  guide: { flexDirection: 'row', gap: 8, padding: 12, borderRadius: 10 },
  guideText: { flex: 1, fontSize: 14, lineHeight: 20 },
  done: { alignItems: 'center', paddingVertical: 12, borderRadius: 8, overflow: 'hidden', marginTop: 4 },
  doneLabel: { fontSize: 15, fontWeight: '700' },
});
