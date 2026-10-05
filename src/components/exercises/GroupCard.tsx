import { Image, Pressable, StyleSheet, View } from 'react-native';
import { subMusclesOf, type MuscleGroupInfo } from '../../data/muscles';
import { DISPLAY } from '../../fonts';
import { usePalette } from '../../theme';
import { Sheen } from '../ui/Sheen';
import { Text } from '../ui/Text';
import { GROUP_IMAGES } from './groupImages.generated';

interface GroupCardProps {
  group: MuscleGroupInfo;
  /** Exercises for the whole group. */
  count: number;
  /** Opens the group; leave out for the large card at the top of the group's page. */
  onPress?: () => void;
}

/** A muscle group: its name on a dark card, with the body on the right and the group highlighted. */
export function GroupCard({ group, count, onPress }: GroupCardProps) {
  const palette = usePalette();
  const hero = !onPress;
  const muscles = subMusclesOf(group.id).length;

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
      <Image source={GROUP_IMAGES[group.id]} resizeMode="cover" style={styles.image} accessibilityIgnoresInvertColors />
      <View style={[styles.text, hero && styles.heroText]}>
        <Text style={[styles.name, hero && styles.heroName, { color: palette.onAccent }]}>{group.label}</Text>
        <View>
          <Text style={[styles.meta, { color: palette.onAccent }]}>{count} exercises</Text>
          <Text style={[styles.meta, { color: palette.onAccent }]}>
            {muscles} {muscles === 1 ? 'muscle' : 'muscles'}
          </Text>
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
  name: { fontFamily: DISPLAY, fontSize: 24 },
  // Wide enough for the longest one-word names ("Hamstrings") without breaking them.
  heroText: { maxWidth: '62%' },
  heroName: { fontSize: 28 },
  meta: { fontSize: 11, lineHeight: 17, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 1.4, opacity: 0.7 },
});
