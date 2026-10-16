import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { isRunningInExpoGo } from 'expo';
import type { DOMProps } from 'expo/dom';
import { memo, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, type DerivedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MUSCLE_LAYERS } from '../../data/muscles';
import { DISPLAY_ITALIC } from '../../fonts';
import { dirIcon, isRTL, t, tc } from '../../i18n';
import { ON_SHELL, shellColor, usePalette, type Section } from '../../theme';
import { Text } from '../ui/Text';
import AnatomyViewer, { type Anchors, type Annotate, type AnatomyViewerProps } from './AnatomyViewer';
import type { BodyFacing } from './cameraCommands';
import type { CameraCommand, CameraPose, GlowLayer, PainLook, ViewerMode } from './parts';
import { PlateLabels, type Annotations } from './PlateLabels';

/**
 * In Expo Go only. The 3D page's first script reads its starting props from
 * `ReactNativeWebView.injectedObjectJson()`, which Expo's own WebView answers natively.
 * react-native-webview adds that function with a script of its own, only once the page has
 * loaded, or as it starts loading when there's a script to run then: this is that script.
 * Whether it lands before or after the page's own script, it fills in the props the page
 * missed (it retries until react-native-webview has added the function), and both finish
 * long before the page's main script has downloaded and reads them.
 */
const PROPS_FOR_EXPO_GO = `(function () {
  var tries = 0;
  (function fill() {
    if (typeof window.$$EXPO_DOM_HOST_OS !== 'undefined') return;
    var bridge = window.ReactNativeWebView;
    if (bridge && typeof bridge.injectedObjectJson === 'function') {
      var injected = JSON.parse(bridge.injectedObjectJson());
      window.$$EXPO_DOM_HOST_OS = injected.EXPO_DOM_HOST_OS;
      window.$$EXPO_INITIAL_PROPS = injected.initialProps;
    } else if (tries++ < 1000) {
      setTimeout(fill, 10);
    }
  })();
})();`;

/**
 * The WebView the 3D body runs in: Expo's own DOM WebView, which every real build of the app
 * includes. Expo Go doesn't have it (opening the body there failed with a native error), so
 * there it's react-native-webview, which Expo Go does include.
 */
const WEBVIEW: DOMProps = {
  ...(isRunningInExpoGo() && {
    useExpoDOMWebView: false,
    injectedJavaScriptBeforeContentLoaded: PROPS_FOR_EXPO_GO,
  }),
  style: { flex: 1, backgroundColor: 'transparent' },
  containerStyle: { flex: 1 },
  scrollEnabled: false,
  bounces: false,
  overScrollMode: 'never',
  showsVerticalScrollIndicator: false,
  showsHorizontalScrollIndicator: false,
};

/**
 * A DOM component sends all of its props to the WebView each time it renders, and the body
 * redraws, so it only renders when its own props change (not on every tap in the panel).
 * The viewer goes inside a memoized wrapper rather than being memoized itself: React 19.2
 * doesn't update the viewer's useEffectEvent functions in a memo component, which on the web
 * left every camera move on the first one.
 */
const Viewer = memo(function Viewer(props: AnatomyViewerProps) {
  return <AnatomyViewer {...props} />;
});

/** No parts, as one array that never changes, so the viewer doesn't see a new one on every render. */
const NO_PARTS: string[] = [];

/** A button floating over the body, just above the panel, for the part that's picked. */
export interface PartTool {
  key: string;
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
}

/**
 * The layers you can switch between, top to bottom, each in its side of the app's colours, as in
 * the header bar above. Bones is a skull: the bone glyph lying on its side looked like a dumbbell.
 */
const LAYERS: {
  mode: ViewerMode;
  label: string;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  section: Section;
}[] = [
  { mode: 'muscles', label: 'Muscles', icon: 'arm-flex', section: 'exercise' },
  { mode: 'organs', label: 'Organs', icon: 'lungs', section: 'food' },
  { mode: 'bones', label: 'Bones', icon: 'skull', section: 'anatomy' },
];

