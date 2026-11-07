import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { cardioKcal, restingPerMinute, weightOn } from '../../data/burn';
import {
  activeMinutes,
  CARDIO,
  CARDIO_MINUTES,
  levelOf,
  WEEKLY_ACTIVE_MINUTES,
  type CardioActivity,
  type CardioLevel,
} from '../../data/cardio';
import { formatNumber } from '../../data/format';
import { dayKey, weekdayOf, type CardioDone, type DayLog } from '../../data/journal';
import { dateOf } from '../../dates';
import { DISPLAY } from '../../fonts';
import { t } from '../../i18n';
import { updateDay } from '../../journal';
import { useBurnPerson, useProfile } from '../../profile';
import { onShell, shellColor, usePalette } from '../../theme';
import { ExerciseThumb } from '../exercises/ExerciseThumb';
import { trainInkOf } from '../plan/ink';
import { inputFont, MAX_TEXT_SCALE, Text } from '../ui/Text';

const KM_PER_MILE = 1.609344;
const PRESET_MINUTES = [10, 15, 20, 30, 45, 60, 90];

const oneDecimal = (n: number) => String(Math.round(n * 10) / 10);

/** "9.7 km/h" or "6 mph", "100 W", "100–120 a minute": what a level means, when it says. */
export function levelDetail(level: CardioLevel, us: boolean): string | null {
  if (level.kmh !== undefined) {
    const speed = (kmh: number) => oneDecimal(us ? kmh / KM_PER_MILE : kmh);
    const text = Array.isArray(level.kmh) ? `${speed(level.kmh[0])}–${speed(level.kmh[1])}` : speed(level.kmh);
    return `${text} ${us ? 'mph' : 'km/h'}`;
  }
  if (level.watts) return `${level.watts} W`;
  if (level.perMinute) return t('{from}–{to} skips a minute', { from: level.perMinute[0], to: level.perMinute[1] });
  return null;
}

/** "Moderate · 9.7 km/h". */
export function levelText(level: CardioLevel, us: boolean): string {
  return [t(level.effort), levelDetail(level, us)].filter(Boolean).join(' · ');
}

/** "30 min", or "1 h 30 min". */
export function minutesText(minutes: number): string {
  if (minutes < 60) return t('{n} min', { n: minutes });
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? t('{h} h {m} min', { h, m }) : t('{h} h', { h });
}

/** An activity's picture on the 3D body, or its icon in the same frame. */
function CardioThumb({ activity, size = 48 }: { activity: CardioActivity; size?: number }) {
  const palette = usePalette();
  if (activity.picture) return <ExerciseThumb id={activity.picture} size={size} />;
  return (
    <View style={[styles.iconThumb, { width: size, height: size, borderColor: palette.border, backgroundColor: palette.card }]}>
      <Ionicons name={activity.icon} size={size * 0.46} color={trainInkOf(palette)} />
    </View>
  );
}

/**
 * A day's cardio: each session with how hard, how long and about what it burned, and a way to add
 * one. What it burned is worked out from the person's own resting rate (see data/burn.ts).
 */
