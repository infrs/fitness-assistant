import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import type { Exercise } from '../../data/exercises';
import { CAPTION } from '../../fonts';
import { dirIcon, t } from '../../i18n';
import { usePalette } from '../../theme';
import { Text } from '../ui/Text';
import { EXERCISE_PICTURES } from './exercisePictures.generated';

/**
 * How an exercise starts and ends, side by side: the 3D body posed, its main muscles in crimson.
 * Only some exercises have them while they're being tried out, so they carry a tag saying so.
 * Nothing shows for the rest (see scripts/render-exercise-pictures.ts).
 */
export function StartEndPictures({ exercise }: { exercise: Exercise }) {
  const palette = usePalette();
  const pictures = EXERCISE_PICTURES[exercise.id];
  if (!pictures) return null;
  return (
    <View style={styles.block}>
      <View style={{ alignSelf: 'flex-start' }}>
        <TestingPicturesTag />
      </View>
      <View style={styles.row}>
        <Plate label={t('Start position')} source={pictures.start} aspect={pictures.aspect} />
        <Ionicons name={dirIcon('arrow-forward')} size={18} color={palette.textMuted} />
        <Plate label={t('End position')} source={pictures.end} aspect={pictures.aspect} />
      </View>
    </View>
  );
}

/** Whether an exercise has pictures of its start and end. */
export const hasPictures = (id: string) => id in EXERCISE_PICTURES;

/** Says an exercise's pictures are still being tried out: on its page, and on its row in the lists. */
export function TestingPicturesTag() {
  const palette = usePalette();
  return (
    <View style={[styles.tag, { backgroundColor: palette.cardPressed }]}>
      <Ionicons name="flask-outline" size={12} color={palette.textMuted} />
      <Text style={[styles.tagText, { color: palette.textMuted }]}>{t('Testing pictures')}</Text>
    </View>
  );
}

function Plate({ label, source, aspect }: { label: string; source: ImageSourcePropType; aspect: number }) {
  const palette = usePalette();
  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={label}
      style={[styles.plate, { backgroundColor: palette.card, borderColor: palette.border }]}
    >
      <Text style={[styles.label, { color: palette.textMuted }]} numberOfLines={1}>
        {label}
      </Text>
      {/* Sized by a box of its own, and filling it: on the web an image otherwise keeps its file's size. */}
      <View style={{ aspectRatio: aspect }}>
        <Image source={source} resizeMode="contain" style={styles.picture} accessibilityIgnoresInvertColors />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  block: { gap: 8 },
  // Like the exercise lists' tags.
  tag: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 4 },
  tagText: { fontSize: 12, fontWeight: '600' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  plate: { flex: 1, borderRadius: 10, borderWidth: 1, paddingTop: 8, paddingHorizontal: 4, paddingBottom: 4, overflow: 'hidden' },
  label: { ...CAPTION, fontSize: 14, lineHeight: 18, paddingHorizontal: 6 },
  picture: { width: '100%', height: '100%' },
});
