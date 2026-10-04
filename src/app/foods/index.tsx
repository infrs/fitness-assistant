import Ionicons from '@expo/vector-icons/Ionicons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BodyViewer, type ViewCommand } from '../../components/anatomy/BodyViewer';
import { Chip } from '../../components/ui/Chip';
import { BODY_AREA_BY_ID, BODY_AREAS, type BodyAreaId } from '../../data/bodyMap';
import { NUTRIENTS_BY_KEY } from '../../data/nutrients';
import { usePalette } from '../../theme';

export default function PickBodyPart() {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [areaId, setAreaId] = useState<BodyAreaId | null>(null);
  const [view, setView] = useState<ViewCommand>({ side: 'front', key: 0 });

  const area = areaId ? BODY_AREA_BY_ID[areaId] : null;
  // Functional update: the 3D view calls back asynchronously and may hold an older closure.
  const toggle = (id: BodyAreaId) => setAreaId((current) => (current === id ? null : id));

  return (
    <View style={{ flex: 1 }}>
      <BodyViewer
        mode="organs"
        selected={area?.onBody ? [area.id] : []}
        view={view}
        onViewChange={setView}
        onSelect={(id) => toggle(id as BodyAreaId)}
        hint="Drag to turn · Pinch to zoom · Tap an organ or the bones"
      />

      <View
        style={[
          styles.panel,
          { backgroundColor: palette.background, borderColor: palette.border, maxHeight: height * 0.52 },
        ]}
      >
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {BODY_AREAS.map((a) => (
            <Chip
              key={a.id}
              label={a.label}
              color={palette.food}
              selected={a.id === areaId}
              onPress={() => toggle(a.id)}
            />
          ))}
        </ScrollView>

        <ScrollView contentContainerStyle={[styles.details, { paddingBottom: insets.bottom + 16 }]}>
          {!area ? (
            <Text style={[styles.placeholder, { color: palette.textMuted }]}>
              Tap an organ on the body, or pick a body part above, to see the nutrients it relies on.
            </Text>
          ) : (
            <>
              <Text style={[styles.areaTitle, { color: palette.text }]}>{area.label}</Text>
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
  panel: { borderTopWidth: 1, paddingTop: 12 },
  chips: { paddingHorizontal: 16, gap: 8 },
  details: { padding: 16, gap: 10 },
  placeholder: { fontSize: 14, lineHeight: 20 },
  areaTitle: { fontSize: 20, fontWeight: '800' },
  summary: { fontSize: 14, lineHeight: 20 },
  list: { borderRadius: 14, borderWidth: 1, overflow: 'hidden', marginTop: 4 },
  nutrient: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 12 },
  nutrientName: { fontSize: 16, fontWeight: '700' },
  why: { fontSize: 13, lineHeight: 18 },
  seeFoods: { fontSize: 13, fontWeight: '700' },
  note: { fontSize: 13, lineHeight: 19, marginTop: 4 },
});
