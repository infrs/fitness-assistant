import Ionicons from '@expo/vector-icons/Ionicons';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Svg, { Circle, Line, Polyline, Rect, Text as SvgText } from 'react-native-svg';
import { burnedOn } from '../../data/burn';
import { totalsOf } from '../../data/foodBenefits';
import { formatNumber } from '../../data/format';
import { dayKey, weekdayOf, type DayLog } from '../../data/journal';
import { dayTitle, monthTitle, shortDay, weekdayName } from '../../dates';
import { CAPTION, DISPLAY } from '../../fonts';
import { dirIcon, t } from '../../i18n';
import { BODY_LIMITS } from '../../data/macros';
import { inRange, targetWeightKgOf, useBurnPerson, useProfileSelect, useTargetKcal } from '../../profile';
import { readableOnWhite, shellColor, usePalette } from '../../theme';
import { shownWeight, useWeightUnit, weightText } from '../../weightUnits';
import { foodInk } from '../eat/TodayLog';
import { Segmented } from '../ui/Segmented';
import { Text } from '../ui/Text';
import { trainInk } from './DayPage';

type Range = 'week' | 'month';

const CHART_HEIGHT = 132;
const DAYS_HEIGHT = 18;
/** Room on the end side for the scale's numbers. */
const SCALE_WIDTH = 44;

/** A tidy top for a scale: 1, 2 or 5 times a power of ten, at or over the value. */
function niceTop(value: number): number {
  if (value <= 0) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  for (const step of [1, 2, 2.5, 5, 10]) if (step * power >= value) return step * power;
  return 10 * power;
}

/**
 * The journal in charts, a week or a month at a time: calories eaten against the day's target,
 * calories burned by workouts and cardio, and body weight. Tap a day to read its numbers.
 */
