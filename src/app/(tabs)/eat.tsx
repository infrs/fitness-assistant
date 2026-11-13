import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { TodayLog } from '../../components/eat/TodayLog';
import { FoodLibrary } from '../../components/foods/FoodLibrary';
import { Segmented } from '../../components/ui/Segmented';
import { SwipeSwitch } from '../../components/ui/SwipeSwitch';
import { t } from '../../i18n';
import { usePalette } from '../../theme';
import { useToursSeen, useTourTarget } from '../../tour';

type Mode = 'today' | 'library';
const MODES = ['today', 'library'] as const;

/** Eat: today's food and what it did for the body, and every nutrient and food a switch away. */
export default function Eat() {
  const palette = usePalette();
  // The journal sends a day here to show what its food fed.
  const { date, show } = useLocalSearchParams<{
    date?: string;
    show?: string;
  }>();
  const [view, setView] = useState<Mode>('today');
  // Once their tours have run, the pages needn't know which one shows (see useToursSeen).
  const eatSeen = useToursSeen('eat');
  const foodsSeen = useToursSeen('foods');
  const [jumped, setJumped] = useState<string | undefined>(undefined);
  if (date && date !== jumped) {
    setJumped(date);
    setView('today');
  }
  return (
    <View style={{ flex: 1 }}>
      <View ref={useTourTarget('eat.switch')} collapsable={false} style={styles.switch}>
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
      <SwipeSwitch
        options={MODES}
        value={view}
        onChange={setView}
        pages={{
          today: <TodayLog key={date ?? 'today'} date={date} showFed={show === 'fed'} active={eatSeen || view === 'today'} />,
          library: <FoodLibrary active={foodsSeen || view === 'library'} />,
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  switch: {
    paddingHorizontal: 16,
    paddingTop: 12,
    width: '100%',
    maxWidth: 680,
    alignSelf: 'center',
  },
});
