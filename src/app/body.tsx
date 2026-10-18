import { Stack } from 'expo-router';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, useWindowDimensions, View } from 'react-native';
import { Easing, interpolate, useDerivedValue, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { fitPortrait, useCapturePlayer, useCaptureSettings, type CaptureStage } from '../capture/useCapture';
import { BodyViewer, layerLabel } from '../components/anatomy/BodyViewer';
import { face, facingOf, frameGroup, home, useCamera } from '../components/anatomy/cameraCommands';
import type { CameraPose, CameraShot, ViewerMode } from '../components/anatomy/parts';
import { BodySheet } from '../components/body/BodySheet';
import { BonePanel, useBoneLayer, type BoneSnapshot } from '../components/body/BoneLayer';
import { MusclePanel, useMuscleLayer, type MuscleSnapshot } from '../components/body/MuscleLayer';
import { OrganPanel, useOrganLayer, type OrganSnapshot } from '../components/body/OrganLayer';
import { useViewHistory } from '../components/body/useViewHistory';
import { TourGestures } from '../components/tour/TourHost';
import { subMusclesOf } from '../data/muscles';
import { t } from '../i18n';
import { shellColor, usePalette, type Section } from '../theme';
import { useTour } from '../tour';

const SLIDE = { duration: 280, easing: Easing.out(Easing.cubic) };

/** The header bar takes the open layer's colour: muscle crimson, the food side's, or the bones'. */
const SECTION_OF: Record<ViewerMode, Section> = { muscles: 'exercise', organs: 'food', bones: 'anatomy' };

const ignoreTap = () => {};

/** Picked for the tutorial, so "Show exercises" has something to show. */
const EXAMPLE_PICKS = subMusclesOf('chest').map((muscle) => muscle.id);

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

  /** Gets the body ready for a step of the tutorial: the buttons showing, a layer open, the panel up or down. */
  const show = (layer: ViewerMode, panel: boolean) => {
    showOnlyBody(false);
    switchLayer(layer);
    setSheet(panel);
  };
  // The first time the body opens: the camera, then each layer and what it leads to.
  const tour = useTour(
    'body',
    [
      {
        key: 'camera',
        free: true,
        enter: () => show('muscles', false),
        title: t('Turn it, zoom in'),
        text: t('A real 3D body. Try it now: turn it around, zoom in on a part, and move it.'),
        art: (
          <TourGestures
            items={[
              { icon: 'gesture-swipe-horizontal', label: t('Drag to turn') },
              { icon: 'gesture-pinch', label: t('Pinch to zoom') },
              { icon: 'arrow-all', label: t('Two fingers to move') },
            ]}
          />
        ),
      },
      {
        key: 'view-tools',
        target: 'body.view-tools',
        enter: () => show('muscles', false),
        title: t('Turn, undo, reset'),
        text: t('Turn the body to face the front, the back or a side. Undo and redo each step, or reset everything to start again.'),
      },
      {
        key: 'layers',
        target: 'body.layers',
        enter: () => show('muscles', false),
        title: t('Muscles, organs, bones'),
        text: t('Switch between the three layers of the body here.'),
      },
      {
        key: 'muscles',
        target: 'body.muscle-chips',
        within: 'body.panel',
        section: 'exercise',
        enter: () => {
          show('muscles', true);
          layers.muscles.reset();
          go(home());
        },
        title: t('Pick muscles'),
        text: t('Pick a muscle group, then the exact muscles you want to work: tap them on the body, or pick them from these chips.'),
      },
      {
        key: 'exercises',
        target: 'body.show-exercises',
        section: 'exercise',
        enter: () => {
          show('muscles', true);
          layers.muscles.restore({ ...layers.muscles.snapshot, focusGroup: 'chest', selected: EXAMPLE_PICKS, lastPicked: null });
          go(frameGroup('chest'));
        },
        title: t('Get the best exercises'),
        text: t(
          'Then tap Show exercises. The exercises that work your picks best come first: top picks, marked with a star, are the most effective. You can filter them by equipment, type and level.',
        ),
      },
      {
        key: 'organs',
        target: 'body.organ-chips',
        within: 'body.panel',
        section: 'food',
        enter: () => show('organs', true),
        title: t('Organs and their nutrients'),
        text: t(
          'Tap an organ, or pick an area of the body here, to see what it does and the nutrients it relies on. Each nutrient leads to the foods richest in it.',
        ),
      },
      {
        key: 'bones',
        target: 'body.bone-chips',
        within: 'body.panel',
        section: 'anatomy',
        enter: () => {
          show('bones', true);
          layers.bones.switchView('names');
        },
        title: t('Bones and joints'),
        text: t('Learn the name of every bone and joint: tap one on the skeleton, or pick it from these chips, to see what it is.'),
      },
      {
        key: 'aches',
        target: 'body.views',
        section: 'anatomy',
        enter: () => {
          show('bones', true);
          layers.bones.switchView('aches');
        },
        title: t('Aches & pains'),
        text: t(
          'Switch here to find where it hurts. Pick an area, then the sore spot, to see the names of its likely causes, how each one feels, and when to see a doctor.',
        ),
      },
    ],
    {
      enabled: ready && !capture,
      // Back to how the body first opens, with nothing to undo.
      onEnd: () => {
        reset();
        layers.bones.switchView('names');
        setMode('muscles');
        setSheet(false);
        history.clear();
      },
    },
  );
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
          // Names the open layer: "Body Anatomy · Muscles".
          title: `${t('Body Anatomy')} · ${t(layerLabel(mode))}`,
          headerStyle: { backgroundColor: shellColor(palette, SECTION_OF[mode]) },
          ...(capture && { contentStyle: { backgroundColor: capture.backdrop === 'transparent' ? 'transparent' : '#000' } }),
        }}
      />
      <BodyViewer
        {...layers[mode].viewer}
        // With only the body showing, it just turns and zooms: taps don't pick anything. Nor during the tutorial.
        onSelect={focus || capture || tour.running ? ignoreTap : layers[mode].viewer.onSelect}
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
