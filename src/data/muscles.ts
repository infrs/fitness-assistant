// Muscle groups and the individual muscles inside them.
//
// Groups match the muscles in the exercise data. Each muscle is a real, named muscle
// (or a named part of one, like the clavicular head of the pectoralis major) that you
// can tap on the 3D body. A muscle can have a `focus` rule: exercise names that
// especially train it, which the exercise build turns into a `focus` list per exercise.
//
// Imported by the app, the DOM component and the Node build scripts, so this file
// must not import anything at runtime (type-only imports are fine).

import type { Muscle } from './types';

export type ViewSide = 'front' | 'back';

export const MUSCLE_GROUPS = [
  'chest',
  'shoulders',
  'biceps',
  'triceps',
  'forearms',
  'abdominals',
  'neck',
  'traps',
  'middle_back',
  'lats',
  'lower_back',
  'glutes',
  'abductors',
  'adductors',
  'quadriceps',
  'hamstrings',
  'calves',
] as const;

export type MuscleGroupId = (typeof MUSCLE_GROUPS)[number];

export interface GroupCamera {
  /** Degrees around the body: 0 = front, 180 = back, -90 = the body's right side. */
  azimuth: number;
  /** Frame both sides of the body, or just the right arm/leg for a closer look. */
  frame: 'both' | 'right';
}

export interface MuscleGroupInfo {
  id: MuscleGroupId;
  label: string;
  /** Muscle name in the exercise data. */
  muscle: Muscle;
  /** How the 3D view frames this group when you open it. */
  camera: GroupCamera;
}

export const MUSCLE_GROUP_INFO: readonly MuscleGroupInfo[] = [
  { id: 'chest', label: 'Chest', muscle: 'chest', camera: { azimuth: 0, frame: 'both' } },
  { id: 'shoulders', label: 'Shoulders', muscle: 'shoulders', camera: { azimuth: -65, frame: 'right' } },
  { id: 'biceps', label: 'Biceps', muscle: 'biceps', camera: { azimuth: -25, frame: 'right' } },
  { id: 'triceps', label: 'Triceps', muscle: 'triceps', camera: { azimuth: -150, frame: 'right' } },
  { id: 'forearms', label: 'Forearms & hands', muscle: 'forearms', camera: { azimuth: -30, frame: 'right' } },
  { id: 'abdominals', label: 'Abs', muscle: 'abdominals', camera: { azimuth: 0, frame: 'both' } },
  { id: 'neck', label: 'Neck', muscle: 'neck', camera: { azimuth: -50, frame: 'both' } },
  { id: 'traps', label: 'Traps', muscle: 'traps', camera: { azimuth: 180, frame: 'both' } },
  { id: 'middle_back', label: 'Middle back', muscle: 'middle back', camera: { azimuth: 180, frame: 'both' } },
  { id: 'lats', label: 'Lats', muscle: 'lats', camera: { azimuth: 180, frame: 'both' } },
  { id: 'lower_back', label: 'Lower back', muscle: 'lower back', camera: { azimuth: 180, frame: 'both' } },
  { id: 'glutes', label: 'Glutes', muscle: 'glutes', camera: { azimuth: 180, frame: 'both' } },
  { id: 'abductors', label: 'Outer hips', muscle: 'abductors', camera: { azimuth: -130, frame: 'right' } },
  { id: 'adductors', label: 'Inner thighs', muscle: 'adductors', camera: { azimuth: 0, frame: 'both' } },
  { id: 'quadriceps', label: 'Quads', muscle: 'quadriceps', camera: { azimuth: 0, frame: 'both' } },
  { id: 'hamstrings', label: 'Hamstrings', muscle: 'hamstrings', camera: { azimuth: 180, frame: 'both' } },
  { id: 'calves', label: 'Calves & shins', muscle: 'calves', camera: { azimuth: -140, frame: 'right' } },
];

