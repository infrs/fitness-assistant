import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useEffect, useRef, useState, type ComponentProps } from 'react';
import { AccessibilityInfo, Animated, BackHandler, Platform, Pressable, StyleSheet, View, type LayoutChangeEvent, type ViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CAPTION, DISPLAY } from '../../fonts';
import { directionProps, t } from '../../i18n';
import { onShell, shellColor, usePalette } from '../../theme';
import {
  endTour,
  nextStep,
  tourScroller,
  tourTarget,
  toursReplayed,
  useRunningTour,
  useTourScreen,
  type Measurable,
  type TourId,
  type TourStep,
} from '../../tour';
import { Text } from '../ui/Text';

interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

/** How often the target is measured, so the ring follows it as panels slide and lists scroll. */
const POLL_MS = 120;
/** A target not found by then is left out, and its card shows on its own. */
const GIVE_UP = 12;
/** Room around the target inside the ring, and the ring's two lines. */
const PAD = 6;
const LINE = 2;
const MARGIN = 16;
const ARROW = 9;
const DIM = 'rgba(0, 0, 0, 0.58)';

/** Where a view is on screen, or null when it isn't there (not drawn, or nothing to see). */
function measure(node: Measurable | null | undefined): Promise<Rect | null> {
  return new Promise((resolve) => {
    if (!node) return resolve(null);
    try {
      node.measureInWindow((x, y, width, height) => resolve(width > 0 && height > 0 ? { x, y, width, height } : null));
    } catch {
      resolve(null);
    }
  });
}

const near = (a: Rect, b: Rect) =>
  Math.abs(a.x - b.x) < 1 && Math.abs(a.y - b.y) < 1 && Math.abs(a.width - b.width) < 1 && Math.abs(a.height - b.height) < 1;

