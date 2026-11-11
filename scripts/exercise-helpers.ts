// Helper muscles for exercises whose source lists none. They show in paler red on the exercise
// pictures (scripts/render-exercise-pictures.ts), on the exercise's page, and as half sets in
// plan checks. Muscles are named by group, so a group here also covers its detailed muscles:
// forearms covers the brachioradialis that helps every curl, quadriceps the rectus femoris that
// helps lift the legs, and so on.
//
// ISOLATION lists the pictured exercises that really have no helper outside their own group
// (a calf raise works only the calf group; a crunch only the abs), so the renderer can check
// every pictured exercise is in one list or has helpers already.

import type { Muscle } from '../src/data/types.ts';

const CURL: Muscle[] = ['forearms'];
const TRICEPS_DOWN: Muscle[] = ['forearms'];
const TRICEPS_OVERHEAD: Muscle[] = ['forearms', 'shoulders'];
const KICKBACK: Muscle[] = ['shoulders'];
const SIDE_RAISE: Muscle[] = ['traps'];
const FRONT_RAISE: Muscle[] = ['chest'];
const REAR_RAISE: Muscle[] = ['middle back'];
const FLY: Muscle[] = ['shoulders', 'biceps'];
const LEGS_UP: Muscle[] = ['quadriceps'];