export interface FocusRule {
  /** Matched against the lower-case exercise name. */
  pattern: RegExp;
  /** The exercise's main muscles must include one of these. Defaults to the muscle's own group. */
  groups?: readonly Muscle[];
}

/**
 * How deep a muscle lies, for peeling the 3D body: 1 covers other muscles, 2 is under those,
 * 3 lies against the bones (or under everything else).
 */
export type MuscleLayer = 1 | 2 | 3;

export const MUSCLE_LAYERS: readonly MuscleLayer[] = [1, 2, 3];

interface SubMuscleDef {
  id: string;
  group: MuscleGroupId;
  layer: MuscleLayer;
  /** Anatomical name shown in the app. */
  label: string;
  /** Where it is or what it does, in plain words. */
  detail: string;
  focus?: FocusRule;
}

// Exercise-name patterns shared by several muscles.
const INCLINE_PRESS = /\bincline\b(?!.*push-?up)|decline push-?up|feet elevated|feet on an exercise ball|low cable crossover|low-to-high|guillotine|neck press/;
const FLAT_PRESS =
  /^(?!.*(incline|decline|elevated|exercise ball|guillotine|neck press)).*(bench press|floor press|chest press|machine bench|flyes?\b|flye\b|butterfly|svend|push-?ups?\b|pushups)/;
const DECLINE_PRESS = /\bdecline\b(?!.*push-?up)|incline push-?up|\bdips?\b|^(?!.*low).*(cable crossover|cross over)|iron cross/;
const EXTERNAL_ROTATION = /external rotation|cuban|car drivers/;
const HAMMER_CURL = /hammer|reverse.*curl|zottman/;
const WRIST_CURL = /^(?!.*palms?-down).*wrist curl/;
const REVERSE_WRIST_CURL = /palms?-down.*wrist curl|wrist roller/;
const ROW = /^(?!.*upright).*(\brows?\b|face pull|pull apart|reverse fl|middle back shrug)/;
const HIP_HINGE = /romanian|stiff-?legged|stiff legs|good morning|one-legged deadlift/;
const TWIST =
  /oblique|twist|side bend|windmill|wood chop|russian|heel touch|cross-body crunch|elbow to knee|side plank|pallof|torso rotation|landmine 180|judo flip|figure 8|cable lift|spell caster|bent press/;
const KNEE_CURL =/leg curl|hamstring curl|glute.?ham|hamstring slides|nordic/;
const STRAIGHT_LEG_CALF_RAISE =
  /^(?!.*seated).*(standing.*calf raise|standing calf|donkey|calf press|calf raise on a dumbbell|smith machine calf raise|calf raises - with bands|gastrocnemius|bodyweight calf raise|single-leg calf raise)/;

