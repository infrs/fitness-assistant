import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { countExercises } from '../../data/exercises';
import { GROUP_ABOUT, MUSCLE_ABOUT } from '../../data/muscleInfo';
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
import { DISPLAY } from '../../fonts';
import { usePalette } from '../../theme';
import { frameGroup, frameMuscle, home } from '../anatomy/cameraCommands';
import type { CameraShot } from '../anatomy/parts';
import { Chip } from '../ui/Chip';
import { Sheen } from '../ui/Sheen';
import { Text } from '../ui/Text';
import { PanelScroll } from './PanelScroll';

/**
 * Muscles layer of the 3D body. Two steps: pick a muscle group on the whole body (the camera
 * flies in to frame it), then pick that group's muscles (the camera flies to each one; tapping
 * it again unpicks it and goes back to the group). The group's chip goes back to the whole body,
 * keeping the picks; "Clear" also resets them. The picks lead to the exercises for them.
 */
export function useMuscleLayer(go: (shot: CameraShot) => void) {
  const [selected, setSelected] = useState<SubMuscleId[]>([]);
  const [focusGroup, setFocusGroup] = useState<MuscleGroupId | null>(null);
  const [lastPicked, setLastPicked] = useState<SubMuscleId | null>(null);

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

  return {
    selected,
    focusGroup,
    groupMuscles,
    allInGroup,
    count,
    info,
    toggleMuscle,
    openGroup,
    closeGroup,
    clearAll,
    toggleWholeGroup,
    viewer: {
      selected,
      bright,
      glow: null,
      onSelect: onBodyTap,
      hint: focusGroup ? 'Tap a muscle to zoom in · Tap it again to go back' : 'Tap a muscle group to zoom in · Drag to turn',
    },
    /** Where the camera goes when you switch back to this layer. */
    shot: (): CameraShot => (focusGroup ? frameGroup(focusGroup) : home()),
  };
}

export type MuscleLayer = ReturnType<typeof useMuscleLayer>;

export function MusclePanel({ layer }: { layer: MuscleLayer }) {
  const palette = usePalette();
  const { selected, focusGroup, groupMuscles, allInGroup, count, info } = layer;

  return (
    <>
      {focusGroup ? (
        <View style={styles.header}>
          <Chip
            label={MUSCLE_GROUP_BY_ID[focusGroup].label}
            icon="chevron-back"
            accessibilityLabel={`${MUSCLE_GROUP_BY_ID[focusGroup].label}: back to all muscle groups`}
            color={palette.exercise}
            selected
            onPress={layer.closeGroup}
          />
          <View style={{ flex: 1 }} />
          <Pressable onPress={layer.toggleWholeGroup} hitSlop={8} accessibilityRole="button">
            <Text style={[styles.action, { color: palette.exercise }]}>{allInGroup ? 'Deselect all' : 'Select all'}</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.header}>
          <Text style={[styles.title, { color: palette.text }]}>Muscle groups</Text>
        </View>
      )}

      {/* The muscles to pick first, then the group's description, then the picked muscle's. */}
      <PanelScroll
        section={focusGroup}
        picked={info?.id ?? null}
        chips={
          <View style={styles.chips}>
            {focusGroup
              ? groupMuscles.map((muscle) => (
                  <Chip
                    key={muscle.id}
                    label={muscle.label}
                    color={palette.exercise}
                    selected={selected.includes(muscle.id)}
                    onPress={() => layer.toggleMuscle(muscle.id)}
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
                      onPress={() => layer.openGroup(group.id)}
                    />
                  );
                })}
          </View>
        }
      >
        {focusGroup && <Text style={[styles.summary, { color: palette.textMuted }]}>{GROUP_ABOUT[focusGroup]}</Text>}
        {info && (
          <>
            <Text style={[styles.muscleName, { color: palette.text }]}>{info.label}</Text>
            <Text style={[styles.about, { color: palette.text }]}>{MUSCLE_ABOUT[info.id]}</Text>
          </>
        )}
      </PanelScroll>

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
          <Pressable onPress={layer.clearAll} hitSlop={8} accessibilityRole="button">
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
          <Sheen />
          <Text style={[styles.goLabel, { color: palette.onAccent }]}>Show exercises</Text>
        </Pressable>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, minHeight: 36 },
  action: { fontSize: 14, fontWeight: '700' },
  title: { flex: 1, fontFamily: DISPLAY, fontSize: 20 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  summary: { fontSize: 14, lineHeight: 20 },
  muscleName: { fontFamily: DISPLAY, fontSize: 22, marginTop: 2 },
  about: { fontSize: 15, lineHeight: 22, marginTop: -4 },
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
  go: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 12, overflow: 'hidden' },
  goLabel: { fontSize: 15, fontWeight: '600', letterSpacing: 0.3 },
});
