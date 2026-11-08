import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CalorieBreakdown } from '../../components/eat/DayBreakdown';
import { dayKey } from '../../data/journal';

/** Where a day's calories go, from the tracker's calories. */
export default function CaloriesScreen() {
  const { date } = useLocalSearchParams<{ date?: string }>();
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <CalorieBreakdown date={date ?? dayKey(new Date())} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32, width: '100%', maxWidth: 680, alignSelf: 'center' },
});