export const SUB_MUSCLES = [
  // Chest. On push-ups the angle flips: feet up (decline) works the upper chest, hands up (incline) the lower.
  { id: 'pec_major_clavicular', group: 'chest', layer: 1, label: 'Upper pectoralis major', detail: 'Clavicular head, just under the collarbone', focus: { pattern: INCLINE_PRESS } },
  { id: 'pec_major_sternocostal', group: 'chest', layer: 1, label: 'Middle pectoralis major', detail: 'Sternocostal head, the bulk of the chest', focus: { pattern: FLAT_PRESS } },
  { id: 'pec_major_abdominal', group: 'chest', layer: 1, label: 'Lower pectoralis major', detail: 'Abdominal part, along the lower edge of the chest', focus: { pattern: DECLINE_PRESS } },
  { id: 'serratus_anterior', group: 'chest', layer: 2, label: 'Serratus anterior', detail: 'Along the ribs, below the armpit', focus: { pattern: /scapular push-?up|serratus/ } },
  { id: 'pec_minor', group: 'chest', layer: 2, label: 'Pectoralis minor', detail: 'Under the pectoralis major; pulls the shoulder blade forward and down' },

  // Shoulders
  {
    id: 'deltoid_anterior',
    group: 'shoulders',
    layer: 1,
    label: 'Anterior deltoid',
    detail: 'Front of the shoulder',
    focus: {
      pattern: /^(?!.*(lateral|rear|reverse|external|internal|cuban|upright)).*(\bfront\b|military|shoulder press|arnold|push press|\bjerk\b|bradford|handstand|\bpress\b|jammer|straight raises)/,
    },
  },
  {
    id: 'deltoid_lateral',
    group: 'shoulders',
    layer: 1,
    label: 'Lateral deltoid',
    detail: 'Side of the shoulder',
    focus: { pattern: /^(?!.*(rear|bent over|reverse)).*(lateral|laterals|upright row|scaption|deltoid raise|power partials)/ },
  },
  {
    id: 'deltoid_posterior',
    group: 'shoulders',
    layer: 1,
    label: 'Posterior deltoid',
    detail: 'Back of the shoulder',
    focus: { pattern: /rear|reverse fl|back fl|face pull|pull apart|bent over.*(raise|lateral)|bent-over.*raise/ },
  },
  { id: 'supraspinatus', group: 'shoulders', layer: 2, label: 'Supraspinatus', detail: 'Rotator cuff, above the spine of the shoulder blade', focus: { pattern: /scaption/ } },
  { id: 'infraspinatus', group: 'shoulders', layer: 2, label: 'Infraspinatus', detail: 'Rotator cuff, on the back of the shoulder blade', focus: { pattern: EXTERNAL_ROTATION } },
  { id: 'teres_minor', group: 'shoulders', layer: 2, label: 'Teres minor', detail: 'Rotator cuff, along the outer edge of the shoulder blade', focus: { pattern: EXTERNAL_ROTATION } },
  { id: 'subscapularis', group: 'shoulders', layer: 3, label: 'Subscapularis', detail: 'Rotator cuff, on the front of the shoulder blade against the ribs', focus: { pattern: /internal rotation/ } },

  // Front of the upper arm
  {
    id: 'biceps_long_head',
    group: 'biceps',
    layer: 1,
    label: 'Biceps brachii (long head)',
    detail: 'Outer head of the biceps',
    focus: { pattern: /^(?!.*(hammer|inner|prone|concentration)).*(incline (dumbbell )?curl|drag curl|close-grip.*curl|lying supine|bayesian)/ },
  },
  {
    id: 'biceps_short_head',
    group: 'biceps',
    layer: 1,
    label: 'Biceps brachii (short head)',
    detail: 'Inner head of the biceps',
    focus: { pattern: /^(?!.*(hammer|reverse|zottman)).*(preacher|spider|concentration|wide-grip.*curl|inner.?biceps)/ },
  },
  { id: 'brachialis', group: 'biceps', layer: 2, label: 'Brachialis', detail: 'Under the biceps; makes the upper arm look thicker', focus: { pattern: /hammer|reverse.*curl|zottman|brachialis/ } },
  { id: 'coracobrachialis', group: 'biceps', layer: 2, label: 'Coracobrachialis', detail: 'Inner upper arm, near the armpit' },

  // Back of the upper arm
  {
    id: 'triceps_long_head',
    group: 'triceps',
    layer: 1,
    label: 'Triceps brachii (long head)',
    detail: 'Inner back of the arm; the biggest head',
    focus: {
      pattern: /^(?!.*(bent-over|bent over|supinated|pronated)).*(overhead|behind the head|skull ?crusher|skullcrusher|lying.*(extension|triceps press)|incline.*extension|decline.*extension|seated triceps press|standing (dumbbell|one-arm dumbbell|towel) triceps extension)/,
    },
  },
  {
    id: 'triceps_lateral_head',
    group: 'triceps',
    layer: 1,
    label: 'Triceps brachii (lateral head)',
    detail: 'Outer back of the arm, the "horseshoe"',
    focus: {
      pattern: /^(?!.*reverse).*(push-?down|kickback|\bdips?\b|dip machine|close-grip|floor press|board press|pin press|tate press|jm press|body tricep press|body-up|bent-over.*extension|bent over.*extension)/,
    },
  },
  {
    id: 'triceps_medial_head',
    group: 'triceps',
    layer: 2,
    label: 'Triceps brachii (medial head)',
    detail: 'Deep head, just above the elbow',
    focus: { pattern: /reverse grip triceps pushdown|reverse triceps bench|supinated/ },
  },
  { id: 'anconeus', group: 'triceps', layer: 2, label: 'Anconeus', detail: 'Small muscle at the back of the elbow' },

  // Forearm and hand
  { id: 'brachioradialis', group: 'forearms', layer: 1, label: 'Brachioradialis', detail: 'Top of the forearm; bends the elbow', focus: { pattern: HAMMER_CURL, groups: ['forearms', 'biceps'] } },
  { id: 'pronator_teres', group: 'forearms', layer: 1, label: 'Pronator teres', detail: 'Turns the palm down', focus: { pattern: /pronation/ } },
  { id: 'flexor_carpi_radialis', group: 'forearms', layer: 1, label: 'Flexor carpi radialis', detail: 'Bends the wrist, thumb side', focus: { pattern: WRIST_CURL } },
  { id: 'palmaris_longus', group: 'forearms', layer: 1, label: 'Palmaris longus', detail: 'Middle of the inner forearm (some people don’t have it)', focus: { pattern: WRIST_CURL } },
  { id: 'flexor_carpi_ulnaris', group: 'forearms', layer: 1, label: 'Flexor carpi ulnaris', detail: 'Bends the wrist, little-finger side', focus: { pattern: WRIST_CURL } },
  { id: 'flexor_digitorum_superficialis', group: 'forearms', layer: 2, label: 'Flexor digitorum superficialis', detail: 'Bends the fingers; key for grip', focus: { pattern: /finger curls|hand squeeze/ } },
  { id: 'extensor_carpi_radialis_longus', group: 'forearms', layer: 1, label: 'Extensor carpi radialis longus', detail: 'Straightens the wrist, thumb side', focus: { pattern: REVERSE_WRIST_CURL } },
  { id: 'extensor_carpi_radialis_brevis', group: 'forearms', layer: 2, label: 'Extensor carpi radialis brevis', detail: 'Straightens the wrist', focus: { pattern: REVERSE_WRIST_CURL } },
  { id: 'extensor_digitorum', group: 'forearms', layer: 1, label: 'Extensor digitorum', detail: 'Straightens the fingers', focus: { pattern: REVERSE_WRIST_CURL } },
  { id: 'extensor_digiti_minimi', group: 'forearms', layer: 1, label: 'Extensor digiti minimi', detail: 'Straightens the little finger' },
  { id: 'extensor_carpi_ulnaris', group: 'forearms', layer: 1, label: 'Extensor carpi ulnaris', detail: 'Straightens the wrist, little-finger side', focus: { pattern: REVERSE_WRIST_CURL } },
  { id: 'abductor_pollicis_longus', group: 'forearms', layer: 2, label: 'Abductor pollicis longus', detail: 'Moves the thumb away from the hand' },
  { id: 'extensor_pollicis_brevis', group: 'forearms', layer: 2, label: 'Extensor pollicis brevis', detail: 'Straightens the thumb' },
  { id: 'thenar_muscles', group: 'forearms', layer: 1, label: 'Thenar muscles', detail: 'The ball of the thumb', focus: { pattern: /plate pinch|hand squeeze/ } },
  { id: 'hypothenar_muscles', group: 'forearms', layer: 1, label: 'Hypothenar muscles', detail: 'The little-finger side of the palm', focus: { pattern: /hand squeeze/ } },
  { id: 'lumbricals_interossei', group: 'forearms', layer: 2, label: 'Lumbricals and interossei', detail: 'Small muscles between the bones of the hand', focus: { pattern: /hand squeeze/ } },
  { id: 'flexor_digitorum_profundus', group: 'forearms', layer: 3, label: 'Flexor digitorum profundus', detail: 'Deep finger flexor, under the superficial one; bends the fingertips' },
  { id: 'supinator', group: 'forearms', layer: 3, label: 'Supinator', detail: 'Deep in the upper forearm; turns the palm up' },

  // Abs. The rectus abdominis is one muscle; "upper" and "lower" are above and below the navel.
  {
    id: 'rectus_abdominis_upper',
    group: 'abdominals',
    layer: 2,
    label: 'Upper rectus abdominis',
    detail: 'The six-pack above the navel',
    focus: { pattern: /^(?!.*(reverse|oblique|cross|twist|side|tuck)).*(crunch|sit-?ups?\b|jackknife)/ },
  },
  {
    id: 'rectus_abdominis_lower',
    group: 'abdominals',
    layer: 2,
    label: 'Lower rectus abdominis',
    detail: 'The six-pack below the navel',
    focus: {
      pattern: /reverse crunch|leg raise|knee\/hip raise|hip raise|knee raise|toes-to-bar|pull-in|leg tucks|tuck crunch|hanging pike|scissor kick|butt-ups|bottoms up|dead bug/,
    },
  },
  {
    id: 'external_oblique',
    group: 'abdominals',
    layer: 1,
    label: 'External oblique',
    detail: 'Sides of the waist',
    focus: { pattern: TWIST },
  },
  { id: 'internal_oblique', group: 'abdominals', layer: 2, label: 'Internal oblique', detail: 'Under the external oblique; twists and bends the trunk', focus: { pattern: TWIST } },
  { id: 'transversus_abdominis', group: 'abdominals', layer: 3, label: 'Transversus abdominis', detail: 'The deepest layer of the belly; braces the trunk like a belt', focus: { pattern: /plank|vacuum|hollow|dead bug|bird dog/ } },
  { id: 'iliopsoas', group: 'abdominals', layer: 3, label: 'Iliopsoas', detail: 'Psoas and iliacus, deep in the belly and the front of the hip; lifts the thigh', focus: { pattern: /leg raise|knee raise|knee\/hip raise|hip flex|mountain climber|v-up|jackknife/ } },

  // Neck
  { id: 'sternocleidomastoid', group: 'neck', layer: 1, label: 'Sternocleidomastoid', detail: 'Front and side of the neck; turns and bends the head', focus: { pattern: /face up|front|sides|side neck/ } },
  { id: 'scalenes', group: 'neck', layer: 2, label: 'Scalenes', detail: 'Side of the neck (anterior, middle and posterior scalene)', focus: { pattern: /sides|side neck/ } },
  { id: 'splenius_capitis', group: 'neck', layer: 2, label: 'Splenius capitis', detail: 'Back of the neck; tilts the head back', focus: { pattern: /face down|harness|back|chin to chest/ } },
  { id: 'levator_scapulae', group: 'neck', layer: 2, label: 'Levator scapulae', detail: 'Side and back of the neck; lifts the shoulder blade', focus: { pattern: /side neck|shrug/, groups: ['neck', 'traps'] } },

  // Trapezius and the middle of the back
  { id: 'trapezius_upper', group: 'traps', layer: 1, label: 'Upper trapezius', detail: 'Descending part, from the neck to the shoulder', focus: { pattern: /shrug|upright.*row|high pull/, groups: ['traps', 'shoulders'] } },
  { id: 'trapezius_middle', group: 'middle_back', layer: 1, label: 'Middle trapezius', detail: 'Transverse part, across the shoulder blades', focus: { pattern: ROW, groups: ['middle back', 'shoulders'] } },
  { id: 'trapezius_lower', group: 'middle_back', layer: 1, label: 'Lower trapezius', detail: 'Ascending part, below the shoulder blades', focus: { pattern: /scapular pull|scaption|y-raise/, groups: ['middle back', 'traps', 'shoulders'] } },
  { id: 'rhomboid_major', group: 'middle_back', layer: 2, label: 'Rhomboid major', detail: 'Between the shoulder blades, under the trapezius', focus: { pattern: ROW, groups: ['middle back', 'shoulders'] } },
  { id: 'rhomboid_minor', group: 'middle_back', layer: 2, label: 'Rhomboid minor', detail: 'Above the rhomboid major, under the trapezius', focus: { pattern: ROW, groups: ['middle back', 'shoulders'] } },

  // Lats and lower back
  { id: 'latissimus_dorsi', group: 'lats', layer: 1, label: 'Latissimus dorsi', detail: 'The wide muscle that shapes the back' },
  { id: 'teres_major', group: 'lats', layer: 2, label: 'Teres major', detail: 'Below the shoulder blade; works with the lats' },
  { id: 'iliocostalis', group: 'lower_back', layer: 2, label: 'Iliocostalis', detail: 'Outer column of the erector spinae' },
  { id: 'longissimus', group: 'lower_back', layer: 2, label: 'Longissimus', detail: 'Middle column of the erector spinae' },
  { id: 'spinalis', group: 'lower_back', layer: 2, label: 'Spinalis', detail: 'Inner column of the erector spinae, next to the spine' },
  { id: 'quadratus_lumborum', group: 'lower_back', layer: 3, label: 'Quadratus lumborum', detail: 'Deep in the lower back, from the lowest rib to the pelvis; bends the trunk to the side', focus: { pattern: /side bend|suitcase/, groups: ['lower back', 'abdominals'] } },

  // Hips
  { id: 'gluteus_maximus', group: 'glutes', layer: 1, label: 'Gluteus maximus', detail: 'The main buttock muscle' },
  { id: 'deep_hip_rotators', group: 'glutes', layer: 3, label: 'Deep hip rotators', detail: 'Piriformis and its neighbours, under the gluteus maximus; turn the thigh out' },
  { id: 'gluteus_medius', group: 'abductors', layer: 2, label: 'Gluteus medius', detail: 'Side of the hip; lifts the leg out to the side', focus: { pattern: /clamshell|abduct|monster walk|leg lift/ } },
  { id: 'tensor_fasciae_latae', group: 'abductors', layer: 1, label: 'Tensor fasciae latae', detail: 'Front of the hip, at the side; helps lift the leg out' },
  { id: 'gluteus_minimus', group: 'abductors', layer: 3, label: 'Gluteus minimus', detail: 'Under the gluteus medius; lifts the leg out to the side', focus: { pattern: /clamshell|abduct|monster walk|leg lift/ } },
  { id: 'adductor_longus', group: 'adductors', layer: 1, label: 'Adductor longus', detail: 'Front of the inner thigh' },
  { id: 'adductor_magnus', group: 'adductors', layer: 2, label: 'Adductor magnus', detail: 'The largest inner-thigh muscle' },
  { id: 'gracilis', group: 'adductors', layer: 1, label: 'Gracilis', detail: 'Long, thin muscle down the inner thigh' },
  { id: 'pectineus', group: 'adductors', layer: 1, label: 'Pectineus', detail: 'Top of the inner thigh, at the groin' },
  { id: 'adductor_brevis', group: 'adductors', layer: 2, label: 'Adductor brevis', detail: 'Under the adductor longus, high on the inner thigh' },

  // Front of the thigh
  { id: 'rectus_femoris', group: 'quadriceps', layer: 1, label: 'Rectus femoris', detail: 'Middle of the front thigh; also lifts the leg', focus: { pattern: /leg extension|sissy|hip flex|reverse nordic/ } },
  { id: 'vastus_lateralis', group: 'quadriceps', layer: 2, label: 'Vastus lateralis', detail: 'Outer front thigh' },
  { id: 'vastus_medialis', group: 'quadriceps', layer: 2, label: 'Vastus medialis', detail: 'Inner front thigh, the "teardrop"' },
  { id: 'sartorius', group: 'quadriceps', layer: 1, label: 'Sartorius', detail: 'Long strap across the front of the thigh' },
  { id: 'vastus_intermedius', group: 'quadriceps', layer: 3, label: 'Vastus intermedius', detail: 'Under the rectus femoris, against the thigh bone' },

  // Back of the thigh. Hip hinges tend to favor some heads, knee curls others.
  { id: 'biceps_femoris_long_head', group: 'hamstrings', layer: 1, label: 'Biceps femoris (long head)', detail: 'Outer hamstring', focus: { pattern: HIP_HINGE } },
  { id: 'biceps_femoris_short_head', group: 'hamstrings', layer: 2, label: 'Biceps femoris (short head)', detail: 'Outer hamstring, lower part; only bends the knee', focus: { pattern: /leg curl|hamstring curl/ } },
  { id: 'semitendinosus', group: 'hamstrings', layer: 1, label: 'Semitendinosus', detail: 'Inner hamstring', focus: { pattern: KNEE_CURL } },
  { id: 'semimembranosus', group: 'hamstrings', layer: 2, label: 'Semimembranosus', detail: 'Inner hamstring, under the semitendinosus', focus: { pattern: HIP_HINGE } },

  // Lower leg
  { id: 'gastrocnemius_medial_head', group: 'calves', layer: 1, label: 'Gastrocnemius (medial head)', detail: 'Inner upper calf; works most with straight knees', focus: { pattern: STRAIGHT_LEG_CALF_RAISE } },
  { id: 'gastrocnemius_lateral_head', group: 'calves', layer: 1, label: 'Gastrocnemius (lateral head)', detail: 'Outer upper calf; works most with straight knees', focus: { pattern: STRAIGHT_LEG_CALF_RAISE } },
  { id: 'soleus', group: 'calves', layer: 2, label: 'Soleus', detail: 'Under the gastrocnemius; works most with bent knees', focus: { pattern: /seated.*calf raise|soleus/ } },
  { id: 'fibularis_longus', group: 'calves', layer: 2, label: 'Fibularis longus', detail: 'Outer lower leg (also called peroneus longus)', focus: { pattern: /peroneal/ } },
  { id: 'fibularis_brevis', group: 'calves', layer: 3, label: 'Fibularis brevis', detail: 'Outer lower leg, near the ankle', focus: { pattern: /peroneal/ } },
  { id: 'tibialis_anterior', group: 'calves', layer: 2, label: 'Tibialis anterior', detail: 'Front of the shin; lifts the foot', focus: { pattern: /reverse calf raise|tibialis/ } },
  { id: 'tibialis_posterior', group: 'calves', layer: 3, label: 'Tibialis posterior', detail: 'Deep in the back of the calf; holds up the arch of the foot' },
] as const satisfies readonly SubMuscleDef[];

