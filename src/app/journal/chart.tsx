import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { JournalCharts } from '../../components/journal/JournalCharts';
import { useJournal } from '../../journal';

/** The journal's charts: calories eaten and burned and body weight, by the week or the month. */
export default function JournalChartScreen() {
  const journal = useJournal();
  return (
    <SafeAreaView edges={['bottom']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.content}>
        <JournalCharts journal={journal} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 32, width: '100%', maxWidth: 680, alignSelf: 'center' },
});
