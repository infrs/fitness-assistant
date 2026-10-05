import { Image, Pressable, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { DISPLAY } from '../../fonts';
import { usePalette } from '../../theme';
import { Sheen } from '../ui/Sheen';
import { Text } from '../ui/Text';

interface AreaCardProps {
  title: string;
  /** The body with this area highlighted (groupImages.generated.ts). */
  image: ImageSourcePropType;
  /** Small lines under the title, like "130 exercises". */
  stats: string[];
  /** Opens the area; leave out for the large card at the top of its page. */
  onPress?: () => void;
}

/** A training area or muscle group: its name on a dark card, with the body on the right and the area highlighted. */
export function AreaCard({ title, image, stats, onPress }: AreaCardProps) {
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
        { backgroundColor: palette.exercise, opacity: pressed ? 0.9 : 1 },
      ]}
    >
      <Sheen />
      <Image source={image} resizeMode="cover" style={styles.image} accessibilityIgnoresInvertColors />
      <View style={[styles.text, hero && styles.heroText]}>
        <Text style={[styles.name, hero && styles.heroName, { color: palette.onAccent }]}>{title}</Text>
        <View>
          {stats.map((stat) => (
            <Text key={stat} style={[styles.meta, { color: palette.onAccent }]}>
              {stat}
            </Text>
          ))}
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { height: 124, borderRadius: 20, overflow: 'hidden', justifyContent: 'center' },
  hero: { height: 190 },
  // The picture fills the right part of the card, cropped top and bottom like a photo. The
  // explicit height overrides the size a bundled image otherwise takes from its file.
  image: { position: 'absolute', top: 0, right: 0, width: '58%', height: '100%' },
  text: { paddingHorizontal: 22, gap: 6, maxWidth: '55%' },
  // Wide enough for the longest one-word names without breaking them.
  heroText: { maxWidth: '62%' },
  name: { fontFamily: DISPLAY, fontSize: 24 },
  heroName: { fontSize: 28 },
  meta: { fontSize: 11, lineHeight: 17, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1.4, opacity: 0.7 },
});
