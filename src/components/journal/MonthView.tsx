import Ionicons from '@expo/vector-icons/Ionicons';
import { memo, startTransition, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { burnedOn } from '../../data/burn';
import { totalsOf } from '../../data/foodBenefits';
import { formatNumber } from '../../data/format';
import { dayKey, weekdayOf, type DayLog } from '../../data/journal';
import { dateOf, dayTitle, monthTitle, shortDay, weekdayName } from '../../dates';
import { CAPTION, DISPLAY } from '../../fonts';
import { dirIcon, t } from '../../i18n';
import { useBurnPerson } from '../../profile';
import { readableOnWhite, shellColor, usePalette } from '../../theme';
import { foodInk } from '../eat/TodayLog';
import { EXERCISE_PICTURES } from '../exercises/exercisePictures.generated';
import { RAIL_FROM, RAIL_WIDTH } from '../ui/TabBar';
import { Text } from '../ui/Text';
import { useTour, useTourTarget } from '../../tour';
import { DayPage, noteInk, trainInk, type DayPart } from './DayPage';

const GAP = 4;
const MAX_WIDTH = 680;
const MARGIN = 16;

/** The picture a trained day shows: its first exercise that has one. */
export function leadPicture(log: DayLog | undefined) {
  const lead = log?.workout?.exercises.find((e) => EXERCISE_PICTURES[e.exercise.id]);
  if (lead) return EXERCISE_PICTURES[lead.exercise.id];
  const cardio = log?.cardio?.find((c) => c.activity.picture && EXERCISE_PICTURES[c.activity.picture]);
  return cardio ? EXERCISE_PICTURES[cardio.activity.picture!] : undefined;
}

/** Whether a day had any training: a workout or cardio. */
export function trained(log: DayLog | undefined): boolean {
  return !!log?.workout || !!log?.cardio?.length;
}

/**
 * The journal a month at a time: a grid of days, each trained day holding a small picture of its
 * workout on crimson, each fed day a green rule, and under it the chosen day's page.
 */
function MonthViewPage({ journal, active = true }: { journal: Map<string, DayLog>; active?: boolean }) {
  const palette = usePalette();
  const screen = useWindowDimensions();
  const person = useBurnPerson();
  const today = new Date();
  const [month, setMonth] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [chosen, setChosen] = useState(dayKey(today));
  /** The chosen day's open block. */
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

  // The totals are for the chosen day's week, Monday to Sunday.
  const chosenDate = dateOf(chosen);
  const monday = new Date(chosenDate.getFullYear(), chosenDate.getMonth(), chosenDate.getDate() - weekdayOf(chosenDate));
  const weekLogs = Array.from({ length: 7 }, (_, i) => journal.get(dayKey(new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i)))).filter(
    (l): l is DayLog => !!l,
  );
  const thisWeek = dayKey(monday) === dayKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() - weekdayOf(today)));
  const workouts = weekLogs.filter(trained);
  // Today's food isn't all in yet, so it's left out of the day's average.
  const fed = weekLogs.filter((l) => l.foods.length && l.date !== dayKey(today));
  const kcal = fed.length ? fed.reduce((n, l) => n + totalsOf(l.foods).kcal, 0) / fed.length : 0;
  // What the week's training burned, each day at the weight logged by then (see data/burn.ts).
  const burnedTotal = workouts.reduce((n, l) => n + (burnedOn(journal, l.date, person) ?? 0), 0);

  // The page under the grid always belongs to the month on screen. The new month is drawn without
  // holding the screen up, so the arrow shows its press straight away; quick taps each count, from
  // the month the last one asked for.
  const aimedMonth = useRef(month);
  const shift = (by: number) => {
    const from = aimedMonth.current;
    const next = new Date(from.getFullYear(), from.getMonth() + by, 1);
    aimedMonth.current = next;
    startTransition(() => {
      setMonth(next);
      setChosen(dayIn(next));
    });
  };
  const train = trainInk(palette);
  const food = foodInk(palette);
  const chosenPast = chosen <= dayKey(today);
  const todayKey = dayKey(today);

  // The first time: the switch, the calendar and its marks, then the chosen day's page, block by
  // block, and the backup at the foot. Each step starts from today with its blocks shut.
  const toToday = () => {
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    aimedMonth.current = start;
    setMonth(start);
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
        key: 'note',
        target: 'journal.note',
        section: 'anatomy',
        enter: () => setOpen(null),
        title: t('The day’s notes'),
        text: t('Open Notes to write anything about the day: how you slept, how you felt, what to change next time. A day with a note shows a small leaf on the calendar.'),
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
          <Weekdays cell={cell} />
          {/* Every week stays drawn while a block is open, so nothing above the page moves. */}
          {weeks.map((week, w) => (
            <View key={w} style={styles.week}>
              {week.map((date, d) => {
                if (!date) return <View key={d} style={{ width: cell }} />;
                const key = dayKey(date);
                const log = journal.get(key);
                return (
                  <DayCell
                    key={d}
                    dateKey={key}
                    log={log}
                    burn={trained(log) ? burnedOn(journal, key, person) : undefined}
                    cell={cell}
                    isToday={key === todayKey}
                    isChosen={key === chosen}
                    future={key > todayKey}
                    onChoose={setChosen}
                  />
                );
              })}
            </View>
          ))}
        </View>

        {/* The key to the marks, as under a plate. */}
        <Legend />

        {/* The chosen week's totals, a line each for its training and its food. */}
        {(workouts.length > 0 || fed.length > 0) && (
          <View style={[styles.totals, { borderColor: palette.border }]}>
            <Text style={[styles.totalsTitle, { color: palette.textMuted }]}>
              {thisWeek ? t('This week') : t('Week of {date}', { date: shortDay(monday) })}
            </Text>
            {workouts.length > 0 && (
              <Text style={[styles.total, { color: train }]}>
                {[
                  workouts.length === 1 ? t('1 day trained') : t('{n} days trained', { n: workouts.length }),
                  burnedTotal > 0 ? t('about {kcal} kcal burned', { kcal: formatNumber(Math.round(burnedTotal / 10) * 10) }) : null,
                ]
                  .filter(Boolean)
                  .join(' · ')}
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

/**
 * A day in the grid: its date, its workout's picture on crimson, what that burned, a green rule for
 * food and a leaf for a note. Drawn again only when one of those changes, so choosing a day or
 * opening a block draws two days again, not the whole month.
 */
const DayCell = memo(function DayCell({
  dateKey,
  log,
  burn,
  cell,
  isToday,
  isChosen,
  future,
  onChoose,
}: {
  dateKey: string;
  log: DayLog | undefined;
  burn: number | undefined;
  cell: number;
  isToday: boolean;
  isChosen: boolean;
  future: boolean;
  onChoose: (key: string) => void;
}) {
  const palette = usePalette();
  const date = dateOf(dateKey);
  const picture = leadPicture(log);
  const didTrain = trained(log);
  // The chosen day in the journal's sepia, so it isn't taken for today's ink ring.
  const chosenInk = palette.dark ? shellColor(palette, 'anatomy') : readableOnWhite(palette.anatomy);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isChosen }}
      accessibilityLabel={[dayTitle(date), log?.workout ? t(log.workout.name) : null, log?.cardio?.length ? t('Cardio') : null, log?.foods.length ? t('Food logged') : null, log?.note ? t('Note') : null]
        .filter(Boolean)
        .join('. ')}
      onPress={() => onChoose(dateKey)}
      style={({ pressed }) => [
        styles.cell,
        {
          width: cell,
          height: Math.round(cell * 1.28),
          // Days still to come are left blank, like a printed page's.
          borderColor: isChosen ? chosenInk : future ? 'transparent' : palette.border,
          borderWidth: isChosen ? 2 : 1,
          backgroundColor: didTrain ? palette.exerciseSoft : pressed ? palette.cardPressed : future ? 'transparent' : palette.card,
        },
      ]}
    >
      {picture && (
        <View style={[styles.pictureBox, burn !== undefined && styles.pictureAboveBurn]}>
          <Image fadeDuration={0} resizeMethod="resize" source={picture.start} resizeMode="contain" style={styles.picture} accessibilityIgnoresInvertColors />
        </View>
      )}
      {/* On a picture the date sits on a paper backing, like a plate label. */}
      <View style={[styles.dateRing, picture && { backgroundColor: `${palette.card}e6` }, isToday && { borderColor: palette.text, backgroundColor: palette.card }]}>
        <Text style={[styles.date, { color: future ? palette.textMuted : palette.text }]}>{date.getDate()}</Text>
      </View>
      {/* What the day's workout burned, under its picture. */}
      {burn !== undefined && (
        <Text style={[styles.burn, { color: trainInk(palette) }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7} maxFontSizeMultiplier={1.2}>
          {t('{kcal} kcal', { kcal: formatNumber(Math.round(burn / 10) * 10) })}
        </Text>
      )}
      {log?.foods.length ? <View style={[styles.foodRule, { backgroundColor: foodInk(palette) }]} /> : null}
      {/* A day with a note has a small leaf in its top corner. */}
      {log?.note ? (
        <View style={[styles.noteMark, picture && { backgroundColor: `${palette.card}e6` }]}>
          <Ionicons name="document-text" size={11} color={noteInk(palette)} />
        </View>
      ) : null}
    </Pressable>
  );
});

/** The days of the week over the grid, Monday first. */
const Weekdays = memo(function Weekdays({ cell }: { cell: number }) {
  const palette = usePalette();
  return (
    <View style={styles.week}>
      {Array.from({ length: 7 }, (_, d) => (
        <Text key={d} style={[styles.weekday, { width: cell, color: palette.textMuted }]}>
          {weekdayName(d, 'narrow')}
        </Text>
      ))}
    </View>
  );
});

/** The key to the marks, as under a plate; the same for every month. */
const Legend = memo(function Legend() {
  const palette = usePalette();
  return (
    <View style={styles.legend}>
      <View style={styles.legendItem}>
        <View style={[styles.legendTrain, { backgroundColor: palette.exerciseSoft, borderColor: trainInk(palette) }]} />
        <Text style={[styles.legendLabel, { color: palette.textMuted }]}>{t('Workout')}</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.legendFood, { backgroundColor: foodInk(palette) }]} />
        <Text style={[styles.legendLabel, { color: palette.textMuted }]}>{t('Food logged')}</Text>
      </View>
      <View style={styles.legendItem}>
        <Ionicons name="document-text" size={13} color={noteInk(palette)} />
        <Text style={[styles.legendLabel, { color: palette.textMuted }]}>{t('Note')}</Text>
      </View>
      <View style={styles.legendItem}>
        <View style={[styles.legendToday, { borderColor: palette.text }]} />
        <Text style={[styles.legendLabel, { color: palette.textMuted }]}>{t('Today')}</Text>
      </View>
    </View>
  );
});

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
  // Room under the picture for what the workout burned.
  pictureAboveBurn: { bottom: 17 },
  burn: { position: 'absolute', start: 1, end: 1, bottom: 7, fontSize: 9, lineHeight: 11, fontWeight: '700', textAlign: 'center', fontVariant: ['tabular-nums'] },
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
  noteMark: {
    position: 'absolute',
    top: 3,
    end: 3,
    width: 15,
    height: 15,
    borderRadius: 3,
    alignItems: 'center',
    justifyContent: 'center',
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
  totalsTitle: { ...CAPTION, fontSize: 14, lineHeight: 19 },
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

/**
 * Drawn again only when what it's given changes. Its tab's screen is drawn again each time the
 * tab comes into view, and without this, all of this page (and the switch's other page) with it.
 */
export const MonthView = memo(MonthViewPage);
