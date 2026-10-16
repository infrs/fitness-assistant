import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { countExercises } from '../../data/exercises';
import { GROUP_ABOUT, MUSCLE_ABOUT } from '../../data/muscleInfo';
import { describeMuscles } from '../../data/muscleSelection';
import {
  isSubMuscleId,
  MUSCLE_GROUP_BY_ID,
  MUSCLE_LAYERS,
  MUSCLE_GROUP_INFO,
  SUB_MUSCLE_BY_ID,
  SUB_MUSCLES,
  subMusclesOf,
  type MuscleGroupId,
  type SubMuscleId,
} from '../../data/muscles';
import { DISPLAY } from '../../fonts';
import { count, t, tn } from '../../i18n';
import { usePalette } from '../../theme';
import { frameGroup, frameMuscle, home, moveFor, stay, type PickedFrom } from '../anatomy/cameraCommands';
import type { CameraShot } from '../anatomy/parts';
import type { Annotations } from '../anatomy/PlateLabels';
import { Chip } from '../ui/Chip';
import { Text } from '../ui/Text';
import { SheetBody, SheetHeader } from './BodySheet';
import { PanelScroll } from './PanelScroll';
import { CloseButton, partTools } from './PartCard';

/**
 * Muscles layer of the 3D body. Two steps: pick a muscle group on the whole body (the camera
 * flies in to frame it), then pick that group's muscles (the camera flies to each one; tapping
 * it again unpicks it and goes back to the group). Picks from the panel's list leave the camera
 * where it is. The group's chip goes back to the whole body,
 * keeping the picks; the X in the header also resets them. The picks lead to the exercises for them.
 * The outer muscle layers can be peeled away, one at a time, to reach the deeper muscles, and the
 * muscle just picked can be shown on its own or hidden; with none picked, so can the open group.
 */
/** What the muscles layer has open and picked: an undo step, or what Reset goes back to. */
export interface MuscleSnapshot {
  selected: SubMuscleId[];
  focusGroup: MuscleGroupId | null;
  lastPicked: SubMuscleId | null;
  /** How many muscle layers are peeled away from the outside. */
  peel: number;
  /** Muscles hidden from view. */
  hidden: SubMuscleId[];
  /** The muscle just picked is shown on its own. */
  isolated: boolean;
  /** The open group is shown on its own. */
  groupIsolated: boolean;
}

const NO_MUSCLES: MuscleSnapshot = {
  selected: [],
  focusGroup: null,
  lastPicked: null,
  peel: 0,
  hidden: [],
  isolated: false,
  groupIsolated: false,
};

/** The most layers that can be peeled away: the deepest one always stays. */
export const MAX_PEEL = MUSCLE_LAYERS.length - 1;

/** Where each muscle comes in the panel's lists, so picks are numbered the way the key reads. */
const LIST_ORDER = Object.fromEntries(SUB_MUSCLES.map((muscle, i) => [muscle.id, i])) as Record<SubMuscleId, number>;

