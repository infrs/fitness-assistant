import { memo, useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Polyline, Rect, Text as SvgText } from 'react-native-svg';
import { formatNumber } from '../../data/format';
import type { DayLog, LoggedSet } from '../../data/journal';
import { dateOf, dayTitle, shortDay } from '../../dates';
import { bodyFont, CAPTION } from '../../fonts';
import { t } from '../../i18n';
import { readableOnWhite, shellColor, usePalette, type Palette } from '../../theme';
import { shownWeight, unitLabel, useWeightUnit, weightText, type WeightUnit } from '../../weightUnits';
import { Text } from '../ui/Text';

/** The most sessions drawn: the latest ones, so each keeps room to read and to tap. */
const MOST = 12;
/** The weight line's height, the reps bars', the gap between, and the dates under them. */
const WEIGHT_HEIGHT = 84;
const REPS_HEIGHT = 64;
const GAP = 22;
const DATES_HEIGHT = 16;
/** The numbers and dates drawn on the chart, in the app's own font. */
const SCALE_FONT = bodyFont('500');
const PICKED_FONT = bodyFont('700');
/** Room on the end side for the scales' numbers. */
const SCALE_WIDTH = 40;

/** One time the exercise was done: the day, its sets, the heaviest weight and the most reps in a set. */
export interface Session {
  date: string;
  sets: LoggedSet[];
  /** Each set's reps are seconds held. */
  seconds: boolean;
  /** The heaviest set's kilograms, or null when no set had a weight. */
  topKg: number | null;
  /** The most reps (or seconds) in one set. */
  bestReps: number;
}

// Worked out once for each change to the journal, whichever screen asks: the journal is the same
// object until something in it changes, and holds a few hundred days at most.
let cachedFor: Map<string, DayLog> | null = null;
let cache = new Map<string, Session[]>();

/** Every time an exercise was done, oldest first. */
export function sessionsOf(journal: Map<string, DayLog>, id: string): Session[] {
  if (cachedFor !== journal) {
    cachedFor = journal;
    cache = new Map();
  }
  let sessions = cache.get(id);
  if (!sessions) {
    sessions = [];
    for (const day of journal.values()) {
      const done = day.workout?.exercises.find((e) => e.exercise.id === id);
      if (!done || !done.sets.length) continue;
      const weights = done.sets.map((s) => s.kg ?? 0);
      const top = Math.max(...weights);
      sessions.push({ date: day.date, sets: done.sets, seconds: !!done.seconds, topKg: top > 0 ? top : null, bestReps: Math.max(...done.sets.map((s) => s.reps)) });
    }
    cache.set(id, sessions);
  }
  return sessions;
}

/** The training colour for text and lines on the page's paper. */
const inkOf = (palette: Palette) => (palette.dark ? shellColor(palette, 'exercise') : readableOnWhite(palette.exercise));

/** "24 kg × 12, 11, 10", "12, 11, 10 reps" or "30 s, 25 s". */
function setsText(session: Session, unit: WeightUnit): string {
  const reps = session.sets.map((s) => (session.seconds ? t('{n} s', { n: s.reps }) : s.reps)).join(', ');
  if (session.topKg !== null) return t('{weight} × {reps}', { weight: weightText(session.topKg, unit), reps });
  return session.seconds ? reps : t('{reps} reps', { reps });
}

/**
 * How an exercise has gone over time: the heaviest weight each time as a line and the most reps in
 * a set as bars, under the dates. A tap on a time reads out its sets. `date`, when given, is the
 * day to start on (the journal's day); else the latest time. Draws nothing until it's been done.
 */
