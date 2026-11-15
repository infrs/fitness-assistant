import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { memo, useState, type ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { dayKey } from '../../data/journal';
import {
  addSession,
  CYCLE_MAX,
  CYCLE_MIN,
  GOAL_OPTIONS,
  planDayOf,
  planLength,
  planPeriodStart,
  sessionNumeral,
  sessionOn,
  setPlanCycle,
  usePlan,
  usePlanner,
  type Session,
} from '../../data/planner';
import { dayTitle, planDayName } from '../../dates';
import { CAPTION, DISPLAY, DISPLAY_BOLD, DISPLAY_ITALIC } from '../../fonts';
import { dirIcon, t, tn } from '../../i18n';
import { useJournalDay } from '../../journal';
import { onShell, shellColor, usePalette } from '../../theme';
import { ExerciseThumb } from '../exercises/ExerciseThumb';
import { PlateFrame } from '../ui/PlateFrame';
import { trainInkOf } from './ink';
import { PlanCheck } from './PlanCheck';
import { Reminders } from './Reminders';
import { useTabScreenBottomInset } from '../ui/TabBar';
import { Text } from '../ui/Text';
import { useWeightUnit, weightText } from '../../weightUnits';
import { sessionText, shareText } from '../../shareText';
import { REMINDERS_SUPPORTED } from '../../reminders';
import { useTour, useTourScroll, useTourTarget, type TourStep } from '../../tour';

type IconName = ComponentProps<typeof Ionicons>['name'];

/** Train's first view: a way to make a plan, or the week of the person's own sessions. */
function PlanViewPage({ active = true }: { active?: boolean }) {
  const settings = usePlanner();
  return settings.made ? <Week active={active} /> : <Intro active={active} />;
}

/** The first step of both of Train's tours: the switch at the top. */
function switchStep(): TourStep {
  return {
    key: 'switch',
    target: 'train.switch',
    section: 'exercise',
    title: t('Your plan, or every exercise'),
    text: t('Switch here, or swipe sideways, between your week of sessions and every exercise in the app, by area of the body or by name.'),
  };
}

/** A session's numeral in a small crimson block, as it's marked in the week and on its plate. */
export function SessionMark({ index, size = 26 }: { index: number; size?: number }) {
  const palette = usePalette();
  return (
    <View
      style={[
        styles.mark,
        {
          minWidth: size,
          height: size,
          backgroundColor: shellColor(palette, 'exercise'),
        },
      ]}
    >
      <Text
        style={[
          styles.markLetter,
          {
            color: onShell(palette),
            fontSize: Math.round(size * 0.5),
            lineHeight: Math.round(size * 0.72),
          },
        ]}
      >
        {sessionNumeral(index)}
      </Text>
    </View>
  );
}

/** Before there's a plan: tailor one from a few questions, or build one from nothing. */
function Intro({ active }: { active: boolean }) {
  const palette = usePalette();
  const bottom = useTabScreenBottomInset();
  // The first time, before there's a plan: the switch, the questions, and the two ways to start.
  useTour(
    'train',
    [
      switchStep(),
      {
        key: 'questions',
        target: 'train.questions',
        section: 'exercise',
        title: t('Five questions'),
        text: t(
          'Your goal and experience, the days and time you have, your equipment, the muscles to focus on and any areas to go easy on. From them the app picks the split, the exercises, the sets and the reps.',
        ),
      },
      {
        key: 'tailor',
        target: 'train.tailor',
        section: 'exercise',
        title: t('Tailor my plan'),
        text: t('Tap here to answer them. A week of sessions is ready straight away, and every part of it can be changed later.'),
      },
      {
        key: 'scratch',
        target: 'train.scratch',
        section: 'exercise',
        title: t('Or build your own'),
        text: t('Rather pick every exercise yourself? Start with an empty session and add exercises from the library, with your own sets, reps and weights.'),
      },
    ],
    { enabled: active },
  );
  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('train');
  const questionsTarget = useTourTarget('train.questions');
  const tailorTarget = useTourTarget('train.tailor');
  const scratchTarget = useTourTarget('train.scratch');
  const questions: [IconName, string, string][] = [
    ['flag-outline', t('Your goal and experience'), t('Build muscle, get stronger, lose fat or stay fit.')],
    ['calendar-outline', t('Days and time'), t('How many days a week you can train, and for how long.')],
    ['barbell-outline', t('Your equipment'), t('Everything you have, from a full gym to nothing at all, and how to split the week.')],
    ['body-outline', t('Muscles to focus on'), t('The ones you want to grow first.')],
    ['bandage-outline', t('Areas to go easy on'), t('Sore knees, a stiff lower back… their heaviest exercises are left out.')],
  ];
  return (
    <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
      <ScrollView ref={scrollView} {...scroll} contentContainerStyle={[styles.content, { paddingBottom: 32 + bottom }]}>
        <View style={{ gap: 8 }}>
          <Text style={[styles.headline, { color: palette.text }]}>{t('A plan made for you')}</Text>
          <Text style={[styles.body, { color: palette.textMuted }]}>
            {t(
              'Answer a few questions and get a week of sessions, each with its exercises, sets and reps. Then change anything you like: every session, exercise, set and day is yours to edit.',
            )}
          </Text>
        </View>
        <View ref={questionsTarget} collapsable={false} style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
          {questions.map(([, title, detail], i) => (
            <View
              key={title}
              style={[
                styles.question,
                i > 0 && {
                  borderTopWidth: StyleSheet.hairlineWidth,
                  borderColor: palette.border,
                },
              ]}
            >
              <Text style={[styles.numeral, { color: trainInkOf(palette) }]}>{sessionNumeral(i)}</Text>
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.name, { color: palette.text }]}>{title}</Text>
                <Text style={[styles.detail, { color: palette.textMuted }]}>{detail}</Text>
              </View>
            </View>
          ))}
        </View>
        <View style={{ gap: 10 }}>
          <View ref={tailorTarget} collapsable={false}>
            <PrimaryButton label={t('Tailor my plan')} icon={dirIcon('arrow-forward')} onPress={() => router.push('/train/setup')} />
          </View>
          <View ref={scratchTarget} collapsable={false}>
            <SecondaryButton
              label={t('Build my own from scratch')}
              icon="construct-outline"
              onPress={() =>
                router.push({
                  pathname: '/train/session/[id]',
                  params: { id: addSession(0) },
                })
              }
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

/** The plan: this week as a row of days, the chosen day's session, and every session in the plan. */
function Week({ active }: { active: boolean }) {
  const palette = usePalette();
  const settings = usePlanner();
  const plan = usePlan();
  const bottom = useTabScreenBottomInset();
  const today = new Date();
  const length = planLength(settings);
  const todayIndex = planDayOf(today, settings);
  const [chosenDay, setDay] = useState(todayIndex);
  // A day past the end of a cycle that was just shortened shows today instead.
  const day = chosenDay < length ? chosenDay : todayIndex;
  const session = sessionOn(plan, day);
  const goal = GOAL_OPTIONS.find((g) => g.value === settings.goal);
  // The first day of this week, or of the cycle today is in.
  const first = planPeriodStart(today, settings);
  const dateOn = (index: number) => new Date(first.getFullYear(), first.getMonth(), first.getDate() + index);
  const ink = trainInkOf(palette);
  const perWeek = plan.filter((s) => s.weekday !== null).length;
  // The days in even rows of up to seven (ten days: two rows of five).
  const perRow = Math.ceil(length / Math.ceil(length / 7));
  const rows = Array.from({ length: Math.ceil(length / perRow) }, (_, r) => Array.from({ length: perRow }, (_, c) => r * perRow + c));

  // The day the tour shows: today if it has a session, else the last one before it this week
  // (which can be logged), else the first one ahead.
  const planned = plan.flatMap((s) => (s.weekday === null ? [] : [s.weekday])).sort((a, b) => a - b);
  const tourDay = planned.includes(todayIndex) ? todayIndex : ([...planned].reverse().find((d) => d < todayIndex) ?? planned[0] ?? todayIndex);
  const canLog = planned.length > 0 && tourDay <= todayIndex;
  const showTourDay = () => setDay(tourDay);
  // The first time there's a plan: the switch, the week, a session and how it's logged, then
  // everything under it, top to bottom.
  useTour(
    'plan',
    [
      switchStep(),
      {
        key: 'week',
        target: 'plan.week',
        section: 'exercise',
        enter: showTourDay,
        title: t('Your week'),
        text: t('Each training day shows its session’s numeral, and today is ringed. Tap any day to see its session below, or a rest day to add one.'),
      },
      {
        key: 'session',
        target: 'plan.session',
        section: 'exercise',
        enter: showTourDay,
        title: t('The day’s session'),
        text: t(
          'Its exercises in order, each with its sets, reps and starting weight. Tap an exercise to see how to do it, with pictures; tap Edit to change, add, remove or reorder exercises.',
        ),
      },
      ...(canLog
        ? [
            {
              key: 'log',
              target: 'plan.log',
              section: 'exercise' as const,
              enter: showTourDay,
              title: t('Log it'),
              text: t('When you train, tap here. The session opens in your Journal with its weights filled in: tick each set as you do it.'),
            },
          ]
        : []),
      {
        key: 'sessions',
        target: 'plan.sessions',
        section: 'exercise',
        title: t('Your sessions'),
        text: t('Every session in the plan, on a day or not. Open one to rename it, move it to another day or change its exercises; New session adds another.'),
      },
      ...(REMINDERS_SUPPORTED && plan.length > 0
        ? [
            {
              key: 'reminders',
              target: 'plan.reminders',
              section: 'exercise' as const,
              title: t('Workout reminders'),
              text: t('Turn these on for a notification on your training days, at the time you pick.'),
            },
          ]
        : []),
      ...(plan.length > 0
        ? [
            {
              key: 'check',
              target: 'plan.check',
              section: 'exercise' as const,
              title: t('Plan check'),
              text: t(
                'It counts your sets a week for every muscle and checks each one is trained twice, rested 48 hours, and balanced, pushing against pulling. It lists anything worth changing.',
              ),
            },
          ]
        : []),
      {
        key: 'again',
        target: 'plan.again',
        section: 'exercise',
        title: t('Start again'),
        text: t('Your goal or equipment changed? Answer the questions again for a new plan.'),
      },
    ],
    { enabled: active },
  );
  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('plan');
  const weekTarget = useTourTarget('plan.week');
  const sessionTarget = useTourTarget('plan.session');
  const sessionsTarget = useTourTarget('plan.sessions');
  const remindersTarget = useTourTarget('plan.reminders');
  const checkTarget = useTourTarget('plan.check');
  const againTarget = useTourTarget('plan.again');

  return (
    <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
      <ScrollView ref={scrollView} {...scroll} contentContainerStyle={[styles.content, { paddingBottom: 32 + bottom }]}>
        <Text style={[styles.summaryLine, { color: palette.text }]}>
          {[
            settings.cycle
              ? perWeek === 1
                ? t('1 session every {d} days', { d: settings.cycle })
                : t('{n} sessions every {d} days', { n: perWeek, d: settings.cycle })
              : perWeek === 1
                ? t('1 session a week')
                : t('{n} sessions a week', { n: perWeek }),
            goal && t(goal.label),
          ]
            .filter(Boolean)
            .join(' · ')}
        </Text>

        <Repeats cycle={settings.cycle} />

        {/* The week, a day to a column: the session's numeral on its day, today ringed. */}
        <View ref={weekTarget} collapsable={false} style={[styles.weekFrame, { borderColor: palette.border, backgroundColor: palette.card }]}>
          {rows.map((row) => (
            <View key={row[0]} style={styles.week}>
              {row.map((weekday) => {
            if (weekday >= length) return <View key={weekday} style={styles.weekday} />;
            const planned = plan.findIndex((s) => s.weekday === weekday);
            const chosen = weekday === day;
            const isToday = weekday === todayIndex;
            return (
              <Pressable
                key={weekday}
                accessibilityRole="button"
                accessibilityState={{ selected: chosen }}
                accessibilityLabel={`${dayTitle(dateOn(weekday))}. ${planned >= 0 ? t(plan[planned].name) : t('Rest day')}`}
                onPress={() => setDay(weekday)}
                style={({ pressed }) => [
                  styles.weekday,
                  {
                    backgroundColor: chosen ? palette.exerciseSoft : pressed ? palette.cardPressed : 'transparent',
                  },
                  chosen && { borderColor: ink },
                ]}
              >
                <Text style={[styles.weekdayName, { color: chosen ? ink : palette.textMuted }]}>{settings.cycle ? t('Day {n}', { n: weekday + 1 }) : planDayName((dateOn(weekday).getDay() + 6) % 7, undefined, 'short')}</Text>
                <View style={[styles.dateRing, isToday && { borderColor: palette.text }]}>
                  <Text style={[styles.date, { color: palette.text }]}>{dateOn(weekday).getDate()}</Text>
                </View>
                {planned >= 0 ? <SessionMark index={planned} size={20} /> : <View style={[styles.restMark, { backgroundColor: palette.border }]} />}
              </Pressable>
            );
              })}
            </View>
          ))}
        </View>

        <View ref={sessionTarget} collapsable={false}>
          {session ? <SessionPlate session={session} index={plan.indexOf(session)} date={dateOn(day)} /> : <RestDay weekday={day} cycle={settings.cycle} />}
        </View>

        <View ref={sessionsTarget} collapsable={false}>
          <AllSessions plan={plan} cycle={settings.cycle} />
        </View>

        {plan.length > 0 && (
          <View ref={remindersTarget} collapsable={false}>
            <Reminders />
          </View>
        )}

        {/* Always, even before the plan has a session: it says what to add. */}
        <View ref={checkTarget} collapsable={false}>
          <PlanCheck />
        </View>

        <View ref={againTarget} collapsable={false}>
          <SecondaryButton label={t('Answer the questions again')} icon="options-outline" onPress={() => router.push('/train/setup')} />
        </View>
      </ScrollView>
    </View>
  );
}

/** A session as a plate: its numeral and name, what it trains, its exercises, and where to log it. */
function SessionPlate({ session, index, date }: { session: Session; index: number; date: Date }) {
  const palette = usePalette();
  const unit = useWeightUnit();
  const ink = trainInkOf(palette);
  const key = dayKey(date);
  const logged = useJournalDay(key)?.workout;
  const isToday = key === dayKey(new Date());
  const ahead = date > new Date() && !isToday;
  const logTarget = useTourTarget('plan.log');
  return (
    <View style={{ gap: 12 }}>
      <PlateFrame section="exercise">
        <View style={styles.plateHead}>
          <View style={styles.plateTitleRow}>
            <SessionMark index={index} />
            <Text style={[styles.plateTitle, { color: palette.text }]}>{t(session.name)}</Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('Share {session}', { session: t(session.name) })}
              onPress={() => shareText(sessionText(session, unit, dayTitle(date)), t(session.name))}
              style={({ pressed }) => [
                styles.edit,
                styles.iconButton,
                {
                  borderColor: palette.border,
                  backgroundColor: pressed ? palette.cardPressed : palette.card,
                },
              ]}
            >
              <Ionicons name="share-social-outline" size={17} color={palette.text} />
            </Pressable>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={t('Change {session}', {
                session: t(session.name),
              })}
              onPress={() =>
                router.push({
                  pathname: '/train/session/[id]',
                  params: { id: session.id! },
                })
              }
              style={({ pressed }) => [
                styles.edit,
                {
                  borderColor: palette.border,
                  backgroundColor: pressed ? palette.cardPressed : palette.card,
                },
              ]}
            >
              <Ionicons name="create-outline" size={16} color={palette.text} />
              <Text style={[styles.editLabel, { color: palette.text }]}>{t('Edit')}</Text>
            </Pressable>
          </View>
          {session.trains ? <Text style={[styles.trains, { color: palette.textMuted }]}>{t(session.trains)}</Text> : null}
          <Text style={[styles.meta, { color: ink }]}>{session.exercises.length === 1 ? t('1 exercise') : t('{n} exercises', { n: session.exercises.length })}</Text>
        </View>
        {session.exercises.map(({ exercise, sets, reps, kg, bodyweight }, i) => (
          <Pressable
            key={`${exercise.id}-${i}`}
            accessibilityRole="button"
            onPress={() =>
              router.push({
                pathname: '/exercises/[id]',
                params: { id: exercise.id },
              })
            }
            style={({ pressed }) => [
              styles.exercise,
              {
                borderColor: palette.border,
                backgroundColor: pressed ? palette.cardPressed : palette.card,
              },
            ]}
          >
            <Text style={[styles.order, { color: palette.textMuted }]}>{i + 1}</Text>
            <ExerciseThumb id={exercise.id} size={56} />
            <View style={{ flex: 1, gap: 3 }}>
              <Text style={[styles.name, { color: palette.text }]} numberOfLines={2}>
                {tn(exercise.name)}
              </Text>
              <Text style={[styles.dose, { color: palette.textMuted }]}>
                {/s$/.test(reps) ? t('{sets} rounds of {reps}', { sets, reps }) : t('{sets} sets × {reps} reps', { sets, reps })}
                {bodyweight ? ` · ${t('Body weight')}` : kg ? ` · ${weightText(kg, unit)}` : ''}
              </Text>
            </View>
            <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.textMuted} />
          </Pressable>
        ))}
        {session.exercises.length === 0 && (
          <Text
            style={[
              styles.quiet,
              {
                color: palette.textMuted,
                paddingHorizontal: 16,
                paddingBottom: 14,
              },
            ]}
          >
            {t('No exercises yet. Tap Edit to add some.')}
          </Text>
        )}
      </PlateFrame>
      {ahead ? (
        <Text style={[styles.soon, { color: palette.textMuted }]}>{t('It shows in your Journal on its day, ready for your weights.')}</Text>
      ) : (
        <View ref={logTarget} collapsable={false}>
          <PrimaryButton
            label={logged ? t('See it in your Journal') : isToday ? t('Log today’s workout') : t('Log it in your Journal')}
            icon={logged ? 'book-outline' : 'play'}
            onPress={() =>
              router.push({
                pathname: '/journal/[date]',
                params: { date: key },
              })
            }
          />
        </View>
      )}
    </View>
  );
}

