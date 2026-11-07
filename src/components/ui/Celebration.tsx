import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useEffect, useMemo } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import { DISPLAY_BOLD } from '../../fonts';
import { t } from '../../i18n';
import { endCelebration, useCelebration, type CelebratedBadge } from '../../support/celebration';
import { SupporterSeal } from './SupporterSeal';
import { Text } from './Text';

/**
 * How much of a show each badge gets: the diamond a long one, with light rays, a shower of
 * icy confetti and sparkles; the gold a shorter, calmer one in golds.
 */
const SHOWS: Record<CelebratedBadge, { pieces: number; colors: string[]; rays: boolean; bursts: number; ms: number; title: () => string; text: () => string }> = {
  diamond: {
    pieces: 64,
    colors: ['#e9fbff', '#9ee3fa', '#4cc0ef', '#2b8fd6', '#ffffff', '#c9d6ff'],
    rays: true,
    bursts: 16,
    ms: 5200,
    title: () => t('You’re a Diamond supporter!'),
    text: () => t('Thank you for keeping Body Atlas free. Every theme is yours, and your name goes in the credits.'),
  },
  gold: {
    pieces: 30,
    colors: ['#fff4c2', '#f6cf4a', '#d4a017', '#ffe08a'],
    rays: false,
    bursts: 8,
    ms: 3600,
    title: () => t('You’re a Gold supporter!'),
    text: () => t('Thank you for keeping Body Atlas free. Every theme is yours.'),
  },
};

/** A scattered but fixed number from 0 to 1 for piece `i`'s `k`th trait, so the confetti looks random and stays put if drawn again. */
const rand = (i: number, k: number) => {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/** Over every screen: the celebration for a badge just bought, until it ends or is tapped away. */
export function Celebration() {
  const now = useCelebration();
  if (!now) return null;
  return <Show key={now.key} badge={now.badge} />;
}

function Show({ badge }: { badge: CelebratedBadge }) {
  const show = SHOWS[badge];
  const { width, height } = useWindowDimensions();
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const timer = setTimeout(endCelebration, show.ms);
    return () => clearTimeout(timer);
  }, [show.ms]);

  // Each piece's own start, drift, spin, size and colour, made once.
  const pieces = useMemo(
    () =>
      Array.from({ length: reduceMotion ? 0 : show.pieces }, (_, i) => ({
        x: rand(i, 1) * width,
        drift: (rand(i, 2) - 0.5) * 160,
        spin: (rand(i, 3) - 0.5) * 1080,
        delay: rand(i, 4) * 900,
        fall: 2200 + rand(i, 5) * 1600,
        w: 6 + rand(i, 6) * 6,
        h: 10 + rand(i, 7) * 8,
        round: i % 3 === 0,
        color: show.colors[i % show.colors.length],
      })),
    [show, width, reduceMotion],
  );

  return (
    <Animated.View entering={FadeIn.duration(220)} exiting={FadeOut.duration(400)} style={StyleSheet.absoluteFill}>
      <Pressable accessibilityRole="button" accessibilityLabel={t('Close')} onPress={endCelebration} style={[StyleSheet.absoluteFill, styles.dim]}>
        {show.rays && !reduceMotion && <Rays size={Math.max(width, height) * 1.2} />}
        {!reduceMotion && <Burst count={show.bursts} color={show.colors[1]} />}
        {pieces.map((p, i) => (
          <Piece key={i} {...p} height={height} />
        ))}
        <Center badge={badge} title={show.title()} text={show.text()} />
      </Pressable>
    </Animated.View>
  );
}

/** The seal popping in with a spring, and the thanks under it. */
function Center({ badge, title, text }: { badge: CelebratedBadge; title: string; text: string }) {
  const pop = useSharedValue(0);
  useEffect(() => {
    pop.set(withDelay(150, withSpring(1, { damping: 9, stiffness: 140 })));
  }, [pop]);
  const sealStyle = useAnimatedStyle(() => ({ transform: [{ scale: 0.3 + pop.get() * 1.3 }], opacity: Math.min(1, pop.get() * 2) }));
  return (
    <View style={styles.center} pointerEvents="none">
      <Animated.View style={sealStyle}>
        <SupporterSeal badge={badge} />
      </Animated.View>
      <Animated.View entering={FadeIn.delay(450).duration(400)} style={styles.card}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.text}>{text}</Text>
      </Animated.View>
    </View>
  );
}

