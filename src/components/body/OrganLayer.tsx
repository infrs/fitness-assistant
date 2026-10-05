import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useMemo, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { BODY_AREA_BY_ID, BODY_AREAS, type BodyAreaId } from '../../data/bodyMap';
import { needsOf, ORGAN_INFO, type Need } from '../../data/organInfo';
import { NUTRIENTS_BY_KEY } from '../../data/nutrients';
import { isOrganPartId, ORGAN_PART_BY_ID, partsOf, type OrganAreaId, type OrganPartId } from '../../data/organs';
import { DISPLAY } from '../../fonts';
import { usePalette } from '../../theme';
import { frameArea, framePart, home } from '../anatomy/cameraCommands';
import type { CameraShot } from '../anatomy/parts';
import { Chip } from '../ui/Chip';
import { Text } from '../ui/Text';
import { PanelScroll } from './PanelScroll';

/**
 * Organs layer of the 3D body. Tap an organ on the body to fly straight to it, or open a body
 * area by its chip and then pick its named parts. A picked part says what it does and lists
 * the nutrients it relies on (and any to keep low), which lead to the foods richest in them.
 * Tapping a part again goes back to its area; the area's chip or "Clear" goes back to the
 * whole body. Whole-body systems (skin, muscles, blood) light up instead.
 */
export function useOrganLayer(go: (shot: CameraShot) => void) {
  const [areaId, setAreaId] = useState<BodyAreaId | null>(null);
  const [picked, setPicked] = useState<OrganPartId | null>(null);

  const area = areaId ? BODY_AREA_BY_ID[areaId] : null;
  const parts = useMemo(() => (area?.view.kind === 'parts' ? partsOf(area.id as OrganAreaId) : []), [area]);
  const pickedPart = picked ? ORGAN_PART_BY_ID[picked] : null;

  const openArea = (id: BodyAreaId) => {
    setAreaId(id);
    setPicked(null);
    go(frameArea(id));
  };

  const closeArea = () => {
    setAreaId(null);
    setPicked(null);
    go(home());
  };

  const pickPart = (id: OrganPartId) => {
    setAreaId(ORGAN_PART_BY_ID[id].area);
    setPicked(id);
    go(framePart(id));
  };

  const togglePart = (id: OrganPartId) => {
    if (picked === id) {
      setPicked(null);
      go(frameArea(ORGAN_PART_BY_ID[id].area));
    } else {
      pickPart(id);
    }
  };

  const onBodyTap = (id: string) => {
    if (!isOrganPartId(id)) return;
    if (area?.view.kind !== 'parts') pickPart(id); // whole body: straight to the tapped organ
    else if (ORGAN_PART_BY_ID[id].area === area.id) togglePart(id); // inside an area: pick its parts
    // Taps on the faded parts of other areas are ignored.
  };

  const selected = useMemo(() => (picked ? [picked] : []), [picked]);
  const bright = useMemo(() => (parts.length ? parts.map((p) => p.id) : null), [parts]);

  return {
    area,
    parts,
    picked,
    pickedPart,
    openArea,
    closeArea,
    togglePart,
    viewer: {
      selected,
      bright,
      glow: area?.view.kind === 'glow' ? area.view.layer : null,
      onSelect: onBodyTap,
      hint: parts.length
        ? 'Tap a part to zoom in · Tap it again to go back'
        : area
          ? 'Drag to turn · Pinch to zoom'
          : 'Tap an organ to see what it needs · Drag to turn',
    },
    /** Where the camera goes when you switch back to this layer. */
    shot: (): CameraShot => (picked ? framePart(picked) : areaId ? frameArea(areaId) : home()),
  };
}

export type OrganLayer = ReturnType<typeof useOrganLayer>;

