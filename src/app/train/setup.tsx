import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Chip } from '../../components/ui/Chip';
import { Segmented } from '../../components/ui/Segmented';
import { Text } from '../../components/ui/Text';
import {
  AVOID_OPTIONS,
  DAY_OPTIONS,
  EQUIPMENT_OPTIONS,
  FOCUS_OPTIONS,
  GOAL_OPTIONS,
  LEVEL_OPTIONS,
  MINUTE_OPTIONS,
  STYLE_OPTIONS,
  makePlanFromAnswers,
  updatePlanner,
  usePlanner,
} from '../../data/planner';
import { CAPTION, DISPLAY } from '../../fonts';
import { t } from '../../i18n';
import { onShell, readableOnWhite, shellColor, usePalette } from '../../theme';

/** The planner's questions, one group each; the answers are kept as they're given. */
export default function PlanSetup() {
  const palette = usePalette();
  const settings = usePlanner();
  const color = palette.exercise;
  const ready = settings.goal !== null && settings.level !== null;
  const toggle = <T,>(list: T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <Question numeral="I" title={t('How do you like to train?')}>
          <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
            {STYLE_OPTIONS.map((style, i) => {
              const chosen = settings.style === style.value;
              return (
                <Pressable
                  key={style.value}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: chosen }}
                  onPress={() => updatePlanner(() => ({ style: style.value }))}
                  style={({ pressed }) => [
                    styles.option,
                    i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
                    { backgroundColor: chosen ? palette.exerciseSoft : pressed ? palette.cardPressed : palette.card },
                  ]}
                >
                  <Ionicons name={style.icon as never} size={22} color={chosen ? readableOnWhite(color) : palette.textMuted} />
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={[styles.optionName, { color: palette.text }]}>{t(style.label)}</Text>
                    <Text style={[styles.optionDetail, { color: palette.textMuted }]}>{t(style.detail)}</Text>
                  </View>
                  <Ionicons name={chosen ? 'checkmark-circle' : 'ellipse-outline'} size={22} color={chosen ? readableOnWhite(color) : palette.border} />
                </Pressable>
              );
            })}
          </View>
        </Question>

        <Question numeral="II" title={t('What’s your goal?')}>
          <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
            {GOAL_OPTIONS.map((goal, i) => {
              const chosen = settings.goal === goal.value;
              return (
                <Pressable
                  key={goal.value}
                  accessibilityRole="radio"
                  accessibilityState={{ checked: chosen }}
                  onPress={() => updatePlanner(() => ({ goal: goal.value }))}
                  style={({ pressed }) => [
                    styles.option,
                    i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
                    { backgroundColor: chosen ? palette.exerciseSoft : pressed ? palette.cardPressed : palette.card },
                  ]}
                >
                  <View style={{ flex: 1, gap: 2 }}>
                    <Text style={[styles.optionName, { color: palette.text }]}>{t(goal.label)}</Text>
                    <Text style={[styles.optionDetail, { color: palette.textMuted }]}>{t(goal.detail)}</Text>
                  </View>
                  <Ionicons
                    name={chosen ? 'checkmark-circle' : 'ellipse-outline'}
                    size={22}
                    color={chosen ? readableOnWhite(color) : palette.border}
                  />
                </Pressable>
              );
            })}
          </View>
        </Question>

        <Question numeral="III" title={t('Your experience')}>
          <Segmented
            options={LEVEL_OPTIONS.map((l) => ({ value: l.value, label: t(l.label) }))}
            value={settings.level}
            color={color}
            onChange={(level) => updatePlanner(() => ({ level }))}
          />
        </Question>

        <Question numeral="IV" title={t('Days and time')}>
          <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Days a week')}</Text>
          <Segmented
            options={DAY_OPTIONS.map((n) => ({ value: String(n), label: String(n) }))}
            value={String(settings.days)}
            color={color}
            onChange={(days) => updatePlanner(() => ({ days: Number(days) }))}
          />
          <Text style={[styles.caption, { color: palette.textMuted, marginTop: 6 }]}>{t('Minutes a session')}</Text>
          <Segmented
            options={MINUTE_OPTIONS.map((n) => ({ value: String(n), label: String(n) }))}
            value={String(settings.minutes)}
            color={color}
            onChange={(minutes) => updatePlanner(() => ({ minutes: Number(minutes) }))}
          />
        </Question>

        <Question numeral="V" title={t('Your equipment')}>
          <View style={styles.chips}>
            {EQUIPMENT_OPTIONS.map((kit) => (
              <Chip
                key={kit.value}
                label={t(kit.label)}
                icon={kit.icon as never}
                color={color}
                selected={settings.equipment === kit.value}
                onPress={() => updatePlanner(() => ({ equipment: kit.value }))}
              />
            ))}
          </View>
        </Question>

        <Question numeral="VI" title={t('Muscles to focus on')} note={t('Optional. Their exercises come first in each session.')}>
          <View style={styles.chips}>
            {FOCUS_OPTIONS.map((area) => (
              <Chip
                key={area.value}
                label={t(area.label)}
                color={color}
                toggles
                selected={settings.focus.includes(area.value)}
                onPress={() => updatePlanner((s) => ({ focus: toggle(s.focus, area.value) }))}
              />
            ))}
          </View>
        </Question>

        <Question numeral="VII" title={t('Areas to go easy on')} note={t('Optional. Exercises that load them most are left out. If something hurts, see a doctor or physiotherapist first.')}>
          <View style={styles.chips}>
            {AVOID_OPTIONS.map((area) => (
              <Chip
                key={area.value}
                label={t(area.label)}
                color={color}
                toggles
                selected={settings.avoid.includes(area.value)}
                onPress={() => updatePlanner((s) => ({ avoid: toggle(s.avoid, area.value) }))}
              />
            ))}
          </View>
        </Question>
      </ScrollView>

      <View style={[styles.footer, { borderColor: palette.border, backgroundColor: palette.card }]}>
        <Pressable
          accessibilityRole="button"
          accessibilityState={{ disabled: !ready }}
          disabled={!ready}
          onPress={() => {
            makePlanFromAnswers();
            router.back();
          }}
          style={({ pressed }) => [
            styles.primary,
            { backgroundColor: ready ? shellColor(palette, 'exercise') : palette.cardPressed, opacity: pressed ? 0.88 : 1 },
          ]}
        >
          <Text style={[styles.primaryLabel, { color: ready ? onShell(palette) : palette.textMuted }]}>
            {settings.made ? t('Update my plan') : t('Make my plan')}
          </Text>
        </Pressable>
        {!ready ? (
          <Text style={[styles.hint, { color: palette.textMuted }]}>{t('Pick a goal and your experience first.')}</Text>
        ) : (
          settings.made && <Text style={[styles.hint, { color: palette.textMuted }]}>{t('This makes your sessions again from these answers, replacing your changes.')}</Text>
        )}
      </View>
    </SafeAreaView>
  );
}

