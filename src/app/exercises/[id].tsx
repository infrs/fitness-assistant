import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SaveButton } from '../../components/SaveButton';
import { HeaderActions, ShareButton } from '../../components/ShareButton';
import { StartEndPictures } from '../../components/exercises/StartEndPictures';
import { ExerciseProgress, sessionsOf } from '../../components/journal/ExerciseProgress';
import { PagePrompts } from '../../components/PagePrompts';
import { Segmented } from '../../components/ui/Segmented';
import { Text } from '../../components/ui/Text';
import { useOpened } from '../../components/ui/useOpened';
import { equipmentLabel, getExercise, LEVEL_LABELS, TYPE_NAMES, type Exercise } from '../../data/exercises';
import { MUSCLE_GROUP_BY_MUSCLE, SUB_MUSCLE_BY_ID } from '../../data/muscles';
import { harderTips, laddersFor, type Ladder } from '../../data/progressions';
import type { ExerciseVariation, Muscle } from '../../data/types';
import { CAPTION, DISPLAY } from '../../fonts';
import { dirIcon, t, tn } from '../../i18n';
import { exerciseText, type ExerciseText } from '../../i18n/exerciseText';
import { toggleSavedExercise, useSaved } from '../../saved';
import { APP_NAME, shareLines } from '../../share';
import { useJournal } from '../../journal';
import { usePalette } from '../../theme';
import { useTour, useTourScroll, useTourTarget } from '../../tour';

type VariationText = ExerciseText['variations'][number];

const TABS = [
  { value: 'how', label: 'How to' },
  { value: 'progress', label: 'Progress' },
] as const;

export default function ExerciseDetail() {
  const palette = usePalette();
  const params = useLocalSearchParams<{ id: string; tab?: string }>();
  const exercise = getExercise(params.id);
  // Ladder steps open on their Progress tab, so you can keep climbing.
  const firstTab = params.tab === 'progress' ? 'progress' : 'how';
  const [tab, setTab] = useState<'how' | 'progress'>(firstTab);
  // What's further down the page (how to do it, the variations) is drawn once it has slid in.
  const opened = useOpened();
  // The first time an exercise opens: its two tabs, then what Progress holds.
  useTour(
    'exercise',
    [
      {
        key: 'tabs',
        target: 'exercise.tabs',
        section: 'exercise',
        enter: () => setTab('how'),
        title: t('How to and Progress'),
        text: t('How to shows the muscles it works and how to do it, step by step. Progress shows how to keep getting stronger at it.'),
      },
      {
        key: 'progress',
        target: 'exercise.tab',
        section: 'exercise',
        enter: () => setTab('progress'),
        title: t('Your progress'),
        text: t(
          'When it gets easy, look here: the harder versions to move on to, one step at a time where there are some, and other ways to make it harder.',
        ),
      },
    ],
    { enabled: exercise !== undefined, onEnd: () => setTab(firstTab) },
  );
  const tabsTarget = useTourTarget('exercise.tabs');
  const tabTarget = useTourTarget('exercise.tab');
  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('exercise');

  if (!exercise) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>{t('This exercise could not be found.')}</Text>
      </View>
    );
  }

  const facts: [string, string][] = [
    [t('Equipment'), t(equipmentLabel(exercise))],
    [t('Level'), t(LEVEL_LABELS[exercise.level])],
    [t('Type'), t(TYPE_NAMES[exercise.category])],
  ];
  if (exercise.mechanic) {
    facts.push([
      t('Movement'),
      t(exercise.mechanic === 'compound' ? 'Compound (several joints)' : 'Isolation (one joint)'),
    ]);
  }

  return (
    <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
      <ScrollView ref={scrollView} {...scroll} contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: palette.text }]}>{tn(exercise.name)}</Text>
        <StartEndPictures exercise={exercise} />

        <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
          {facts.map(([label, value]) => (
            <View key={label} style={styles.fact}>
              <Text style={[styles.factLabel, { color: palette.textMuted }]}>{label}</Text>
              <Text style={[styles.factValue, { color: palette.text }]}>{value}</Text>
            </View>
          ))}
        </View>

        {/* Drawn once the page is in, so the page opens as fast as before; nothing until it's been logged. */}
        {opened && <YourProgress id={exercise.id} />}

        <View ref={tabsTarget} collapsable={false}>
          <Segmented
            options={TABS.map((option) => ({ ...option, label: t(option.label) }))}
            value={tab}
            color={palette.exercise}
            onChange={setTab}
          />
        </View>

        {/* In a view of its own, for the tutorial to point at; spaced like the page. */}
        <View ref={tabTarget} collapsable={false} style={styles.tab}>
          {tab === 'how' ? <HowTo exercise={exercise} full={opened} /> : <Progress exercise={exercise} />}
        </View>

        <Text style={[styles.note, { color: palette.textMuted }]}>
          {t(
            'Start light and focus on good form. Stop if you feel sharp pain, and check with a doctor or physiotherapist if you have an injury or health condition.',
          )}
        </Text>
        {exercise.source === 'wger' && (
          <Text style={[styles.note, { color: palette.textMuted }]}>
            {t('From wger.de · by {author}', { author: exercise.author ?? '' })} · {exercise.license}
          </Text>
        )}
      </ScrollView>
      <PagePrompts />
    </View>
  );
}