function RestDay({ weekday, cycle }: { weekday: number; cycle?: number }) {
  const palette = usePalette();
  return (
    <PlateFrame section="exercise">
      <View style={[styles.plateHead, { paddingBottom: 6 }]}>
        <Text style={[styles.plateTitle, { color: palette.text }]}>{t('Rest day')}</Text>
        <Text style={[styles.body, { color: palette.textMuted }]}>{t('Muscle is rebuilt between sessions, not during them. A walk or a stretch is plenty today.')}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        onPress={() =>
          router.push({
            pathname: '/train/session/[id]',
            params: { id: addSession(weekday) },
          })
        }
        style={({ pressed }) => [styles.rowAction, { borderColor: palette.border }, pressed && { backgroundColor: palette.cardPressed }]}
      >
        <Ionicons name="add" size={18} color={trainInkOf(palette)} />
        <Text style={[styles.rowActionLabel, { color: trainInkOf(palette) }]}>{cycle ? t('Add a session on day {n}', { n: weekday + 1 }) : t('Add a session on {day}', { day: planDayName(weekday, undefined, 'long') })}</Text>
      </Pressable>
    </PlateFrame>
  );
}

/** Every session in the plan, on a day or not, to open and change. */
function AllSessions({ plan, cycle }: { plan: Session[]; cycle?: number }) {
  const palette = usePalette();
  return (
    <View style={{ gap: 8 }}>
      <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Your sessions')}</Text>
      <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
        {plan.map((s, i) => (
          <Pressable
            key={s.id}
            accessibilityRole="button"
            onPress={() =>
              router.push({
                pathname: '/train/session/[id]',
                params: { id: s.id! },
              })
            }
            style={({ pressed }) => [
              styles.sessionRow,
              i > 0 && {
                borderTopWidth: StyleSheet.hairlineWidth,
                borderColor: palette.border,
              },
              pressed && { backgroundColor: palette.cardPressed },
            ]}
          >
            <SessionMark index={i} />
            <View style={{ flex: 1, gap: 1 }}>
              <Text style={[styles.name, { color: palette.text }]}>{t(s.name)}</Text>
              <Text style={[styles.detail, { color: palette.textMuted }]}>
                {(s.weekday === null ? t('Not on a day') : planDayName(s.weekday, cycle, 'long')) +
                  ' · ' +
                  (s.exercises.length === 1 ? t('1 exercise') : t('{n} exercises', { n: s.exercises.length }))}
              </Text>
            </View>
            <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.textMuted} />
          </Pressable>
        ))}
        <Pressable
          accessibilityRole="button"
          onPress={() =>
            router.push({
              pathname: '/train/session/[id]',
              params: { id: addSession(null) },
            })
          }
          style={({ pressed }) => [
            styles.rowAction,
            plan.length === 0 && { borderTopWidth: 0 },
            { borderColor: palette.border },
            pressed && { backgroundColor: palette.cardPressed },
          ]}
        >
          <Ionicons name="add" size={18} color={trainInkOf(palette)} />
          <Text style={[styles.rowActionLabel, { color: trainInkOf(palette) }]}>{t('New session')}</Text>
        </Pressable>
      </View>
    </View>
  );
}