export function useMuscleLayer(go: (shot: CameraShot) => void) {
  const [selected, setSelected] = useState<SubMuscleId[]>([]);
  const [focusGroup, setFocusGroup] = useState<MuscleGroupId | null>(null);
  const [lastPicked, setLastPicked] = useState<SubMuscleId | null>(null);
  const [peel, setPeel] = useState(0);
  const [hidden, setHidden] = useState<SubMuscleId[]>([]);
  const [isolated, setIsolated] = useState(false);
  const [groupIsolated, setGroupIsolated] = useState(false);

  /** Peels layers away or puts them back; a step of its own, though the camera stays put. */
  const peelTo = (next: number) => {
    const clamped = Math.max(0, Math.min(MAX_PEEL, next));
    if (clamped === peel) return;
    setPeel(clamped);
    go(stay());
  };

  const toggleMuscle = (id: SubMuscleId, from: PickedFrom = 'body') => {
    setIsolated(false);
    if (selected.includes(id)) {
      setSelected((current) => current.filter((s) => s !== id));
      setLastPicked(null);
      go(moveFor(from, frameGroup(SUB_MUSCLE_BY_ID[id].group)));
    } else {
      setSelected((current) => (current.includes(id) ? current : [...current, id]));
      setLastPicked(id);
      go(moveFor(from, frameMuscle(id)));
    }
  };

  const openGroup = (group: MuscleGroupId, from: PickedFrom = 'body') => {
    setLastPicked(null);
    setIsolated(false);
    setGroupIsolated(false);
    setFocusGroup(group);
    go(moveFor(from, frameGroup(group)));
  };

  const closeGroup = () => {
    setLastPicked(null);
    setIsolated(false);
    setGroupIsolated(false);
    setFocusGroup(null);
    go(home());
  };

  const clearAll = () => {
    setSelected([]);
    closeGroup();
  };

  /** Shows the muscle just picked on its own, or everything again. The camera stays where it is. */
  const toggleIsolated = () => {
    setIsolated((on) => !on);
    go(stay());
  };

  /** Hides the muscle just picked, and unpicks it. */
  const hide = () => {
    if (!lastPicked) return;
    setHidden((current) => [...current, lastPicked]);
    setSelected((current) => current.filter((id) => id !== lastPicked));
    setLastPicked(null);
    setIsolated(false);
    go(stay());
  };

  const showHidden = () => {
    setHidden([]);
    go(stay());
  };

  /** Shows the open group on its own, or everything again. Its muscles can still be picked. */
  const toggleGroupIsolated = () => {
    setGroupIsolated((on) => !on);
    go(stay());
  };

  /**
   * Hides the open group's muscles, unpicks them, and goes back to all the groups, so what lay under
   * them can be tapped. The camera stays where it is.
   */
  const hideGroup = () => {
    if (!focusGroup) return;
    const ids = subMusclesOf(focusGroup).map((m) => m.id);
    setHidden((current) => [...new Set([...current, ...ids])]);
    setSelected((current) => current.filter((id) => !ids.includes(id)));
    setLastPicked(null);
    setIsolated(false);
    setGroupIsolated(false);
    setFocusGroup(null);
    go(stay());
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
  /** Picks or unpicks all of the open group's muscles, from the panel; the camera stays where it is. */
  const toggleWholeGroup = () => {
    if (!focusGroup) return;
    const ids = groupMuscles.map((m) => m.id);
    setLastPicked(null);
    setIsolated(false);
    setSelected((current) =>
      allInGroup ? current.filter((id) => !ids.includes(id)) : [...new Set([...current, ...ids])],
    );
    go(stay());
  };

  const count = useMemo(() => countExercises(selected), [selected]);
  const info = lastPicked ? SUB_MUSCLE_BY_ID[lastPicked] : null;
  // Named on the plate: the muscle just picked, or the only one. With several, each is numbered
  // in the order the panel lists them, so the key reads 1, 2, 3 down its chips.
  const keyed = useMemo(() => [...selected].sort((a, b) => LIST_ORDER[a] - LIST_ORDER[b]), [selected]);
  const named = lastPicked ?? (selected.length === 1 ? selected[0] : null);
  const annotations = useMemo<Annotations | null>(
    () =>
      keyed.length
        ? { ids: keyed, named: named ? { id: named, label: tn(SUB_MUSCLE_BY_ID[named].label) } : null }
        : null,
    [keyed, named],
  );
  const bright = useMemo(() => (focusGroup ? subMusclesOf(focusGroup).map((m) => m.id) : null), [focusGroup]);
  const snapshot = useMemo<MuscleSnapshot>(
    () => ({ selected, focusGroup, lastPicked, peel, hidden, isolated, groupIsolated }),
    [selected, focusGroup, lastPicked, peel, hidden, isolated, groupIsolated],
  );

  /** Puts back what was open and picked, without moving the camera. */
  const restore = (snap: MuscleSnapshot) => {
    setSelected(snap.selected);
    setFocusGroup(snap.focusGroup);
    setLastPicked(snap.lastPicked);
    setPeel(snap.peel);
    setHidden(snap.hidden);
    setIsolated(snap.isolated);
    setGroupIsolated(snap.groupIsolated);
  };

  return {
    selected,
    /** The picks in the panel's order, numbered from 1 on the body and in the key. */
    keyed,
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
    snapshot,
    restore,
    reset: () => restore(NO_MUSCLES),
    viewer: {
      selected,
      bright,
      glow: null,
      peel,
      onPeel: peelTo,
      hidden,
      isolated: isolated ? lastPicked : null,
      isolatedGroup: groupIsolated ? bright : null,
      partTools: partTools({
        picked: lastPicked,
        isolated,
        hidden,
        toggleIsolated,
        hide,
        showHidden,
        group: focusGroup ? { kind: 'group', isolated: groupIsolated, toggleIsolated: toggleGroupIsolated, hide: hideGroup } : null,
      }),
      annotations,
      onSelect: onBodyTap,
      hint: t(focusGroup ? 'Tap a muscle to zoom in · Tap it again to go back' : 'Tap a muscle group to zoom in · Drag to turn'),
    },
    /** Where the camera goes when you switch back to this layer. */
    shot: (): CameraShot => (focusGroup ? frameGroup(focusGroup) : home()),
  };
}

export type MuscleLayer = ReturnType<typeof useMuscleLayer>;

export function MusclePanel({ layer }: { layer: MuscleLayer }) {
  const palette = usePalette();
  const { selected, focusGroup, groupMuscles, allInGroup, count: exerciseCount, info } = layer;

  return (
    <>
      <SheetHeader>
        {focusGroup ? (
          <View style={styles.header}>
            <Chip
              label={tn(MUSCLE_GROUP_BY_ID[focusGroup].label)}
              icon="chevron-back"
              accessibilityLabel={t('{name}: back to all muscle groups', { name: tn(MUSCLE_GROUP_BY_ID[focusGroup].label) })}
              color={palette.exercise}
              selected
              onPress={layer.closeGroup}
            />
            <View style={{ flex: 1 }} />
            {/* Its slop stops short of the X beside it (12 away, with 10 of slop of its own), so a tap between them can't clear the picks. */}
            <Pressable onPress={layer.toggleWholeGroup} hitSlop={{ top: 12, bottom: 12, left: 12, right: 2 }} accessibilityRole="button">
              <Text style={[styles.action, { color: palette.exercise }]}>{t(allInGroup ? 'Deselect all' : 'Select all')}</Text>
            </Pressable>
            <CloseButton onPress={layer.clearAll} />
          </View>
        ) : (
          <View style={styles.header}>
            <Text style={[styles.title, { color: palette.text }]}>{t('Muscle groups')}</Text>
            {selected.length > 0 && <CloseButton onPress={layer.clearAll} />}
          </View>
        )}
      </SheetHeader>

      <SheetBody>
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
                      label={tn(muscle.label)}
                      color={palette.exercise}
                      selected={selected.includes(muscle.id)}
                      // The same number as its marker on the body, once several are picked.
                      marker={layer.keyed.length > 1 && selected.includes(muscle.id) ? layer.keyed.indexOf(muscle.id) + 1 : undefined}
                      onPress={() => layer.toggleMuscle(muscle.id, 'list')}
                    />
                  ))
                : MUSCLE_GROUP_INFO.map((group) => {
                    const picked = subMusclesOf(group.id).filter((m) => selected.includes(m.id)).length;
                    return (
                      <Chip
                        key={group.id}
                        label={picked ? `${tn(group.label)} · ${picked}` : tn(group.label)}
                        color={palette.exercise}
                        selected={picked > 0}
                        onPress={() => layer.openGroup(group.id, 'list')}
                      />
                    );
                  })}
            </View>
          }
        >
          {focusGroup && <Text style={[styles.summary, { color: palette.textMuted }]}>{t(GROUP_ABOUT[focusGroup])}</Text>}
          {info && (
            <>
              <Text style={[styles.muscleName, { color: palette.text }]}>{tn(info.label)}</Text>
              <Text style={[styles.about, { color: palette.text }]}>{t(MUSCLE_ABOUT[info.id])}</Text>
            </>
          )}
        </PanelScroll>

        <View style={[styles.footer, { borderColor: palette.border }]}>
          <View style={{ flex: 1 }}>
            <Text style={[styles.picked, { color: palette.text }]} numberOfLines={2}>
              {selected.length ? describeMuscles(selected) : t('No muscles picked yet')}
            </Text>
            <Text style={[styles.pickedHint, { color: palette.textMuted }]}>
              {selected.length ? count(exerciseCount, 'exercise') : t('Pick a group, then its muscles')}
            </Text>
          </View>
          <Pressable
            disabled={!selected.length}
            onPress={() => router.push({ pathname: '/exercises/list', params: { muscles: selected.join(',') } })}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.go,
              { backgroundColor: palette.exercise, opacity: !selected.length ? 0.4 : pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={[styles.goLabel, { color: palette.onAccent }]}>{t('Show exercises')}</Text>
          </Pressable>
        </View>
      </SheetBody>
    </>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, minHeight: 36 },
  action: { fontSize: 14, fontWeight: '700' },
  title: { flex: 1, fontFamily: DISPLAY, fontSize: 20 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  summary: { fontSize: 14, lineHeight: 20 },
  muscleName: { fontFamily: DISPLAY, fontSize: 22, lineHeight: 28, marginTop: 2 },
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
  go: { paddingHorizontal: 18, paddingVertical: 12, borderRadius: 8, overflow: 'hidden' },
  goLabel: { fontSize: 15, fontWeight: '600', letterSpacing: 0.2 },
});
