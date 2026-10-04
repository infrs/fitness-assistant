import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { usePalette } from '../../theme';
import AnatomyViewer from './AnatomyViewer';
import type { ViewerMode, ViewSide } from './parts';

export interface ViewCommand {
  side: ViewSide;
  /** Increment to repeat a turn to the same side. */
  key: number;
}

interface BodyViewerProps {
  mode: ViewerMode;
  selected: string[];
  view: ViewCommand;
  onViewChange: (view: ViewCommand) => void;
  onSelect: (id: string) => void;
  hint: string;
}

/** The 3D body plus native controls layered on top of it. */
export function BodyViewer({ mode, selected, view, onViewChange, onSelect, hint }: BodyViewerProps) {
  const palette = usePalette();

  const turn = (side: ViewSide) => onViewChange({ side, key: view.key + 1 });

  return (
    <View style={[styles.container, { backgroundColor: palette.viewer.background }]}>
      <AnatomyViewer
        mode={mode}
        selected={selected}
        view={view}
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
      <Text style={[styles.hint, { color: palette.textMuted }]}>{hint}</Text>
      <View style={styles.toolbar}>
        {(['front', 'back'] as const).map((side) => (
          <Pressable
            key={side}
            onPress={() => turn(side)}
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
  hint: {
    position: 'absolute',
    top: 10,
    left: 0,
    right: 0,
    textAlign: 'center',
    fontSize: 12,
    fontWeight: '500',
    pointerEvents: 'none',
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
