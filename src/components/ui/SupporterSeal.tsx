import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  cancelAnimation,
  Easing,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
  type SharedValue,
} from 'react-native-reanimated';
import Svg, { Defs, LinearGradient, Path, Stop } from 'react-native-svg';
import { DISPLAY_BOLD } from '../../fonts';
import { t } from '../../i18n';
import { Text } from './Text';
import type { BADGES } from './SupporterBadge';

type Badge = keyof typeof BADGES;

/**
 * Each badge's look: the gem's gradient (light to deep), its rim, the capsule's tint and ink,
 * and how many sparkles twinkle round it. Diamond is icy and lively; gold warm and calmer.
 */
const LOOKS = {
  diamond: {
    gem: ['#e9fbff', '#7fd8f6', '#2b8fd6', '#1a4fa3'],
    rim: '#bdeeff',
    ink: '#1d6fb4',
    tint: ['#e7f8ff', '#cdeeff'],
    edge: '#5cc4ee',
    sparkles: 3,
    icon: 'diamond-stone',
    title: 'Diamond',
  },
  gold: {
    gem: ['#fff4c2', '#f6cf4a', '#d4a017', '#9a6a06'],
    rim: '#ffe9a0',
    ink: '#8a5d00',
    tint: ['#fff8de', '#ffecb0'],
    edge: '#d9ac2c',
    sparkles: 1,
    icon: 'medal',
    title: 'Gold',
  },
} as const;

/** Where the sparkles sit round the gem, and when each twinkles in its round. */
const SPARKLES = [
  { top: -3, start: 30, size: 11, delay: 0 },
  { top: 26, start: -4, size: 9, delay: 900 },
  { top: 30, start: 34, size: 7, delay: 1700 },
] as const;

/** One round of the sheen and the sparkles. */
const ROUND_MS = 4200;

/**
 * A supporter's seal, beside the app's name on the home screen: a cut gem in a medallion, the
 * badge's name in a capsule, a sheen sweeping across now and then, and sparkles twinkling round
 * the gem. Still under reduce motion, and while `moving` is false: the screen it's on is out of
 * view. Left sparkling out of sight, it had the phone draw every frame for nothing.
 */
export function SupporterSeal({ badge, moving = true }: { badge: Badge; moving?: boolean }) {
  const look = LOOKS[badge];
  const reduceMotion = useReducedMotion();
  const clock = useSharedValue(0);
  useEffect(() => {
    if (reduceMotion || !moving) return;
    clock.set(withRepeat(withSequence(withTiming(0, { duration: 0 }), withTiming(1, { duration: ROUND_MS, easing: Easing.linear })), -1));
    return () => cancelAnimation(clock);
  }, [clock, reduceMotion, moving]);

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={t(badge === 'diamond' ? 'Diamond supporter' : 'Gold supporter')}
      style={[styles.capsule, { borderColor: look.edge, backgroundColor: look.tint[0] }]}
    >
      <View style={[StyleSheet.absoluteFill, styles.tint, { backgroundColor: look.tint[1] }]} />
      <Sheen clock={clock} />
      <View style={styles.gemBox}>
        <Gem look={look} />
        {SPARKLES.slice(0, look.sparkles).map((s, i) => (
          <Sparkle key={i} clock={clock} {...s} color={look.edge} />
        ))}
      </View>
      <View style={styles.words}>
        <Text style={[styles.title, { color: look.ink }]} numberOfLines={1} maxFontSizeMultiplier={1.2}>
          {badge === 'diamond' ? t('Diamond') : t('Gold')}
        </Text>
        <Text style={[styles.subtitle, { color: look.ink }]} numberOfLines={1} maxFontSizeMultiplier={1.2}>
          {t('Supporter')}
        </Text>
      </View>
    </View>
  );
}

/** The medallion: a faceted gem shape with a light-to-deep gradient, a bright rim, and the badge's mark. */
function Gem({ look }: { look: (typeof LOOKS)[Badge] }) {
  const id = `gem-${look.title}`;
  return (
    <View style={styles.gem}>
      <Svg width={38} height={38} viewBox="0 0 38 38">
        <Defs>
          <LinearGradient id={id} x1="0" y1="0" x2="1" y2="1">
            {look.gem.map((color, i) => (
              <Stop key={color} offset={i / (look.gem.length - 1)} stopColor={color} />
            ))}
          </LinearGradient>
        </Defs>
        {/* An octagon, like a cut stone seen from above, its facets as lighter lines. */}
        <Path d="M12 2 H26 L36 12 V26 L26 36 H12 L2 26 V12 Z" fill={`url(#${id})`} stroke={look.rim} strokeWidth={2} />
        <Path d="M12 2 L19 12 L26 2 M36 12 L26 19 L36 26 M26 36 L19 26 L12 36 M2 26 L12 19 L2 12" stroke="#ffffff" strokeOpacity={0.45} strokeWidth={1} fill="none" />
      </Svg>
      <MaterialCommunityIcons name={look.icon} size={17} color="#ffffff" style={styles.mark} />
    </View>
  );
}

/** A band of light crossing the capsule once a round. */
function Sheen({ clock }: { clock: SharedValue<number> }) {
  const style = useAnimatedStyle(() => {
    const p = clock.get();
    // Crosses in the first third of the round, then waits.
    const x = p < 0.33 ? -40 + (p / 0.33) * 200 : 200;
    return { transform: [{ translateX: x }, { skewX: '-20deg' }] };
  });
  return <Animated.View pointerEvents="none" style={[styles.sheen, style]} />;
}

/** A four-pointed sparkle that grows and fades once a round, at its own moment. */
function Sparkle({ clock, top, start, size, delay, color }: { clock: SharedValue<number>; top: number; start: number; size: number; delay: number; color: string }) {
  const at = delay / ROUND_MS;
  const style = useAnimatedStyle(() => {
    const p = (clock.get() - at + 1) % 1;
    const s = p < 0.18 ? Math.sin((p / 0.18) * Math.PI) : 0;
    return { opacity: s, transform: [{ scale: 0.4 + s * 0.8 }, { rotate: `${s * 45}deg` }] };
  });
  return (
    <Animated.View pointerEvents="none" style={[styles.sparkle, { top, start }, style]}>
      <MaterialCommunityIcons name="star-four-points" size={size} color="#ffffff" style={{ textShadowColor: color, textShadowRadius: 4 }} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  capsule: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingStart: 4,
    paddingEnd: 12,
    paddingVertical: 3,
    borderRadius: 26,
    borderWidth: 1.5,
    overflow: 'hidden',
  },
  tint: { opacity: 0.6, start: '45%' },
  sheen: { position: 'absolute', top: -6, bottom: -6, width: 22, backgroundColor: 'rgba(255, 255, 255, 0.55)' },
  gemBox: { width: 40, height: 40, alignItems: 'center', justifyContent: 'center' },
  gem: { width: 38, height: 38, alignItems: 'center', justifyContent: 'center' },
  mark: { position: 'absolute' },
  sparkle: { position: 'absolute' },
  words: { gap: 0 },
  title: { fontFamily: DISPLAY_BOLD, fontSize: 15, lineHeight: 18 },
  subtitle: { fontSize: 10, lineHeight: 12, fontWeight: '700', letterSpacing: 1, textTransform: 'uppercase' },
});
