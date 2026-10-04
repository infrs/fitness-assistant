import { Stack, useLocalSearchParams } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { MUSCLE_GROUP_BY_MUSCLE } from '../../data/bodyMap';
import { EQUIPMENT_NAMES, getExercise, LEVEL_LABELS, TYPE_NAMES } from '../../data/exercises';
import type { Muscle } from '../../data/types';
import { usePalette } from '../../theme';

export default function ExerciseDetail() {
  const palette = usePalette();
  const { id } = useLocalSearchParams<{ id: string }>();
  const exercise = getExercise(id);

  if (!exercise) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>This exercise could not be found.</Text>
      </View>
    );
  }

  const facts: [string, string][] = [
    ['Equipment', EQUIPMENT_NAMES[exercise.equipment]],
    ['Level', LEVEL_LABELS[exercise.level]],
    ['Type', TYPE_NAMES[exercise.category]],
  ];
  if (exercise.mechanic) {
    facts.push(['Movement', exercise.mechanic === 'compound' ? 'Compound (several joints)' : 'Isolation (one joint)']);
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Stack.Screen options={{ title: '' }} />
      <Text style={[styles.title, { color: palette.text }]}>{exercise.name}</Text>

      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
        {facts.map(([label, value]) => (
          <View key={label} style={styles.fact}>
            <Text style={[styles.factLabel, { color: palette.textMuted }]}>{label}</Text>
            <Text style={[styles.factValue, { color: palette.text }]}>{value}</Text>
          </View>
        ))}
      </View>

      <Section title="Main muscles">
        <MuscleTags muscles={exercise.primary} strong />
      </Section>
      {exercise.secondary.length > 0 && (
        <Section title="Also works">
          <MuscleTags muscles={exercise.secondary} />
        </Section>
      )}

      <Section title="How to do it">
        {exercise.steps.map((step, i) => (
          <View key={i} style={styles.step}>
            <Text style={[styles.stepNumber, { backgroundColor: palette.exerciseSoft, color: palette.exercise }]}>
              {i + 1}
            </Text>
            <Text style={[styles.stepText, { color: palette.text }]}>{step}</Text>
          </View>
        ))}
      </Section>

      <Text style={[styles.note, { color: palette.textMuted }]}>
        Start light and focus on good form. Stop if you feel sharp pain, and check with a doctor or physiotherapist if
        you have an injury or health condition.
      </Text>
    </ScrollView>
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
          {MUSCLE_GROUP_BY_MUSCLE[m].label}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 22, paddingBottom: 48 },
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  title: { fontSize: 26, fontWeight: '800', letterSpacing: -0.3 },
  card: { borderRadius: 16, borderWidth: 1, paddingHorizontal: 16, paddingVertical: 6 },
  fact: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 10, gap: 12 },
  factLabel: { fontSize: 14 },
  factValue: { fontSize: 14, fontWeight: '600', flexShrink: 1, textAlign: 'right' },
  sectionTitle: { fontSize: 18, fontWeight: '700' },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tag: { fontSize: 14, fontWeight: '600', paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, overflow: 'hidden' },
  step: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  stepNumber: {
    width: 26,
    height: 26,
    borderRadius: 13,
    textAlign: 'center',
    lineHeight: 26,
    fontSize: 13,
    fontWeight: '700',
    overflow: 'hidden',
  },
  stepText: { flex: 1, fontSize: 15, lineHeight: 22 },
  note: { fontSize: 13, lineHeight: 19 },
});
