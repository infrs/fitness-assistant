import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ORGAN_INFO, SKELETON_ABOUT } from '../../data/organInfo';
import { isOrganPartId, ORGAN_PART_BY_ID, partsOf, type OrganPartId } from '../../data/organs';
import { DISPLAY } from '../../fonts';
import { usePalette } from '../../theme';
import { framePart, home } from '../anatomy/cameraCommands';
import type { CameraShot } from '../anatomy/parts';
import { Chip } from '../ui/Chip';
import { Text } from '../ui/Text';
import { PanelScroll } from './PanelScroll';

const BONES = partsOf('bones');

/**
 * Bones layer of the 3D body: the skeleton on its own, for learning the bones' names. Picking a
 * bone (on the body or by its chip) flies to it and says what it is; picking it again goes back
 * to the whole skeleton.
 */
export function useBoneLayer(go: (shot: CameraShot) => void) {
  const [picked, setPicked] = useState<OrganPartId | null>(null);

  const toggleBone = (id: OrganPartId) => {
    if (picked === id) {
      setPicked(null);
      go(home());
    } else {
      setPicked(id);
      go(framePart(id));
    }
  };

  const clear = () => {
    setPicked(null);
    go(home());
  };

  const onBodyTap = (id: string) => {
    if (isOrganPartId(id) && ORGAN_PART_BY_ID[id].kind === 'bone') toggleBone(id);
  };

  const selected = useMemo(() => (picked ? [picked] : []), [picked]);

  return {
    picked,
    pickedBone: picked ? ORGAN_PART_BY_ID[picked] : null,
    toggleBone,
    clear,
    viewer: {
      selected,
      bright: null,
      glow: null,
      onSelect: onBodyTap,
      hint: picked ? 'Tap it again to go back · Drag to turn' : 'Tap a bone to zoom in · Drag to turn',
    },
    /** Where the camera goes when you switch back to this layer. */
    shot: (): CameraShot => (picked ? framePart(picked) : home()),
  };
}

export type BoneLayer = ReturnType<typeof useBoneLayer>;

export function BonePanel({ layer }: { layer: BoneLayer }) {
  const palette = usePalette();
  const { picked, pickedBone } = layer;

  return (
    <>
      <View style={styles.header}>
        <Text style={[styles.title, { color: palette.text }]}>Bones</Text>
        {picked && (
          <Pressable onPress={layer.clear} hitSlop={8} accessibilityRole="button">
            <Text style={[styles.action, { color: palette.textMuted }]}>Clear</Text>
          </Pressable>
        )}
      </View>

      {/* The bones to pick first, then the skeleton's description, then the picked bone's. */}
      <PanelScroll
        section={null}
        picked={picked}
        chips={
          <View style={styles.chips}>
            {BONES.map((bone) => (
              <Chip
                key={bone.id}
                label={bone.label}
                color={palette.anatomy}
                selected={bone.id === picked}
                onPress={() => layer.toggleBone(bone.id)}
              />
            ))}
          </View>
        }
      >
        <Text style={[styles.summary, { color: palette.textMuted }]}>{SKELETON_ABOUT}</Text>
        {pickedBone ? (
          <>
            <Text style={[styles.boneName, { color: palette.text }]}>{pickedBone.label}</Text>
            <Text style={[styles.about, { color: palette.text }]}>{ORGAN_INFO[pickedBone.id].about}</Text>
          </>
        ) : (
          <Text style={[styles.placeholder, { color: palette.textMuted }]}>
            Tap a bone on the skeleton, or pick one above, to see what it is.
          </Text>
        )}
      </PanelScroll>
    </>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, minHeight: 36 },
  title: { flex: 1, fontFamily: DISPLAY, fontSize: 20 },
  action: { fontSize: 14, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  summary: { fontSize: 14, lineHeight: 20 },
  boneName: { fontFamily: DISPLAY, fontSize: 22, marginTop: 2 },
  about: { fontSize: 15, lineHeight: 22, marginTop: -4 },
  placeholder: { fontSize: 14, lineHeight: 20 },
});
