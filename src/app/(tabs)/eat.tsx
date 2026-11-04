import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { TodayLog } from '../../components/eat/TodayLog';
import { FoodLibrary } from '../../components/foods/FoodLibrary';
import { Segmented } from '../../components/ui/Segmented';
import { SwipeSwitch } from '../../components/ui/SwipeSwitch';
import { t } from '../../i18n';
import { usePalette } from '../../theme';

type Mode = 'today' | 'library';

/** Eat: today's food and what it did for the body, and every nutrient and food a switch away. */
export default function Eat() {
  const palette = usePalette();
  // The journal sends a day here to show what its food fed.
  const { date, show } = useLocalSearchParams<{ date?: string; show?: string }>();
  const [view, setView] = useState<Mode>('today');
  const [jumped, setJumped] = useState<string | undefined>(undefined);
  if (date && date !== jumped) {
    setJumped(date);
    setView('today');
  }
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.switch}>
        <Segmented
          options={[
            { value: 'today', label: t('Tracker') },
            { value: 'library', label: t('Nutrients & foods') },
          ]}
          value={view}
          color={palette.food}
          onChange={setView}
        />
      </View>
      <SwipeSwitch options={['today', 'library'] as const} value={view} onChange={setView}>
        {view === 'today' ? <TodayLog key={date ?? 'today'} date={date} showFed={show === 'fed'} /> : <FoodLibrary />}
      </SwipeSwitch>
    </View>
  );
}

const styles = StyleSheet.create({
  switch: { paddingHorizontal: 16, paddingTop: 12, width: '100%', maxWidth: 680, alignSelf: 'center' },
});
