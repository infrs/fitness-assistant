import Ionicons from '@expo/vector-icons/Ionicons';
import { memo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedReaction, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { DISPLAY_BOLD, DISPLAY_ITALIC } from '../../fonts';
import { isRTL, t } from '../../i18n';
import { Backdrop } from '../ui/Backdrop';
import { Text } from '../ui/Text';
import { phase } from './plateClock';
import { THEME_FACES } from './ThemeFigure';


type Face = (typeof THEME_FACES)[number];

/** How wide the slash that sweeps the next theme in is, and how far it leans. */
const SLASH = 48;
const LEAN = '-18deg';

interface ThemeBlockProps {
  clock: SharedValue<number>;
  width: number;
  height: number;
  numeral: string;
  title: string;
  /** Two short facts, a line each. */
  facts: [string, string];
  /** Something waiting inside, like today's free card. */
  flag?: string;
  /** The words' size against the usual, which the home works out from the room it has. */
  textScale: number;
}

/**
 * The themes plate as the themes themselves: the whole block is painted in one theme (its
 * backdrop, ink and the four sections' colours), and on each beat a slanted slash in the next
 * theme's colours sweeps across and leaves that theme behind it, round every theme.
 */
export const ThemeBlock = memo(function ThemeBlock({ clock, width: estimate, height, numeral, title, facts, flag, textScale }: ThemeBlockProps) {
  const steps = THEME_FACES.length;
  // The block takes the width its plate really has, which on some phones comes out a little
  // narrower than the screen's width says (rounding, display size, insets): drawn at the width
  // worked out from the screen, its far side was cut off by the plate's edge, by a different
  // amount on each phone. The estimate only stands in until it's measured.
  const [measured, setMeasured] = useState<{ width: number; height: number } | null>(null);
  const width = measured?.width || estimate;
  // The faces' backdrops are drawn at the block's size from the start (see Backdrop), so a theme
  // coming in is drawn once, not first at a guess and then again at the size it measured.
  const faceHeight = measured?.height || height;
  // The slash crosses from the start side, which is the right in Arabic; moves aren't mirrored.
  const across = isRTL() ? -1 : 1;
  // The theme coming in shows from the start up to the slash, which crosses the block as it changes.
  const reveal = useAnimatedStyle(() => {
    const { change } = phase(clock.get(), steps);
    return { width: change * (width + SLASH * 2) };
  });
  const slash = useAnimatedStyle(() => {
    const { change } = phase(clock.get(), steps);
    return { opacity: change > 0 && change < 1 ? 1 : 0, // Centred on the edge of the theme coming in, so its straight edge never shows.
      transform: [{ translateX: across * (change * (width + SLASH * 2) - SLASH / 2) }, { skewX: LEAN }], };
  });
  // Only the theme showing and the next two are drawn, not every theme twice over: each is a
  // whole little home screen on its own SVG backdrop, and all of them at once (27, most unseen)
  // made the home slow to draw and to come back to. When a change ends the window moves on by
  // one, well before the next change needs the theme it adds.
  const [base, setBase] = useState(0);
  useAnimatedReaction(
    () => Math.floor(clock.get()) % steps,
    (now, before) => {
      if (now !== before) scheduleOnRN(setBase, now);
    },
    [steps],
  );
  const shown = [base, (base + 1) % steps, (base + 2) % steps];
  const block = { width, height, faceHeight, numeral, title, facts, flag, textScale };
  return (
    // At least `height`, and as tall as the words need at the phone's text size; every theme's
    // face fills the whole of it, so none is ever cut short.
    <View
      style={[styles.block, { minHeight: height }]}
      onLayout={(event) => {
        // Not rounded: a theme coming in drawn even a fraction narrower than the block left a
        // sliver of the one before along the far edge until the change was over.
        const { width: w, height: h } = event.nativeEvent.layout;
        if (w <= 0 || h <= 0) return;
        if (!measured || Math.abs(w - measured.width) > 0.01 || Math.abs(h - measured.height) > 0.5) setMeasured({ width: w, height: h });
      }}
    >
      {/* Unseen: the words laid out as a face lays them out, giving the block its height. */}
      <View style={styles.sizer} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <ThemeFace face={THEME_FACES[0]} sizer {...block} />
      </View>
      {/* The theme showing, until the next one has swept over it. */}
      <Faces clock={clock} steps={steps} which="from" shown={shown} {...block} />
      <Animated.View style={[styles.reveal, reveal]}>
        {/* A pixel wider than the block, which clips it, so no edge of the theme before peeks out. */}
        <View style={[styles.revealed, { width: width + 1 }]}>
          <Faces clock={clock} steps={steps} which="to" shown={shown} {...block} />
        </View>
      </Animated.View>
      <Animated.View style={[styles.slash, slash]}>
        <Slash clock={clock} steps={steps} shown={shown} />
      </Animated.View>
    </View>
  );
}, sameBlock);

/** The facts come as a new pair on each drawing of the home: the same words draw nothing again. */
function sameBlock(a: ThemeBlockProps, b: ThemeBlockProps) {
  return (
    a.clock === b.clock &&
    a.width === b.width &&
    a.height === b.height &&
    a.numeral === b.numeral &&
    a.title === b.title &&
    a.flag === b.flag &&
    a.textScale === b.textScale &&
    a.facts[0] === b.facts[0] &&
    a.facts[1] === b.facts[1]
  );
}

/** The themes near the one showing, one over another, the one showing (`from`) or coming in (`to`) seen. */
function Faces({ clock, steps, which, shown, ...block }: { clock: SharedValue<number>; steps: number; which: 'from' | 'to'; shown: number[] } & BlockProps) {
  return (
    <View style={StyleSheet.absoluteFill}>
      {shown.map((i) => (
        <FaceLayer key={THEME_FACES[i].name} face={THEME_FACES[i]} index={i} clock={clock} steps={steps} which={which} {...block} />
      ))}
    </View>
  );
}

interface BlockProps {
  width: number;
  height: number;
  /** The block's measured height, which its words can make more than `height`. */
  faceHeight: number;
  numeral: string;
  title: string;
  facts: [string, string];
  flag?: string;
  textScale: number;
}

/** Kept as it is while the window of themes moves on, so a theme already drawn isn't drawn again. */
const FaceLayer = memo(function FaceLayer({ face, index, clock, steps, which, ...block }: { face: Face; index: number; clock: SharedValue<number>; steps: number; which: 'from' | 'to' } & BlockProps) {
  const style = useAnimatedStyle(() => {
    const p = phase(clock.get(), steps);
    return { opacity: p[which] === index ? 1 : 0 };
  });
  return (
    <Animated.View style={[StyleSheet.absoluteFill, style]}>
      <ThemeFace face={face} {...block} />
    </Animated.View>
  );
});

/**
 * One theme's block: its backdrop, a little home screen of the four plates in its colours, and the
 * plate's name and facts in its ink, with the theme's name.
 */
function ThemeFace({ face, width, height, faceHeight, numeral, title, facts, flag, textScale, sizer = false }: { face: Face; sizer?: boolean } & BlockProps) {
  const swatch = Math.min(Math.round(height * 0.3), 34);
  // The words at the size the home has room for, not the phone's own (see the home's textScale).
  const size = (style: { fontSize: number; lineHeight: number }) => ({ fontSize: style.fontSize * textScale, lineHeight: style.lineHeight * textScale });
  return (
    <View style={sizer ? null : styles.fill}>
      {!sizer && <Backdrop backdrop={face.backdrop} scale={0.5} width={width} height={faceHeight} />}
      <View style={[styles.edge, { backgroundColor: face.edges[0] }]} />
      <View style={styles.face}>
        <View style={[styles.mini, { borderColor: face.border }]}>
          {face.plates.map((plate, i) => (
            <View key={i} style={[styles.miniPlate, { width: swatch, height: swatch, backgroundColor: plate, borderColor: face.border }]}>
              <View style={[styles.miniEdge, { backgroundColor: face.edges[i] }]} />
            </View>
          ))}
        </View>
        <View style={styles.words}>
          <View style={styles.titleRow}>
            <Text style={[styles.numeral, size(styles.numeral), { color: face.muted }]} allowFontScaling={false}>
              {numeral}
            </Text>
            <Text style={[styles.title, size(styles.title), { color: face.ink }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.6} allowFontScaling={false}>
              {title}
            </Text>
          </View>
          {facts.map((fact) => (
            <Text key={fact} style={[styles.fact, size(styles.fact), { color: face.ink }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7} allowFontScaling={false}>
              {fact}
            </Text>
          ))}
          <View style={styles.nameRow}>
            <View style={[styles.dot, { backgroundColor: face.edges[1] }]} />
            <Text style={[styles.name, size(styles.name), { color: face.muted }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7} allowFontScaling={false}>
              {t(face.name)}
            </Text>
            {flag && (
              <View style={[styles.flag, { borderColor: face.edges[1] }]}>
                <Ionicons name="gift-outline" size={12} color={face.ink} />
                <Text style={[styles.flagLabel, size(styles.flagLabel), { color: face.ink }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7} allowFontScaling={false}>
                  {flag}
                </Text>
              </View>
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

/** The slash: two bands, in the incoming theme's exercise and food colours. */
function Slash({ clock, steps, shown }: { clock: SharedValue<number>; steps: number; shown: number[] }) {
  return (
    <View style={StyleSheet.absoluteFill}>
      {shown.map((i) => (
        <SlashBands key={THEME_FACES[i].name} face={THEME_FACES[i]} index={i} clock={clock} steps={steps} />
      ))}
    </View>
  );
}

function SlashBands({ face, index, clock, steps }: { face: Face; index: number; clock: SharedValue<number>; steps: number }) {
  const style = useAnimatedStyle(() => ({ opacity: phase(clock.get(), steps).to === index ? 1 : 0 }));
  return (
    <Animated.View style={[StyleSheet.absoluteFill, styles.bands, style]}>
      <View style={{ flex: 3, backgroundColor: face.edges[1] }} />
      <View style={{ flex: 2, backgroundColor: face.edges[2] }} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  block: { flexGrow: 1, alignSelf: 'stretch', overflow: 'hidden' },
  sizer: { opacity: 0, pointerEvents: 'none' },
  fill: { flex: 1 },
  reveal: { position: 'absolute', top: 0, bottom: 0, start: 0, overflow: 'hidden' },
  revealed: { position: 'absolute', top: 0, bottom: 0, start: 0 },
  slash: { position: 'absolute', start: 0, top: '-20%', height: '140%', width: SLASH, pointerEvents: 'none' },
  bands: { flexDirection: 'row' },
  edge: { height: 4 },
  face: { flexGrow: 1, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 14, paddingVertical: 7 },
  // The four plates of a home screen, as the theme paints them.
  mini: { flexDirection: 'row', flexWrap: 'wrap', width: 'auto', maxWidth: 86, gap: 4, padding: 5, borderRadius: 6, borderWidth: StyleSheet.hairlineWidth * 2 },
  miniPlate: { borderRadius: 3, borderWidth: StyleSheet.hairlineWidth * 2, overflow: 'hidden' },
  miniEdge: { height: 3 },
  words: { flex: 1, gap: 2 },
  titleRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  numeral: { fontFamily: DISPLAY_ITALIC, fontSize: 15, lineHeight: 22, minWidth: 18 },
  title: { flex: 1, fontFamily: DISPLAY_BOLD, fontSize: 18, lineHeight: 22 },
  fact: { fontSize: 12, lineHeight: 16, fontWeight: '600', fontVariant: ['tabular-nums'] },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 3 },
  dot: { width: 7, height: 7, borderRadius: 4 },
  name: { flexShrink: 1, fontFamily: DISPLAY_ITALIC, fontSize: 13, lineHeight: 17 },
  flag: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingHorizontal: 5, paddingVertical: 1, borderRadius: 5, borderWidth: 1, marginStart: 'auto' },
  flagLabel: { fontSize: 10, lineHeight: 13, fontWeight: '700' },
});
