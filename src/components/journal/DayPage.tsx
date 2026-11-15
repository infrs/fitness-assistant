import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { dayReport, kcalOf, MEALS, totalsOf } from '../../data/foodBenefits';
import { formatNumber } from '../../data/format';
import { isSkippedDay, sessionOnDate, toggleSkippedDay, usePlan, usePlanner } from '../../data/planner';
import { dayKey, progressOf, type DayLog, type LoggedExercise, type LoggedSet } from '../../data/journal';
import { dateOf, dayTitle } from '../../dates';
import { CAPTION, DISPLAY, DISPLAY_BOLD, DISPLAY_ITALIC } from '../../fonts';
import { dirIcon, listSeparator, t, tn } from '../../i18n';
import { readableOnWhite, shellColor, usePalette, type Palette } from '../../theme';
import { foodInk, NO_FOODS } from '../eat/TodayLog';
import { WaterBar } from '../eat/WaterBar';
import { useBurnPerson, useFoodUnit, useProfileSelect } from '../../profile';
import { dayText, shareText } from '../../shareText';
import { usesFlOz, waterText } from '../../water';
import { ExerciseThumb } from '../exercises/ExerciseThumb';
import { PlateFrame } from '../ui/PlateFrame';
import { inputFont, Text, MAX_TEXT_SCALE } from '../ui/Text';
import { useTourTarget } from '../../tour';
import { WorkoutEditor } from './WorkoutEditor';
import { getDay, updateDay } from '../../journal';
import { kgOf, shownWeight, unitLabel, useWeightUnit, weightText, type WeightUnit } from '../../weightUnits';
import { burnedOn } from '../../data/burn';
import { CardioLog, minutesText } from './CardioLog';
import { ExerciseProgress, sessionsOf } from './ExerciseProgress';

export const trainInk = (palette: Palette) => (palette.dark ? shellColor(palette, 'exercise') : readableOnWhite(palette.exercise));

/** The journal's own sepia, for a day's note and its mark on the calendar. */
export const noteInk = (palette: Palette) => (palette.dark ? shellColor(palette, 'anatomy') : readableOnWhite(palette.anatomy));

export type DayPart = 'training' | 'food' | 'note';

/**
 * A day of the journal as a page: its date and body weight, then the training and the food in two
 * framed blocks, crimson and green, so the two never run together. Each block is shut to one line
 * until it's opened, and only one is open at a time. `open` and `onToggle` let the journal's
 * calendar follow; without them the page keeps track itself.
 */
