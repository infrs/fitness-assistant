import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { isRunningInExpoGo } from 'expo';
import { useFocusEffect } from 'expo-router';
import type { DOMProps } from 'expo/dom';
import { memo, useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming, type DerivedValue } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { backdropCss } from '../../backdrops';
import { useBodySex } from '../../profile';
import { MUSCLE_LAYERS } from '../../data/muscles';
import { DISPLAY_ITALIC } from '../../fonts';
import { dirIcon, t, tc } from '../../i18n';
import { onShell, shellColor, usePalette, type Section } from '../../theme';
import { useTourTarget } from '../../tour';
import { RAIL_INSET, RailButton, RailRow, RailTrack, railWidth, SegmentedRail, type RailOption } from '../ui/SegmentedRail';
import { Text } from '../ui/Text';
import AnatomyViewer, { type AnatomyViewerProps } from './AnatomyViewer';
import type { BodyFacing } from './cameraCommands';
import type { CameraCommand, CameraPose, GlowLayer, PainLook, ViewerMode } from './parts';

const IN_EXPO_GO = isRunningInExpoGo();

/**
 * In Expo Go only, the script that starts the 3D page, written into it as it starts loading. The
 * page's first script needs the phone's OS and its starting props, which Expo's own WebView sets
 * natively. react-native-webview was to hand them over through `injectedObjectJson()`, but the
 * page kept starting without them ("Top OS ($$EXPO_DOM_HOST_OS) is not defined") and the body
 * never showed, so they're written here directly, as Expo makes them: the props that are
 * functions by name, the rest as they are. Should the page's code still have run first, it's
 * loaded again, twice at most.
 *
 * Since SDK 58 the page has a script of its own that sets both again from
 * `injectedObjectJson()`, which in Expo Go hands over nothing, so they were wiped out and the body
 * never showed. So they're kept: setting them to nothing leaves them as they are.
 */
function expoGoStartScript(props: AnatomyViewerProps): string {
  const names: string[] = [];
  const values: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (key === 'dom') continue;
    if (typeof value === 'function') names.push(key);
    else if (value !== undefined) values[key] = value;
  }
  // U+2028 and U+2029 end a line in a script but not in JSON, so they go in as escapes.
  const json = (value: unknown) =>
    JSON.stringify(value).replace(new RegExp('[' + String.fromCharCode(0x2028, 0x2029) + ']', 'g'), (c) => '\\u' + c.charCodeAt(0).toString(16));
  return `(function () {
  var missed = typeof window.$$EXPO_DOM_HOST_OS === 'undefined' && typeof window.__r === 'function';
  function keep(name, value) {
    var kept = value;
    Object.defineProperty(window, name, {
      configurable: true,
      get: function () { return kept; },
      set: function (next) { if (next !== undefined && next !== null) kept = next; },
    });
  }
  keep('$$EXPO_DOM_HOST_OS', ${json(Platform.OS)});
  keep('$$EXPO_INITIAL_PROPS', ${json({ names, props: values })});
  if (missed) {
    var tries = Number(sessionStorage.getItem('body-start-retries') || 0);
    if (tries < 2) {
      sessionStorage.setItem('body-start-retries', String(tries + 1));
      location.reload();
    }
  }
})();
true;`;
}

/**
 * The WebView the 3D body runs in: Expo's own DOM WebView, which every real build of the app
 * includes. Expo Go doesn't have it (opening the body there failed with a native error), so
 * there it's react-native-webview, which Expo Go does include, started by expoGoStartScript.
 */
const WEBVIEW: DOMProps = {
  ...(IN_EXPO_GO && { useExpoDOMWebView: false }),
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
  // In Expo Go, the start script holds the props the body opens with, made once, as Expo's own
  // WebView keeps the first ones; later props reach the page as they change.
  const [dom] = useState(() => (IN_EXPO_GO ? { ...props.dom, injectedJavaScriptBeforeContentLoaded: expoGoStartScript(props) } : props.dom));
  return <AnatomyViewer {...props} dom={dom} />;
});

/** No parts, as one array that never changes, so the viewer doesn't see a new one on every render. */
const NO_PARTS: string[] = [];

/** A button floating over the body, just above the panel, for the part that's picked. */
export interface PartTool {
  key: string;
  label: string;
  icon: ToolIcon;
  onPress: () => void;
}

/** An Ionicons glyph, or a Material Community one (the group's and area's buttons use those). */
export type ToolIcon = { ion: keyof typeof Ionicons.glyphMap } | { mci: keyof typeof MaterialCommunityIcons.glyphMap };

