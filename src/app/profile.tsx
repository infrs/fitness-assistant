import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BodyDetails } from '../components/foods/MacroCalculator';
import { LanguageMenu } from '../components/LanguageMenu';
import { Text } from '../components/ui/Text';
import { formatNumber } from '../data/format';
import { GOAL_OPTIONS, LEVEL_OPTIONS, STYLE_OPTIONS, usePlanner } from '../data/planner';
import { NUTRIENTS_BY_KEY } from '../data/nutrients';
import { dateOf, shortDay, timeText } from '../dates';
import { useCustomFoods } from '../customFoods';
import { CAPTION, DISPLAY } from '../fonts';
import { dirIcon, getLanguage, LANGUAGE_NAMES, t } from '../i18n';
import { useJournal } from '../journal';
import { useMeals } from '../meals';
import { useMacroTargets, useProfile } from '../profile';
import { useSaved } from '../saved';
import { usePalette } from '../theme';
import { reminderTimes, usesFlOz, useWaterGoal, useWaterSettings, waterText } from '../water';
import { useWeightUnit, weightText } from '../weightUnits';

/**
 * Everything the person has told the app, in one place: their body details (to change right
 * here), the language and units, the daily targets worked out from them, their training plan,
 * their water goal and what's in their journal. It all stays on the phone.
 */
export default function ProfileScreen() {
  const palette = usePalette();
  const profile = useProfile();
  const targets = useMacroTargets();
  const plan = usePlanner();
  const water = useWaterSettings();
  const waterGoal = useWaterGoal();
  const journal = useJournal();
  const meals = useMeals();
  const ownFoods = useCustomFoods();
  const saved = useSaved();
  const unit = useWeightUnit();
  const us = usesFlOz(profile);
  const [languageOpen, setLanguageOpen] = useState(false);

  const days = [...journal.values()];
  const logged = days.filter((d) => d.workout || d.cardio?.length || d.foods.length).length;
  const trainedDays = days.filter((d) => d.workout || d.cardio?.length).length;
  const lastWeighed = [...days].reverse().find((d) => d.bodyWeight !== undefined);
  const ownNeeds = Object.values(profile.customNeeds ?? {}).filter(Boolean).length;
  const times = reminderTimes(water.reminders);
  const style = STYLE_OPTIONS.find((o) => o.value === plan.style);
  const goal = GOAL_OPTIONS.find((o) => o.value === plan.goal);
  const level = LEVEL_OPTIONS.find((o) => o.value === plan.level);

  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
        <Text style={[styles.intro, { color: palette.textMuted }]}>
          {t('Everything you’ve told the app, in one place. It stays on this phone, with no account.')}
        </Text>

        <BodyDetails />

        <Group title={t('Language')}>
          <Row label={t('Language')} value={LANGUAGE_NAMES[getLanguage()]} onPress={() => setLanguageOpen(true)} first />
        </Group>

        <Group title={t('Your daily needs')}>
          {targets ? (
            <>
              <Row label={t('Calories')} value={t('{kcal} kcal', { kcal: formatNumber(targets.kcal) })} first />
              {(['protein', 'carbs', 'fat', 'fiber'] as const).map((key) => (
                <Row key={key} label={t(NUTRIENTS_BY_KEY[key].name)} value={`${formatNumber(targets.grams[key])} ${t('g')}`} />
              ))}
            </>
          ) : (
            <Row label={t('Calories')} value={t('Fill in your details above')} first />
          )}
          <Row label={t('Water')} value={`${waterText(waterGoal, us)}${water.goal === null ? '' : ` · ${t('Your own')}`}`} />
          <Row
            label={t('Nutrients')}
            value={ownNeeds ? (ownNeeds === 1 ? t('1 set by you') : t('{n} set by you', { n: ownNeeds })) : t('Worked out for you')}
            href="/foods/macros"
          />
        </Group>

        <Group title={t('Your plan')}>
          {plan.made ? (
            <>
              {style && <Row label={t('Training style')} value={t(style.label)} first />}
              {goal && <Row label={t('Goal')} value={t(goal.label)} />}
              {level && <Row label={t('Level')} value={t(level.label)} />}
              <Row
                label={t('Training days')}
                value={[t('{n} a week', { n: plan.sessions.length || plan.days }), t('{n} min', { n: plan.minutes })].join(' · ')}
              />
              <Row
                label={t('Reminders')}
                value={plan.reminders?.on ? timeText(plan.reminders.hour, plan.reminders.minute) : t('Off')}
                href="/train/setup"
              />
            </>
          ) : (
            <Row label={t('Your plan')} value={t('Not made yet')} href="/train/setup" first />
          )}
        </Group>

        <Group title={t('Water')}>
          <Row label={t('Daily goal')} value={waterText(waterGoal, us)} first />
          <Row
            label={t('Reminders')}
            value={
              water.reminders.on
                ? t('{n} a day, {from} to {to}', {
                    n: times.length,
                    from: timeText(times[0].hour, times[0].minute),
                    to: timeText(times[times.length - 1].hour, times[times.length - 1].minute),
                  })
                : t('Off')
            }
            href="/eat"
          />
        </Group>

        <Group title={t('Your journal')}>
          <Row label={t('Days logged')} value={formatNumber(logged)} first href="/journal" />
          <Row label={t('Days trained')} value={formatNumber(trainedDays)} />
          <Row
            label={t('Last weighed')}
            value={lastWeighed ? `${weightText(lastWeighed.bodyWeight!, unit)} · ${shortDay(dateOf(lastWeighed.date))}` : t('Not yet')}
          />
          <Row label={t('Your own foods')} value={formatNumber(ownFoods.length)} />
          <Row label={t('Saved meals')} value={formatNumber(meals.length)} />
          <Row label={t('Saved')} value={formatNumber(saved.exercises.length + saved.foods.length)} href="/saved" />
        </Group>
      </ScrollView>
      {languageOpen && <LanguageMenu open onClose={() => setLanguageOpen(false)} />}
    </SafeAreaView>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={{ gap: 8 }}>
      <Text style={[styles.groupTitle, { color: palette.text }]}>{title}</Text>
      <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>{children}</View>
    </View>
  );
}

