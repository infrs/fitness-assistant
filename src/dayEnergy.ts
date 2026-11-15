// A day's calories for the tracker: the macro calculator's numbers, the training logged that day
// and the food eaten, put together by data/energy.ts.

import { burnOf } from './data/burn';
import { dayEnergy, type DayEnergy } from './data/energy';
import { totalsOf, type LoggedFood } from './data/foodBenefits';
import { useJournal } from './journal';
import { useBurnPerson, useMacroTargets, useProfileSelect, type ProfileState } from './profile';

const activityOf = (profile: ProfileState) => profile.activity;

/** A day's calories: burned at rest, by activity and by the exercise logged (workout and cardio apart), the goal's change, and what was eaten. */
export function useDayEnergy(date: string, entries: LoggedFood[]): DayEnergy & { workout: number; cardio: number } {
  const targets = useMacroTargets();
  const activity = useProfileSelect(activityOf);
  const journal = useJournal();
  const person = useBurnPerson();
  const burn = burnOf(journal, date, person);
  const energy = dayEnergy(targets, activity, burn?.total ?? 0, totalsOf(entries).kcal);
  return { ...energy, workout: burn?.workout ?? 0, cardio: burn?.cardio.reduce((a, b) => a + b, 0) ?? 0 };
}