function Question({ numeral, title, note, children }: { numeral: string; title: string; note?: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={styles.question}>
      <View style={styles.questionHead}>
        <Text style={[styles.numeral, { color: palette.textMuted }]}>{numeral}</Text>
        <Text style={[styles.title, { color: palette.text }]}>{title}</Text>
      </View>
      {note && <Text style={[styles.note, { color: palette.textMuted }]}>{note}</Text>}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32, gap: 28, width: '100%', maxWidth: 680, alignSelf: 'center' },
  question: { gap: 10 },
  questionHead: { flexDirection: 'row', alignItems: 'baseline', gap: 10 },
  numeral: { ...CAPTION, fontSize: 17, lineHeight: 24, minWidth: 24 },
  title: { flex: 1, fontFamily: DISPLAY, fontSize: 24, lineHeight: 30 },
  note: { fontSize: 14, lineHeight: 20, marginTop: -4 },
  caption: CAPTION,
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  option: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12, minHeight: 56 },
  optionName: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  optionDetail: { fontSize: 13, lineHeight: 18 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  footer: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 12, gap: 6, borderTopWidth: StyleSheet.hairlineWidth },
  primary: { alignItems: 'center', justifyContent: 'center', minHeight: 48, borderRadius: 8, width: '100%', maxWidth: 648, alignSelf: 'center' },
  primaryLabel: { fontSize: 15, fontWeight: '600' },
  hint: { fontSize: 13, textAlign: 'center' },
});
