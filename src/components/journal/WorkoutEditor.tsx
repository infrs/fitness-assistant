import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { memo, useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { getExercise } from '../../data/exercises';
import { formatNumber } from '../../data/format';
import { progressSince, type DayLog, type LoggedSet } from '../../data/journal';
import { isBodyweight, isTimed, repsStart, sessionNumeral, sessionOnDate, usePlan, type PlannedExercise } from '../../data/planner';
import { dateOf, shortDay } from '../../dates';
import { DISPLAY, DISPLAY_BOLD, DISPLAY_ITALIC } from '../../fonts';
import { t, tn } from '../../i18n';
import { getDay, updateDay, useJournal, type StoredDay } from '../../journal';
import { onShell, shellColor, usePalette } from '../../theme';
import { ExerciseThumb } from '../exercises/ExerciseThumb';
import { ExerciseProgress, sessionsOf } from './ExerciseProgress';
import { trainInkOf } from '../plan/ink';
import { inputFont, Text, MAX_TEXT_SCALE } from '../ui/Text';
import { kgOf, shownWeight, unitLabel, useWeightUnit, weightText, type WeightUnit } from '../../weightUnits';

/** A set as it's typed: text, so a half-typed number stays as it is, and whether it's done. */
interface SetDraft {
  kg: string;
  reps: string;
  done: boolean;
}

interface ExerciseDraft {
  id: string;
  sets: SetDraft[];
  /** Added on the day, not from the plan: kept even before a set is ticked. */
  extra: boolean;
  /** Each set's reps are seconds held (a plank, a stretch). */
  seconds: boolean;
  /** Done with the body's own weight: no weight box. */
  bodyweight: boolean;
  /** Switched on the day, so kept even before a set is ticked. */
  touched?: boolean;
}

/** "62.5" from "62,5", and nothing but digits and one point. */
function numberText(text: string, decimal: boolean): string {
  const clean = text.replace(',', '.').replace(decimal ? /[^\d.]/g : /\D/g, '');
  const [whole, ...rest] = clean.split('.');
  return decimal && rest.length ? `${whole}.${rest.join('').slice(0, 2)}` : whole;
}

/**
 * A day's workout, logged in the journal itself: the plan's session for that weekday with its
 * sets laid out, and anything added on the day. Last time's numbers show in each empty box, and
 * ticking a set keeps it, filling an empty box from last time or from the set above. Every tick
 * is saved straight away.
 */
export function WorkoutEditor({ date, journal }: { date: string; journal: Map<string, DayLog> }) {
  const palette = usePalette();
  const plan = usePlan();
  const stored = getDay(date)?.workout;
  // The session picked for the day, else the one on its weekday.
  const picked = stored?.session ? plan.find((s) => s.id === stored.session) : undefined;
  const planned = picked ?? sessionOnDate(plan, dateOf(date));
  const [choosing, setChoosing] = useState(false);
  const name = stored?.name ?? planned?.name ?? 'Workout';
  const trains = stored?.trains ?? planned?.trains ?? '';
  const ink = trainInkOf(palette);
  const unit = useWeightUnit();
  /** Kilograms as a box shows them, and a box's text back in kilograms. */
  const shown = (kg: number | null) => (kg === null ? '' : String(shownWeight(kg, unit)));
  const kgFrom = (text: string) => (text === '' ? null : Math.round(kgOf(Number(text), unit) * 100) / 100);

  const skipped = new Set(stored?.skipped ?? []);
  const plannedHere = (planned?.exercises ?? []).filter((e) => !skipped.has(e.exercise.id));
  /** A day's own exercise, with its sets laid out empty. */
  const extraDraft = (id: string): ExerciseDraft => {
    const kept = stored?.exercises.find((e) => e.id === id);
    const exercise = getExercise(id);
    return {
      id,
      extra: true,
      seconds: kept?.seconds ?? false,
      bodyweight: kept?.bodyweight ?? (exercise ? isBodyweight(exercise) : false),
      sets: Array.from({ length: 3 }, (): SetDraft => ({ kg: '', reps: '', done: false })),
    };
  };

  const [drafts, setDrafts] = useState<ExerciseDraft[]>(() => {
    const logged = new Map((stored?.exercises ?? []).map((e) => [e.id, e]));
    const plannedIds = new Set(plannedHere.map((e) => e.exercise.id));
    /** Sets ticked already, then the rest filled with the plan's numbers, ready to be ticked or changed. */
    const fromPlan = (p: PlannedExercise): ExerciseDraft => {
      const kept = logged.get(p.exercise.id);
      const bodyweight = kept?.bodyweight ?? p.bodyweight ?? isBodyweight(p.exercise);
      const done = (kept?.sets ?? []).map((s): SetDraft => ({ kg: shown(s.kg), reps: String(s.reps), done: true }));
      const reps = repsStart(p.reps);
      const todo = Array.from({ length: Math.max(0, p.sets - done.length) }, (): SetDraft => ({
        kg: bodyweight || p.kg === undefined ? '' : shown(p.kg),
        reps: reps === null ? '' : String(reps),
        done: false,
      }));
      return { id: p.exercise.id, extra: false, seconds: kept?.seconds ?? isTimed(p.reps), bodyweight, sets: [...done, ...(done.length || todo.length ? todo : [{ kg: '', reps: '', done: false }])] };
    };
    const ownDraft = (id: string): ExerciseDraft => {
      const base = extraDraft(id);
      const done = (logged.get(id)?.sets ?? []).map((s): SetDraft => ({ kg: shown(s.kg), reps: String(s.reps), done: true }));
      return done.length ? { ...base, sets: done } : base;
    };
    return [...plannedHere.map(fromPlan), ...(stored?.exercises ?? []).filter((e) => !plannedIds.has(e.id)).map((e) => ownDraft(e.id))];
  });

  // An exercise added from the picker arrives in the journal first; it shows here with empty sets.
  const all: ExerciseDraft[] = [...drafts, ...(stored?.exercises ?? []).filter((e) => !drafts.some((d) => d.id === e.id)).map((e) => extraDraft(e.id))];

  /** Each exercise's last sets logged before this day, found once when the journal changes. */
  const lastSets = useMemo(() => {
    const last = new Map<string, { date: string; sets: LoggedSet[]; seconds: boolean }>();
    for (const day of journal.values()) {
      if (day.date >= date || !day.workout) continue;
      for (const e of day.workout.exercises) {
        const kept = last.get(e.exercise.id);
        if (e.sets.length && (!kept || kept.date < day.date)) last.set(e.exercise.id, { date: day.date, sets: e.sets, seconds: !!e.seconds });
      }
    }
    return last;
  }, [journal, date]);

  const save = (next: ExerciseDraft[], skip: string[] = [...skipped]) => {
    setDrafts(next);
    const exercises = next
      .map((e) => ({
        id: e.id,
        keep: e.extra || e.touched,
        seconds: e.seconds || undefined,
        bodyweight: e.bodyweight || undefined,
        sets: e.sets
          .filter((s) => s.done && Number(s.reps) > 0)
          .map((s): LoggedSet => ({ kg: e.bodyweight ? null : kgFrom(s.kg), reps: Number(s.reps) })),
      }))
      .filter((e) => e.sets.length || e.keep)
      .map(({ keep, ...e }) => e);
    // A session picked for the day stays picked, even before a set is ticked. The sets show here
    // straight away from the drafts; the rest of the journal follows a moment later.
    updateDay(
      date,
      (): Partial<StoredDay> => ({
        workout:
          exercises.length || stored?.session || skip.length
            ? { name, trains, session: stored?.session, exercises, skipped: skip.length ? skip : undefined }
            : undefined,
      }),
      { soon: true },
    );
  };

  /** Takes an exercise off the day; one from the plan is remembered as skipped. */
  const remove = (e: number) => {
    const draft = all[e];
    save(
      all.filter((_, i) => i !== e),
      draft.extra ? [...skipped] : [...skipped, draft.id],
    );
  };

  /** Brings back the plan's exercises taken off the day. */
  const restore = () => {
    updateDay(date, (d) => ({ workout: d.workout ? { ...d.workout, skipped: undefined } : undefined }));
  };

  // The exercises get handlers that stay the same from drawing to drawing, so each draws again
  // only when it changes; they reach the workout as it was last drawn.
  const latest = useRef({ all, save, remove });
  useLayoutEffect(() => {
    latest.current = { all, save, remove };
  });
  const onChange = useCallback<ChangeExercise>((e, change) => {
    const { all: now, save: keep } = latest.current;
    keep(now.map((ex, i) => (i === e ? change(ex) : ex)));
  }, []);
  const onRemove = useCallback((e: number) => latest.current.remove(e), []);

  return (
    <View>
      <View style={styles.head}>
        {trains ? <Text style={[styles.trains, { color: palette.textMuted }]}>{t(trains)}</Text> : null}
        {!planned && !stored && (
          <Text style={[styles.trains, { color: palette.textMuted }]}>{t('Nothing planned. Pick a session from your plan, or add an exercise.')}</Text>
        )}
        {plan.length > 0 && (
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: choosing || !planned }}
            onPress={() => setChoosing((c) => !c)}
            style={styles.choose}
          >
            <Ionicons name="list-outline" size={16} color={ink} />
            <Text style={[styles.textActionLabel, { color: ink }]}>{planned ? t('Use another session from your plan') : t('Use a session from your plan')}</Text>
          </Pressable>
        )}
        {(choosing || (!planned && !stored)) && plan.length > 0 && (
          <View style={styles.sessions}>
            {plan.map((s, i) => {
              const on = s.id === planned?.id;
              return (
                <Pressable
                  key={s.id}
                  accessibilityRole="button"
                  accessibilityState={{ selected: on }}
                  onPress={() => {
                    // The day takes that session; sets already ticked for its exercises are kept.
                    updateDay(date, (d) => ({
                      workout: {
                        name: s.name,
                        trains: s.trains,
                        session: s.id,
                        exercises: (d.workout?.exercises ?? []).filter((e) => e.sets.length && s.exercises.some((p) => p.exercise.id === e.id)),
                        skipped: undefined,
                      },
                    }));
                    setChoosing(false);
                  }}
                  style={[styles.sessionChip, { borderColor: on ? ink : palette.border, backgroundColor: on ? palette.exerciseSoft : palette.card }]}
                >
                  <Text style={[styles.sessionNumeral, { color: ink }]}>{sessionNumeral(i)}</Text>
                  <Text style={[styles.sessionName, { color: palette.text }]} numberOfLines={1}>
                    {t(s.name)}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}
      </View>

      {all.map((draft, e) => (
        <ExerciseCard
          key={draft.id}
          draft={draft}
          index={e}
          date={date}
          last={lastSets.get(draft.id)?.sets}
          lastDate={lastSets.get(draft.id)?.date}
          lastSeconds={lastSets.get(draft.id)?.seconds}
          unit={unit}
          onChange={onChange}
          onRemove={onRemove}
        />
      ))}

      {skipped.size > 0 && (
        <Pressable accessibilityRole="button" onPress={restore} style={[styles.add, { borderColor: palette.border }]}>
          <Ionicons name="arrow-undo-outline" size={17} color={palette.textMuted} />
          <Text style={[styles.textActionLabel, { color: palette.textMuted }]}>
            {skipped.size === 1 ? t('Bring back 1 removed exercise') : t('Bring back {n} removed exercises', { n: skipped.size })}
          </Text>
        </Pressable>
      )}
      <Pressable
        accessibilityRole="button"
        onPress={() => router.push({ pathname: '/train/pick', params: { date } })}
        style={({ pressed }) => [styles.add, { borderColor: palette.border }, pressed && { backgroundColor: palette.cardPressed }]}
      >
        <Ionicons name="add" size={18} color={ink} />
        <Text style={[styles.textActionLabel, { color: ink }]}>{t('Add an exercise to this day')}</Text>
      </Pressable>
    </View>
  );
}

/**
 * An exercise's chart, open under its card. It follows the journal itself, so the cards that aren't
 * charted don't draw again with each set ticked.
 */
function CardChart({ id, date }: { id: string; date: string }) {
  const sessions = sessionsOf(useJournal(), id);
  const palette = usePalette();
  return (
    <View style={styles.cardChart}>
      {sessions.length ? (
        <ExerciseProgress sessions={sessions} date={date} />
      ) : (
        <Text style={[styles.last, { color: palette.textMuted }]}>{t('Tick a set to start its chart.')}</Text>
      )}
    </View>
  );
}

/** Changes one exercise of the day, given what it is now. */
type ChangeExercise = (index: number, change: (exercise: ExerciseDraft) => ExerciseDraft) => void;

/**
 * One exercise of the day: its picture, last time's sets, and a row of boxes for each set. Drawn on
 * its own, so ticking a set or typing a number draws only this exercise, not the whole workout.
 */
const ExerciseCard = memo(function ExerciseCard({
  draft,
  index: e,
  date,
  last,
  lastDate,
  lastSeconds,
  unit,
  onChange,
  onRemove,
}: {
  draft: ExerciseDraft;
  index: number;
  /** The day being logged, which its chart starts on. */
  date: string;
  /** The sets logged the last time before this day. */
  last: LoggedSet[] | undefined;
  /** The day those sets were logged. */
  lastDate: string | undefined;
  /** Whether those sets were seconds held. */
  lastSeconds: boolean | undefined;
  unit: WeightUnit;
  onChange: ChangeExercise;
  onRemove: (index: number) => void;
}) {
  const palette = usePalette();
  const ink = trainInkOf(palette);
  // The chart of every time it was done, under the head: worked out and drawn only once opened.
  const [charted, setCharted] = useState(false);
  const shown = (kg: number | null) => (kg === null ? '' : String(shownWeight(kg, unit)));
  const kgFrom = (text: string) => (text === '' ? null : Math.round(kgOf(Number(text), unit) * 100) / 100);
  const changeExercise = (change: Partial<ExerciseDraft>) => onChange(e, (ex) => ({ ...ex, ...change, touched: true }));
  const changeSet = (s: number, change: Partial<SetDraft>) =>
    onChange(e, (ex) => ({ ...ex, sets: ex.sets.map((set, j) => (j === s ? { ...set, ...change } : set)) }));
  const exercise = getExercise(draft.id);
  if (!exercise) return null;
  const doneSets = draft.sets.filter((s) => s.done && Number(s.reps) > 0).map((s) => ({ kg: kgFrom(s.kg), reps: Number(s.reps) }));
  const progress = doneSets.length ? progressSince(last, doneSets) : null;
  const delta = progress?.kg ?? progress?.reps ?? 0;
  return (
    <View key={draft.id} style={[styles.exercise, { borderColor: palette.border }]}>
      <View style={styles.exerciseHead}>
        <Pressable accessibilityRole="button" onPress={() => router.push({ pathname: '/exercises/[id]', params: { id: draft.id } })}>
          <ExerciseThumb id={draft.id} size={48} />
        </Pressable>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={[styles.name, { color: palette.text }]}>{tn(exercise.name)}</Text>
          {!last && (
            <Text style={[styles.last, { color: palette.textMuted }]}>
              {draft.bodyweight ? t('First time') : t('First time: pick a weight you can lift with good form.')}
            </Text>
          )}
        </View>
        {progress && !progress.first && delta !== 0 && (
          <View style={styles.change}>
            <Ionicons name={delta > 0 ? 'arrow-up' : 'arrow-down'} size={13} color={delta > 0 ? ink : palette.textMuted} />
            <Text style={[styles.changeLabel, { color: delta > 0 ? ink : palette.textMuted }]}>
              {progress.kg !== undefined
                ? `${delta > 0 ? '+' : ''}${weightText(delta, unit)}`
                : t(draft.seconds ? '{n} s' : '{n} reps', { n: `${delta > 0 ? '+' : ''}${delta}` })}
            </Text>
          </View>
        )}
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: charted }}
          accessibilityLabel={t('Progress chart: {exercise}', { exercise: tn(exercise.name) })}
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
      {charted && <CardChart id={draft.id} date={date} />}

      <View style={styles.modes}>
        <Toggle
          options={[
            { on: !draft.bodyweight, label: unitLabel(unit) },
            { on: draft.bodyweight, label: t('Body weight') },
          ]}
          onPick={(n) => changeExercise({ bodyweight: n === 1 })}
        />
        <Toggle
          options={[
            { on: !draft.seconds, label: t('Reps') },
            { on: draft.seconds, label: t('Seconds') },
          ]}
          onPick={(n) => changeExercise({ seconds: n === 1 })}
        />
      </View>
      <View style={styles.setHead}>
        <Text style={[styles.setHeadLabel, styles.setNo, { color: palette.textMuted }]}>{t('Set')}</Text>
        {/* Beside each set number, that set from the last log of this exercise, to beat or match. */}
        {last && lastDate && (
          <View style={styles.lastColumn}>
            <Text style={[styles.lastDate, { color: palette.textMuted }]} numberOfLines={1}>
              {shortDay(dateOf(lastDate))}
            </Text>
            <Text style={[styles.setHeadLabel, { color: palette.textMuted }]} numberOfLines={1}>
              {t('Last time')}
            </Text>
          </View>
        )}
        {!draft.bodyweight && <Text style={[styles.setHeadLabel, styles.box, { color: palette.textMuted }]}>{unitLabel(unit)}</Text>}
        <Text style={[styles.setHeadLabel, styles.box, { color: palette.textMuted }]}>{t(draft.seconds ? 'Seconds' : 'Reps')}</Text>
        <View style={styles.check} />
      </View>
      {draft.sets.map((set, s) => {
        // What an empty box shows and takes when ticked: last time's set, else the set above.
        const above = s > 0 && draft.sets[s - 1].done ? draft.sets[s - 1] : undefined;
        const lastSet = last?.[Math.min(s, last.length - 1)];
        const before: LoggedSet | undefined =
          lastSet ?? (above && Number(above.reps) > 0 ? { kg: kgFrom(above.kg), reps: Number(above.reps) } : undefined);
        const kgHint = before?.kg == null ? '–' : formatNumber(shownWeight(before.kg, unit));
        const repsHint = before ? String(before.reps) : '–';
        const boxStyle = [styles.input, styles.box, { color: palette.text, borderColor: palette.border, backgroundColor: palette.card, fontFamily: inputFont('600') }];
        return (
          <View key={s} style={[styles.setRow, set.done && { backgroundColor: palette.exerciseSoft }]}>
            <Text style={[styles.setNumber, styles.setNo, { color: palette.text }]}>{s + 1}</Text>
            {last && lastDate && (
              <Text style={[styles.lastColumn, styles.lastCell, { color: last[s] ? palette.text : palette.textMuted }]} numberOfLines={1} adjustsFontSizeToFit>
                {last[s]
                  ? last[s].kg === null
                    ? lastSeconds
                      ? t('{n} s', { n: last[s].reps })
                      : String(last[s].reps)
                    : `${formatNumber(shownWeight(last[s].kg!, unit))} × ${lastSeconds ? t('{n} s', { n: last[s].reps }) : last[s].reps}`
                  : '–'}
              </Text>
            )}
            {!draft.bodyweight && (
            <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
              value={set.kg}
              onChangeText={(text) => changeSet(s, { kg: numberText(text, true) })}
              keyboardType="decimal-pad"
              maxLength={5}
              placeholder={kgHint}
              placeholderTextColor={palette.textMuted}
              selectTextOnFocus
              accessibilityLabel={t('Set {n}, weight in {unit}', { n: s + 1, unit: unitLabel(unit) })}
              style={boxStyle}
            />
            )}
            <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
              value={set.reps}
              onChangeText={(text) => changeSet(s, { reps: numberText(text, false) })}
              keyboardType="number-pad"
              maxLength={3}
              placeholder={repsHint}
              placeholderTextColor={palette.textMuted}
              selectTextOnFocus
              accessibilityLabel={t(draft.seconds ? 'Set {n}, seconds' : 'Set {n}, reps', { n: s + 1 })}
              style={boxStyle}
            />
            <Pressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: set.done }}
              accessibilityLabel={t('Set {n} done', { n: s + 1 })}
              onPress={() =>
                changeSet(
                  s,
                  set.done
                    ? { done: false }
                    : {
                        done: true,
                        // An empty box takes the number shown in it.
                        kg: set.kg || (before?.kg != null ? shown(before.kg) : ''),
                        reps: set.reps || (before ? String(before.reps) : ''),
                      },
                )
              }
              style={[
                styles.check,
                styles.checkBox,
                { borderColor: set.done ? ink : palette.border, backgroundColor: set.done ? shellColor(palette, 'exercise') : palette.card },
              ]}
            >
              <Ionicons name="checkmark" size={20} color={set.done ? onShell(palette) : palette.border} />
            </Pressable>
          </View>
        );
      })}
      <View style={styles.setActions}>
        <Pressable
          accessibilityRole="button"
          onPress={() => onChange(e, (ex) => ({ ...ex, sets: [...ex.sets, { kg: '', reps: '', done: false }] }))}
          style={styles.textAction}
        >
          <Ionicons name="add" size={18} color={ink} />
          <Text style={[styles.textActionLabel, { color: ink }]}>{t('Add a set')}</Text>
        </Pressable>
        {draft.sets.length > 1 ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => onChange(e, (ex) => ({ ...ex, sets: ex.sets.slice(0, -1) }))}
            style={styles.textAction}
          >
            <Ionicons name="remove" size={18} color={palette.textMuted} />
            <Text style={[styles.textActionLabel, { color: palette.textMuted }]}>{t('Remove a set')}</Text>
          </Pressable>
        ) : null}
        {draft.sets.some((set) => !set.done) && (
          <Pressable
            accessibilityRole="button"
            onPress={() =>
              onChange(e, (ex) => {
                  // Each set takes what's in its boxes, or what an empty box shows.
                  let above: SetDraft | undefined;
                  const sets = ex.sets.map((set, j) => {
                    const lastSet = last?.[Math.min(j, last.length - 1)];
                    const next: SetDraft = set.done
                      ? set
                      : {
                          done: true,
                          kg: set.kg || (lastSet?.kg != null ? shown(lastSet.kg) : (above?.kg ?? '')),
                          reps: set.reps || (lastSet ? String(lastSet.reps) : (above?.reps ?? '')),
                        };
                    above = next;
                    return next;
                  });
                  return { ...ex, sets };
                })
            }
            style={styles.textAction}
          >
            <Ionicons name="checkmark-done" size={18} color={ink} />
            <Text style={[styles.textActionLabel, { color: ink }]}>{t('All sets done')}</Text>
          </Pressable>
        )}
        <RemoveButton onRemove={() => onRemove(e)} />
      </View>
    </View>
  );
});