export function DayPage({
  date,
  log,
  journal,
  open: openProp,
  onToggle,
  tour = false,
}: {
  date: string;
  log: DayLog | undefined;
  journal: Map<string, DayLog>;
  open?: DayPart | null;
  onToggle?: (part: DayPart) => void;
  /** Marks its weight, training and food for the journal's tour. */
  tour?: boolean;
}) {
  const palette = usePalette();
  const unit = useWeightUnit();
  const [own, setOwn] = useState<DayPart | null>(null);
  const open = openProp !== undefined ? openProp : own;
  const toggle = onToggle ?? ((part: DayPart) => setOwn((o) => (o === part ? null : part)));
  const past = date <= dayKey(new Date());
  const plan = usePlan();
  const skippedDay = isSkippedDay(dateOf(date), usePlanner());
  const stored = getDay(date)?.workout;
  const planned = stored?.session ? plan.find((s) => s.id === stored.session) : sessionOnDate(plan, dateOf(date));
  const workout = log?.workout;
  const foods = log?.foods ?? NO_FOODS;
  const count = (n: number) => (n === 1 ? t('1 exercise') : t('{n} exercises', { n }));
  const us = useProfileSelect(usesFlOz);
  const foodUnit = useFoodUnit();
  const weightTarget = useTourTarget(tour ? 'journal.weight' : undefined);
  const trainingTarget = useTourTarget(tour ? 'journal.training' : undefined);
  const foodTarget = useTourTarget(tour ? 'journal.food' : undefined);
  const noteTarget = useTourTarget(tour ? 'journal.note' : undefined);

  // About what the workout burned, at the weight logged by then (see data/burn.ts).
  const burnPerson = useBurnPerson();
  const cardio = log?.cardio ?? [];
  const burned = workout || cardio.length ? burnedOn(journal, date, burnPerson) : undefined;
  const trainingLine = workout || cardio.length
    ? [
        workout ? t(workout.name) : null,
        workout ? count(workout.exercises.length) : null,
        ...cardio.map((c) => `${t(c.activity.name)} ${minutesText(c.minutes)}`),
        burned !== undefined ? t('about {kcal} kcal burned', { kcal: formatNumber(Math.round(burned / 10) * 10) }) : null,
      ]
        .filter(Boolean)
        .join(' · ')
    : planned
      ? past
        ? t('{session}, not logged yet', { session: t(planned.name) })
        : t('Planned: {list}', { list: t(planned.name) })
      : skippedDay
        ? t('Skipped. The plan moved on a day.')
        : t('Rest day');
  const water = log?.water ? t('{amount} water', { amount: waterText(log.water, us) }) : null;
  const foodLine = foods.length
    ? [
        t('{kcal} kcal', {
          kcal: formatNumber(Math.round(totalsOf(foods).kcal)),
        }),
        t('{g} g protein', { g: Math.round(totalsOf(foods).protein) }),
        water,
      ]
        .filter(Boolean)
        .join(' · ')
    : (water ?? t('Nothing logged this day.'));

  return (
    <View style={styles.page}>
      {/* The day's name has the row to itself, with Share at its end, so it never breaks mid-word;
          the body weight goes on the line under it. */}
      <View style={styles.head}>
        <Text style={[styles.date, { color: palette.text }]}>{dayTitle(dateOf(date))}</Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t('Share this day')}
          onPress={() => shareText(dayText(date, log, { unit, foodUnit, flOz: us }), dayTitle(dateOf(date)))}
          style={({ pressed }) => [styles.shareButton, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card }]}
        >
          <Ionicons name="share-social-outline" size={18} color={palette.text} />
        </Pressable>
      </View>
      {past ? (
        <View ref={weightTarget} collapsable={false} style={styles.weightRow}>
          <WeightInput key={`${date}-${unit}`} date={date} kg={log?.bodyWeight} />
        </View>
      ) : null}
      <PlateFrame section="exercise">
        <View ref={trainingTarget} collapsable={false}>
          <PartHead title={t('Training')} line={trainingLine} color={trainInk(palette)} open={open === 'training'} onPress={() => toggle('training')} />
        </View>
        {/* Up to today the day's workout is logged right here; a day to come shows what's planned. */}
        {/* First, where a missed day is noticed: under the day's heading, before its sets. */}
        {open === 'training' && !workout && (planned || skippedDay) ? <SkipDay date={date} skipped={skippedDay} /> : null}
        {open === 'training' &&
          (past ? (
            <>
              <WorkoutEditor key={`${date}-${unit}-${stored?.session ?? ''}-${stored?.skipped?.length ?? 0}-${skippedDay}`} date={date} journal={journal} />
              <CardioLog key={date} date={date} log={log} journal={journal} />
            </>
          ) : (
            <Training date={date} log={log} journal={journal} />
          ))}
      </PlateFrame>
      <PlateFrame section="food">
        <View ref={foodTarget} collapsable={false}>
          <PartHead title={t('Food')} line={foodLine} color={foodInk(palette)} open={open === 'food'} onPress={() => toggle('food')} />
        </View>
        {open === 'food' && <Food date={date} log={log} />}
      </PlateFrame>
      <PlateFrame section="anatomy">
        <View ref={noteTarget} collapsable={false}>
          <PartHead
            title={t('Notes')}
            line={log?.note ? log.note.trim().split('\n')[0] : t('No notes for this day.')}
            color={log?.note ? palette.text : palette.textMuted}
            open={open === 'note'}
            onPress={() => toggle('note')}
          />
        </View>
        {open === 'note' && <NoteInput key={date} date={date} note={log?.note} />}
      </PlateFrame>
    </View>
  );
}

