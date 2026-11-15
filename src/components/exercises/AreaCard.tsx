import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { DISPLAY } from '../../fonts';
import { usePalette } from '../../theme';
import { Text } from '../ui/Text';

interface AreaCardProps {
  title: string;
  /** The body with this area highlighted (groupImages.generated.ts). */
  image: ImageSourcePropType;
  /** Small lines under the title, like "130 exercises". */
  stats: string[];
  /** Opens the area; leave out for the large card at the top of its page. */
  onPress?: () => void;
  /** A row in a list of them, drawn as one group with rules between its rows. */
  grouped?: { first: boolean; last: boolean };
}

/**
 * A training area or muscle group as a plate: the body in grey with the area in red on the
 * page's paper, its name beside it, then how many exercises (in the exercise colour) and muscles.
 */
export function AreaCard({ title, image, stats, onPress, grouped }: AreaCardProps) {
  const palette = usePalette();
  const hero = !onPress;

  return (
    <Pressable
      onPress={onPress}
      disabled={hero}
      accessibilityRole={hero ? undefined : 'button'}
      style={({ pressed }) => [
        styles.card,
        hero && styles.hero,
        grouped && {
          borderRadius: 0,
          borderTopLeftRadius: grouped.first ? RADIUS : 0,
          borderTopRightRadius: grouped.first ? RADIUS : 0,
          borderBottomLeftRadius: grouped.last ? RADIUS : 0,
          borderBottomRightRadius: grouped.last ? RADIUS : 0,
          borderTopWidth: grouped.first ? 1 : StyleSheet.hairlineWidth,
          borderBottomWidth: grouped.last ? 1 : 0,
        },
        { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
      ]}
    >
      <Image fadeDuration={0} resizeMethod="resize" source={image} resizeMode="cover" style={styles.image} accessibilityIgnoresInvertColors />
      <View style={[styles.text, hero && styles.heroText]}>
        <Text style={[styles.name, hero && styles.heroName, { color: palette.text }]}>{title}</Text>
        <View style={{ gap: 1 }}>
          {stats.map((stat, i) => (
            <Text key={stat} style={[styles.meta, { color: i === 0 ? palette.exercise : palette.textMuted }]}>
              {stat}
            </Text>
          ))}
        </View>
      </View>
    </Pressable>
  );
}

const RADIUS = 10;

const styles = StyleSheet.create({
  card: { height: 124, borderRadius: RADIUS, borderWidth: 1, overflow: 'hidden', justifyContent: 'center' },
  hero: { height: 190 },
  // The picture fills the right part of the card, cropped top and bottom like a photo. The
  // explicit height overrides the size a bundled image otherwise takes from its file.
  image: { position: 'absolute', top: 0, end: 0, width: '58%', height: '100%' },
  text: { paddingHorizontal: 20, gap: 6, maxWidth: '55%' },
  // Wide enough for the longest one-word names without breaking them.
  heroText: { maxWidth: '62%' },
  name: { fontFamily: DISPLAY, fontSize: 25, lineHeight: 30 },
  heroName: { fontSize: 30, lineHeight: 36 },
  meta: { fontSize: 13, lineHeight: 18, fontWeight: '600' },
});
