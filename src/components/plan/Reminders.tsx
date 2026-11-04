import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { updatePlanner, usePlanner } from '../../data/planner';
import { timeText } from '../../dates';
import { DISPLAY } from '../../fonts';
import { t } from '../../i18n';
import { allowReminders, REMINDERS_SUPPORTED } from '../../reminders';
import { onShell, shellColor, usePalette } from '../../theme';
import { Text } from '../ui/Text';
import { trainInkOf } from './ink';

const MINUTES = [0, 15, 30, 45];

/**
 * Offers a reminder on each training day: first whether you'd like one and when, and only then
 * the phone's question about notifications. Once on, it says when, and can be changed or stopped.
 */
export function Reminders() {
  const palette = usePalette();
  const { reminders } = usePlanner();
  const [picking, setPicking] = useState(false);
  const [hour, setHour] = useState(reminders?.hour ?? 18);
  const [minute, setMinute] = useState(reminders?.minute ?? 0);
  const [denied, setDenied] = useState(false);
  const ink = trainInkOf(palette);
  if (!REMINDERS_SUPPORTED) return null;
  const on = !!reminders?.on;

  const turnOn = async () => {
    const allowed = await allowReminders();
    if (!allowed) return setDenied(true);
    setDenied(false);
    updatePlanner(() => ({ reminders: { on: true, hour, minute } }));
    setPicking(false);
  };

  return (
    <View style={[styles.box, { borderColor: palette.border, backgroundColor: palette.card }]}>
      <View style={styles.head}>
        <Ionicons name={on ? 'notifications' : 'notifications-outline'} size={20} color={ink} />
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={[styles.title, { color: palette.text }]}>{t('Workout reminders')}</Text>
          <Text style={[styles.body, { color: palette.textMuted }]}>
            {on
              ? t('On your training days at {time}.', { time: timeText(reminders!.hour, reminders!.minute) })
              : t('Want a reminder on the days you train?')}
          </Text>
        </View>
      </View>

      {picking && (
        <View style={{ gap: 10 }}>
          <Text style={[styles.body, { color: palette.text }]}>{t('Remind me at')}</Text>
          <View style={styles.timeRow}>
            <Pressable accessibilityRole="button" accessibilityLabel={t('Earlier')} onPress={() => setHour((h) => (h + 23) % 24)} style={[styles.step, { borderColor: palette.border }]}>
              <Ionicons name="remove" size={20} color={palette.text} />
            </Pressable>
            <Text style={[styles.time, { color: palette.text }]}>{timeText(hour, minute)}</Text>
            <Pressable accessibilityRole="button" accessibilityLabel={t('Later')} onPress={() => setHour((h) => (h + 1) % 24)} style={[styles.step, { borderColor: palette.border }]}>
              <Ionicons name="add" size={20} color={palette.text} />
            </Pressable>
          </View>
          <View style={styles.minutes}>
            {MINUTES.map((m) => (
              <Pressable
                key={m}
                accessibilityRole="button"
                accessibilityState={{ selected: m === minute }}
                onPress={() => setMinute(m)}
                style={[styles.minute, { borderColor: m === minute ? ink : palette.border, backgroundColor: m === minute ? palette.exerciseSoft : palette.card }]}
              >
                <Text style={[styles.minuteLabel, { color: m === minute ? ink : palette.text }]}>:{String(m).padStart(2, '0')}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={[styles.note, { color: palette.textMuted }]}>{t('Next, your phone asks whether Body Atlas may send notifications. They stay on this phone and only say it’s time to train.')}</Text>
        </View>
      )}

      {denied && (
        <Pressable accessibilityRole="link" onPress={() => Linking.openSettings().catch(() => {})} style={styles.link}>
          <Text style={[styles.note, { color: palette.text }]}>{t('Notifications are off for Body Atlas. Turn them on in your phone’s settings.')}</Text>
          <Ionicons name="open-outline" size={16} color={palette.text} />
        </Pressable>
      )}

      <View style={styles.actions}>
        {picking ? (
          <Pressable accessibilityRole="button" onPress={turnOn} style={({ pressed }) => [styles.primary, { backgroundColor: shellColor(palette, 'exercise'), opacity: pressed ? 0.88 : 1 }]}>
            <Text style={[styles.primaryLabel, { color: onShell(palette) }]}>{on ? t('Save the time') : t('Turn on reminders')}</Text>
          </Pressable>
        ) : (
          <Pressable
            accessibilityRole="button"
            onPress={() => setPicking(true)}
            style={({ pressed }) => [styles.secondary, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
          >
            <Text style={[styles.secondaryLabel, { color: palette.text }]}>{on ? t('Change the time') : t('Remind me')}</Text>
          </Pressable>
        )}
        {on && !picking && (
          <Pressable
            accessibilityRole="button"
            onPress={() => updatePlanner((s) => ({ reminders: { ...(s.reminders ?? { hour, minute }), on: false } }))}
            style={styles.off}
          >
            <Text style={[styles.secondaryLabel, { color: palette.textMuted }]}>{t('Turn off')}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: 1, borderRadius: 10, padding: 14, gap: 12 },
  head: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
  title: { fontFamily: DISPLAY, fontSize: 19, lineHeight: 24 },
  body: { fontSize: 14, lineHeight: 20 },
  note: { flexShrink: 1, fontSize: 13, lineHeight: 18 },
  timeRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  step: { width: 48, height: 48, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  time: { flex: 1, textAlign: 'center', fontSize: 24, fontWeight: '600', fontVariant: ['tabular-nums'] },
  minutes: { flexDirection: 'row', gap: 8 },
  minute: { flex: 1, minHeight: 40, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  minuteLabel: { fontSize: 14, fontWeight: '600', fontVariant: ['tabular-nums'] },
  link: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44 },
  actions: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  primary: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 48, borderRadius: 8 },
  primaryLabel: { fontSize: 15, fontWeight: '600' },
  secondary: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 48, borderRadius: 8, borderWidth: 1 },
  secondaryLabel: { fontSize: 15, fontWeight: '600' },
  off: { minHeight: 48, justifyContent: 'center', paddingHorizontal: 8 },
});