interface BodyViewerProps {
  mode: ViewerMode;
  onModeChange: (mode: ViewerMode) => void;
  selected: string[];
  /** Parts kept at full strength while the rest fades back; null for none. */
  bright?: string[] | null;
  glow?: GlowLayer | null;
  /** Aches and pains on the bones, in bone mode. */
  pain?: PainLook | null;
  /** Muscle layers peeled away from the outside, in muscle mode. */
  peel?: number;
  /** Peels layers away or puts them back; the buttons for it only show when this is given. */
  onPeel?: (peel: number) => void;
  /** Part ids hidden from view. */
  hidden?: string[];
  /** The one part shown on its own; null shows everything. */
  isolated?: string | null;
  /** A group of parts shown on their own (a muscle group, a body area); null shows everything. */
  isolatedGroup?: string[] | null;
  /** Buttons floating above the panel, in the middle, like Isolate and Hide. */
  partTools?: PartTool[];
  /** Parts named (and numbered) on the plate while the camera is at rest; see PlateLabels. */
  annotations?: Annotations | null;
  /** From useCamera() in cameraCommands.ts. */
  camera: CameraCommand;
  onSelect: (id: string) => void;
  /** Where the camera came to rest, and whether the user moved it there. */
  onCameraSettled: (pose: CameraPose, byUser: boolean) => void;
  hint: string;
  /** Which way the body faces now, when the camera is straight on to one side. */
  facing: BodyFacing | null;
  onFace: (facing: BodyFacing) => void;
  /** Back to the whole body with nothing picked. */
  onReset: () => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  /** Just the body: every button but the one that brings them back goes away. */
  focus: boolean;
  onFocusChange: (focus: boolean) => void;
  /** How much of the view the panel over it covers, as it slides. */
  cover: DerivedValue<number>;
  /** Where the panel is headed: the body centers in the space above it. */
  inset: number;
  /** False leaves only the body: no hint and no buttons at all (capture mode). */
  chrome?: boolean;
  /** Painted behind the body instead of the theme's background: a color, or 'transparent'. */
  backdrop?: string | null;
  /** Once the 3D body has loaded. */
  onReady?: () => void;
}

/**
 * The 3D body plus native controls layered on top of it, one group per corner: the layers top
 * left (with the muscle layers to peel under them), "only the body" top right, undo and redo
 * bottom left, and reset and turning bottom right, with the picked part's buttons in between.
 * The bottom ones ride just above the panel.
 */