/** Ways to look at the open layer, switched where the muscles' layer control goes (like Bones and Aches & pains). */
export interface LayerViews {
  options: readonly RailOption<string>[];
  value: string;
  onChange: (value: string) => void;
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

/** A layer's name, in English for t(): "Muscles", "Organs" or "Bones". */
export const layerLabel = (mode: ViewerMode) => (LAYERS.find((layer) => layer.mode === mode) ?? LAYERS[0]).label;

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
  /** The open layer's ways to look at it, under the layer buttons; none when left out. */
  views?: LayerViews | null;
  /** Part ids hidden from view. */
  hidden?: string[];
  /** The one part shown on its own; null shows everything. */
  isolated?: string | null;
  /** A group of parts shown on their own (a muscle group, a body area); null shows everything. */
  isolatedGroup?: string[] | null;
  /**
   * Buttons floating above the panel, like Isolate and Hide, in rows of up to two: the picked
   * part's above its group's, making a 2 by 2 grid when there are both.
   */
  partTools?: PartTool[][];
  /** From useCamera() in cameraCommands.ts. */
  camera: CameraCommand;
  onSelect: (id: string) => void;
  /** Where the camera came to rest, and whether the user moved it there. */
  onCameraSettled: (pose: CameraPose, byUser: boolean) => void;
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
  /**
   * How much of the view's height the buttons take, from the ones at the top to the ones riding
   * on the panel, with room between them: the panel should rise no further than the rest.
   */
  onButtonsHeight?: (height: number) => void;
  /** False leaves only the body: no buttons at all (capture mode). */
  chrome?: boolean;
  /** Painted behind the body instead of the theme's background: a color, or 'transparent'. */
  backdrop?: string | null;
  /** Once the 3D body has loaded. */
  onReady?: () => void;
}

