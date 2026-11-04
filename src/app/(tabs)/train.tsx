import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ExerciseLibrary } from '../../components/exercises/ExerciseLibrary';
import { PlanView } from '../../components/plan/PlanView';
import { Segmented } from '../../components/ui/Segmented';
import { SwipeSwitch } from '../../components/ui/SwipeSwitch';
import { t } from '../../i18n';
import { usePalette } from '../../theme';

type Mode = 'plan' | 'library';

/** Train: the person's plan first, and every exercise a switch away. */
export default function Train() {
  const palette = usePalette();
  const [view, setView] = useState<Mode>('plan');
  return (
    <View style={{ flex: 1 }}>
      <View style={styles.switch}>
        <Segmented
          options={[
            { value: 'plan', label: t('Your plan') },
            { value: 'library', label: t('All exercises') },
          ]}
          value={view}
          color={palette.exercise}
          onChange={setView}
        />
      </View>
      <SwipeSwitch options={['plan', 'library'] as const} value={view} onChange={setView}>
        {view === 'plan' ? <PlanView /> : <ExerciseLibrary />}
      </SwipeSwitch>
    </View>
  );
}

const styles = StyleSheet.create({
  switch: { paddingHorizontal: 16, paddingTop: 12, width: '100%', maxWidth: 680, alignSelf: 'center' },
});
