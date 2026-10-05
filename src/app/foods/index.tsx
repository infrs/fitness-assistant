import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BodyViewer } from '../../components/anatomy/BodyViewer';
import { frameArea, framePart, home, useCamera } from '../../components/anatomy/cameraCommands';
import { Chip } from '../../components/ui/Chip';
import { BODY_AREA_BY_ID, BODY_AREAS, type BodyAreaId } from '../../data/bodyMap';
import { NUTRIENTS_BY_KEY } from '../../data/nutrients';
import { isOrganPartId, ORGAN_PART_BY_ID, partsOf, type OrganAreaId, type OrganPartId } from '../../data/organs';
import { usePalette } from '../../theme';

/**
 * Same two steps as the exercise picker: open a body area (tap it on the body or pick its chip;
 * the camera frames it and the rest fades back), then pick its named parts to fly to each one.
 * Tapping a part again goes back to the area; the area's chip or "Clear" goes back to the whole
 * body. Whole-body systems (skin, muscles, blood) light up instead. Each area lists the
 * nutrients it relies on, which lead to the foods richest in them.
 */
export default function PickBodyPart() {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [areaId, setAreaId] = useState<BodyAreaId | null>(null);
  const [picked, setPicked] = useState<OrganPartId | null>(null);
  const [camera, go] = useCamera();

  const area = areaId ? BODY_AREA_BY_ID[areaId] : null;
  const parts = area?.view.kind === 'parts' ? partsOf(area.id as OrganAreaId) : [];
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

  const togglePart = (id: OrganPartId) => {
    if (picked === id) {
      setPicked(null);
      go(frameArea(ORGAN_PART_BY_ID[id].area));
    } else {
      setPicked(id);
      go(framePart(id));
    }
  };

  const onBodyTap = (id: string) => {
    if (!isOrganPartId(id)) return;
    const tappedArea = ORGAN_PART_BY_ID[id].area;
    if (area?.view.kind !== 'parts') openArea(tappedArea); // whole body: open the tapped organ's area
    else if (tappedArea === area.id) togglePart(id); // inside an area: pick its parts
    // Taps on the faded parts of other areas are ignored.
  };

  return (
    <View style={{ flex: 1 }}>
      <BodyViewer
        mode="organs"
        selected={picked ? [picked] : []}
        bright={parts.length ? parts.map((p) => p.id) : null}
        glow={area?.view.kind === 'glow' ? area.view.layer : null}
        camera={camera}
        onCamera={go}
        onSelect={onBodyTap}
        hint={
          parts.length
            ? 'Tap a part to zoom in · Tap it again to go back'
            : area
              ? 'Drag to turn · Pinch to zoom'
              : 'Tap an organ to zoom in · Drag to turn'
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
        {area ? (
          <View style={styles.header}>
            <Chip
              label={area.label}
              icon="chevron-back"
              accessibilityLabel={`${area.label}: back to the whole body`}
              color={palette.food}
              selected
              onPress={closeArea}
            />
            <View style={{ flex: 1 }} />
            <Pressable onPress={closeArea} hitSlop={8} accessibilityRole="button">
              <Text style={[styles.action, { color: palette.textMuted }]}>Clear</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.header}>
            <Text style={[styles.title, { color: palette.text }]}>Body areas</Text>
          </View>
        )}

        {pickedPart && (
          <Text style={[styles.info, { color: palette.textMuted }]} numberOfLines={2}>
            <Text style={{ fontWeight: '700', color: palette.text }}>{pickedPart.label}: </Text>
            {pickedPart.detail}
          </Text>
        )}

        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.content}>
          {!area ? (
            <>
              <View style={styles.chips}>
                {BODY_AREAS.map((a) => (
                  <Chip key={a.id} label={a.label} color={palette.food} onPress={() => openArea(a.id)} />
                ))}
              </View>
              <Text style={[styles.placeholder, { color: palette.textMuted }]}>
                Tap an organ on the body, or pick an area, to see the nutrients it relies on.
              </Text>
            </>
          ) : (
            <>
              {parts.length > 0 && (
                <View style={styles.chips}>
                  {parts.map((part) => (
                    <Chip
                      key={part.id}
                      label={part.label}
                      color={palette.food}
                      selected={part.id === picked}
                      onPress={() => togglePart(part.id)}
                    />
                  ))}
                </View>
              )}
              <Text style={[styles.summary, { color: palette.textMuted }]}>{area.summary}</Text>
              <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
                {area.nutrients.map(({ key, why }, i) => (
                  <Pressable
                    key={key}
                    onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key, area: area.id } })}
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
              {area.note && <Text style={[styles.note, { color: palette.textMuted }]}>{area.note}</Text>}
            </>
          )}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { borderTopWidth: 1, paddingTop: 12, gap: 10 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 16, minHeight: 36 },
  title: { flex: 1, fontSize: 17, fontWeight: '800' },
  action: { fontSize: 14, fontWeight: '600' },
  content: { paddingHorizontal: 16, paddingBottom: 4, gap: 10 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  placeholder: { fontSize: 14, lineHeight: 20 },
  info: { fontSize: 13, lineHeight: 18, paddingHorizontal: 16 },
  summary: { fontSize: 14, lineHeight: 20 },
  list: { borderRadius: 14, borderWidth: 1, overflow: 'hidden' },
  nutrient: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 12 },
  nutrientName: { fontSize: 16, fontWeight: '700' },
  why: { fontSize: 13, lineHeight: 18 },
  seeFoods: { fontSize: 13, fontWeight: '700' },
  note: { fontSize: 13, lineHeight: 19 },
});
