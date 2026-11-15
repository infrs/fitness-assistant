import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { amountOf, kcalOf, MEALS, totalsOf, type LoggedFood } from '../../data/foodBenefits';
import { formatNumber, formatPercent } from '../../data/format';
import { ACTIVITY_LEVELS, KCAL_PER_GRAM, type MacroKey } from '../../data/macros';
import { NUTRIENTS_BY_KEY } from '../../data/nutrients';
import { targetOf } from '../../data/dailyTargets';
import { dateOf, dayMonth } from '../../dates';
import { CAPTION, DISPLAY } from '../../fonts';
import { dirIcon, t, tn } from '../../i18n';
import { useDayEnergy } from '../../dayEnergy';
import { useJournalDay } from '../../journal';
import { useMacroTargets, usePerson, useProfile, weightKgOf } from '../../profile';
import { usePalette, type Palette } from '../../theme';
import { weightText, type WeightUnit } from '../../weightUnits';
import { Text } from '../ui/Text';
import { foodInk } from './TodayLog';

type IconName = ComponentProps<typeof Ionicons>['name'];

const NO_FOODS: LoggedFood[] = [];

const kcalText = (kcal: number) => formatNumber(Math.round(kcal));

/** The colours of the parts of the day's burn: rest the darkest, then activity, then exercise in the exercise colour. */
function burnColors(palette: Palette) {
  const ink = foodInk(palette);
  return { resting: ink, activity: `${ink}80`, exercise: palette.exercise };
}

/**
 * Where a day's calories go, from the tracker's calories: what's left to eat, what the body burns
 * (at rest, by daily activity and by the exercise logged), how the day's calories are set from
 * that, and what each meal brought.
 */