/** The day's note, written in place: how it went, how you slept, anything to remember. */
function NoteInput({ date, note }: { date: string; note: string | undefined }) {
  const palette = usePalette();
  const [text, setText] = useState(note ?? '');
  return (
    <View style={styles.noteBox}>
      <TextInput
        maxFontSizeMultiplier={MAX_TEXT_SCALE}
        value={text}
        onChangeText={(value) => {
          const clean = value.slice(0, NOTE_MAX);
          setText(clean);
          updateDay(date, () => ({ note: clean.trim() ? clean : undefined }), { soon: true });
        }}
        multiline
        textAlignVertical="top"
        placeholder={t('How did the day go? How you slept, how you felt, anything to remember.')}
        placeholderTextColor={palette.textMuted}
        accessibilityLabel={t('Note for the day')}
        style={[styles.noteInput, { color: palette.text, borderColor: palette.border, backgroundColor: palette.background, fontFamily: inputFont('400') }]}
      />
    </View>
  );
}

const NOTE_MAX = 2000;

/** A block's one line: its name and what's in it, and a chevron to open or shut it. */
function PartHead({ title, line, color, open, onPress }: { title: string; line: string; color: string; open: boolean; onPress: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: open }}
      onPress={onPress}
      style={({ pressed }) => [styles.partHead, pressed && { backgroundColor: palette.cardPressed }]}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.blockTitle, { color: palette.text }]}>{title}</Text>
        <Text style={[styles.meta, { color }]} numberOfLines={1}>
          {line}
        </Text>
      </View>
      <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={palette.textMuted} />
    </Pressable>
  );
}

/** The day's body weight, typed in place; empty for a day not weighed. */
function WeightInput({ date, kg }: { date: string; kg: number | undefined }) {
  const palette = usePalette();
  const unit = useWeightUnit();
  const [text, setText] = useState(kg === undefined ? '' : String(shownWeight(kg, unit)));
  return (
    <View style={[styles.weight, styles.weightBox, { borderColor: palette.border, backgroundColor: palette.card }]}>
      <Ionicons name="scale-outline" size={16} color={palette.textMuted} />
      <Text style={[styles.weightLabel, { color: palette.textMuted }]}>{t('Weight')}</Text>
      <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
        value={text}
        onChangeText={(value) => {
          const clean = value
            .replace(',', '.')
            .replace(/[^\d.]/g, '')
            .slice(0, 5);
          setText(clean);
          const n = Number(clean);
          updateDay(
            date,
            () => ({
              bodyWeight: clean && n > 0 ? Math.round(kgOf(n, unit) * 100) / 100 : undefined,
            }),
            { soon: true },
          );
        }}
        keyboardType="decimal-pad"
        placeholder="–"
        placeholderTextColor={palette.textMuted}
        accessibilityLabel={t('Body weight in {unit}', {
          unit: unitLabel(unit),
        })}
        style={[styles.weightInput, { color: palette.text, fontFamily: inputFont('600') }]}
      />
      <Text style={[styles.weightLabel, { color: palette.textMuted }]}>{unitLabel(unit)}</Text>
    </View>
  );
}

/**
 * Skips a planned day that won't be trained (or takes the skip back): the day turns into a rest day
 * and its session, with the rest of the plan after it, moves a day later, so a missed day doesn't
 * leave the plan out of order.
 */
function SkipDay({ date, skipped }: { date: string; skipped: boolean }) {
  const palette = usePalette();
  return (
    <View style={styles.skip}>
      <Text style={[styles.skipNote, { color: palette.textMuted }]}>
        {skipped
          ? t('This session and the rest of your plan moved one day later.')
          : t('Missed it? Skip the day and this session, with the rest of your plan, moves one day later.')}
      </Text>
      <Pressable
        accessibilityRole="button"
        onPress={() => toggleSkippedDay(dateOf(date))}
        style={({ pressed }) => [styles.skipButton, { borderColor: palette.border }, pressed && { backgroundColor: palette.cardPressed }]}
      >
        <Ionicons name={skipped ? 'arrow-undo-outline' : 'play-skip-forward-outline'} size={17} color={palette.text} />
        <Text style={[styles.skipLabel, { color: palette.text }]}>{skipped ? t('Undo skip') : t('Skip this day')}</Text>
      </Pressable>
    </View>
  );
}