/** How the plan repeats: every week, or every few days, with the number of days. */
function Repeats({ cycle }: { cycle?: number }) {
  const palette = usePalette();
  const ink = trainInkOf(palette);
  const option = (label: string, on: boolean, onPress: () => void) => (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: on }}
      onPress={onPress}
      style={({ pressed }) => [
        styles.repeatOption,
        { borderColor: on ? ink : palette.border, backgroundColor: on ? palette.exerciseSoft : pressed ? palette.cardPressed : palette.card },
      ]}
    >
      <Text style={[styles.repeatLabel, { color: on ? ink : palette.text }]}>{label}</Text>
    </Pressable>
  );
  const step = (icon: IconName, label: string, to: number) => {
    const off = to < CYCLE_MIN || to > CYCLE_MAX;
    return (
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled: off }}
        disabled={off}
        onPress={() => setPlanCycle(to)}
        style={({ pressed }) => [styles.stepButton, { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card, opacity: off ? 0.4 : 1 }]}
      >
        <Ionicons name={icon} size={18} color={palette.text} />
      </Pressable>
    );
  };
  return (
    <View style={{ gap: 8 }}>
      <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Repeats')}</Text>
      <View style={styles.repeatRow}>
        {option(t('Every week'), !cycle, () => setPlanCycle(null))}
        {option(t('Every few days'), !!cycle, () => !cycle && setPlanCycle(7))}
      </View>
      {cycle ? (
        <View style={styles.repeatRow}>
          {step('remove', t('Fewer days'), cycle - 1)}
          <Text style={[styles.cycleDays, { color: palette.text }]}>{t('Every {d} days', { d: cycle })}</Text>
          {step('add', t('More days'), cycle + 1)}
        </View>
      ) : null}
    </View>
  );
}

