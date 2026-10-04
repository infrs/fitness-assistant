import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BodyViewer, type ViewCommand } from '../../components/anatomy/BodyViewer';
import type { MuscleGroupId } from '../../components/anatomy/parts';
import { Chip } from '../../components/ui/Chip';
import { MUSCLE_GROUP_BY_ID, MUSCLE_GROUP_INFO } from '../../data/bodyMap';
import { countExercises } from '../../data/exercises';
import { usePalette } from '../../theme';

export default function PickMuscles() {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<MuscleGroupId[]>([]);
  const [view, setView] = useState<ViewCommand>({ side: 'front', key: 0 });

  // Functional updates: the 3D view calls back asynchronously and may hold an older closure.
  const toggle = (id: MuscleGroupId, turnToIt = false) => {
    if (turnToIt && !selected.includes(id)) {
      setView((v) => ({ side: MUSCLE_GROUP_BY_ID[id].side, key: v.key + 1 }));
    }
    setSelected((current) => (current.includes(id) ? current.filter((s) => s !== id) : [...current, id]));
  };

  const count = useMemo(() => countExercises(selected), [selected]);
  const names = selected.map((id) => MUSCLE_GROUP_BY_ID[id].label).join(', ');

  return (
    <View style={{ flex: 1 }}>
      <BodyViewer
        mode="muscles"
        selected={selected}
        view={view}
        onViewChange={setView}
        onSelect={(id) => toggle(id as MuscleGroupId)}
        hint="Drag to turn · Pinch to zoom · Tap muscles to pick them"
      />

      <View style={[styles.panel, { backgroundColor: palette.background, borderColor: palette.border, paddingBottom: insets.bottom + 12 }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {MUSCLE_GROUP_INFO.map((group) => (
            <Chip
              key={group.id}
              label={group.label}
              color={palette.exercise}
              selected={selected.includes(group.id)}
              onPress={() => toggle(group.id, true)}
            />
          ))}
        </ScrollView>

        <View style={styles.footer}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.picked, { color: palette.text }]} numberOfLines={2}>
              {selected.length ? names : 'No muscles picked yet'}
            </Text>
            <Text style={[styles.pickedHint, { color: palette.textMuted }]}>
              {selected.length ? `${count} exercises` : 'Tap the body or the buttons above'}
            </Text>
          </View>
          {selected.length > 0 && (
            <Pressable onPress={() => setSelected([])} hitSlop={8} accessibilityRole="button">
              <Text style={[styles.clear, { color: palette.textMuted }]}>Clear</Text>
            </Pressable>
          )}
          <Pressable
            disabled={!selected.length}
            onPress={() => router.push({ pathname: '/exercises/list', params: { muscles: selected.join(',') } })}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.go,
              { backgroundColor: palette.exercise, opacity: !selected.length ? 0.4 : pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={[styles.goLabel, { color: palette.onAccent }]}>Show exercises</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { borderTopWidth: 1, paddingTop: 12, gap: 12 },
  chips: { paddingHorizontal: 16, gap: 8 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16 },
  picked: { fontSize: 16, fontWeight: '700' },
  pickedHint: { fontSize: 13, marginTop: 2 },
  clear: { fontSize: 14, fontWeight: '600' },
  go: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12 },
  goLabel: { fontSize: 15, fontWeight: '700' },
});
