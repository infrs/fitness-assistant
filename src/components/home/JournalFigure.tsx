import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, type SharedValue } from 'react-native-reanimated';
import { phase } from './plateClock';

/** What each day of the drawn month holds: a workout, food only, or nothing yet. */
const DAYS = 'wf.wfwfwf.f..wfwf.wf.wfwfwfwff.wfwf.'.split('');
const WEEKS = 5;

interface JournalFigureProps {
  clock: SharedValue<number>;
  /** The figure's width; it's a page, a little taller than wide. */
  width: number;
  ink: string;
  wash: string;
  paper: string;
}

/**
 * Plate IV's figure, a daybook's month drawn like an engraving: a hairline page with its heading
 * rules, and a grid of days that fills in a week at a time, workouts as washed squares and food
 * as a short rule, then starts the month again. All in the journal's sepia.
 */
export function JournalFigure({ clock, width, ink, wash, paper }: JournalFigureProps) {
  const gap = Math.max(2, Math.round(width * 0.025));
  const inner = width - gap * 2 - 2;
  const cell = (inner - gap * 6) / 7;
  return (
    <View style={[styles.page, { width, borderColor: ink, backgroundColor: paper, padding: gap }]}>
      {/* The month's heading, two rules thick over thin like the masthead's. */}
      <View style={[styles.heading, { borderColor: ink, height: cell * 0.5, marginBottom: gap * 1.5 }]} />
      <View style={{ gap }}>
        {Array.from({ length: WEEKS }, (_, w) => (
          <Week key={w} index={w} clock={clock}>
            {DAYS.slice(w * 7, w * 7 + 7).map((day, d) => (
              <View
                key={d}
                style={[
                  styles.day,
                  { width: cell, height: cell * 1.15, borderColor: ink },
                  day === 'w' && { backgroundColor: wash },
                ]}
              >
                {day !== '.' && <View style={[styles.rule, { backgroundColor: ink }]} />}
                {day === 'w' && <View style={[styles.figure, { backgroundColor: ink, width: cell * 0.18, height: cell * 0.42 }]} />}
              </View>
            ))}
          </Week>
        ))}
      </View>
    </View>
  );
}

/** A week of the page: shown once its turn comes, fading in as it's written, all fading at the month's end. */
function Week({ index, clock, children }: { index: number; clock: SharedValue<number>; children: React.ReactNode }) {
  const style = useAnimatedStyle(() => {
    const { from, to, change } = phase(clock.get(), WEEKS);
    if (index === 0) return { opacity: 1 };
    if (to === 0) return { opacity: index <= from ? 1 - change : 0 };
    if (index <= from) return { opacity: 1 };
    return { opacity: index === to ? change : 0 };
  });
  return <Animated.View style={[styles.week, style]}>{children}</Animated.View>;
}

const styles = StyleSheet.create({
  page: { borderWidth: 1, borderRadius: 4 },
  heading: { borderTopWidth: 2, borderBottomWidth: 1 },
  week: { flexDirection: 'row', justifyContent: 'space-between' },
  day: { borderWidth: StyleSheet.hairlineWidth, borderRadius: 2, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 2 },
  rule: { position: 'absolute', bottom: 2, start: '18%', end: '18%', height: 1.5 },
  figure: { position: 'absolute', top: '22%', borderRadius: 2 },
});
