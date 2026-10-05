// The best exercises for each muscle group and each muscle, best first. findExercises()
// (exercises.ts) lists these before everything else, so the first result is a proven staple
// rather than whatever sorts first alphabetically.
//
// Only free-exercise-db and hand-written exercise ids (wger ids can change between downloads).
// scripts/build-exercises.ts checks that every id exists. Imported by the build too, so
// no runtime imports here.

import type { MuscleGroupId, SubMuscleId } from './muscles';

export const TOP_PICKS_BY_GROUP: Record<MuscleGroupId, readonly string[]> = {
  chest: [
    'Barbell_Bench_Press_-_Medium_Grip',
    'Incline_Dumbbell_Press',
    'Dips_-_Chest_Version',
    'Dumbbell_Bench_Press',
    'Cable_Crossover',
    'Pushups',
  ],
  shoulders: [
    'Barbell_Shoulder_Press',
    'Dumbbell_Shoulder_Press',
    'Side_Lateral_Raise',
    'Face_Pull',
    'Arnold_Dumbbell_Press',
    'Reverse_Flyes',
  ],
  biceps: ['Barbell_Curl', 'Incline_Dumbbell_Curl', 'Hammer_Curls', 'Preacher_Curl', 'Bayesian_Cable_Curl'],
  triceps: [
    'Close-Grip_Barbell_Bench_Press',
    'Dips_-_Triceps_Version',
    'Lying_Triceps_Press',
    'Cable_Rope_Overhead_Triceps_Extension',
    'Triceps_Pushdown',
  ],
  forearms: [
    'Farmers_Carry',
    'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench',
    'Palms-Down_Wrist_Curl_Over_A_Bench',
    'Reverse_Barbell_Curl',
    'Hammer_Curls',
    'Dead_Hang',
  ],
  abdominals: ['Hanging_Leg_Raise', 'Cable_Crunch', 'Ab_Roller', 'Plank', 'Pallof_Press', 'Dead_Bug'],
  neck: [
    'Lying_Face_Up_Plate_Neck_Resistance',
    'Lying_Face_Down_Plate_Neck_Resistance',
    'Isometric_Neck_Exercise_-_Front_And_Back',
    'Isometric_Neck_Exercise_-_Sides',
    'Seated_Head_Harness_Neck_Resistance',
  ],
  traps: ['Barbell_Shrug', 'Dumbbell_Shrug', 'Farmers_Carry', 'Rack_Pulls'],
  middle_back: [
    'Bent_Over_Barbell_Row',
    'Chest-Supported_Dumbbell_Row',
    'Seated_Cable_Rows',
    'T-Bar_Row_with_Handle',
    'Inverted_Row',
    'Face_Pull',
  ],
  lats: ['Pullups', 'Wide-Grip_Lat_Pulldown', 'One-Arm_Dumbbell_Row', 'Chin-Up', 'Straight-Arm_Pulldown', 'Meadows_Row'],
  lower_back: [
    'Barbell_Deadlift',
    'Hyperextensions_Back_Extensions',
    'Good_Morning',
    'Romanian_Deadlift',
    'Bird_Dog',
    'Superman',
  ],
  glutes: [
    'Barbell_Hip_Thrust',
    'Romanian_Deadlift',
    'Bulgarian_Split_Squat',
    'Barbell_Squat',
    'Butt_Lift_Bridge',
    'One-Legged_Cable_Kickback',
  ],
  abductors: ['Side-Lying_Hip_Abduction', 'Thigh_Abductor', 'Monster_Walk', 'Clamshell', 'Side_Plank_with_Leg_Lift'],
  adductors: ['Copenhagen_Plank', 'Short-Lever_Copenhagen_Plank', 'Cossack_Squat', 'Thigh_Adductor', 'Sumo_Deadlift'],
  quadriceps: [
    'Barbell_Squat',
    'Front_Squat_Clean_Grip',
    'Bulgarian_Split_Squat',
    'Leg_Press',
    'Hack_Squat',
    'Leg_Extensions',
  ],
  hamstrings: [
    'Romanian_Deadlift',
    'Lying_Leg_Curls',
    'Seated_Leg_Curl',
    'Natural_Glute_Ham_Raise',
    'Nordic_Curl_Negative',
    'Good_Morning',
  ],
  calves: ['Standing_Calf_Raises', 'Seated_Calf_Raise', 'Single-Leg_Calf_Raise', 'Donkey_Calf_Raises', 'Tibialis_Raise'],
};

