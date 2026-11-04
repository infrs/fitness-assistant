import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { DISPLAY_BOLD, DISPLAY_ITALIC } from '../../fonts';
import { t } from '../../i18n';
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
}

/**
 * The themes plate as the themes themselves: the whole block is painted in one theme (its
 * backdrop, ink and the four sections' colours), and on each beat a slanted slash in the next
 * theme's colours sweeps across and leaves that theme behind it, round every theme.
 */
export function ThemeBlock({ clock, width, height, numeral, title, facts, flag }: ThemeBlockProps) {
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
  return (
    <View style={{ width, height, overflow: 'hidden' }}>
      {/* The theme showing, until the next one has swept over it. */}
      <Faces clock={clock} steps={steps} which="from" width={width} height={height} numeral={numeral} title={title} facts={facts} flag={flag} />
      <Animated.View style={[styles.reveal, { height }, reveal]}>
        <Faces clock={clock} steps={steps} which="to" width={width} height={height} numeral={numeral} title={title} facts={facts} flag={flag} />
      </Animated.View>
      <Animated.View pointerEvents="none" style={[styles.slash, { height: height * 1.4, top: -height * 0.2 }, slash]}>
        <Slash clock={clock} steps={steps} />
      </Animated.View>
    </View>
  );
}

/** Every theme's block, one over another, the one showing (`from`) or coming in (`to`) seen. */
function Faces({ clock, steps, which, ...block }: { clock: SharedValue<number>; steps: number; which: 'from' | 'to' } & BlockProps) {
  return (
    <View style={{ width: block.width, height: block.height }}>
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
function ThemeFace({ face, width, height, numeral, title, facts, flag }: { face: Face } & BlockProps) {
  const swatch = Math.min(Math.round(height * 0.3), 34);
  return (
    <View style={{ width, height }}>
      <Backdrop backdrop={face.backdrop} scale={0.5} />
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
            <Text style={[styles.numeral, { color: face.muted }]}>{numeral}</Text>
            <Text style={[styles.title, { color: face.ink }]} numberOfLines={1}>
              {title}
            </Text>
          </View>
          {facts.map((fact) => (
            <Text key={fact} style={[styles.fact, { color: face.ink }]} numberOfLines={1}>
              {fact}
            </Text>
          ))}
          <View style={styles.nameRow}>
            <View style={[styles.dot, { backgroundColor: face.edges[1] }]} />
            <Text style={[styles.name, { color: face.muted }]} numberOfLines={1}>
              {t(face.name)}
            </Text>
            {flag && (
              <View style={[styles.flag, { borderColor: face.edges[1] }]}>
                <Ionicons name="gift-outline" size={12} color={face.ink} />
                <Text style={[styles.flagLabel, { color: face.ink }]} numberOfLines={1}>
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
  reveal: { position: 'absolute', top: 0, start: 0, overflow: 'hidden' },
  slash: { position: 'absolute', start: 0, width: SLASH },
  bands: { flexDirection: 'row' },
  edge: { height: 4 },
  face: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 14 },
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
