import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { usePalette } from '../../theme';
import AnatomyViewer from './AnatomyViewer';
import type { CameraCommand, CameraShot, GlowLayer, ViewerMode } from './parts';

interface BodyViewerProps {
  mode: ViewerMode;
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
export function BodyViewer({ mode, selected, bright = null, glow = null, camera, onCamera, onSelect, hint }: BodyViewerProps) {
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
