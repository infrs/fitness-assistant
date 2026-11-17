import { useFocusEffect } from 'expo-router';
import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { PanResponder, Pressable, StyleSheet, View, type GestureResponderHandlers } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  interpolate,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { t } from '../../i18n';
import { createStore } from '../../storage';
import { usePalette } from '../../theme';

interface Sheet {
  open: boolean;
  toggle: () => void;
  /** 0 when down, 1 when up. */
  progress: SharedValue<number>;
  /** 0 to 1 and back while the handle beckons. */
  beckon: SharedValue<number>;
  /** The open layer's colour, which the handle glows in as it beckons. */
  accent: string;
  drag: GestureResponderHandlers;
  onHeaderHeight: (height: number) => void;
}

/** The handle's breaths: the first a moment after the body comes into view, then every few seconds, a few in all. */
const BECKON_FIRST_MS = 1800;
const BECKON_EVERY_MS = 3000;
const BECKON_BREATHS = 4;

const SheetContext = createContext<Sheet | null>(null);

function useSheet(): Sheet {
  const sheet = useContext(SheetContext);
  if (!sheet) throw new Error('SheetHeader and SheetBody belong inside a BodySheet.');
  return sheet;
}

/** Whether the sheet has ever been opened on this phone: until then it shows that it lifts. */
const opened = createStore('body-sheet-v1', { ever: false });

/** How far up the sheet lifts when it shows that it can, as a share of its way up. */
const NUDGE = 0.07;

/**
 * The panel over the bottom of the 3D body. Down, only its header shows, so the body gets the
 * screen; dragging the header (or tapping it) slides it up to the chips and descriptions, and
 * back down. The layer panels fill it with a SheetHeader and a SheetBody.
 *
 * Its handle says it can be pulled: a caret pointing up that beckons while the sheet is down,
 * turning over as the sheet rises. Until the sheet has been opened once, it also lifts a little
 * and settles, twice, soon after the body appears.
 */
