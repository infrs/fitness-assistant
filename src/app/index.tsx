// Temporary screen that proves the bundled data loads. Replaced by the real
// Foods / Exercises tabs in the next step.

import { Stack } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { EXERCISES } from '../data/exercises';
import { FOODS, rankFoods } from '../data/foods';

export default function Home() {
  const topIron = rankFoods('iron').slice(0, 5);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Stack.Screen options={{ title: 'Fitness Assistant' }} />
      <Text style={styles.heading}>Data check</Text>
      <Text>{FOODS.length} foods and {EXERCISES.length} exercises loaded.</Text>
      <Text style={styles.heading}>Top iron sources per serving</Text>
      {topIron.map(({ food, amount, dvFraction }) => (
        <Text key={food.id}>
          {food.name}: {amount.toFixed(1)} mg ({Math.round((dvFraction ?? 0) * 100)}% DV) in {food.serving.label}
        </Text>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, gap: 8 },
  heading: { fontSize: 18, fontWeight: '600', marginTop: 12 },
});