function Training({ date, log, journal }: { date: string; log: DayLog | undefined; journal: Map<string, DayLog> }) {
  const palette = usePalette();
  const unit = useWeightUnit();
  const workout = log?.workout;
  const ink = trainInk(palette);
  // A day to come shows the plan's session for it.
  const planned = sessionOnDate(usePlan(), dateOf(date));
  void unit;
  return (
    <>
      <View style={styles.blockHead}>
        {workout ? null : planned ? (
          <>
            <Text style={[styles.blockTitle, { color: palette.text }]}>{t(planned.name)}</Text>
            <Text style={[styles.meta, { color: ink }]}>
              {t('Planned: {list}', {
                list: planned.exercises.map((e) => `${tn(e.exercise.name)} ${e.sets}×${e.reps}`).join(listSeparator()),
              })}
            </Text>
          </>
        ) : (
          <Text style={[styles.quiet, { color: palette.textMuted }]}>{t('Rest day. Nothing planned.')}</Text>
        )}
      </View>
      {workout?.exercises
        .filter((done) => done.sets.length)
        .map((done) => (
          <ExerciseLine key={done.exercise.id} date={date} done={done} journal={journal} />
        ))}
    </>
  );
}

/** "24 kg × 12, 11, 10", or "12, 11, 10 reps" without weights. */
function setsText(sets: LoggedSet[], unit: WeightUnit, seconds = false): string {
  const reps = sets.map((s) => (seconds ? t('{n} s', { n: s.reps }) : s.reps)).join(', ');
  if (seconds) return sets[0]?.kg ? t('{weight} × {reps}', { weight: weightText(sets[0].kg, unit), reps }) : reps;
  const kg = sets[0]?.kg;
  return kg ? t('{weight} × {reps}', { weight: weightText(kg, unit), reps }) : t('{reps} reps', { reps });
}

/**
 * An exercise done: its picture, name and sets, and how it moved since the last time; beside it, a
 * button that opens its chart of every time it was done under it.
 */
function ExerciseLine({ date, done, journal }: { date: string; done: LoggedExercise; journal: Map<string, DayLog> }) {
  const palette = usePalette();
  const unit = useWeightUnit();
  // The chart is worked out and drawn only once it's opened, so a day opens as fast as before.
  const [charted, setCharted] = useState(false);
  const progress = useMemo(() => progressOf(journal, date, done), [journal, date, done]);
  const ink = trainInk(palette);
  const up = (progress.kg ?? progress.reps ?? 0) > 0;
  const down = (progress.kg ?? progress.reps ?? 0) < 0;
  const change = progress.first
    ? t('First time')
    : progress.kg !== undefined
      ? `${progress.kg > 0 ? '+' : ''}${weightText(progress.kg, unit)}`
      : progress.reps
        ? t('{n} reps', {
            n: `${progress.reps > 0 ? '+' : ''}${progress.reps}`,
          })
        : t('Same');
  return (
    <View style={[styles.lineBox, { borderColor: palette.border, backgroundColor: palette.card }]}>
      <View style={styles.lineRow}>
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            router.push({
              pathname: '/exercises/[id]',
              params: { id: done.exercise.id },
            })
          }
          style={({ pressed }) => [styles.line, pressed && { backgroundColor: palette.cardPressed }]}
        >
          <ExerciseThumb id={done.exercise.id} size={52} />
          <View style={{ flex: 1, gap: 3 }}>
            <Text style={[styles.name, { color: palette.text }]} numberOfLines={2}>
              {tn(done.exercise.name)}
            </Text>
            <Text style={[styles.sets, { color: palette.textMuted }]}>{setsText(done.sets, unit, done.seconds)}</Text>
          </View>
          <View style={styles.change}>
            {(up || down) && <Ionicons name={up ? 'arrow-up' : 'arrow-down'} size={13} color={up ? ink : palette.textMuted} />}
            <Text style={[styles.changeLabel, { color: up ? ink : palette.textMuted }]}>{change}</Text>
          </View>
        </Pressable>
        {/* The exercise's chart, opened under it. */}
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: charted }}
          accessibilityLabel={t('Progress chart: {exercise}', { exercise: tn(done.exercise.name) })}
          onPress={() => setCharted((on) => !on)}
          hitSlop={4}
          style={({ pressed }) => [
            styles.chartButton,
            { borderColor: charted ? ink : palette.border, backgroundColor: charted ? palette.exerciseSoft : pressed ? palette.cardPressed : palette.background },
          ]}
        >
          <Ionicons name="stats-chart" size={16} color={charted ? ink : palette.textMuted} />
        </Pressable>
      </View>
      {charted && (
        <View style={styles.lineChart}>
          <ExerciseProgress sessions={sessionsOf(journal, done.exercise.id)} date={date} />
        </View>
      )}
    </View>
  );
}

