import Ionicons from '@expo/vector-icons/Ionicons';
import { Image, StyleSheet, View } from 'react-native';
import { usePalette } from '../../theme';
import { EXERCISE_PICTURES } from './exercisePictures.generated';

/**
 * An exercise's start picture, small, in a hairline plate frame: the 3D body posed, its main
 * muscles in crimson. Exercises without pictures yet get the frame with a barbell in it.
 */
export function ExerciseThumb({ id, size = 52, wash = false }: { id: string; size?: number; wash?: boolean }) {
  const palette = usePalette();
  const pictures = EXERCISE_PICTURES[id];
  return (
    <View
      style={[
        styles.frame,
        { width: size, height: size, borderColor: palette.border, backgroundColor: wash ? palette.exerciseSoft : palette.card },
      ]}
    >
      {pictures ? (
        <Image fadeDuration={0} resizeMethod="resize" source={pictures.start} resizeMode="contain" style={styles.picture} accessibilityIgnoresInvertColors />
      ) : (
        <Ionicons name="barbell-outline" size={size * 0.42} color={palette.textMuted} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { borderWidth: 1, borderRadius: 8, overflow: 'hidden', alignItems: 'center', justifyContent: 'center' },
  picture: { width: '100%', height: '100%' },
});
