// How to make an exercise harder: step-by-step ladders for the classic bodyweight
// progressions, and general tips for everything else. Shown on the exercise page's
// Progress tab.
//
// Ladder steps are free-exercise-db or hand-written exercise ids (wger ids can change);
// scripts/build-exercises.ts checks they exist. Imported by the build too, so no runtime
// imports here.

import type { ExerciseRow } from './types';

export interface Ladder {
  id: string;
  title: string;
  /** Exercise ids, easiest first. */
  steps: readonly string[];
  /** When to move to the next step. */
  moveOn: string;
  /** Ways to make any step harder, specific to this family. */
  tips?: readonly string[];
}

const REPS = 'Move up a step when you can do 3 sets of 12–15 clean reps.';
const FEW_REPS = 'Move up a step when you can do 3 sets of 8 clean reps.';
const HOLDS = 'Move up a step when you can hold 3 × 30–45 seconds with good form.';

export const LADDERS: readonly Ladder[] = [
  {
    id: 'push-up',
    title: 'Push-up',
    steps: [
      'Wall_Push-Up',
      'Incline_Push-Up',
      'Knee_Push-Up',
      'Pushups',
      'Push-Ups_With_Feet_Elevated',
      'Archer_Push-Up',
      'Single-Arm_Push-Up',
    ],
    moveOn: REPS,
    tips: [
      'Bring your hands close together (diamond push-up) to work your triceps more.',
      'Lean your shoulders forward past your hands (pseudo planche push-up) for more front-shoulder work.',
      'Wear a backpack with books in it, or a weight vest.',
    ],
  },
  {
    id: 'pull-up',
    title: 'Pull-up',
    steps: [
      'Dead_Hang',
      'Scapular_Pull-Up',
      'Inverted_Row',
      'Negative_Pull-Up',
      'Band_Assisted_Pull-Up',
      'Pullups',
      'Weighted_Pull_Ups',
      'Archer_Pull-Up',
      'One_Arm_Chin-Up',
    ],
    moveOn: FEW_REPS,
    tips: [
      'Pause for a second with your chin over the bar.',
      'Lower yourself over 3–5 seconds on every rep.',
      'Raise your feet on a bench during inverted rows to make them harder.',
    ],
  },
  {
    id: 'dip',
    title: 'Dip',
    steps: ['Support_Hold', 'Bench_Dips', 'Negative_Dip', 'Parallel_Bar_Dip', 'Weighted_Dip', 'Ring_Dips'],
    moveOn: FEW_REPS,
    tips: ['On bench dips, straighten your legs or put your feet up on a second bench.'],
  },
  {
    id: 'single-leg-squat',
    title: 'Squat to pistol squat',
    steps: ['Bodyweight_Squat', 'Split_Squats', 'Bulgarian_Split_Squat', 'Assisted_Pistol_Squat', 'Pistol_Squat'],
    moveOn: REPS,
    tips: [
      'Try the shrimp squat, a single-leg squat with the free leg held behind you.',
      'Hold dumbbells or a backpack for split squats and Bulgarian split squats.',
    ],
  },
  {
    id: 'hip-thrust',
    title: 'Glute bridge to hip thrust',
    steps: ['Butt_Lift_Bridge', 'Single_Leg_Glute_Bridge', 'Single-Leg_Hip_Thrust', 'Barbell_Hip_Thrust'],
    moveOn: REPS,
    tips: [
      'Pause and squeeze for 2 seconds at the top of every rep.',
      'Before going fully single-leg with weight, try the B-stance hip thrust.',
    ],
  },
  {
    id: 'nordic',
    title: 'Bodyweight hamstring curl',
    steps: ['Slider_Leg_Curl', 'Nordic_Curl_Negative', 'Natural_Glute_Ham_Raise'],
    moveOn: FEW_REPS,
    tips: ['On Nordic negatives, try to control the fall a little further each week.'],
  },
  {
    id: 'plank',
    title: 'Plank to rollout',
    steps: ['Plank', 'Long-Lever_Plank', 'Ab_Roller'],
    moveOn: HOLDS,
    tips: ['Lift one foot or one arm off the floor during the plank.'],
  },
  {
    id: 'hollow',
    title: 'Hollow body to dragon flag',
    steps: ['Dead_Bug', 'Hollow_Body_Hold', 'Dragon_Flag_Negative', 'Dragon_Flag'],
    moveOn: HOLDS,
  },
  {
    id: 'side-plank',
    title: 'Side plank to Copenhagen plank',
    steps: ['Knee_Side_Plank', 'Side_Plank', 'Side_Plank_with_Leg_Lift', 'Short-Lever_Copenhagen_Plank', 'Copenhagen_Plank'],
    moveOn: HOLDS,
  },
  {
    id: 'leg-raise',
    title: 'Leg raise',
    steps: ['Flat_Bench_Lying_Leg_Raise', 'Hanging_Knee_Raise', 'Hanging_Leg_Raise', 'Toes-to-Bar'],
    moveOn: REPS,
    tips: ['Lower your legs over 3 seconds, without swinging.'],
  },
  {
    id: 'l-sit',
    title: 'L-sit',
    steps: ['Support_Hold', 'Tuck_L-Sit', 'L-Sit'],
    moveOn: HOLDS,
  },
  {
    id: 'handstand',
    title: 'Pike push-up to handstand push-up',
    steps: ['Pike_Push-Up', 'Elevated_Pike_Push-Up', 'Wall_Handstand_Hold', 'Handstand_Push-Ups'],
    moveOn: FEW_REPS,
  },
  {
    id: 'calf-raise',
    title: 'Calf raise',
    steps: ['Bodyweight_Calf_Raise', 'Single-Leg_Calf_Raise', 'Standing_Dumbbell_Calf_Raise'],
    moveOn: 'Move up a step when you can do 3 sets of 20 slow reps.',
    tips: ['Pause for 2 seconds at the top and at the bottom of every rep.'],
  },
  {
    id: 'lunge',
    title: 'Lunge',
    steps: ['Reverse_Lunge', 'Bodyweight_Walking_Lunge', 'Deficit_Reverse_Lunge', 'Dumbbell_Lunges'],
    moveOn: REPS,
  },
];