export const ExerciseProgress = memo(function ExerciseProgress({ sessions: all, date }: { sessions: Session[]; date?: string }) {
  const palette = usePalette();
  const unit = useWeightUnit();
  const ink = inkOf(palette);
  const [width, setWidth] = useState(0);
  // The latest MOST, or the MOST up to the day asked for, so an old day still shows its own.
  const sessions = useMemo(() => {
    const end = date ? all.findIndex((s) => s.date > date) : -1;
    const upTo = end === -1 ? all.length : end;
    return all.slice(Math.max(0, upTo - MOST), upTo);
  }, [all, date]);
  const startAt = date ? sessions.findIndex((s) => s.date === date) : -1;
  const [picked, setPicked] = useState(startAt >= 0 ? startAt : sessions.length - 1);
  if (!sessions.length) return null;
  const pick = sessions[Math.min(picked, sessions.length - 1)];
  const seconds = sessions.some((s) => s.seconds);
  const weighted = sessions.some((s) => s.topKg !== null);

  // How it moved from the first time drawn to the last: weight if there is any, else reps.
  const first = sessions[0];
  const last = sessions[sessions.length - 1];
  const since = shortDay(dateOf(first.date));
  let summary: string;
  if (sessions.length === 1) summary = t('Done once so far. Log it again to see it change.');
  else if (weighted && first.topKg !== null && last.topKg !== null && last.topKg !== first.topKg) {
    const change = last.topKg - first.topKg;
    summary = t(change > 0 ? 'Heaviest up {amount} since {date}' : 'Heaviest down {amount} since {date}', { amount: weightText(Math.abs(change), unit), date: since });
  } else {
    const change = last.bestReps - first.bestReps;
    summary =
      change === 0
        ? t('The same as on {date}', { date: since })
        : t(seconds ? (change > 0 ? 'Longest hold up {n} s since {date}' : 'Longest hold down {n} s since {date}') : change > 0 ? 'Most reps up {n} since {date}' : 'Most reps down {n} since {date}', {
            n: Math.abs(change),
            date: since,
          });
  }

  const plot = Math.max(0, width - SCALE_WIDTH);
  const slot = plot / Math.max(1, sessions.length);
  const x = (i: number) => slot * i + slot / 2;
  // The weight's scale round the weights done, at least a few units tall so small steps show but don't shout.
  const kgs = sessions.flatMap((s) => (s.topKg === null ? [] : [shownWeight(s.topKg, unit)]));
  const low = kgs.length ? Math.min(...kgs) : 0;
  const high = kgs.length ? Math.max(...kgs) : 1;
  const pad = Math.max(1, (high - low) * 0.2);
  const bottom = Math.max(0, Math.floor(low - pad));
  const top = Math.ceil(high + pad);
  const weightY = (v: number) => 4 + (1 - (v - bottom) / Math.max(1, top - bottom)) * (WEIGHT_HEIGHT - 8);
  const repsTop = Math.max(1, ...sessions.map((s) => s.bestReps));
  const repsBase = (weighted ? WEIGHT_HEIGHT + GAP : 0) + REPS_HEIGHT;
  const chartHeight = repsBase + DATES_HEIGHT;
  // At most five dates under the chart: the first, the last, and evenly between.
  const every = Math.ceil(sessions.length / 5);
  const dated = (i: number) => i === sessions.length - 1 || (i % every === 0 && sessions.length - 1 - i >= every / 2);
  const points = sessions.flatMap((s, i) => (s.topKg === null ? [] : [{ i, x: x(i), y: weightY(shownWeight(s.topKg, unit)) }]));
  const bar = Math.max(4, Math.min(22, slot * 0.56));

  return (
    <View style={styles.box}>
      <Text style={[styles.summary, { color: ink }]}>{summary}</Text>
      <Text style={[styles.picked, { color: palette.text }]}>
        {dayTitle(dateOf(pick.date))}
        <Text style={{ color: palette.textMuted }}>{`  ${setsText(pick, unit)}`}</Text>
      </Text>
      <View style={styles.legend}>
        {weighted && <Key color={ink} line label={t('Heaviest set, {unit}', { unit: unitLabel(unit) })} />}
        <Key color={ink} label={seconds ? t('Longest hold, seconds') : t('Most reps in a set')} />
      </View>
      {/* Left to right in every language, as the drawing is, so each column to tap is over its own time. */}
      <View style={{ height: chartHeight, direction: 'ltr' }} onLayout={(e) => e.nativeEvent.layout.width > 0 && setWidth(e.nativeEvent.layout.width)}>
        {plot > 0 && (
          <Svg width={width} height={chartHeight}>
            {weighted && (
              <>
                <Line x1={0} x2={plot} y1={weightY(top)} y2={weightY(top)} stroke={palette.border} strokeWidth={1} />
                <Line x1={0} x2={plot} y1={weightY(bottom)} y2={weightY(bottom)} stroke={palette.border} strokeWidth={1} />
                <SvgText x={plot + 6} y={weightY(top) + 4} fontSize={11} fontFamily={SCALE_FONT} fill={palette.textMuted}>
                  {formatNumber(top)}
                </SvgText>
                <SvgText x={plot + 6} y={weightY(bottom) + 4} fontSize={11} fontFamily={SCALE_FONT} fill={palette.textMuted}>
                  {formatNumber(bottom)}
                </SvgText>
                {points.length > 1 && <Polyline points={points.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke={ink} strokeWidth={2} strokeLinejoin="round" />}
                {points.map((p) => (
                  <Circle key={p.i} cx={p.x} cy={p.y} r={p.i === picked ? 5 : 3.5} fill={p.i === picked ? ink : palette.card} stroke={ink} strokeWidth={2} />
                ))}
              </>
            )}
            <Line x1={0} x2={plot} y1={repsBase} y2={repsBase} stroke={palette.border} strokeWidth={1} />
            <SvgText x={plot + 6} y={repsBase - REPS_HEIGHT + 10} fontSize={11} fontFamily={SCALE_FONT} fill={palette.textMuted}>
              {formatNumber(repsTop)}
            </SvgText>
            {sessions.map((s, i) => {
              const h = Math.max(2, (s.bestReps / repsTop) * (REPS_HEIGHT - 6));
              return <Rect key={i} x={x(i) - bar / 2} y={repsBase - h} width={bar} height={h} rx={Math.min(3, bar / 3)} fill={ink} opacity={i === picked ? 1 : 0.4} />;
            })}
            {sessions.map((s, i) =>
              dated(i) || i === picked ? (
                <SvgText
                  key={i}
                  x={Math.min(plot - 2, Math.max(2, x(i)))}
                  y={chartHeight - 3}
                  fontSize={11}
                  fontFamily={i === picked ? PICKED_FONT : SCALE_FONT}
                  fill={i === picked ? palette.text : palette.textMuted}
                  textAnchor={i === 0 && x(i) < 22 ? 'start' : i === sessions.length - 1 && plot - x(i) < 22 ? 'end' : 'middle'}
                >
                  {shortDay(dateOf(s.date))}
                </SvgText>
              ) : null,
            )}
          </Svg>
        )}
        {/* A column to tap for each time, over the chart. */}
        <View style={styles.columns}>
          {sessions.map((s, i) => (
            <Pressable
              key={s.date}
              accessibilityRole="button"
              accessibilityState={{ selected: i === picked }}
              accessibilityLabel={`${dayTitle(dateOf(s.date))}: ${setsText(s, unit)}`}
              onPress={() => setPicked(i)}
              style={[{ flex: 1 }, i === picked && { backgroundColor: `${palette.text}0F` }]}
            />
          ))}
        </View>
      </View>
      {all.length > sessions.length && (
        <Text style={[styles.note, { color: palette.textMuted }]}>{t('The last {n} times of {total}.', { n: sessions.length, total: all.length })}</Text>
      )}
    </View>
  );
});

/** What a mark on the chart stands for: a line with a dot, or a bar. */
function Key({ color, label, line = false }: { color: string; label: string; line?: boolean }) {
  const palette = usePalette();
  return (
    <View style={styles.key}>
      {line ? (
        <View style={styles.keyLine}>
          <View style={[styles.keyRule, { backgroundColor: color }]} />
          <View style={[styles.keyDot, { borderColor: color, backgroundColor: palette.card }]} />
        </View>
      ) : (
        <View style={[styles.keyBar, { backgroundColor: color }]} />
      )}
      <Text style={[styles.keyLabel, { color: palette.textMuted }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 8 },
  summary: { fontSize: 14, lineHeight: 19, fontWeight: '600' },
  picked: { fontSize: 14, lineHeight: 20, fontVariant: ['tabular-nums'] },
  legend: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 14, rowGap: 4 },
  key: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  keyLine: { width: 18, height: 10, alignItems: 'center', justifyContent: 'center' },
  keyRule: { position: 'absolute', start: 0, end: 0, height: 2 },
  keyDot: { width: 8, height: 8, borderRadius: 4, borderWidth: 2 },
  keyBar: { width: 8, height: 12, borderRadius: 2, opacity: 0.7 },
  keyLabel: { ...CAPTION, fontSize: 12, lineHeight: 16 },
  note: { fontSize: 12, lineHeight: 16 },
  columns: { position: 'absolute', top: 0, bottom: 0, left: 0, right: SCALE_WIDTH, flexDirection: 'row' },
});