export function BodyViewer({
  mode,
  onModeChange,
  selected,
  bright = null,
  glow = null,
  pain = null,
  peel = 0,
  onPeel,
  hidden = NO_PARTS,
  isolated = null,
  isolatedGroup = null,
  partTools,
  annotations = null,
  camera,
  onSelect,
  onCameraSettled,
  hint,
  facing,
  onFace,
  onReset,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  focus,
  onFocusChange,
  cover,
  inset,
  chrome = true,
  backdrop = null,
  onReady,
}: BodyViewerProps) {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const [turning, setTurning] = useState(false);
  const lift = useAnimatedStyle(() => ({ transform: [{ translateY: -cover.get() }] }));
  const shown = useSharedValue(focus ? 0 : 1);
  useEffect(() => {
    shown.set(withTiming(focus ? 0 : 1, { duration: 200 }));
  }, [focus, shown]);
  const controlsFade = useAnimatedStyle(() => ({ opacity: shown.get() }));
  const exitFade = useAnimatedStyle(() => ({ opacity: 1 - shown.get() }));
  // The open layer's colour, darkened as the header bar's is, so white on it always reads.
  const accent = shellColor(palette, (LAYERS.find((layer) => layer.mode === mode) ?? LAYERS[0]).section);

  // Taps on the body reach the latest onSelect through a callback that never changes, so a new
  // onSelect on each render doesn't count as a prop change for the viewer.
  const latestOnSelect = useRef(onSelect);
  useLayoutEffect(() => {
    latestOnSelect.current = onSelect;
  });
  const handleSelect = useCallback(async (id: string) => latestOnSelect.current(id), []);
  const latestOnReady = useRef(onReady);
  useLayoutEffect(() => {
    latestOnReady.current = onReady;
  });
  const handleReady = useCallback(async () => latestOnReady.current?.(), []);
  const handleSettled = useCallback(
    async ({ pose, byUser }: { pose: CameraPose; byUser: boolean }) => onCameraSettled(pose, byUser),
    [onCameraSettled],
  );

  // The parts to name, sent to the viewer as one object that only changes when they do. Labels
  // go on the side away from the layer buttons, so a pair of muscles is named on that half.
  const labelled = chrome && annotations ? [...new Set([...annotations.ids, ...(annotations.named ? [annotations.named.id] : [])])] : [];
  const labelledKey = labelled.join();
  const side = isRTL() ? 'left' : 'right';
  const annotate = useMemo<Annotate | null>(
    () => (labelledKey ? { ids: labelledKey.split(','), side } : null),
    [labelledKey, side],
  );
  const [anchors, setAnchors] = useState<Anchors | null>(null);
  const handleAnchors = useCallback(async (next: Anchors | null) => setAnchors(next), []);
  const [size, setSize] = useState({ width: 0, height: 0 });
  /** The bottom of the layer buttons (and the peel control under them), which labels keep clear of. */
  const [railBottom, setRailBottom] = useState(0);

  return (
    <View
      style={[styles.container, { backgroundColor: backdrop ?? palette.viewer.background }]}
      onLayout={(event) => setSize({ width: event.nativeEvent.layout.width, height: event.nativeEvent.layout.height })}
    >
      <Viewer
        mode={mode}
        selected={selected}
        bright={bright}
        glow={glow}
        pain={pain}
        peel={peel}
        hidden={hidden}
        isolated={isolated}
        isolatedGroup={isolatedGroup}
        camera={camera}
        colors={palette.viewer}
        backdrop={backdrop}
        onSelect={handleSelect}
        onReady={handleReady}
        onCameraSettled={handleSettled}
        annotate={annotate}
        onAnchors={handleAnchors}
        inset={inset}
        dom={WEBVIEW}
      />
      {chrome && annotations && anchors && size.width > 0 && (
        <PlateLabels
          annotations={annotations}
          anchors={anchors}
          width={size.width}
          top={TOOL + 56}
          bottom={size.height - inset - (TOOL * 2 + 8 + 24)}
          start={12 + RAIL + 12}
          below={focus ? 0 : railBottom}
          color={accent}
        />
      )}
      {chrome && (
        <>
          {/*
            "Only the body" fades every button away but the one that brings them back. What covers the
            whole body is a plain view: on the web an animated one would stop taps reaching the body.
          */}
          <View aria-hidden={focus} style={focus ? styles.overlayOff : styles.overlay}>
            <View style={styles.hintRow}>
              <Animated.View style={controlsFade}>
                <Text style={[styles.hint, { color: palette.textMuted, backgroundColor: palette.background + 'cc' }]}>
                  {hint}
                </Text>
              </Animated.View>
            </View>
            <Animated.View
              style={[styles.layers, controlsFade]}
              onLayout={(event) => setRailBottom(event.nativeEvent.layout.y + event.nativeEvent.layout.height)}
            >
              {/* One group, since only one layer shows at a time. */}
              <View style={[styles.rail, { backgroundColor: palette.card, borderColor: palette.border }]}>
                {LAYERS.map((layer) => {
                  const active = layer.mode === mode;
                  return (
                    <Pressable
                      key={layer.mode}
                      onPress={() => onModeChange(layer.mode)}
                      accessibilityRole="button"
                      accessibilityLabel={t(layer.label)}
                      accessibilityState={{ selected: active }}
                      style={({ pressed }) => [
                        styles.railItem,
                        active ? { backgroundColor: shellColor(palette, layer.section) } : pressed && { backgroundColor: palette.cardPressed },
                      ]}
                    >
                      <MaterialCommunityIcons name={layer.icon} size={24} color={active ? ON_SHELL : palette.text} />
                    </Pressable>
                  );
                })}
              </View>
              {onPeel && <PeelControl peel={peel} onPeel={onPeel} />}
            </Animated.View>
            <Animated.View style={[styles.topEnd, { top: 44 }, controlsFade]}>
              <ToolButton
                label={t('Show only the body')}
                onPress={() => {
                  setTurning(false);
                  onFocusChange(true);
                }}
              >
                <MaterialCommunityIcons name="fullscreen" size={24} color={palette.text} />
              </ToolButton>
            </Animated.View>

            {/* While the directions are open, a tap anywhere else closes them. */}
            {turning && (
              <Pressable
                style={StyleSheet.absoluteFill}
                onPress={() => setTurning(false)}
                accessibilityRole="button"
                accessibilityLabel={t('Close')}
              />
            )}

            <Animated.View style={[styles.history, { backgroundColor: palette.card, borderColor: palette.border }, lift, controlsFade]}>
              <PillButton label={t('Undo')} icon={dirIcon('arrow-undo')} disabled={!canUndo} onPress={onUndo} />
              <View style={[styles.divider, { backgroundColor: palette.border }]} />
              <PillButton label={t('Redo')} icon={dirIcon('arrow-redo')} disabled={!canRedo} onPress={onRedo} />
            </Animated.View>

            {/* A plain view for the lane, so taps around the buttons still reach the body on the web. */}
            {partTools && partTools.length > 0 && (
              <View style={styles.partToolsLane}>
                <Animated.View style={[styles.partTools, lift, controlsFade]}>
                  {partTools.map((tool) => (
                    <Pressable
                      key={tool.key}
                      onPress={tool.onPress}
                      accessibilityRole="button"
                      style={({ pressed }) => [
                        styles.partTool,
                        { backgroundColor: pressed ? palette.cardPressed : palette.card + 'e6', borderColor: palette.border },
                      ]}
                    >
                      <Ionicons name={tool.icon} size={17} color={palette.text} />
                      <Text style={[styles.partToolLabel, { color: palette.text }]}>{tool.label}</Text>
                    </Pressable>
                  ))}
                </Animated.View>
              </View>
            )}

            <Animated.View style={[styles.toolbar, lift, controlsFade]}>
              <ToolButton
                label={t('Reset everything')}
                onPress={() => {
                  setTurning(false);
                  onReset();
                }}
              >
                <Ionicons name="refresh" size={22} color={palette.text} />
              </ToolButton>
              <View>
                {turning && (
                  <FacingPicker
                    facing={facing}
                    accent={accent}
                    onFace={(next) => {
                      setTurning(false);
                      onFace(next);
                    }}
                  />
                )}
                <ToolButton
                  label={t('Turn the body')}
                  expanded={turning}
                  accent={turning ? accent : undefined}
                  onPress={() => setTurning((open) => !open)}
                >
                  <MaterialCommunityIcons name="arrow-all" size={22} color={turning ? ON_SHELL : palette.text} />
                </ToolButton>
              </View>
            </Animated.View>
          </View>

          <View aria-hidden={!focus} style={focus ? styles.overlay : styles.overlayOff}>
            <Animated.View style={[styles.topEnd, { top: insets.top + 12 }, exitFade]}>
              <ToolButton label={t('Show the buttons')} onPress={() => onFocusChange(false)} faded>
                <MaterialCommunityIcons name="fullscreen-exit" size={24} color={palette.text} />
              </ToolButton>
            </Animated.View>
          </View>
        </>
      )}
    </View>
  );
}