export function BodySheet({
  open,
  onToggle,
  onSet,
  progress,
  height,
  peek,
  away,
  hint,
  accent,
  paddingBottom,
  onHeaderHeight,
  children,
}: {
  open: boolean;
  onToggle: () => void;
  /** Slides it up (true) or down, as a drag lets go. Kept the same from render to render. */
  onSet: (open: boolean) => void;
  progress: SharedValue<number>;
  /** Full height, when up. */
  height: number;
  /** How much of it shows when down. */
  peek: number;
  /** 1 to slide it off the bottom of the screen entirely, 0 to bring it back. */
  away: SharedValue<number>;
  /** False while the handle shouldn't beckon, like during the tutorial or with only the body showing. */
  hint: boolean;
  /** The open layer's colour, which the handle glows in as it beckons. */
  accent: string;
  paddingBottom: number;
  onHeaderHeight: (height: number) => void;
  children: ReactNode;
}) {
  const palette = usePalette();
  const slide = useAnimatedStyle(() => ({
    transform: [{ translateY: interpolate(progress.get(), [0, 1], [height - peek, 0]) + away.get() * (height + 32) }],
  }));

  // Dragged by its header, the sheet follows the finger, then settles up or down: the way it was
  // flicked, or the nearer one. A small move is still a tap.
  const travel = useSharedValue(height - peek);
  useEffect(() => {
    travel.set(Math.max(height - peek, 1));
  }, [travel, height, peek]);
  const from = useSharedValue(0);
  const drag = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponderCapture: (_, move) => Math.abs(move.dy) > 6 && Math.abs(move.dy) > Math.abs(move.dx),
        onPanResponderGrant: () => {
          cancelAnimation(progress);
          from.set(progress.get());
        },
        onPanResponderMove: (_, move) => {
          progress.set(Math.min(1, Math.max(0, from.get() - move.dy / travel.get())));
        },
        onPanResponderRelease: (_, move) => {
          onSet(move.vy < -0.3 ? true : move.vy > 0.3 ? false : progress.get() > 0.5);
        },
        onPanResponderTerminate: () => onSet(progress.get() > 0.5),
      }).panHandlers,
    [progress, from, travel, onSet],
  );

  // Opened once, it has been found: it stops lifting by itself.
  const loaded = opened.useLoaded();
  const ever = opened.useValue().ever;
  useEffect(() => {
    opened.load();
  }, []);
  useEffect(() => {
    if (open && !ever) opened.update(() => ({ ever: true }));
  }, [open, ever]);

  const nudging = hint && loaded && !ever && !open;
  useEffect(() => {
    if (!nudging) return;
    const lift = () =>
      withSequence(
        withTiming(NUDGE, { duration: 360, easing: Easing.out(Easing.cubic) }),
        withTiming(0, { duration: 620, easing: Easing.bounce }),
      );
    progress.set(withDelay(1400, withSequence(lift(), withDelay(2600, lift()))));
  }, [nudging, progress]);

  // The handle beckons while the sheet is down: a breath every few seconds, a few times each time
  // the body comes into view. Only while the body is the tab in view (a focus effect, so the panel
  // isn't drawn again as tabs and pages come and go): elsewhere it had the phone draw every frame
  // for nothing. The pause between breaths is a timer, not an animation: held by a delay in a
  // repeating animation, the handle was set again on every frame of the pause, so the whole screen,
  // the 3D body with it, was drawn again 60 times a second for as long as the body was open, and the
  // phone warmed up and slowed down over a few minutes.
  const beckon = useSharedValue(0);
  const beckoning = hint && !open;
  useFocusEffect(
    useCallback(() => {
      if (!beckoning) {
        cancelAnimation(beckon);
        beckon.set(withTiming(0, { duration: 200 }));
        return;
      }
      let breaths = 0;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const breathe = () => {
        beckon.set(
          withSequence(
            withTiming(1, { duration: 520, easing: Easing.inOut(Easing.quad) }),
            withTiming(0, { duration: 680, easing: Easing.inOut(Easing.quad) }),
          ),
        );
        breaths += 1;
        if (breaths < BECKON_BREATHS) timer = setTimeout(breathe, BECKON_EVERY_MS);
      };
      timer = setTimeout(breathe, BECKON_FIRST_MS);
      return () => {
        clearTimeout(timer);
        cancelAnimation(beckon);
        beckon.set(0);
      };
    }, [beckoning, beckon]),
  );

  return (
    <SheetContext value={{ open, toggle: onToggle, progress, beckon, accent, drag, onHeaderHeight }}>
      <Animated.View
        style={[
          styles.sheet,
          { height, paddingBottom, backgroundColor: palette.background, borderColor: palette.border },
          slide,
        ]}
      >
        {children}
      </Animated.View>
    </SheetContext>
  );
}

/**
 * The always-visible top of the sheet: a handle, then the panel's title row. Dragging it moves
 * the sheet; tapping it slides the sheet up or down.
 */
export function SheetHeader({ children }: { children: ReactNode }) {
  const sheet = useSheet();
  return (
    <View {...sheet.drag}>
      <Pressable
        onPress={sheet.toggle}
        onLayout={(event) => event.nativeEvent.layout.height > 0 && sheet.onHeaderHeight(event.nativeEvent.layout.height)}
        // The buttons in the title row stay reachable on their own; the handle is the screen reader's toggle.
        accessible={false}
        style={styles.header}
      >
        <Pressable
          onPress={sheet.toggle}
          hitSlop={{ top: 12, bottom: 8, left: 40, right: 40 }}
          accessibilityRole="button"
          accessibilityLabel={t(sheet.open ? 'Hide the list' : 'Show the list')}
          accessibilityState={{ expanded: sheet.open }}
          style={styles.handleArea}
        >
          <Caret progress={sheet.progress} beckon={sheet.beckon} accent={sheet.accent} />
        </Pressable>
        {children}
      </Pressable>
    </View>
  );
}

