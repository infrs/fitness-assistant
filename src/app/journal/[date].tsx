import { Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DayPage } from '../../components/journal/DayPage';
import { useJournal } from '../../journal';
import { dateOf, shortDay } from '../../dates';

/** A day of the journal on a page of its own, opened from the journal's list. */
export default function JournalDay() {
  const { date } = useLocalSearchParams<{ date: string }>();
  const journal = useJournal();
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <Stack.Screen options={{ title: shortDay(dateOf(date)) }} />
      <ScrollView contentContainerStyle={styles.content}>
        <DayPage date={date} log={journal.get(date)} journal={journal} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32, width: '100%', maxWidth: 680, alignSelf: 'center' },
});