const NECK_FRONT = ['Lying_Face_Up_Plate_Neck_Resistance', 'Isometric_Neck_Exercise_-_Front_And_Back'];
const NECK_BACK = ['Lying_Face_Down_Plate_Neck_Resistance', 'Seated_Head_Harness_Neck_Resistance'];
const ROWS = ['Chest-Supported_Dumbbell_Row', 'Seated_Cable_Rows', 'Bent_Over_Barbell_Row', 'Face_Pull'];
const ERECTORS = ['Barbell_Deadlift', 'Hyperextensions_Back_Extensions', 'Good_Morning', 'Bird_Dog'];
const ADDUCTORS = ['Copenhagen_Plank', 'Thigh_Adductor', 'Cossack_Squat'];
const VASTI = ['Barbell_Squat', 'Leg_Press', 'Hack_Squat', 'Leg_Extensions'];
const HIP_HINGES = ['Romanian_Deadlift', 'Good_Morning', 'Stiff-Legged_Dumbbell_Deadlift'];
const KNEE_CURLS = ['Lying_Leg_Curls', 'Seated_Leg_Curl', 'Nordic_Curl_Negative', 'Natural_Glute_Ham_Raise'];
const STRAIGHT_LEG_CALF = ['Standing_Calf_Raises', 'Single-Leg_Calf_Raise', 'Donkey_Calf_Raises'];
const WRIST_FLEXION = ['Palms-Up_Barbell_Wrist_Curl_Over_A_Bench', 'Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench'];
const WRIST_EXTENSION = ['Palms-Down_Wrist_Curl_Over_A_Bench', 'Wrist_Roller', 'Reverse_Barbell_Curl'];
const ROTATOR_CUFF = ['External_Rotation_with_Cable', 'External_Rotation', 'Face_Pull'];

