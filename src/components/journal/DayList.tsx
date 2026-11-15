import { memo, useMemo } from 'react';
import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { FlatList, Image, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import { totalsOf } from '../../data/foodBenefits';
import { formatNumber } from '../../data/format';
import { dayKey, weekdayOf, type DayLog } from '../../data/journal';
import { dateOf, shortDay, weekdayName } from '../../dates';
import { CAPTION, DISPLAY, DISPLAY_ITALIC } from '../../fonts';
import { dirIcon, listSeparator, t } from '../../i18n';
import { usePalette } from '../../theme';
import { foodInk } from '../eat/TodayLog';
import { Text } from '../ui/Text';
import { noteInk, trainInk } from './DayPage';
import { minutesText } from './CardioLog';
import { leadPicture } from './MonthView';

/** A day of the week in the list: its log, or nothing when nothing was logged. */
interface ListDay {
  key: string;
  date: Date;
  log: DayLog | null;
  isToday: boolean;
  future: boolean;
}

/** A week of the list: its title, and its days latest first. */
interface ListWeek {
  key: string;
  title: string;
  days: ListDay[];
}

const logged = (log: DayLog | undefined): log is DayLog => !!log && (!!log.workout || !!log.cardio?.length || log.foods.length > 0 || !!log.note);

/**
 * The journal as a list, newest first all the way down: a week to a group with the newest week
 * first, and in each week the days still to come on top, then today, then the days before it: each day's date in the margin, its workout by name on one
 * line, its food on the next, and its picture; a day with nothing logged is a short row.
 *
 * It scrolls itself, a week at a time: only the weeks on screen and a few either side are drawn,
 * more as it's scrolled. It has a week for every week since the first day logged, and drawn all at
 * once (with a picture on each day trained) it took half a second to switch to, a little more
 * every week the app was used.
 */
function DayListPage({ journal, contentContainerStyle }: { journal: Map<string, DayLog>; contentContainerStyle?: StyleProp<ViewStyle> }) {
  const palette = usePalette();
  const now = new Date();
  const todayKey = dayKey(new Date(now.getFullYear(), now.getMonth(), now.getDate()));
  const { weeks, empty } = useMemo(() => weeksOf(journal, todayKey), [journal, todayKey]);
  return (
    <FlatList
      data={weeks}
      keyExtractor={weekKey}
      renderItem={renderWeek}
      ItemSeparatorComponent={WeekGap}
      ListHeaderComponent={
        empty ? (
          <Text style={[styles.empty, { color: palette.textMuted }]}>
            {t('Nothing logged yet. Log a workout from Train, or what you eat from Eat, and each day shows here.')}
          </Text>
        ) : undefined
      }
      contentContainerStyle={contentContainerStyle}
      // A few weeks to fill the screen as it's switched to; the rest a couple at a time.
      initialNumToRender={3}
      maxToRenderPerBatch={2}
      windowSize={7}
    />
  );
}

const weekKey = (week: ListWeek) => week.key;
const renderWeek = ({ item }: { item: ListWeek }) => <WeekBlock week={item} />;
const WeekGap = () => <View style={styles.weekGap} />;

/** Every week from this one back to the one with the first day logged, Monday to Sunday. */
function weeksOf(journal: Map<string, DayLog>, todayKey: string): { weeks: ListWeek[]; empty: boolean } {
  const today = dateOf(todayKey);
  const days = [...journal.values()].filter(logged);

  // Every week from this one back to the one with the first day logged, Monday to Sunday.
  const thisMonday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - weekdayOf(today));
  const first = days.reduce<Date>((earliest, d) => {
    const date = dateOf(d.date);
    return date < earliest ? date : earliest;
  }, today);
  const firstMonday = new Date(first.getFullYear(), first.getMonth(), first.getDate() - weekdayOf(first));
  const weeks: ListWeek[] = [];
  for (
    let monday = thisMonday, n = 0;
    monday >= firstMonday;
    n++, monday = new Date(thisMonday.getFullYear(), thisMonday.getMonth(), thisMonday.getDate() - 7 * n)
  ) {
    const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
    const title = n === 0 ? t('This week') : n === 1 ? t('Last week') : `${shortDay(monday)} – ${shortDay(sunday)}`;
    const week: ListDay[] = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i);
      const key = dayKey(date);
      const log = journal.get(key);
      week.push({ key, date, log: logged(log) ? log : null, isToday: key === todayKey, future: date > today });
    }
    // Latest first, so the days to come sit above the days gone by.
    weeks.push({ key: dayKey(monday), title, days: week.reverse() });
  }
  return { weeks, empty: days.length === 0 };
}

/** A week: its title over its days. Drawn again only when one of its days changes. */
const WeekBlock = memo(
  function WeekBlock({ week }: { week: ListWeek }) {
    const palette = usePalette();
    return (
      <View style={{ gap: 8 }}>
        <Text style={[styles.caption, { color: palette.textMuted }]}>{week.title}</Text>
        <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
          {week.days.map((day, i) =>
            day.log ? <DayRow key={day.key} day={day.log} first={i === 0} isToday={day.isToday} /> : <EmptyDayRow key={day.key} day={day} first={i === 0} />,
          )}
        </View>
      </View>
    );
  },
  // The list works its weeks out afresh when the journal changes; a week whose days are the same
  // (each day keeps its very object until it changes) is left as it was drawn.
  (a, b) => a.week.title === b.week.title && a.week.days.length === b.week.days.length && a.week.days.every((d, i) => d.log === b.week.days[i].log && d.isToday === b.week.days[i].isToday && d.future === b.week.days[i].future),
);

