import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Chip } from '../../components/ui/Chip';
import { Segmented } from '../../components/ui/Segmented';
import { Text } from '../../components/ui/Text';
import {
  AUDIENCE_OPTIONS,
  audienceOf,
  AVOID_OPTIONS,
  ALL_KIT,
  DAY_OPTIONS,
  FOCUS_OPTIONS,
  KIT_OPTIONS,
  kitOf,
  SPLIT_OPTIONS,
  GOAL_OPTIONS,
  LEVEL_OPTIONS,
  MINUTE_OPTIONS,
  STYLE_OPTIONS,
  makePlanFromAnswers,
  getPlanner,
  updatePlanner,
  type PlanSettings,
} from '../../data/planner';
import { CAPTION, DISPLAY } from '../../fonts';
import { t } from '../../i18n';
import { useProfileSelect, type ProfileState } from '../../profile';
import { useTour, useTourScroll, useTourTarget } from '../../tour';
import { onShell, readableOnWhite, shellColor, usePalette } from '../../theme';

/** The sex from the settings, the only part of the profile the setup reads. */
const sexOf = (profile: ProfileState) => profile.sex;

/** The planner's questions, one group each; the answers are kept as they're given. */
export default function PlanSetup() {
  const palette = usePalette();
  // The answers as kept, followed here alone: each one is shown and saved straight away, and the
  // plan's other screens (the week, the plan check) draw it once the tapping stops, so a tap
  // doesn't wait for all of them.
  const [settings, setSettings] = useState(getPlanner);
  // Men's or women's plan starts from the sex in the profile, and can still be picked here.
  const sex = useProfileSelect(sexOf);
  const answer = (change: (current: PlanSettings) => Partial<PlanSettings>) => {
    updatePlanner(change, { soon: true });
    setSettings(getPlanner());
  };
  const color = palette.exercise;
  const ready = settings.goal !== null && settings.level !== null;
  const toggle = <T,>(list: readonly T[], value: T) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);
  const kit = kitOf(settings);
  const splits = SPLIT_OPTIONS.filter((o) => o.styles.includes(settings.style));

  // The first time: a short look at the questions that matter most, and the button at the foot.
  useTour('plan-setup', [
    {
      key: 'style',
      target: 'setup.style',
      section: 'exercise',
      title: t('How you train'),
      text: t('Weights, calisthenics, powerlifting, conditioning or mobility: the plan’s exercises and reps follow the kind of training you pick.'),
    },
    {
      key: 'goal',
      target: 'setup.goal',
      section: 'exercise',
      title: t('Goal and experience'),
      text: t('The two answers the plan can’t do without. Everything else is filled in for you and can be changed.'),
    },
    {
      key: 'days',
      target: 'setup.days',
      section: 'exercise',
      title: t('Days and time'),
      text: t('How many days a week you can train, and for how long. The number of sessions and their exercises fit what you pick.'),
    },
    {
      key: 'kit',
      target: 'setup.kit',
      section: 'exercise',
      title: t('Your equipment'),
      text: t('Tap Full gym or No equipment for a quick start, or pick each thing you have.'),
    },
    {
      key: 'make',
      target: 'setup.make',
      section: 'exercise',
      title: t('Make my plan'),
      text: t('Your answers are kept as you go. Once you’ve picked a goal and your experience, tap here and your week is ready.'),
    },
  ]);
  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('plan-setup');
  const makeTarget = useTourTarget('setup.make');
  const goalTarget = useTourTarget('setup.goal');

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
        <ScrollView ref={scrollView} {...scroll} contentContainerStyle={styles.content}>
          <Question numeral="I" target="setup.style" title={t('How do you like to train?')}>
            <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
              {STYLE_OPTIONS.map((style, i) => {
                const chosen = settings.style === style.value;
                return (
                  <Pressable
                    key={style.value}
                    accessibilityRole="radio"
                    accessibilityState={{ checked: chosen }}
                    onPress={() => answer(() => ({ style: style.value }))}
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

          {/* Goal and experience together, for the tour: the two answers a plan needs. */}
          <View ref={goalTarget} collapsable={false} style={styles.pair}>
            <Question numeral="II" title={t('What’s your goal?')}>
              <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
                {GOAL_OPTIONS.map((goal, i) => {
                  const chosen = settings.goal === goal.value;
                  return (
                    <Pressable
                      key={goal.value}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: chosen }}
                      onPress={() => answer(() => ({ goal: goal.value }))}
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
                      <Ionicons name={chosen ? 'checkmark-circle' : 'ellipse-outline'} size={22} color={chosen ? readableOnWhite(color) : palette.border} />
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
                onChange={(level) => answer(() => ({ level }))}
              />
            </Question>
          </View>

          <Question
            numeral="IV"
            title={t('Who’s the plan for?')}
            note={t('A women’s plan puts more of the week into the glutes, hips and legs, with a little less rest between sets, and still trains the back, shoulders and arms.')}
          >
            <Segmented
              options={AUDIENCE_OPTIONS.map((a) => ({ value: a.value, label: t(a.label) }))}
              value={audienceOf(settings, sex)}
              color={color}
              onChange={(audience) => answer(() => ({ audience }))}
            />
          </Question>

          <Question numeral="V" target="setup.days" title={t('Days and time')}>
            <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Days a week')}</Text>
            <Segmented
              options={DAY_OPTIONS.map((n) => ({ value: String(n), label: String(n) }))}
              value={String(settings.days)}
              color={color}
              onChange={(days) => answer(() => ({ days: Number(days) }))}
            />
            <Text style={[styles.caption, { color: palette.textMuted, marginTop: 6 }]}>{t('Minutes a session')}</Text>
            <Segmented
              options={MINUTE_OPTIONS.map((n) => ({ value: String(n), label: String(n) }))}
              value={String(settings.minutes)}
              color={color}
              onChange={(minutes) => answer(() => ({ minutes: Number(minutes) }))}
            />
          </Question>

          {splits.length > 0 && (
            <Question numeral="VI" title={t('How to split the week')}>
              <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
                {splits.map((split, i) => {
                  const chosen = (settings.split ?? 'auto') === split.value;
                  return (
                    <Pressable
                      key={split.value}
                      accessibilityRole="radio"
                      accessibilityState={{ checked: chosen }}
                      onPress={() => answer(() => ({ split: split.value }))}
                      style={({ pressed }) => [
                        styles.option,
                        i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
                        { backgroundColor: chosen ? palette.exerciseSoft : pressed ? palette.cardPressed : palette.card },
                      ]}
                    >
                      <View style={{ flex: 1, gap: 2 }}>
                        <Text style={[styles.optionName, { color: palette.text }]}>{t(split.label)}</Text>
                        <Text style={[styles.optionDetail, { color: palette.textMuted }]}>{t(split.detail)}</Text>
                      </View>
                      <Ionicons name={chosen ? 'checkmark-circle' : 'ellipse-outline'} size={22} color={chosen ? readableOnWhite(color) : palette.border} />
                    </Pressable>
                  );
                })}
              </View>
            </Question>
          )}

          <Question
            numeral="VII"
            target="setup.kit"
            title={t('Your equipment')}
            note={t('Pick everything you have. Exercises you can’t do are swapped for ones that train the same muscles.')}
          >
            <View style={styles.chips}>
              {/* Quick picks: a whole gym, or nothing but body weight. */}
              <Chip
                label={t('Full gym')}
                icon={'business-outline' as never}
                color={color}
                selected={kit.length === ALL_KIT.length}
                onPress={() => answer(() => ({ kit: [...ALL_KIT] }))}
              />
              <Chip
                label={t('No equipment')}
                icon={'body-outline' as never}
                color={color}
                selected={kit.length === 0}
                onPress={() => answer(() => ({ kit: [] }))}
              />
            </View>
            <View style={styles.chips}>
              {KIT_OPTIONS.map((item) => (
                <Chip
                  key={item.value}
                  label={t(item.label)}
                  icon={item.icon as never}
                  color={color}
                  toggles
                  selected={kit.includes(item.value)}
                  onPress={() => answer((s) => ({ kit: toggle(kitOf(s), item.value) }))}
                />
              ))}
            </View>
          </Question>

          <Question numeral="VIII" title={t('Muscles to focus on')} note={t('Optional. They get more of the week’s sets, on two days a week at least, and their exercises come first.')}>
            <View style={styles.chips}>
              {FOCUS_OPTIONS.map((area) => (
                <Chip
                  key={area.value}
                  label={t(area.label)}
                  color={color}
                  toggles
                  selected={settings.focus.includes(area.value)}
                  onPress={() => answer((s) => ({ focus: toggle(s.focus, area.value) }))}
                />
              ))}
            </View>
          </Question>

          <Question
            numeral="IX"
            title={t('Areas to go easy on')}
            note={t('Optional. Exercises that load them most are left out. If something hurts, see a doctor or physiotherapist first.')}
          >
            <View style={styles.chips}>
              {AVOID_OPTIONS.map((area) => (
                <Chip
                  key={area.value}
                  label={t(area.label)}
                  color={color}
                  toggles
                  selected={settings.avoid.includes(area.value)}
                  onPress={() => answer((s) => ({ avoid: toggle(s.avoid, area.value) }))}
                />
              ))}
            </View>
          </Question>
        </ScrollView>
      </View>

      <View ref={makeTarget} collapsable={false} style={[styles.footer, { borderColor: palette.border, backgroundColor: palette.card }]}>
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
          settings.made && (
            <Text style={[styles.hint, { color: palette.textMuted }]}>{t('This makes your sessions again from these answers, replacing your changes.')}</Text>
          )
        )}
      </View>
    </SafeAreaView>
  );
}

function Question({ numeral, title, note, target, children }: { numeral: string; title: string; note?: string; target?: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View ref={useTourTarget(target)} collapsable={false} style={styles.question}>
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
  pair: { gap: 28 },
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