/**
 * The 3D body plus native controls layered on top of it: the layers top left (with the open
 * layer's own control under them: the muscle layers to peel, or the bones' views), "only the
 * body" top right, and bottom left reset, turning, undo and redo, with the picked part's buttons
 * beside them. The bottom ones ride just above the panel, and are built like the layer switch.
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
  views = null,
  hidden = NO_PARTS,
  isolated = null,
  isolatedGroup = null,
  partTools,
  camera,
  onSelect,
  onCameraSettled,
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
  onButtonsHeight,
  chrome = true,
  backdrop = null,
  onReady,
}: BodyViewerProps) {
  const palette = usePalette();
  const sex = useBodySex();
  const insets = useSafeAreaInsets();
  const [turning, setTurning] = useState(false);
  // Counts each time the tab comes back into view, for the viewer to measure itself again. A focus
  // effect rather than useIsFocused, which drew it all again on leaving too, every time a page opened.
  const [refit, setRefit] = useState(0);
  useFocusEffect(useCallback(() => setRefit((n) => n + 1), []));
  const [topHeight, setTopHeight] = useState(0);
  const [bottomHeight, setBottomHeight] = useState(0);
  useEffect(() => {
    if (topHeight && bottomHeight) onButtonsHeight?.(EDGE + topHeight + GAP + bottomHeight + EDGE);
  }, [topHeight, bottomHeight, onButtonsHeight]);
  const lift = useAnimatedStyle(() => ({ transform: [{ translateY: -cover.get() }] }));
  const shown = useSharedValue(focus ? 0 : 1);
  useEffect(() => {
    shown.set(withTiming(focus ? 0 : 1, { duration: 200 }));
  }, [focus, shown]);
  const controlsFade = useAnimatedStyle(() => ({ opacity: shown.get() }));
  const exitFade = useAnimatedStyle(() => ({ opacity: 1 - shown.get() }));
  // The open layer's colour, as the header bar's is, so its text colour (onShell) always reads on it.
  const accent = shellColor(palette, (LAYERS.find((layer) => layer.mode === mode) ?? LAYERS[0]).section);
  // What the tutorial points at.
  const layersTarget = useTourTarget('body.layers');
  const viewsTarget = useTourTarget('body.views');
  const toolsTarget = useTourTarget('body.view-tools');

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

  return (
    <View style={[styles.container, { backgroundColor: backdrop ?? palette.viewer.background }]}>
      <Viewer
        mode={mode}
        selected={selected}
        bright={bright}
        glow={glow}
        pain={pain}
        peel={peel}
        hidden={hidden}
        sex={sex}
        isolated={isolated}
        isolatedGroup={isolatedGroup}
        camera={camera}
        colors={palette.viewer}
        backdrop={backdrop}
        page={backdrop ? null : backdropCss(palette.backdrop)}
        onSelect={handleSelect}
        onReady={handleReady}
        onCameraSettled={handleSettled}
        inset={inset}
        refit={refit}
        dom={WEBVIEW}
      />
      {chrome && (
        <>
          {/*
            "Only the body" fades every button away but the one that brings them back. What covers the
            whole body is a plain view: on the web an animated one would stop taps reaching the body.
          */}
          <View aria-hidden={focus} style={focus ? styles.overlayOff : styles.overlay}>
            <Animated.View onLayout={(event) => event.nativeEvent.layout.height > 0 && setTopHeight(event.nativeEvent.layout.height)} style={[styles.layers, controlsFade]}>
              {/* One group, since only one layer shows at a time; the highlight slides to the one you tap. */}
              <View ref={layersTarget} collapsable={false}>
                <SegmentedRail
                  options={LAYERS.map((layer) => ({
                    value: layer.mode,
                    label: t(layer.label),
                    icon: layer.icon,
                    color: shellColor(palette, layer.section),
                  }))}
                  value={mode}
                  onColor={onShell(palette)}
                  onChange={onModeChange}
                />
              </View>
              {onPeel && <PeelControl peel={peel} onPeel={onPeel} />}
              {views && (
                <View ref={viewsTarget} collapsable={false}>
                  <SegmentedRail options={views.options} value={views.value} color={accent} onColor={onShell(palette)} onChange={views.onChange} />
                </View>
              )}
            </Animated.View>
            <Animated.View style={[styles.topEnd, { top: EDGE }, controlsFade]}>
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

            {/*
              Beside the bottom tools, in a track like theirs: the picked part's buttons above its
              group's, each row as tall as one of their buttons, so the last rows line up with undo
              and redo. A plain view for the lane, so taps around the buttons still reach the body on
              the web.
            */}
            {partTools && partTools.length > 0 && (
              <View style={styles.partToolsLane}>
                <Animated.View style={[styles.partTools, lift, controlsFade]}>
                  <RailTrack style={partTools.some((row) => row.length > 1) ? styles.partTrackFull : styles.partTrackFit}>
                    {partTools.map((row) => (
                      <RailRow key={row.map((tool) => tool.key).join()}>
                        {row.map((tool) => (
                          <RailButton key={tool.key} label={tool.label} onPress={tool.onPress} wide>
                            {'ion' in tool.icon ? (
                              <Ionicons name={tool.icon.ion} size={18} color={palette.text} />
                            ) : (
                              <MaterialCommunityIcons name={tool.icon.mci} size={19} color={palette.text} />
                            )}
                            <Text
                              numberOfLines={1}
                              adjustsFontSizeToFit
                              minimumFontScale={0.7}
                              maxFontSizeMultiplier={TITLE_MAX_SCALE}
                              style={[styles.partToolLabel, { color: palette.text }]}
                            >
                              {tool.label}
                            </Text>
                          </RailButton>
                        ))}
                      </RailRow>
                    ))}
                  </RailTrack>
                </Animated.View>
              </View>
            )}

            {/*
              Bottom left, in a track like the layer switch's, two by two so they take little of the
              height the panel rises into: back to the start (the "restore defaults" symbol, so it
              isn't taken for undo) and turning, over undo and redo. The panel rises no further than
              where they'd meet the buttons at the top (see onButtonsHeight). The directions open
              beside the turn button, which fills like a picked layer while they do.
            */}
            <Animated.View style={[styles.bottomStart, lift, controlsFade]}>
              <View ref={toolsTarget} collapsable={false} onLayout={(event) => event.nativeEvent.layout.height > 0 && setBottomHeight(event.nativeEvent.layout.height)}>
                <RailTrack columns={2}>
                  <RailRow>
                    <RailButton
                      label={t('Reset everything')}
                      onPress={() => {
                        setTurning(false);
                        onReset();
                      }}
                    >
                      <MaterialCommunityIcons name="backup-restore" size={24} color={palette.text} />
                    </RailButton>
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
                      <RailButton
                        label={t('Turn the body')}
                        expanded={turning}
                        fill={turning ? accent : undefined}
                        onPress={() => setTurning((open) => !open)}
                      >
                        <MaterialCommunityIcons name="arrow-all" size={24} color={turning ? onShell(palette) : palette.text} />
                      </RailButton>
                    </View>
                  </RailRow>
                  <RailRow>
                    <RailButton label={t('Undo')} disabled={!canUndo} onPress={onUndo}>
                      <MaterialCommunityIcons name={dirIcon('undo')} size={24} color={palette.text} />
                    </RailButton>
                    <RailButton label={t('Redo')} disabled={!canRedo} onPress={onRedo}>
                      <MaterialCommunityIcons name={dirIcon('redo')} size={24} color={palette.text} />
                    </RailButton>
                  </RailRow>
                </RailTrack>
              </View>
            </Animated.View>
          </View>

          <View aria-hidden={!focus} style={focus ? styles.overlay : styles.overlayOff}>
            <Animated.View style={[styles.topEnd, { top: insets.top + EDGE }, exitFade]}>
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

