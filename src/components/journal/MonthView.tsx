import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { totalsOf } from '../../data/foodBenefits';
import { formatNumber } from '../../data/format';
import { dayKey, weekdayOf, type DayLog } from '../../data/journal';
import { dayTitle, monthTitle, weekdayName } from '../../dates';
import { CAPTION, DISPLAY } from '../../fonts';
import { dirIcon, t } from '../../i18n';
import { readableOnWhite, shellColor, usePalette } from '../../theme';
import { foodInk } from '../eat/TodayLog';
import { EXERCISE_PICTURES } from '../exercises/exercisePictures.generated';
import { RAIL_FROM, RAIL_WIDTH } from '../ui/TabBar';
import { Text } from '../ui/Text';
import { useTour, useTourTarget } from '../../tour';
import { DayPage, trainInk, type DayPart } from './DayPage';

const GAP = 4;
const MAX_WIDTH = 680;
const MARGIN = 16;

/** The picture a trained day shows: its first exercise that has one. */
export function leadPicture(log: DayLog | undefined) {
  const lead = log?.workout?.exercises.find((e) => EXERCISE_PICTURES[e.exercise.id]);
  return lead ? EXERCISE_PICTURES[lead.exercise.id] : undefined;
}

/**
 * The journal a month at a time: a grid of days, each trained day holding a small picture of its
 * workout on crimson, each fed day a green rule, and under it the chosen day's page.
 */
