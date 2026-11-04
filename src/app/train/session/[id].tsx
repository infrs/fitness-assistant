import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ExerciseThumb } from '../../../components/exercises/ExerciseThumb';
import { trainInkOf } from '../../../components/plan/ink';
import { Chip } from '../../../components/ui/Chip';
import { inputFont, Text } from '../../../components/ui/Text';
import { getExercise } from '../../../data/exercises';
import { isTimed, removeSession, updateSession, usePlanner, type StoredSession } from '../../../data/planner';
import { kgOf, shownWeight, unitLabel, useWeightUnit } from '../../../weightUnits';
import { weekdayName } from '../../../dates';
import { CAPTION, DISPLAY } from '../../../fonts';
import { t, tn } from '../../../i18n';
import { usePalette } from '../../../theme';

/**
 * One session of the plan, all of it the person's to change: its name, its day, and its exercises
 * with their sets and reps, in any order. Every change is kept as it's made.
 */
export default function EditSession() {
  const palette = usePalette();
  const { id } = useLocalSearchParams<{ id: string }>();
  const session = usePlanner().sessions.find((s) => s.id === id);
  const [deleting, setDeleting] = useState(false);
  const unit = useWeightUnit();
  if (!session) return null;

  const change = (c: (s: StoredSession) => Partial<StoredSession>) => updateSession(id, c);
  const changeExercise = (i: number, c: Partial<StoredSession['exercises'][number]>) =>
    change((s) => ({ exercises: s.exercises.map((e, j) => (j === i ? { ...e, ...c } : e)) }));
  const move = (i: number, by: number) =>
    change((s) => {
      const list = [...s.exercises];
      const [item] = list.splice(i, 1);
      list.splice(Math.max(0, Math.min(list.length, i + by)), 0, item);
      return { exercises: list };
    });
  const ink = trainInkOf(palette);

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <View style={styles.group}>
          <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Name')}</Text>
          <TextInput
            value={session.name}
            onChangeText={(name) => change(() => ({ name }))}
            placeholder={t('Session name')}
            placeholderTextColor={palette.textMuted}
            maxLength={40}
            accessibilityLabel={t('Session name')}
            style={[styles.nameInput, { color: palette.text, borderColor: palette.border, backgroundColor: palette.card }]}
          />
        </View>

        <View style={styles.group}>
          <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Day')}</Text>
          <View style={styles.chips}>
            {Array.from({ length: 7 }, (_, d) => (
              <Chip key={d} label={weekdayName(d, 'short')} color={palette.exercise} selected={session.weekday === d} onPress={() => change(() => ({ weekday: d }))} />
            ))}
            <Chip label={t('No day')} color={palette.exercise} selected={session.weekday === null} onPress={() => change(() => ({ weekday: null }))} />
          </View>
          <Text style={[styles.note, { color: palette.textMuted }]}>{t('A day another session has moves that one off it.')}</Text>
        </View>

        <View style={styles.group}>
          <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Exercises')}</Text>
          <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
            {session.exercises.map((e, i) => {
              const exercise = getExercise(e.id);
              if (!exercise) return null;
              return (
                <View key={`${e.id}-${i}`} style={[styles.exercise, i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border }]}>
                  <View style={styles.exerciseHead}>
                    <ExerciseThumb id={e.id} size={48} />
                    <Text style={[styles.name, { color: palette.text }]} numberOfLines={2}>
                      {tn(exercise.name)}
                    </Text>
                    <IconButton icon="chevron-up" label={t('Move up')} disabled={i === 0} onPress={() => move(i, -1)} />
                    <IconButton icon="chevron-down" label={t('Move down')} disabled={i === session.exercises.length - 1} onPress={() => move(i, 1)} />
                    <IconButton icon="trash-outline" label={t('Remove')} onPress={() => change((s) => ({ exercises: s.exercises.filter((_, j) => j !== i) }))} />
                  </View>
                  <View style={styles.dose}>
                    <Text style={[styles.doseLabel, { color: palette.textMuted }]}>{t('Sets')}</Text>
                    <View style={[styles.stepper, { borderColor: palette.border }]}>
                      <IconButton icon="remove" label={t('Fewer sets')} disabled={e.sets <= 1} onPress={() => changeExercise(i, { sets: e.sets - 1 })} bare />
                      <Text style={[styles.stepValue, { color: palette.text }]}>{e.sets}</Text>
                      <IconButton icon="add" label={t('More sets')} disabled={e.sets >= 10} onPress={() => changeExercise(i, { sets: e.sets + 1 })} bare />
                    </View>
                    <Toggle
                      options={[
                        { on: !isTimed(e.reps), label: t('Reps') },
                        { on: isTimed(e.reps), label: t('Seconds') },
                      ]}
                      onPick={(n) => {
                        const bare = e.reps.replace(/\s*s$/, '');
                        changeExercise(i, { reps: n === 1 ? `${bare || '30'} s` : bare || '10' });
                      }}
                    />
                    <TextInput
                      value={e.reps.replace(/\s*s$/, '')}
                      onChangeText={(text) => {
                        const clean = text.replace(/[^\d–\-]/g, '').slice(0, 7);
                        changeExercise(i, { reps: isTimed(e.reps) && clean ? `${clean} s` : clean });
                      }}
                      keyboardType="numbers-and-punctuation"
                      placeholder={isTimed(e.reps) ? '30' : '8–12'}
                      placeholderTextColor={palette.textMuted}
                      accessibilityLabel={t(isTimed(e.reps) ? 'Seconds for {exercise}' : 'Reps for {exercise}', { exercise: tn(exercise.name) })}
                      style={[styles.repsInput, { color: palette.text, borderColor: palette.border, fontFamily: inputFont('600') }]}
                    />
                  </View>
                  <View style={styles.dose}>
                    <Text style={[styles.doseLabel, { color: palette.textMuted }]}>{t('Weight')}</Text>
                    <Toggle
                      options={[
                        { on: !e.bodyweight, label: unitLabel(unit) },
                        { on: !!e.bodyweight, label: t('Body weight') },
                      ]}
                      onPick={(n) => changeExercise(i, { bodyweight: n === 1 ? true : undefined })}
                    />
                    {!e.bodyweight && (
                      <WeightBox
                        key={`${e.id}-${i}-${unit}`}
                        kg={e.kg}
                        label={t('Weight for {exercise} in {unit}', { exercise: tn(exercise.name), unit: unitLabel(unit) })}
                        onChange={(kg) => changeExercise(i, { kg })}
                      />
                    )}
                  </View>
                </View>
              );
            })}
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/train/pick', params: { session: id } })}
              style={({ pressed }) => [
                styles.add,
                session.exercises.length > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
                pressed && { backgroundColor: palette.cardPressed },
              ]}
            >
              <Ionicons name="add" size={18} color={ink} />
              <Text style={[styles.addLabel, { color: ink }]}>{t('Add an exercise')}</Text>
            </Pressable>
          </View>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => {
            if (!deleting) return setDeleting(true);
            removeSession(id);
            router.back();
          }}
          style={styles.delete}
        >
          <Ionicons name="trash-outline" size={16} color={deleting ? ink : palette.textMuted} />
          <Text style={[styles.addLabel, { color: deleting ? ink : palette.textMuted }]}>
            {deleting ? t('Tap again to delete this session') : t('Delete this session')}
          </Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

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
          onPress={() => onPick(n)}
          style={[styles.toggleOption, o.on && { backgroundColor: palette.exerciseSoft }, n > 0 && { borderStartWidth: 1, borderColor: palette.border }]}
        >
          <Text style={[styles.toggleLabel, { color: o.on ? ink : palette.textMuted }]}>{o.label}</Text>
        </Pressable>
      ))}
    </View>
  );
}

