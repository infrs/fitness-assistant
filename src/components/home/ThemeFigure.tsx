import { StyleSheet, View } from 'react-native';
import Animated, { interpolateColor, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { DISPLAY_ITALIC } from '../../fonts';
import { t } from '../../i18n';
import { shellColor, THEMES } from '../../theme';
import { Backdrop } from '../ui/Backdrop';
import { Text } from '../ui/Text';
import { Floating } from './Floating';
import { phase } from './plateClock';

/**
 * Every theme with colours of its own, as a little home screen: its backdrop and ink, and the four
 * plates edged in the sections' colours, with the exercise and food plates in their washes.
 */
export const THEME_FACES = THEMES.flatMap(({ id, name, palette }) =>
  palette
    ? [
        {
          id,
          name,
          backdrop: palette.backdrop,
          border: palette.border,
          ink: palette.text,
          muted: palette.textMuted,
          edges: [shellColor(palette, 'body'), shellColor(palette, 'exercise'), shellColor(palette, 'food'), shellColor(palette, 'anatomy')],
          plates: [palette.card, palette.exerciseSoft, palette.foodSoft, palette.card],
        },
      ]
    : [],
);

type Face = (typeof THEME_FACES)[number];

/**
 * The backdrops' textures on the cards: a phone's screen is about seven times a card's width, but
 * at that the textures would vanish, so they're shrunk only by about half as much.
 */
const TEXTURE_SCALE = 0.3;

interface ThemeFigureProps {
  clock: SharedValue<number>;
  /** The card's height; it's a phone's shape. */
  height: number;
  /** The plate's paper and muted text, for the theme's name under the deck. */
  paper: string;
  muted: string;
}

/**
 * A floating deck of theme cards: the top one turns over and comes up in the next theme, round
 * all of them, and the cards under it are the themes that come after, each fading into the one
 * after it as the top card turns. Each card is a small home screen on its theme's backdrop, and
 * the theme's name is under the deck.
 */
export function ThemeFigure({ clock, height, paper, muted }: ThemeFigureProps) {
  const width = Math.round(height * 0.62);
  const card = { width, height, borderRadius: 6 };
  const steps = THEME_FACES.length;

  /**
   * At time `now` (the clock's reading, passed in so each style below follows the clock), the
   * theme on the top card; it changes when the card is edge on.
   */
  const face = (now: number, pick: (theme: Face) => string) => {
    'worklet';
    const { from, to, change } = phase(now, steps);
    return pick(THEME_FACES[change < 0.5 ? from : to]);
  };
  /** A card under the top one, `ahead` themes on: its edge, going from one theme's to the next's. */
  const underEdge = (ahead: number) => {
    'worklet';
    const { from, to, change } = phase(clock.get(), steps);
    return interpolateColor(change, [0, 1], [THEME_FACES[(from + ahead) % steps].border, THEME_FACES[(to + ahead) % steps].border]);
  };
  // Turns edge on, changes theme there, and turns back face up.
  const turn = useAnimatedStyle(() => {
    const { change } = phase(clock.get(), steps);
    const angle = change < 0.5 ? change * 180 : (change - 1) * 180;
    return { transform: [{ perspective: width * 6 }, { rotateY: `${angle}deg` }] };
  });
  const top = useAnimatedStyle(() => ({ borderColor: face(clock.get(), (f) => f.border) }));
  const next = useAnimatedStyle(() => ({ borderColor: underEdge(1) }));
  const after = useAnimatedStyle(() => ({ borderColor: underEdge(2) }));
  const ink = useAnimatedStyle(() => ({ backgroundColor: face(clock.get(), (f) => f.ink) }));
  const plates = [
    useAnimatedStyle(() => ({ backgroundColor: face(clock.get(), (f) => f.plates[0]), borderColor: face(clock.get(), (f) => f.border) })),
    useAnimatedStyle(() => ({ backgroundColor: face(clock.get(), (f) => f.plates[1]), borderColor: face(clock.get(), (f) => f.border) })),
    useAnimatedStyle(() => ({ backgroundColor: face(clock.get(), (f) => f.plates[2]), borderColor: face(clock.get(), (f) => f.border) })),
    useAnimatedStyle(() => ({ backgroundColor: face(clock.get(), (f) => f.plates[3]), borderColor: face(clock.get(), (f) => f.border) })),
  ];
  const edges = [
    useAnimatedStyle(() => ({ backgroundColor: face(clock.get(), (f) => f.edges[0]) })),
    useAnimatedStyle(() => ({ backgroundColor: face(clock.get(), (f) => f.edges[1]) })),
    useAnimatedStyle(() => ({ backgroundColor: face(clock.get(), (f) => f.edges[2]) })),
    useAnimatedStyle(() => ({ backgroundColor: face(clock.get(), (f) => f.edges[3]) })),
  ];

  return (
    <View style={styles.stage}>
      <Floating size={height}>
        <View style={{ width: width * 1.5, height: height * 1.08, alignItems: 'center', justifyContent: 'center' }}>
          <Animated.View style={[styles.card, card, styles.left, after]}>
            <Papers clock={clock} steps={steps} ahead={2} />
          </Animated.View>
          <Animated.View style={[styles.card, card, styles.right, next]}>
            <Papers clock={clock} steps={steps} ahead={1} />
          </Animated.View>
          <Animated.View style={[styles.card, card, styles.face, top, turn]}>
            <Papers clock={clock} steps={steps} ahead={0} />
            <Animated.View style={[styles.title, ink]} />
            <Animated.View style={[styles.rule, ink]} />
            <View style={styles.plates}>
              {plates.map((plate, i) => (
                <Animated.View key={i} style={[styles.plate, plate]}>
                  <Animated.View style={[styles.edge, edges[i]]} />
                </Animated.View>
              ))}
            </View>
          </Animated.View>
        </View>
      </Floating>
      <View style={styles.names}>
        {THEME_FACES.map((theme, i) => (
          <ThemeName key={theme.name} theme={theme} index={i} steps={steps} clock={clock} paper={paper} muted={muted} />
        ))}
      </View>
    </View>
  );
}

/**
 * Every theme's backdrop, one over another, on a card `ahead` themes on from the top one: on the
 * top card (0) only the theme showing, swapped while the card is edge on; under it, the theme
 * fading into the next one as the top card turns, so nothing under it changes all at once.
 */
function Papers({ clock, steps, ahead }: { clock: SharedValue<number>; steps: number; ahead: number }) {
  return (
    <View style={StyleSheet.absoluteFill}>
      {THEME_FACES.map((theme, i) => (
        <Paper key={theme.name} theme={theme} index={i} clock={clock} steps={steps} ahead={ahead} />
      ))}
    </View>
  );
}

function Paper({
  theme,
  index,
  clock,
  steps,
  ahead,
}: {
  theme: Face;
  index: number;
  clock: SharedValue<number>;
  steps: number;
  ahead: number;
}) {
  const style = useAnimatedStyle(() => {
    const { from, to, change } = phase(clock.get(), steps);
    if (ahead === 0) return { opacity: index === (change < 0.5 ? from : to) ? 1 : 0 };
    // The next theme fades in over this one, or this one fades out over it, whichever of the two
    // is drawn on top, so the card never shows through between them.
    const now = (from + ahead) % steps;
    const coming = (to + ahead) % steps;
    const comingOnTop = coming > now;
    if (index === now) return { opacity: comingOnTop ? 1 : 1 - change };
    if (index === coming) return { opacity: comingOnTop ? change : 1 };
    return { opacity: 0 };
  });
  return (
    <Animated.View style={[StyleSheet.absoluteFill, style]}>
      <Backdrop backdrop={theme.backdrop} scale={TEXTURE_SCALE} />
    </Animated.View>
  );
}

/** A theme's name, with a dot in its exercise colour, while its card is on top. */
function ThemeName({
  theme,
  index,
  steps,
  clock,
  paper,
  muted,
}: {
  theme: Face;
  index: number;
  steps: number;
  clock: SharedValue<number>;
  paper: string;
  muted: string;
}) {
  // Swaps as the card turns edge on: the old name goes just before, the new one comes just after.
  const style = useAnimatedStyle(() => {
    const { from, to, change } = phase(clock.get(), steps);
    const fade = (x: number) => Math.min(1, Math.max(0, x / 0.1));
    return { opacity: from === index ? fade(0.45 - change) : to === index ? fade(change - 0.55) : 0 };
  });
  return (
    <Animated.View style={[styles.name, { backgroundColor: paper }, style]}>
      <View style={[styles.dot, { backgroundColor: theme.edges[1] }]} />
      <Text numberOfLines={1} style={[styles.label, { color: muted }]}>
        {t(theme.name)}
      </Text>
    </Animated.View>
  );
}

/**
 * A theme as a little home screen, still: its backdrop, the name and its double rule in its ink,
 * and the four plates edged in its sections' colours. The cards on the themes screen.
 */
export function ThemeMiniCard({ face, height }: { face: Face; height: number }) {
  const width = Math.round(height * 0.62);
  return (
    <View style={[styles.card, styles.face, { position: 'relative', width, height, borderRadius: 6, borderColor: face.border, backgroundColor: face.backdrop.gradient[0] }]}>
      <View style={StyleSheet.absoluteFill}>
        <Backdrop backdrop={face.backdrop} scale={TEXTURE_SCALE} afterLayout />
      </View>
      <View style={[styles.title, { backgroundColor: face.ink }]} />
      <View style={[styles.rule, { backgroundColor: face.ink }]} />
      <View style={styles.plates}>
        {face.plates.map((plate, i) => (
          <View key={i} style={[styles.plate, { backgroundColor: plate, borderColor: face.border }]}>
            <View style={[styles.edge, { backgroundColor: face.edges[i] }]} />
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: { alignItems: 'center' },
  card: { position: 'absolute', borderWidth: StyleSheet.hairlineWidth * 2, overflow: 'hidden' },
  left: { transform: [{ translateX: -14 }, { rotate: '-9deg' }] },
  right: { transform: [{ translateX: 14 }, { rotate: '7deg' }] },
  face: { paddingHorizontal: '10%', paddingTop: '13%' },
  // The masthead and its double rule, then the four plates, as on the home screen.
  title: { height: 5, width: '62%', borderRadius: 1, marginBottom: 3 },
  rule: { height: 1.5, marginBottom: 6 },
  plates: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 4 },
  plate: { width: '46%', aspectRatio: 0.9, borderWidth: StyleSheet.hairlineWidth * 2, borderRadius: 2, overflow: 'hidden' },
  edge: { height: 2.5 },
  // The names sit on top of one another, centred under the deck.
  names: { height: 19, alignSelf: 'stretch', alignItems: 'center', marginTop: 4 },
  name: {
    position: 'absolute',
    alignSelf: 'center',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    borderRadius: 3,
    paddingHorizontal: 5,
    paddingVertical: 1,
  },
  dot: { width: 7, height: 7, borderRadius: 4 },
  label: { fontFamily: DISPLAY_ITALIC, fontSize: 13, lineHeight: 17 },
});
