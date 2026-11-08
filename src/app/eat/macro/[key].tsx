import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MacroBreakdown } from '../../../components/eat/DayBreakdown';
import { dayKey } from '../../../data/journal';
import { isMacroKey } from '../../../data/macros';
import { NUTRIENTS_BY_KEY } from '../../../data/nutrients';
import { t } from '../../../i18n';

/** One macronutrient's day, from the tracker's protein, carbs, fiber or fat. */
export default function MacroScreen() {
  const { key, date } = useLocalSearchParams<{ key: string; date?: string }>();
  const macro = isMacroKey(key) ? key : 'protein';
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <Stack.Screen options={{ title: t(NUTRIENTS_BY_KEY[macro].name) }} />
      <ScrollView contentContainerStyle={styles.content}>
        <MacroBreakdown macro={macro} date={date ?? dayKey(new Date())} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32, width: '100%', maxWidth: 680, alignSelf: 'center' },
});
