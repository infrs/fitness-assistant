// The start and end positions of exercises for the 3D body, rendered into pictures by
// scripts/render-exercise-pictures.ts.
//
// The body stands facing +z with its left side toward +x, feet on y = 0, in meters: hips at
// [0, 0.862, 0], shoulders at [±0.17, 1.385, -0.02], an arm about 0.62 from shoulder to fist and a
// leg about 0.79 from hip to ankle. Each pose is given for the left side; the right mirrors it
// (its x flips) unless it has a pose of its own (legR, armR), given the same way.

export type V3 = readonly [number, number, number];

/**
 * A point: fixed; measured from a part of the posed body (along the world's axes); or on the body,
 * turning with it: across the upper back from the base of the neck (onBack), or in front of the
 * hips from their middle (onHips).
 */
export type Target = V3 | { from: 'shoulder' | 'hip' | 'head'; offset: V3 } | { onBack: V3 } | { onHips: V3 };

/**
 * An arm or a leg: `ik` puts the wrist (or fist, or palm) or the ankle at a point, the elbow or knee
 * bending toward `pole`, or 'stand' keeps the foot where it stands; or angles: flex (forward),
 * abduct (out to the side), twist (outward), bend (the knee or elbow). `foot` points the foot:
 * toes up (+) or down (-), from the shin with angles, from flat with `ik`; with `ik`, `twist` turns
 * the toes out.
 */
export interface Limb {
  ik?: Target | 'stand';
  pole?: V3;
  flex?: number;
  abduct?: number;
  twist?: number;
  bend?: number;
  foot?: number;
}

/** curl: 0 open to 1 a fist; flex toward the palm; pronate turns the palm in (90) or back (170); flat on a surface, fingers forward. */
export interface Hand {
  curl?: number;
  flex?: number;
  pronate?: number;
  flat?: boolean;
}

/**
 * Moving a pad to meet the body, the same in both pictures: touching it where it comes closest
 * and cutting into it nowhere. A seat or bench from under the body, a backrest from behind it,
 * a foot plate from in front of the feet, a shoulder pad from over the shoulder.
 */
export type Fit = 'under' | 'behind' | 'front' | 'over';

export type Prop =
  /** Held: a barbell or a cable bar across the fists, dumbbells, a kettlebell between them. */
  | { kind: 'barbell'; plates?: 'small'; on?: 'elbows' }
  | { kind: 'dumbbells'; side?: 'L' | 'R' }
  /** One dumbbell held in both hands under its top end, hanging straight down from them. */
  | { kind: 'dumbbell' }
  /** A kettlebell between the fists, swung out along the forearms, or hanging under them (`hang`). */
  | { kind: 'kettlebell'; hang?: boolean; side?: 'L' | 'R' }
  | { kind: 'handle'; length: number }
  /** A pad by each knee, outside or inside the thigh, on an arm from a pivot (given for the left; x mirrors). */
  | { kind: 'thighPads'; side: 'outside' | 'inside'; pivot?: V3 }
  /** An ab wheel between the fists, on its handles. */
  | { kind: 'wheel' }
  /** A weight plate between the fists, flat on the face. */
  | { kind: 'plate' }
  /**
   * A cable from a pulley to the middle of the fists, or to one fist (`side`), or with a `rope`
   * whose ends the fists hold.
   */
  | { kind: 'cable'; from: V3; side?: 'L' | 'R'; rope?: boolean }
  /** A pull-up bar along x, with posts up from its ends. */
  | { kind: 'bar'; at: V3; length: number }
  /** A flat bench along z, from `from` to `to`, its pad's top at `top` (or moved up to the body, with `fit`). */
  | { kind: 'bench'; from: number; to: number; top: number; width?: number; x?: number; fit?: Fit }
  /** Parallel bars along z, `apart` from each other, their tops at `top`. */
  | { kind: 'bars'; top: number; apart: number; from: number; to: number }
  /**
   * A box: a seat or back pad, a step, a machine's column; `tilt` leans it back (degrees). `fit`
   * moves it to meet the body; with `support`, a pose with `ground: 'support'` is set down on it.
   */
  | { kind: 'box'; min: V3; max: V3; look: 'pad' | 'frame' | 'step'; tilt?: number; fit?: Fit; support?: boolean }
  /** A tube between two points; `held` when a hand holds it. */
  | { kind: 'post'; from: V3; to: V3; radius?: number; held?: boolean }
  /**
   * A padded roller across both legs: in front of the shins or behind them (with its lever), or on
   * top of the thighs. With `lever`, arms from its ends down to a pivot there (x is ignored).
   */
  | { kind: 'roller'; at: 'shinFront' | 'shinBack' | 'thighTop'; lever?: V3 };

export interface Pose {
  /**
   * The pelvis tipping forward (degrees; back when negative, -90 lying on the back), then over
   * onto its right side (`roll`, 90 lying on it), and moving (meters).
   */
  root?: { pitch?: number; roll?: number; offset?: V3 };
  /** Bending forward (+) or back (-) at the lower back, the chest, the neck and the head. */
  spine?: { lumbar?: number; chest?: number; neck?: number; head?: number };
  leg?: Limb;
  legR?: Limb;
  arm?: Limb;
  armR?: Limb;
  hand?: Hand;
  /** The right hand, when it does something else. */
  handR?: Hand;
  /** For push-ups: straight from the toes, tipped until the shoulders are this high (or arm's length up). */
  plank?: { shoulders: 'straight' | number };
  /**
   * Where the body rests: on the floor (the default), on the equipment marked `support` (a step,
   * a machine's seat), or (false) where the pose puts it, hanging.
   */
  ground?: boolean | 'support';
  /** Equipment in this picture only, moved to fit it alone: a leg press's plate, which goes with the feet. */
  props?: readonly Prop[];
}

export interface ExercisePoses {
  /** Where the camera looks from: degrees around from the front (negative is the body's right), and up. */
  camera: { azimuth: number; elevation: number };
  start: Pose;
  end: Pose;
  /** Equipment in both poses. */
  props?: readonly Prop[];
}

const HANG: Limb = { abduct: 3 };
const FIST: Hand = { curl: 1 };
/** Overhand: palms back with the arms down, forward with them up. */
const OVERHAND: Hand = { curl: 1, pronate: 170 };
/** Palms facing each other. */
const NEUTRAL: Hand = { curl: 1, pronate: 90 };
const PULL_UP_BAR: V3 = [0, 2.26, 0.08];
const ON_BACK: Limb = { ik: { onBack: [0.27, -0.035, -0.085] }, pole: [0.5, -1, -0.6] };
const SEAT_POST = (z: number, top: number): Prop[] => [
  { kind: 'post', from: [0, 0, z], to: [0, top, z], radius: 0.03 },
  { kind: 'box', min: [-0.24, 0, z - 0.24], max: [0.24, 0.03, z + 0.24], look: 'frame' },
];
/** An incline bench, its back leaned 45 degrees, for sitting back on it (root pitch -45). */
const INCLINE_BENCH = (width = 0.3): Prop[] => [
  { kind: 'box', min: [-0.18, 0.4, -0.15], max: [0.18, 0.46, 0.25], look: 'pad', fit: 'under' },
  { kind: 'box', min: [-width / 2, 0.45, -0.5], max: [width / 2, 1.25, -0.44], look: 'pad', tilt: 45, fit: 'behind' },
  { kind: 'post', from: [0, 0.2, 0.05], to: [0, 0.62, -0.5], radius: 0.025 },
  ...SEAT_POST(0.05, 0.4),
];
/** Sitting back on the incline bench, feet on the floor. */
const INCLINE_SEAT: Pose = { root: { pitch: -45, offset: [0, -0.34, 0.05] }, leg: { ik: [0.2, 0.076, 0.5], pole: [0.2, 1, 0.3], foot: 0 } };
/** Leaning chest-down on an incline pad (CHEST_PAD), on the toes. */
const CHEST_PAD_STANCE: Pose = {
  root: { pitch: 45, offset: [0, -0.1, -0.1] },
  spine: { neck: -25, head: -10 },
  leg: { ik: [0.12, 0.12, -0.55], pole: [0, 0, 1], foot: -40 },
};
const CHEST_PAD: Prop[] = [
  { kind: 'box', min: [-0.15, 0.55, 0.22], max: [0.15, 1.25, 0.28], look: 'pad', tilt: -45, fit: 'front' },
  { kind: 'post', from: [0, 0, 0.4], to: [0, 0.75, 0.2], radius: 0.03 },
  { kind: 'box', min: [-0.24, 0, 0.16], max: [0.24, 0.03, 0.64], look: 'frame' },
];
/** Kneeling upright, the thighs straight down from a pelvis tipped `pitch` forward. */
const KNEEL = (pitch: number): Pose => ({ root: { pitch, offset: [0, -0.4, 0] }, leg: { flex: pitch, bend: 90, foot: -80 } });
/** Sitting in a hip machine, as in the leg extension, holding its handles. */
const THIGH_MACHINE_SEAT: Pose = {
  root: { pitch: -8, offset: [0, -0.215, 0] },
  ground: 'support',
  arm: { ik: [0.26, 0.6, 0.02], pole: [0.3, -1, -0.5] },
  hand: NEUTRAL,
};
const THIGH_MACHINE: Prop[] = [
  { kind: 'box', min: [-0.2, 0.49, -0.15], max: [0.2, 0.55, 0.36], look: 'pad', support: true },
  { kind: 'box', min: [-0.18, 0.58, -0.25], max: [0.18, 1.32, -0.18], look: 'pad', tilt: -8, fit: 'behind' },
  { kind: 'post', from: [0.26, 0.5, 0.02], to: [0.26, 0.62, 0.02], radius: 0.015, held: true },
  { kind: 'post', from: [-0.26, 0.5, 0.02], to: [-0.26, 0.62, 0.02], radius: 0.015, held: true },
  ...SEAT_POST(0.1, 0.49),
];
/** A cable machine's column, from the floor to its top pulley. */
const COLUMN = (z: number, top = 2.3, x = 0): Prop => ({ kind: 'box', min: [x - 0.12, 0, z], max: [x + 0.12, top, z + 0.14], look: 'frame' });