export const HELPER_MUSCLES: Record<string, Muscle[]> = {
  // Curls: the brachioradialis (forearms) bends the elbow with the biceps, most in hammer grips.
  Hammer_Curls: CURL,
  Incline_Hammer_Curls: CURL,
  'Cable_Hammer_Curls_-_Rope_Attachment': CURL,
  Incline_Dumbbell_Curl: CURL,
  Preacher_Curl: CURL,
  Spider_Curl: CURL,
  Seated_Dumbbell_Curl: CURL,
  Seated_Dumbbell_Inner_Biceps_Curl: CURL,
  Dumbbell_Prone_Incline_Curl: CURL,
  One_Arm_Dumbbell_Preacher_Curl: CURL,
  'Two-Arm_Dumbbell_Preacher_Curl': CURL,
  Overhead_Cable_Curl: CURL,
  Lying_Supine_Dumbbell_Curl: CURL,
  Lying_High_Bench_Barbell_Curl: CURL,
  Incline_Inner_Biceps_Curl: CURL,
  High_Cable_Curls: CURL,
  Lying_Cable_Curl: CURL,
  'Standing_Inner-Biceps_Curl': CURL,
  Standing_Biceps_Cable_Curl: CURL,
  'Standing_One-Arm_Cable_Curl': CURL,
  'Wide-Grip_Standing_Barbell_Curl': CURL,
  'Seated_Close-Grip_Concentration_Barbell_Curl': CURL,
  Machine_Preacher_Curls: CURL,
  Machine_Bicep_Curl: CURL,
  Flexor_Incline_Dumbbell_Curls: CURL,
  Barbell_Curls_Lying_Against_An_Incline: CURL,
  'Standing_One-Arm_Dumbbell_Curl_Over_Incline_Bench': CURL,

  // Triceps: the forearms hold the handle; overhead, the shoulders hold the arms up; in a
  // kickback, the back of the shoulder holds the upper arm still.
  Triceps_Pushdown: TRICEPS_DOWN,
  'Triceps_Pushdown_-_Rope_Attachment': TRICEPS_DOWN,
  'Triceps_Pushdown_-_V-Bar_Attachment': TRICEPS_DOWN,
  Reverse_Grip_Triceps_Pushdown: TRICEPS_DOWN,
  Cable_One_Arm_Tricep_Extension: TRICEPS_DOWN,
  Lying_Triceps_Press: TRICEPS_DOWN,
  'Lying_Close-Grip_Barbell_Triceps_Extension_Behind_The_Head': TRICEPS_DOWN,
  'Lying_Close-Grip_Barbell_Triceps_Press_To_Chin': TRICEPS_DOWN,
  Decline_Dumbbell_Triceps_Extension: TRICEPS_DOWN,
  Decline_EZ_Bar_Triceps_Extension: TRICEPS_DOWN,
  Cable_Lying_Triceps_Extension: TRICEPS_DOWN,
  One_Arm_Pronated_Dumbbell_Triceps_Extension: TRICEPS_DOWN,
  One_Arm_Supinated_Dumbbell_Triceps_Extension: TRICEPS_DOWN,
  Cable_Rope_Overhead_Triceps_Extension: TRICEPS_OVERHEAD,
  Triceps_Overhead_Extension_with_Rope: TRICEPS_OVERHEAD,
  Standing_Dumbbell_Triceps_Extension: TRICEPS_OVERHEAD,
  Seated_Triceps_Press: TRICEPS_OVERHEAD,
  'Dumbbell_One-Arm_Triceps_Extension': TRICEPS_OVERHEAD,
  Low_Cable_Triceps_Extension: TRICEPS_OVERHEAD,
  Kneeling_Cable_Triceps_Extension: TRICEPS_OVERHEAD,
  Tricep_Dumbbell_Kickback: KICKBACK,
  'Seated_Bent-Over_Two-Arm_Dumbbell_Triceps_Extension': KICKBACK,
  'Standing_Bent-Over_Two-Arm_Dumbbell_Triceps_Extension': KICKBACK,
  'Seated_Bent-Over_One-Arm_Dumbbell_Triceps_Extension': KICKBACK,

  // Shoulders: the upper traps help lift the arms sideways; the upper chest helps raise them to
  // the front, and the traps again once they go above the head; the rhomboids and middle traps
  // pull the shoulder blades back in rear raises and steady them in rotations.
  Side_Lateral_Raise: SIDE_RAISE,
  Seated_Side_Lateral_Raise: SIDE_RAISE,
  'One-Arm_Side_Laterals': SIDE_RAISE,
  'Lying_One-Arm_Lateral_Raise': SIDE_RAISE,
  Alternating_Deltoid_Raise: SIDE_RAISE,
  Front_Dumbbell_Raise: FRONT_RAISE,
  'Front_Two-Dumbbell_Raise': FRONT_RAISE,
  Front_Cable_Raise: FRONT_RAISE,
  Front_Plate_Raise: FRONT_RAISE,
  Front_Incline_Dumbbell_Raise: FRONT_RAISE,
  Standing_Front_Barbell_Raise_Over_Head: ['chest', 'traps'],
  'Standing_Dumbbell_Straight-Arm_Front_Delt_Raise_Above_Head': ['chest', 'traps'],
  Reverse_Flyes: REAR_RAISE,
  Cable_Rear_Delt_Fly: REAR_RAISE,
  'Seated_Bent-Over_Rear_Delt_Raise': REAR_RAISE,
  Dumbbell_Lying_Rear_Lateral_Raise: REAR_RAISE,
  Lying_Rear_Delt_Raise: REAR_RAISE,
  Bent_Over_Dumbbell_Rear_Delt_Raise_With_Head_On_Bench: REAR_RAISE,
  External_Rotation: REAR_RAISE,
  External_Rotation_with_Cable: REAR_RAISE,
  Cable_Internal_Rotation: ['chest', 'lats'],

  // Chest flyes: the front of the shoulder brings the arms together, the biceps keep the elbows set.
  Dumbbell_Flyes: FLY,
  Decline_Dumbbell_Flyes: FLY,
  'One-Arm_Flat_Bench_Dumbbell_Flye': FLY,
  Flat_Bench_Cable_Flyes: FLY,
  Cable_Iron_Cross: FLY,
  'Single-Arm_Cable_Crossover': FLY,

  // Straight-arm pulldowns: the long head of the triceps and the back of the shoulder pull the arms down too.
  'Straight-Arm_Pulldown': ['triceps', 'shoulders'],
  'Rope_Straight-Arm_Pulldown': ['triceps', 'shoulders'],

  // Leg curls: the gastrocnemius (calves) also bends the knee.
  Lying_Leg_Curls: ['calves'],
  Seated_Leg_Curl: ['calves'],

  Reverse_Nordic: ['abdominals'],
  Frog_Pump: ['hamstrings', 'abductors'],

  // Neck: the upper traps help tip the head back and to the side.
  Lying_Face_Down_Plate_Neck_Resistance: ['traps'],
  'Isometric_Neck_Exercise_-_Front_And_Back': ['traps'],
  'Isometric_Neck_Exercise_-_Sides': ['traps'],

  // Abs that lift the legs or the body at the hips: the rectus femoris (quadriceps) helps.
  Hanging_Leg_Raise: ['quadriceps', 'forearms'],
  Knee_Hip_Raise_On_Parallel_Bars: ['quadriceps', 'shoulders'],
  Flat_Bench_Lying_Leg_Raise: LEGS_UP,
  'Sit-Up': LEGS_UP,
  '3_4_Sit-Up': LEGS_UP,
  'Jackknife_Sit-Up': LEGS_UP,
  'Seated_Flat_Bench_Leg_Pull-In': LEGS_UP,
  'Flat_Bench_Leg_Pull-In': LEGS_UP,
  'Leg_Pull-In': LEGS_UP,
  Seated_Leg_Tucks: LEGS_UP,
  Dead_Bug: LEGS_UP,
  Hollow_Body_Hold: LEGS_UP,
  Hollow_Body_Rock: LEGS_UP,
  // A Janda sit-up presses the heels down to switch the hip flexors off.
  'Janda_Sit-Up': ['hamstrings', 'glutes'],
  Plank: ['shoulders', 'glutes', 'quadriceps'],
  'Butt-Ups': ['shoulders'],

  // Batch 27 (wger exercises by number; the name is in the comment).
  'wger-1652': ['lower back', 'forearms'], // Dumbbell Romanian deadlift: the back holds flat, the grip holds the weights.
  'wger-1612': ['adductors', 'lower back'], // Kettlebell sumo deadlift: a wide stance brings in the inner thighs.
  'wger-1468': TRICEPS_DOWN, // Floor skull crusher
  'wger-1893': ['triceps', 'traps'], // Overhead barbell press: the triceps lock the elbows out, the traps turn the shoulder blades up.
  'wger-1109': CURL, // Cable concentration curl
  'wger-1745': FRONT_RAISE, // Cable front raise with a short bar
  'wger-1830': ['glutes', 'hamstrings'], // Barbell step-back lunge
  'wger-397': ['hamstrings', 'adductors', 'lower back'], // Low box squat, wide stance
  'wger-1906': ['hamstrings'], // Hip bridge: the hamstrings help hold the hips up.

  // Batch 28.
  Butterfly: ['shoulders'], // The front of the shoulder brings the arms together.
  Machine_Triceps_Extension: TRICEPS_DOWN,
  'Dumbbell_Tricep_Extension_-Pronated_Grip': TRICEPS_DOWN,
  Cable_Incline_Pushdown: ['triceps', 'shoulders'], // As the straight-arm pulldown.

  // Batch 29.
  Reverse_Machine_Flyes: REAR_RAISE,
  'wger-1654': SIDE_RAISE, // Machine lateral raise
  'Lying_Close-Grip_Bar_Curl_On_High_Pulley': CURL,
  Reverse_Flyes_With_External_Rotation: REAR_RAISE,

  // Batch 30.
  'wger-1102': ['hamstrings', 'adductors'], // Alternate back lunges
  'wger-82': REAR_RAISE, // Bent-over lateral raises
  'wger-1690': FLY, // Cable fly, upper chest
  'wger-1689': FLY, // Cable fly, middle chest
  'wger-1691': FLY, // Cable fly, lower chest
  'wger-1127': ['biceps', 'middle back'], // Close-grip supinated lat pulldown
  'wger-1227': ['middle back', 'forearms'], // Dumbbell rear delt row
  'wger-1658': CURL, // Preacher curl, externally rotated
  'wger-1657': CURL, // Preacher curl, internally rotated
  'wger-1709': ['middle back'], // Reverse fly standing (cable)
  'wger-1748': ['abductors'], // Machine hip abduction: the outer hip muscles push the knees apart with the glutes.

  // Batch 31.
  'wger-1439': ['traps'], // Pin overhead press
  'wger-1137': ['triceps', 'shoulders'], // High-pulley pullover
  'wger-974': CURL, // Two-handed kettlebell curl
  'wger-975': CURL, // One-handed kettlebell curl
  'wger-1889': LEGS_UP, // Decline bench leg raise
  'wger-1485': TRICEPS_DOWN, // Rocking triceps pushdown
  'wger-1481': TRICEPS_DOWN, // Drag pushdown
  'wger-161': ['triceps', 'shoulders'], // Cross-bench dumbbell pullover
  'wger-1616': ['lower back'], // Dumbbell donkey kick: the low back holds the hips level.
  'wger-958': CURL, // TRX biceps curl
  'wger-1470': ['biceps', 'middle back'], // One-arm half-kneeling lat pulldown
  'wger-1136': ['middle back', 'forearms'], // Neutral-grip chest pulldown
  'wger-406': REAR_RAISE, // Lying rotator cuff exercise
  'wger-1608': CURL, // Bodyweight biceps curl

  // Batch 32.
  'wger-245': TRICEPS_DOWN, // Dumbbell skullcrusher
  'wger-1736': ['lower back', 'forearms'], // Single-leg deadlift with dumbbells
  Standing_Leg_Curl: ['calves'],
  'wger-1443': ['traps', 'chest'], // Shoulder raise side and front
  'wger-578': REAR_RAISE, // Side-lying external rotation
  'wger-174': LEGS_UP, // Crunches with the legs up

  // Batch 33.
  'wger-1775': REAR_RAISE, // Pec deck rear delt fly
  'wger-1694': ['shoulders', 'triceps'], // Flat machine press
  'wger-512': ['biceps', 'middle back'], // Seated row, narrow grip
  'wger-828': ['middle back'], // Incline bench reverse fly
  'wger-1922': FLY, // Seated cable chest fly
  'wger-1504': ['triceps', 'traps'], // Dumbbell Bradford press
  'wger-1575': ['triceps', 'traps'], // Standing dowel shoulder press
  'wger-12': ['adductors'], // Seated hip adduction: the inner thighs squeeze the knees together.
  'wger-1734': ['hamstrings', 'adductors'], // Single-leg lunge with a kettlebell
  'wger-616': ['chest', 'shoulders', 'triceps'], // Squat thrust: the arms hold the plank.

  // Batch 34.
  'One-Arm_Kettlebell_Clean_and_Jerk': ['triceps', 'glutes', 'hamstrings'],
  'wger-1947': ['shoulders', 'traps', 'lower back'], // Dumbbell snatch

  // Batch 35.
  Cable_Incline_Triceps_Extension: TRICEPS_OVERHEAD,
  'wger-79': ['shoulders', 'biceps'], // Bent high pulls
  'wger-1659': ['biceps', 'middle back'], // Cross-body single-arm lat pulldown
  'wger-1948': ['glutes'], // One-leg box squat

  // Batch 36.
  'wger-1733': ['hamstrings', 'lower back'], // Isometric squat to failure
  'wger-1514': ['abductors', 'quadriceps'], // Lateral walk
  'wger-1105': LEGS_UP, // Seated knee tuck
  'wger-1141': ['lower back'], // Arabesque
  'wger-2538': SIDE_RAISE, // Lateral raise isometric
  'wger-1429': REAR_RAISE, // Dumbbell shoulder rotations

  // Batch 37.
  'wger-1336': TRICEPS_OVERHEAD, // Overhead dumbbell triceps extension
  'wger-660': TRICEPS_DOWN, // Triceps extension on a cable with a bar
  'wger-632': ['hamstrings', 'adductors'], // Sumo squats

  // Batch 38.
  'wger-1693': ['shoulders', 'triceps'], // Incline static hold
  'wger-1260': CURL, // TRX hammer curl
  'wger-2676': ['neck'], // Weighted neck flexion: the front neck muscles do the lifting.
  'wger-2454': ['traps', 'middle back'], // YTW raises
  'wger-1834': ['shoulders'], // Trap-3 raise

  // Batch 39.
  'wger-1634': ['triceps', 'shoulders'], // Rope pullover
  'wger-1905': ['middle back', 'triceps'], // Pullback
  'wger-1138': ['triceps', 'shoulders'], // Incline bench pulldown
  'wger-1635': ['biceps', 'middle back'], // Modified pulldown
  'wger-2540': ['biceps', 'middle back'], // Isometric lat pulldown
  'wger-1486': ['biceps', 'middle back'], // Alternating high cable row
  'wger-349': ['middle back', 'biceps'], // One-arm lateral cable row
  'wger-1501': ['biceps', 'middle back'], // Gorilla rows
  'wger-1666': CURL, // Curl with the shoulder raised
  'wger-193': ['triceps'], // Diagonal shoulder press
  Power_Partials: SIDE_RAISE,
  'wger-1298': TRICEPS_DOWN, // High-cable cross triceps extension
  'wger-1261': CURL, // TRX gorilla biceps curl

  // Batch 40.
  'wger-1094': ['shoulders', 'triceps'], // Seated bench press
  'wger-1484': FLY, // Omni cable crossover
  'wger-1672': ['abductors'], // Seated hip abduction
  'wger-2449': ['abductors'], // Clamshell to reverse clamshell
  'wger-468': ['middle back'], // Prone scapular retraction
  'wger-1487': ['middle back', 'lower back'], // Hyper Y-W combo
  'wger-2533': ['traps', 'forearms'], // Arch hang
  'wger-1435': ['forearms'], // Scapula pulls
  Hanging_Pike: ['quadriceps', 'forearms'],

  // Batch 41.
  'wger-915': ['forearms', 'traps'], // Bus drivers: the grip holds the plate out.
  'wger-1223': ['traps'], // Claps over the head
  'wger-1397': ['lower back', 'adductors'], // Standing pancake good morning
  'Exercise_Ball_Pull-In': LEGS_UP,
  'wger-1425': LEGS_UP, // Toe taps
  'wger-607': LEGS_UP, // Splinter sit-ups
  'wger-1479': LEGS_UP, // Sit-up elbow thrust
  'wger-505': LEGS_UP, // Roman chair crunch
  Cocoons: LEGS_UP,
  'wger-1827': LEGS_UP, // Double-leg abdominal press
  Standing_Towel_Triceps_Extension: TRICEPS_OVERHEAD,

  // Batch 42 (scripts/exercise-poses-more.ts).
  // Burpees: the squat and jump work the legs, the plank the shoulders, arms and abs.
  'wger-997': ['quadriceps', 'shoulders', 'triceps', 'abdominals'],
  'wger-998': ['quadriceps', 'shoulders', 'triceps', 'abdominals'],
  // Walking the hands out to a plank and back loads the shoulders and abs.
  Inchworm: ['shoulders', 'abdominals'],
  // Batch 43: crunches with a knee drawn in or the legs held up.
  'Cross-Body_Crunch': LEGS_UP,
  'wger-1412': LEGS_UP, // Bicycle crunches
  Air_Bike: LEGS_UP,
  Scissor_Kick: LEGS_UP,
  Toe_Touchers: LEGS_UP,
  // Batch 44.
  'Lateral_Raise_-_With_Bands': SIDE_RAISE,
  'wger-1826': REAR_RAISE, // Band pull-apart with external rotation
  Band_Skull_Crusher: TRICEPS_DOWN,
  Overhead_Slam: ['shoulders', 'abdominals'],
  // Batch 45: jumping the feet in from a plank.
  Groiners: ['shoulders', 'abdominals'],
  // Batch 46: Smith machine versions.
  'wger-925': ['shoulders', 'triceps'], // Smith machine slight incline press
  'wger-1593': ['glutes', 'calves'], // Smith machine split squat
  // Batch 47: cardio and throws.
  'wger-1548': ['abdominals'], // Stair master: the trunk held upright
  'wger-595': ['quadriceps', 'shoulders'], // Skipping: the knees absorb each hop, the shoulders turn the rope
  Backward_Medicine_Ball_Throw: ['quadriceps', 'glutes', 'lower back'],
  // Batch 48.
  'wger-1642': ['hamstrings'], // Dumbbell hip thrust
  'wger-1503': ['hamstrings', 'adductors'], // Dumbbell frog press
  'wger-1131': ['hamstrings'], // Cable glute extension
  'wger-1613': ['hamstrings'], // Rubber band glute kickback
  'wger-1098': REAR_RAISE, // Seated rear delt raise
  'wger-1730': SIDE_RAISE, // Cable side lateral raise
  'wger-1885': ['middle back', 'lower back'], // YTWL: the back holds the hinge
  Cable_Hip_Adduction: ['adductors'],
  Cable_Reverse_Crunch: LEGS_UP,
  Wind_Sprints: LEGS_UP,
  // Batch 51: shrugs, the grip holding the weight.
  Barbell_Shrug: ['forearms'],
  Dumbbell_Shrug: ['forearms'],
  Cable_Shrugs: ['forearms'],
  'wger-490': ['biceps', 'abdominals'], // Renegade row: the plank held while rowing
  'wger-1580': ['middle back', 'biceps'], // Perpendicular landmine row
  'wger-675': ['quadriceps', 'triceps'], // Turkish get-up: standing up under the weight
  'wger-1266': ['abdominals'], // TRX tricep extension: the body held straight
  Suspended_Reverse_Crunch: LEGS_UP,
  'Weighted_Sit-Ups_-_With_Bands': LEGS_UP,
  Middle_Back_Shrug: ['traps'],
  // Batch 55.
  'wger-1909': LEGS_UP, // Leg wheel
  'wger-1474': LEGS_UP, // W-raise
  'wger-1477': LEGS_UP, // Seated corkscrew
  'wger-1475': ['shoulders', 'quadriceps'], // Black widow knee slides: the plank held
  'wger-1286': ['shoulders', 'chest'], // Dynamic planche
  'wger-1099': ['glutes', 'forearms'], // Dynamic side hold: on one leg, gripping the bell
  'wger-1458': ['middle back'], // Cross-body cable Y-raise
  'wger-980': ['forearms', 'abdominals'], // Commando pull-ups
  'wger-1877': ['middle back'], // Banded scapular retraction
  'wger-1735': ['hamstrings'], // Single-leg side glute press
  Body_Tricep_Press: ['chest', 'abdominals'],
  Sled_Reverse_Flye: REAR_RAISE,
  Sled_Overhead_Triceps_Extension: TRICEPS_OVERHEAD,
  Speed_Band_Overhead_Triceps: TRICEPS_OVERHEAD,
  'Calf-Machine_Shoulder_Shrug': ['forearms'],
  Smith_Machine_Hip_Raise: LEGS_UP,
  'wger-260': ['shoulders', 'quadriceps'], // Full sit outs
};

