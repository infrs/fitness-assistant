import Ionicons from '@expo/vector-icons/Ionicons';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { checkPlan, muscleLoads } from '../../data/planCheck';
import { usePlan, usePlanner } from '../../data/planner';
import { formatNumber } from '../../data/format';
import { CAPTION, DISPLAY } from '../../fonts';
import { t } from '../../i18n';
import { usePalette } from '../../theme';
import { Text } from '../ui/Text';
import { trainInkOf } from './ink';

/** The bars' scale, in sets a week: past this they're full. */
const SCALE = 25;

/**
 * The plan checked against training guidelines, the problems first, and how much each muscle is
 * trained in a week, against the 10 to 20 sets that grow a muscle best.
 */
export function PlanCheck() {
  const palette = usePalette();
  const settings = usePlanner();
  const plan = usePlan();
  const [all, setAll] = useState(false);
  const findings = checkPlan(plan, { goal: settings.goal, style: settings.style ?? 'weights', minutes: settings.minutes, cycle: settings.cycle });
  const loads = muscleLoads(plan, settings.cycle);
  const good = findings.filter((f) => f.ok).length;
  const ink = trainInkOf(palette);
  const shown = all ? findings : findings.slice(0, 4);

  return (
    <View style={{ gap: 18 }}>
      <View style={{ gap: 8 }}>
        <View style={styles.headRow}>
          <Text style={[styles.title, { color: palette.text }]}>{t('Plan check')}</Text>
          <Text style={[styles.score, { color: good === findings.length ? ink : palette.textMuted }]}>
            {t('{n} of {total} look good', { n: good, total: findings.length })}
          </Text>
        </View>
        <View style={[styles.list, { borderColor: palette.border, backgroundColor: palette.card }]}>
          {shown.map((f, i) => (
            <View key={f.title} style={[styles.finding, i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border }]}>
              <Ionicons name={f.ok ? 'checkmark-circle' : 'alert-circle-outline'} size={20} color={f.ok ? ink : palette.text} style={{ marginTop: 1 }} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.findingTitle, { color: palette.text }]}>{t(f.title)}</Text>
                <Text style={[styles.findingText, { color: palette.textMuted }]}>{t(f.text, f.vars)}</Text>
              </View>
            </View>
          ))}
          {findings.length > 4 && (
            <Pressable
              accessibilityRole="button"
              onPress={() => setAll((a) => !a)}
              style={({ pressed }) => [styles.more, { borderColor: palette.border }, pressed && { backgroundColor: palette.cardPressed }]}
            >
              <Text style={[styles.moreLabel, { color: ink }]}>{all ? t('Show fewer') : t('Show all {n}', { n: findings.length })}</Text>
            </Pressable>
          )}
        </View>
      </View>

      {/* Every kind of plan shows it: how often each muscle is worked is worth seeing whatever the training. */}
      {(
        <View style={{ gap: 8 }}>
          <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Each muscle, in a week')}</Text>
          <View style={[styles.list, styles.loads, { borderColor: palette.border, backgroundColor: palette.card }]}>
            {loads.map((l) => (
              <View key={l.id} style={styles.load} accessible accessibilityLabel={`${t(l.label)}: ${t('{n} sets a week on {days} days', { n: formatNumber(l.sets), days: l.times })}`}>
                <Text style={[styles.loadName, { color: palette.text }]}>{t(l.label)}</Text>
                <View style={[styles.track, { backgroundColor: palette.cardPressed }]}>
                  {/* The 10 to 20 sets that grow a muscle best, marked on the track. */}
                  <View style={[styles.zone, { left: `${(10 / SCALE) * 100}%`, width: `${(10 / SCALE) * 100}%`, backgroundColor: palette.exerciseSoft }]} />
                  <View
                    style={[
                      styles.fill,
                      {
                        width: `${Math.min(100, (l.sets / SCALE) * 100)}%`,
                        backgroundColor: l.zone === 'grows' ? ink : l.zone === 'high' ? palette.text : palette.textMuted,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.loadValue, { color: l.zone === 'grows' ? ink : palette.textMuted }]}>
                  {formatNumber(l.sets)}
                  <Text style={[styles.loadTimes, { color: palette.textMuted }]}> · {l.times}×</Text>
                </Text>
              </View>
            ))}
          </View>
          <Text style={[styles.note, { color: palette.textMuted }]}>
            {t('Sets a week, a muscle helping out counting as half, and the days it’s trained (×). The shaded part is 10 to 20 sets, where muscles grow best.')}
          </Text>
        </View>
      )}

      <Text style={[styles.note, { color: palette.textMuted }]}>
        {t('Based on: weekly sets per muscle (Schoenfeld and others, 2017), training each muscle twice a week (Schoenfeld and others, 2016), about 48 hours of recovery (American College of Sports Medicine), and balance between pushing and pulling, quads and hamstrings. Guidance for healthy adults, not medical advice.')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  headRow: { flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  title: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30 },
  score: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  caption: CAPTION,
  list: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  finding: { flexDirection: 'row', gap: 10, paddingHorizontal: 14, paddingVertical: 11 },
  findingTitle: { fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  findingText: { fontSize: 14, lineHeight: 20 },
  more: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 14, borderTopWidth: StyleSheet.hairlineWidth },
  moreLabel: { fontSize: 14, fontWeight: '600' },
  loads: { paddingVertical: 8 },
  load: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 5 },
  loadName: { width: 92, fontFamily: DISPLAY, fontSize: 15, lineHeight: 20 },
  track: { flex: 1, height: 8, borderRadius: 4, overflow: 'hidden' },
  zone: { position: 'absolute', top: 0, bottom: 0 },
  fill: { height: 8, borderRadius: 4 },
  loadValue: { width: 58, textAlign: 'right', fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
  loadTimes: { fontWeight: '500' },
  note: { fontSize: 12, lineHeight: 17 },
});