export const EXERCISE_POSES_3D: Record<string, ExercisePoses> = {
  Barbell_Squat: {
    camera: { azimuth: -62, elevation: 8 },
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 42, offset: [0, -0.44, -0.17] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: 'stand', pole: [0.35, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Barbell_Deadlift: {
    camera: { azimuth: -66, elevation: 8 },
    start: {
      root: { pitch: 60, offset: [0, -0.28, -0.36] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { ik: [0.22, 0.24, 0.05], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: { root: { pitch: -4 }, spine: { chest: -4 }, arm: { flex: 6, abduct: 2 }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  'Barbell_Bench_Press_-_Medium_Grip': {
    camera: { azimuth: -68, elevation: 18 },
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.56, 0.02] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.15, 0.08] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  Pushups: {
    camera: { azimuth: -70, elevation: 9 },
    start: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.16 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
  },

  Pullups: {
    camera: { azimuth: -55, elevation: 2 },
    start: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -18, offset: [0, 0.75, 0.02] },
      spine: { neck: -20 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  Dumbbell_Bicep_Curl: {
    camera: { azimuth: -62, elevation: 8 },
    start: { arm: { abduct: 4 }, hand: FIST },
    end: { arm: { flex: 12, abduct: 4, bend: 138 }, hand: { curl: 1, flex: 12 } },
    props: [{ kind: 'dumbbells' }],
  },

  Dumbbell_Shoulder_Press: {
    camera: { azimuth: -50, elevation: 8 },
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' },
      { kind: 'post', from: [0, 0.46, -0.22], to: [0, 0.2, -0.22], radius: 0.025 },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'dumbbells' },
    ],
  },

  Bent_Over_Barbell_Row: {
    camera: { azimuth: -66, elevation: 8 },
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 4 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.24, 0.77, 0.04], pole: [0.4, 1, -0.6] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Dumbbell_Lunges: {
    camera: { azimuth: -72, elevation: 8 },
    start: { arm: HANG, hand: NEUTRAL },
    end: {
      root: { offset: [0, -0.33, 0.02] },
      leg: { ik: [0.09, 0.076, 0.4], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.085, 0.2, -0.5], pole: [0, 0, 1], foot: -60 },
      arm: HANG,
      hand: NEUTRAL,
    },
    props: [{ kind: 'dumbbells' }],
  },

  Crunches: {
    camera: { azimuth: -70, elevation: 16 },
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.1, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { chest: 28, neck: 12, head: 8 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.1, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
  },

  Side_Lateral_Raise: {
    camera: { azimuth: -20, elevation: 6 },
    start: { arm: { abduct: 6 }, hand: NEUTRAL },
    end: { arm: { abduct: 85, flex: 8, bend: 12 }, hand: NEUTRAL },
    props: [{ kind: 'dumbbells' }],
  },

  Triceps_Pushdown: {
    camera: { azimuth: -64, elevation: 8 },
    start: { root: { pitch: 6 }, arm: { flex: 6, bend: 105, abduct: 4 }, hand: OVERHAND },
    end: { root: { pitch: 6 }, arm: { flex: 8, bend: 4, abduct: 4 }, hand: OVERHAND },
    props: [
      { kind: 'handle', length: 0.36 },
      { kind: 'cable', from: [0, 2.05, 0.5] },
      { kind: 'box', min: [-0.15, 0, 0.53], max: [0.15, 2.15, 0.66], look: 'frame' },
    ],
  },

  Seated_Cable_Rows: {
    camera: { azimuth: -72, elevation: 10 },
    start: {
      root: { pitch: 6, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.09, 0.74, 0.64], pole: [0.3, -1, -0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -6, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.08, 0.72, 0.18], pole: [0.2, -0.4, -1] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.17, 0.26, -0.35], max: [0.17, 0.31, 0.3], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.26, -0.1], radius: 0.03 },
      { kind: 'box', min: [-0.22, 0.1, 0.86], max: [0.22, 0.58, 0.9], look: 'frame', fit: 'front' },
      { kind: 'box', min: [-0.12, 0, 0.95], max: [0.12, 1.3, 1.1], look: 'frame' },
      { kind: 'cable', from: [0, 0.45, 0.94] },
      { kind: 'handle', length: 0.14 },
    ],
  },

  Leg_Extensions: {
    camera: { azimuth: -70, elevation: 8 },
    start: {
      root: { pitch: -8, offset: [0, -0.215, 0] },
      ground: 'support',
      leg: { flex: 82, bend: 88 },
      arm: { ik: [0.26, 0.6, 0.02], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -8, offset: [0, -0.215, 0] },
      ground: 'support',
      leg: { flex: 82, bend: 8 },
      arm: { ik: [0.26, 0.6, 0.02], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.49, -0.15], max: [0.2, 0.55, 0.36], look: 'pad', support: true },
      { kind: 'box', min: [-0.18, 0.58, -0.25], max: [0.18, 1.32, -0.18], look: 'pad', tilt: -8, fit: 'behind' },
      { kind: 'post', from: [0.26, 0.5, 0.02], to: [0.26, 0.62, 0.02], radius: 0.015, held: true },
      ...SEAT_POST(0.1, 0.49),
      { kind: 'roller', at: 'shinFront' },
    ],
  },

  Butt_Lift_Bridge: {
    camera: { azimuth: -70, elevation: 14 },
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.11, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
    },
    end: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.11, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { flex: -24 },
    },
  },

  Bodyweight_Calf_Raise: {
    camera: { azimuth: -72, elevation: 6 },
    start: { root: { offset: [0, 0.103, -0.052] }, ground: 'support', leg: { foot: 15 }, arm: { ik: [0.4, 1.06, 0.2], pole: [0.3, -1, -0.6] }, armR: HANG, hand: { curl: 0.6 } },
    end: { root: { offset: [0, 0.204, 0.022] }, ground: 'support', leg: { foot: -35 }, arm: { ik: [0.4, 1.06, 0.2], pole: [0.3, -1, -0.6] }, armR: HANG, hand: { curl: 0.6 } },
    props: [
      { kind: 'box', min: [-0.3, 0, -0.02], max: [0.3, 0.15, 0.42], look: 'step', support: true },
      { kind: 'post', from: [0.43, 0, 0.2], to: [0.43, 1.05, 0.2], radius: 0.022, held: true },
    ],
  },

  'wger-331': {
    camera: { azimuth: -66, elevation: 8 },
    start: {
      root: { pitch: 52, offset: [0, -0.14, -0.2] },
      spine: { neck: -25 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { ik: [0.035, 0.42, -0.1], pole: [0.2, 0, -1] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -2 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { ik: [0.035, 1.33, 0.62], pole: [0.2, -1, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell' }],
  },

  Cat_Stretch: {
    camera: { azimuth: -76, elevation: 10 },
    start: {
      root: { pitch: 83, offset: [0, -0.37, 0] },
      leg: { flex: 83, bend: 90, foot: -80 },
      arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: 72, offset: [0, -0.37, 0] },
      spine: { lumbar: 18, chest: 16, neck: 30, head: 15 },
      leg: { flex: 72, bend: 90, foot: -80 },
      arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      hand: { flat: true },
    },
  },

  'Wide-Grip_Lat_Pulldown': {
    camera: { azimuth: -58, elevation: 6 },
    start: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.4, 1.98, 0.2], pole: [0.6, -1, -0.4] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.4, 1.22, 0.16], pole: [0.6, -1, -0.6] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'handle', length: 1.2 },
      { kind: 'cable', from: [0, 2.42, 0.18] },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },

  Bench_Dips: {
    camera: { azimuth: -72, elevation: 10 },
    start: {
      root: { offset: [0, -0.35, 0.054] },
      leg: { ik: [0.1, 0.08, 0.78], pole: [0, 1, 0.2], foot: 10 },
      arm: { ik: [0.19, 0.465, -0.12], pole: [0, 0.2, -1] },
      hand: { flat: true },
    },
    end: {
      root: { offset: [0, -0.53, 0.054] },
      leg: { ik: [0.1, 0.08, 0.78], pole: [0, 1, 0.2], foot: 10 },
      arm: { ik: [0.19, 0.465, -0.12], pole: [0, 0.2, -1] },
      hand: { flat: true },
    },
    props: [{ kind: 'bench', from: -0.1, to: -0.62, top: 0.45, width: 0.36 }],
  },

  Romanian_Deadlift: {
    camera: { azimuth: -66, elevation: 8 },
    start: { root: { pitch: -3 }, arm: { flex: 10, abduct: 2 }, hand: OVERHAND },
    end: {
      root: { pitch: 72, offset: [0, -0.04, -0.27] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: { ik: [0.2, 0.42, 0.07], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Barbell_Curl: {
    camera: { azimuth: -62, elevation: 8 },
    start: { arm: { abduct: 6 }, hand: FIST },
    end: { arm: { flex: 14, abduct: 6, bend: 135 }, hand: { curl: 1, flex: 10 } },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  Hammer_Curls: {
    camera: { azimuth: -62, elevation: 8 },
    start: { arm: HANG, hand: NEUTRAL },
    end: { arm: { flex: 12, abduct: 4, bend: 135 }, hand: NEUTRAL },
    props: [{ kind: 'dumbbells' }],
  },

  Dumbbell_Bench_Press: {
    camera: { azimuth: -68, elevation: 18 },
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.03] }, pole: [1, -1, 0] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.16, 0.12, 0.05] }, pole: [1, -1, 0] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  Front_Dumbbell_Raise: {
    camera: { azimuth: -62, elevation: 8 },
    start: { arm: { abduct: 3 }, hand: OVERHAND },
    end: { arm: { flex: 90, abduct: 3 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  Standing_Military_Press: {
    camera: { azimuth: -60, elevation: 8 },
    start: { arm: { ik: { from: 'shoulder', offset: [0.08, 0.03, 0.15] }, pole: [0.3, -1, 0.4] }, hand: OVERHAND },
    end: { spine: { neck: -5 }, arm: { ik: { from: 'shoulder', offset: [0.08, 0.6, 0.02] }, pole: [0.5, -0.3, 0.3] }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  Upright_Barbell_Row: {
    camera: { azimuth: -50, elevation: 8 },
    start: { arm: { flex: 10, abduct: 1 }, hand: OVERHAND },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.06, -0.04, 0.16] }, pole: [1, 0.8, -0.3] }, hand: OVERHAND },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  Good_Morning: {
    camera: { azimuth: -66, elevation: 8 },
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 72, offset: [0, -0.03, -0.24] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Lying_Triceps_Press: {
    camera: { azimuth: -68, elevation: 18 },
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.56, 0.06] }, pole: [0.2, 0.3, 1] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.16, -0.16] }, pole: [0.2, 1, 1] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Mountain_Climbers: {
    camera: { azimuth: -72, elevation: 10 },
    start: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true }, leg: { flex: 115, bend: 115 }, legR: {} },
    end: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true }, leg: {}, legR: { flex: 115, bend: 115 } },
  },

  Hanging_Knee_Raise: {
    camera: { azimuth: -62, elevation: 2 },
    start: { root: { offset: [0, 0.29, 0.03] }, ground: false, leg: { foot: -25 }, arm: { ik: [0.28, 2.26, 0.08], pole: [0.8, -1, 0.5] }, hand: OVERHAND },
    end: {
      root: { pitch: -6, offset: [0, 0.29, 0.03] },
      ground: false,
      leg: { flex: 105, bend: 100, foot: -25 },
      arm: { ik: [0.28, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'Chin-Up': {
    camera: { azimuth: -55, elevation: 2 },
    start: {
      root: { pitch: -6, offset: [0, 0.29, -0.02] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.2, 2.26, 0.08], pole: [0.5, -1, 0.6] },
      hand: FIST,
    },
    end: {
      root: { pitch: -14, offset: [0, 0.75, 0.02] },
      spine: { neck: -20 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.2, 2.26, 0.08], pole: [0.5, -1, 0.6] },
      hand: FIST,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'Dips_-_Triceps_Version': {
    camera: { azimuth: -60, elevation: 6 },
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 20, bend: 70, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { pitch: 10, offset: [0, 0.2, 0] },
      ground: false,
      leg: { flex: 20, bend: 70, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0.2, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  'Bodyweight_Step-Up': {
    camera: { azimuth: -70, elevation: 8 },
    start: {
      root: { pitch: 10, offset: [0, -0.02, -0.05] },
      leg: { ik: [0.1, 0.496, 0.36], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: 'stand', pole: [0, 0, 1] },
      arm: HANG,
    },
    end: { root: { offset: [0, 0.42, 0.32] }, ground: 'support', leg: { foot: 0 }, legR: { flex: 75, bend: 90 }, arm: HANG },
    props: [{ kind: 'box', min: [-0.25, 0, 0.18], max: [0.25, 0.42, 0.62], look: 'step', support: true }],
  },

  Bulgarian_Split_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    start: {
      root: { offset: [0, -0.02, 0] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: HANG,
    },
    end: {
      root: { offset: [0, -0.3, 0.02] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: HANG,
    },
    props: [{ kind: 'bench', from: -0.45, to: -0.95, top: 0.45, fit: 'under' }],
  },

  'One-Arm_Dumbbell_Row': {
    camera: { azimuth: -80, elevation: 10 },
    start: {
      root: { pitch: 80, offset: [0, 0, -0.05] },
      spine: { neck: -20 },
      leg: { flex: 80, bend: 90, foot: -80 },
      legR: { ik: [0.14, 0.076, 0.1], pole: [0.2, 0, 1], foot: 0 },
      arm: { ik: [0.14, 0.385, 0.5], pole: [0.2, 0, -1] },
      hand: { flat: true },
      armR: { flex: 80 },
      handR: NEUTRAL,
    },
    end: {
      root: { pitch: 80, offset: [0, 0, -0.05] },
      spine: { neck: -20 },
      leg: { flex: 80, bend: 90, foot: -80 },
      legR: { ik: [0.14, 0.076, 0.1], pole: [0.2, 0, 1], foot: 0 },
      arm: { ik: [0.14, 0.385, 0.5], pole: [0.2, 0, -1] },
      hand: { flat: true },
      armR: { ik: [0.2, 0.86, 0.15], pole: [0.2, 1, -0.8] },
      handR: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: -0.35, to: 0.7, top: 0.38, x: 0.14, width: 0.32, fit: 'under' },
      { kind: 'dumbbells', side: 'R' },
    ],
  },

  Barbell_Hip_Thrust: {
    camera: { azimuth: -70, elevation: 14 },
    start: {
      root: { pitch: -60, offset: [0, -0.64, 0] },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { onHips: [0.3, 0.06, 0.15] }, pole: [0.5, 1, -0.2] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -88, offset: [0, -0.38, 0.03] },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { onHips: [0.3, 0.06, 0.15] }, pole: [0.5, 1, -0.2] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'bench', from: -0.4, to: -0.95, top: 0.4, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  Bird_Dog: {
    camera: { azimuth: -78, elevation: 10 },
    start: {
      root: { pitch: 83, offset: [0, -0.37, 0] },
      spine: { head: 5 },
      leg: { flex: 83, bend: 90, foot: -80 },
      arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: 83, offset: [0, -0.37, 0] },
      spine: { head: 5 },
      leg: { flex: 83, bend: 90, foot: -80 },
      legR: { flex: -5, foot: -30 },
      arm: { flex: 170 },
      hand: { curl: 0.3 },
      armR: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      handR: { flat: true },
    },
  },

  Jumping_Jacks: {
    camera: { azimuth: -15, elevation: 4 },
    start: { arm: { abduct: 4 }, hand: { curl: 0.3 } },
    end: { arm: { abduct: 165, bend: 10 }, hand: { curl: 0.3 }, leg: { abduct: 14 } },
  },

  Goblet_Squat: {
    camera: { azimuth: -55, elevation: 8 },
    start: {
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, -0.14, 0.28] }, pole: [0.3, -1, 0.1] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 28, offset: [0, -0.46, -0.12] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, -0.14, 0.28] }, pole: [0.3, -1, 0.1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', hang: true }],
  },

  Barbell_Shoulder_Press: {
    camera: { azimuth: -50, elevation: 8 },
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.09, 0.6, 0.04] }, pole: [0.5, -0.3, 0.3] },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      spine: { neck: -5 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.1, 0.04, 0.17] }, pole: [0.3, -1, 0.4] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' },
      { kind: 'post', from: [0, 0.46, -0.22], to: [0, 0.2, -0.22], radius: 0.025 },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'barbell' },
    ],
  },

  Incline_Dumbbell_Press: {
    camera: { azimuth: -68, elevation: 14 },
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.2, 0.1, 0.1] }, pole: [1, -1, -0.3] }, hand: FIST },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.05, 0.56, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    props: [...INCLINE_BENCH(), { kind: 'dumbbells' }],
  },

  'Dips_-_Chest_Version': {
    camera: { azimuth: -60, elevation: 6 },
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 20, bend: 70, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { pitch: 30, offset: [0, 0.2, -0.14] },
      ground: false,
      leg: { flex: -5, bend: 90, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0.5, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  'Close-Grip_Barbell_Bench_Press': {
    // From higher than the other presses lying down, so the near plate doesn't hide the triceps.
    camera: { azimuth: -55, elevation: 34 },
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0, 0.56, 0.06] }, pole: [0.4, -1, 0.6] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0, 0.17, 0.16] }, pole: [0.35, -1, 1] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  Incline_Dumbbell_Curl: {
    camera: { azimuth: -70, elevation: 10 },
    start: { ...INCLINE_SEAT, arm: { flex: -45, abduct: 6 }, hand: FIST },
    end: { ...INCLINE_SEAT, arm: { flex: -45, abduct: 6, bend: 128 }, hand: { curl: 1, flex: 10 } },
    props: [...INCLINE_BENCH(0.26), { kind: 'dumbbells' }],
  },

  Preacher_Curl: {
    camera: { azimuth: -70, elevation: 8 },
    // Hunched over the pad, the upper arms down it at 45 degrees (75 forward of the chest, bent
    // 30). The shoulders can't come forward on their own, so the chest bends to bring the arms out
    // over the belly; the pad, put there by hand (fitting it slides it into the belly), meets them
    // from halfway down to past the elbows.
    start: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 10 },
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 115 },
      hand: { curl: 1, flex: 10 },
    },
    props: [
      { kind: 'box', min: [-0.18, 0.36, -0.2], max: [0.18, 0.42, 0.15], look: 'pad', fit: 'under' },
      ...SEAT_POST(-0.02, 0.36),
      { kind: 'box', min: [-0.25, 0.682, 0.152], max: [0.25, 0.742, 0.352], look: 'pad', tilt: -45 },
      { kind: 'post', from: [0, 0, 0.5], to: [0, 0.7, 0.24], radius: 0.03 },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Cable_Rope_Overhead_Triceps_Extension: {
    camera: { azimuth: -75, elevation: 6 },
    start: {
      root: { pitch: 12, offset: [0, -0.04, 0] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.3], pole: [0, 0, 1], foot: 0 },
      arm: { flex: 165, abduct: 8, bend: 5 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 12, offset: [0, -0.04, 0] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.3], pole: [0, 0, 1], foot: 0 },
      arm: { flex: 160, abduct: 8, bend: 135 },
      hand: NEUTRAL,
    },
    props: [{ kind: 'cable', from: [0, 0.25, -0.75], rope: true }, COLUMN(-0.95, 2.1)],
  },

  Farmers_Carry: {
    camera: { azimuth: -70, elevation: 8 },
    start: { arm: { abduct: 6 }, hand: NEUTRAL },
    end: {
      root: { offset: [0, -0.03, 0.05] },
      spine: { chest: -3 },
      leg: { ik: [0.09, 0.09, 0.28], pole: [0, 0, 1], foot: 12 },
      legR: { ik: [0.09, 0.13, -0.28], pole: [0, 0, 1], foot: -28 },
      arm: { abduct: 6 },
      hand: NEUTRAL,
    },
    props: [{ kind: 'dumbbells' }],
  },

  Reverse_Barbell_Curl: {
    camera: { azimuth: -62, elevation: 8 },
    start: { arm: { flex: 10, abduct: 6 }, hand: OVERHAND },
    end: { arm: { flex: 14, abduct: 6, bend: 130 }, hand: OVERHAND },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  Hanging_Leg_Raise: {
    camera: { azimuth: -62, elevation: 2 },
    start: { root: { offset: [0, 0.29, 0.03] }, ground: false, leg: { foot: -25 }, arm: { ik: [0.28, 2.26, 0.08], pole: [0.8, -1, 0.5] }, hand: OVERHAND },
    end: {
      root: { pitch: -12, offset: [0, 0.29, 0.06] },
      ground: false,
      leg: { flex: 92, foot: -25 },
      arm: { ik: [0.28, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  Cable_Crunch: {
    camera: { azimuth: -70, elevation: 8 },
    start: {
      root: { pitch: 25, offset: [0, -0.4, 0] },
      spine: { lumbar: -5, chest: -5 },
      leg: { flex: 25, bend: 90, foot: -80 },
      arm: { ik: { from: 'head', offset: [0.09, -0.02, 0.07] }, pole: [0.5, -1, 0.6] },
      hand: NEUTRAL,
    },
    // Curled down toward the thighs, the hips sitting back a little over the same knees.
    end: {
      root: { pitch: 45, offset: [0, -0.4, -0.11] },
      spine: { lumbar: 35, chest: 40, neck: 15 },
      leg: { flex: 30, bend: 90, foot: -80 },
      arm: { ik: { from: 'head', offset: [0.09, -0.02, 0.07] }, pole: [0.5, -1, 0.6] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'cable', from: [0, 2.25, 0.75], rope: true }, COLUMN(0.8, 2.35)],
  },

  'Straight-Arm_Pulldown': {
    camera: { azimuth: -66, elevation: 8 },
    start: {
      root: { pitch: 30, offset: [0, -0.03, -0.1] },
      spine: { neck: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.3, 1.5, 0.62], pole: [0.4, -1, 0] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 30, offset: [0, -0.03, -0.1] },
      spine: { neck: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.25, 0.76, 0.26], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'handle', length: 1 }, { kind: 'cable', from: [0, 2.2, 0.95] }, COLUMN(1)],
  },

  Face_Pull: {
    camera: { azimuth: -40, elevation: 10 },
    start: {
      root: { pitch: -4, offset: [0, -0.02, 0] },
      leg: { ik: [0.1, 0.076, 0.18], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.22], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.11, 1.6, 0.6], pole: [1, -0.2, -0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -4, offset: [0, -0.02, 0] },
      leg: { ik: [0.1, 0.076, 0.18], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.22], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.24, 1.6, 0.06], pole: [1, -0.2, -0.6] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'cable', from: [0, 1.72, 0.95], rope: true }, COLUMN(1, 2.1)],
  },

  Reverse_Flyes: {
    // From behind, where the rear shoulders are, over the pad.
    camera: { azimuth: -145, elevation: 22 },
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4 }, hand: NEUTRAL },
    end: { ...CHEST_PAD_STANCE, arm: { flex: 10, abduct: 85, bend: 15 }, hand: NEUTRAL },
    props: [...CHEST_PAD, { kind: 'dumbbells' }],
  },

  Lying_Leg_Curls: {
    camera: { azimuth: -72, elevation: 14 },
    // A little short of flat, so the hips rest on the pad as well as the chest.
    start: {
      root: { pitch: 86 },
      ground: 'support',
      spine: { neck: -15 },
      leg: { foot: -30 },
      arm: { ik: [0.29, 0.6, 0.45], pole: [0.5, 1, -0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 86 },
      ground: 'support',
      spine: { neck: -15 },
      leg: { bend: 120, foot: -30 },
      arm: { ik: [0.29, 0.6, 0.45], pole: [0.5, 1, -0.3] },
      hand: NEUTRAL,
    },
    // The handles clear of the pad's sides, so the body is set down on the pad and not on the arms.
    props: [
      { kind: 'box', min: [-0.18, 0.64, -0.36], max: [0.18, 0.7, 0.55], look: 'pad', support: true },
      { kind: 'post', from: [0.29, 0.46, 0.45], to: [0.29, 0.66, 0.45], radius: 0.015, held: true },
      { kind: 'post', from: [-0.29, 0.46, 0.45], to: [-0.29, 0.66, 0.45], radius: 0.015, held: true },
      { kind: 'box', min: [-0.31, 0.43, 0.42], max: [0.31, 0.47, 0.48], look: 'frame' },
      { kind: 'post', from: [0, 0, -0.2], to: [0, 0.64, -0.2], radius: 0.03 },
      { kind: 'post', from: [0, 0, 0.4], to: [0, 0.64, 0.4], radius: 0.03 },
      { kind: 'box', min: [-0.24, 0, -0.32], max: [0.24, 0.03, 0.52], look: 'frame' },
      { kind: 'roller', at: 'shinBack' },
    ],
  },

  Leg_Press: {
    camera: { azimuth: -75, elevation: 10 },
    // Pressing the plate up its rails at 45 degrees, from the legs nearly straight to the knees at a right angle.
    start: {
      root: { pitch: -55, offset: [0, -0.362, 0.004] },
      ground: false,
      leg: { ik: [0.15, 1.037, 0.537], pole: [0.2, 1, -0.4], foot: 135 },
      arm: { ik: [0.27, 0.42, 0.05], pole: [0.3, 1, -0.5] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.35, 0.868, 0.553], max: [0.35, 1.418, 0.593], look: 'frame', tilt: 45, fit: 'front' }],
    },
    end: {
      root: { pitch: -55, offset: [0, -0.362, 0.004] },
      ground: false,
      leg: { ik: [0.15, 0.882, 0.382], pole: [0.2, 1, -0.4], foot: 135 },
      arm: { ik: [0.27, 0.42, 0.05], pole: [0.3, 1, -0.5] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.35, 0.713, 0.398], max: [0.35, 1.263, 0.438], look: 'frame', tilt: 45, fit: 'front' }],
    },
    props: [
      { kind: 'box', min: [-0.18, 0.22, -0.427], max: [0.18, 0.97, -0.367], look: 'pad', tilt: 55, fit: 'behind' },
      { kind: 'box', min: [-0.18, 0.28, -0.25], max: [0.18, 0.34, 0.12], look: 'pad', fit: 'under' },
      ...SEAT_POST(-0.08, 0.28),
      { kind: 'post', from: [0.27, 0.32, 0.05], to: [0.27, 0.48, 0.05], radius: 0.015, held: true },
      { kind: 'post', from: [-0.27, 0.32, 0.05], to: [-0.27, 0.48, 0.05], radius: 0.015, held: true },
      // The rails the plate's lower edge runs on, and their legs.
      { kind: 'post', from: [0.25, 0.25, 0.104], to: [0.25, 1.21, 1.07], radius: 0.025 },
      { kind: 'post', from: [-0.25, 0.25, 0.104], to: [-0.25, 1.21, 1.07], radius: 0.025 },
      { kind: 'post', from: [0.25, 0, 1.07], to: [0.25, 1.21, 1.07], radius: 0.03 },
      { kind: 'post', from: [-0.25, 0, 1.07], to: [-0.25, 1.21, 1.07], radius: 0.03 },
      { kind: 'post', from: [0.25, 0, 0.104], to: [0.25, 0.25, 0.104], radius: 0.03 },
      { kind: 'post', from: [-0.25, 0, 0.104], to: [-0.25, 0.25, 0.104], radius: 0.03 },
      { kind: 'box', min: [-0.4, 0, -0.55], max: [0.4, 0.04, 1.1], look: 'frame' },
    ],
  },

  Sumo_Deadlift: {
    camera: { azimuth: -35, elevation: 10 },
    start: {
      root: { pitch: 45, offset: [0, -0.43, -0.2] },
      spine: { neck: -25, head: -10 },
      leg: { ik: [0.42, 0.076, -0.04], pole: [1, 0.1, 0.6], foot: 0, twist: 35 },
      arm: { ik: [0.16, 0.225, 0.05], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -3, offset: [0, -0.08, 0] },
      leg: { ik: [0.42, 0.076, -0.04], pole: [1, 0.1, 0.6], foot: 0, twist: 35 },
      arm: { ik: [0.16, 0.74, 0.11], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Hyperextensions_Back_Extensions: {
    camera: { azimuth: -75, elevation: 10 },
    start: {
      root: { pitch: 90, offset: [0, 0.19, 0] },
      ground: false,
      spine: { neck: -10 },
      arm: { ik: { from: 'head', offset: [0.11, 0.05, -0.02] }, pole: [1, 0.6, 0] },
      hand: { curl: 0.2 },
    },
    end: {
      // Hanging a little forward, clear of the pad's front edge.
      root: { pitch: 145, offset: [0, 0.19, 0] },
      ground: false,
      spine: { lumbar: 10, chest: 5 },
      leg: { flex: 55 },
      arm: { ik: { from: 'head', offset: [0.11, 0.03, 0] }, pole: [1, 0, 0.3] },
      hand: { curl: 0.2 },
    },
    props: [
      { kind: 'box', min: [-0.2, 0.88, -0.44], max: [0.2, 0.94, -0.1], look: 'pad', fit: 'under' },
      { kind: 'roller', at: 'shinBack' },
      { kind: 'post', from: [0, 0, -0.25], to: [0, 0.92, -0.25], radius: 0.03 },
      // Up to the ends of the roller over the ankles.
      { kind: 'post', from: [0.21, 0, -0.74], to: [0.21, 1.19, -0.74], radius: 0.02 },
      { kind: 'post', from: [-0.21, 0, -0.74], to: [-0.21, 1.19, -0.74], radius: 0.02 },
      { kind: 'box', min: [-0.25, 0, -0.9], max: [0.25, 0.04, 0.1], look: 'frame' },
    ],
  },

  'Side-Lying_Hip_Abduction': {
    camera: { azimuth: 0, elevation: 25 },
    start: { root: { roll: 90 }, leg: {}, arm: HANG, armR: { flex: 175 }, hand: { curl: 0.3 } },
    end: { root: { roll: 90 }, leg: { abduct: 40, twist: -8 }, legR: {}, arm: HANG, armR: { flex: 175 }, hand: { curl: 0.3 } },
  },

  Cossack_Squat: {
    camera: { azimuth: -15, elevation: 6 },
    start: {
      root: { offset: [0, -0.11, 0] },
      leg: { ik: [0.47, 0.076, -0.04], pole: [1, 0, 0.5], foot: 0, twist: 20 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, -0.12, 0.32] }, pole: [1, -1, 0] },
      hand: { curl: 0.8 },
    },
    end: {
      root: { pitch: 25, offset: [0.3, -0.48, -0.08] },
      leg: { ik: [0.47, 0.076, -0.04], pole: [0.6, 0, 1], foot: 0, twist: 20 },
      legR: { ik: [0.47, 0.09, -0.04], pole: [0, 1, 0.3], foot: 70, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, -0.12, 0.32] }, pole: [1, -1, 0] },
      hand: { curl: 0.8 },
    },
  },

  'Barbell_Incline_Bench_Press_-_Medium_Grip': {
    camera: { azimuth: -60, elevation: 14 },
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.12, 0.55, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.12, 0.057, 0.127] }, pole: [1, -1, -0.3] }, hand: FIST },
    props: [...INCLINE_BENCH(), { kind: 'barbell' }],
  },

  Dumbbell_Flyes: {
    camera: { azimuth: -35, elevation: 30 },
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0, 0.55, 0.03] }, pole: [1, 0, 0] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.5, -0.02, 0.03] }, pole: [0.2, -1, 0.3] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  Cable_Crossover: {
    camera: { azimuth: -20, elevation: 10 },
    // From the arms together in front out to the sides, a high pulley on each side.
    start: {
      root: { pitch: 15, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.1, 1.05, 0.68], pole: [1, 0, -0.2] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 15, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.75, 1.42, 0.08], pole: [0, -1, -0.4] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'cable', from: [0.95, 2.05, -0.25], side: 'L' },
      { kind: 'cable', from: [-0.95, 2.05, -0.25], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.32], max: [1.12, 2.15, -0.18], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.32], max: [-0.98, 2.15, -0.18], look: 'frame' },
    ],
  },

  Arnold_Dumbbell_Press: {
    camera: { azimuth: -45, elevation: 8 },
    // From in front of the chest, palms in, to overhead, palms forward.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.03, 0.06, 0.2] }, pole: [0.1, -1, 0.4] },
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' },
      { kind: 'post', from: [0, 0.46, -0.22], to: [0, 0.2, -0.22], radius: 0.025 },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'dumbbells' },
    ],
  },

  Bayesian_Cable_Curl: {
    camera: { azimuth: -80, elevation: 6 },
    // Facing away from a low pulley, the right arm back behind the body.
    start: {
      root: { pitch: 8, offset: [0, -0.03, 0] },
      leg: { ik: [0.1, 0.076, 0.2], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: 0 },
      arm: HANG,
      armR: { flex: -30, abduct: 15, bend: 5 },
      hand: { curl: 0.3 },
      handR: FIST,
    },
    end: {
      root: { pitch: 8, offset: [0, -0.03, 0] },
      leg: { ik: [0.1, 0.076, 0.2], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: 0 },
      arm: HANG,
      armR: { flex: -30, abduct: 15, bend: 120 },
      hand: { curl: 0.3 },
      handR: FIST,
    },
    props: [{ kind: 'cable', from: [-0.3, 0.2, -0.85], side: 'R' }, COLUMN(-1.05, 2, -0.3)],
  },

  Concentration_Curls: {
    camera: { azimuth: -25, elevation: 12 },
    // Leaning forward on a bench, the right upper arm hanging against the inner thigh.
    start: {
      root: { pitch: 45, offset: [0, -0.32, 0] },
      leg: { ik: [0.3, 0.076, 0.42], pole: [1, 0.5, 0.3], foot: 0 },
      arm: { ik: [0.27, 0.6, 0.4], pole: [1, 0, -0.3] },
      hand: { curl: 0.3 },
      armR: { flex: 45, abduct: -3, bend: 10 },
      handR: FIST,
    },
    end: {
      root: { pitch: 45, offset: [0, -0.32, 0] },
      leg: { ik: [0.3, 0.076, 0.42], pole: [1, 0.5, 0.3], foot: 0 },
      arm: { ik: [0.27, 0.6, 0.4], pole: [1, 0, -0.3] },
      hand: { curl: 0.3 },
      armR: { flex: 45, abduct: -3, bend: 135 },
      handR: FIST,
    },
    props: [
      { kind: 'box', min: [-0.55, 0.4, -0.2], max: [0.55, 0.46, 0.14], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0.45, 0, -0.03], to: [0.45, 0.4, -0.03], radius: 0.03 },
      { kind: 'post', from: [-0.45, 0, -0.03], to: [-0.45, 0.4, -0.03], radius: 0.03 },
      { kind: 'dumbbells', side: 'R' },
    ],
  },

  Standing_Overhead_Barbell_Triceps_Extension: {
    camera: { azimuth: -70, elevation: 6 },
    start: { arm: { flex: 172, abduct: 4, bend: 3 }, hand: OVERHAND },
    end: { arm: { flex: 168, abduct: 4, bend: 125 }, hand: OVERHAND },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  'Palms-Up_Barbell_Wrist_Curl_Over_A_Bench': {
    camera: { azimuth: -70, elevation: 30 },
    // Kneeling at a bench, the forearms flat on it (the upper arms 20 degrees forward of straight
    // down, 70 from the torso), the wrists over its edge.
    start: { ...KNEEL(50), spine: { neck: -15 }, arm: { flex: 70, abduct: 4, bend: 70 }, hand: { curl: 1, flex: -45 } },
    end: { ...KNEEL(50), spine: { neck: -15 }, arm: { flex: 70, abduct: 4, bend: 70 }, hand: { curl: 1, flex: 50 } },
    props: [
      { kind: 'box', min: [-0.45, 0.42, 0.4], max: [0.45, 0.48, 0.64], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0.38, 0, 0.52], to: [0.38, 0.44, 0.52], radius: 0.03 },
      { kind: 'post', from: [-0.38, 0, 0.52], to: [-0.38, 0.44, 0.52], radius: 0.03 },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  'Palms-Down_Wrist_Curl_Over_A_Bench': {
    camera: { azimuth: -70, elevation: 30 },
    start: { ...KNEEL(50), spine: { neck: -15 }, arm: { flex: 70, abduct: 4, bend: 70 }, hand: { curl: 1, pronate: 170, flex: 45 } },
    end: { ...KNEEL(50), spine: { neck: -15 }, arm: { flex: 70, abduct: 4, bend: 70 }, hand: { curl: 1, pronate: 170, flex: -40 } },
    props: [
      { kind: 'box', min: [-0.45, 0.42, 0.4], max: [0.45, 0.48, 0.64], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0.38, 0, 0.52], to: [0.38, 0.44, 0.52], radius: 0.03 },
      { kind: 'post', from: [-0.38, 0, 0.52], to: [-0.38, 0.44, 0.52], radius: 0.03 },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Pallof_Press: {
    camera: { azimuth: -35, elevation: 12 },
    // Side-on to a pulley at chest height, pressing the handle straight out from the chest.
    start: {
      root: { offset: [0, -0.04, 0] },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: { ik: [0.045, 1.2, 0.2], pole: [0.3, -1, -0.2] },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.04, 0] },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: { ik: [0.045, 1.24, 0.56], pole: [0.3, -1, -0.2] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'handle', length: 0.14 }, { kind: 'cable', from: [0.95, 1.25, 0.05] }, COLUMN(-0.02, 2, 1.07)],
  },

  Ab_Roller: {
    camera: { azimuth: -75, elevation: 10 },
    // On the knees, rolling out until the body leans 68 degrees from upright, the knees staying put.
    start: { ...KNEEL(70), arm: { ik: [0.1, 0.09, 0.5], pole: [0.3, 0, -1] }, hand: OVERHAND },
    end: {
      root: { pitch: 68, offset: [0, -0.695, 0.38] },
      spine: { neck: -10 },
      leg: { bend: 22, foot: -80 },
      arm: { ik: [0.1, 0.09, 1.35], pole: [0.3, -1, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'wheel' }],
  },

  Dead_Bug: {
    camera: { azimuth: -70, elevation: 16 },
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { flex: 90, bend: 90 },
      arm: { flex: 90 },
      hand: { curl: 0.3 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { flex: 90, bend: 90 },
      legR: { flex: 12 },
      arm: { flex: 165 },
      armR: { flex: 90 },
      hand: { curl: 0.3 },
    },
  },

  'Chest-Supported_Dumbbell_Row': {
    camera: { azimuth: -120, elevation: 20 },
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4 }, hand: NEUTRAL },
    end: { ...CHEST_PAD_STANCE, arm: { ik: { from: 'shoulder', offset: [0.1, -0.177, -0.177] }, pole: [0.3, 1, -1] }, hand: NEUTRAL },
    props: [...CHEST_PAD, { kind: 'dumbbells' }],
  },

  Lying_Face_Up_Plate_Neck_Resistance: {
    camera: { azimuth: -70, elevation: 12 },
    // On a bench with the head and neck past its end, a plate held on the forehead: the head
    // lowered back, then raised, chin to chest. The fists hold the plate's rim, beside the forehead.
    start: {
      root: { pitch: -90, offset: [0, -0.3, 0] },
      ground: 'support',
      spine: { neck: -30, head: -25 },
      arm: { ik: { from: 'head', offset: [0.13, 0.037, -0.106] }, pole: [1, -0.2, 0.5] },
      hand: { curl: 0.7 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.3, 0] },
      ground: 'support',
      spine: { neck: 25, head: 15 },
      arm: { ik: { from: 'head', offset: [0.13, 0.102, 0.046] }, pole: [1, -0.2, 0.5] },
      hand: { curl: 0.7 },
    },
    props: [
      { kind: 'box', min: [-0.16, 0.37, -0.47], max: [0.16, 0.43, 0.9], look: 'pad', support: true },
      { kind: 'post', from: [0, 0, -0.3], to: [0, 0.37, -0.3], radius: 0.03 },
      { kind: 'post', from: [0, 0, 0.75], to: [0, 0.37, 0.75], radius: 0.03 },
      { kind: 'box', min: [-0.2, 0, -0.36], max: [0.2, 0.03, -0.24], look: 'frame' },
      { kind: 'box', min: [-0.2, 0, 0.69], max: [0.2, 0.03, 0.81], look: 'frame' },
      { kind: 'plate' },
    ],
  },

  Front_Squat_Clean_Grip: {
    camera: { azimuth: -55, elevation: 8 },
    // The front rack: elbows up in front, forearms upright, palms up with the wrists bent back so
    // the bar lies on the fingers at the front of the shoulders. Squatting with the torso upright,
    // the bar over the middle of the feet.
    start: {
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    end: {
      root: { pitch: 12, offset: [0, -0.44, -0.12] },
      spine: { lumbar: -4, neck: -5 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    props: [{ kind: 'barbell' }],
  },

  Hack_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // The back on a pad leaned 30 degrees, which slides down its rails with the body; the feet on a
    // plate in line with the rails. The back pad and shoulder pads go with the body.
    start: {
      root: { pitch: -30, offset: [0, -0.045, 0] },
      ground: false,
      leg: { ik: [0.14, 0.15, 0.38], pole: [0.3, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.06, 0.16] }, pole: [1, -1, 0] },
      hand: FIST,
      props: [
        { kind: 'box', min: [-0.18, 0.62, -0.348], max: [0.18, 1.46, -0.288], look: 'pad', tilt: 30, fit: 'behind' },
        { kind: 'box', min: [0.08, 1.36, -0.37], max: [0.24, 1.42, -0.17], look: 'pad', fit: 'over' },
        { kind: 'box', min: [-0.24, 1.36, -0.37], max: [-0.08, 1.42, -0.17], look: 'pad', fit: 'over' },
      ],
    },
    end: {
      root: { pitch: -30, offset: [0, -0.2615, 0.125] },
      ground: false,
      leg: { ik: [0.14, 0.15, 0.38], pole: [0.3, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.06, 0.16] }, pole: [1, -1, 0] },
      hand: FIST,
      props: [
        { kind: 'box', min: [-0.18, 0.4035, -0.223], max: [0.18, 1.2435, -0.163], look: 'pad', tilt: 30, fit: 'behind' },
        { kind: 'box', min: [0.08, 1.1435, -0.245], max: [0.24, 1.2035, -0.045], look: 'pad', fit: 'over' },
        { kind: 'box', min: [-0.24, 1.1435, -0.245], max: [-0.08, 1.2035, -0.045], look: 'pad', fit: 'over' },
      ],
    },
    props: [
      { kind: 'box', min: [-0.32, 0, 0.2], max: [0.32, 0.08, 0.6], look: 'step', fit: 'under' },
      // The rails behind the back pad, and their legs.
      { kind: 'post', from: [0.28, 0.279, 0.064], to: [0.28, 1.448, -0.611], radius: 0.025 },
      { kind: 'post', from: [-0.28, 0.279, 0.064], to: [-0.28, 1.448, -0.611], radius: 0.025 },
      { kind: 'post', from: [0.28, 0, 0.064], to: [0.28, 0.279, 0.064], radius: 0.03 },
      { kind: 'post', from: [-0.28, 0, 0.064], to: [-0.28, 0.279, 0.064], radius: 0.03 },
      { kind: 'post', from: [0.28, 0, -0.611], to: [0.28, 1.448, -0.611], radius: 0.03 },
      { kind: 'post', from: [-0.28, 0, -0.611], to: [-0.28, 1.448, -0.611], radius: 0.03 },
      { kind: 'box', min: [-0.35, 0, -0.7], max: [0.35, 0.03, 0.62], look: 'frame' },
    ],
  },

  Seated_Leg_Curl: {
    camera: { azimuth: -70, elevation: 8 },
    start: {
      root: { pitch: -8, offset: [0, -0.215, 0] },
      ground: 'support',
      leg: { flex: 82, bend: 8 },
      arm: { ik: [0.26, 0.6, 0.02], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -8, offset: [0, -0.215, 0] },
      ground: 'support',
      leg: { flex: 82, bend: 90 },
      arm: { ik: [0.26, 0.6, 0.02], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.49, -0.15], max: [0.2, 0.55, 0.3], look: 'pad', support: true },
      { kind: 'box', min: [-0.18, 0.58, -0.25], max: [0.18, 1.32, -0.18], look: 'pad', tilt: -8, fit: 'behind' },
      { kind: 'post', from: [0.26, 0.5, 0.02], to: [0.26, 0.62, 0.02], radius: 0.015, held: true },
      ...SEAT_POST(0.1, 0.49),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'roller', at: 'shinBack' },
    ],
  },

  Nordic_Curl_Negative: {
    camera: { azimuth: -75, elevation: 8 },
    // Kneeling with the heels held, the body straight from the knees, lowered from upright to 55
    // degrees forward, turning about the knees.
    start: {
      root: { pitch: 3, offset: [0, -0.362, 0.0225] },
      ground: 'support',
      leg: { bend: 87, foot: -80 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, -0.12, 0.18] }, pole: [1, -1, 0] },
      hand: { curl: 0.8 },
    },
    end: {
      root: { pitch: 55, offset: [0, -0.567, 0.339] },
      ground: 'support',
      spine: { neck: -15 },
      leg: { bend: 35, foot: -80 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, -0.12, 0.18] }, pole: [1, -1, 0] },
      hand: { curl: 0.8 },
    },
    props: [
      { kind: 'box', min: [-0.25, 0, -0.6], max: [0.25, 0.04, 0.12], look: 'pad', support: true },
      { kind: 'roller', at: 'shinBack' },
    ],
  },

  Seated_Calf_Raise: {
    camera: { azimuth: -70, elevation: 8 },
    // The balls of the feet on the block's edge, the heels hanging below it, then up on the toes.
    // The knee pad rises with the thighs on its lever, which turns about a pivot behind the seat
    // (as far from the pad in both pictures); the hands rest flat on the pad.
    start: {
      root: { offset: [0, -0.322, 0] },
      ground: false,
      leg: { ik: [0.12, 0.16, 0.437], pole: [0, 1, 0.3], foot: 25 },
      arm: { ik: [0.16, 0.695, 0.337], pole: [0.3, -0.5, -1] },
      hand: { flat: true },
    },
    end: {
      root: { offset: [0, -0.322, 0] },
      ground: false,
      leg: { ik: [0.12, 0.321, 0.522], pole: [0, 1, 0.3], foot: -40 },
      arm: { ik: [0.16, 0.797, 0.282], pole: [0.3, -0.5, -1] },
      hand: { flat: true },
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.2], max: [0.18, 0.46, 0.2], look: 'pad', fit: 'under' },
      ...SEAT_POST(0, 0.4),
      { kind: 'box', min: [-0.3, 0, 0.565], max: [0.3, 0.145, 0.75], look: 'step' },
      { kind: 'roller', at: 'thighTop', lever: [0, 0.325, -0.4] },
      { kind: 'post', from: [0.25, 0, -0.4], to: [0.25, 0.325, -0.4], radius: 0.03 },
      { kind: 'post', from: [-0.25, 0, -0.4], to: [-0.25, 0.325, -0.4], radius: 0.03 },
      { kind: 'box', min: [-0.3, 0, -0.46], max: [0.3, 0.03, 0.75], look: 'frame' },
    ],
  },

  Standing_Calf_Raises: {
    camera: { azimuth: -72, elevation: 6 },
    // On the step as in the bodyweight calf raise, under a machine's shoulder pads, which rise with the body.
    start: {
      root: { offset: [0, 0.103, -0.052] },
      ground: 'support',
      leg: { foot: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.06, 0.16] }, pole: [1, -1, 0] },
      hand: FIST,
      props: [
        { kind: 'box', min: [0.08, 1.58, -0.17], max: [0.24, 1.64, 0.03], look: 'pad', fit: 'over' },
        { kind: 'box', min: [-0.24, 1.58, -0.17], max: [-0.08, 1.64, 0.03], look: 'pad', fit: 'over' },
        { kind: 'post', from: [0.16, 1.61, -0.45], to: [0.16, 1.61, -0.17], radius: 0.02 },
        { kind: 'post', from: [-0.16, 1.61, -0.45], to: [-0.16, 1.61, -0.17], radius: 0.02 },
      ],
    },
    end: {
      root: { offset: [0, 0.204, 0.022] },
      ground: 'support',
      leg: { foot: -35 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.06, 0.16] }, pole: [1, -1, 0] },
      hand: FIST,
      props: [
        { kind: 'box', min: [0.08, 1.68, -0.1], max: [0.24, 1.74, 0.1], look: 'pad', fit: 'over' },
        { kind: 'box', min: [-0.24, 1.68, -0.1], max: [-0.08, 1.74, 0.1], look: 'pad', fit: 'over' },
        { kind: 'post', from: [0.16, 1.71, -0.45], to: [0.16, 1.71, -0.1], radius: 0.02 },
        { kind: 'post', from: [-0.16, 1.71, -0.45], to: [-0.16, 1.71, -0.1], radius: 0.02 },
      ],
    },
    props: [
      { kind: 'box', min: [-0.3, 0, -0.02], max: [0.3, 0.15, 0.42], look: 'step', support: true },
      { kind: 'box', min: [-0.12, 0, -0.55], max: [0.12, 2, -0.41], look: 'frame' },
    ],
  },

  Thigh_Abductor: {
    camera: { azimuth: -25, elevation: 20 },
    start: { ...THIGH_MACHINE_SEAT, leg: { ik: [0.1, 0.18, 0.42], pole: [0, 1, 0.5] } },
    end: { ...THIGH_MACHINE_SEAT, leg: { ik: [0.3, 0.18, 0.38], pole: [0.6, 1, 0.4] } },
    props: [...THIGH_MACHINE, { kind: 'thighPads', side: 'outside', pivot: [0.12, 0.3, 0.3] }],
  },

  Thigh_Adductor: {
    camera: { azimuth: -25, elevation: 20 },
    start: { ...THIGH_MACHINE_SEAT, leg: { ik: [0.3, 0.18, 0.38], pole: [0.6, 1, 0.4] } },
    end: { ...THIGH_MACHINE_SEAT, leg: { ik: [0.14, 0.18, 0.42], pole: [0.1, 1, 0.5] } },
    props: [...THIGH_MACHINE, { kind: 'thighPads', side: 'inside', pivot: [0.04, 0.3, 0.3] }],
  },

  Tibialis_Raise: {
    camera: { azimuth: -75, elevation: 6 },
    // Leaning back on a wall, the heels a foot in front of it.
    start: { root: { pitch: -10, offset: [0, -0.01, -0.1] }, leg: { ik: 'stand', pole: [0.2, 0, 1], foot: 0 }, arm: HANG, hand: { curl: 0.3 } },
    end: { root: { pitch: -10, offset: [0, -0.01, -0.1] }, leg: { ik: 'stand', pole: [0.2, 0, 1], foot: 35 }, arm: HANG, hand: { curl: 0.3 } },
    props: [{ kind: 'box', min: [-0.35, 0, -0.5], max: [0.35, 1.9, -0.4], look: 'step', fit: 'behind' }],
  },

  Dumbbell_Scaption: {
    camera: { azimuth: -30, elevation: 8 },
    // Raised 30 degrees forward of straight out to the side, thumbs up.
    start: { arm: { abduct: 3 }, hand: NEUTRAL },
    end: { arm: { flex: 30, abduct: 88 }, hand: NEUTRAL },
    props: [{ kind: 'dumbbells' }],
  },

  'Single-Leg_Calf_Raise': {
    camera: { azimuth: -72, elevation: 6 },
    start: {
      root: { offset: [0, 0.103, -0.052] },
      ground: 'support',
      leg: { foot: 15 },
      legR: { bend: 70, foot: -30 },
      arm: { ik: [0.4, 1.06, 0.2], pole: [0.3, -1, -0.6] },
      armR: HANG,
      hand: { curl: 0.6 },
    },
    end: {
      root: { offset: [0, 0.204, 0.022] },
      ground: 'support',
      leg: { foot: -35 },
      legR: { bend: 70, foot: -30 },
      arm: { ik: [0.4, 1.06, 0.2], pole: [0.3, -1, -0.6] },
      armR: HANG,
      hand: { curl: 0.6 },
    },
    props: [
      { kind: 'box', min: [-0.3, 0, -0.02], max: [0.3, 0.15, 0.42], look: 'step', support: true },
      { kind: 'post', from: [0.43, 0, 0.2], to: [0.43, 1.05, 0.2], radius: 0.022, held: true },
    ],
  },

  Clamshell: {
    camera: { azimuth: 15, elevation: 30 },
    // On the right side, hips and knees bent, the top knee opened with the feet kept together: the
    // top ankle stays where it starts (worked out from the bent leg) and the knee swings up 45
    // degrees about the line from the hip to it.
    start: { root: { roll: 90 }, leg: { flex: 45, bend: 90 }, arm: HANG, armR: { flex: 175 }, hand: { curl: 0.3 } },
    end: {
      root: { roll: 90 },
      leg: { ik: [0.569, 0.947, 0.02], pole: [0, 0.7, 0.7], foot: -45 },
      legR: { flex: 45, bend: 90 },
      arm: HANG,
      armR: { flex: 175 },
      hand: { curl: 0.3 },
    },
  },

  External_Rotation_with_Cable: {
    camera: { azimuth: -10, elevation: 28 },
    // Left side to a pulley at elbow height; the right forearm turns out from across the belly, the elbow at the side.
    start: { arm: HANG, armR: { abduct: 5, bend: 90, twist: -50 }, hand: { curl: 0.3 }, handR: NEUTRAL },
    end: { arm: HANG, armR: { abduct: 5, bend: 90, twist: 45 }, hand: { curl: 0.3 }, handR: NEUTRAL },
    props: [{ kind: 'cable', from: [0.7, 1.05, 0.25], side: 'R' }, COLUMN(0.18, 2, 0.84)],
  },

  Reverse_Grip_Triceps_Pushdown: {
    camera: { azimuth: -64, elevation: 8 },
    // Palms up, from the arms straight down to the bar up at the chest.
    start: { root: { pitch: 6 }, arm: { flex: 8, bend: 4, abduct: 4 }, hand: FIST },
    end: { root: { pitch: 6 }, arm: { flex: 6, bend: 110, abduct: 4 }, hand: FIST },
    props: [
      { kind: 'handle', length: 0.36 },
      { kind: 'cable', from: [0, 2.05, 0.5] },
      { kind: 'box', min: [-0.15, 0, 0.53], max: [0.15, 2.15, 0.66], look: 'frame' },
    ],
  },

  'Incline_Y-Raise': {
    camera: { azimuth: -150, elevation: 25 },
    // From hanging to up and out in a Y, in line with the body.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4 }, hand: NEUTRAL },
    end: { ...CHEST_PAD_STANCE, arm: { abduct: 150, flex: 5 }, hand: NEUTRAL },
    props: [...CHEST_PAD, { kind: 'dumbbells' }],
  },

  Decline_Barbell_Bench_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // Head down 20 degrees, the knees over the top end and the ankles hooked behind a roller.
    start: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.56, 0.1] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.2, 0.1] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.15, 0.33, -0.885], max: [0.15, 0.39, 0.315], look: 'pad', tilt: 20, fit: 'under' },
      { kind: 'roller', at: 'shinFront' },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.5, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.2, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.21, 0, 0.45], to: [0.21, 0.75, 0.45], radius: 0.02 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.55], look: 'frame' },
      { kind: 'barbell' },
    ],
  },

  'Stiff-Legged_Dumbbell_Deadlift': {
    camera: { azimuth: -66, elevation: 8 },
    start: { root: { pitch: -3 }, arm: { abduct: 4 }, hand: NEUTRAL },
    end: {
      root: { pitch: 82, offset: [0, -0.03, -0.27] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: { ik: [0.2, 0.33, 0.12], pole: [0.2, 0, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'Low-to-High_Cable_Fly': {
    camera: { azimuth: -20, elevation: 10 },
    // From the hands down and back by the hips, up and together in front of the upper chest.
    start: {
      root: { pitch: 5, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.42, 0.8, -0.05], pole: [0.5, -0.3, -1] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 5, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.07, 1.35, 0.52], pole: [1, -0.5, -0.4] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'cable', from: [0.95, 0.15, -0.25], side: 'L' },
      { kind: 'cable', from: [-0.95, 0.15, -0.25], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.32], max: [1.12, 2.15, -0.18], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.32], max: [-0.98, 2.15, -0.18], look: 'frame' },
    ],
  },

  Spider_Curl: {
    camera: { azimuth: -80, elevation: 10 },
    // Chest on an incline pad, the arms hanging straight down, curling the bar up in front of it.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4 }, hand: FIST },
    end: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4, bend: 125 }, hand: { curl: 1, flex: 10 } },
    props: [
      CHEST_PAD[0],
      // Its post further back than usual, clear of the bar.
      { kind: 'post', from: [0, 0, 0.05], to: [0, 0.66, 0.1], radius: 0.03 },
      { kind: 'box', min: [-0.24, 0, -0.2], max: [0.24, 0.03, 0.3], look: 'frame' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Lying_Face_Down_Plate_Neck_Resistance: {
    camera: { azimuth: -70, elevation: 12 },
    // Face down on a bench, the head and neck past its end, a plate held on the back of the head:
    // the head raised, then lowered, chin to chest.
    start: {
      root: { pitch: 90, offset: [0, -0.3, 0] },
      ground: 'support',
      spine: { neck: -25, head: -15 },
      arm: { ik: { from: 'head', offset: [0.12, 0.107, -0.09] }, pole: [1, 0.2, -0.5] },
      hand: { curl: 0.7 },
    },
    end: {
      root: { pitch: 90, offset: [0, -0.3, 0] },
      ground: 'support',
      spine: { neck: 30, head: 20 },
      arm: { ik: { from: 'head', offset: [0.12, 0.09, 0.107] }, pole: [1, 0.2, -0.5] },
      hand: { curl: 0.7 },
    },
    props: [
      { kind: 'box', min: [-0.16, 0.37, -0.9], max: [0.16, 0.43, 0.47], look: 'pad', support: true },
      { kind: 'post', from: [0, 0, 0.3], to: [0, 0.37, 0.3], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.37, -0.75], radius: 0.03 },
      { kind: 'box', min: [-0.2, 0, 0.24], max: [0.2, 0.03, 0.36], look: 'frame' },
      { kind: 'box', min: [-0.2, 0, -0.81], max: [0.2, 0.03, -0.69], look: 'frame' },
      { kind: 'plate' },
    ],
  },

  Tricep_Dumbbell_Kickback: {
    camera: { azimuth: -80, elevation: 8 },
    // Bent over, the upper arms along the torso: from the forearms hanging down to the arms straight back.
    start: {
      root: { pitch: 70, offset: [0, -0.1, -0.25] },
      spine: { neck: -30, head: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: -10, abduct: 3, bend: 90 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.1, -0.25] },
      spine: { neck: -30, head: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: -10, abduct: 3, bend: 3 },
      hand: NEUTRAL,
    },
    props: [{ kind: 'dumbbells' }],
  },

  Inverted_Row: {
    camera: { azimuth: -75, elevation: 10 },
    // Straight from the heels, which stay on the floor: arms straight under a bar at waist height,
    // then the chest pulled up to it (19 then 38 degrees up from flat).
    start: {
      root: { pitch: -71, offset: [0, -0.541, 0.024] },
      ground: false,
      leg: { ik: [0.085, 0.065, 0.763], pole: [0, 1, 0], foot: 70 },
      arm: { ik: [0.3, 0.925, -0.09], pole: [0.8, -1, 0.2] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -52, offset: [0, -0.313, 0.148] },
      ground: false,
      leg: { ik: [0.085, 0.065, 0.763], pole: [0, 1, 0], foot: 70 },
      arm: { ik: [0.3, 0.925, -0.09], pole: [0.8, -1, 0.2] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'bar', at: [0, 0.925, -0.09], length: 1.3 },
      { kind: 'post', from: [0.65, 0, -0.09], to: [0.65, 0.925, -0.09], radius: 0.025 },
      { kind: 'post', from: [-0.65, 0, -0.09], to: [-0.65, 0.925, -0.09], radius: 0.025 },
    ],
  },

  Rack_Pulls: {
    camera: { azimuth: -66, elevation: 8 },
    // From the bar on a power rack's pins just below the knees, to standing tall.
    start: {
      root: { pitch: 55, offset: [0, -0.127, -0.296] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { ik: [0.22, 0.45, 0.08], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: { root: { pitch: -4 }, spine: { chest: -4 }, arm: { flex: 6, abduct: 2 }, hand: OVERHAND },
    props: [
      { kind: 'barbell' },
      { kind: 'post', from: [0.55, 0.3955, -0.3], to: [0.55, 0.3955, 0.45], radius: 0.02 },
      { kind: 'post', from: [-0.55, 0.3955, -0.3], to: [-0.55, 0.3955, 0.45], radius: 0.02 },
      { kind: 'post', from: [0.55, 0, -0.25], to: [0.55, 2.1, -0.25], radius: 0.03 },
      { kind: 'post', from: [-0.55, 0, -0.25], to: [-0.55, 2.1, -0.25], radius: 0.03 },
      { kind: 'post', from: [0.55, 0, 0.4], to: [0.55, 2.1, 0.4], radius: 0.03 },
      { kind: 'post', from: [-0.55, 0, 0.4], to: [-0.55, 2.1, 0.4], radius: 0.03 },
    ],
  },

  Flat_Bench_Lying_Leg_Raise: {
    camera: { azimuth: -70, elevation: 14 },
    // On the back along a bench, the hips at its end, the legs raised straight from level to upright.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      ground: 'support',
      arm: { ik: [0.19, 0.41, -0.1], pole: [1, 0.2, 0] },
      hand: { curl: 0.7 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      ground: 'support',
      leg: { flex: 90 },
      arm: { ik: [0.19, 0.41, -0.1], pole: [1, 0.2, 0] },
      hand: { curl: 0.7 },
    },
    props: [
      { kind: 'box', min: [-0.15, 0.37, -1.05], max: [0.15, 0.43, 0.05], look: 'pad', support: true },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.37, -0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.9], to: [0, 0.37, -0.9], radius: 0.03 },
      { kind: 'box', min: [-0.2, 0, -0.16], max: [0.2, 0.03, -0.04], look: 'frame' },
      { kind: 'box', min: [-0.2, 0, -0.96], max: [0.2, 0.03, -0.84], look: 'frame' },
    ],
  },

  Incline_Dumbbell_Flyes: {
    camera: { azimuth: -40, elevation: 25 },
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.04, 0.55, 0.1] }, pole: [1, -0.5, -0.5] }, hand: NEUTRAL },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.5, -0.035, -0.035] }, pole: [0.2, -0.7, -0.7] }, hand: NEUTRAL },
    props: [...INCLINE_BENCH(), { kind: 'dumbbells' }],
  },

  Cable_Rear_Delt_Fly: {
    camera: { azimuth: -150, elevation: 15 },
    // The cables crossed: each hand holds the far pulley's, from crossed in front out to the sides.
    start: {
      leg: { ik: [0.13, 0.076, -0.03], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [-0.15, 1.38, 0.5], pole: [0.2, -1, -0.3] },
      armR: { ik: [-0.15, 1.3, 0.48], pole: [0.2, -1, -0.3] },
      hand: NEUTRAL,
    },
    end: {
      leg: { ik: [0.13, 0.076, -0.03], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.75, 1.4, 0.05], pole: [0, -1, -0.3] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'cable', from: [-0.95, 1.4, 0.6], side: 'L' },
      { kind: 'cable', from: [0.95, 1.4, 0.6], side: 'R' },
      { kind: 'box', min: [0.98, 0, 0.53], max: [1.12, 2.15, 0.67], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, 0.53], max: [-0.98, 2.15, 0.67], look: 'frame' },
    ],
  },

  Bodyweight_Squat: {
    camera: { azimuth: -55, elevation: 8 },
    start: {
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'head', offset: [0.1, 0.01, -0.08] }, pole: [1, 0.3, -0.1] },
      hand: { curl: 0.3 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.5, -0.14] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'head', offset: [0.1, 0.01, -0.08] }, pole: [1, 0.3, -0.1] },
      hand: { curl: 0.3 },
    },
  },

  Barbell_Full_Squat: {
    camera: { azimuth: -62, elevation: 8 },
    // All the way down, the hamstrings on the calves.
    start: { leg: { ik: [0.13, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 30, offset: [0, -0.52, -0.12] },
      spine: { lumbar: -4, chest: -4, neck: -14, head: -16 },
      leg: { ik: [0.13, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Wide_Stance_Barbell_Squat: {
    camera: { azimuth: -35, elevation: 8 },
    start: { root: { offset: [0, -0.03, 0] }, leg: { ik: [0.26, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 25 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 35, offset: [0, -0.42, -0.15] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: [0.26, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 25 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Narrow_Stance_Squats: {
    camera: { azimuth: -62, elevation: 8 },
    start: { leg: { ik: [0.06, 0.076, -0.03], pole: [0.1, 0, 1], foot: 0, twist: 5 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 38, offset: [0, -0.4, -0.15] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: [0.06, 0.076, -0.03], pole: [0.1, 0, 1], foot: 0, twist: 5 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Dumbbell_Squat: {
    camera: { azimuth: -55, elevation: 8 },
    // The arms hang straight down outside the knees (flexed as much as the body leans).
    start: { leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: { abduct: 8 }, hand: NEUTRAL },
    end: {
      root: { pitch: 25, offset: [0, -0.44, -0.12] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 25, abduct: 16 },
      hand: NEUTRAL,
    },
    props: [{ kind: 'dumbbells' }],
  },

  Plie_Dumbbell_Squat: {
    camera: { azimuth: -25, elevation: 8 },
    // Feet wide and turned out, one dumbbell hanging between the legs from both hands.
    start: {
      root: { offset: [0, -0.06, 0] },
      leg: { ik: [0.32, 0.076, -0.03], pole: [0.8, 0, 0.6], foot: 0, twist: 40 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, -0.55, 0.17] }, pole: [1, 0, -1] },
      hand: { curl: 0.8 },
    },
    end: {
      root: { pitch: 10, offset: [0, -0.38, -0.04] },
      spine: { lumbar: -4 },
      leg: { ik: [0.32, 0.076, -0.03], pole: [0.8, 0, 0.6], foot: 0, twist: 40 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, -0.55, 0.17] }, pole: [1, 0, -1] },
      hand: { curl: 0.8 },
    },
    props: [{ kind: 'dumbbell' }],
  },

  Box_Squat: {
    camera: { azimuth: -62, elevation: 8 },
    // Sitting back onto a box, the shins upright.
    start: { leg: { ik: [0.18, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 40, offset: [0, -0.43, -0.22] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: [0.18, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }, { kind: 'box', min: [-0.22, 0, -0.6], max: [0.22, 0.4, -0.2], look: 'step', fit: 'under' }],
  },

  Zercher_Squats: {
    camera: { azimuth: -55, elevation: 8 },
    // The bar in the crooks of the elbows, the hands up in front.
    start: {
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 55, abduct: 8, bend: 110 },
      hand: FIST,
    },
    end: {
      root: { pitch: 20, offset: [0, -0.44, -0.1] },
      spine: { lumbar: -6, neck: -8 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 55, abduct: 8, bend: 110 },
      hand: FIST,
    },
    props: [{ kind: 'barbell', on: 'elbows' }],
  },

  Barbell_Lunge: {
    camera: { azimuth: -72, elevation: 8 },
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { offset: [0, -0.33, 0.02] },
      leg: { ik: [0.09, 0.076, 0.4], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.085, 0.2, -0.5], pole: [0, 0, 1], foot: -60 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Reverse_Lunge: {
    camera: { azimuth: -72, elevation: 8 },
    // The left foot stays; the right steps back.
    start: { arm: HANG, hand: { curl: 0.3 } },
    end: {
      root: { offset: [0, -0.33, -0.38] },
      leg: { ik: [0.09, 0.076, 0], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.085, 0.2, -0.9], pole: [0, 0, 1], foot: -60 },
      arm: HANG,
      hand: { curl: 0.3 },
    },
  },

  Dumbbell_Rear_Lunge: {
    camera: { azimuth: -72, elevation: 8 },
    start: { arm: { abduct: 6 }, hand: NEUTRAL },
    end: {
      root: { offset: [0, -0.33, -0.38] },
      leg: { ik: [0.09, 0.076, 0], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.085, 0.2, -0.9], pole: [0, 0, 1], foot: -60 },
      arm: { abduct: 6 },
      hand: NEUTRAL,
    },
    props: [{ kind: 'dumbbells' }],
  },

  Split_Squat_with_Dumbbells: {
    camera: { azimuth: -75, elevation: 8 },
    // The rear foot up on a bench.
    start: {
      root: { offset: [0, -0.02, 0] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: { abduct: 6 },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.3, 0.02] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: { abduct: 6 },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bench', from: -0.45, to: -0.95, top: 0.45, fit: 'under' }, { kind: 'dumbbells' }],
  },

  Barbell_Side_Split_Squat: {
    camera: { azimuth: -15, elevation: 8 },
    // From a wide stance, sitting over the left leg, the right one straight.
    start: { root: { offset: [0, -0.108, 0] }, leg: { ik: [0.48, 0.076, -0.04], pole: [1, 0, 0.5], foot: 0, twist: 15 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 20, offset: [0.2, -0.3, -0.06] },
      spine: { neck: -8 },
      leg: { ik: [0.48, 0.076, -0.04], pole: [0.6, 0, 1], foot: 0, twist: 15 },
      legR: { ik: [0.48, 0.076, -0.04], pole: [0, 1, 0.3], foot: 0, twist: 15 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Barbell_Step_Ups: {
    camera: { azimuth: -70, elevation: 8 },
    start: {
      root: { pitch: 10, offset: [0, -0.02, -0.05] },
      leg: { ik: [0.1, 0.496, 0.36], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: 'stand', pole: [0, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    end: { root: { offset: [0, 0.42, 0.32] }, ground: 'support', leg: { foot: 0 }, legR: { flex: 75, bend: 90 }, arm: ON_BACK, hand: FIST },
    props: [{ kind: 'box', min: [-0.25, 0, 0.18], max: [0.25, 0.42, 0.62], look: 'step', support: true }, { kind: 'barbell' }],
  },

  Dumbbell_Step_Ups: {
    camera: { azimuth: -70, elevation: 8 },
    start: {
      root: { pitch: 10, offset: [0, -0.02, -0.05] },
      leg: { ik: [0.1, 0.496, 0.36], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: 'stand', pole: [0, 0, 1] },
      arm: { flex: 10, abduct: 8 },
      hand: NEUTRAL,
    },
    end: { root: { offset: [0, 0.42, 0.32] }, ground: 'support', leg: { foot: 0 }, legR: { flex: 75, bend: 90 }, arm: { abduct: 8 }, hand: NEUTRAL },
    props: [{ kind: 'box', min: [-0.25, 0, 0.18], max: [0.25, 0.42, 0.62], look: 'step', support: true }, { kind: 'dumbbells' }],
  },

  'Stiff-Legged_Barbell_Deadlift': {
    camera: { azimuth: -66, elevation: 8 },
    start: { root: { pitch: -3 }, arm: { flex: 10, abduct: 2 }, hand: OVERHAND },
    end: {
      root: { pitch: 82, offset: [0, -0.02, -0.28] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: { ik: [0.2, 0.3, 0.12], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  'Single-Leg_Romanian_Deadlift': {
    camera: { azimuth: -75, elevation: 8 },
    // On the left leg, the right one going back in line with the body as it tips forward.
    start: { leg: { ik: 'stand', pole: [0.2, 0, 1] }, legR: { flex: -8, bend: 40, foot: -10 }, arm: HANG, hand: { curl: 0.3 } },
    end: {
      root: { pitch: 80, offset: [0, -0.03, -0.05] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      legR: { foot: -10 },
      arm: { flex: 80, abduct: 4 },
      hand: { curl: 0.3 },
    },
  },

  'Kettlebell_One-Legged_Deadlift': {
    camera: { azimuth: -75, elevation: 8 },
    // On the left leg, the kettlebell in the left hand.
    start: { leg: { ik: 'stand', pole: [0.2, 0, 1] }, legR: { flex: -8, bend: 40, foot: -10 }, arm: { abduct: 8 }, armR: HANG, hand: NEUTRAL },
    end: {
      root: { pitch: 80, offset: [0, -0.03, -0.05] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      legR: { foot: -10 },
      arm: { flex: 80, abduct: 4 },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', hang: true, side: 'L' }],
  },

  Deficit_Deadlift: {
    camera: { azimuth: -66, elevation: 8 },
    // Standing on a low platform, so the bar starts lower than the feet.
    start: {
      root: { pitch: 62, offset: [0, -0.22, -0.37] },
      ground: 'support',
      spine: { neck: -25, head: -10 },
      leg: { ik: [0.085, 0.126, -0.043], pole: [0.3, 0, 1], foot: 0 },
      arm: { ik: [0.22, 0.24, 0.05], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -4, offset: [0, 0.05, 0] },
      ground: 'support',
      spine: { chest: -4 },
      leg: { ik: [0.085, 0.126, -0.043], pole: [0.3, 0, 1], foot: 0 },
      arm: { flex: 6, abduct: 2 },
      hand: OVERHAND,
    },
    props: [{ kind: 'box', min: [-0.3, 0, -0.25], max: [0.3, 0.05, 0.25], look: 'step', support: true }, { kind: 'barbell' }],
  },

  Dumbbell_Squat_To_A_Bench: {
    camera: { azimuth: -62, elevation: 8 },
    start: { leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: { abduct: 8 }, hand: NEUTRAL },
    end: {
      root: { pitch: 30, offset: [0, -0.43, -0.15] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 30, abduct: 16 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.5, 0.4, -0.5], max: [0.5, 0.46, -0.2], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0.4, 0, -0.35], to: [0.4, 0.4, -0.35], radius: 0.03 },
      { kind: 'post', from: [-0.4, 0, -0.35], to: [-0.4, 0.4, -0.35], radius: 0.03 },
      { kind: 'dumbbells' },
    ],
  },

  Barbell_Glute_Bridge: {
    camera: { azimuth: -70, elevation: 14 },
    // The bridge with a bar across the hips.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.13, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { onHips: [0.3, 0.06, 0.15] }, pole: [0.5, 1, -0.2] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.13, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { onHips: [0.3, 0.06, 0.15] }, pole: [0.5, 1, -0.2] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Single_Leg_Glute_Bridge: {
    camera: { azimuth: -70, elevation: 14 },
    // The right knee held up toward the chest throughout.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.11, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      legR: { flex: 110, bend: 110, foot: -20 },
    },
    end: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.11, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      legR: { flex: 110, bend: 110, foot: -20 },
      arm: { flex: -24 },
    },
  },

  'Single-Leg_Hip_Thrust': {
    camera: { azimuth: -70, elevation: 14 },
    // The upper back on a bench, the right knee up, the arms out along the bench.
    start: {
      root: { pitch: -60, offset: [0, -0.64, 0] },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      legR: { flex: 100, bend: 90, foot: -10 },
      arm: { abduct: 70, bend: 10 },
      hand: { curl: 0.3 },
    },
    end: {
      root: { pitch: -88, offset: [0, -0.38, 0.03] },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      legR: { flex: 100, bend: 90, foot: -10 },
      arm: { abduct: 70, bend: 10 },
      hand: { curl: 0.3 },
    },
    props: [{ kind: 'bench', from: -0.4, to: -0.95, top: 0.4, fit: 'under' }],
  },

  Frog_Pump: {
    camera: { azimuth: -30, elevation: 30 },
    // On the back, the feet together near the hips and the knees fallen out to the sides.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.06, 0.08, 0.35], pole: [1, 0.3, 0], foot: 0 },
    },
    end: {
      root: { pitch: -105, offset: [0, -0.58, 0.02] },
      spine: { neck: 15 },
      leg: { ik: [0.06, 0.08, 0.35], pole: [1, 0.3, 0], foot: 0 },
      arm: { flex: -20 },
    },
  },

  Glute_Kickback: {
    camera: { azimuth: -78, elevation: 10 },
    // On all fours, the right thigh lifted in line with the back, the knee kept bent.
    start: {
      root: { pitch: 83, offset: [0, -0.37, 0] },
      spine: { head: 5 },
      leg: { flex: 83, bend: 90, foot: -80 },
      arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: 83, offset: [0, -0.37, 0] },
      spine: { head: 5 },
      leg: { flex: 83, bend: 90, foot: -80 },
      legR: { flex: -5, bend: 90, foot: -10 },
      arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      hand: { flat: true },
    },
  },

  Reverse_Crunch: {
    camera: { azimuth: -70, elevation: 14 },
    // From the thighs upright and shins level, curling the hips up off the floor.
    start: { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { flex: 90, bend: 90 }, arm: { flex: -5 }, hand: { flat: true } },
    end: {
      root: { pitch: -130, offset: [0, -0.7, 0.05] },
      spine: { lumbar: 25, chest: 15 },
      leg: { flex: 115, bend: 115 },
      arm: { flex: -45 },
      hand: { flat: true },
    },
  },

  'Sit-Up': {
    camera: { azimuth: -70, elevation: 12 },
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.1, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -35, offset: [0, -0.75, 0] },
      spine: { chest: 20, neck: 10 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.1, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
  },

  '3_4_Sit-Up': {
    camera: { azimuth: -70, elevation: 12 },
    // Up until the torso is upright.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.42], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.11, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -8, offset: [0, -0.75, 0] },
      spine: { chest: 8 },
      leg: { ik: [0.12, 0.076, 0.42], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.11, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
  },

  'Crunch_-_Hands_Overhead': {
    camera: { azimuth: -70, elevation: 16 },
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.36], pole: [0, 1, 0.2], foot: 0 },
      arm: { flex: 172, abduct: -4 },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { chest: 28, neck: 12, head: 8 },
      leg: { ik: [0.12, 0.076, 0.36], pole: [0, 1, 0.2], foot: 0 },
      arm: { flex: 172, abduct: -4 },
      hand: { curl: 0.2 },
    },
  },

  Decline_Crunch: {
    camera: { azimuth: -68, elevation: 18 },
    // On the decline bench, the ankles hooked, the shoulders curled up off it.
    start: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'head', offset: [0.1, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      spine: { chest: 30, neck: 12, head: 8 },
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'head', offset: [0.1, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
    props: [
      { kind: 'box', min: [-0.15, 0.33, -0.885], max: [0.15, 0.39, 0.315], look: 'pad', tilt: 20, fit: 'under' },
      { kind: 'roller', at: 'shinFront' },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.5, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.2, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.21, 0, 0.45], to: [0.21, 0.75, 0.45], radius: 0.02 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.55], look: 'frame' },
    ],
  },

  Flutter_Kicks: {
    camera: { azimuth: -75, elevation: 10 },
    // Face down on a bench, the hips at its end, the legs level, then one up and one down.
    start: {
      root: { pitch: 90, offset: [0, -0.3, 0] },
      ground: 'support',
      spine: { neck: -15 },
      leg: { foot: -40 },
      arm: { ik: [0.22, 0.36, 0.5], pole: [0.5, 1, 0] },
      hand: { curl: 0.7 },
    },
    end: {
      root: { pitch: 90, offset: [0, -0.3, 0] },
      ground: 'support',
      spine: { neck: -15 },
      leg: { flex: -22, foot: -40 },
      legR: { flex: 18, foot: -40 },
      arm: { ik: [0.22, 0.36, 0.5], pole: [0.5, 1, 0] },
      hand: { curl: 0.7 },
    },
    props: [
      { kind: 'box', min: [-0.16, 0.37, -0.05], max: [0.16, 0.43, 0.95], look: 'pad', support: true },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.37, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, 0.8], to: [0, 0.37, 0.8], radius: 0.03 },
      { kind: 'box', min: [-0.2, 0, 0.04], max: [0.2, 0.03, 0.16], look: 'frame' },
      { kind: 'box', min: [-0.2, 0, 0.74], max: [0.2, 0.03, 0.86], look: 'frame' },
    ],
  },

  'Jackknife_Sit-Up': {
    camera: { azimuth: -70, elevation: 10 },
    // From lying flat, arms overhead, to a V on the seat, the arms along the legs.
    start: { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { foot: -20 }, arm: { flex: 172, abduct: -4 }, hand: { curl: 0.2 } },
    end: {
      root: { pitch: -45, offset: [0, -0.76, 0] },
      spine: { chest: 10, neck: 5 },
      leg: { flex: 90, foot: -20 },
      arm: { flex: 90, abduct: 6 },
      hand: { curl: 0.2 },
    },
  },

  'Toes-to-Bar': {
    camera: { azimuth: -62, elevation: 2 },
    start: { root: { offset: [0, 0.29, 0.03] }, ground: false, leg: { foot: -25 }, arm: { ik: [0.28, 2.26, 0.08], pole: [0.8, -1, 0.5] }, hand: OVERHAND },
    end: {
      root: { pitch: -40, offset: [0, 0.38, 0.08] },
      spine: { lumbar: 15 },
      ground: false,
      leg: { flex: 140, foot: -25 },
      arm: { ik: [0.28, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  Knee_Hip_Raise_On_Parallel_Bars: {
    camera: { azimuth: -62, elevation: 6 },
    // On a captain's chair: the forearms on its pads, the back on its back pad, the legs raised straight.
    start: { root: { offset: [0, 0.35, 0] }, ground: false, leg: { foot: -25 }, arm: { bend: 90, abduct: 4 }, hand: NEUTRAL },
    end: { root: { pitch: -5, offset: [0, 0.35, 0] }, ground: false, leg: { flex: 90, foot: -25 }, arm: { bend: 90, abduct: 4 }, hand: NEUTRAL },
    props: [
      { kind: 'box', min: [0.17, 1.35, -0.06], max: [0.33, 1.41, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.33, 1.35, -0.06], max: [-0.17, 1.41, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.18, 0.95, -0.22], max: [0.18, 1.7, -0.16], look: 'pad', fit: 'behind' },
      { kind: 'post', from: [0.36, 0, -0.25], to: [0.36, 1.4, -0.25], radius: 0.03 },
      { kind: 'post', from: [-0.36, 0, -0.25], to: [-0.36, 1.4, -0.25], radius: 0.03 },
      { kind: 'box', min: [-0.4, 0, -0.4], max: [0.4, 0.03, 0.3], look: 'frame' },
    ],
  },

  'Seated_Flat_Bench_Leg_Pull-In': {
    camera: { azimuth: -72, elevation: 10 },
    // Sitting at the end of a bench, leaning back on the hands, the legs pulled in from straight.
    start: {
      root: { pitch: -45, offset: [0, -0.33, 0] },
      ground: 'support',
      leg: { flex: 25, foot: -20 },
      arm: { ik: [0.2, 0.45, -0.25], pole: [0.3, 0.2, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: -25, offset: [0, -0.33, 0] },
      ground: 'support',
      spine: { chest: 10 },
      leg: { flex: 110, bend: 120, foot: -20 },
      arm: { ik: [0.2, 0.45, -0.25], pole: [0.3, 0.2, -1] },
      hand: { flat: true },
    },
    props: [
      { kind: 'box', min: [-0.16, 0.37, -0.9], max: [0.16, 0.43, 0.08], look: 'pad', support: true },
      { kind: 'post', from: [0, 0, -0.05], to: [0, 0.37, -0.05], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.37, -0.75], radius: 0.03 },
      { kind: 'box', min: [-0.2, 0, -0.11], max: [0.2, 0.03, 0.01], look: 'frame' },
      { kind: 'box', min: [-0.2, 0, -0.81], max: [0.2, 0.03, -0.69], look: 'frame' },
    ],
  },

  'Bent-Knee_Hip_Raise': {
    camera: { azimuth: -70, elevation: 14 },
    // The knees kept bent, the feet just off the floor, then drawn in until the hips roll up.
    start: { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { flex: 50, bend: 100, foot: -10 }, arm: { flex: -5 }, hand: { flat: true } },
    end: {
      root: { pitch: -125, offset: [0, -0.7, 0.05] },
      spine: { lumbar: 20, chest: 10 },
      leg: { flex: 110, bend: 100, foot: -10 },
      arm: { flex: -40 },
      hand: { flat: true },
    },
  },

  Superman: {
    camera: { azimuth: -72, elevation: 12 },
    start: { root: { pitch: 90, offset: [0, -0.74, 0] }, leg: { foot: -60 }, arm: { flex: 170 }, hand: { curl: 0.2 } },
    end: {
      root: { pitch: 90, offset: [0, -0.74, 0] },
      spine: { lumbar: -15, chest: -10, neck: -10 },
      leg: { flex: -15, foot: -60 },
      arm: { flex: 160 },
      hand: { curl: 0.2 },
    },
  },

  Reverse_Nordic: {
    camera: { azimuth: -75, elevation: 8 },
    // Kneeling upright, then leaning back 40 degrees, straight from the knees, which stay put.
    start: { ...KNEEL(0), arm: { ik: { from: 'shoulder', offset: [-0.12, -0.12, 0.18] }, pole: [1, -1, 0] }, hand: { curl: 0.8 } },
    end: {
      root: { pitch: -40, offset: [0, -0.503, -0.302] },
      leg: { bend: 130, foot: -80 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, -0.12, 0.18] }, pole: [1, -1, 0] },
      hand: { curl: 0.8 },
    },
  },

  Sissy_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // Up on the toes, the knees forward and the body leaning back in line with the thighs.
    start: { arm: { flex: 90 }, hand: { curl: 0.3 } },
    end: { root: { pitch: -40 }, leg: { bend: 85, foot: -10 }, arm: { flex: 50 }, hand: { curl: 0.3 } },
  },

  Natural_Glute_Ham_Raise: {
    camera: { azimuth: -75, elevation: 10 },
    // Kneeling on a pad, the ankles under a roller, lowered forward from upright until nearly flat.
    start: {
      root: { offset: [0, 0.118, 0.004] },
      ground: false,
      leg: { bend: 90, foot: -80 },
      arm: { ik: { onBack: [0.1, -0.2, 0.2] }, pole: [1, -1, 0] },
      hand: { curl: 0.8 },
    },
    end: {
      root: { pitch: 70, offset: [0, -0.165, 0.408] },
      ground: false,
      spine: { neck: -15 },
      leg: { bend: 20, foot: -80 },
      arm: { ik: { onBack: [0.1, -0.2, 0.2] }, pole: [1, -1, 0] },
      hand: { curl: 0.8 },
    },
    props: [
      { kind: 'box', min: [-0.2, 0.43, -0.45], max: [0.2, 0.49, 0.06], look: 'pad' },
      { kind: 'roller', at: 'shinBack' },
      { kind: 'post', from: [0, 0, -0.2], to: [0, 0.44, -0.2], radius: 0.03 },
      { kind: 'box', min: [-0.24, 0, -0.5], max: [0.24, 0.03, 0.1], look: 'frame' },
    ],
  },
};
