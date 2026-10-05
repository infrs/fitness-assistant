import { LinearGradient } from 'expo-linear-gradient';
import { StyleSheet } from 'react-native';

/**
 * A soft white gradient over a solid fill (selected chips, buttons), lighter at the top like a
 * polished surface. Put it first inside the filled view, which needs `overflow: 'hidden'`.
 */
export function Sheen() {
  return (
    <LinearGradient
      colors={['rgba(255,255,255,0.26)', 'rgba(255,255,255,0.06)', 'rgba(255,255,255,0)']}
      locations={[0, 0.55, 1]}
      style={styles.fill}
    />
  );
}

const styles = StyleSheet.create({
  fill: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, pointerEvents: 'none' },
});