export function MonthView({ journal, active = true }: { journal: Map<string, DayLog>; active?: boolean }) {
  const palette = usePalette();
  const screen = useWindowDimensions();
  const today = new Date();
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [chosen, setChosen] = useState(dayKey(today));
  /** The chosen day's open block; while one is open the calendar shows only its week. */
  const [open, setOpen] = useState<DayPart | null>(null);

  /** The day to open in a month: today when it's in it, else its last logged day, else its first. */
  const dayIn = (shown: Date) => {
    if (shown.getFullYear() === today.getFullYear() && shown.getMonth() === today.getMonth()) return dayKey(today);
    const prefix = dayKey(shown).slice(0, 7);
    const logged = [...journal.keys()].filter((k) => k.startsWith(prefix)).sort();
    return logged[logged.length - 1] ?? dayKey(shown);
  };

  const room = screen.width >= RAIL_FROM ? screen.width - RAIL_WIDTH : screen.width;
  const cell = Math.floor((Math.min(room, MAX_WIDTH) - MARGIN * 2 - GAP * 6) / 7);

  // The month's days, padded to whole weeks from Monday.
  const first = weekdayOf(month);
  const length = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const slots = Array.from({ length: Math.ceil((first + length) / 7) * 7 }, (_, i) => {
    const day = i - first + 1;
    return day >= 1 && day <= length ? new Date(month.getFullYear(), month.getMonth(), day) : null;
  });
  const weeks = Array.from({ length: slots.length / 7 }, (_, w) => slots.slice(w * 7, w * 7 + 7));

  const logs = slots.flatMap((d) => (d ? (journal.get(dayKey(d)) ?? []) : []));
  const workouts = logs.filter((l) => l.workout);
  // Today's food isn't all in yet, so it's left out of the day's average.
  const fed = logs.filter((l) => l.foods.length && l.date !== dayKey(today));
  const kcal = fed.length ? fed.reduce((n, l) => n + totalsOf(l.foods).kcal, 0) / fed.length : 0;

  // The page under the grid always belongs to the month on screen.
  const shift = (by: number) => {
    const next = new Date(month.getFullYear(), month.getMonth() + by, 1);
    setMonth(next);
    setChosen(dayIn(next));
  };
  const train = trainInk(palette);
  const food = foodInk(palette);
  const chosenInk = palette.dark ? shellColor(palette, 'anatomy') : readableOnWhite(palette.anatomy);
  const chosenPast = chosen <= dayKey(today);

  // The first time: the switch, the calendar and its marks, then the chosen day's page, block by
  // block, and the backup at the foot. Each step starts from today with its blocks shut.
  const toToday = () => {
    setMonth(new Date(today.getFullYear(), today.getMonth(), 1));
    setChosen(dayKey(today));
    setOpen(null);
  };
  useTour(
    'journal',
    [
      {
        key: 'switch',
        target: 'journal.switch',
        section: 'anatomy',
        enter: toToday,
        title: t('Month, or list'),
        text: t('See your days as a calendar, a month at a time, or as a list of the days you logged. Tap here or swipe sideways.'),
      },
      {
        key: 'month',
        target: 'journal.month',
        section: 'anatomy',
        enter: toToday,
        title: t('Your month'),
        text: t(
          'A day you trained is shaded red and shows its first exercise; a green line under a day means food was logged; today is ringed. Tap a day to open its page below. The arrows go to other months.',
        ),
      },
      ...(chosenPast
        ? [
            {
              key: 'weight',
              target: 'journal.weight',
              section: 'anatomy' as const,
              title: t('Your body weight'),
              text: t('Type the day’s body weight here, in kg or lb as set in the app. Leave it empty on days you don’t weigh yourself.'),
            },
          ]
        : []),
      {
        key: 'training',
        target: 'journal.training',
        section: 'exercise',
        enter: () => setOpen(null),
        title: t('The day’s training'),
        text: t(
          'Tap Training to open the day’s workout. The session your plan has for that day is filled in: change any weight or reps, then tick each set as you do it, or tap All sets done. Last time’s numbers show with each exercise, so you can beat them.',
        ),
      },
      {
        key: 'food',
        target: 'journal.food',
        section: 'food',
        enter: () => setOpen(null),
        title: t('The day’s food'),
        text: t('Its line shows the day’s calories, protein and water. Open it to see what you ate and what it fed, or to add food to that day.'),
      },
      {
        key: 'backup',
        target: 'journal.backup',
        section: 'anatomy',
        enter: () => setOpen(null),
        title: t('Keep a copy'),
        text: t(
          'Your days stay on this phone, with no account. Save them to a file to keep a copy or to move to a new phone, then tap Read a file there to bring them back.',
        ),
      },
    ],
    { enabled: active },
  );
  const monthTarget = useTourTarget('journal.month');

  return (
    <View style={{ gap: 20 }}>
      <View style={{ gap: 10 }}>
        <View style={styles.monthBar}>
          <MonthButton icon={dirIcon('chevron-back')} label={t('Previous month')} onPress={() => shift(-1)} />
          <Text style={[styles.month, { color: palette.text }]}>{monthTitle(month)}</Text>
          <MonthButton icon={dirIcon('chevron-forward')} label={t('Next month')} onPress={() => shift(1)} />
        </View>

        <View ref={monthTarget} collapsable={false} style={{ gap: GAP }}>
          <View style={styles.week}>
            {Array.from({ length: 7 }, (_, d) => (
              <Text key={d} style={[styles.weekday, { width: cell, color: palette.textMuted }]}>
                {weekdayName(d, 'narrow')}
              </Text>
            ))}
          </View>
          {weeks
            .filter((week) => !open || week.some((day) => day && dayKey(day) === chosen))
            .map((week, w) => (
              <View key={w} style={styles.week}>
                {week.map((date, d) => {
                  if (!date) return <View key={d} style={{ width: cell }} />;
                  const key = dayKey(date);
                  const log = journal.get(key);
                  const picture = leadPicture(log);
                  const isToday = key === dayKey(today);
                  const isChosen = key === chosen;
                  const future = date > today && !isToday;
                  return (
                    <Pressable
                      key={d}
                      accessibilityRole="button"
                      accessibilityState={{ selected: isChosen }}
                      accessibilityLabel={[dayTitle(date), log?.workout ? t(log.workout.name) : null, log?.foods.length ? t('Food logged') : null]
                        .filter(Boolean)
                        .join('. ')}
                      onPress={() => setChosen(key)}
                      style={({ pressed }) => [
                        styles.cell,
                        {
                          width: cell,
                          height: Math.round(cell * 1.28),
                          // Days still to come are left blank, like a printed page's.
                          // The chosen day in the journal's sepia, so it isn't taken for today's ink ring.
                          borderColor: isChosen ? chosenInk : future ? 'transparent' : palette.border,
                          borderWidth: isChosen ? 2 : 1,
                          backgroundColor: log?.workout
                            ? palette.exerciseSoft
                            : pressed
                              ? palette.cardPressed
                              : future
                                ? 'transparent'
                                : palette.card,
                        },
                      ]}
                    >
                      {picture && (
                        <View style={styles.pictureBox}>
                          <Image source={picture.start} resizeMode="contain" style={styles.picture} accessibilityIgnoresInvertColors />
                        </View>
                      )}
                      {/* On a picture the date sits on a paper backing, like a plate label. */}
                      <View
                        style={[
                          styles.dateRing,
                          picture && { backgroundColor: `${palette.card}e6` },
                          isToday && {
                            borderColor: palette.text,
                            backgroundColor: palette.card,
                          },
                        ]}
                      >
                        <Text
                          style={[
                            styles.date,
                            {
                              color: future ? palette.textMuted : palette.text,
                            },
                          ]}
                        >
                          {date.getDate()}
                        </Text>
                      </View>
                      {log?.foods.length ? <View style={[styles.foodRule, { backgroundColor: food }]} /> : null}
                    </Pressable>
                  );
                })}
              </View>
            ))}
        </View>

        {/* The key to the marks, as under a plate. */}
        {!open && (
          <View style={styles.legend}>
            <View style={styles.legendItem}>
              <View style={[styles.legendTrain, { backgroundColor: palette.exerciseSoft, borderColor: train }]} />
              <Text style={[styles.legendLabel, { color: palette.textMuted }]}>{t('Workout')}</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendFood, { backgroundColor: food }]} />
              <Text style={[styles.legendLabel, { color: palette.textMuted }]}>{t('Food logged')}</Text>
            </View>
            <View style={styles.legendItem}>
              <View style={[styles.legendToday, { borderColor: palette.text }]} />
              <Text style={[styles.legendLabel, { color: palette.textMuted }]}>{t('Today')}</Text>
            </View>
          </View>
        )}

        {/* The month's totals, a line each for its training and its food. */}
        {!open && (workouts.length > 0 || fed.length > 0) && (
          <View style={[styles.totals, { borderColor: palette.border }]}>
            {workouts.length > 0 && (
              <Text style={[styles.total, { color: train }]}>
                {workouts.length === 1 ? t('1 workout') : t('{n} workouts', { n: workouts.length })}
              </Text>
            )}
            {fed.length > 0 && (
              <Text style={[styles.total, { color: food }]}>
                {t('{kcal} kcal a day on average', {
                  kcal: formatNumber(Math.round(kcal / 10) * 10),
                })}
              </Text>
            )}
          </View>
        )}
      </View>

      <DayPage
        date={chosen}
        log={journal.get(chosen)}
        journal={journal}
        open={open}
        onToggle={(part) => setOpen((o) => (o === part ? null : part))}
        tour
      />
    </View>
  );
}