/** A detail and its value; with `href` or `onPress`, a tap opens where it's changed. */
function Row({ label, value, first = false, href, onPress }: { label: string; value: string; first?: boolean; href?: Href; onPress?: () => void }) {
  const palette = usePalette();
  const press = onPress ?? (href ? () => router.navigate(href) : undefined);
  const content = (
    <>
      <Text style={[styles.label, { color: palette.text }]}>{label}</Text>
      <Text style={[styles.value, { color: palette.textMuted }]} numberOfLines={2}>
        {value}
      </Text>
      {press && <Ionicons name={dirIcon('chevron-forward')} size={16} color={palette.textMuted} />}
    </>
  );
  const style = [styles.row, !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border }];
  return press ? (
    <Pressable accessibilityRole="button" onPress={press} style={({ pressed }) => [...style, pressed && { backgroundColor: palette.cardPressed }]}>
      {content}
    </Pressable>
  ) : (
    <View style={style}>{content}</View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 48, gap: 18, width: '100%', maxWidth: 680, alignSelf: 'center' },
  intro: { ...CAPTION, fontSize: 15, lineHeight: 21 },
  groupTitle: { fontFamily: DISPLAY, fontSize: 20, lineHeight: 26 },
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48, paddingHorizontal: 14, paddingVertical: 10 },
  label: { flex: 1, fontSize: 15, fontWeight: '600' },
  value: { flexShrink: 1, maxWidth: '60%', fontSize: 14, textAlign: 'right', fontVariant: ['tabular-nums'] },
});