/** A square button on its own over the body, as wide as the layer buttons' track. */
function ToolButton({
  label,
  onPress,
  faded = false,
  children,
}: {
  label: string;
  onPress: () => void;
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
      style={({ pressed }) => [styles.tool, { backgroundColor: pressed ? palette.cardPressed : fill, borderColor: palette.border }]}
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
        minimumFontScale={0.7}
        maxFontSizeMultiplier={TITLE_MAX_SCALE}
        style={[styles.peelTitle, { color: palette.textMuted }]}
      >
        {t('Layers')}
      </Text>
      <PillButton label={t('Put a muscle layer back')} disabled={peel === 0} onPress={() => onPeel(peel - 1)}>
        <PillIcon name="chevron-up" disabled={peel === 0} />
      </PillButton>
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
      <PillButton label={t('Peel a muscle layer away')} disabled={peel === MAX_PEEL} onPress={() => onPeel(peel + 1)}>
        <PillIcon name="chevron-down" disabled={peel === MAX_PEEL} />
      </PillButton>
    </View>
  );
}

/**
 * One of the peel control's arrows: as wide as the layer buttons, a little shorter, and reaching a
 * touch target's height with slop.
 */
function PillButton({
  label,
  disabled = false,
  onPress,
  children,
}: {
  label: string;
  disabled?: boolean;
  onPress: () => void;
  /** The icon. */
  children: ReactNode;
}) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      hitSlop={{ top: 7, bottom: 7 }}
      style={({ pressed }) => [styles.peelButton, pressed && { backgroundColor: palette.cardPressed }]}
    >
      {children}
    </Pressable>
  );
}

/** A pill button's icon, faded while it can't be pressed. */
function PillIcon({ name, disabled = false }: { name: keyof typeof Ionicons.glyphMap; disabled?: boolean }) {
  const palette = usePalette();
  return <Ionicons name={name} size={20} color={palette.text} style={{ opacity: disabled ? 0.3 : 1 }} />;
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
                <Text style={[styles.facingLabel, { color: active ? onShell(palette) : palette.text }]}>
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

/** Every button over the body is this size, or this wide: the tools, the layer switches, the peel control. */
const TOOL = 44;
/** The buttons' distance from the edges of the view, and the gap between them. */
const EDGE = 12;
const GAP = 8;
/** The peel control's title grows with the phone's text size only this far, so it stays inside the column. */
const TITLE_MAX_SCALE = 1.3;

const styles = StyleSheet.create({
  container: { flex: 1, overflow: 'hidden' },
  overlay: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, pointerEvents: 'box-none' },
  overlayOff: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, pointerEvents: 'none' },  layers: { position: 'absolute', start: EDGE, top: EDGE, gap: GAP, pointerEvents: 'box-none' },
  topEnd: { position: 'absolute', end: EDGE },
  tool: {
    width: TOOL,
    height: TOOL,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  // Reset, turning, undo and redo.
  bottomStart: { position: 'absolute', start: EDGE, bottom: EDGE, pointerEvents: 'box-none' },
  peel: { width: TOOL, paddingTop: 5, borderRadius: 8, borderWidth: 1, overflow: 'hidden', alignItems: 'center' },
  peelTitle: { alignSelf: 'stretch', textAlign: 'center', paddingHorizontal: 2, fontFamily: DISPLAY_ITALIC, fontSize: 12, lineHeight: 15 },
  peelButton: { width: '100%', height: 34, alignItems: 'center', justifyContent: 'center' },
  peelBars: { gap: 3, paddingVertical: 1 },
  peelBar: { width: 20, height: 4, borderRadius: 2 },
  // From beside the bottom tools to the other edge, its rows level with theirs.
  partToolsLane: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    start: EDGE + railWidth(2) + GAP,
    end: EDGE,
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: EDGE,
    pointerEvents: 'box-none',
  },
  // Two columns of the same width; the labels shrink a little rather than wrap when they're long.
  partTools: { width: '100%', maxWidth: 280, alignItems: 'center', pointerEvents: 'box-none' },
  partTrackFull: { width: '100%' },
  // A button alone is a column wide, or as wide as its label needs.
  partTrackFit: { width: 'auto', minWidth: '50%', maxWidth: '100%' },
  partToolLabel: { flexShrink: 1, fontSize: 13, fontWeight: '600' },
  // Beside the track, from the turn button (in its last column): past the button and the track's edge, then the gap.
  picker: {
    position: 'absolute',
    start: TOOL - RAIL_INSET + GAP,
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