/** Two choices side by side, the chosen one filled. */
function Toggle({ options, onPick }: { options: { on: boolean; label: string }[]; onPick: (index: number) => void }) {
  const palette = usePalette();
  const ink = trainInkOf(palette);
  return (
    <View style={[styles.toggle, { borderColor: palette.border }]}>
      {options.map((o, n) => (
        <Pressable
          key={o.label}
          accessibilityRole="radio"
          accessibilityState={{ checked: o.on }}
          onPress={() => !o.on && onPick(n)}
          style={[styles.toggleOption, o.on && { backgroundColor: palette.exerciseSoft }, n > 0 && { borderStartWidth: 1, borderColor: palette.border }]}
        >
          <Text style={[styles.toggleLabel, { color: o.on ? ink : palette.textMuted }]}>{o.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

/** Takes an exercise off the day, on a second tap. */
function RemoveButton({ onRemove }: { onRemove: () => void }) {
  const palette = usePalette();
  const [sure, setSure] = useState(false);
  const ink = trainInkOf(palette);
  return (
    <Pressable accessibilityRole="button" onPress={() => (sure ? onRemove() : setSure(true))} style={styles.textAction}>
      <Ionicons name="trash-outline" size={16} color={sure ? ink : palette.textMuted} />
      <Text style={[styles.textActionLabel, { color: sure ? ink : palette.textMuted }]}>{sure ? t('Tap again to remove') : t('Remove exercise')}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  head: { paddingHorizontal: 14, paddingTop: 0, paddingBottom: 12, gap: 2, minHeight: 40 },
  choose: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 40, marginTop: 4, alignSelf: 'flex-start' },
  sessions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 4 },
  sessionChip: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 40, paddingHorizontal: 10, borderRadius: 8, borderWidth: 1, maxWidth: '100%' },
  sessionNumeral: { fontFamily: DISPLAY_ITALIC, fontSize: 15 },
  sessionName: { fontFamily: DISPLAY, fontSize: 15, flexShrink: 1 },
  title: { fontFamily: DISPLAY_BOLD, fontSize: 22, lineHeight: 28 },
  trains: { fontFamily: DISPLAY_ITALIC, fontSize: 15, lineHeight: 20 },
  exercise: { borderTopWidth: StyleSheet.hairlineWidth, paddingTop: 10 },
  exerciseHead: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 12, paddingBottom: 6 },
  name: { fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  last: { fontSize: 13, lineHeight: 18, fontVariant: ['tabular-nums'] },
  lastColumn: { width: 76, alignItems: 'center' },
  lastDate: { fontSize: 11, lineHeight: 14, textAlign: 'center', fontVariant: ['tabular-nums'] },
  lastCell: { fontSize: 13, fontWeight: '600', textAlign: 'center', fontVariant: ['tabular-nums'] },
  change: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  chartButton: { width: 40, height: 40, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  cardChart: { paddingHorizontal: 12, paddingBottom: 10 },
  changeLabel: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  modes: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 12, paddingBottom: 6 },
  toggle: { flexDirection: 'row', height: 36, borderWidth: 1, borderRadius: 8, overflow: 'hidden' },
  toggleOption: { paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
  toggleLabel: { fontSize: 13, fontWeight: '600' },
  setHead: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingVertical: 4 },
  setHeadLabel: { fontSize: 12, fontWeight: '600', textAlign: 'center' },
  setNo: { width: 28 },
  // Shares the row evenly; on the web a text box otherwise keeps its own width.
  box: { flex: 1, flexBasis: 0, minWidth: 0 },
  check: { width: 48 },
  setRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 12, paddingVertical: 4 },
  setNumber: { fontSize: 15, fontWeight: '600', textAlign: 'center', fontVariant: ['tabular-nums'] },
  input: { height: 44, borderWidth: 1, borderRadius: 8, textAlign: 'center', fontSize: 16 },
  checkBox: { height: 44, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  setActions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', paddingHorizontal: 8, paddingBottom: 2 },
  textAction: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 44, paddingHorizontal: 4 },
  textActionLabel: { fontSize: 14, fontWeight: '600' },
  add: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, minHeight: 48, borderTopWidth: StyleSheet.hairlineWidth },
});
