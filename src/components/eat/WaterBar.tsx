import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { timeText } from '../../dates';
import { DISPLAY } from '../../fonts';
import { t } from '../../i18n';
import { useJournal } from '../../journal';
import { useProfile } from '../../profile';
import { allowWaterReminders, REMINDERS_SUPPORTED } from '../../reminders';
import { usePalette } from '../../theme';
import {
  addWater,
  ML_PER_FL_OZ,
  quickAmounts,
  reminderAmount,
  reminderTimes,
  updateWater,
  usesFlOz,
  useWaterGoal,
  useWaterSettings,
  waterText,
} from '../../water';
import { Text } from '../ui/Text';
import { foodInk } from './TodayLog';

/**
 * A day's water in two short rows: how much against the goal, and a tap to add a glass or a
 * bottle. The cog opens the goal and the reminders through the day, out of the way until wanted.
 */
export function WaterBar({ date, style }: { date: string; style?: StyleProp<ViewStyle> }) {
  const palette = usePalette();
  const profile = useProfile();
  const us = usesFlOz(profile);
  const water = useJournal().get(date)?.water ?? 0;
  const goal = useWaterGoal();
  const { reminders } = useWaterSettings();
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState<number | null>(null);
  const ink = foodInk(palette);
  const share = Math.min(1, water / goal);

  return (
    <View style={[styles.box, { borderColor: palette.border, backgroundColor: palette.card }, style]}>
      <View style={styles.head}>
        <Ionicons name="water" size={16} color={ink} />
        <Text style={[styles.title, { color: palette.text }]}>{t('Water')}</Text>
        <Text style={[styles.value, { color: palette.text }]}>
          {waterText(water, us)}
          <Text style={[styles.of, { color: palette.textMuted }]}> / {waterText(goal, us)}</Text>
        </Text>
      </View>
      <View style={[styles.track, { backgroundColor: palette.cardPressed }]}>
        <View style={[styles.fill, { backgroundColor: ink, width: `${share * 100}%` }]} />
      </View>
      <View style={styles.row}>
        {quickAmounts(us).map((ml) => (
          <Pressable
            key={ml}
            accessibilityRole="button"
            accessibilityLabel={t('Add {amount} of water', { amount: waterText(ml, us) })}
            onPress={() => {
              addWater(date, ml);
              setLast(ml);
            }}
            style={({ pressed }) => [styles.chip, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.background }]}
          >
            <Text style={[styles.chipLabel, { color: ink }]}>+{waterText(ml, us)}</Text>
          </Pressable>
        ))}
        {water > 0 && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={t('Take off {amount}', { amount: waterText(last ?? quickAmounts(us)[1], us) })}
            onPress={() => {
              addWater(date, -(last ?? quickAmounts(us)[1]));
              setLast(null);
            }}
            hitSlop={4}
            style={styles.icon}
          >
            <Ionicons name="arrow-undo-outline" size={18} color={palette.textMuted} />
          </Pressable>
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('Water goal and reminders')}
          accessibilityState={{ expanded: open }}
          onPress={() => setOpen((o) => !o)}
          hitSlop={4}
          style={styles.icon}
        >
          <Ionicons name={reminders.on ? 'notifications' : open ? 'settings' : 'settings-outline'} size={18} color={reminders.on ? ink : palette.textMuted} />
        </Pressable>
      </View>
      {open && <WaterSettingsPanel us={us} goal={goal} />}
    </View>
  );
}