function Food({ date, log }: { date: string; log: DayLog | undefined }) {
  const palette = usePalette();
  const foods = log?.foods ?? NO_FOODS;
  const totals = totalsOf(foods);
  const fed = useMemo(() => dayReport(foods), [foods]);
  const ink = foodInk(palette);
  return (
    <>
      <View style={styles.blockHead}>
        {foods.length ? (
          <>
            <Text style={[styles.meta, { color: ink }]}>
              {[
                t('{g} g protein', { g: Math.round(totals.protein) }),
                t('{g} g carbs', { g: Math.round(totals.carbs) }),
                t('{g} g fat', { g: Math.round(totals.fat) }),
              ].join(' · ')}
            </Text>
          </>
        ) : null}
      </View>
      {date <= dayKey(new Date()) && (
        <View style={styles.water}>
          <WaterBar date={date} />
        </View>
      )}
      {MEALS.map((meal) => {
        const eaten = foods.filter((f) => f.meal === meal.value);
        if (!eaten.length) return null;
        return (
          <View key={meal.value} style={[styles.meal, { borderColor: palette.border }]}>
            <View style={styles.mealHead}>
              <Text style={[styles.mealName, { color: palette.text }]}>{t(meal.label)}</Text>
              <Text style={[styles.mealKcal, { color: palette.textMuted }]}>
                {formatNumber(Math.round(eaten.reduce((n, e) => n + kcalOf(e), 0)))} {t('kcal')}
              </Text>
            </View>
            <Text style={[styles.mealFoods, { color: palette.textMuted }]}>{eaten.map((e) => tn(e.food.name)).join(listSeparator())}</Text>
          </View>
        );
      })}
      {date <= dayKey(new Date()) && (
        <BlockAction icon="add" label={t('Add food')} color={ink} onPress={() => router.push({ pathname: '/eat/add', params: { date } })} />
      )}
      {fed.length > 0 && (
        <Pressable
          accessibilityRole="link"
          onPress={() => router.navigate({ pathname: '/eat', params: { date, show: 'fed' } })}
          style={({ pressed }) => [
            styles.fedLink,
            {
              borderColor: palette.border,
              backgroundColor: pressed ? palette.cardPressed : palette.foodSoft,
            },
          ]}
        >
          <Text style={[styles.fedLine, { color: palette.text }]} numberOfLines={2}>
            <Text style={{ fontWeight: '600', color: ink }}>{t('What it fed')}: </Text>
            {fed
              .slice(0, 4)
              .map((a) => t(a.area.label))
              .join(listSeparator())}
          </Text>
          <Ionicons name={dirIcon('arrow-forward')} size={18} color={ink} />
        </Pressable>
      )}
    </>
  );
}