function intersect(a: Rect, b: Rect): Rect | null {
  const x = Math.max(a.x, b.x);
  const y = Math.max(a.y, b.y);
  const right = Math.min(a.x + a.width, b.x + b.width);
  const bottom = Math.min(a.y + a.height, b.y + b.height);
  return right > x && bottom > y ? { x, y, width: right - x, height: bottom - y } : null;
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

/**
 * Laid over the whole app, above every screen: while a tour runs, it dims the screen around the
 * step's target, rings the target, and shows the step's card beside it with Next and Skip.
 */
export function TourHost() {
  const now = useRunningTour();
  const screen = useTourScreen(now?.id);
  const step = now && screen ? screen.steps[now.index] : undefined;
  if (!now || !screen || !step || step.offstage) return null;
  const counted = screen.steps.filter((s) => !s.offstage);
  return <Overlay key={now.id} id={now.id} step={step} number={counted.indexOf(step) + 1} total={counted.length} />;
}

/**
 * Laid out left to right whatever the language, since it places things where they measure on
 * screen; the card inside goes back to the reading direction.
 */
const WEB_LTR = (Platform.OS === 'web' ? { dir: 'ltr' } : {}) as object;
const NATIVE_LTR = Platform.OS === 'web' ? null : ({ direction: 'ltr' } as const);

function Overlay({ id, step, number, total }: { id: TourId; step: TourStep; number: number; total: number }) {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const root = useRef<ViewInstance>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const stepId = `${id}:${step.key}`;
  /**
   * For the step it was measured for: where its target is, in the overlay's coordinates and cut
   * to the part that shows (null for nothing to ring), and whether it has come to rest, so the
   * card can show beside it.
   */
  const [measured, setMeasured] = useState<{ step: string; hole: Rect | null; ready: boolean }>({
    step: '',
    hole: null,
    ready: false,
  });
  const current = measured.step === stepId ? measured : null;
  const ready = !step.target || (current?.ready ?? false);
  // Until the new target is found, the ring stays on the last one, so it moves rather than the dim flashing.
  const hole = step.target ? (current ? current.hole : measured.hole) : null;
  const [card, setCard] = useState({ width: 0, height: 0 });
  const [fade] = useState(() => new Animated.Value(0));
  const accent = shellColor(palette, step.section ?? 'body');
  const directed = directionProps();

  useEffect(() => {
    let alive = true;
    let busy = false;
    let tries = 0;
    let last: Rect | null = null;
    /** Scrolls made for this step, when the next may be, and where the target was when it scrolled. */
    let scrolls = 0;
    let waitUntil = 0;
    let before: Rect | null = null;
    /** The target didn't move when its screen scrolled: it's outside the scroll view (a button at the foot). */
    let fixed = false;
    if (!step.target) return;
    const target = step.target;
    const tick = async () => {
      if (busy) return;
      busy = true;
      try {
        tries++;
        const scroller = tourScroller(id);
        const [found, self, frame, outer] = await Promise.all([
          measure(tourTarget(target)),
          measure(root.current),
          measure(scroller?.frame),
          step.within ? measure(tourTarget(step.within)) : null,
        ]);
        if (!alive || !self) return;
        if (!found) {
          if (tries >= GIVE_UP) setMeasured({ step: stepId, hole: null, ready: true });
          return;
        }
        const local = (r: Rect): Rect => ({ x: r.x - self.x, y: r.y - self.y, width: r.width, height: r.height });
        const rect = local(outer ? (intersect(found, outer) ?? found) : found);
        // The screen between its bars; the ring stays inside it.
        const screen = { x: 4, y: insets.top + 2, width: self.width - 8, height: self.height - insets.top - insets.bottom - 4 };

        // Bring the target into view, wherever the screen was scrolled to (further down the list,
        // or scrolled past it): near the top of the scroll view, a few tries at most, waiting for
        // each scroll to land. A target that doesn't move when the screen scrolls isn't in the
        // scroll view, and is left where it is. A step left to try things out isn't scrolled.
        if (scroller && frame && !step.free && !fixed && scrolls < 3 && Date.now() >= waitUntil) {
          const view = local(frame);
          if (before && near(before, rect)) fixed = true;
          else {
            const tall = Math.min(rect.height, view.height * 0.6);
            const below = rect.y + tall > view.y + view.height;
            const above = rect.y < view.y;
            if (below || above) {
              scrolls++;
              waitUntil = Date.now() + 700;
              before = rect;
              last = null;
              scroller.scrollBy(rect.y - (view.y + 24));
              return;
            }
            before = null;
          }
        }

        const padded = { x: rect.x - PAD, y: rect.y - PAD, width: rect.width + PAD * 2, height: rect.height + PAD * 2 };
        const shown = intersect(padded, screen);
        const settled = last !== null && near(last, rect);
        last = rect;
        setMeasured((previous) => {
          const before = previous.step === stepId ? previous : null;
          const nowReady = (before?.ready ?? false) || settled;
          const sameHole = before && (before.hole === shown || (before.hole && shown && near(before.hole, shown)));
          return sameHole && before.ready === nowReady ? previous : { step: stepId, hole: shown, ready: nowReady };
        });
      } finally {
        busy = false;
      }
    };
    tick();
    const timer = setInterval(tick, POLL_MS);
    return () => {
      alive = false;
      clearInterval(timer);
    };
    // A new step starts over; insets only matter for where the screen's bars are.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepId, step.target]);

  const visible = ready && card.height > 0;
  useEffect(() => {
    if (visible) Animated.timing(fade, { toValue: 1, duration: 180, useNativeDriver: Platform.OS !== 'web' }).start();
    else fade.setValue(0);
  }, [visible, fade]);
  // The dim comes in with the first card, not before it: on a slow phone, finding the target took
  // a moment, and the screen sat dark with nothing on it. From step to step it stays.
  const [dim] = useState(() => new Animated.Value(0));
  const [dimmed, setDimmed] = useState(false);
  if (visible && !dimmed) setDimmed(true);
  useEffect(() => {
    if (dimmed) Animated.timing(dim, { toValue: 1, duration: 180, useNativeDriver: Platform.OS !== 'web' }).start();
  }, [dimmed, dim]);

  // Read out to screen readers as each step shows.
  useEffect(() => {
    if (visible) AccessibilityInfo.announceForAccessibility(`${step.title}. ${step.text}`);
  }, [visible, step.title, step.text]);

  // Android's back button skips the tour.
  useEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      endTour(id);
      return true;
    });
    return () => subscription.remove();
  }, [id]);

  const { width, height } = size;
  const cardWidth = Math.min(width - MARGIN * 2, 380);
  const ring = hole;

  // The card goes below the target if it fits, else above, else at the bottom over it.
  let left = (width - cardWidth) / 2;
  let top = (height - card.height) / 2;
  let arrow: { x: number; y: number; up: boolean } | null = null;
  if (ring) {
    const center = ring.x + ring.width / 2;
    left = clamp(center - cardWidth / 2, MARGIN, width - MARGIN - cardWidth);
    const gap = LINE * 2 + ARROW;
    const below = ring.y + ring.height + gap;
    const above = ring.y - gap - card.height;
    const x = clamp(center, left + 18, left + cardWidth - 18) - ARROW;
    if (below + card.height <= height - insets.bottom - MARGIN) {
      top = below;
      arrow = { x, y: below - ARROW + 1, up: true };
    } else if (above >= insets.top + MARGIN) {
      top = above;
      arrow = { x, y: above + card.height - 1, up: false };
    } else {
      top = height - insets.bottom - MARGIN - card.height;
    }
  } else if (step.free) {
    // Low on the screen, clear of the body, just above the panel's edge.
    top = height - insets.bottom - 92 - card.height;
  }

  const block = { onPress: () => {}, accessible: false } as const;

  return (
    <View
      ref={root}
      {...WEB_LTR}
      onLayout={(event: LayoutChangeEvent) => event.nativeEvent.layout.width > 0 && setSize(event.nativeEvent.layout)}
      style={[styles.root, NATIVE_LTR]}
    >
      {/* The dim, in four pieces around the target so a tap on it can reach it. */}
      {step.free || !dimmed ? null : ring ? (
        <Animated.View style={[styles.layer, { opacity: dim }]}>
          <Pressable {...block} style={[styles.dim, { left: 0, top: 0, width, height: ring.y }]} />
          <Pressable {...block} style={[styles.dim, { left: 0, top: ring.y + ring.height, width, bottom: 0 }]} />
          <Pressable {...block} style={[styles.dim, { left: 0, top: ring.y, width: ring.x, height: ring.height }]} />
          <Pressable
            {...block}
            style={[styles.dim, { left: ring.x + ring.width, top: ring.y, right: 0, height: ring.height }]}
          />
          {/* Tapping what's ringed goes on too, unless the step is waiting for that very tap. */}
          {!step.tap && (
            <Pressable
              onPress={() => nextStep(id)}
              accessible={false}
              style={{ position: 'absolute', left: ring.x, top: ring.y, width: ring.width, height: ring.height }}
            />
          )}
          {/* A ring in the step's colour on a paper line, so it reads on the dim and on the screen. */}
          <View
            style={[
              styles.halo,
              {
                left: ring.x - LINE * 2,
                top: ring.y - LINE * 2,
                width: ring.width + LINE * 4,
                height: ring.height + LINE * 4,
                borderColor: palette.background,
              },
            ]}
          >
            <View style={[styles.ring, { borderColor: accent }]} />
          </View>
        </Animated.View>
      ) : (
        <Animated.View style={[styles.layer, { opacity: dim }]}>
          <Pressable {...block} style={[styles.dim, StyleSheet.absoluteFill]} />
        </Animated.View>
      )}

      {arrow && (
        <Animated.View
          style={[
            styles.arrow,
            { left: arrow.x, top: arrow.y, opacity: fade },
            arrow.up ? { borderBottomWidth: ARROW, borderBottomColor: palette.background } : { borderTopWidth: ARROW, borderTopColor: palette.background },
          ]}
        />
      )}

      <Animated.View
        {...directed}
        accessibilityViewIsModal
        onLayout={(event: LayoutChangeEvent) => {
          const { width: w, height: h } = event.nativeEvent.layout;
          setCard((previous) => (Math.abs(previous.width - w) < 1 && Math.abs(previous.height - h) < 1 ? previous : { width: w, height: h }));
        }}
        style={[
          directed.style,
          styles.card,
          {
            left,
            top,
            width: cardWidth,
            opacity: visible ? fade : 0,
            // Not tappable until it shows where it belongs.
            pointerEvents: visible ? 'auto' : 'none',
            backgroundColor: palette.background,
            borderColor: palette.border,
          },
        ]}
      >
        <Text style={[styles.count, { color: palette.textMuted }]}>{t('{n} of {total}', { n: number, total })}</Text>
        <Text style={[styles.title, { color: palette.text }]} accessibilityRole="header">
          {step.title}
        </Text>
        <Text style={[styles.text, { color: palette.text }]}>{step.text}</Text>
        {step.art}
        {/* Skip on the left and Next on the right in every language, Arabic included. */}
        <View {...WEB_LTR} style={[styles.actions, NATIVE_LTR]}>
          <Pressable onPress={() => endTour(id)} hitSlop={10} accessibilityRole="button" style={styles.skip}>
            <Text style={[styles.skipLabel, { color: palette.textMuted }]}>{t('Skip')}</Text>
          </Pressable>
          {/* A step waiting for a tap has no Next the first time, unless the tap is optional; seen before, it can just go on. */}
          {(!step.tap || step.optional || toursReplayed()) && (
            <Pressable
              onPress={() => nextStep(id)}
              accessibilityRole="button"
              style={({ pressed }) => [styles.next, { backgroundColor: accent, opacity: pressed ? 0.85 : 1 }]}
            >
              <Text style={[styles.nextLabel, { color: onShell(palette) }]}>{number === total ? t('Done') : t('Next')}</Text>
            </Pressable>
          )}
        </View>
      </Animated.View>
    </View>
  );
}

