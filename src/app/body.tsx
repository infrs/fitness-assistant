import { Stack } from 'expo-router';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, useWindowDimensions, View } from 'react-native';
import { Easing, interpolate, useDerivedValue, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fitPortrait, useCapturePlayer, useCaptureSettings, type CaptureStage } from '../capture/useCapture';
import { BodyViewer } from '../components/anatomy/BodyViewer';
import { face, facingOf, home, useCamera } from '../components/anatomy/cameraCommands';
import type { CameraPose, CameraShot, ViewerMode } from '../components/anatomy/parts';
import { BodySheet } from '../components/body/BodySheet';
import { BonePanel, useBoneLayer, type BoneSnapshot } from '../components/body/BoneLayer';
import { MusclePanel, useMuscleLayer, type MuscleSnapshot } from '../components/body/MuscleLayer';
import { OrganPanel, useOrganLayer, type OrganSnapshot } from '../components/body/OrganLayer';
import { useViewHistory } from '../components/body/useViewHistory';
import { shellColor, usePalette, type Section } from '../theme';

const SLIDE = { duration: 280, easing: Easing.out(Easing.cubic) };

/** The header bar takes the open layer's colour: muscle crimson, the food side's, or the bones'. */
const SECTION_OF: Record<ViewerMode, Section> = { muscles: 'exercise', organs: 'food', bones: 'anatomy' };

const ignoreTap = () => {};

/** Everything undo puts back besides the camera: the layer, and what each layer has picked. */
interface BodyState {
  mode: ViewerMode;
  muscles: MuscleSnapshot;
  organs: OrganSnapshot;
  bones: BoneSnapshot;
}

/**
 * The 3D body, with three layers to switch between: muscles (which lead to exercises), organs
 * (which lead to the nutrients they rely on) and bones (to learn their names). One viewer stays
 * mounted for all three, so switching never reloads the model, and each layer keeps its picks.
 * The layer's panel is a sheet over the bottom of the body: down, the body gets the screen;
 * tapping its header slides it up, and the body moves up to stay in view above it.
 *
 * Every pick and every turn of the camera is a step to undo and redo. "Only the body" hides the
 * header, the panel and the buttons, leaving the body to turn and zoom on its own.
 *
 * In development on the web, `?capture` in the URL turns on capture mode for recording clips: just
 * the body in a 9:16 frame, playing a scripted shot list (see src/capture and the README).
 */