export function CalorieBreakdown({ date }: { date: string }) {
  const palette = usePalette();
  const profile = useProfile();
  const targets = useMacroTargets();
  const entries = useJournalDay(date)?.foods ?? NO_FOODS;
  const energy = useDayEnergy(date, entries);
  const unit: WeightUnit = profile.units === 'us' ? 'lb' : 'kg';
  const ink = foodInk(palette);
  const colors = burnColors(palette);
  const { resting, activity, maintenance, exercise, target, eaten } = energy;
  const left = target === null ? null : target - eaten;
  const level = ACTIVITY_LEVELS.find((l) => l.value === profile.activity);
  const burned = (maintenance ?? 0) + exercise;

  return (
    <View style={styles.content}>
      {/* What's left to eat, and how far along the day is. */}
      <Card>
        <Text style={[styles.caption, { color: palette.textMuted }]}>{dayMonth(dateOf(date))}</Text>
        {left !== null && target !== null ? (
          <>
            <View style={styles.heroRow}>
              <Text style={[styles.hero, { color: left < 0 ? palette.exercise : palette.text }]}>{kcalText(Math.abs(left))}</Text>
              <Text style={[styles.heroUnit, { color: palette.textMuted }]}>{t(left < 0 ? 'kcal over' : 'kcal left')}</Text>
            </View>
            <View style={[styles.track, { backgroundColor: palette.cardPressed }]}>
              <View style={[styles.fill, { backgroundColor: left < 0 ? palette.exercise : ink, width: `${Math.min(100, (eaten / target) * 100)}%` }]} />
            </View>
            <Text style={[styles.note, { color: palette.textMuted }]}>
              {t('{eaten} eaten of {target} kcal', { eaten: kcalText(eaten), target: kcalText(target) })}
            </Text>
          </>
        ) : (
          <>
            <View style={styles.heroRow}>
              <Text style={[styles.hero, { color: palette.text }]}>{kcalText(eaten)}</Text>
              <Text style={[styles.heroUnit, { color: palette.textMuted }]}>{t('kcal eaten')}</Text>
            </View>
            <Text style={[styles.note, { color: palette.textMuted }]}>
              {t('Fill in the needs calculator to see what your body burns and how much to eat.')}
            </Text>
            <Action label={t('Work out your calories')} onPress={() => router.push('/foods/macros')} />
          </>
        )}
      </Card>

      {/* What the body burns in a day. */}
      {resting !== null && activity !== null && (
        <Section title={t('What your body burns')} note={t('About {kcal} kcal today, in three parts.', { kcal: kcalText(burned) })}>
          <Card>
            <View style={[styles.stack, { backgroundColor: palette.cardPressed }]}>
              <View style={{ flex: resting, backgroundColor: colors.resting }} />
              <View style={{ flex: activity, backgroundColor: colors.activity }} />
              {exercise > 0 && <View style={{ flex: exercise, backgroundColor: colors.exercise }} />}
            </View>
            <BurnRow
              color={colors.resting}
              icon="bed-outline"
              name={t('Resting burn')}
              detail={t('Your metabolism: breathing, heartbeat, brain and keeping warm. What you’d burn lying still all day.')}
              kcal={resting}
              share={resting / burned}
            />
            <BurnRow
              color={colors.activity}
              icon="walk-outline"
              name={t('Daily activity')}
              detail={t('Moving about, work, and the exercise your activity level counts: {level}.', {
                level: level ? t(level.label).toLowerCase() : '–',
              })}
              kcal={activity}
              share={activity / burned}
            />
            <BurnRow
              color={colors.exercise}
              icon="barbell-outline"
              name={t('Exercise logged today')}
              detail={
                exercise > 0
                  ? [energy.workout > 0 && t('Workout {kcal} kcal', { kcal: kcalText(energy.workout) }), energy.cardio > 0 && t('Cardio {kcal} kcal', { kcal: kcalText(energy.cardio) })]
                      .filter(Boolean)
                      .join(' · ')
                  : t('Nothing logged yet. Log a workout or cardio in Train and it shows here.')
              }
              kcal={exercise}
              share={exercise / burned}
            />
          </Card>
        </Section>
      )}

      {/* How the day's calories are set from the burn. */}
      {target !== null && maintenance !== null && (
        <Section title={t('How your calories are set')}>
          <Card>
            <SumRow label={t('Keeps your weight steady')} detail={t('Resting burn plus daily activity')} value={kcalText(maintenance)} />
            {energy.goal !== 0 && (
              <SumRow
                label={
                  targets?.ownKcal
                    ? t('Your own calories')
                    : t(energy.goal < 0 ? 'Lose {pace} a week' : 'Gain {pace} a week', { pace: weightText(Math.abs(targets?.paceKg ?? 0), unit) })
                }
                detail={t(energy.goal < 0 ? 'Eating less than you burn' : 'Eating more than you burn')}
                value={`${energy.goal < 0 ? '−' : '+'} ${kcalText(Math.abs(energy.goal))}`}
              />
            )}
            {energy.exerciseAdded && (
              <SumRow
                label={t('Exercise logged today')}
                detail={t('Added, since your activity level counts no exercise')}
                value={`+ ${kcalText(exercise)}`}
                color={palette.exercise}
              />
            )}
            <SumRow label={t('To eat today')} value={kcalText(target)} total />
          </Card>
          <Text style={[styles.small, { color: palette.textMuted }]}>
            {energy.exerciseAdded
              ? t('You’re set as mostly sitting, so the exercise you log is added to the day’s calories: you can eat that much more and stay on track.')
              : t('Your activity level already counts the exercise you usually do, so what you log isn’t added on top. If you train more than it says, pick a higher level in the calculator.')}
          </Text>
        </Section>
      )}

      {/* What each meal brought. */}
      <Section title={t('Eaten so far')}>
        <Card>
          {MEALS.map((meal) => {
            const kcal = entries.filter((e) => e.meal === meal.value).reduce((sum, e) => sum + kcalOf(e), 0);
            return <SumRow key={meal.value} label={t(meal.label)} value={kcalText(kcal)} muted={kcal === 0} />;
          })}
          <SumRow label={t('Eaten')} value={kcalText(eaten)} total />
          {left !== null && <SumRow label={t(left < 0 ? 'Over' : 'Left')} value={kcalText(Math.abs(left))} color={left < 0 ? palette.exercise : ink} />}
        </Card>
      </Section>

      {targets && <Action label={t('Change your details')} onPress={() => router.push('/foods/macros')} />}
      <Text style={[styles.small, { color: palette.textMuted, textAlign: 'center' }]}>
        {t('Estimates from the Mifflin–St Jeor equation and the Compendium of Physical Activities. General information, not medical advice.')}
      </Text>
    </View>
  );
}

/**
 * One macronutrient's day, from the tracker: how much was eaten against the target, how the target
 * is set, and the foods it came from.
 */
