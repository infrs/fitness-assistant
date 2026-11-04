import { ScrollView, StyleSheet } from 'react-native';
import { MacroCalculator } from '../../components/foods/MacroCalculator';

/** The macro calculator on a screen of its own, from the food pages. */
export default function MacroCalculatorScreen() {
  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" keyboardDismissMode="on-drag">
      <MacroCalculator />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 48 },
});
