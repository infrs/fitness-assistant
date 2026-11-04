import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { totalsOf } from '../../data/foodBenefits';
import { formatNumber } from '../../data/format';
import { dayKey, weekdayOf, type DayLog } from '../../data/journal';
import { dateOf, shortDay, weekdayName } from '../../dates';
import { CAPTION, DISPLAY, DISPLAY_ITALIC } from '../../fonts';
import { dirIcon, t } from '../../i18n';
import { usePalette } from '../../theme';
import { foodInk } from '../eat/TodayLog';
import { Text } from '../ui/Text';
import { trainInk } from './DayPage';
import { leadPicture } from './MonthView';

/**
 * The journal as a list, newest first, a week to a group: each day's date in the margin, its
 * workout by name with the weight lifted on one line, its food on the next, and its picture.
 */
export function DayList({ journal }: { journal: Map<string, DayLog> }) {
  const palette = usePalette();
  const today = new Date();
  const days = [...journal.values()].filter((d) => d.workout || d.foods.length).reverse();

  // A week to a group, from Monday.
  const weeks: { title: string; days: DayLog[] }[] = [];
  const thisMonday = dayKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() - weekdayOf(today)));
  for (const day of days) {
    const date = dateOf(day.date);
    const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate() - weekdayOf(date));
    const sunday = new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + 6);
    const key = dayKey(monday);
    const title =
      key === thisMonday
        ? t('This week')
        : key === dayKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() - weekdayOf(today) - 7))
          ? t('Last week')
          : `${shortDay(monday)} – ${shortDay(sunday)}`;
    const last = weeks[weeks.length - 1];
    if (last?.title === title) last.days.push(day);
    else weeks.push({ title, days: [day] });
  }

  if (!days.length) {
    return (
      <Text style={[styles.empty, { color: palette.textMuted }]}>
        {t('Nothing logged yet. Log a workout from Train, or what you eat from Eat, and each day shows here.')}
      </Text>
    );
  }

  return (
    <View style={{ gap: 22 }}>
      {weeks.map((week) => (
        <View key={week.title} style={{ gap: 8 }}>
          <Text style={[styles.caption, { color: palette.textMuted }]}>{week.title}</Text>
          <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
            {week.days.map((day, i) => (
              <DayRow key={day.date} day={day} first={i === 0} />
            ))}
          </View>
        </View>
      ))}
    </View>
  );
}

function DayRow({ day, first }: { day: DayLog; first: boolean }) {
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
      {/* The date in the margin, like a daybook's. */}
      <View style={[styles.margin, { borderColor: palette.border }]}>
        <Text style={[styles.weekday, { color: palette.textMuted }]}>{weekdayName(weekdayOf(date), 'short')}</Text>
        <Text style={[styles.day, { color: palette.text }]}>{date.getDate()}</Text>
      </View>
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
      </View>
      {picture ? (
        <View style={[styles.thumb, { borderColor: palette.border, backgroundColor: palette.exerciseSoft }]}>
          <Image source={picture.start} resizeMode="contain" style={styles.picture} accessibilityIgnoresInvertColors />
        </View>
      ) : (
        <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.textMuted} />
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  caption: CAPTION,
  empty: { ...CAPTION, fontSize: 16, lineHeight: 23, textAlign: 'center', paddingHorizontal: 12, paddingVertical: 24 },
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingEnd: 12, minHeight: 76 },
  margin: { width: 56, alignSelf: 'stretch', alignItems: 'center', justifyContent: 'center', borderEndWidth: StyleSheet.hairlineWidth, paddingVertical: 10 },
  weekday: { fontSize: 12, lineHeight: 15, fontWeight: '600' },
  day: { fontSize: 22, lineHeight: 26, fontWeight: '600', fontVariant: ['tabular-nums'] },
  workout: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  rest: { fontFamily: DISPLAY_ITALIC, fontSize: 17, lineHeight: 22 },
  line: { fontSize: 13, lineHeight: 18, fontWeight: '600', fontVariant: ['tabular-nums'] },
  food: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  foodRule: { width: 10, height: 3, borderRadius: 1.5 },
  thumb: { width: 52, height: 60, borderRadius: 8, borderWidth: 1, overflow: 'hidden', marginVertical: 8 },
  picture: { width: '100%', height: '100%' },
});