/**
 * The exercise's buttons in its header bar: share and save. Set by the stack itself (see
 * app/_layout.tsx) rather than from the page as it draws, so the header is whole before the page
 * slides in, instead of changing as it slides, which made the page look as if it opened twice.
 */
export function ExerciseHeader({ id }: { id: string | undefined }) {
  const saved = useSaved();
  const exercise = id ? getExercise(id) : undefined;
  if (!exercise) return null;
  return (
    <HeaderActions>
      <ShareButton onPress={() => shareExercise(exercise)} />
      <SaveButton saved={saved.exercises.includes(exercise.id)} onToggle={() => toggleSavedExercise(exercise.id)} />
    </HeaderActions>
  );
}

/**
 * Shares the exercise as a teaser: its name and main muscles, then an invitation to see how to do
 * it in the app. The steps themselves stay in the app.
 */
function shareExercise(exercise: Exercise) {
  const muscles = exercise.primary.map((m) => tn(MUSCLE_GROUP_BY_MUSCLE[m].label)).join(', ');
  shareLines(
    [t('Try this exercise: {exercise}', { exercise: tn(exercise.name) }), `${t('Main muscles')}: ${muscles}`],
    t('See how to do it step by step, and how to make it harder as you get stronger, in {name}. It’s free on Google Play:', {
      name: APP_NAME,
    }),
  );
}

function HowTo({ exercise, full }: { exercise: Exercise; full: boolean }) {
  const palette = usePalette();
  const text = exerciseText(exercise);
  const variations = exercise.variations ?? [];
  return (
    <>
      {exercise.focus.length > 0 && (
        <Section title={t('Especially targets')}>
          <View style={styles.tags}>
            {exercise.focus.map((sub) => (
              <View key={sub} style={[styles.focus, { backgroundColor: palette.exerciseSoft }]}>
                <Text style={[styles.focusLabel, { color: palette.exercise }]}>{tn(SUB_MUSCLE_BY_ID[sub].label)}</Text>
                <Text style={[styles.focusDetail, { color: palette.textMuted }]}>{t(SUB_MUSCLE_BY_ID[sub].detail)}</Text>
              </View>
            ))}
          </View>
        </Section>
      )}

      <Section title={t('Main muscles')}>
        <MuscleTags muscles={exercise.primary} strong />
      </Section>
      {exercise.secondary.length > 0 && (
        <Section title={t('Also works')}>
          <MuscleTags muscles={exercise.secondary} />
        </Section>
      )}

      {/* Under the pictures, the facts and the muscles, past the first screen: drawn once the page is in. */}
      {full && (
        <Section title={t('How to do it')}>
          <Steps steps={text.steps} />
          {text.tips.map((tip) => (
            <View key={tip} style={styles.tip}>
              <Ionicons name="bulb-outline" size={16} color={palette.exercise} style={{ marginTop: 2 }} />
              <Text style={[styles.tipText, { color: palette.textMuted }]}>{tip}</Text>
            </View>
          ))}
        </Section>
      )}

      {full && variations.length > 0 && (
        <Section title={t('Variations')}>
          <VariationList variations={variations} text={text.variations} />
        </Section>
      )}
    </>
  );
}