export type SubMuscle = (typeof SUB_MUSCLES)[number];
export type SubMuscleId = SubMuscle['id'];

export const SUB_MUSCLE_IDS: readonly SubMuscleId[] = SUB_MUSCLES.map((s) => s.id);

export const SUB_MUSCLE_BY_ID = Object.fromEntries(SUB_MUSCLES.map((s) => [s.id, s])) as Record<
  SubMuscleId,
  SubMuscle
>;

export const MUSCLE_GROUP_BY_ID = Object.fromEntries(MUSCLE_GROUP_INFO.map((g) => [g.id, g])) as Record<
  MuscleGroupId,
  MuscleGroupInfo
>;

export const MUSCLE_GROUP_BY_MUSCLE = Object.fromEntries(MUSCLE_GROUP_INFO.map((g) => [g.muscle, g])) as Record<
  Muscle,
  MuscleGroupInfo
>;

/**
 * Muscles best seen from another angle than the rest of their group, used when the camera
 * flies to a single muscle. Positive angles look at the body's left side, which is how the
 * inner side of the right leg is seen.
 */
export const MUSCLE_CAMERAS: Partial<Record<SubMuscleId, GroupCamera>> = {
  deltoid_anterior: { azimuth: -30, frame: 'right' },
  deltoid_lateral: { azimuth: -90, frame: 'right' },
  deltoid_posterior: { azimuth: -150, frame: 'right' },
  supraspinatus: { azimuth: -160, frame: 'right' },
  infraspinatus: { azimuth: -160, frame: 'right' },
  teres_minor: { azimuth: -160, frame: 'right' },
  subscapularis: { azimuth: -45, frame: 'right' },
  pec_minor: { azimuth: -20, frame: 'right' },
  brachialis: { azimuth: -60, frame: 'right' },
  coracobrachialis: { azimuth: 15, frame: 'right' },
  brachioradialis: { azimuth: -60, frame: 'right' },
  extensor_carpi_radialis_longus: { azimuth: -90, frame: 'right' },
  extensor_carpi_radialis_brevis: { azimuth: -150, frame: 'right' },
  extensor_digitorum: { azimuth: -150, frame: 'right' },
  extensor_digiti_minimi: { azimuth: -150, frame: 'right' },
  extensor_carpi_ulnaris: { azimuth: -150, frame: 'right' },
  abductor_pollicis_longus: { azimuth: -120, frame: 'right' },
  extensor_pollicis_brevis: { azimuth: -120, frame: 'right' },
  supinator: { azimuth: -120, frame: 'right' },
  external_oblique: { azimuth: -40, frame: 'right' },
  internal_oblique: { azimuth: -40, frame: 'right' },
  quadratus_lumborum: { azimuth: -150, frame: 'right' },
  deep_hip_rotators: { azimuth: -160, frame: 'right' },
  gluteus_minimus: { azimuth: -110, frame: 'right' },
  adductor_brevis: { azimuth: 20, frame: 'right' },
  vastus_intermedius: { azimuth: -15, frame: 'right' },
  tibialis_posterior: { azimuth: 160, frame: 'right' },
  scalenes: { azimuth: -70, frame: 'right' },
  splenius_capitis: { azimuth: -150, frame: 'right' },
  levator_scapulae: { azimuth: -120, frame: 'right' },
  teres_major: { azimuth: -160, frame: 'right' },
  gluteus_medius: { azimuth: -120, frame: 'right' },
  tensor_fasciae_latae: { azimuth: -60, frame: 'right' },
  gracilis: { azimuth: 40, frame: 'right' },
  adductor_magnus: { azimuth: 140, frame: 'right' },
  rectus_femoris: { azimuth: -15, frame: 'right' },
  vastus_lateralis: { azimuth: -60, frame: 'right' },
  vastus_medialis: { azimuth: 35, frame: 'right' },
  sartorius: { azimuth: 25, frame: 'right' },
  biceps_femoris_long_head: { azimuth: -150, frame: 'right' },
  biceps_femoris_short_head: { azimuth: -130, frame: 'right' },
  semitendinosus: { azimuth: 150, frame: 'right' },
  semimembranosus: { azimuth: 150, frame: 'right' },
  gastrocnemius_medial_head: { azimuth: 150, frame: 'right' },
  gastrocnemius_lateral_head: { azimuth: -150, frame: 'right' },
  soleus: { azimuth: -160, frame: 'right' },
  fibularis_longus: { azimuth: -90, frame: 'right' },
  fibularis_brevis: { azimuth: -90, frame: 'right' },
  tibialis_anterior: { azimuth: -20, frame: 'right' },
};

export function isSubMuscleId(id: string): id is SubMuscleId {
  return id in SUB_MUSCLE_BY_ID;
}

export function subMusclesOf(group: MuscleGroupId): SubMuscle[] {
  return SUB_MUSCLES.filter((s) => s.group === group);
}

/** Which side of the body a group is mostly seen from. */
export function groupSide(group: MuscleGroupId): ViewSide {
  return Math.abs(MUSCLE_GROUP_BY_ID[group].camera.azimuth) > 90 ? 'back' : 'front';
}
