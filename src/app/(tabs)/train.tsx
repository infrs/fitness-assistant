import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { ExerciseLibrary } from '../../components/exercises/ExerciseLibrary';
import { PlanView } from '../../components/plan/PlanView';
import { Segmented } from '../../components/ui/Segmented';
import { SwipeSwitch } from '../../components/ui/SwipeSwitch';
import { t } from '../../i18n';
import { usePalette } from '../../theme';
import { useToursSeen, useTourTarget } from '../../tour';

type Mode = 'plan' | 'library';
const MODES = ['plan', 'library'] as const;

/** Train: the person's plan first, and every exercise a switch away. */
export default function Train() {
  const palette = usePalette();
  const [view, setView] = useState<Mode>('plan');
  // Once their tours have run, the pages needn't know which one shows (see useToursSeen).
  const planSeen = useToursSeen('train', 'plan');
  const exercisesSeen = useToursSeen('exercises');
  return (
    <View style={{ flex: 1 }}>
      <View ref={useTourTarget('train.switch')} collapsable={false} style={styles.switch}>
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
      <SwipeSwitch
        options={MODES}
        value={view}
        onChange={setView}
        pages={{
          plan: <PlanView active={planSeen || view === 'plan'} />,
          library: <ExerciseLibrary active={exercisesSeen || view === 'library'} />,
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