export function laddersFor(exerciseId: string): Ladder[] {
  return LADDERS.filter((ladder) => ladder.steps.includes(exerciseId));
}

const LOADED = new Set<ExerciseRow['equipment']>(['barbell', 'dumbbell', 'kettlebells', 'cable', 'machine', 'medicine ball']);

/** Ways to make an exercise harder: its ladders' own tips, then general ones for its type. */
export function harderTips(exercise: ExerciseRow): string[] {
  const tips = laddersFor(exercise.id).flatMap((ladder) => ladder.tips ?? []);
  const { category, equipment, force } = exercise;

  if (category === 'stretching') {
    tips.push(
      'Hold each stretch for 30–60 seconds.',
      'Ease a little deeper each week, never into pain.',
      'Breathe out slowly as you settle into the stretch.',
    );
  } else if (category === 'cardio') {
    tips.push('Go longer first, then faster.', 'Try intervals: short hard efforts with easy recovery in between.');
  } else if (category === 'olympic weightlifting') {
    tips.push(
      'Add weight in small jumps, only once every rep looks the same.',
      'Practice the technique with a light bar before adding weight.',
    );
  } else if (force === 'static') {
    tips.push(
      'Hold longer, up to about 60 seconds.',
      'Past that, move to a harder version rather than holding even longer.',
      'Once long holds feel easy, add weight such as a plate or a backpack.',
    );
  } else if (LOADED.has(equipment)) {
    tips.push(
      'Pick a rep range, like 8–12. When every set reaches the top of it with good form, add the smallest weight jump and start again at the bottom.',
      'Lower the weight over 3–4 seconds.',
      'Pause for 1–2 seconds at the hardest point of each rep.',
      'Add a set, up to about 4.',
    );
    if (equipment === 'dumbbell' || equipment === 'kettlebells') tips.push('Do it one arm or one leg at a time, if the movement allows.');
    if (equipment === 'cable' || equipment === 'machine') tips.push('Work one side at a time to even out a weaker side.');
  } else if (equipment === 'bands') {
    tips.push(
      'Use a heavier band, or stand further from the anchor so it starts with more tension.',
      'Lower over 3–4 seconds and pause where it’s hardest.',
    );
  } else {
    tips.push(
      'Add reps until you reach about 15–20 per set.',
      'Lower over 3–4 seconds and pause at the hardest point.',
      'Add weight with a backpack full of books or a weight vest.',
    );
  }
  return tips;
}