function WaterSettingsPanel({ us, goal }: { us: boolean; goal: number }) {
  const palette = usePalette();
  const { reminders } = useWaterSettings();
  const [denied, setDenied] = useState(false);
  const ink = foodInk(palette);
  const step = us ? 8 * ML_PER_FL_OZ : 250;
  const amount = reminderAmount(reminders, goal);
  const times = reminderTimes(reminders);
  const setReminders = (change: Partial<typeof reminders>) => updateWater((s) => ({ reminders: { ...s.reminders, ...change } }));

  const turnOn = async () => {
    const allowed = await allowWaterReminders();
    setDenied(!allowed);
    if (allowed) setReminders({ on: true });
  };

  return (
    <View style={[styles.panel, { borderColor: palette.border }]}>
      <Stepper
        label={t('Daily goal')}
        value={waterText(goal, us)}
        onLess={() => updateWater(() => ({ goal: Math.max(step * 2, goal - step) }))}
        onMore={() => updateWater(() => ({ goal: Math.min(6000, goal + step) }))}
      />
      {REMINDERS_SUPPORTED && (
        <>
          <View style={styles.remindHead}>
            <Text style={[styles.remindTitle, { color: palette.text }]}>{t('Reminders')}</Text>
            <Pressable
              accessibilityRole="switch"
              accessibilityState={{ checked: reminders.on }}
              onPress={() => (reminders.on ? setReminders({ on: false }) : turnOn())}
              style={({ pressed }) => [styles.toggle, { borderColor: reminders.on ? ink : palette.border, backgroundColor: pressed ? palette.cardPressed : 'transparent' }]}
            >
              <Text style={[styles.toggleLabel, { color: reminders.on ? ink : palette.text }]}>{reminders.on ? t('On') : t('Turn on')}</Text>
            </Pressable>
          </View>
          <Text style={[styles.note, { color: palette.textMuted }]}>
            {t('{n} a day, {from} to {to}, about {amount} each. Tap “Add” on one to count it.', {
              n: times.length,
              from: timeText(times[0].hour, times[0].minute),
              to: timeText(times[times.length - 1].hour, times[times.length - 1].minute),
              amount: waterText(amount, us),
            })}
          </Text>
          <Stepper label={t('First')} value={timeText(reminders.from, 0)} onLess={() => setReminders({ from: Math.max(5, reminders.from - 1) })} onMore={() => setReminders({ from: Math.min(reminders.to - 1, reminders.from + 1) })} />
          <Stepper label={t('Last')} value={timeText(reminders.to, 0)} onLess={() => setReminders({ to: Math.max(reminders.from + 1, reminders.to - 1) })} onMore={() => setReminders({ to: Math.min(23, reminders.to + 1) })} />
          <Stepper label={t('How many')} value={String(reminders.count)} onLess={() => setReminders({ count: Math.max(1, reminders.count - 1) })} onMore={() => setReminders({ count: Math.min(16, reminders.count + 1) })} />
          <Stepper
            label={t('Each time')}
            value={waterText(amount, us)}
            onLess={() => setReminders({ amount: Math.max(50, amount - (us ? 2 * ML_PER_FL_OZ : 50)) })}
            onMore={() => setReminders({ amount: Math.min(1000, amount + (us ? 2 * ML_PER_FL_OZ : 50)) })}
          />
          {denied && (
            <Pressable accessibilityRole="link" onPress={() => Linking.openSettings().catch(() => {})} style={styles.link}>
              <Text style={[styles.note, { color: palette.text }]}>{t('Notifications are off for Body Atlas. Turn them on in your phone’s settings.')}</Text>
              <Ionicons name="open-outline" size={16} color={palette.text} />
            </Pressable>
          )}
        </>
      )}
    </View>
  );
}

function Stepper({ label, value, onLess, onMore }: { label: string; value: string; onLess: () => void; onMore: () => void }) {
  const palette = usePalette();
  const button = (icon: 'remove' | 'add', onPress: () => void, name: string) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label}: ${name}`}
      onPress={onPress}
      style={({ pressed }) => [styles.step, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : 'transparent' }]}
    >
      <Ionicons name={icon} size={16} color={palette.text} />
    </Pressable>
  );
  return (
    <View style={styles.stepper}>
      <Text style={[styles.stepLabel, { color: palette.textMuted }]}>{label}</Text>
      {button('remove', onLess, t('Less'))}
      <Text style={[styles.stepValue, { color: palette.text }]}>{value}</Text>
      {button('add', onMore, t('More'))}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, gap: 8 },
  head: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  title: { flex: 1, fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  value: { fontSize: 15, fontWeight: '600', fontVariant: ['tabular-nums'] },
  of: { fontSize: 13, fontWeight: '500' },
  track: { height: 6, borderRadius: 3, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  chip: { flex: 1, minHeight: 36, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 4 },
  chipLabel: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  icon: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  panel: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 8, gap: 6 },
  remindHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 },
  remindTitle: { fontFamily: DISPLAY, fontSize: 16, lineHeight: 21 },
  toggle: { minHeight: 32, paddingHorizontal: 12, borderRadius: 8, borderWidth: 1, justifyContent: 'center' },
  toggleLabel: { fontSize: 13, fontWeight: '600' },
  note: { flexShrink: 1, fontSize: 12, lineHeight: 17 },
  stepper: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  stepLabel: { flex: 1, fontSize: 13 },
  step: { width: 32, height: 32, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  stepValue: { minWidth: 72, textAlign: 'center', fontSize: 14, fontWeight: '600', fontVariant: ['tabular-nums'] },
  link: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 40 },
});
