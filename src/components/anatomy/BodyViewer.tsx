import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Pressable, StyleSheet, View } from 'react-native';
import { usePalette, type Palette } from '../../theme';
import { Sheen } from '../ui/Sheen';
import { Text } from '../ui/Text';
import AnatomyViewer from './AnatomyViewer';
import type { CameraCommand, CameraShot, GlowLayer, ViewerMode } from './parts';

/** The layers you can switch between, top to bottom, each with its side of the app's accent. */
const LAYERS: {
  mode: ViewerMode;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  accent: (palette: Palette) => string;
}[] = [
  { mode: 'muscles', label: 'Muscles', icon: 'arm-flex', accent: (p) => p.exercise },
  { mode: 'organs', label: 'Organs', icon: 'lungs', accent: (p) => p.food },
  { mode: 'bones', label: 'Bones', icon: 'bone', accent: (p) => p.anatomy },
];

interface BodyViewerProps {
  mode: ViewerMode;
  onModeChange: (mode: ViewerMode) => void;
  selected: string[];
  /** Parts kept at full strength while the rest fades back; null for none. */
  bright?: string[] | null;
  glow?: GlowLayer | null;
  /** From useCamera() in cameraCommands.ts. */
  camera: CameraCommand;
  onCamera: (shot: CameraShot) => void;
  onSelect: (id: string) => void;
  hint: string;
}

/** The 3D body plus native controls layered on top of it. */
export function BodyViewer({
  mode,
  onModeChange,
  selected,
  bright = null,
  glow = null,
  camera,
  onCamera,
  onSelect,
  hint,
}: BodyViewerProps) {
  const palette = usePalette();

  return (
    <View style={[styles.container, { backgroundColor: palette.viewer.background }]}>
      <AnatomyViewer
        mode={mode}
        selected={selected}
        bright={bright}
        glow={glow}
        camera={camera}
        colors={palette.viewer}
        onSelect={async (id) => onSelect(id)}
        onReady={async () => {}}
        dom={{
          style: { flex: 1, backgroundColor: 'transparent' },
          containerStyle: { flex: 1 },
          scrollEnabled: false,
          bounces: false,
          overScrollMode: 'never',
          showsVerticalScrollIndicator: false,
          showsHorizontalScrollIndicator: false,
        }}
      />
      <View style={styles.hintRow}>
        <Text style={[styles.hint, { color: palette.textMuted, backgroundColor: palette.background + 'cc' }]}>
          {hint}
        </Text>
      </View>
      <View style={styles.layers}>
        {LAYERS.map((layer) => {
          const active = layer.mode === mode;
          const accent = layer.accent(palette);
          return (
            <Pressable
              key={layer.mode}
              onPress={() => onModeChange(layer.mode)}
              accessibilityRole="button"
              accessibilityLabel={layer.label}
              accessibilityState={{ selected: active }}
              style={({ pressed }) => [
                styles.layer,
                active
                  ? { backgroundColor: accent, borderColor: accent }
                  : { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
              ]}
            >
              {active && <Sheen />}
              <MaterialCommunityIcons name={layer.icon} size={24} color={active ? palette.onAccent : palette.text} />
            </Pressable>
          );
        })}
      </View>
      <View style={styles.toolbar}>
        {(['front', 'back'] as const).map((side) => (
          <Pressable
            key={side}
            onPress={() => onCamera({ to: 'side', side })}
            accessibilityRole="button"
            accessibilityLabel={`Show ${side}`}
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
            ]}
          >
            <Ionicons name={side === 'front' ? 'person-outline' : 'sync-outline'} size={16} color={palette.text} />
            <Text style={[styles.buttonLabel, { color: palette.text }]}>{side === 'front' ? 'Front' : 'Back'}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, overflow: 'hidden' },
  hintRow: { position: 'absolute', top: 10, left: 12, right: 12, alignItems: 'center', pointerEvents: 'none' },
  hint: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    overflow: 'hidden',
  },
  // Below the hint, so a long hint never runs under it.
  layers: { position: 'absolute', left: 12, top: 44, gap: 8, pointerEvents: 'box-none' },
  layer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  toolbar: { position: 'absolute', right: 12, bottom: 12, gap: 8, pointerEvents: 'box-none' },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  buttonLabel: { fontSize: 13, fontWeight: '600' },
});
