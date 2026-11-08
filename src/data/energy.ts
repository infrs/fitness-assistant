// Where a day's calories go: what the body burns at rest, what daily activity adds, the exercise
// logged that day, and what the goal takes off or adds. Plain arithmetic over the macro
// calculator's numbers (macros.ts) and the training burn (burn.ts), for the tracker.

import type { Activity, MacroTargets } from './macros';

export interface DayEnergy {
  /** Burned at rest (Mifflin–St Jeor); null until the calculator is filled in. */
  resting: number | null;
  /** What everyday moving and the usual exercise of the activity level add; null until the calculator is filled in. */
  activity: number | null;
  /** Resting and activity together: what keeps the weight steady. */
  maintenance: number | null;
  /** What the goal takes off (below zero) or adds a day; 0 to keep the weight steady. */
  goal: number;
  /** Burned by the workout and cardio logged that day. */
  exercise: number;
  /**
   * The exercise is added to the day's calories: only for someone mostly sitting, whose activity
   * level counts no exercise. Every other level already counts the exercise they usually do.
   */
  exerciseAdded: boolean;
  /** Calories to eat that day: the goal's, plus the exercise when it's added; null without one. */
  target: number | null;
  /** Calories eaten so far. */
  eaten: number;
}

export function dayEnergy(targets: MacroTargets | null, activity: Activity | null, exercise: number, eaten: number): DayEnergy {
  const known = !!targets && targets.bmr > 0;
  const exerciseAdded = exercise > 0 && activity === 'sedentary';
  return {
    resting: known ? targets.bmr : null,
    activity: known ? Math.max(0, targets.maintenance - targets.bmr) : null,
    maintenance: targets ? targets.maintenance : null,
    goal: targets ? targets.kcal - targets.maintenance : 0,
    exercise,
    exerciseAdded,
    target: targets ? targets.kcal + (exerciseAdded ? Math.round(exercise) : 0) : null,
    eaten,
  };
}
