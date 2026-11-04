import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { sampleJournal } from '../../data/journal';
import { DISPLAY } from '../../fonts';
import { t } from '../../i18n';
import { exportJournal, importJournal, storedOf, useJournal } from '../../journal';
import { pickFile, saveFile } from '../../journalFile';
import { TEST_TOOLS } from '../../support/config';
import { usePalette } from '../../theme';
import { Text } from '../ui/Text';

/**
 * Where the journal lives, and how to take it to another phone: save it to a file (Drive, Files,
 * an email to yourself) and read the file back there. Reading a file adds its days; a day kept on
 * both takes the copy changed last.
 */
export function Backup() {
  const palette = usePalette();
  const journal = useJournal();
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const save = async () => {
    setBusy(true);
    setNote(null);
    try {
      const file = exportJournal();
      const shared = await saveFile(file.name, file.text, t('Save your journal'));
      setNote(shared ? t('Saved {n} days to {file}.', { n: file.days, file: file.name }) : t('This phone can’t share files.'));
    } catch {
      setNote(t('The file couldn’t be saved. Try again.'));
    } finally {
      setBusy(false);
    }
  };

  const read = async () => {
    setBusy(true);
    setNote(null);
    try {
      const text = await pickFile();
      if (text === null) return;
      const result = importJournal(text);
      if (!result.ok) {
        setNote(
          result.reason === 'tooNew'
            ? t('This file is from a newer version of Body Atlas. Update the app, then read it again.')
            : t('That file isn’t a Body Atlas journal.'),
        );
      } else {
        setNote(
          [
            t('Added {added} days and updated {replaced}. {kept} were already up to date.', {
              added: result.added,
              replaced: result.replaced,
              kept: result.kept,
            }),
            result.meals ? t('Added {n} saved meals.', { n: result.meals }) : '',
            result.plan ? t('Your training plan came over too.') : '',
          ]
            .filter(Boolean)
            .join(' '),
        );
      }
    } catch {
      setNote(t('The file couldn’t be read. Try again.'));
    } finally {
      setBusy(false);
    }
  };

  return (
    <View style={[styles.box, { borderColor: palette.border, backgroundColor: palette.card }]}>
      <Text style={[styles.title, { color: palette.text }]}>{t('Your journal stays on this phone')}</Text>
      <Text style={[styles.body, { color: palette.textMuted }]}>
        {journal.size
          ? journal.size === 1
            ? t('1 day is kept here, with no account. Your phone’s own backup carries it to a new phone; or save it to a file and read it on any phone.')
            : t('{n} days are kept here, with no account. Your phone’s own backup carries them to a new phone; or save them to a file and read it on any phone.', { n: journal.size })
          : t('Nothing is logged yet. What you log is kept here, with no account, and can be saved to a file for another phone.')}
      </Text>
      <View style={styles.buttons}>
        <Button icon="share-outline" label={t('Save to a file')} disabled={busy || !journal.size} onPress={save} />
        <Button icon="document-outline" label={t('Read a file')} disabled={busy} onPress={read} />
      </View>
      {note && <Text style={[styles.note, { color: palette.text }]}>{note}</Text>}
      {/* For testers: five weeks of sample days, to try the journal with something in it. */}
      {TEST_TOOLS && !journal.size && (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            const sample = [...sampleJournal(new Date()).values()].map((d) => storedOf(d, 1));
            importJournal(JSON.stringify({ kind: 'journal', version: 1, days: sample }));
          }}
          style={styles.test}
        >
          <Ionicons name="flask-outline" size={16} color={palette.textMuted} />
          <Text style={[styles.testLabel, { color: palette.textMuted }]}>{t('Test: fill with sample days')}</Text>
        </Pressable>
      )}
    </View>
  );
}

function Button({ icon, label, disabled, onPress }: { icon: 'share-outline' | 'document-outline'; label: string; disabled: boolean; onPress: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card, opacity: disabled ? 0.45 : 1 },
      ]}
    >
      <Ionicons name={icon} size={18} color={palette.text} />
      <Text style={[styles.buttonLabel, { color: palette.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: 1, borderRadius: 10, padding: 14, gap: 10, marginTop: 8 },
  title: { fontFamily: DISPLAY, fontSize: 20, lineHeight: 26 },
  body: { fontSize: 14, lineHeight: 20 },
  buttons: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  button: { flexGrow: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, minHeight: 44, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1 },
  buttonLabel: { fontSize: 14, fontWeight: '600' },
  note: { fontSize: 14, lineHeight: 20 },
  test: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 40 },
  testLabel: { fontSize: 13, fontWeight: '600' },
});