/** Light rays turning slowly behind the seal (the diamond's). */
function Rays({ size }: { size: number }) {
  const turn = useSharedValue(0);
  useEffect(() => {
    turn.set(withRepeat(withTiming(1, { duration: 12000, easing: Easing.linear }), -1));
  }, [turn]);
  const style = useAnimatedStyle(() => ({ transform: [{ rotate: `${turn.get() * 360}deg` }] }));
  return (
    <View style={styles.centerFill} pointerEvents="none">
      <Animated.View style={[{ width: size, height: size }, style]}>
        {Array.from({ length: 12 }, (_, i) => (
          <View key={i} style={[styles.ray, { height: size, transform: [{ rotate: `${i * 15}deg` }] }]} />
        ))}
      </Animated.View>
    </View>
  );
}

/** Sparkles flying out from the seal once. */
function Burst({ count, color }: { count: number; color: string }) {
  const go = useSharedValue(0);
  useEffect(() => {
    go.set(withDelay(200, withTiming(1, { duration: 1100, easing: Easing.out(Easing.cubic) })));
  }, [go]);
  return (
    <View style={styles.centerFill} pointerEvents="none">
      {Array.from({ length: count }, (_, i) => (
        <Spark key={i} go={go} angle={(i / count) * Math.PI * 2} color={color} far={110 + (i % 3) * 40} />
      ))}
    </View>
  );
}

function Spark({ go, angle, color, far }: { go: SharedValue<number>; angle: number; color: string; far: number }) {
  const style = useAnimatedStyle(() => {
    const p = go.get();
    return {
      opacity: p < 0.7 ? 1 : 1 - (p - 0.7) / 0.3,
      transform: [{ translateX: Math.cos(angle) * far * p }, { translateY: Math.sin(angle) * far * p }, { scale: 0.5 + p }],
    };
  });
  return (
    <Animated.View style={[styles.spark, style]}>
      <MaterialCommunityIcons name="star-four-points" size={14} color="#ffffff" style={{ textShadowColor: color, textShadowRadius: 6 }} />
    </Animated.View>
  );
}

/** A piece of confetti falling, drifting and spinning from above the screen to below it. */
function Piece({ x, drift, spin, delay, fall, w, h, round, color, height }: { x: number; drift: number; spin: number; delay: number; fall: number; w: number; h: number; round: boolean; color: string; height: number }) {
  const p = useSharedValue(0);
  useEffect(() => {
    p.set(withDelay(delay, withSequence(withTiming(1, { duration: fall, easing: Easing.in(Easing.quad) }))));
  }, [p, delay, fall]);
  const style = useAnimatedStyle(() => {
    const v = p.get();
    return {
      transform: [
        { translateX: x + Math.sin(v * Math.PI * 2) * drift * 0.3 + drift * v },
        { translateY: -40 + v * (height + 80) },
        { rotate: `${v * spin}deg` },
        { rotateX: `${v * spin * 0.7}deg` },
      ],
    };
  });
  return <Animated.View style={[styles.piece, { width: w, height: round ? w : h, borderRadius: round ? w / 2 : 2, backgroundColor: color }, style]} />;
}

const styles = StyleSheet.create({
  dim: { backgroundColor: 'rgba(8, 14, 24, 0.8)' },
  centerFill: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center' },
  ray: { position: 'absolute', alignSelf: 'center', width: 26, backgroundColor: 'rgba(190, 236, 255, 0.10)' },
  spark: { position: 'absolute' },
  piece: { position: 'absolute', top: 0, left: 0 },
  center: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, alignItems: 'center', justifyContent: 'center', gap: 28, padding: 32 },
  card: { maxWidth: 340, gap: 8, alignItems: 'center' },
  title: { fontFamily: DISPLAY_BOLD, fontSize: 26, lineHeight: 32, color: '#ffffff', textAlign: 'center' },
  text: { fontSize: 15, lineHeight: 22, color: '#e6eef6', textAlign: 'center' },
});