export function OrganPanel({ layer }: { layer: OrganLayer }) {
  const palette = usePalette();
  const { area, parts, picked, pickedPart } = layer;

  return (
    <>
      {area ? (
        <View style={styles.header}>
          <Chip
            label={area.label}
            icon="chevron-back"
            accessibilityLabel={`${area.label}: back to the whole body`}
            color={palette.food}
            selected
            onPress={layer.closeArea}
          />
          <View style={{ flex: 1 }} />
          <Pressable onPress={layer.closeArea} hitSlop={8} accessibilityRole="button">
            <Text style={[styles.action, { color: palette.textMuted }]}>Clear</Text>
          </Pressable>
        </View>
      ) : (
        <View style={styles.header}>
          <Text style={[styles.title, { color: palette.text }]}>Body areas</Text>
        </View>
      )}

      {/* The chips to pick from first, then the area's description, then the picked part's. */}
      <PanelScroll
        section={area?.id ?? null}
        picked={picked}
        chips={
          <View style={styles.chips}>
            {area
              ? parts.map((part) => (
                  <Chip
                    key={part.id}
                    label={part.label}
                    color={palette.food}
                    selected={part.id === picked}
                    onPress={() => layer.togglePart(part.id)}
                  />
                ))
              : BODY_AREAS.map((a) => (
                  <Chip key={a.id} label={a.label} color={palette.food} onPress={() => layer.openArea(a.id)} />
                ))}
          </View>
        }
      >
        {!area ? (
          <Text style={[styles.placeholder, { color: palette.textMuted }]}>
            Tap an organ on the body, or pick an area, to see what it does and the nutrients it relies on.
          </Text>
        ) : (
          <>
            <Text style={[styles.summary, { color: palette.textMuted }]}>{area.summary}</Text>
            {pickedPart ? (
              <>
                <Text style={[styles.partName, { color: palette.text }]}>{pickedPart.label}</Text>
                <Text style={[styles.about, { color: palette.text }]}>{ORGAN_INFO[pickedPart.id].about}</Text>
                <NeedsList needs={needsOf(pickedPart.id)} area={area.id} part={pickedPart.id} />
              </>
            ) : (
              <>
                <NeedsList needs={area.nutrients} area={area.id} />
                {area.note && <Text style={[styles.note, { color: palette.textMuted }]}>{area.note}</Text>}
              </>
            )}
          </>
        )}
      </PanelScroll>
    </>
  );
}

/** Nutrients to get enough of, then any to keep low, each leading to its foods. */
function NeedsList({ needs, area, part }: { needs: Need[]; area: BodyAreaId; part?: OrganPartId }) {
  const palette = usePalette();
  const sections = [
    { title: 'What it needs', needs: needs.filter((n) => !NUTRIENTS_BY_KEY[n.key].limit) },
    { title: 'Keep low', needs: needs.filter((n) => NUTRIENTS_BY_KEY[n.key].limit) },
  ].filter((s) => s.needs.length > 0);

  return (
    <>
      {sections.map((section) => (
        <View key={section.title} style={styles.section}>
          <Text style={[styles.label, { color: palette.textMuted }]}>{section.title}</Text>
          <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
            {section.needs.map(({ key, why }, i) => (
              <Pressable
                key={key}
                onPress={() =>
                  router.push({ pathname: '/foods/nutrient/[key]', params: part ? { key, area, part } : { key, area } })
                }
                style={({ pressed }) => [
                  styles.nutrient,
                  i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
                  pressed && { backgroundColor: palette.cardPressed },
                ]}
              >
                <View style={{ flex: 1, gap: 2 }}>
                  <Text style={[styles.nutrientName, { color: palette.text }]}>{NUTRIENTS_BY_KEY[key].name}</Text>
                  <Text style={[styles.why, { color: palette.textMuted }]}>{why}</Text>
                </View>
                <Text style={[styles.seeFoods, { color: palette.food }]}>Foods</Text>
                <Ionicons name="chevron-forward" size={18} color={palette.food} />
              </Pressable>
            ))}
          </View>
        </View>
      ))}
    </>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, minHeight: 36 },
  title: { flex: 1, fontFamily: DISPLAY, fontSize: 20 },
  action: { fontSize: 14, fontWeight: '600' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  placeholder: { fontSize: 14, lineHeight: 20 },
  partName: { fontFamily: DISPLAY, fontSize: 24 },
  about: { fontSize: 15, lineHeight: 22, marginTop: -4 },
  label: { fontSize: 11, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1.6, marginTop: 4 },
  section: { gap: 8 },
  summary: { fontSize: 14, lineHeight: 20 },
  list: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  nutrient: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 12 },
  nutrientName: { fontSize: 16, fontWeight: '600' },
  why: { fontSize: 13, lineHeight: 18 },
  seeFoods: { fontSize: 13, fontWeight: '600' },
  note: { fontSize: 13, lineHeight: 19 },
});