/** A quiet action at the foot of a block, under a hairline. */
function BlockAction({ icon, label, color, onPress }: { icon: 'add' | 'create-outline'; label: string; color: string; onPress: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.action, { borderColor: palette.border }, pressed && { backgroundColor: palette.cardPressed }]}
    >
      <Ionicons name={icon} size={18} color={color} />
      <Text style={[styles.actionLabel, { color }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  page: { gap: 14 },
  noteBox: { paddingHorizontal: 14, paddingBottom: 14 },
  noteInput: {
    minHeight: 110,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingTop: 10,
    paddingBottom: 10,
    fontSize: 16,
    lineHeight: 22,
    outlineWidth: 0,
  },
  water: { paddingHorizontal: 14, paddingBottom: 12 },
  partHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  fedLink: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  fedLine: { flex: 1, fontSize: 14, lineHeight: 20 },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    minHeight: 48,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  actionLabel: { fontSize: 14, fontWeight: '600' },
  // The weight box keeps its place at the end, however long the day's name is: the name wraps instead.
  head: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  // Just under the day's name, closer to it than the blocks below are.
  weightRow: { alignSelf: 'flex-start', marginTop: -6 },
  date: {
    flex: 1,
    minWidth: 0,
    fontFamily: DISPLAY,
    fontSize: 26,
    lineHeight: 32,
  },
  weight: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  shareButton: { flexShrink: 0, width: 40, height: 40, borderWidth: 1, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  weightBox: {
    flexShrink: 0,
    height: 40,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
  },
  weightInput: {
    width: 50,
    minWidth: 0,
    fontSize: 15,
    textAlign: 'center',
    outlineWidth: 0,
  },
  weightLabel: {
    fontSize: 14,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  blockHead: {
    paddingHorizontal: 14,
    paddingTop: 12,
    paddingBottom: 12,
    gap: 3,
  },
  foodHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8,
  },
  kcalTotal: {
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  blockTitle: { fontFamily: DISPLAY_BOLD, fontSize: 22, lineHeight: 28 },
  meta: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    letterSpacing: 0.2,
    fontVariant: ['tabular-nums'],
  },
  quiet: { fontFamily: DISPLAY_ITALIC, fontSize: 16, lineHeight: 22 },
  skip: { gap: 8, paddingHorizontal: 14, paddingTop: 2, paddingBottom: 12 },
  skipNote: { fontSize: 13, lineHeight: 18 },
  skipButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    alignSelf: 'flex-start',
    minHeight: 44,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  skipLabel: { fontSize: 14, fontWeight: '600' },
  lineBox: { borderTopWidth: StyleSheet.hairlineWidth },
  lineRow: { flexDirection: 'row', alignItems: 'center' },
  line: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingStart: 12,
    paddingEnd: 8,
    paddingVertical: 10,
  },
  chartButton: { width: 40, height: 40, marginEnd: 10, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  lineChart: { paddingHorizontal: 12, paddingBottom: 12 },
  name: { fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  sets: { fontSize: 14, lineHeight: 19, fontVariant: ['tabular-nums'] },
  change: { flexDirection: 'row', alignItems: 'center', gap: 3, maxWidth: 92 },
  changeLabel: {
    fontSize: 13,
    lineHeight: 17,
    fontWeight: '600',
    textAlign: 'right',
    fontVariant: ['tabular-nums'],
  },
  meal: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    gap: 2,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  mealHead: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    gap: 8,
  },
  mealName: { fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  mealKcal: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  mealFoods: { fontSize: 14, lineHeight: 20 },
  fed: {
    paddingHorizontal: 14,
    paddingTop: 10,
    paddingBottom: 12,
    gap: 6,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  fedCaption: { ...CAPTION, fontSize: 14, lineHeight: 19 },
  fedArea: { gap: 2 },
  fedRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  dot: { width: 7, height: 7, borderRadius: 3.5 },
  fedAreaName: { fontFamily: DISPLAY, fontSize: 16, lineHeight: 21 },
  fedNutrient: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    paddingStart: 15,
  },
  fedFrom: { fontWeight: '400' },
});