export function JournalCharts({ journal }: { journal: Map<string, DayLog> }) {
  const palette = usePalette();
  const unit = useWeightUnit();
  const person = useBurnPerson();
  const targetKcal = useTargetKcal();
  // The goal weight from the profile, drawn across the weight chart; none while it's unset or out of range.
  const goalKg = useProfileSelect(targetWeightKgOf);
  const goalWeight = Number.isNaN(goalKg) || !inRange(goalKg, BODY_LIMITS.weightKg) ? undefined : goalKg;
  const [range, setRange] = useState<Range>('month');
  const [offset, setOffset] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const todayKey = dayKey(today);

  // The days shown: a week from Monday, or a whole month, `offset` back from this one.
  const days = useMemo(() => {
    if (range === 'week') {
      const monday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - weekdayOf(today) + offset * 7);
      return Array.from({ length: 7 }, (_, i) => new Date(monday.getFullYear(), monday.getMonth(), monday.getDate() + i));
    }
    const first = new Date(today.getFullYear(), today.getMonth() + offset, 1);
    const length = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    return Array.from({ length }, (_, i) => new Date(first.getFullYear(), first.getMonth(), i + 1));
    // `today` changes only with the date, which `todayKey` stands for.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [range, offset, todayKey]);

  const rows = useMemo(
    () =>
      days.map((date) => {
        const key = dayKey(date);
        const log = journal.get(key);
        return {
          date,
          key,
          future: key > todayKey,
          eaten: log?.foods.length ? totalsOf(log.foods).kcal : undefined,
          burned: burnedOn(journal, key, person),
          weight: log?.bodyWeight,
        };
      }),
    [days, journal, person, todayKey],
  );

  const title = range === 'month' ? monthTitle(days[0]) : offset === 0 ? t('This week') : `${shortDay(days[0])} – ${shortDay(days[days.length - 1])}`;
  const shift = (by: number) => {
    setOffset((o) => Math.min(0, o + by));
    setPicked(null);
  };

  // Today's food isn't all in yet, so the average leaves it out.
  const eatenDays = rows.filter((r) => r.eaten !== undefined && r.key !== todayKey);
  const eatenAverage = eatenDays.length ? eatenDays.reduce((n, r) => n + r.eaten!, 0) / eatenDays.length : 0;
  const burnedDays = rows.filter((r) => r.burned !== undefined);
  const burnedTotal = burnedDays.reduce((n, r) => n + r.burned!, 0);
  const weighed = rows.filter((r) => r.weight !== undefined);
  const weightChange = weighed.length > 1 ? weighed[weighed.length - 1].weight! - weighed[0].weight! : null;

  const label = (i: number) => {
    const date = days[i];
    if (range === 'week') return weekdayName(weekdayOf(date), 'narrow');
    const d = date.getDate();
    return d === 1 || d % 5 === 0 ? String(d) : '';
  };
  const kcal = (n: number) => t('{kcal} kcal', { kcal: formatNumber(Math.round(n)) });
  const pickedRow = picked !== null ? rows[picked] : null;
  const train = trainInk(palette);
  const food = foodInk(palette);
  const weightInk = palette.dark ? shellColor(palette, 'anatomy') : readableOnWhite(palette.anatomy);

  return (
    <View style={{ gap: 18 }}>
      <Segmented
        options={[
          { value: 'week', label: t('Week') },
          { value: 'month', label: t('Month') },
        ]}
        value={range}
        color={palette.anatomy}
        onChange={(value) => {
          setRange(value);
          setOffset(0);
          setPicked(null);
        }}
      />
      <View style={styles.rangeBar}>
        <RangeButton icon={dirIcon('chevron-back')} label={range === 'week' ? t('Previous week') : t('Previous month')} onPress={() => shift(-1)} />
        <Text style={[styles.range, { color: palette.text }]}>{title}</Text>
        <RangeButton
          icon={dirIcon('chevron-forward')}
          label={range === 'week' ? t('Next week') : t('Next month')}
          disabled={offset === 0}
          onPress={() => shift(1)}
        />
      </View>

      <Text style={[styles.picked, { color: palette.textMuted }]} numberOfLines={2}>
        {pickedRow
          ? [
              dayTitle(pickedRow.date),
              pickedRow.eaten !== undefined ? t('{kcal} eaten', { kcal: kcal(pickedRow.eaten) }) : null,
              pickedRow.burned !== undefined ? t('{kcal} burned', { kcal: kcal(pickedRow.burned) }) : null,
              pickedRow.weight !== undefined ? weightText(pickedRow.weight, unit) : null,
            ]
              .filter(Boolean)
              .join(' · ')
          : t('Tap a day to see its numbers.')}
      </Text>

      <ChartCard
        title={t('Calories eaten')}
        color={food}
        summary={
          eatenDays.length
            ? [
                t('{kcal} kcal a day on average', { kcal: formatNumber(Math.round(eatenAverage / 10) * 10) }),
                targetKcal !== null ? t('target {kcal}', { kcal: formatNumber(targetKcal) }) : null,
              ]
                .filter(Boolean)
                .join(' · ')
            : t('No food logged in this time.')
        }
      >
        <BarChart values={rows.map((r) => r.eaten)} color={food} guide={targetKcal ?? undefined} label={label} picked={picked} onPick={setPicked} />
      </ChartCard>

      <ChartCard
        title={t('Calories burned')}
        color={train}
        summary={
          burnedDays.length
            ? [
                t('about {kcal} kcal burned', { kcal: formatNumber(Math.round(burnedTotal / 10) * 10) }),
                burnedDays.length === 1 ? t('1 day trained') : t('{n} days trained', { n: burnedDays.length }),
              ].join(' · ')
            : t('No training logged in this time.')
        }
      >
        <BarChart values={rows.map((r) => r.burned)} color={train} label={label} picked={picked} onPick={setPicked} />
      </ChartCard>

      <ChartCard
        title={t('Body weight')}
        color={weightInk}
        summary={[
          weighed.length
            ? weightChange !== null
              ? t('{change} since {date}', {
                  change: `${weightChange > 0 ? '+' : weightChange < 0 ? '−' : '±'}${weightText(Math.abs(weightChange), unit)}`,
                  date: shortDay(weighed[0].date),
                })
              : weightText(weighed[0].weight!, unit)
            : t('No weight logged in this time.'),
          goalWeight !== undefined ? t('Goal {weight}', { weight: weightText(goalWeight, unit) }) : '',
        ]
          .filter(Boolean)
          .join(' · ')}
      >
        <LineChart
          values={rows.map((r) => (r.weight === undefined ? undefined : shownWeight(r.weight, unit)))}
          color={weightInk}
          goal={goalWeight === undefined ? undefined : shownWeight(goalWeight, unit)}
          label={label}
          picked={picked}
          onPick={setPicked}
        />
      </ChartCard>
    </View>
  );
}

function RangeButton({
  icon,
  label,
  disabled = false,
  onPress,
}: {
  icon: 'chevron-back' | 'chevron-forward';
  label: string;
  disabled?: boolean;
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
      style={({ pressed }) => [
        styles.rangeButton,
        { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card, opacity: disabled ? 0.35 : 1 },
      ]}
    >
      <Ionicons name={icon} size={20} color={palette.text} />
    </Pressable>
  );
}

function ChartCard({ title, color, summary, children }: { title: string; color: string; summary: string; children: React.ReactNode }) {
  const palette = usePalette();
  return (
    <View style={[styles.card, { borderColor: palette.border, backgroundColor: palette.card }]}>
      <View style={styles.cardHead}>
        <View style={[styles.swatch, { backgroundColor: color }]} />
        <Text style={[styles.cardTitle, { color: palette.text }]}>{title}</Text>
      </View>
      <Text style={[styles.summary, { color }]}>{summary}</Text>
      {children}
    </View>
  );
}

interface ChartProps {
  values: (number | undefined)[];
  color: string;
  label: (index: number) => string;
  picked: number | null;
  onPick: (index: number | null) => void;
}

/** The scale's numbers on the end side, and the day labels under the chart, shared by both kinds. */
function Frame({
  count,
  top,
  bottom = 0,
  format,
  label,
  picked,
  onPick,
  children,
}: {
  count: number;
  top: number;
  bottom?: number;
  format: (n: number) => string;
  label: (index: number) => string;
  picked: number | null;
  onPick: (index: number | null) => void;
  children: (width: number) => React.ReactNode;
}) {
  const palette = usePalette();
  const [width, setWidth] = useState(0);
  const plot = Math.max(0, width - SCALE_WIDTH);
  return (
    <View onLayout={(e) => e.nativeEvent.layout.width > 0 && setWidth(e.nativeEvent.layout.width)}>
      <View style={{ height: CHART_HEIGHT, flexDirection: 'row' }}>
        <View style={{ width: plot, height: CHART_HEIGHT }}>
          {plot > 0 && (
            <Svg width={plot} height={CHART_HEIGHT}>
              {[0, 0.5, 1].map((f) => (
                <Line key={f} x1={0} x2={plot} y1={1 + (CHART_HEIGHT - 2) * f} y2={1 + (CHART_HEIGHT - 2) * f} stroke={palette.border} strokeWidth={1} />
              ))}
              {children(plot)}
            </Svg>
          )}
          {/* A column to tap for each day, over the chart. */}
          <View style={[StyleSheet.absoluteFill, { flexDirection: 'row' }]}>
            {Array.from({ length: count }, (_, i) => (
              <Pressable
                key={i}
                accessibilityRole="button"
                accessibilityLabel={label(i) || String(i + 1)}
                onPress={() => onPick(picked === i ? null : i)}
                style={[{ flex: 1 }, picked === i && { backgroundColor: `${palette.text}14` }]}
              />
            ))}
          </View>
        </View>
        <View style={styles.scale}>
          <Text style={[styles.scaleLabel, { color: palette.textMuted }]} numberOfLines={1} maxFontSizeMultiplier={1.2}>
            {format(top)}
          </Text>
          <Text style={[styles.scaleLabel, { color: palette.textMuted }]} numberOfLines={1} maxFontSizeMultiplier={1.2}>
            {format((top + bottom) / 2)}
          </Text>
          <Text style={[styles.scaleLabel, { color: palette.textMuted }]} numberOfLines={1} maxFontSizeMultiplier={1.2}>
            {format(bottom)}
          </Text>
        </View>
      </View>
      {/* The days under the chart, drawn centred on their columns so a two-figure date never wraps or gets cut. */}
      {plot > 0 && (
        <Svg width={plot} height={DAYS_HEIGHT}>
          {Array.from({ length: count }, (_, i) =>
            label(i) ? (
              <SvgText
                key={i}
                x={(plot / count) * (i + 0.5)}
                y={DAYS_HEIGHT - 3}
                fontSize={11}
                fontWeight={picked === i ? '700' : '500'}
                fill={picked === i ? palette.text : palette.textMuted}
                textAnchor="middle"
              >
                {label(i)}
              </SvgText>
            ) : null,
          )}
        </Svg>
      )}
    </View>
  );
}

/** "2.5k" for big scale numbers, so they fit. */
const short = (n: number) => (n >= 10000 ? `${Math.round(n / 1000)}k` : n >= 1000 ? `${Math.round(n / 100) / 10}k` : String(Math.round(n)));

function BarChart({ values, color, guide, label, picked, onPick }: ChartProps & { guide?: number }) {
  const palette = usePalette();
  const max = Math.max(0, ...values.map((v) => v ?? 0), guide ?? 0);
  const top = niceTop(max * 1.05);
  const y = (v: number) => CHART_HEIGHT - 1 - (v / top) * (CHART_HEIGHT - 2);
  return (
    <Frame count={values.length} top={top} format={short} label={label} picked={picked} onPick={onPick}>
      {(width) => {
        const slot = width / values.length;
        const bar = Math.max(2, Math.min(28, slot * 0.64));
        return (
          <>
            {values.map((v, i) =>
              v ? (
                <Rect
                  key={i}
                  x={slot * i + (slot - bar) / 2}
                  y={y(v)}
                  width={bar}
                  height={Math.max(1, CHART_HEIGHT - 1 - y(v))}
                  rx={Math.min(3, bar / 3)}
                  fill={color}
                  opacity={picked === null || picked === i ? 1 : 0.45}
                />
              ) : null,
            )}
            {guide ? <Line x1={0} x2={width} y1={y(guide)} y2={y(guide)} stroke={palette.text} strokeWidth={1.5} strokeDasharray="5 4" /> : null}
          </>
        );
      }}
    </Frame>
  );
}

/** Weights as a line; `goal`, the weight aimed for, as a dashed line across, kept on the scale. */
function LineChart({ values, color, goal, label, picked, onPick }: ChartProps & { goal?: number }) {
  const logged = values.filter((v): v is number => v !== undefined);
  const known = goal === undefined ? logged : [...logged, goal];
  // A scale around the weights logged, at least 2 units tall, so small changes show but don't shout.
  const low = known.length ? Math.min(...known) : 0;
  const high = known.length ? Math.max(...known) : 1;
  const pad = Math.max(1, (high - low) * 0.2);
  const bottom = Math.floor(low - pad);
  const top = Math.ceil(high + pad);
  const y = (v: number) => CHART_HEIGHT - 1 - ((v - bottom) / (top - bottom)) * (CHART_HEIGHT - 2);
  return (
    <Frame
      count={values.length}
      top={top}
      bottom={bottom}
      format={(n) => (known.length ? `${Math.round(n * 10) / 10}` : '')}
      label={label}
      picked={picked}
      onPick={onPick}
    >
      {(width) => {
        const slot = width / values.length;
        const points = values.flatMap((v, i) => (v === undefined ? [] : [{ x: slot * i + slot / 2, y: y(v), i }]));
        return (
          <>
            {goal !== undefined && <Line x1={0} x2={width} y1={y(goal)} y2={y(goal)} stroke={color} strokeWidth={1.5} strokeDasharray="6 4" opacity={0.8} />}
            {goal !== undefined && (
              <SvgText x={4} y={y(goal) > 16 ? y(goal) - 5 : y(goal) + 13} fontSize={11} fontWeight="700" fill={color}>
                {t('Goal')}
              </SvgText>
            )}
            {points.length > 1 && (
              <Polyline points={points.map((p) => `${p.x},${p.y}`).join(' ')} fill="none" stroke={color} strokeWidth={2} strokeLinejoin="round" />
            )}
            {points.map((p) => (
              <Circle key={p.i} cx={p.x} cy={p.y} r={picked === p.i ? 5 : 3.5} fill={color} />
            ))}
          </>
        );
      }}
    </Frame>
  );
}

const styles = StyleSheet.create({
  rangeBar: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  range: { flex: 1, fontFamily: DISPLAY, fontSize: 22, lineHeight: 28, textAlign: 'center' },
  rangeButton: { width: 44, height: 44, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  picked: { ...CAPTION, fontSize: 14, lineHeight: 19, minHeight: 38, textAlign: 'center' },
  card: { borderWidth: 1, borderRadius: 10, padding: 12, gap: 8 },
  cardHead: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  swatch: { width: 12, height: 12, borderRadius: 3 },
  cardTitle: { fontFamily: DISPLAY, fontSize: 19, lineHeight: 24 },
  summary: { fontSize: 13, lineHeight: 18, fontWeight: '600', fontVariant: ['tabular-nums'] },
  scale: { width: SCALE_WIDTH, height: CHART_HEIGHT, justifyContent: 'space-between', paddingStart: 6, marginVertical: -7 },
  scaleLabel: { fontSize: 11, lineHeight: 14, fontVariant: ['tabular-nums'] },
});