/** A square button over the body, like the layer buttons; filled with `accent` while what it opens is open. */
function ToolButton({
  label,
  onPress,
  accent,
  expanded,
  faded = false,
  children,
}: {
  label: string;
  onPress: () => void;
  accent?: string;
  expanded?: boolean;
  /** See-through, for the one button left over the body on its own. */
  faded?: boolean;
  children: ReactNode;
}) {
  const palette = usePalette();
  const fill = faded ? palette.card + 'b3' : palette.card;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={expanded === undefined ? undefined : { expanded }}
      style={({ pressed }) => [
        styles.tool,
        accent
          ? { backgroundColor: accent, borderColor: accent }
          : { backgroundColor: pressed ? palette.cardPressed : fill, borderColor: palette.border },
      ]}
    >
      {children}
    </Pressable>
  );
}

/** The most muscle layers that can be peeled away: the deepest one always stays. */
const MAX_PEEL = MUSCLE_LAYERS.length - 1;

/**
 * Peels the muscles away a layer at a time, and puts them back. Titled "Layers", with a bar for
 * each layer, filled while it shows (the outermost on top): the arrow below the bars goes deeper,
 * the one above comes back out. It used a minus and a plus, which read as zoom out and zoom in.
 */
function PeelControl({ peel, onPeel }: { peel: number; onPeel: (peel: number) => void }) {
  const palette = usePalette();
  const shown = MUSCLE_LAYERS.length - peel;
  return (
    <View style={[styles.peel, { backgroundColor: palette.card, borderColor: palette.border }]}>
      <Text
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.8}
        maxFontSizeMultiplier={TITLE_MAX_SCALE}
        style={[styles.peelTitle, { color: palette.textMuted }]}
      >
        {t('Layers')}
      </Text>
      <PillButton
        label={t('Put a muscle layer back')}
        icon="chevron-up"
        wide
        disabled={peel === 0}
        onPress={() => onPeel(peel - 1)}
      />
      <View
        accessible
        accessibilityLabel={t('{shown} of {total} muscle layers showing', { shown, total: MUSCLE_LAYERS.length })}
        style={styles.peelBars}
      >
        {MUSCLE_LAYERS.map((layer) => (
          <View
            key={layer}
            style={[styles.peelBar, layer > peel ? { backgroundColor: palette.text } : { borderColor: palette.textMuted, borderWidth: 1 }]}
          />
        ))}
      </View>
      <PillButton
        label={t('Peel a muscle layer away')}
        icon="chevron-down"
        wide
        disabled={peel === MAX_PEEL}
        onPress={() => onPeel(peel + 1)}
      />
    </View>
  );
}