/** For a single muscle. Muscles without a list use their group's. */
export const TOP_PICKS_BY_MUSCLE: Partial<Record<SubMuscleId, readonly string[]>> = {
  pec_major_clavicular: [
    'Barbell_Incline_Bench_Press_-_Medium_Grip',
    'Incline_Dumbbell_Press',
    'Low-to-High_Cable_Fly',
    'Incline_Dumbbell_Flyes',
  ],
  pec_major_sternocostal: ['Barbell_Bench_Press_-_Medium_Grip', 'Dumbbell_Bench_Press', 'Dumbbell_Flyes', 'Pushups', 'Butterfly'],
  pec_major_abdominal: ['Dips_-_Chest_Version', 'Decline_Barbell_Bench_Press', 'Cable_Crossover', 'Decline_Dumbbell_Flyes'],
  serratus_anterior: ['Scapular_Push-Up', 'Pushups'],
  deltoid_anterior: ['Barbell_Shoulder_Press', 'Dumbbell_Shoulder_Press', 'Arnold_Dumbbell_Press', 'Landmine_Press'],
  deltoid_lateral: ['Side_Lateral_Raise', 'Cable_Seated_Lateral_Raise', 'One-Arm_Incline_Lateral_Raise', 'Upright_Barbell_Row'],
  deltoid_posterior: ['Reverse_Flyes', 'Face_Pull', 'Cable_Rear_Delt_Fly', 'Seated_Bent-Over_Rear_Delt_Raise'],
  supraspinatus: ['Dumbbell_Scaption', 'Side_Lateral_Raise'],
  infraspinatus: ROTATOR_CUFF,
  teres_minor: ROTATOR_CUFF,
  biceps_long_head: ['Incline_Dumbbell_Curl', 'Bayesian_Cable_Curl', 'Barbell_Curl'],
  biceps_short_head: ['Preacher_Curl', 'Concentration_Curls', 'Spider_Curl'],
  brachialis: ['Hammer_Curls', 'Reverse_Barbell_Curl', 'Cross_Body_Hammer_Curl'],
  triceps_long_head: [
    'Cable_Rope_Overhead_Triceps_Extension',
    'Standing_Overhead_Barbell_Triceps_Extension',
    'Lying_Triceps_Press',
  ],
  triceps_lateral_head: ['Triceps_Pushdown', 'Close-Grip_Barbell_Bench_Press', 'Dips_-_Triceps_Version', 'Tricep_Dumbbell_Kickback'],
  triceps_medial_head: ['Reverse_Grip_Triceps_Pushdown', 'Close-Grip_Barbell_Bench_Press'],
  brachioradialis: ['Hammer_Curls', 'Reverse_Barbell_Curl'],
  flexor_carpi_radialis: WRIST_FLEXION,
  palmaris_longus: WRIST_FLEXION,
  flexor_carpi_ulnaris: WRIST_FLEXION,
  flexor_digitorum_superficialis: ['Farmers_Carry', 'Dead_Hang', 'Plate_Pinch'],
  extensor_carpi_radialis_longus: WRIST_EXTENSION,
  extensor_carpi_radialis_brevis: WRIST_EXTENSION,
  extensor_digitorum: WRIST_EXTENSION,
  extensor_carpi_ulnaris: WRIST_EXTENSION,
  thenar_muscles: ['Plate_Pinch', 'Farmers_Carry'],
  rectus_abdominis_upper: ['Cable_Crunch', 'Crunches', 'Ab_Roller'],
  rectus_abdominis_lower: ['Hanging_Leg_Raise', 'Hanging_Knee_Raise', 'Flat_Bench_Lying_Leg_Raise', 'Dead_Bug'],
  external_oblique: ['Pallof_Press', 'Side_Plank', 'Standing_Cable_Wood_Chop', 'Russian_Twist'],
  sternocleidomastoid: NECK_FRONT,
  scalenes: ['Isometric_Neck_Exercise_-_Sides'],
  splenius_capitis: NECK_BACK,
  levator_scapulae: ['Dumbbell_Shrug', 'Barbell_Shrug'],
  trapezius_upper: ['Barbell_Shrug', 'Dumbbell_Shrug', 'Farmers_Carry'],
  trapezius_middle: ROWS,
  trapezius_lower: ['Incline_Y-Raise', 'Scapular_Pull-Up', 'Dumbbell_Scaption'],
  rhomboid_major: ROWS,
  rhomboid_minor: ROWS,
  latissimus_dorsi: ['Pullups', 'Wide-Grip_Lat_Pulldown', 'One-Arm_Dumbbell_Row', 'Straight-Arm_Pulldown'],
  teres_major: ['Straight-Arm_Pulldown', 'Pullups', 'One-Arm_Dumbbell_Row'],
  iliocostalis: ERECTORS,
  longissimus: ERECTORS,
  spinalis: ERECTORS,
  gluteus_maximus: ['Barbell_Hip_Thrust', 'Romanian_Deadlift', 'Bulgarian_Split_Squat', 'Butt_Lift_Bridge'],
  gluteus_medius: ['Side-Lying_Hip_Abduction', 'Thigh_Abductor', 'Monster_Walk', 'Clamshell'],
  tensor_fasciae_latae: ['Thigh_Abductor', 'Side-Lying_Hip_Abduction'],
  adductor_longus: ADDUCTORS,
  adductor_magnus: ['Sumo_Deadlift', 'Cossack_Squat', 'Thigh_Adductor'],
  gracilis: ADDUCTORS,
  pectineus: ADDUCTORS,
  rectus_femoris: ['Leg_Extensions', 'Reverse_Nordic', 'Weighted_Sissy_Squat'],
  vastus_lateralis: VASTI,
  vastus_medialis: VASTI,
  biceps_femoris_long_head: HIP_HINGES,
  biceps_femoris_short_head: KNEE_CURLS,
  semitendinosus: KNEE_CURLS,
  semimembranosus: HIP_HINGES,
  gastrocnemius_medial_head: STRAIGHT_LEG_CALF,
  gastrocnemius_lateral_head: STRAIGHT_LEG_CALF,
  soleus: ['Seated_Calf_Raise', 'Barbell_Seated_Calf_Raise'],
  tibialis_anterior: ['Tibialis_Raise'],
};