export function PrimaryButton({ label, icon, onPress }: { label: string; icon: IconName; onPress: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.primary,
        {
          backgroundColor: shellColor(palette, 'exercise'),
          opacity: pressed ? 0.88 : 1,
        },
      ]}
    >
      <Ionicons name={icon} size={17} color={onShell(palette)} />
      <Text style={[styles.primaryLabel, { color: onShell(palette) }]}>{label}</Text>
    </Pressable>
  );
}

export function SecondaryButton({ label, icon, onPress }: { label: string; icon: IconName; onPress: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.primary,
        styles.secondary,
        {
          borderColor: palette.border,
          backgroundColor: pressed ? palette.cardPressed : palette.card,
        },
      ]}
    >
      <Ionicons name={icon} size={17} color={palette.text} />
      <Text style={[styles.primaryLabel, { color: palette.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: 16,
    paddingTop: 16,
    gap: 22,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
  headline: { fontFamily: DISPLAY, fontSize: 30, lineHeight: 36 },
  body: { fontSize: 15, lineHeight: 22 },
  caption: CAPTION,
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  question: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  name: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  numeral: {
    fontFamily: DISPLAY_ITALIC,
    fontSize: 17,
    lineHeight: 23,
    minWidth: 26,
  },
  detail: { fontSize: 13, lineHeight: 18 },
  primary: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 48,
    borderRadius: 8,
    paddingHorizontal: 16,
  },
  secondary: { borderWidth: 1 },
  primaryLabel: { fontSize: 15, fontWeight: '600' },
  summaryLine: { fontFamily: DISPLAY, fontSize: 20, lineHeight: 26 },
  weekFrame: { borderWidth: 1, borderRadius: 10, padding: 3, gap: 3 },
  week: { flexDirection: 'row', gap: 3 },
  repeatRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  repeatOption: { flex: 1, minHeight: 44, borderWidth: 1, borderRadius: 8, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10 },
  repeatLabel: { fontSize: 14, fontWeight: '600' },
  stepButton: { width: 44, height: 44, borderWidth: 1, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  cycleDays: { flex: 1, textAlign: 'center', fontFamily: DISPLAY, fontSize: 18, lineHeight: 24 },
  weekday: {
    flex: 1,
    alignItems: 'center',
    gap: 4,
    paddingTop: 8,
    paddingBottom: 8,
    borderRadius: 7,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  weekdayName: { fontSize: 12, fontWeight: '600' },
  dateRing: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 1.5,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  date: { fontSize: 15, fontWeight: '500', fontVariant: ['tabular-nums'] },
  mark: {
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  markLetter: { fontFamily: DISPLAY_BOLD, textAlign: 'center' },
  restMark: { width: 12, height: 2, marginVertical: 9 },
  plateHead: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    gap: 4,
  },
  plateTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  plateTitle: {
    flex: 1,
    fontFamily: DISPLAY_BOLD,
    fontSize: 24,
    lineHeight: 30,
  },
  edit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    height: 40,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  editLabel: { fontSize: 14, fontWeight: '600' },
  iconButton: { width: 40, paddingHorizontal: 0, justifyContent: 'center' },
  trains: { fontFamily: DISPLAY_ITALIC, fontSize: 15, lineHeight: 20 },
  meta: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    letterSpacing: 0.2,
    marginTop: 4,
  },
  quiet: { fontFamily: DISPLAY_ITALIC, fontSize: 15, lineHeight: 21 },
  exercise: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingStart: 12,
    paddingEnd: 14,
    paddingVertical: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  order: {
    fontSize: 13,
    fontWeight: '600',
    minWidth: 14,
    textAlign: 'center',
    fontVariant: ['tabular-nums'],
  },
  dose: { fontSize: 14, lineHeight: 19, fontVariant: ['tabular-nums'] },
  soon: {
    ...CAPTION,
    fontSize: 14,
    lineHeight: 19,
    textAlign: 'center',
    paddingHorizontal: 12,
  },
  rowAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    minHeight: 48,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  rowActionLabel: { fontSize: 14, fontWeight: '600' },
  sessionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
});

/**
 * Drawn again only when what it's given changes. Its tab's screen is drawn again each time the
 * tab comes into view, and without this, all of this page (and the switch's other page) with it.
 */
export const PlanView = memo(PlanViewPage);