function Progress({ exercise }: { exercise: Exercise }) {
  const palette = usePalette();
  const ladders = laddersFor(exercise.id);
  const text = exerciseText(exercise).variations;
  const variations = exercise.variations ?? [];
  // The explosive versions, with their text in the app's language.
  const explosive = variations.flatMap((v, i) => (v.kind === 'explosive' ? [{ variation: v, text: text[i] }] : []));
  return (
    <>
      {ladders.map((ladder) => (
        <LadderView key={ladder.id} ladder={ladder} current={exercise.id} />
      ))}
      {explosive.length > 0 && (
        <Section title={t('Explosive versions')}>
          <Text style={[styles.sectionNote, { color: palette.textMuted }]}>
            {t('Once the regular version is easy, these build power. Land softly.')}
          </Text>
          <VariationList variations={explosive.map((e) => e.variation)} text={explosive.map((e) => e.text)} />
        </Section>
      )}
      <Section title={t('Ways to make it harder')}>
        {harderTips(exercise).map((tip) => (
          <View key={tip} style={styles.tip}>
            <Ionicons name="trending-up" size={16} color={palette.exercise} style={{ marginTop: 2 }} />
            <Text style={[styles.tipText, { color: palette.text }]}>{t(tip)}</Text>
          </View>
        ))}
      </Section>
    </>
  );
}

function LadderView({ ladder, current }: { ladder: Ladder; current: string }) {
  const palette = usePalette();
  return (
    <Section title={t('Progression: {name}', { name: tn(ladder.title) })}>
      <Text style={[styles.sectionNote, { color: palette.textMuted }]}>{t(ladder.moveOn)}</Text>
      <Text style={[styles.end, { color: palette.textMuted }]}>{t('Easier')}</Text>
      <View style={[styles.ladder, { backgroundColor: palette.card, borderColor: palette.border }]}>
        {ladder.steps.map((stepId, i) => {
          const step = getExercise(stepId);
          if (!step) return null;
          const here = stepId === current;
          return (
            <Pressable
              key={stepId}
              disabled={here}
              accessibilityRole={here ? undefined : 'link'}
              onPress={() => router.push({ pathname: '/exercises/[id]', params: { id: stepId, tab: 'progress' } })}
              style={({ pressed }) => [
                styles.rung,
                i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
                here && { backgroundColor: palette.exerciseSoft },
                pressed && { backgroundColor: palette.cardPressed },
              ]}
            >
              <Text
                style={[
                  styles.rungNumber,
                  here
                    ? { backgroundColor: palette.exercise, borderColor: palette.exercise, color: palette.onAccent }
                    : { borderColor: palette.border, color: palette.textMuted },
                ]}
              >
                {i + 1}
              </Text>
              <Text style={[styles.rungName, { color: here ? palette.exercise : palette.text }]}>{tn(step.name)}</Text>
              {here ? (
                <Text style={[styles.here, { color: palette.exercise }]}>{t('You are here')}</Text>
              ) : (
                <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.textMuted} />
              )}
            </Pressable>
          );
        })}
      </View>
      <Text style={[styles.end, { color: palette.textMuted }]}>{t('Harder')}</Text>
    </Section>
  );
}

/** Variations, with their tips and steps in the app's language (`text`, in the same order). */
function VariationList({ variations, text }: { variations: ExerciseVariation[]; text: VariationText[] }) {
  const palette = usePalette();
  return (
    <View style={[styles.ladder, { backgroundColor: palette.card, borderColor: palette.border }]}>
      {variations.map((variation, i) => (
        <VariationRow key={variation.name} variation={variation} text={text[i]} first={i === 0} />
      ))}
    </View>
  );
}

function VariationRow({ variation, text, first }: { variation: ExerciseVariation; text: VariationText; first: boolean }) {
  const palette = usePalette();
  const [open, setOpen] = useState(false);
  return (
    <View style={!first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border }}>
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => setOpen((o) => !o)}
        style={({ pressed }) => [styles.variation, pressed && { backgroundColor: palette.cardPressed }]}
      >
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={[styles.variationName, { color: palette.text }]}>{tn(variation.name)}</Text>
          <Text style={[styles.variationTip, { color: palette.textMuted }]}>{text.tip}</Text>
        </View>
        <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={18} color={palette.textMuted} />
      </Pressable>
      {open && (
        <View style={styles.variationSteps}>
          <Steps steps={text.steps} small />
        </View>
      )}
    </View>
  );
}

