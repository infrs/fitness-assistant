import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BodyViewer } from '../../components/anatomy/BodyViewer';
import { frameGroup, frameMuscle, home, useCamera } from '../../components/anatomy/cameraCommands';
import { Chip } from '../../components/ui/Chip';
import { countExercises } from '../../data/exercises';
import { describeMuscles } from '../../data/muscleSelection';
import {
  isSubMuscleId,
  MUSCLE_GROUP_BY_ID,
  MUSCLE_GROUP_INFO,
  SUB_MUSCLE_BY_ID,
  subMusclesOf,
  type MuscleGroupId,
  type SubMuscleId,
} from '../../data/muscles';
import { usePalette } from '../../theme';

/**
 * Two steps: pick a muscle group on the whole body (the camera flies in to frame it),
 * then pick that group's muscles (the camera flies to each one; tapping it again unpicks it
 * and goes back to the group). The group's chip goes back to the whole body, keeping the picks;
 * "Clear" also resets them. Between moves, the camera is free to drag, pinch and pan.
 */
export default function PickMuscles() {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [selected, setSelected] = useState<SubMuscleId[]>([]);
  const [focusGroup, setFocusGroup] = useState<MuscleGroupId | null>(null);
  const [lastPicked, setLastPicked] = useState<SubMuscleId | null>(null);
  const [camera, go] = useCamera();

  const toggleMuscle = (id: SubMuscleId) => {
    if (selected.includes(id)) {
      setSelected((current) => current.filter((s) => s !== id));
      setLastPicked(null);
      go(frameGroup(SUB_MUSCLE_BY_ID[id].group));
    } else {
      setSelected((current) => (current.includes(id) ? current : [...current, id]));
      setLastPicked(id);
      go(frameMuscle(id));
    }
  };

  const openGroup = (group: MuscleGroupId) => {
    setLastPicked(null);
    setFocusGroup(group);
    go(frameGroup(group));
  };

  const closeGroup = () => {
    setLastPicked(null);
    setFocusGroup(null);
    go(home());
  };

  const clearAll = () => {
    setSelected([]);
    closeGroup();
  };

  const onBodyTap = (id: string) => {
    if (!isSubMuscleId(id)) return;
    const group = SUB_MUSCLE_BY_ID[id].group;
    if (focusGroup === null) openGroup(group); // whole body: zoom in on the group
    else if (group === focusGroup) toggleMuscle(id); // inside a group: pick its muscles
    // Taps on the dimmed muscles of other groups are ignored.
  };

  const groupMuscles = focusGroup ? subMusclesOf(focusGroup) : [];
  const allInGroup = groupMuscles.length > 0 && groupMuscles.every((m) => selected.includes(m.id));
  const toggleWholeGroup = () => {
    if (!focusGroup) return;
    const ids = groupMuscles.map((m) => m.id);
    setLastPicked(null);
    setSelected((current) =>
      allInGroup ? current.filter((id) => !ids.includes(id)) : [...new Set([...current, ...ids])],
    );
    go(frameGroup(focusGroup));
  };

  const count = useMemo(() => countExercises(selected), [selected]);
  const info = lastPicked ? SUB_MUSCLE_BY_ID[lastPicked] : null;
  const bright = useMemo(() => (focusGroup ? subMusclesOf(focusGroup).map((m) => m.id) : null), [focusGroup]);

  return (
    <View style={{ flex: 1 }}>
      <BodyViewer
        mode="muscles"
        selected={selected}
        bright={bright}
        camera={camera}
        onCamera={go}
        onSelect={onBodyTap}
        hint={
          focusGroup
            ? 'Tap a muscle to zoom in · Tap it again to go back'
            : 'Tap a muscle group to zoom in · Drag to turn'
        }
      />

      {/* Fixed height, so the 3D view keeps its size (and framing) when switching steps. */}
      <View
        style={[
          styles.panel,
          {
            height: Math.round(height * 0.4) + insets.bottom,
            paddingBottom: insets.bottom + 12,
            backgroundColor: palette.background,
            borderColor: palette.border,
          },
        ]}
      >
        {focusGroup ? (
          <View style={styles.header}>
            <Chip
              label={MUSCLE_GROUP_BY_ID[focusGroup].label}
              icon="chevron-back"
              accessibilityLabel={`${MUSCLE_GROUP_BY_ID[focusGroup].label}: back to all muscle groups`}
              color={palette.exercise}
              selected
              onPress={closeGroup}
            />
            <View style={{ flex: 1 }} />
            <Pressable onPress={toggleWholeGroup} hitSlop={8} accessibilityRole="button">
              <Text style={[styles.action, { color: palette.exercise }]}>
                {allInGroup ? 'Deselect all' : 'Select all'}
              </Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.header}>
            <Text style={[styles.title, { color: palette.text }]}>Muscle groups</Text>
          </View>
        )}

        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.chips}>
          {focusGroup
            ? groupMuscles.map((muscle) => (
                <Chip
                  key={muscle.id}
                  label={muscle.label}
                  color={palette.exercise}
                  selected={selected.includes(muscle.id)}
                  onPress={() => toggleMuscle(muscle.id)}
                />
              ))
            : MUSCLE_GROUP_INFO.map((group) => {
                const picked = subMusclesOf(group.id).filter((m) => selected.includes(m.id)).length;
                return (
                  <Chip
                    key={group.id}
                    label={picked ? `${group.label} · ${picked}` : group.label}
                    color={palette.exercise}
                    selected={picked > 0}
                    onPress={() => openGroup(group.id)}
                  />
                );
              })}
        </ScrollView>

        {info && (
          <Text style={[styles.info, { color: palette.textMuted }]} numberOfLines={2}>
            <Text style={{ fontWeight: '700', color: palette.text }}>{info.label}: </Text>
            {info.detail}
          </Text>
        )}

        <View style={[styles.footer, { borderColor: palette.border }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.picked, { color: palette.text }]} numberOfLines={2}>
              {selected.length ? describeMuscles(selected) : 'No muscles picked yet'}
            </Text>
            <Text style={[styles.pickedHint, { color: palette.textMuted }]}>
              {selected.length ? `${count} exercises` : 'Pick a group, then its muscles'}
            </Text>
          </View>
          {(selected.length > 0 || focusGroup) && (
            <Pressable onPress={clearAll} hitSlop={8} accessibilityRole="button">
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
  panel: { borderTopWidth: 1, paddingTop: 12, gap: 10 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, minHeight: 36 },
  action: { fontSize: 14, fontWeight: '700' },
  title: { flex: 1, fontSize: 17, fontWeight: '800' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, paddingHorizontal: 16, paddingBottom: 4 },
  info: { fontSize: 13, lineHeight: 18, paddingHorizontal: 16 },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  picked: { fontSize: 15, fontWeight: '700' },
  pickedHint: { fontSize: 13, marginTop: 2 },
  clear: { fontSize: 14, fontWeight: '600' },
  go: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12 },
  goLabel: { fontSize: 15, fontWeight: '700' },
});