function PillButton({
  label,
  icon,
  wide = false,
  disabled,
  onPress,
}: {
  label: string;
  icon: 'arrow-undo' | 'arrow-redo' | 'chevron-up' | 'chevron-down';
  /** As wide as the layer buttons, a little shorter, and reaching a touch target's height with slop. */
  wide?: boolean;
  disabled: boolean;
  onPress: () => void;
}) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      hitSlop={wide ? { top: 7, bottom: 7 } : undefined}
      style={({ pressed }) => [styles.historyButton, wide && styles.peelButton, pressed && { backgroundColor: palette.cardPressed }]}
    >
      <Ionicons name={icon} size={20} color={palette.text} style={{ opacity: disabled ? 0.3 : 1 }} />
    </Pressable>
  );
}

/** The four ways the body can face, set out like the arrows on the button: left and right, front above, back below. */
const FACING_ROWS: readonly (readonly (BodyFacing | null)[])[] = [
  [null, 'front', null],
  ['left', null, 'right'],
  [null, 'back', null],
];

/**
 * Left and right are the body's, on screen, so they stay put in Arabic too: the `direction` style
 * on phones, and on the web the `dir` attribute react-native-web reads instead.
 */
const WEB_LTR = (Platform.OS === 'web' ? { dir: 'ltr' } : {}) as object;
const NATIVE_LTR = Platform.OS === 'web' ? null : ({ direction: 'ltr' } as const);