/** How far each half of the caret tips: a little more as it beckons. */
const TIP = 15;
const TIP_BECKON = 9;

/**
 * The handle: two halves of a bar tipped into a caret. Up (^) while the sheet is down, to say it
 * comes up; flat as it moves; turned over (v) once it's up. Beckoning, it sharpens and rises,
 * turns from grey to the open layer's colour, and a soft glow of that colour swells behind it.
 */
function Caret({ progress, beckon, accent }: { progress: SharedValue<number>; beckon: SharedValue<number>; accent: string }) {
  const palette = usePalette();
  const rest = palette.textMuted;
  // Each style reads both values itself: read only inside a helper worklet, a value doesn't
  // update the style on the web, and the caret stayed flat once the sheet was up.
  const left = useAnimatedStyle(() => {
    const up = progress.get();
    const breath = beckon.get();
    const tip = interpolate(up, [0, 1], [-1, 1]) * (TIP + TIP_BECKON * breath);
    return {
      opacity: 0.7 + 0.3 * breath,
      backgroundColor: interpolateColor(breath, [0, 1], [rest, accent]),
      transform: [{ translateY: -4 * breath * (1 - up) }, { rotate: `${tip}deg` }],
    };
  });
  const right = useAnimatedStyle(() => {
    const up = progress.get();
    const breath = beckon.get();
    const tip = interpolate(up, [0, 1], [-1, 1]) * (TIP + TIP_BECKON * breath);
    return {
      opacity: 0.7 + 0.3 * breath,
      backgroundColor: interpolateColor(breath, [0, 1], [rest, accent]),
      transform: [{ translateY: -4 * breath * (1 - up) }, { rotate: `${-tip}deg` }],
    };
  });
  const glow = useAnimatedStyle(() => {
    const breath = beckon.get();
    return { opacity: 0.34 * breath * (1 - progress.get()), transform: [{ translateY: -4 * breath }, { scale: 0.6 + 0.7 * breath }] };
  });
  return (
    <View style={styles.caret}>
      <Animated.View pointerEvents="none" style={[styles.glow, { backgroundColor: accent }, glow]} />
      <Animated.View style={[styles.half, styles.leftHalf, left]} />
      <Animated.View style={[styles.half, styles.rightHalf, right]} />
    </View>
  );
}

/** The rest of the sheet, faded out (and not tappable) while it's down. */
export function SheetBody({ children }: { children: ReactNode }) {
  const sheet = useSheet();
  const { progress } = sheet;
  const fade = useAnimatedStyle(() => ({ opacity: progress.get() }));
  return (
    <Animated.View style={[styles.body, { pointerEvents: sheet.open ? 'auto' : 'none' }, fade]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    gap: 10,
    borderWidth: StyleSheet.hairlineWidth,
    borderBottomWidth: 0,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    boxShadow: '0 -6px 24px rgba(0, 0, 0, 0.08)',
  },
  header: { paddingTop: 8, gap: 6 },
  handleArea: { alignSelf: 'center', paddingVertical: 4, paddingHorizontal: 12 },
  // As tall as the flat bar was with its room above and below, so the header keeps its height.
  caret: { width: 52, height: 5 },
  // Each half turns about the middle, where the two meet. Placed by left, not in a row, so in
  // Arabic the row's mirroring can't swap them and turn the caret upside down.
  half: { position: 'absolute', top: 0, width: 28.5, height: 5, borderRadius: 2.5 },
  leftHalf: { left: 0, transformOrigin: 'right center' },
  rightHalf: { left: 23.5, transformOrigin: 'left center' },
  // The glow behind the caret as it beckons, soft and round, centred on it.
  glow: { position: 'absolute', width: 84, height: 34, borderRadius: 17, top: -14.5, alignSelf: 'center', filter: 'blur(6px)' },
  body: { flex: 1, gap: 10 },
});