export function CardioLog({ date, log, journal }: { date: string; log: DayLog | undefined; journal: Map<string, DayLog> }) {
  const palette = usePalette();
  const ink = trainInkOf(palette);
  const us = useProfile().units === 'us';
  const person = useBurnPerson();
  const perMinute = restingPerMinute(person, weightOn(journal, date, person.kg));
  const sessions = log?.cardio ?? [];
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState<number | null>(null);

  // Active minutes in the week of this day, Monday to Sunday, toward the WHO's 150.
  const week = useMemo(() => {
    const day = dateOf(date);
    const monday = new Date(day.getFullYear(), day.getMonth(), day.getDate() - weekdayOf(day));
    let total = 0;
    for (let i = 0; i < 7; i++) {
      const key = dayKey(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i));
      for (const c of journal.get(key)?.cardio ?? []) total += activeMinutes(levelOf(c.activity, c.level).met, c.minutes);
    }
    return Math.round(total);
  }, [journal, date]);

  const save = (next: CardioDone[]) =>
    updateDay(date, () => ({
      cardio: next.length ? next.map((c) => ({ id: c.activity.id, level: c.level, minutes: c.minutes })) : undefined,
    }));

  return (
    <View style={[styles.box, { borderColor: palette.border }]}>
      <View style={styles.head}>
        <Text style={[styles.title, { color: palette.text }]}>{t('Cardio')}</Text>
        <Text style={[styles.week, { color: week >= WEEKLY_ACTIVE_MINUTES ? ink : palette.textMuted }]}>
          {t('This week: {n} of {goal} active minutes', { n: week, goal: WEEKLY_ACTIVE_MINUTES })}
        </Text>
      </View>

      {sessions.map((done, i) =>
        editing === i ? (
          <CardioForm
            key={i}
            activity={done.activity}
            level={done.level}
            minutes={done.minutes}
            perMinute={perMinute}
            us={us}
            submitLabel={t('Done')}
            onSubmit={(level, minutes) => {
              save(sessions.map((c, j) => (j === i ? { ...c, level, minutes } : c)));
              setEditing(null);
            }}
            onRemove={() => {
              save(sessions.filter((_, j) => j !== i));
              setEditing(null);
            }}
            onCancel={() => setEditing(null)}
          />
        ) : (
          <Pressable
            key={i}
            accessibilityRole="button"
            accessibilityHint={t('Change or remove it')}
            onPress={() => {
              setEditing(i);
              setAdding(false);
            }}
            style={({ pressed }) => [styles.session, { borderColor: palette.border }, pressed && { backgroundColor: palette.cardPressed }]}
          >
            <CardioThumb activity={done.activity} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[styles.name, { color: palette.text }]} numberOfLines={1}>
                {t(done.activity.name)}
              </Text>
              <Text style={[styles.detail, { color: palette.textMuted }]}>
                {minutesText(done.minutes)} · {levelText(levelOf(done.activity, done.level), us)}
              </Text>
            </View>
            <Text style={[styles.kcal, { color: ink }]}>{t('{kcal} kcal', { kcal: formatNumber(Math.round(cardioKcal(done, perMinute))) })}</Text>
          </Pressable>
        ),
      )}

      {adding ? (
        <CardioPicker
          perMinute={perMinute}
          us={us}
          onAdd={(activity, level, minutes) => {
            save([...sessions, { activity, level, minutes }]);
            setAdding(false);
          }}
          onCancel={() => setAdding(false)}
        />
      ) : (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setAdding(true);
            setEditing(null);
          }}
          style={({ pressed }) => [styles.add, { borderColor: palette.border }, pressed && { backgroundColor: palette.cardPressed }]}
        >
          <Ionicons name="add" size={18} color={ink} />
          <Text style={[styles.actionLabel, { color: ink }]}>{t('Add cardio')}</Text>
        </Pressable>
      )}
    </View>
  );
}