export function MacroBreakdown({ macro, date }: { macro: MacroKey; date: string }) {
  const palette = usePalette();
  const profile = useProfile();
  const person = usePerson();
  const targets = useMacroTargets();
  const entries = useJournalDay(date)?.foods ?? NO_FOODS;
  const ink = foodInk(palette);
  const def = NUTRIENTS_BY_KEY[macro];
  const eaten = entries.reduce((sum, e) => sum + amountOf(e, macro), 0);
  const target = targets?.grams[macro] ?? (macro === 'fiber' ? (targetOf(def, person)?.amount ?? 28) : undefined);
  const kcalEaten = totalsOf(entries).kcal;
  const kcalFrom = macro === 'fiber' ? 0 : eaten * KCAL_PER_GRAM[macro];
  const unit: WeightUnit = profile.units === 'us' ? 'lb' : 'kg';
  const share = targets ? Math.round(macro === 'fiber' ? 0 : targets.split[macro]) : 0;
  const sources = entries
    .map((entry) => ({ entry, amount: amountOf(entry, macro) }))
    .filter((s) => s.amount >= 0.05)
    .sort((a, b) => b.amount - a.amount);
  const top = sources[0]?.amount ?? 0;

  const how = !targets
    ? macro === 'fiber'
      ? t('A day’s fiber need for your age and sex. Fill in the needs calculator to set it from your calories.')
      : t('Fill in the needs calculator to get your own target.')
    : macro === 'fiber'
      ? t('14 g for every 1,000 kcal you eat, as the US Dietary Guidelines advise.')
      : targets.ownSplit
        ? t('{share}% of your calories, as you set it.', { share })
        : macro === 'protein'
          ? t('{perKg} g for each kg you weigh ({weight}), {share}% of your calories. More while losing fat or building muscle, to keep and build muscle.', {
              perKg: formatNumber(targets.proteinPerKg),
              weight: weightText(weightKgOf(profile), unit),
              share,
            })
          : macro === 'fat'
            ? t('{share}% of your calories. Fat carries vitamins A, D, E and K and is needed to make hormones.', { share })
            : t('The rest of your calories after protein and fat: {share}%. Your main fuel for the brain and for training.', { share });

  return (
    <View style={styles.content}>
      <Card>
        <Text style={[styles.caption, { color: palette.textMuted }]}>{dayMonth(dateOf(date))}</Text>
        <View style={styles.heroRow}>
          <Text style={[styles.hero, { color: palette.text }]}>{formatNumber(Math.round(eaten))}</Text>
          <Text style={[styles.heroUnit, { color: palette.textMuted }]}>
            {target ? t('of {target} g', { target: formatNumber(Math.round(target)) }) : t('g')}
          </Text>
        </View>
        {target !== undefined && (
          <>
            <View style={[styles.track, { backgroundColor: palette.cardPressed }]}>
              <View style={[styles.fill, { backgroundColor: ink, width: `${Math.min(100, (eaten / target) * 100)}%` }]} />
            </View>
            <Text style={[styles.note, { color: palette.textMuted }]}>
              {eaten >= target
                ? t('Target reached')
                : t('{amount} g to go, {percent} of the way', { amount: formatNumber(Math.round(target - eaten)), percent: formatPercent(eaten / target) })}
            </Text>
          </>
        )}
        {kcalFrom > 0 && kcalEaten > 0 && (
          <Text style={[styles.note, { color: palette.textMuted }]}>
            {t('That’s {kcal} kcal, {percent} of the calories you ate.', { kcal: kcalText(kcalFrom), percent: formatPercent(kcalFrom / kcalEaten) })}
          </Text>
        )}
      </Card>

      <Section title={t('How your target is set')}>
        <Card>
          <Text style={[styles.note, { color: palette.text }]}>{how}</Text>
          <Action label={t(targets ? 'Change your details' : 'Work out your needs')} onPress={() => router.push('/foods/macros')} />
        </Card>
      </Section>

      <Section title={t('Where it came from')}>
        <Card padded={false}>
          {sources.length === 0 ? (
            <Text style={[styles.note, styles.empty, { color: palette.textMuted }]}>{t('Nothing logged yet.')}</Text>
          ) : (
            sources.map(({ entry, amount }, i) => (
              <View key={`${entry.food.id}-${entry.position}`} style={[styles.source, i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border }]}>
                <View style={{ flex: 1, gap: 4 }}>
                  <View style={styles.sourceHead}>
                    <Text style={[styles.sourceName, { color: palette.text }]} numberOfLines={1}>
                      {tn(entry.food.name)}
                    </Text>
                    <Text style={[styles.sourceAmount, { color: palette.text }]}>{formatNumber(Math.round(amount * 10) / 10)} g</Text>
                  </View>
                  <View style={[styles.miniTrack, { backgroundColor: palette.cardPressed }]}>
                    <View style={[styles.fill, { backgroundColor: ink, width: `${(amount / top) * 100}%` }]} />
                  </View>
                  <Text style={[styles.small, { color: palette.textMuted }]}>
                    {t(MEALS.find((m) => m.value === entry.meal)?.label ?? '')}
                    {eaten > 0 ? ` · ${formatPercent(amount / eaten)}` : ''}
                  </Text>
                </View>
              </View>
            ))
          )}
        </Card>
      </Section>

      <Action
        label={t('See the foods richest in it')}
        onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key: macro, date } })}
      />
    </View>
  );
}

function Card({ children, padded = true }: { children: ReactNode; padded?: boolean }) {
  const palette = usePalette();
  return <View style={[styles.card, padded && styles.cardPadded, { backgroundColor: palette.card, borderColor: palette.border }]}>{children}</View>;
}

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={{ gap: 8 }}>
      <View style={{ gap: 2 }}>
        <Text style={[styles.sectionTitle, { color: palette.text }]}>{title}</Text>
        {note && <Text style={[styles.small, { color: palette.textMuted }]}>{note}</Text>}
      </View>
      {children}
    </View>
  );
}

