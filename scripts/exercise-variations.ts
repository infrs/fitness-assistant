// How free-exercise-db's EZ-bar, exercise-ball and plyometric moves are handled.
//
// The app has no "EZ bar" or "exercise ball" equipment and no "plyometrics" type. A move
// that has a plain version is folded into it: it disappears from the lists and shows up
// on the plain exercise's page as a variation (name, a one-line tip, its own steps).
// Moves without a plain version stay, relabelled by the default rules in
// scripts/build-exercises.ts, with the overrides below.

import type { Equipment, ExerciseCategory, ExerciseVariation } from '../src/data/types.ts';

export interface Fold {
  /** Id of the plain exercise this one becomes a variation of. */
  of: string;
  kind: ExerciseVariation['kind'];
  tip: string;
}

export const FOLD: Record<string, Fold> = {
  // EZ bar
  'EZ-Bar_Curl': { of: 'Barbell_Curl', kind: 'equipment', tip: 'With an EZ bar: the angled grip is easier on the wrists.' },
  'Close-Grip_EZ_Bar_Curl': { of: 'Barbell_Curl', kind: 'equipment', tip: 'Hands close together on an EZ bar.' },
  'Close-Grip_EZ-Bar_Curl_with_Band': {
    of: 'Barbell_Curl',
    kind: 'equipment',
    tip: 'A band looped over an EZ bar makes the top of the curl harder.',
  },
  'Close-Grip_EZ-Bar_Press': {
    of: 'Close-Grip_Barbell_Bench_Press',
    kind: 'equipment',
    tip: 'With an EZ bar: the angled grip is easier on the wrists.',
  },
  'EZ-Bar_Skullcrusher': { of: 'Lying_Triceps_Press', kind: 'equipment', tip: 'With an EZ bar, lowering it toward your forehead.' },

  // Exercise ball
  'Exercise_Ball_Crunch': { of: 'Crunches', kind: 'equipment', tip: 'On an exercise ball you can lean back further for a bigger range of motion.' },
  'Crunch_-_Legs_On_Exercise_Ball': { of: 'Crunches', kind: 'equipment', tip: 'Rest your calves on an exercise ball.' },
  'Ball_Leg_Curl': { of: 'Slider_Leg_Curl', kind: 'equipment', tip: 'Heels on an exercise ball instead of sliders. The ball also trains your balance.' },
  'Physioball_Hip_Bridge': { of: 'Butt_Lift_Bridge', kind: 'equipment', tip: 'Shoulders on an exercise ball, for a bigger range of motion.' },
  'Push-Ups_With_Feet_On_An_Exercise_Ball': {
    of: 'Push-Ups_With_Feet_Elevated',
    kind: 'equipment',
    tip: 'Feet on an exercise ball: the wobble makes your core work harder.',
  },
  'Weighted_Ball_Hyperextension': {
    of: 'Hyperextensions_Back_Extensions',
    kind: 'equipment',
    tip: 'Lying face down over an exercise ball, holding a weight plate.',
  },

  // Jumping and throwing versions
  'Freehand_Jump_Squat': { of: 'Bodyweight_Squat', kind: 'explosive', tip: 'Jump as you stand up, then land softly into the next squat.' },
  'Front_Box_Jump': { of: 'Bodyweight_Squat', kind: 'explosive', tip: 'Jump from a quarter squat onto a box and step down.' },
  'Box_Jump_Multiple_Response': { of: 'Bodyweight_Squat', kind: 'explosive', tip: 'Box jumps done back to back.' },
  'Knee_Tuck_Jump': { of: 'Bodyweight_Squat', kind: 'explosive', tip: 'Jump and pull your knees toward your chest.' },
  'Rocket_Jump': { of: 'Bodyweight_Squat', kind: 'explosive', tip: 'Jump straight up from a squat, reaching overhead.' },
  'Weighted_Jump_Squat': { of: 'Barbell_Squat', kind: 'explosive', tip: 'With a light bar, jump out of a partial squat.' },
  'Split_Jump': { of: 'Split_Squats', kind: 'explosive', tip: 'Jump and switch legs in the air, landing in a split squat.' },
  'Scissors_Jump': { of: 'Split_Squats', kind: 'explosive', tip: 'Fast jumping split squats, switching legs each rep.' },
  'Plyo_Push-up': { of: 'Pushups', kind: 'explosive', tip: 'Push hard enough for your hands to leave the floor.' },
  'Drop_Push': { of: 'Pushups', kind: 'explosive', tip: 'Drop from two raised platforms into a push-up and push back up.' },
  'Incline_Push-Up_Depth_Jump': { of: 'Incline_Push-Up', kind: 'explosive', tip: 'Push off a box so your hands leave it, then catch yourself.' },
};

export interface Relabel {
  category?: ExerciseCategory;
  equipment?: Equipment;
  tip?: string;
}

/** Overrides for moves that stay but would otherwise get the default relabel. */
export const RELABEL: Record<string, Relabel> = {
  // Plyometric moves that are throws, holds or swings rather than jump or sprint drills.
  'Backward_Medicine_Ball_Throw': { category: 'strength' },
  'Catch_and_Overhead_Throw': { category: 'strength' },
  'Chest_Push_from_3_point_stance': { category: 'strength' },
  'Chest_Push_multiple_response': { category: 'strength' },
  'Chest_Push_single_response': { category: 'strength' },
  'Chest_Push_with_Run_Release': { category: 'strength' },
  'Medicine_Ball_Chest_Pass': { category: 'strength' },
  'Medicine_Ball_Full_Twist': { category: 'strength' },
  'Medicine_Ball_Scoop_Throw': { category: 'strength' },
  'Overhead_Slam': { category: 'strength' },
  'Return_Push_from_Stance': { category: 'strength' },
  'Standing_Two-Arm_Overhead_Throw': { category: 'strength' },
  'Supine_Chest_Throw': { category: 'strength' },
  'Supine_One-Arm_Overhead_Throw': { category: 'strength' },
  'Supine_Two-Arm_Overhead_Throw': { category: 'strength' },
  'Heavy_Bag_Thrust': { category: 'strength' },
  'Isometric_Chest_Squeezes': { category: 'strength' },
  'Vertical_Swing': { category: 'strength' },

  'Bodyweight_Flyes': { tip: 'Any two loaded bars that roll work: EZ bars or straight barbells.' },
};

export const EZ_BAR_TIP = 'An EZ bar (the zig-zag bar) is easier on the wrists, if you have one.';
export const BALL_TIP = 'You need an exercise (Swiss) ball for this one.';
