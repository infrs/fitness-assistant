import { Image, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { DISPLAY_ITALIC } from '../../fonts';
import { t } from '../../i18n';
import { Text } from '../ui/Text';
import { phase } from './plateClock';

/** The upper body's three layers, rendered from the 3D body by scripts/render-plate-images.ts. */
const LAYERS: readonly { label: string; image: ImageSourcePropType }[] = [
  { label: 'Muscles', image: require('../../../assets/home-plates/muscles.webp') },
  { label: 'Organs', image: require('../../../assets/home-plates/organs.webp') },
  { label: 'Bones', image: require('../../../assets/home-plates/bones.webp') },
];

interface AnatomyFigureProps {
  clock: SharedValue<number>;
  width: number;
  height: number;
  /** The plate's paper, and its ink, for the line that sweeps down the body. */
  paper: string;
  ink: string;
  /** The muted text colour, for the caption naming the layer. */
  muted: string;
  /** Each layer's colour, for the dot by its name: muscles, organs, bones. */
  dots: readonly [string, string, string];
}

/**
 * The body's layers in turn, like peeling them on the 3D body: a line sweeps from head to hips,
 * and the next layer shows behind it. After the bones come the muscles again, so it goes round.
 *
 * Only what can be seen is drawn: the layer showing and, while it sweeps in, the next one. The
 * layers under them are hidden (a view with no opacity isn't drawn at all), as drawing four whole
 * pictures over one another on every frame of a change made older phones stutter.
 */
export function AnatomyFigure({ clock, width, height, paper, ink, muted, dots }: AnatomyFigureProps) {
  const size = { width, height };
  // The first picture, until the first sweep has covered it.
  const base = useAnimatedStyle(() => ({ opacity: Math.floor(clock.get()) === 0 ? 1 : 0 }));
  return (
    // Clipped: each sweep's window waits above the figure until its turn.
    <View style={[size, { overflow: 'hidden' }]}>
      <Animated.View style={base}>
        <Image fadeDuration={0} source={LAYERS[0].image} style={size} resizeMode="contain" resizeMethod="resize" />
      </Animated.View>
      {/* The organs, the bones and the muscles once more, each swept in over the one before. */}
      {[1, 2, 0].map((layer, i) => (
        <Sweep key={i} step={i} clock={clock} image={LAYERS[layer].image} width={width} height={height} paper={paper} ink={ink} />
      ))}
      {LAYERS.map((layer, i) => (
        <LayerName key={layer.label} label={t(layer.label)} layer={i} clock={clock} color={muted} dot={dots[i]} paper={paper} />
      ))}
    </View>
  );
}

/** A layer showing from the top down, as the clock goes from `step` to the next. */
function Sweep({
  step,
  clock,
  image,
  width,
  height,
  paper,
  ink,
}: {
  step: number;
  clock: SharedValue<number>;
  image: ImageSourcePropType;
  width: number;
  height: number;
  paper: string;
  ink: string;
}) {
  const reveal = useAnimatedStyle(() => {
    const now = clock.get();
    const whole = Math.floor(now);
    const { change } = phase(now, LAYERS.length);
    const done = whole > step;
    const showing = done ? 1 : whole === step ? change : 0;
    // Drawn only while it's the layer on top (the last one swept in) or the one sweeping in now;
    // the ones it covers, and the ones still to come, aren't drawn at all.
    const visible = whole === step + 1 || (whole === step && change > 0);
    // Moved rather than resized, so the sweep never lays the plate out again as it goes.
    return { opacity: visible ? 1 : 0, transform: [{ translateY: (showing - 1) * height }] };
  });
  // The layer stays put while its window slides down over it.
  const hold = useAnimatedStyle(() => {
    const now = clock.get();
    const { change } = phase(now, LAYERS.length);
    const done = Math.floor(now) > step;
    const showing = done ? 1 : Math.floor(now) === step ? change : 0;
    return { transform: [{ translateY: (1 - showing) * height }] };
  });
  // The line rides the edge only while it moves.
  const line = useAnimatedStyle(() => {
    const now = clock.get();
    const moving = Math.floor(now) === step && phase(now, LAYERS.length).change > 0;
    return { opacity: moving ? 1 : 0 };
  });
  return (
    // On paper, so it covers the layer before it rather than showing through to it.
    <Animated.View style={[styles.sweep, { width, height, backgroundColor: paper }, reveal]}>
      <Animated.View style={hold}>
        {/* Decoded at the plate's size rather than the picture's, so each frame moves less. */}
        <Image fadeDuration={0} source={image} style={{ width, height }} resizeMode="contain" resizeMethod="resize" />
      </Animated.View>
      <Animated.View style={[styles.edge, { backgroundColor: paper }, line]}>
        <View style={[styles.line, { backgroundColor: ink }]} />
      </Animated.View>
    </Animated.View>
  );
}

/** The open layer's name under the body, swapping as the next layer sweeps in. */
function LayerName({
  label,
  layer,
  clock,
  color,
  dot,
  paper,
}: {
  label: string;
  layer: number;
  clock: SharedValue<number>;
  color: string;
  dot: string;
  paper: string;
}) {
  // Swaps as the sweep reaches the foot of the plate: the old name fades just before, the new just after.
  const style = useAnimatedStyle(() => {
    const { from, to, change } = phase(clock.get(), LAYERS.length);
    const fade = (x: number) => Math.min(1, Math.max(0, x / 0.08));
    return { opacity: from === layer ? fade(0.88 - change) : to === layer ? fade(change - 0.9) : 0 };
  });
  return (
    <Animated.View style={[styles.name, { backgroundColor: paper }, style]}>
      <View style={[styles.dot, { backgroundColor: dot }]} />
      <Text style={[styles.label, { color }]}>{label}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  sweep: { position: 'absolute', top: 0, start: 0, overflow: 'hidden' },
  // A hairline of ink on a wider band of paper, like the leader lines on the body, so it reads over any layer.
  edge: { position: 'absolute', start: 0, end: 0, bottom: 0, height: 3, justifyContent: 'center' },
  line: { height: StyleSheet.hairlineWidth * 2 },
  // Set on paper at the foot of the plate, like the legend of a figure.
  name: {
    position: 'absolute',
    bottom: 6,
    start: 6,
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