export default function Body() {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const screen = useWindowDimensions();
  const capture = useCaptureSettings();
  // Capture mode frames the body as the clip will be posted: 9:16, as large as the window allows.
  const { width, height } = capture ? fitPortrait(screen.width, screen.height) : screen;
  const [mode, setMode] = useState<ViewerMode>('muscles');
  const [camera, send] = useCamera();
  /** How long camera flights take, when capture mode sets it; the viewer's usual pace otherwise. */
  const flight = useRef<number | undefined>(undefined);
  const [focus, setFocus] = useState(false);
  /** The panel slides off the screen for "only the body". */
  const away = useSharedValue(0);
  const showOnlyBody = (next: boolean) => {
    setFocus(next);
    away.set(withTiming(next ? 1 : 0, SLIDE));
  };

  // A camera command from a pick or a button makes a new step; undo and redo send their own.
  const onAction = useRef(() => {});
  const go = useCallback(
    (shot: CameraShot) => {
      onAction.current();
      send(shot, flight.current);
    },
    [send],
  );

  const layers = {
    muscles: useMuscleLayer(go),
    organs: useOrganLayer(go),
    bones: useBoneLayer(go),
  };

  const state = useMemo<BodyState>(
    () => ({ mode, muscles: layers.muscles.snapshot, organs: layers.organs.snapshot, bones: layers.bones.snapshot }),
    [mode, layers.muscles.snapshot, layers.organs.snapshot, layers.bones.snapshot],
  );
  const history = useViewHistory(state, (step: BodyState, pose: CameraPose) => {
    setMode(step.mode);
    layers.muscles.restore(step.muscles);
    layers.organs.restore(step.organs);
    layers.bones.restore(step.bones);
    send({ to: 'pose', ...pose });
  });
  useLayoutEffect(() => {
    onAction.current = history.onAction;
  });

  const [open, setOpen] = useState(false);
  const progress = useSharedValue(0);
  const [headerHeight, setHeaderHeight] = useState(56);
  const sheetHeight = Math.round(height * 0.4) + insets.bottom;
  const peek = headerHeight + 10 + insets.bottom;
  // How much of the body the sheet covers, for the buttons that sit just above it.
  const cover = useDerivedValue(() => interpolate(progress.get(), [0, 1], [peek, sheetHeight]));

  const setSheet = (next: boolean) => {
    setOpen(next);
    progress.set(withTiming(next ? 1 : 0, SLIDE));
  };
  const toggleSheet = () => setSheet(!open);

  const switchLayer = (next: ViewerMode) => {
    if (next === mode) return;
    setMode(next);
    go(layers[next].shot());
  };

  /** The whole body from the front, with nothing picked on any layer. */
  const reset = () => {
    layers.muscles.reset();
    layers.organs.reset();
    layers.bones.reset();
    go(home());
  };

  const [ready, setReady] = useState(false);
  const stage: CaptureStage = {
    muscles: layers.muscles,
    organs: layers.organs,
    switchLayer,
    home: reset,
    restart: () => {
      setMode('muscles');
      setSheet(false);
      reset();
    },
    setSheet,
    go,
    setFly: (ms) => {
      flight.current = ms;
    },
  };
  useCapturePlayer(capture, ready, stage);
  const showSheet = !capture || capture.sheet;

  // Android's back button brings the buttons back before it leaves the screen.
  useEffect(() => {
    if (!focus) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      setFocus(false);
      away.set(withTiming(0, SLIDE));
      return true;
    });
    return () => subscription.remove();
  }, [focus, away]);

  return (
    // Clipped, so the lowered panel hanging off the bottom never makes the page scroll on the web.
    <View
      style={
        capture
          ? { width, height, alignSelf: 'center', marginVertical: 'auto', overflow: 'hidden' }
          : { flex: 1, overflow: 'hidden' }
      }
    >
      <Stack.Screen
        options={{
          headerShown: !focus && !capture,
          headerStyle: { backgroundColor: shellColor(palette, SECTION_OF[mode]) },
          ...(capture && { contentStyle: { backgroundColor: capture.backdrop === 'transparent' ? 'transparent' : '#000' } }),
        }}
      />
      <BodyViewer
        {...layers[mode].viewer}
        // With only the body showing, it just turns and zooms: taps don't pick anything.
        onSelect={focus || capture ? ignoreTap : layers[mode].viewer.onSelect}
        mode={mode}
        onModeChange={switchLayer}
        camera={camera}
        onCameraSettled={history.onSettled}
        facing={history.pose && facingOf(history.pose)}
        onFace={(facing) => go(face(facing))}
        onReset={reset}
        canUndo={history.canUndo}
        canRedo={history.canRedo}
        onUndo={history.undo}
        onRedo={history.redo}
        focus={focus}
        onFocusChange={showOnlyBody}
        cover={cover}
        inset={focus || !showSheet ? 0 : open ? sheetHeight : peek}
        chrome={!capture || capture.buttons}
        backdrop={capture?.backdrop}
        onReady={() => setReady(true)}
      />

      {showSheet && (
        <BodySheet
          open={open}
          onToggle={toggleSheet}
          progress={progress}
          height={sheetHeight}
          peek={peek}
          away={away}
          paddingBottom={insets.bottom + 12}
          onHeaderHeight={setHeaderHeight}
        >
          {mode === 'muscles' ? (
            <MusclePanel layer={layers.muscles} />
          ) : mode === 'organs' ? (
            <OrganPanel layer={layers.organs} />
          ) : (
            <BonePanel layer={layers.bones} />
          )}
        </BodySheet>
      )}
    </View>
  );
}