function Steps({ steps, small = false }: { steps: string[]; small?: boolean }) {
  const palette = usePalette();
  return (
    <View style={{ gap: small ? 8 : 10 }}>
      {steps.map((step, i) => (
        <View key={i} style={styles.step}>
          <Text style={[styles.stepNumber, { backgroundColor: palette.exercise, color: palette.onAccent }]}>{i + 1}</Text>
          <Text style={[small ? styles.stepTextSmall : styles.stepText, { color: palette.text }]}>{step}</Text>
        </View>
      ))}
    </View>
  );
}

/** The exercise's chart from the journal: weight and reps each time it was done, with the dates. */
function YourProgress({ id }: { id: string }) {
  const palette = usePalette();
  const sessions = sessionsOf(useJournal(), id);
  if (!sessions.length) return null;
  return (
    <View style={[styles.card, styles.progressCard, { backgroundColor: palette.card, borderColor: palette.border }]}>
      <Text style={[styles.sectionTitle, { color: palette.text }]}>{t('Your progress')}</Text>
      <ExerciseProgress sessions={sessions} />
    </View>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={{ gap: 10 }}>
      <Text style={[styles.sectionTitle, { color: palette.text }]}>{title}</Text>
      {children}
    </View>
  );
}

function MuscleTags({ muscles, strong = false }: { muscles: Muscle[]; strong?: boolean }) {
  const palette = usePalette();
  return (
    <View style={styles.tags}>
      {muscles.map((m) => (
        <Text
          key={m}
          style={[
            styles.tag,
            strong
              ? { backgroundColor: palette.exerciseSoft, color: palette.exercise }
              : { backgroundColor: palette.cardPressed, color: palette.textMuted },
          ]}
        >
          {tn(MUSCLE_GROUP_BY_MUSCLE[m].label)}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 22, paddingBottom: 48 },
  tab: { gap: 22 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontFamily: DISPLAY, fontSize: 32, lineHeight: 39 },
  card: { borderRadius: 10, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 6 },
  progressCard: { paddingVertical: 14, gap: 10 },
  fact: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, gap: 12 },
  factLabel: { fontSize: 14 },
  factValue: { fontSize: 14, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
  sectionTitle: { fontFamily: DISPLAY, fontSize: 23, lineHeight: 29 },
  sectionNote: { fontSize: 13, lineHeight: 19, marginTop: -4 },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  focus: { borderRadius: 6, paddingHorizontal: 12, paddingVertical: 8, gap: 2 },
  focusLabel: { fontSize: 15, fontWeight: '700' },
  focusDetail: { fontSize: 12 },
  tag: { fontSize: 14, fontWeight: '600', paddingHorizontal: 9, paddingVertical: 5, borderRadius: 4, overflow: 'hidden' },
  step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  // Numbered like the markers on the 3D body.
  stepNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    textAlign: 'center',
    lineHeight: 24,
    fontSize: 12,
    fontWeight: '700',
    overflow: 'hidden',
  },
  stepText: { flex: 1, fontSize: 15, lineHeight: 22 },
  stepTextSmall: { flex: 1, fontSize: 14, lineHeight: 20 },
  tip: { flexDirection: 'row', gap: 8 },
  tipText: { flex: 1, fontSize: 14, lineHeight: 20 },
  ladder: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  end: { ...CAPTION, marginVertical: -4 },
  rung: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12 },
  rungNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1.5,
    textAlign: 'center',
    lineHeight: 21,
    fontSize: 12,
    fontWeight: '700',
    overflow: 'hidden',
  },
  rungName: { flex: 1, fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  here: { fontSize: 12, fontWeight: '700' },
  variation: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, paddingVertical: 12 },
  variationName: { fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  variationTip: { fontSize: 13, lineHeight: 18 },
  variationSteps: { paddingHorizontal: 14, paddingBottom: 14 },
  note: { fontSize: 13, lineHeight: 19 },
});