/** Every activity to pick from, then how hard and how long. */
function CardioPicker({
  perMinute,
  us,
  onAdd,
  onCancel,
}: {
  perMinute: number;
  us: boolean;
  onAdd: (activity: CardioActivity, level: number, minutes: number) => void;
  onCancel: () => void;
}) {
  const palette = usePalette();
  const ink = trainInkOf(palette);
  const [picked, setPicked] = useState<CardioActivity | null>(null);
  if (picked) {
    return (
      <CardioForm
        activity={picked}
        level={picked.start}
        minutes={picked.minutes}
        perMinute={perMinute}
        us={us}
        submitLabel={t('Add')}
        onSubmit={(level, minutes) => onAdd(picked, level, minutes)}
        onCancel={() => setPicked(null)}
      />
    );
  }
  return (
    <View style={[styles.form, { borderColor: palette.border }]}>
      <Text style={[styles.label, { color: palette.textMuted }]}>{t('What did you do?')}</Text>
      <View style={styles.grid}>
        {CARDIO.map((activity) => (
          <Pressable
            key={activity.id}
            accessibilityRole="button"
            onPress={() => setPicked(activity)}
            style={({ pressed }) => [styles.activity, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
          >
            <Ionicons name={activity.icon} size={18} color={ink} />
            <Text style={[styles.activityName, { color: palette.text }]} numberOfLines={2}>
              {t(activity.name)}
            </Text>
          </Pressable>
        ))}
      </View>
      <Pressable accessibilityRole="button" onPress={onCancel} style={styles.textAction}>
        <Text style={[styles.actionLabel, { color: palette.textMuted }]}>{t('Cancel')}</Text>
      </Pressable>
    </View>
  );
}

/** How hard and how long, with what that burns worked out as it changes. */
function CardioForm({
  activity,
  level: startLevel,
  minutes: startMinutes,
  perMinute,
  us,
  submitLabel,
  onSubmit,
  onRemove,
  onCancel,
}: {
  activity: CardioActivity;
  level: number;
  minutes: number;
  perMinute: number;
  us: boolean;
  submitLabel: string;
  onSubmit: (level: number, minutes: number) => void;
  onRemove?: () => void;
  onCancel: () => void;
}) {
  const palette = usePalette();
  const ink = trainInkOf(palette);
  const [level, setLevel] = useState(startLevel);
  const [text, setText] = useState(String(startMinutes));
  const [sure, setSure] = useState(false);
  const minutes = Math.round(Number(text));
  const valid = minutes >= CARDIO_MINUTES.min && minutes <= CARDIO_MINUTES.max;
  const kcal = valid ? cardioKcal({ activity, level, minutes }, perMinute) : 0;

  return (
    <View style={[styles.form, { borderColor: palette.border, backgroundColor: palette.exerciseSoft }]}>
      <View style={styles.formHead}>
        <CardioThumb activity={activity} size={44} />
        <Text style={[styles.name, { flex: 1, color: palette.text }]}>{t(activity.name)}</Text>
      </View>

      {activity.levels.length > 1 && (
        <>
          <Text style={[styles.label, { color: palette.textMuted }]}>{t('How hard')}</Text>
          <View style={styles.chips}>
            {activity.levels.map((l, i) => {
              const on = i === level;
              return (
                <Pressable
                  key={i}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: on }}
                  onPress={() => setLevel(i)}
                  style={[styles.chip, { borderColor: on ? ink : palette.border, backgroundColor: on ? palette.card : palette.background }]}
                >
                  <Text style={[styles.chipLabel, { color: on ? ink : palette.text }]}>{t(l.effort)}</Text>
                  {levelDetail(l, us) && <Text style={[styles.chipDetail, { color: palette.textMuted }]}>{levelDetail(l, us)}</Text>}
                </Pressable>
              );
            })}
          </View>
        </>
      )}

      <Text style={[styles.label, { color: palette.textMuted }]}>{t('How long')}</Text>
      <View style={styles.chips}>
        {PRESET_MINUTES.map((m) => {
          const on = m === minutes;
          return (
            <Pressable
              key={m}
              accessibilityRole="radio"
              accessibilityState={{ checked: on }}
              onPress={() => setText(String(m))}
              style={[styles.minuteChip, { borderColor: on ? ink : palette.border, backgroundColor: on ? palette.card : palette.background }]}
            >
              <Text style={[styles.chipLabel, { color: on ? ink : palette.text }]}>{m}</Text>
            </Pressable>
          );
        })}
        <View style={[styles.minutesBox, { borderColor: palette.border, backgroundColor: palette.card }]}>
          <TextInput
            maxFontSizeMultiplier={MAX_TEXT_SCALE}
            value={text}
            onChangeText={(value) => setText(value.replace(/\D/g, '').slice(0, 3))}
            keyboardType="number-pad"
            selectTextOnFocus
            accessibilityLabel={t('Minutes')}
            style={[styles.minutesInput, { color: palette.text, fontFamily: inputFont('600') }]}
          />
          <Text style={[styles.chipDetail, { color: palette.textMuted }]}>{t('min')}</Text>
        </View>
      </View>

      <Text style={[styles.estimate, { color: palette.text }]}>
        {valid ? t('About {kcal} kcal burned', { kcal: formatNumber(Math.round(kcal)) }) : t('Between {min} and {max} minutes.', CARDIO_MINUTES)}
      </Text>

      <View style={styles.formActions}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !valid }}
          disabled={!valid}
          onPress={() => onSubmit(level, minutes)}
          style={({ pressed }) => [styles.submit, { backgroundColor: shellColor(palette, 'exercise'), opacity: !valid ? 0.4 : pressed ? 0.88 : 1 }]}
        >
          <Text style={[styles.submitLabel, { color: onShell(palette) }]}>{submitLabel}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" onPress={onCancel} style={styles.textAction}>
          <Text style={[styles.actionLabel, { color: palette.textMuted }]}>{t('Cancel')}</Text>
        </Pressable>
        <View style={{ flex: 1 }} />
        {onRemove && (
          <Pressable accessibilityRole="button" onPress={() => (sure ? onRemove() : setSure(true))} style={styles.textAction}>
            <Ionicons name="trash-outline" size={16} color={sure ? ink : palette.textMuted} />
            <Text style={[styles.actionLabel, { color: sure ? ink : palette.textMuted }]}>{sure ? t('Tap again to remove') : t('Remove')}</Text>
          </Pressable>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderTopWidth: StyleSheet.hairlineWidth },
  head: { paddingHorizontal: 14, paddingTop: 12, paddingBottom: 8, gap: 2 },
  title: { fontFamily: DISPLAY, fontSize: 19, lineHeight: 24 },
  week: { fontSize: 13, lineHeight: 18, fontWeight: '600', fontVariant: ['tabular-nums'] },
  session: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, paddingVertical: 8, borderTopWidth: StyleSheet.hairlineWidth },
  iconThumb: { borderWidth: 1, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  name: { fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  detail: { fontSize: 13, lineHeight: 18, fontVariant: ['tabular-nums'] },
  kcal: { fontSize: 14, fontWeight: '700', fontVariant: ['tabular-nums'] },
  add: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, minHeight: 48, borderTopWidth: StyleSheet.hairlineWidth },
  actionLabel: { fontSize: 14, fontWeight: '600' },
  textAction: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, paddingHorizontal: 6 },
  form: { borderTopWidth: StyleSheet.hairlineWidth, paddingHorizontal: 12, paddingTop: 10, paddingBottom: 4, gap: 8 },
  formHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 0.4, textTransform: 'uppercase' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  activity: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    minHeight: 44,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
    flexBasis: '47%',
    flexGrow: 1,
  },
  activityName: { flexShrink: 1, fontSize: 14, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  chip: { minHeight: 44, paddingHorizontal: 10, paddingVertical: 4, borderRadius: 8, borderWidth: 1, justifyContent: 'center' },
  minuteChip: { minWidth: 44, minHeight: 40, paddingHorizontal: 8, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  chipLabel: { fontSize: 14, fontWeight: '600', fontVariant: ['tabular-nums'] },
  chipDetail: { fontSize: 12, fontVariant: ['tabular-nums'] },
  minutesBox: { flexDirection: 'row', alignItems: 'center', gap: 4, height: 40, paddingHorizontal: 8, borderRadius: 8, borderWidth: 1 },
  minutesInput: { width: 40, fontSize: 15, textAlign: 'center', outlineWidth: 0, padding: 0 },
  estimate: { fontSize: 15, fontWeight: '700', fontVariant: ['tabular-nums'], marginTop: 2 },
  formActions: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  submit: { minHeight: 44, paddingHorizontal: 20, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  submitLabel: { fontSize: 15, fontWeight: '700' },
});