/** The weight to start with, typed in the person's unit and kept in kilograms; empty for none. */
function WeightBox({ kg, label, onChange }: { kg: number | undefined; label: string; onChange: (kg: number | undefined) => void }) {
  const palette = usePalette();
  const unit = useWeightUnit();
  const [text, setText] = useState(kg === undefined ? '' : String(shownWeight(kg, unit)));
  return (
    <TextInput
      value={text}
      onChangeText={(value) => {
        const clean = value.replace(',', '.').replace(/[^d.]/g, '').slice(0, 5);
        setText(clean);
        const n = Number(clean);
        onChange(clean && n > 0 ? Math.round(kgOf(n, unit) * 100) / 100 : undefined);
      }}
      keyboardType="decimal-pad"
      placeholder="–"
      placeholderTextColor={palette.textMuted}
      selectTextOnFocus
      accessibilityLabel={label}
      style={[styles.repsInput, { color: palette.text, borderColor: palette.border, fontFamily: inputFont('600') }]}
    />
  );
}

function IconButton({
  icon,
  label,
  disabled = false,
  bare = false,
  onPress,
}: {
  icon: 'chevron-up' | 'chevron-down' | 'trash-outline' | 'add' | 'remove';
  label: string;
  disabled?: boolean;
  bare?: boolean;
  onPress: () => void;
}) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [styles.iconButton, !bare && { borderColor: palette.border, borderWidth: 1 }, pressed && { backgroundColor: palette.cardPressed }]}
    >
      <Ionicons name={icon} size={18} color={disabled ? palette.border : palette.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 40, gap: 22, width: '100%', maxWidth: 680, alignSelf: 'center' },
  group: { gap: 8 },
  caption: CAPTION,
  note: { fontSize: 13, lineHeight: 18 },
  nameInput: { fontFamily: DISPLAY, fontSize: 22, height: 52, borderWidth: 1, borderRadius: 8, paddingHorizontal: 14 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  exercise: { padding: 12, gap: 10 },
  exerciseHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { flex: 1, fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  iconButton: { width: 40, height: 40, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  dose: { flexDirection: 'row', alignItems: 'center', gap: 10, flexWrap: 'wrap' },
  doseLabel: { fontSize: 13, fontWeight: '600' },
  stepper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderRadius: 8, height: 44 },
  stepValue: { minWidth: 28, textAlign: 'center', fontSize: 16, fontWeight: '600', fontVariant: ['tabular-nums'] },
  toggle: { flexDirection: 'row', height: 44, borderWidth: 1, borderRadius: 8, overflow: 'hidden' },
  toggleOption: { paddingHorizontal: 12, alignItems: 'center', justifyContent: 'center' },
  toggleLabel: { fontSize: 14, fontWeight: '600' },
  repsInput: { width: 84, height: 44, borderWidth: 1, borderRadius: 8, textAlign: 'center', fontSize: 16 },
  add: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 14, minHeight: 48 },
  addLabel: { fontSize: 14, fontWeight: '600' },
  delete: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, minHeight: 48 },
});
