import Ionicons from '@expo/vector-icons/Ionicons';
import { memo } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { DISPLAY_BOLD, DISPLAY_ITALIC } from '../../fonts';
import { t } from '../../i18n';
import { Backdrop } from '../ui/Backdrop';
import { Text } from '../ui/Text';
import { phase } from './plateClock';
import { THEME_FACES } from './ThemeFigure';

/** As the home's PLATE_TEXT_SCALE: the most these words grow with the phone's text size. */
const MAX_SCALE = 1.4;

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
}

/**
 * The themes plate as the themes themselves: the whole block is painted in one theme (its
 * backdrop, ink and the four sections' colours), and on each beat a slanted slash in the next
 * theme's colours sweeps across and leaves that theme behind it, round every theme.
 */
export const ThemeBlock = memo(function ThemeBlock({ clock, width, height, numeral, title, facts, flag }: ThemeBlockProps) {
  const steps = THEME_FACES.length;
  // The theme coming in shows from the start up to the slash, which crosses the block as it changes.
  const reveal = useAnimatedStyle(() => {
    const { change } = phase(clock.get(), steps);
    return { width: change * (width + SLASH * 2) };
  });
  const slash = useAnimatedStyle(() => {
    const { change } = phase(clock.get(), steps);
    return { opacity: change > 0 && change < 1 ? 1 : 0, // Centred on the edge of the theme coming in, so its straight edge never shows.
      transform: [{ translateX: change * (width + SLASH * 2) - SLASH / 2 }, { skewX: LEAN }], };
  });
  const block = { width, height, numeral, title, facts, flag };
  return (
    // At least `height`, and as tall as the words need at the phone's text size; every theme's
    // face fills the whole of it, so none is ever cut short.
    <View style={[styles.block, { width, minHeight: height }]}>
      {/* Unseen: the words laid out as a face lays them out, giving the block its height. */}
      <View style={styles.sizer} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
        <ThemeFace face={THEME_FACES[0]} sizer {...block} />
      </View>
      {/* The theme showing, until the next one has swept over it. */}
      <Faces clock={clock} steps={steps} which="from" {...block} />
      <Animated.View style={[styles.reveal, reveal]}>
        <View style={[styles.revealed, { width }]}>
          <Faces clock={clock} steps={steps} which="to" {...block} />
        </View>
      </Animated.View>
      <Animated.View style={[styles.slash, slash]}>
        <Slash clock={clock} steps={steps} />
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
    a.facts[0] === b.facts[0] &&
    a.facts[1] === b.facts[1]
  );
}

/** Every theme's block, one over another, the one showing (`from`) or coming in (`to`) seen. */
function Faces({ clock, steps, which, ...block }: { clock: SharedValue<number>; steps: number; which: 'from' | 'to' } & BlockProps) {
  return (
    <View style={StyleSheet.absoluteFill}>
      {THEME_FACES.map((face, i) => (
        <FaceLayer key={face.name} face={face} index={i} clock={clock} steps={steps} which={which} {...block} />
      ))}
    </View>
  );
}

interface BlockProps {
  width: number;
  height: number;
  numeral: string;
  title: string;
  facts: [string, string];
  flag?: string;
}

function FaceLayer({ face, index, clock, steps, which, ...block }: { face: Face; index: number; clock: SharedValue<number>; steps: number; which: 'from' | 'to' } & BlockProps) {
  const style = useAnimatedStyle(() => {
    const p = phase(clock.get(), steps);
    return { opacity: p[which] === index ? 1 : 0 };
  });
  return (
    <Animated.View style={[StyleSheet.absoluteFill, style]}>
      <ThemeFace face={face} {...block} />
    </Animated.View>
  );
}

/**
 * One theme's block: its backdrop, a little home screen of the four plates in its colours, and the
 * plate's name and facts in its ink, with the theme's name.
 */
function ThemeFace({ face, height, numeral, title, facts, flag, sizer = false }: { face: Face; sizer?: boolean } & BlockProps) {
  const swatch = Math.min(Math.round(height * 0.3), 34);
  return (
    <View style={sizer ? null : styles.fill}>
      {!sizer && <Backdrop backdrop={face.backdrop} scale={0.5} />}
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
            <Text style={[styles.numeral, { color: face.muted }]} maxFontSizeMultiplier={MAX_SCALE}>
              {numeral}
            </Text>
            <Text style={[styles.title, { color: face.ink }]} numberOfLines={1} maxFontSizeMultiplier={MAX_SCALE}>
              {title}
            </Text>
          </View>
          {facts.map((fact) => (
            <Text key={fact} style={[styles.fact, { color: face.ink }]} numberOfLines={1} maxFontSizeMultiplier={MAX_SCALE}>
              {fact}
            </Text>
          ))}
          <View style={styles.nameRow}>
            <View style={[styles.dot, { backgroundColor: face.edges[1] }]} />
            <Text style={[styles.name, { color: face.muted }]} numberOfLines={1} maxFontSizeMultiplier={MAX_SCALE}>
              {t(face.name)}
            </Text>
            {flag && (
              <View style={[styles.flag, { borderColor: face.edges[1] }]}>
                <Ionicons name="gift-outline" size={12} color={face.ink} />
                <Text style={[styles.flagLabel, { color: face.ink }]} numberOfLines={1} maxFontSizeMultiplier={MAX_SCALE}>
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
function Slash({ clock, steps }: { clock: SharedValue<number>; steps: number }) {
  return (
    <View style={StyleSheet.absoluteFill}>
      {THEME_FACES.map((face, i) => (
        <SlashBands key={face.name} face={face} index={i} clock={clock} steps={steps} />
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
  block: { flexGrow: 1, overflow: 'hidden' },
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