/** The date in the margin, like a daybook's; today's on a tint. */
function Margin({ date, isToday }: { date: Date; isToday: boolean }) {
  const palette = usePalette();
  return (
    <View style={[styles.margin, { borderColor: palette.border }, isToday && { backgroundColor: palette.cardPressed }]}>
      <Text style={[styles.weekday, { color: isToday ? palette.text : palette.textMuted }]}>{weekdayName(weekdayOf(date), 'short')}</Text>
      <Text style={[styles.day, { color: palette.text }, isToday && styles.today]}>{date.getDate()}</Text>
    </View>
  );
}

/** A day with nothing logged: a short row, which opens the day like the calendar does; days still to come are faint. */
function EmptyDayRow({ day, first }: { day: ListDay; first: boolean }) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: day.future }}
      disabled={day.future}
      onPress={() => router.push({ pathname: '/journal/[date]', params: { date: day.key } })}
      style={({ pressed }) => [
        styles.row,
        styles.emptyRow,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
        day.future && { opacity: 0.45 },
        pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      <Margin date={day.date} isToday={day.isToday} />
      <Text style={[styles.line, { flex: 1, color: palette.textMuted }]}>{day.future ? '' : t('Nothing logged')}</Text>
      {!day.future && <Ionicons name={dirIcon('chevron-forward')} size={16} color={palette.textMuted} />}
    </Pressable>
  );
}

function DayRow({ day, first, isToday }: { day: DayLog; first: boolean; isToday: boolean }) {
  const palette = usePalette();
  const date = dateOf(day.date);
  const picture = leadPicture(day);
  const totals = day.foods.length ? totalsOf(day.foods) : null;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/journal/[date]', params: { date: day.date } })}
      style={({ pressed }) => [
        styles.row,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
        pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      <Margin date={date} isToday={isToday} />
      <View style={{ flex: 1, gap: 4 }}>
        {day.workout ? (
          <View style={{ gap: 1 }}>
            <Text style={[styles.workout, { color: palette.text }]} numberOfLines={1}>
              {t(day.workout.name)}
            </Text>
            <Text style={[styles.line, { color: trainInk(palette) }]}>
              {(day.workout.exercises.length === 1 ? t('1 exercise') : t('{n} exercises', { n: day.workout.exercises.length }))}
            </Text>
          </View>
        ) : day.cardio?.length ? (
          <View style={{ gap: 1 }}>
            <Text style={[styles.workout, { color: palette.text }]} numberOfLines={1}>
              {t('Cardio')}
            </Text>
            <Text style={[styles.line, { color: trainInk(palette) }]} numberOfLines={1}>
              {day.cardio.map((c) => `${t(c.activity.name)} ${minutesText(c.minutes)}`).join(listSeparator())}
            </Text>
          </View>
        ) : (
          <Text style={[styles.rest, { color: palette.textMuted }]}>{t('Rest day')}</Text>
        )}
        {totals ? (
          <View style={styles.food}>
            <View style={[styles.foodRule, { backgroundColor: foodInk(palette) }]} />
            <Text style={[styles.line, { color: foodInk(palette) }]}>
              {t('{kcal} kcal', { kcal: formatNumber(Math.round(totals.kcal)) })} · {t('{g} g protein', { g: Math.round(totals.protein) })}
            </Text>
          </View>
        ) : (
          <Text style={[styles.line, { color: palette.textMuted }]}>{t('No food logged')}</Text>
        )}
        {day.note ? (
          <View style={styles.food}>
            <Ionicons name="document-text-outline" size={12} color={noteInk(palette)} />
            <Text style={[styles.note, { color: palette.textMuted }]} numberOfLines={1}>
              {day.note.trim().split('\n')[0]}
            </Text>
          </View>
        ) : null}
      </View>
      {picture ? (
        <View style={[styles.thumb, { borderColor: palette.border, backgroundColor: palette.exerciseSoft }]}>
          <Image fadeDuration={0} resizeMethod="resize" source={picture.start} resizeMode="contain" style={styles.picture} accessibilityIgnoresInvertColors />
        </View>
      ) : (
        <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.textMuted} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  caption: CAPTION,
  weekGap: { height: 22 },
  empty: { ...CAPTION, fontSize: 16, lineHeight: 23, textAlign: 'center', paddingHorizontal: 12, paddingVertical: 24 },
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingEnd: 12, minHeight: 76 },
  margin: { width: 56, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', borderEndWidth: StyleSheet.hairlineWidth, paddingVertical: 10 },
  weekday: { fontSize: 12, lineHeight: 15, fontWeight: '600' },
  day: { fontSize: 22, lineHeight: 26, fontWeight: '600', fontVariant: ['tabular-nums'] },
  today: { fontWeight: '800', textDecorationLine: 'underline' },
  emptyRow: { minHeight: 52 },
  workout: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  rest: { fontFamily: DISPLAY_ITALIC, fontSize: 17, lineHeight: 22 },
  line: { fontSize: 13, lineHeight: 18, fontWeight: '600', fontVariant: ['tabular-nums'] },
  food: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  foodRule: { width: 10, height: 3, borderRadius: 1.5 },
  note: { flex: 1, fontFamily: DISPLAY_ITALIC, fontSize: 14, lineHeight: 19 },
  thumb: { width: 52, height: 60, borderRadius: 8, borderWidth: 1, overflow: 'hidden', marginVertical: 8 },
  picture: { width: '100%', height: '100%' },
});

/**
 * Drawn again only when what it's given changes. Its tab's screen is drawn again each time the
 * tab comes into view, and without this, all of this page (and the switch's other page) with it.
 */
export const DayList = memo(DayListPage);