/** Gestures drawn in a row under a step's text, each with what it does. */
export function TourGestures({
  items,
}: {
  items: { icon: ComponentProps<typeof MaterialCommunityIcons>['name']; label: string }[];
}) {
  const palette = usePalette();
  return (
    <View style={[styles.gestures, { borderColor: palette.border }]}>
      {items.map((item) => (
        <View key={item.label} style={styles.gesture}>
          <MaterialCommunityIcons name={item.icon} size={30} color={palette.text} />
          <Text style={[styles.gestureLabel, { color: palette.textMuted }]}>{item.label}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  // Taps between its pieces reach the screen. Set here, not inline: the web only takes box-none from a style sheet.
  root: { ...StyleSheet.absoluteFill, pointerEvents: 'box-none' },
  // The dim and the ring, faded in together; taps between the pieces still reach the screen.
  layer: { ...StyleSheet.absoluteFill, pointerEvents: 'box-none' },
  dim: { position: 'absolute', backgroundColor: DIM },
  halo: { position: 'absolute', borderRadius: 12, borderWidth: LINE, pointerEvents: 'none' },
  ring: { flex: 1, borderRadius: 10, borderWidth: LINE },
  arrow: {
    position: 'absolute',
    width: 0,
    height: 0,
    borderLeftWidth: ARROW,
    borderRightWidth: ARROW,
    borderLeftColor: 'transparent',
    borderRightColor: 'transparent',
    pointerEvents: 'none',
  },
  card: {
    position: 'absolute',
    borderRadius: 12,
    borderWidth: StyleSheet.hairlineWidth,
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 14,
    gap: 6,
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.18)',
  },
  count: { ...CAPTION, fontSize: 14, lineHeight: 18 },
  title: { fontFamily: DISPLAY, fontSize: 22, lineHeight: 28 },
  text: { fontSize: 15, lineHeight: 22 },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginTop: 8 },
  skip: { paddingVertical: 8 },
  skipLabel: { fontSize: 14, fontWeight: '600' },
  next: { paddingHorizontal: 20, paddingVertical: 11, borderRadius: 8, overflow: 'hidden', marginStart: 'auto' },
  nextLabel: { fontSize: 15, fontWeight: '600', letterSpacing: 0.2 },
  gestures: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 6,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  gesture: { flex: 1, alignItems: 'center', gap: 4 },
  gestureLabel: { fontSize: 13, lineHeight: 17, textAlign: 'center' },
});
