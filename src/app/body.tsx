import { useState } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { BodyViewer } from '../components/anatomy/BodyViewer';
import { useCamera } from '../components/anatomy/cameraCommands';
import type { ViewerMode } from '../components/anatomy/parts';
import { BonePanel, useBoneLayer } from '../components/body/BoneLayer';
import { MusclePanel, useMuscleLayer } from '../components/body/MuscleLayer';
import { OrganPanel, useOrganLayer } from '../components/body/OrganLayer';
import { usePalette } from '../theme';

/**
 * The 3D body, with three layers to switch between: muscles (which lead to exercises), organs
 * (which lead to the nutrients they rely on) and bones (to learn their names). One viewer stays
 * mounted for all three, so switching never reloads the model, and each layer keeps its picks.
 */
export default function Body() {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const [mode, setMode] = useState<ViewerMode>('muscles');
  const [camera, go] = useCamera();
  const layers = {
    muscles: useMuscleLayer(go),
    organs: useOrganLayer(go),
    bones: useBoneLayer(go),
  };

  const switchLayer = (next: ViewerMode) => {
    if (next === mode) return;
    setMode(next);
    go(layers[next].shot());
  };

  return (
    <View style={{ flex: 1 }}>
      <BodyViewer {...layers[mode].viewer} mode={mode} onModeChange={switchLayer} camera={camera} onCamera={go} />

      {/* Fixed height, so the 3D view keeps its size (and framing) when switching steps or layers. */}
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
        {mode === 'muscles' ? (
          <MusclePanel layer={layers.muscles} />
        ) : mode === 'organs' ? (
          <OrganPanel layer={layers.organs} />
        ) : (
          <BonePanel layer={layers.bones} />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { borderTopWidth: 1, paddingTop: 12, gap: 10 },
});