/** One part of the day's burn: its colour, what it is, the calories and its share. */
function BurnRow({ color, icon, name, detail, kcal, share }: { color: string; icon: IconName; name: string; detail: string; kcal: number; share: number }) {
  const palette = usePalette();
  return (
    <View style={styles.burnRow}>
      <View style={[styles.burnIcon, { backgroundColor: palette.cardPressed }]}>
        <Ionicons name={icon} size={18} color={palette.text} />
        <View style={[styles.burnDot, { backgroundColor: color, borderColor: palette.card }]} />
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.rowName, { color: palette.text }]}>{name}</Text>
        <Text style={[styles.small, { color: palette.textMuted }]}>{detail}</Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={[styles.rowValue, { color: palette.text }]}>{kcalText(kcal)}</Text>
        <Text style={[styles.small, { color: palette.textMuted }]}>{kcal > 0 ? formatPercent(share) : t('kcal')}</Text>
      </View>
    </View>
  );
}

/** A line of a sum: a label, maybe what it is, and the calories; `total` draws the line above the result. */
function SumRow({ label, detail, value, total = false, muted = false, color }: { label: string; detail?: string; value: string; total?: boolean; muted?: boolean; color?: string }) {
  const palette = usePalette();
  return (
    <View style={[styles.sumRow, total && [styles.sumTotal, { borderColor: palette.text }]]}>
      <View style={{ flex: 1, gap: 1 }}>
        <Text style={[total ? styles.rowName : styles.sumLabel, { color: muted ? palette.textMuted : palette.text }]}>{label}</Text>
        {detail && <Text style={[styles.small, { color: palette.textMuted }]}>{detail}</Text>}
      </View>
      <Text style={[total ? styles.sumValueTotal : styles.sumValue, { color: color ?? (muted ? palette.textMuted : palette.text) }]}>
        {value}
        <Text style={[styles.small, { color: palette.textMuted }]}> {t('kcal')}</Text>
      </Text>
    </View>
  );
}

function Action({ label, onPress }: { label: string; onPress: () => void }) {
  const palette = usePalette();
  const ink = foodInk(palette);
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [styles.action, pressed && { opacity: 0.6 }]}>
      <Text style={[styles.actionLabel, { color: ink }]}>{label}</Text>
      <Ionicons name={dirIcon('arrow-forward')} size={16} color={ink} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { gap: 22 },
  card: { borderRadius: 10, borderWidth: 1, overflow: 'hidden', gap: 12 },
  cardPadded: { padding: 16 },
  caption: CAPTION,
  heroRow: { flexDirection: 'row', alignItems: 'baseline', flexWrap: 'wrap', columnGap: 8 },
  hero: { fontFamily: DISPLAY, fontSize: 48, lineHeight: 54, fontVariant: ['tabular-nums'] },
  heroUnit: { fontSize: 16, fontWeight: '600', flexShrink: 1 },
  track: { height: 10, borderRadius: 5, overflow: 'hidden' },
  miniTrack: { height: 5, borderRadius: 3, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: 5 },
  stack: { flexDirection: 'row', height: 14, borderRadius: 7, overflow: 'hidden', gap: 2 },
  note: { fontSize: 14, lineHeight: 20 },
  small: { fontSize: 12, lineHeight: 17 },
  sectionTitle: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30 },
  burnRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  burnIcon: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  burnDot: { position: 'absolute', right: -1, bottom: -1, width: 14, height: 14, borderRadius: 7, borderWidth: 2 },
  rowName: { fontSize: 16, fontWeight: '700' },
  rowValue: { fontSize: 17, fontWeight: '700', fontVariant: ['tabular-nums'] },
  sumRow: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 28 },
  sumTotal: { borderTopWidth: 1.5, paddingTop: 10 },
  sumLabel: { fontSize: 15, fontWeight: '600' },
  sumValue: { fontSize: 16, fontWeight: '600', fontVariant: ['tabular-nums'] },
  sumValueTotal: { fontSize: 20, fontWeight: '800', fontVariant: ['tabular-nums'] },
  source: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12 },
  sourceHead: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  sourceName: { flex: 1, fontSize: 16, fontWeight: '600' },
  sourceAmount: { fontSize: 15, fontWeight: '700', fontVariant: ['tabular-nums'] },
  empty: { padding: 16 },
  action: { flexDirection: 'row', alignItems: 'center', gap: 6, alignSelf: 'flex-start', minHeight: 40 },
  actionLabel: { fontSize: 15, fontWeight: '700' },
});