function MonthButton({ icon, label, onPress }: { icon: 'chevron-back' | 'chevron-forward'; label: string; onPress: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => [
        styles.monthButton,
        {
          borderColor: palette.border,
          backgroundColor: pressed ? palette.cardPressed : palette.card,
        },
      ]}
    >
      <Ionicons name={icon} size={20} color={palette.text} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  monthBar: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  month: {
    flex: 1,
    fontFamily: DISPLAY,
    fontSize: 24,
    lineHeight: 30,
    textAlign: 'center',
  },
  monthButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  week: { flexDirection: 'row', gap: GAP },
  weekday: { fontSize: 12, fontWeight: '600', textAlign: 'center' },
  cell: { borderRadius: 6, overflow: 'hidden' },
  pictureBox: { position: 'absolute', start: 1, end: 1, top: 13, bottom: 5 },
  picture: { width: '100%', height: '100%' },
  dateRing: {
    position: 'absolute',
    top: 2,
    start: 2,
    minWidth: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 2,
  },
  date: {
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '600',
    fontVariant: ['tabular-nums'],
  },
  foodRule: {
    position: 'absolute',
    start: 5,
    end: 5,
    bottom: 4,
    height: 3,
    borderRadius: 1.5,
  },
  legend: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 16,
    rowGap: 6,
    marginTop: 2,
  },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendTrain: { width: 14, height: 14, borderRadius: 3, borderWidth: 1 },
  legendFood: { width: 14, height: 3, borderRadius: 1.5 },
  legendToday: { width: 14, height: 14, borderRadius: 7, borderWidth: 1.5 },
  legendLabel: { ...CAPTION, fontSize: 14, lineHeight: 18 },
  totals: {
    gap: 2,
    paddingTop: 10,
    marginTop: 2,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  total: {
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '600',
    letterSpacing: 0.2,
    fontVariant: ['tabular-nums'],
  },
});