function FacingPicker({
  facing,
  accent,
  onFace,
}: {
  facing: BodyFacing | null;
  accent: string;
  onFace: (facing: BodyFacing) => void;
}) {
  const palette = usePalette();
  return (
    <View {...WEB_LTR} style={[styles.picker, NATIVE_LTR, { backgroundColor: palette.background, borderColor: palette.border }]}>
      {FACING_ROWS.map((row, r) => (
        <View key={r} style={styles.pickerRow}>
          {row.map((option, c) => {
            if (!option) {
              return (
                <View key={c} style={styles.facing}>
                  {r === 1 && <Ionicons name="body-outline" size={20} color={palette.textMuted} />}
                </View>
              );
            }
            const active = option === facing;
            return (
              <Pressable
                key={option}
                onPress={() => onFace(option)}
                accessibilityRole="button"
                accessibilityState={{ selected: active }}
                style={({ pressed }) => [
                  styles.facing,
                  styles.facingOption,
                  active
                    ? { backgroundColor: accent, borderColor: accent }
                    : { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
                ]}
              >
                <Text style={[styles.facingLabel, { color: active ? ON_SHELL : palette.text }]}>
                  {tc(
                    'view',
                    option === 'front' ? 'Front' : option === 'back' ? 'Back' : option === 'left' ? 'Left' : 'Right',
                  )}
                </Text>
              </Pressable>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const TOOL = 44;
/** The column of layer buttons and the peel control: a tool button, set 3 in from the group's edge. */
const RAIL = TOOL + 8;
/** The peel control's title grows with the phone's text size only this far, so it stays inside the column. */
const TITLE_MAX_SCALE = 1.3;

const styles = StyleSheet.create({
  container: { flex: 1, overflow: 'hidden' },
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, pointerEvents: 'box-none' },
  overlayOff: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, pointerEvents: 'none' },
  hintRow: { position: 'absolute', top: 10, left: 12, right: 12, alignItems: 'center', pointerEvents: 'none' },
  hint: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    overflow: 'hidden',
  },
  // Below the hint, so a long hint never runs under them.
  layers: { position: 'absolute', start: 12, top: 44, gap: 8, pointerEvents: 'box-none' },
  topEnd: { position: 'absolute', end: 12 },
  tool: {
    width: TOOL,
    height: TOOL,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  history: {
    position: 'absolute',
    start: 12,
    bottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    overflow: 'hidden',
  },
  historyButton: { width: TOOL, height: TOOL - 2, alignItems: 'center', justifyContent: 'center' },
  // The buttons sit 3 in from the edge, so their corners follow the group's.
  rail: { width: RAIL, padding: 3, gap: 2, borderRadius: 8, borderWidth: 1 },
  railItem: { height: TOOL, borderRadius: 5, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  peel: { width: RAIL, paddingTop: 5, borderRadius: 8, borderWidth: 1, overflow: 'hidden', alignItems: 'center' },
  peelTitle: { alignSelf: 'stretch', textAlign: 'center', paddingHorizontal: 3, fontFamily: DISPLAY_ITALIC, fontSize: 13, lineHeight: 15 },
  peelButton: { width: '100%', height: 34 },
  peelBars: { gap: 3, paddingVertical: 1 },
  peelBar: { width: 20, height: 4, borderRadius: 2 },
  divider: { width: StyleSheet.hairlineWidth, height: 22 },
  toolbar: { position: 'absolute', end: 12, bottom: 12, gap: 8, pointerEvents: 'box-none' },
  // Between undo and redo on one side and the turn button on the other.
  partToolsLane: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    start: TOOL * 2 + 20,
    end: TOOL + 20,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 12,
    pointerEvents: 'box-none',
  },
  // Wraps onto a second row when the labels don't fit side by side (like "Isolate group").
  partTools: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8, maxWidth: '100%' },
  partTool: {
    height: TOOL - 4,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderWidth: 1,
  },
  partToolLabel: { fontSize: 14, fontWeight: '600' },
  picker: {
    position: 'absolute',
    end: TOOL + 8,
    bottom: 0,
    padding: 6,
    gap: 4,
    borderRadius: 10,
    borderWidth: StyleSheet.hairlineWidth,
    boxShadow: '0 6px 20px rgba(0, 0, 0, 0.12)',
  },
  pickerRow: { flexDirection: 'row', gap: 4 },
  facing: { width: 62, height: 34, alignItems: 'center', justifyContent: 'center' },
  facingOption: { borderRadius: 6, borderWidth: 1, overflow: 'hidden' },
  facingLabel: { fontSize: 13, fontWeight: '600' },
});