/** Pictured exercises that work only their own muscle group. */
export const ISOLATION = new Set([
  'Leg_Extensions',
  // Inner thighs: lifting the bottom leg while side-lying.
  'Side-Lying_Hip_Adduction',
  'Single-Leg_Leg_Extension',
  // Calves & shins: the calf raises and the tibialis raise.
  'Bodyweight_Calf_Raise',
  'Single-Leg_Calf_Raise',
  'Tibialis_Raise',
  'Seated_Calf_Raise',
  'Barbell_Seated_Calf_Raise',
  'Standing_Calf_Raises',
  'Rocking_Standing_Calf_Raise',
  'Standing_Dumbbell_Calf_Raise',
  'Standing_Barbell_Calf_Raise',
  'Donkey_Calf_Raises',
  'Calf_Press_On_The_Leg_Press_Machine',
  'Calf_Raise_On_A_Dumbbell',
  'Dumbbell_Seated_One-Leg_Calf_Raise',
  'Calf_Press',
  'wger-1243', // Double leg calf raise
  'wger-1804', // Ankle dorsiflexion rocks
  // Forearms: wrist curls.
  'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench',
  'Palms-Down_Wrist_Curl_Over_A_Bench',
  'Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench',
  'Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench',
  'Seated_Dumbbell_Palms-Up_Wrist_Curl',
  'Seated_Dumbbell_Palms-Down_Wrist_Curl',
  'Seated_Palm-Up_Barbell_Wrist_Curl',
  'Seated_Palms-Down_Barbell_Wrist_Curl',
  'Seated_One-Arm_Dumbbell_Palms-Down_Wrist_Curl',
  'Seated_One-Arm_Dumbbell_Palms-Up_Wrist_Curl',
  'Cable_Wrist_Curl',
  'Seated_Two-Arm_Palms-Up_Low-Pulley_Wrist_Curl',
  'Finger_Curls',
  // Forearms: closing the hand is the finger flexors alone.
  'Hand_Gripper_Squeeze',
  'Grip_Ball_Squeeze',
  'Thumb_Fist',
  'Standing_Palms-Up_Barbell_Behind_The_Back_Wrist_Curl',
  // Neck: bending the head forward is the neck's own front muscles.
  'Lying_Face_Up_Plate_Neck_Resistance',
  // Abs: crunches curl the spine with the abs and obliques alone.
  'Crunches',
  'Cable_Crunch',
  'Rope_Crunch',
  'Crunch_-_Hands_Overhead',
  'Decline_Crunch',
  'Tuck_Crunch',
  'Reverse_Crunch',
  'Decline_Reverse_Crunch',
  'Ab_Crunch_Machine',
  'wger-1415', // Dumbbell crunches
  'wger-1287', // Reach ups
  'wger-171', // Incline crunches
  'Weighted_Crunches',
  'Elbow_to_Knee',
  'Cable_Seated_Crunch',
  // A frog sit-up only curls the shoulders up, with the legs out of the way.
  'Frog_Sit-Ups',
  'Bent-Knee_Hip_Raise',
  'Bottoms_Up',
  // Holds and stretches: a calf stretch stretches only the calf group.
  'Calf_Stretch_Hands_Against_Wall',
  'Calf_Stretch_Elbows_Against_Wall',
  'Hamstring_Stretch',
  'wger-1394', // Sit & reach
  'Lying_Prone_Quadriceps',
  'Shoulder_Stretch',
  'wger-1713', // Doorway pectoral stretch
  // Batch 43: twists and side bends work the abs and obliques alone; leg swings and stretches their own group.
  'wger-1377', // Torso twist
  'Standing_Lateral_Stretch',
  'Seated_Overhead_Stretch',
  'Alternate_Heel_Touchers',
  'wger-1411', // Heel touches
  'wger-1081', // Shoulder dislocates
  'Front_Leg_Raises',
  'Side_Leg_Raises',
  'Rear_Leg_Raises',
  'Standing_Hip_Flexors',
  // Batch 44: rotator-cuff turns, side bends and twists.
  'Calf_Raises_-_With_Bands',
  'External_Rotation_with_Band',
  'Internal_Rotation_with_Band',
  'Dumbbell_Side_Bend',
  'wger-577', // Side dumbbell trunk flexion
  'Seated_Barbell_Twist',
  'Plate_Twist',
  'Torso_Rotation',
  // Batch 45: stretches and mobility drills for one group.
  'wger-1966', // Half-kneeling thoracic rotation
  'wger-1395', // Crossbody leg swings
  'Dynamic_Back_Stretch',
  'wger-1846', // Horse stance
  'Iron_Crosses_stretch',
  'Leg-Up_Hamstring_Stretch',
  'Looking_At_Ceiling',
  'Pelvic_Tilt_Into_Bridge',
  'wger-1810', // Sphinx
  'wger-2528', // Squat sky reach
  'wger-1426', // Standing side crunches
  'wger-716', // Wall slides
  'Smith_Machine_Calf_Raise',
  'wger-1886', // Supine hip abduction
  'wger-1714', // Shoulder pendulum
  'Hip_Flexion_with_Band',
  'Monster_Walk',
  // Batch 49: foam rolling works only the group rolled; stretches their own group.
  'Calves-SMR',
  'Hamstring-SMR',
  'Quadriceps-SMR',
  'Lower_Back-SMR',
  'Piriformis-SMR',
  'Anterior_Tibialis-SMR',
  'wger-1680',
  'Ankle_On_The_Knee',
  'Lying_Bent_Leg_Groin',
  'Groin_and_Back_Stretch',
  'Adductor_Groin',
  'wger-2666',
  'Standing_Soleus_And_Achilles_Stretch',
  'Standing_Hamstring_and_Calf_Stretch',
  'Upper_Back_Stretch',
  'wger-1027',
  'wger-1841',
  'wger-2523',
  'Oblique_Crunches_-_On_The_Floor',
  // Batch 54.
  'Kneeling_Hip_Flexor',
  'All_Fours_Quad_Stretch',
  'Standing_Elevated_Quad_Stretch',
  'Quad_Stretch',
  'On_Your_Side_Quad_Stretch',
  'Intermediate_Hip_Flexor_and_Quad_Stretch',
  'Lying_Crossover',
  'wger-1845',
  'Ankle_Circles',
  'Wrist_Circles',
  'Oblique_Crunches',
  'Decline_Oblique_Crunch',
  'Kneeling_Cable_Crunch_With_Alternating_Oblique_Twists',
  'wger-148', // Calf raises on a hack machine
  // Batch 55.
  'wger-1398',
  'wger-1478',
  'wger-1582',
  'wger-1844',
  'wger-1915',
  'Wrist_Rotations_with_Straight_Bar',
  'Band_Hip_Adductions',
  'wger-1241',
  'wger-1242',
  'Seated_Band_Hamstring_Curl',
  'Prone_Manual_Hamstring',
  'One-Arm_High-Pulley_Cable_Side_Bends',
  // Batch 56.
  'Side_Neck_Stretch',
  'wger-1007',
  'wger-1939',
  'Kneeling_Forearm_Stretch',
  'One_Arm_Against_Wall',
  'Lower_Back_Curl',
  'Peroneals_Stretch',
  'Posterior_Tibialis_Stretch',
  'IT_Band_and_Glute_Stretch',
  'Intermediate_Groin_Stretch',
  // Batch 57.
  'Iliotibial_Tract-SMR',
  'Peroneals-SMR',
  'Latissimus_Dorsi-SMR',
  'Brachialis-SMR',
  'Adductor',
  'Neck-SMR',
  'Foot-SMR',
  'Chest_Stretch_on_Stability_Ball',
  'Stomach_Vacuum',
  'wger-1828',
  'wger-2555',
  'Dumbbell_Lying_Pronation',
  'Dumbbell_Lying_Supination',
  // Batch 58.
  'Smith_Machine_Reverse_Calf_Raises',
  'Plate_Pinch',
  'Side-Lying_Floor_Stretch',
  // Batch 59.
  'Chain_Handle_Extension',
  'wger-1581',
  'wger-2494',
  'Seated_Head_Harness_Neck_Resistance',
  'wger-1662',
  'Cable_Judo_Flip',
  'Standing_Rope_Crunch',
  'Cable_Russian_Twists',
  'Bosu_Ball_Cable_Crunch_With_Side_Bends',
  'wger-1835',
  'On-Your-Back_Quad_Stretch',
  // Batch 60.
  'wger-2613',
  'wger-1884',
  'wger-312',
  'One-Arm_Incline_Lateral_Raise',
  'Weighted_Ball_Side_Bend',
  'wger-2483',
]);
