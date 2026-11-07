// The start and end positions of exercises for the 3D body, rendered into pictures by
// scripts/render-exercise-pictures.ts.
//
// The body stands facing +z with its left side toward +x, feet on y = 0, in meters: hips at
// [0, 0.862, 0], shoulders at [±0.17, 1.385, -0.02], an arm about 0.62 from shoulder to fist and a
// leg about 0.79 from hip to ankle. Each pose is given for the left side; the right mirrors it
// (its x flips) unless it has a pose of its own (legR, armR), given the same way.

import { HOLD_POSES } from './exercise-poses-holds.ts';
import { MORE_POSES } from './exercise-poses-more.ts';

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

/**
 * A fist (L, R), between them (mid), the barbell beyond its plates (barL, barR), the floor straight below that or a rack's
 * top straight above it (floorL, topL...), the floor under a fist (belowL), the ball of a foot
 * (footL), a knee (kneeL), the front of a hip (hipL), the head, or a fixed point.
 */
export type BandEnd =
  | 'L' | 'R' | 'mid' | 'belowL' | 'belowR'
  | 'barL' | 'barR' | 'floorL' | 'floorR' | 'topL' | 'topR'
  | 'footL' | 'footR' | 'kneeL' | 'kneeR' | 'hipL' | 'hipR' | 'head'
  | V3;

export type Prop =
  /** Held: a barbell or a cable bar across the fists, dumbbells, a kettlebell between them. */
  /**
   * A barbell across the fists, the crooks of the elbows, the front of the shoulders or the balls of
   * the feet (`on`), or in one fist (`side`), running across the body or front to back (`along`).
   */
  | { kind: 'barbell'; plates?: 'small'; on?: 'elbows' | 'shoulders' | 'feet'; side?: 'L' | 'R'; along?: 'x' | 'z' }
  | { kind: 'dumbbells'; side?: 'L' | 'R' }
  /** One dumbbell held in both hands under its top end, hanging straight down from them. */
  | { kind: 'dumbbell' }
  /** A kettlebell between the fists, swung out along the forearms, or hanging under them (`hang`). */
  | { kind: 'kettlebell'; hang?: boolean; side?: 'L' | 'R' }
  | { kind: 'handle'; length: number }
  /**
   * A ball: held between the hands or in one (`side`), raised `lift` above them; under the feet (`on`); or resting at a fixed point `at`
   * (a stability ball the body lies on, in the light `step` look).
   */
  | { kind: 'ball'; radius?: number; at?: V3; side?: 'L' | 'R'; on?: 'feet'; lift?: number; look?: 'plate' | 'step' | 'pad' }
  /** A Smith machine's rails, upright just outside the ends of the barbell in the fists (or at a fixed bar position). */
  | { kind: 'rails'; at?: V3; on?: 'elbows' | 'shoulders' | 'feet'; side?: 'L' | 'R'; along?: 'x' | 'z' }
  /** An elastic band or strap between two ends: a fist (L, R), the ball of a foot (footL, footR) or a fixed point. */
  | { kind: 'band'; from: BandEnd; to: BandEnd; radius?: number }
  /** A pad by each knee, outside or inside the thigh, on an arm from a pivot (given for the left; x mirrors). */
  | { kind: 'thighPads'; side: 'outside' | 'inside'; pivot?: V3 }
  /** An ab wheel between the fists, on its handles. */
  | { kind: 'wheel' }
  /** A weight plate between the fists, flat on the face, or pinched in one hand (`side`), hanging edge-on. */
  | { kind: 'plate'; side?: 'L' | 'R' }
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
  /**
   * Bending forward (+) or back (-) at the lower back, the chest, the neck and the head; and, shared
   * by the lower back and chest, turning toward the left (`twist`, negative to the right) and bending
   * sideways toward the right (`side`, negative to the left); `shrug` lifts the shoulders and `reach` takes
   * them forward (back when negative), in meters; at the neck the head turns
   * toward the left (`headTurn`) and tilts toward the right shoulder (`headTilt`).
   */
  spine?: { lumbar?: number; chest?: number; neck?: number; head?: number; twist?: number; side?: number; shrug?: number; reach?: number; headTurn?: number; headTilt?: number };
  leg?: Limb;
  legR?: Limb;
  arm?: Limb;
  armR?: Limb;
  hand?: Hand;
  /** The right hand, when it does something else. */
  handR?: Hand;
  /**
   * Push-up: `shoulders` height over the hands, hands `width` out from under the shoulders (the right
   * one `widthR`), `forward` of them, `raise` above the toes; a `free` right hand leaves the floor and
   * follows armR.
   */
  plank?: { shoulders: 'straight' | number; width?: number; widthR?: number; forward?: number; raise?: number; raiseR?: number; free?: 'R' };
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

/** The leg press: back pad, seat, handles, the rails the plate runs on and the base. */
const LEG_PRESS_FRAME: Prop[] = [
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
];

/**
 * Sitting upright on a machine's seat, the feet on the floor: the shoulders are then at about
 * [±0.17, 1.063, 0], so a fist placed at shoulder + offset is at [0.17 + x, 1.063 + y, z].
 */
const MACHINE_SEAT: Pose = { root: { offset: [0, -0.322, 0.02] }, leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 } };
/** The seat, back pad (left out when the body faces the machine) and the machine's frame behind or in front at z. */
const MACHINE_CHAIR = (frameZ: number, frameTop = 1.6, back = true): Prop[] => [
  { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
  ...(back ? [{ kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' } as Prop] : []),
  ...SEAT_POST(0.05, 0.4),
  { kind: 'box', min: [-0.5, 0, frameZ], max: [0.5, frameTop, frameZ + 0.14], look: 'frame' },
];
/**
 * A lever machine's handle in each fist (the left one at `at`, the right mirrored), running along
 * x (palms down), y (palms in, the forearms level) or z (palms in, the arms hanging), joined at its
 * outer side to an arm out to a pivot (given for the left).
 */
const LEVERS = (at: V3, pivot: V3, along: 'x' | 'y' | 'z' = 'x'): Prop[] => {
  const [x, y, z] = at;
  const d = 0.07;
  return [1, -1].flatMap((s): Prop[] => {
    const ends: [V3, V3] =
      along === 'x' ? [[s * (x - d), y, z], [s * (x + d), y, z]]
      : along === 'y' ? [[s * x, y - d, z], [s * x, y + d, z]]
      : [[s * x, y, z - d], [s * x, y, z + d]];
    const [, end] = ends;
    // Handles across the fist meet their lever at the outer end; upright or lengthwise ones on a stub out to the side.
    const joint: V3 = along === 'x' ? end : [s * (x + 0.08), end[1], end[2]];
    return [
      { kind: 'post', from: ends[0], to: ends[1], radius: 0.016, held: true },
      ...(along === 'x' ? [] : [{ kind: 'post', from: end, to: joint, radius: 0.016 } as Prop]),
      { kind: 'post', from: joint, to: [s * pivot[0], pivot[1], pivot[2]], radius: 0.022 },
    ];
  });
};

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
    props: LEG_PRESS_FRAME,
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
    camera: { azimuth: -150, elevation: 0 },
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
  Plank: {
    camera: { azimuth: -78, elevation: 10 },
    // On the forearms, the elbows under the shoulders: from the knees (the feet up), then up on
    // the toes with the body straight from the shoulders to the heels.
    start: {
      root: { pitch: 71, offset: [0, -0.672, 0] },
      ground: false,
      spine: { neck: -20 },
      leg: { bend: 100, foot: -30 },
      arm: { ik: [0.13, 0.035, 0.73], pole: [0.2, -1, -0.3] },
      hand: { curl: 0.6, pronate: 90 },
    },
    end: {
      root: { pitch: 80.3, offset: [0, -0.61, 0] },
      ground: false,
      spine: { neck: -20 },
      leg: { foot: -10 },
      arm: { ik: [0.13, 0.035, 0.75], pole: [0.2, -1, -0.3] },
      hand: { curl: 0.6, pronate: 90 },
    },
  },

  Side_Plank_with_Leg_Lift: {
    camera: { azimuth: 0, elevation: 12 },
    // On the right forearm, the elbow under the shoulder and the body straight from the head to
    // the stacked feet; the top leg lifts toward the ceiling.
    start: {
      root: { roll: 75.5, offset: [0, -0.585, 0] },
      ground: false,
      leg: { abduct: -8 },
      arm: HANG,
      armR: { ik: [0.55, 0.035, 0.25], pole: [0, -1, -0.5] },
      hand: { curl: 0.3 },
      handR: { curl: 0.5 },
    },
    end: {
      root: { roll: 75.5, offset: [0, -0.585, 0] },
      ground: false,
      leg: { abduct: 35 },
      legR: { abduct: -8 },
      arm: HANG,
      armR: { ik: [0.55, 0.035, 0.25], pole: [0, -1, -0.5] },
      hand: { curl: 0.3 },
      handR: { curl: 0.5 },
    },
  },

  Dead_Hang: {
    camera: { azimuth: -55, elevation: 2 },
    // Up on the toes to take the bar, then hanging from it on straight arms, the knees bent.
    start: {
      root: { offset: [0, 0.1, 0] },
      ground: false,
      leg: { foot: -35 },
      arm: { ik: [0.3, 2.1, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -6, offset: [0, 0.14, -0.03] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.1, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  'Palms-Up_Dumbbell_Wrist_Curl_Over_A_Bench': {
    camera: { azimuth: -70, elevation: 30 },
    // As the barbell wrist curl over a bench, with a dumbbell in each hand.
    start: { ...KNEEL(50), spine: { neck: -15 }, arm: { flex: 70, abduct: 4, bend: 70 }, hand: { curl: 1, flex: -45 } },
    end: { ...KNEEL(50), spine: { neck: -15 }, arm: { flex: 70, abduct: 4, bend: 70 }, hand: { curl: 1, flex: 50 } },
    props: [
      { kind: 'box', min: [-0.45, 0.42, 0.4], max: [0.45, 0.48, 0.64], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0.38, 0, 0.52], to: [0.38, 0.44, 0.52], radius: 0.03 },
      { kind: 'post', from: [-0.38, 0, 0.52], to: [-0.38, 0.44, 0.52], radius: 0.03 },
      { kind: 'dumbbells' },
    ],
  },

  'Isometric_Neck_Exercise_-_Front_And_Back': {
    camera: { azimuth: -55, elevation: 6 },
    // Standing tall, both palms on the forehead pushing back against it, then behind the head
    // pushing forward.
    start: { arm: { ik: { from: 'head', offset: [0.04, -0.03, 0.17] }, pole: [1, -1, 0.2] }, hand: { curl: 0.15, pronate: 90 } },
    end: { arm: { ik: { from: 'head', offset: [0.05, 0.03, -0.12] }, pole: [1, -0.3, 0.4] }, hand: { curl: 0.15, pronate: 90 } },
  },

  'Isometric_Neck_Exercise_-_Sides': {
    camera: { azimuth: -20, elevation: 6 },
    // A palm on the side of the head, the head pushing into it: the left side, then the right.
    start: { arm: { ik: { from: 'head', offset: [0.12, 0.02, 0.01] }, pole: [1, -0.6, 0] }, armR: HANG, hand: { curl: 0.15, pronate: 90 }, handR: { curl: 0.3 } },
    end: { arm: HANG, armR: { ik: { from: 'head', offset: [0.12, 0.02, 0.01] }, pole: [1, -0.6, 0] }, hand: { curl: 0.3 }, handR: { curl: 0.15, pronate: 90 } },
  },
  Donkey_Calf_Raises: {
    camera: { azimuth: -78, elevation: 8 },
    // Bent over at the hips under the machine's pad (placed by hand: fit slides it off), which rests on the lower back, the hands on
    // its handles and the balls of the feet on the step: the heels dropped, then raised.
    start: {
      root: { pitch: 80, offset: [0, 0.103, -0.052] },
      ground: 'support',
      spine: { neck: -30, head: -10 },
      leg: { flex: 80, foot: 15 },
      arm: { ik: [0.24, 0.86, 0.62], pole: [0.3, -1, -0.4] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.2, 1.1, -0.18], max: [0.2, 1.16, 0.1], look: 'pad' }],
    },
    end: {
      root: { pitch: 80, offset: [0, 0.204, 0.022] },
      ground: 'support',
      spine: { neck: -30, head: -10 },
      leg: { flex: 80, foot: -35 },
      arm: { ik: [0.24, 0.86, 0.62], pole: [0.3, -1, -0.4] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.2, 1.2, -0.18], max: [0.2, 1.26, 0.1], look: 'pad' }],
    },
    props: [
      { kind: 'box', min: [-0.3, 0, -0.02], max: [0.3, 0.15, 0.42], look: 'step', support: true },
      { kind: 'post', from: [0.24, 0, 0.62], to: [0.24, 0.88, 0.62], radius: 0.022, held: true },
      { kind: 'post', from: [-0.24, 0, 0.62], to: [-0.24, 0.88, 0.62], radius: 0.022, held: true },
    ],
  },

  External_Rotation: {
    camera: { azimuth: 0, elevation: 25 },
    // Lying on the right side along a bench, the head on the right arm; the top elbow stays at the
    // side, bent 90 degrees, and the forearm turns up from across the belly.
    start: {
      root: { roll: 90, offset: [0, -0.16, 0] },
      ground: false,
      arm: { abduct: 2, bend: 90, twist: -45 },
      armR: { flex: 175 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    end: {
      root: { roll: 90, offset: [0, -0.16, 0] },
      ground: false,
      arm: { abduct: 2, bend: 90, twist: 40 },
      armR: { flex: 175 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.75, 0.4, -0.18], max: [0.9, 0.46, 0.18], look: 'pad' },
      { kind: 'post', from: [-0.55, 0, 0], to: [-0.55, 0.41, 0], radius: 0.03 },
      { kind: 'post', from: [0.7, 0, 0], to: [0.7, 0.41, 0], radius: 0.03 },
      { kind: 'dumbbells', side: 'L' },
    ],
  },
  'Triceps_Pushdown_-_Rope_Attachment': {
    camera: { azimuth: -64, elevation: 8 },
    // As the triceps pushdown, the palms facing each other on the rope's ends, which part at the bottom.
    start: { root: { pitch: 6 }, arm: { flex: 6, bend: 105, abduct: 3 }, hand: NEUTRAL },
    end: { root: { pitch: 6 }, arm: { flex: 6, bend: 4, abduct: 9 }, hand: NEUTRAL },
    props: [
      { kind: 'cable', from: [0, 2.05, 0.5], rope: true },
      { kind: 'box', min: [-0.15, 0, 0.53], max: [0.15, 2.15, 0.66], look: 'frame' },
    ],
  },

  'Triceps_Pushdown_-_V-Bar_Attachment': {
    camera: { azimuth: -64, elevation: 8 },
    // As the triceps pushdown, the hands close together on a short bar.
    start: { root: { pitch: 6 }, arm: { flex: 6, bend: 105, abduct: 1 }, hand: { curl: 1, pronate: 140 } },
    end: { root: { pitch: 6 }, arm: { flex: 8, bend: 4, abduct: 1 }, hand: { curl: 1, pronate: 140 } },
    props: [
      { kind: 'handle', length: 0.22 },
      { kind: 'cable', from: [0, 2.05, 0.5] },
      { kind: 'box', min: [-0.15, 0, 0.53], max: [0.15, 2.15, 0.66], look: 'frame' },
    ],
  },

  'Close-Grip_Front_Lat_Pulldown': {
    camera: { azimuth: -58, elevation: 6 },
    // As the wide-grip pulldown, the hands about shoulder-width apart, the bar coming down to the chest.
    start: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.16, 1.98, 0.2], pole: [0.6, -1, -0.2] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.16, 1.24, 0.2], pole: [0.4, -1, -0.8] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'handle', length: 0.7 },
      { kind: 'cable', from: [0, 2.42, 0.18] },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },

  Hammer_Grip_Incline_DB_Bench_Press: {
    camera: { azimuth: -68, elevation: 14 },
    // As the incline dumbbell press, the palms facing each other.
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.16, 0.1, 0.12] }, pole: [1, -1, -0.6] }, hand: NEUTRAL },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.1] }, pole: [1, -0.5, -0.5] }, hand: NEUTRAL },
    props: [...INCLINE_BENCH(), { kind: 'dumbbells' }],
  },

  Incline_Dumbbell_Bench_With_Palms_Facing_In: {
    camera: { azimuth: -68, elevation: 14 },
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.16, 0.1, 0.12] }, pole: [1, -1, -0.6] }, hand: NEUTRAL },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.1] }, pole: [1, -0.5, -0.5] }, hand: NEUTRAL },
    props: [...INCLINE_BENCH(), { kind: 'dumbbells' }],
  },

  Seated_Dumbbell_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // As the dumbbell shoulder press, on a bench with an upright back.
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

  Seated_Dumbbell_Curl: {
    camera: { azimuth: -62, elevation: 8 },
    // Sitting on the end of a flat bench, curling both dumbbells, palms up.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 6, abduct: 20 },
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 12, abduct: 14, bend: 135 },
      hand: { curl: 1, flex: 12 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  Preacher_Hammer_Dumbbell_Curl: {
    camera: { azimuth: -70, elevation: 8 },
    // As the preacher curl, a dumbbell in each hand, the palms facing each other.
    start: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 10 },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 115 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.36, -0.2], max: [0.18, 0.42, 0.15], look: 'pad', fit: 'under' },
      ...SEAT_POST(-0.02, 0.36),
      { kind: 'box', min: [-0.25, 0.682, 0.152], max: [0.25, 0.742, 0.352], look: 'pad', tilt: -45 },
      { kind: 'post', from: [0, 0, 0.5], to: [0, 0.7, 0.24], radius: 0.03 },
      { kind: 'dumbbells' },
    ],
  },
  'Seated_Dumbbell_Palms-Up_Wrist_Curl': {
    camera: { azimuth: -70, elevation: 20 },
    // Leaning forward on the end of a bench, the forearms on the thighs and the wrists past the knees, palms up.
    start: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: -45 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: 50 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'Seated_Dumbbell_Palms-Down_Wrist_Curl': {
    camera: { azimuth: -70, elevation: 20 },
    // As the palms-up wrist curl, palms down, lifting the backs of the hands.
    start: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, pronate: 170, flex: 45 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, pronate: 170, flex: -40 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },
  Alternate_Hammer_Curl: {
    camera: { azimuth: -62, elevation: 8 },
    // One arm at a time, palms facing in: the left curls up while the right hangs, then they swap.
    start: { arm: HANG, armR: { flex: 12, abduct: 4, bend: 135 }, hand: NEUTRAL },
    end: { arm: { flex: 12, abduct: 4, bend: 135 }, armR: HANG, hand: NEUTRAL },
    props: [{ kind: 'dumbbells' }],
  },

  Dumbbell_Alternate_Bicep_Curl: {
    camera: { azimuth: -62, elevation: 8 },
    // One arm at a time, palms up: the left curls up while the right hangs, then they swap.
    start: { arm: { abduct: 4 }, armR: { flex: 12, abduct: 4, bend: 138 }, hand: FIST, handR: { curl: 1, flex: 12 } },
    end: { arm: { flex: 12, abduct: 4, bend: 138 }, armR: { abduct: 4 }, hand: { curl: 1, flex: 12 }, handR: FIST },
    props: [{ kind: 'dumbbells' }],
  },

  Incline_Hammer_Curls: {
    camera: { azimuth: -70, elevation: 10 },
    // As the incline dumbbell curl, the palms facing in.
    start: { ...INCLINE_SEAT, arm: { flex: -45, abduct: 6 }, hand: NEUTRAL },
    end: { ...INCLINE_SEAT, arm: { flex: -45, abduct: 6, bend: 128 }, hand: NEUTRAL },
    props: [...INCLINE_BENCH(0.26), { kind: 'dumbbells' }],
  },

  Alternate_Incline_Dumbbell_Curl: {
    camera: { azimuth: -70, elevation: 10 },
    // As the incline dumbbell curl, one arm at a time.
    start: { ...INCLINE_SEAT, arm: { flex: -45, abduct: 6 }, armR: { flex: -45, abduct: 6, bend: 128 }, hand: FIST, handR: { curl: 1, flex: 10 } },
    end: { ...INCLINE_SEAT, arm: { flex: -45, abduct: 6, bend: 128 }, armR: { flex: -45, abduct: 6 }, hand: { curl: 1, flex: 10 }, handR: FIST },
    props: [...INCLINE_BENCH(0.26), { kind: 'dumbbells' }],
  },

  'Bent_Over_Two-Dumbbell_Row': {
    camera: { azimuth: -66, elevation: 8 },
    // As the bent-over barbell row, a dumbbell in each hand.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 6 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.25, 0.77, 0.02], pole: [0.4, 1, -0.6] },
      hand: OVERHAND,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'Bent_Over_Two-Dumbbell_Row_With_Palms_In': {
    camera: { azimuth: -66, elevation: 8 },
    // As the two-dumbbell row, the palms facing each other and the elbows close to the sides.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 4 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.21, 0.77, -0.02], pole: [0.2, 1, -0.8] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'Reverse_Grip_Bent-Over_Rows': {
    camera: { azimuth: -66, elevation: 8 },
    // As the bent-over barbell row, palms up, the bar pulled to the belly.
    start: {
      root: { pitch: 65, offset: [0, -0.07, -0.27] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 65, abduct: 4 },
      hand: FIST,
    },
    end: {
      root: { pitch: 65, offset: [0, -0.07, -0.27] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.2, 0.74, 0.08], pole: [0.2, 1, -0.8] },
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Pendlay_Row: {
    camera: { azimuth: -66, elevation: 8 },
    // Bent over until the back is level, the bar starting on the floor each time and pulled to
    // the lower chest.
    start: {
      root: { pitch: 85, offset: [0, -0.2, -0.36] },
      spine: { neck: -35, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.24, 0.24, 0.12], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 85, offset: [0, -0.2, -0.36] },
      spine: { neck: -35, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.25, 0.6, 0.12], pole: [0.4, 1, -0.6] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Seated_Barbell_Military_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // On a bench with an upright back, pressing the bar from the top of the chest to overhead.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.03, 0.15] }, pole: [0.3, -1, 0.4] },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      spine: { neck: -5 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.6, 0.02] }, pole: [0.5, -0.3, 0.3] },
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

  Dumbbell_Bench_Press_with_Neutral_Grip: {
    camera: { azimuth: -68, elevation: 18 },
    // As the dumbbell bench press, the palms facing each other and the elbows closer in.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.02, 0.56, 0.05] }, pole: [1, -1, 0] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.14, 0.06] }, pole: [1, -1, 0.3] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'Front_Two-Dumbbell_Raise': {
    camera: { azimuth: -62, elevation: 8 },
    // Both dumbbells raised together to shoulder height, palms down.
    start: { arm: { abduct: 3 }, hand: OVERHAND },
    end: { arm: { flex: 90, abduct: 15 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  Seated_Side_Lateral_Raise: {
    camera: { azimuth: -20, elevation: 6 },
    // As the lateral raise, sitting on the end of a flat bench.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { abduct: 18 },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { abduct: 85, flex: 8, bend: 12 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'Seated_Palm-Up_Barbell_Wrist_Curl': {
    camera: { azimuth: -70, elevation: 20 },
    // As the seated dumbbell wrist curl, with a barbell.
    start: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: -45 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: 50 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  'Seated_Palms-Down_Barbell_Wrist_Curl': {
    camera: { azimuth: -70, elevation: 20 },
    // As the seated palms-up barbell wrist curl, palms down.
    start: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, pronate: 170, flex: 45 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, pronate: 170, flex: -40 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Hollow_Body_Hold: {
    camera: { azimuth: -72, elevation: 14 },
    // Lying on the back with the arms overhead, then the shoulders and straight legs lifted a
    // little off the floor, the lower back pressed down.
    start: { root: { pitch: -90 }, arm: { flex: 170, abduct: 6 }, hand: { curl: 0.3 } },
    end: {
      root: { pitch: -90 },
      spine: { chest: 22, neck: 10 },
      leg: { flex: 28, foot: -30 },
      arm: { flex: 150, abduct: 6 },
      hand: { curl: 0.3 },
    },
  },
  Dumbbell_Bulgarian_Split_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // As the Bulgarian split squat, a dumbbell hanging in each hand.
    start: {
      root: { offset: [0, -0.02, 0] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: HANG,
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.3, 0.02] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: HANG,
      hand: NEUTRAL,
    },
    props: [{ kind: 'bench', from: -0.45, to: -0.95, top: 0.45, fit: 'under' }, { kind: 'dumbbells' }],
  },

  Barbell_Walking_Lunge: {
    camera: { azimuth: -72, elevation: 8 },
    // As the barbell lunge, stepping forward into each one.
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

  Front_Barbell_Squat: {
    camera: { azimuth: -55, elevation: 8 },
    // As the clean-grip front squat: the bar on the front of the shoulders, the torso upright.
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

  Front_Barbell_Squat_To_A_Bench: {
    camera: { azimuth: -55, elevation: 8 },
    // As the front squat, down until the hips touch a bench behind.
    start: {
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    end: {
      root: { pitch: 18, offset: [0, -0.38, -0.24] },
      spine: { lumbar: -4, neck: -5 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    props: [{ kind: 'barbell' }, { kind: 'bench', from: -0.16, to: -1.05, top: 0.43, fit: 'under' }],
  },

  Barbell_Squat_To_A_Bench: {
    camera: { azimuth: -62, elevation: 8 },
    // As the box squat, sitting back until the hips touch a bench.
    start: { leg: { ik: [0.18, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 40, offset: [0, -0.43, -0.22] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: [0.18, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }, { kind: 'bench', from: -0.2, to: -1.1, top: 0.43, fit: 'under' }],
  },

  Lying_Dumbbell_Tricep_Extension: {
    camera: { azimuth: -68, elevation: 18 },
    // As the lying triceps press, a dumbbell in each hand, palms facing in.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.06] }, pole: [0.2, 0.3, 1] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.16, -0.16] }, pole: [0.2, 1, 1] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'Lying_Close-Grip_Barbell_Triceps_Extension_Behind_The_Head': {
    camera: { azimuth: -68, elevation: 18 },
    // As the lying triceps press, the upper arms leaned back so the bar comes down behind the head.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.05, 0.54, -0.16] }, pole: [0.2, 0.3, 1] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.05, 0.1, -0.38] }, pole: [0.2, 1, 0.6] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Decline_Dumbbell_Bench_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // As the decline barbell bench press, a dumbbell in each hand.
    start: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.56, 0.08] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.15, 0.24, 0.1] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.15, 0.33, -0.885], max: [0.15, 0.39, 0.315], look: 'pad', tilt: 20, fit: 'under' },
      { kind: 'roller', at: 'shinFront' },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.5, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.2, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.21, 0, 0.45], to: [0.21, 0.75, 0.45], radius: 0.02 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.55], look: 'frame' },
      { kind: 'dumbbells' },
    ],
  },

  Decline_Dumbbell_Flyes: {
    camera: { azimuth: -35, elevation: 30 },
    // On the decline bench, the arms opening wide from straight up, the elbows a little bent.
    start: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0, 0.55, 0.12] }, pole: [1, 0, 0] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.5, -0.02, 0.1] }, pole: [0.2, -1, 0.3] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.15, 0.33, -0.885], max: [0.15, 0.39, 0.315], look: 'pad', tilt: 20, fit: 'under' },
      { kind: 'roller', at: 'shinFront' },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.5, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.2, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.21, 0, 0.45], to: [0.21, 0.75, 0.45], radius: 0.02 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.55], look: 'frame' },
      { kind: 'dumbbells' },
    ],
  },

  One_Arm_Dumbbell_Bench_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // As the dumbbell bench press with one dumbbell, in the right hand; the left rests on the belly.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { onHips: [0.05, 0.25, 0.12] }, pole: [1, -1, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.03] }, pole: [1, -1, 0] },
      hand: { curl: 0.3 },
      handR: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { onHips: [0.05, 0.25, 0.12] }, pole: [1, -1, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.16, 0.12, 0.05] }, pole: [1, -1, 0] },
      hand: { curl: 0.3 },
      handR: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells', side: 'R' },
    ],
  },

  'One-Arm_Flat_Bench_Dumbbell_Flye': {
    camera: { azimuth: -35, elevation: 30 },
    // As the dumbbell flye with one dumbbell, in the right hand; the left rests on the belly.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { onHips: [0.05, 0.25, 0.12] }, pole: [1, -1, 0] },
      armR: { ik: { from: 'shoulder', offset: [0, 0.55, 0.03] }, pole: [1, 0, 0] },
      hand: { curl: 0.3 },
      handR: NEUTRAL,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { onHips: [0.05, 0.25, 0.12] }, pole: [1, -1, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.5, -0.02, 0.03] }, pole: [0.2, -1, 0.3] },
      hand: { curl: 0.3 },
      handR: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells', side: 'R' },
    ],
  },

  'Dumbbell_One-Arm_Shoulder_Press': {
    camera: { azimuth: -50, elevation: 8 },
    // Standing, one dumbbell pressed from the shoulder to overhead; the other hand on the hip.
    start: {
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      armR: HANG,
      hand: FIST,
      handR: { curl: 0.3 },
    },
    end: {
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      armR: HANG,
      hand: FIST,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  Seated_Dumbbell_Inner_Biceps_Curl: {
    camera: { azimuth: -40, elevation: 8 },
    // As the seated dumbbell curl, the arms turned out so the dumbbells curl up wide of the shoulders.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 6, abduct: 22, twist: 30 },
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 10, abduct: 22, twist: 30, bend: 130 },
      hand: { curl: 1, flex: 12 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },
  Dumbbell_Incline_Row: {
    camera: { azimuth: -120, elevation: 20 },
    // Chest down on an incline bench, rowing both dumbbells up from hanging.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4 }, hand: NEUTRAL },
    end: { ...CHEST_PAD_STANCE, arm: { ik: { from: 'shoulder', offset: [0.1, -0.177, -0.177] }, pole: [0.3, 1, -1] }, hand: NEUTRAL },
    props: [...CHEST_PAD, { kind: 'dumbbells' }],
  },

  Dumbbell_Prone_Incline_Curl: {
    camera: { azimuth: -110, elevation: 15 },
    // Chest down on an incline bench, the arms hanging straight down, curling the dumbbells up.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4 }, hand: FIST },
    end: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4, bend: 125 }, hand: { curl: 1, flex: 10 } },
    props: [...CHEST_PAD, { kind: 'dumbbells' }],
  },

  'Seated_Bent-Over_Rear_Delt_Raise': {
    camera: { azimuth: -150, elevation: 22 },
    // Sitting on the end of a bench, the chest down over the thighs, raising the dumbbells out to the sides.
    start: {
      root: { pitch: 55, offset: [0, -0.322, 0.02] },
      spine: { chest: 10, neck: -20 },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 60, abduct: 8, bend: 10 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 55, offset: [0, -0.322, 0.02] },
      spine: { chest: 10, neck: -20 },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 25, abduct: 80, bend: 15 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'Seated_Bent-Over_Two-Arm_Dumbbell_Triceps_Extension': {
    camera: { azimuth: -80, elevation: 10 },
    // Sitting on the end of a bench, leaning forward, the upper arms along the torso: the
    // forearms straighten back from hanging down.
    start: {
      root: { pitch: 50, offset: [0, -0.322, 0.02] },
      spine: { neck: -20 },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: -22, abduct: 14, bend: 90 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 50, offset: [0, -0.322, 0.02] },
      spine: { neck: -20 },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: -22, abduct: 14, bend: 3 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  Seated_Triceps_Press: {
    camera: { azimuth: -70, elevation: 6 },
    // Sitting on a bench with an upright back, one dumbbell held overhead in both hands, lowered
    // behind the head and pressed back up.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 172, abduct: 1, bend: 3 },
      hand: { curl: 0.8, pronate: 170 },
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 165, abduct: 1, bend: 125 },
      hand: { curl: 0.8, pronate: 170 },
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.2, -0.15], look: 'pad', fit: 'behind' },
      { kind: 'post', from: [0, 0.46, -0.22], to: [0, 0.2, -0.22], radius: 0.025 },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'dumbbell' },
    ],
  },

  'Dumbbell_One-Arm_Triceps_Extension': {
    camera: { azimuth: -70, elevation: 6 },
    // Standing, one dumbbell straight overhead, lowered behind the head by bending the elbow.
    start: { arm: { flex: 172, abduct: 4, bend: 3 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    end: { arm: { flex: 168, abduct: 4, bend: 125 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  'Rope_Straight-Arm_Pulldown': {
    camera: { azimuth: -66, elevation: 8 },
    // As the straight-arm pulldown, holding the ends of a rope.
    start: {
      root: { pitch: 30, offset: [0, -0.03, -0.1] },
      spine: { neck: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.12, 1.5, 0.62], pole: [0.4, -1, 0] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 30, offset: [0, -0.03, -0.1] },
      spine: { neck: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.2, 0.76, 0.2], pole: [0.3, 0, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'cable', from: [0, 2.2, 0.95], rope: true }, COLUMN(1)],
  },

  'Cable_Hammer_Curls_-_Rope_Attachment': {
    camera: { azimuth: -62, elevation: 8 },
    // Facing a low pulley, curling the rope's ends up, palms facing each other.
    start: { arm: { flex: 4, abduct: 3 }, hand: NEUTRAL },
    end: { arm: { flex: 14, abduct: 3, bend: 132 }, hand: NEUTRAL },
    props: [{ kind: 'cable', from: [0, 0.2, 0.55], rope: true }, COLUMN(0.6, 2)],
  },

  Reverse_Cable_Curl: {
    camera: { azimuth: -62, elevation: 8 },
    // Facing a low pulley, curling a short bar up with the palms down.
    start: { arm: { flex: 9, abduct: 4 }, hand: OVERHAND },
    end: { arm: { flex: 14, abduct: 4, bend: 130 }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 0.5 }, { kind: 'cable', from: [0, 0.2, 0.55] }, COLUMN(0.6, 2)],
  },

  'Seated_One-arm_Cable_Pulley_Rows': {
    camera: { azimuth: -72, elevation: 10 },
    // As the seated cable row, one hand on a single handle; the other rests on the thigh.
    start: {
      root: { pitch: 6, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.04, 0.74, 0.64], pole: [0.3, -1, -0.3] },
      armR: { ik: [0.16, 0.5, 0.35], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
      handR: { flat: true },
    },
    end: {
      root: { pitch: -6, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.12, 0.72, 0.16], pole: [0.2, -0.4, -1] },
      armR: { ik: [0.16, 0.5, 0.35], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
      handR: { flat: true },
    },
    props: [
      { kind: 'box', min: [-0.17, 0.26, -0.35], max: [0.17, 0.31, 0.3], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.26, -0.1], radius: 0.03 },
      { kind: 'box', min: [-0.22, 0.1, 0.86], max: [0.22, 0.58, 0.9], look: 'frame', fit: 'front' },
      { kind: 'box', min: [-0.12, 0, 0.95], max: [0.12, 1.3, 1.1], look: 'frame' },
      { kind: 'cable', from: [0, 0.45, 0.94], side: 'L' },
    ],
  },

  Low_Cable_Crossover: {
    camera: { azimuth: -20, elevation: 10 },
    // A low pulley on each side: the arms sweep up and in from low at the sides to together in
    // front of the chest.
    start: {
      root: { pitch: 8 },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.62, 0.8, 0.12], pole: [0, -1, -0.4] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 8 },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.12, 1.28, 0.55], pole: [1, -0.6, -0.2] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'cable', from: [0.95, 0.2, -0.2], side: 'L' },
      { kind: 'cable', from: [-0.95, 0.2, -0.2], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.27], max: [1.12, 2.15, -0.13], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.27], max: [-0.98, 2.15, -0.13], look: 'frame' },
    ],
  },

  Barbell_Seated_Calf_Raise: {
    camera: { azimuth: -70, elevation: 8 },
    // On a bench, the balls of the feet on a block, a barbell held across the knees: the heels
    // down below the block, then up on the toes.
    start: {
      root: { offset: [0, -0.322, 0] },
      ground: false,
      leg: { ik: [0.12, 0.16, 0.437], pole: [0, 1, 0.3], foot: 25 },
      arm: { ik: [0.24, 0.66, 0.4], pole: [0.3, -0.5, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, -0.322, 0] },
      ground: false,
      leg: { ik: [0.12, 0.321, 0.522], pole: [0, 1, 0.3], foot: -40 },
      arm: { ik: [0.24, 0.76, 0.36], pole: [0.3, -0.5, -1] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'bench', from: 0.2, to: -0.95, top: 0.43, fit: 'under' },
      { kind: 'box', min: [-0.3, 0, 0.565], max: [0.3, 0.145, 0.75], look: 'step' },
      { kind: 'barbell' },
    ],
  },
  'Close-Grip_Dumbbell_Press': {
    camera: { azimuth: -68, elevation: 18 },
    // On a flat bench, the two dumbbells pressed together over the chest, palms facing in.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.05, 0.56, 0.08] }, pole: [1, -1, 0] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.05, 0.22, 0.12] }, pole: [0.4, -1, 0.6] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  Cross_Body_Hammer_Curl: {
    camera: { azimuth: -30, elevation: 8 },
    // Palms facing in, each dumbbell curled up across the body toward the other shoulder, one arm at a time.
    start: { arm: HANG, armR: HANG, hand: NEUTRAL },
    end: { arm: { flex: 25, abduct: -18, twist: -25, bend: 130 }, armR: HANG, hand: NEUTRAL },
    props: [{ kind: 'dumbbells' }],
  },

  Drag_Curl: {
    camera: { azimuth: -75, elevation: 8 },
    // The bar dragged up the front of the body, the elbows drawing back instead of forward.
    start: { arm: { abduct: 6 }, hand: FIST },
    end: { arm: { flex: -34, abduct: 10, bend: 110 }, hand: { curl: 1, flex: 10 } },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  'Close-Grip_Standing_Barbell_Curl': {
    camera: { azimuth: -62, elevation: 8 },
    // As the barbell curl, the hands closer than shoulder-width.
    start: { arm: { abduct: 1 }, hand: FIST },
    end: { arm: { flex: 14, abduct: 1, bend: 135 }, hand: { curl: 1, flex: 10 } },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  Reverse_Barbell_Preacher_Curls: {
    camera: { azimuth: -70, elevation: 8 },
    // As the preacher curl, palms down.
    start: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 10 },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 115 },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.36, -0.2], max: [0.18, 0.42, 0.15], look: 'pad', fit: 'under' },
      ...SEAT_POST(-0.02, 0.36),
      { kind: 'box', min: [-0.25, 0.682, 0.152], max: [0.25, 0.742, 0.352], look: 'pad', tilt: -45 },
      { kind: 'post', from: [0, 0, 0.5], to: [0, 0.7, 0.24], radius: 0.03 },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  One_Arm_Dumbbell_Preacher_Curl: {
    camera: { azimuth: -70, elevation: 8 },
    // As the preacher curl, one dumbbell in the left hand; the right arm rests on the pad's edge.
    start: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 10 },
      armR: { flex: 75, bend: 25 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    end: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 115 },
      armR: { flex: 75, bend: 25 },
      hand: { curl: 1, flex: 10 },
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.18, 0.36, -0.2], max: [0.18, 0.42, 0.15], look: 'pad', fit: 'under' },
      ...SEAT_POST(-0.02, 0.36),
      { kind: 'box', min: [-0.25, 0.682, 0.152], max: [0.25, 0.742, 0.352], look: 'pad', tilt: -45 },
      { kind: 'post', from: [0, 0, 0.5], to: [0, 0.7, 0.24], radius: 0.03 },
      { kind: 'dumbbells', side: 'L' },
    ],
  },

  Cable_Preacher_Curl: {
    camera: { azimuth: -70, elevation: 8 },
    // As the preacher curl, a short bar on a cable from a low pulley in front of the pad.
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
      { kind: 'handle', length: 0.45 },
      { kind: 'cable', from: [0, 0.2, 0.85] },
      COLUMN(0.9, 1.4),
    ],
  },

  Overhead_Cable_Curl: {
    camera: { azimuth: -15, elevation: 6 },
    // Between two high pulleys, the arms out to the sides at shoulder height, curling the
    // handles toward the ears.
    start: { arm: { abduct: 88, flex: 6, bend: 8 }, hand: FIST },
    end: { arm: { abduct: 88, flex: 6, bend: 120 }, hand: { curl: 1, flex: 10 } },
    props: [
      { kind: 'cable', from: [0.95, 1.55, 0.05], side: 'L' },
      { kind: 'cable', from: [-0.95, 1.55, 0.05], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.02], max: [1.12, 2.15, 0.12], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.02], max: [-0.98, 2.15, 0.12], look: 'frame' },
    ],
  },

  Lying_Supine_Dumbbell_Curl: {
    camera: { azimuth: -68, elevation: 18 },
    // Lying on a flat bench, the arms hanging straight down beside it, curling the dumbbells up.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { flex: -80, abduct: 12 },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { flex: -80, abduct: 12, bend: 125 },
      hand: { curl: 1, flex: 10 },
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  Lying_High_Bench_Barbell_Curl: {
    camera: { azimuth: -80, elevation: 12 },
    // Face down on a high bench, the arms hanging straight down off its end, curling the bar up.
    start: {
      root: { pitch: 90, offset: [0, -0.03, -0.45] },
      ground: false,
      spine: { neck: -25 },
      arm: { flex: 90, abduct: 5 },
      hand: FIST,
    },
    end: {
      root: { pitch: 90, offset: [0, -0.03, -0.45] },
      ground: false,
      spine: { neck: -25 },
      arm: { flex: 90, abduct: 5, bend: 108 },
      hand: { curl: 1, flex: 10 },
    },
    props: [
      { kind: 'box', min: [-0.18, 0.65, -1.4], max: [0.18, 0.71, 0.05], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.66, -0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -1.2], to: [0, 0.66, -1.2], radius: 0.03 },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Cable_Chest_Press: {
    camera: { azimuth: -40, elevation: 10 },
    // Standing in a split stance between two pulleys at chest height behind, pressing the
    // handles forward until the arms are straight.
    start: {
      root: { pitch: 10 },
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, -0.04, 0.12] }, pole: [1, -0.5, -0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10 },
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.06, 0.58] }, pole: [1, -0.5, 0] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'cable', from: [0.75, 1.3, -0.6], side: 'L' },
      { kind: 'cable', from: [-0.75, 1.3, -0.6], side: 'R' },
      { kind: 'box', min: [0.78, 0, -0.67], max: [0.92, 2.15, -0.53], look: 'frame' },
      { kind: 'box', min: [-0.92, 0, -0.67], max: [-0.78, 2.15, -0.53], look: 'frame' },
    ],
  },

  Flat_Bench_Cable_Flyes: {
    camera: { azimuth: -35, elevation: 30 },
    // As the dumbbell flye, the handles on cables from low pulleys beside the bench.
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
      { kind: 'cable', from: [0.9, 0.2, -0.55], side: 'L' },
      { kind: 'cable', from: [-0.9, 0.2, -0.55], side: 'R' },
      { kind: 'box', min: [0.93, 0, -0.62], max: [1.07, 2.15, -0.48], look: 'frame' },
      { kind: 'box', min: [-1.07, 0, -0.62], max: [-0.93, 2.15, -0.48], look: 'frame' },
    ],
  },

  Front_Cable_Raise: {
    camera: { azimuth: -62, elevation: 8 },
    // Back to a low pulley, the cable between the legs: a straight bar raised in front to shoulder height.
    start: { arm: { flex: 10, abduct: 3 }, hand: OVERHAND },
    end: { arm: { flex: 90, abduct: 3 }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 0.5 }, { kind: 'cable', from: [0, 0.2, -0.5] }, COLUMN(-0.68, 2)],
  },

  Rocking_Standing_Calf_Raise: {
    camera: { azimuth: -72, elevation: 6 },
    // On flat ground, rocking back on the heels with the toes lifted, then forward up onto the toes.
    start: { root: { offset: [0, 0, 0.02] }, leg: { foot: 25 }, arm: HANG },
    end: { root: { offset: [0, 0.1, 0.06] }, leg: { foot: -35 }, arm: HANG },
  },
  Dumbbell_Lying_Rear_Lateral_Raise: {
    camera: { azimuth: -150, elevation: 25 },
    // Face down on a flat bench, the arms hanging straight down beside it, raised out to the sides.
    start: {
      root: { pitch: 90, offset: [0, -0.31, -0.3] },
      ground: false,
      spine: { neck: -15 },
      arm: { flex: 90, abduct: 6, bend: 10 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 90, offset: [0, -0.31, -0.3] },
      ground: false,
      spine: { neck: -15 },
      arm: { flex: 15, abduct: 82, bend: 15 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.16, 0.37, -1.35], max: [0.16, 0.43, 0.15], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.05], to: [0, 0.38, -0.05], radius: 0.03 },
      { kind: 'post', from: [0, 0, -1.15], to: [0, 0.38, -1.15], radius: 0.03 },
      { kind: 'dumbbells' },
    ],
  },

  Lying_Rear_Delt_Raise: {
    camera: { azimuth: -150, elevation: 25 },
    // As the lying rear lateral raise, the elbows bent a little more.
    start: {
      root: { pitch: 90, offset: [0, -0.31, -0.3] },
      ground: false,
      spine: { neck: -15 },
      arm: { flex: 90, abduct: 6, bend: 20 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 90, offset: [0, -0.31, -0.3] },
      ground: false,
      spine: { neck: -15 },
      arm: { flex: 20, abduct: 80, bend: 30 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.16, 0.37, -1.35], max: [0.16, 0.43, 0.15], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.05], to: [0, 0.38, -0.05], radius: 0.03 },
      { kind: 'post', from: [0, 0, -1.15], to: [0, 0.38, -1.15], radius: 0.03 },
      { kind: 'dumbbells' },
    ],
  },

  'Lying_One-Arm_Lateral_Raise': {
    camera: { azimuth: 0, elevation: 25 },
    // Lying on the right side along a bench, the head on the right arm: the top arm raised from
    // the thigh to straight up.
    start: {
      root: { roll: 90, offset: [0, -0.16, 0] },
      ground: false,
      arm: { flex: 8, abduct: 2, bend: 10 },
      armR: { flex: 175 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { roll: 90, offset: [0, -0.16, 0] },
      ground: false,
      arm: { flex: 8, abduct: 88, bend: 10 },
      armR: { flex: 175 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.75, 0.4, -0.18], max: [0.9, 0.46, 0.18], look: 'pad' },
      { kind: 'post', from: [-0.55, 0, 0], to: [-0.55, 0.41, 0], radius: 0.03 },
      { kind: 'post', from: [0.7, 0, 0], to: [0.7, 0.41, 0], radius: 0.03 },
      { kind: 'dumbbells', side: 'L' },
    ],
  },

  Cable_Internal_Rotation: {
    camera: { azimuth: -10, elevation: 28 },
    // Right side to a pulley at elbow height; the right forearm turns in across the belly, the elbow at the side.
    start: { arm: HANG, armR: { abduct: 5, bend: 90, twist: 45 }, hand: { curl: 0.3 }, handR: NEUTRAL },
    end: { arm: HANG, armR: { abduct: 5, bend: 90, twist: -50 }, hand: { curl: 0.3 }, handR: NEUTRAL },
    props: [{ kind: 'cable', from: [-0.7, 1.05, 0.25], side: 'R' }, COLUMN(0.18, 2, -0.84)],
  },

  Seated_Cable_Shoulder_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // On a bench with an upright back between two low pulleys, pressing the handles from the
    // shoulders to overhead.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' },
      { kind: 'post', from: [0, 0.46, -0.22], to: [0, 0.2, -0.22], radius: 0.025 },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'cable', from: [0.75, 0.2, -0.1], side: 'L' },
      { kind: 'cable', from: [-0.75, 0.2, -0.1], side: 'R' },
      { kind: 'box', min: [0.78, 0, -0.17], max: [0.92, 2.15, -0.03], look: 'frame' },
      { kind: 'box', min: [-0.92, 0, -0.17], max: [-0.78, 2.15, -0.03], look: 'frame' },
    ],
  },

  Incline_Barbell_Triceps_Extension: {
    camera: { azimuth: -68, elevation: 14 },
    // On the incline bench, the bar straight up over the shoulders, lowered toward the forehead
    // by bending the elbows.
    start: { ...INCLINE_SEAT, arm: { flex: 140, abduct: 4, bend: 3 }, hand: OVERHAND },
    end: { ...INCLINE_SEAT, arm: { flex: 150, abduct: 4, bend: 115 }, hand: OVERHAND },
    props: [...INCLINE_BENCH(), { kind: 'barbell', plates: 'small' }],
  },

  Cable_Seated_Lateral_Raise: {
    camera: { azimuth: -20, elevation: 6 },
    // Sitting on a bench between two low pulleys, each hand holding the handle on its own side (the
    // far one's crossed through the lap), raised out to the sides.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { abduct: 12, flex: 8 },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { abduct: 85, flex: 8, bend: 12 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'cable', from: [0.75, 0.2, 0.05], side: 'L' },
      { kind: 'cable', from: [-0.75, 0.2, 0.05], side: 'R' },
      { kind: 'box', min: [0.78, 0, -0.02], max: [0.92, 2.15, 0.12], look: 'frame' },
      { kind: 'box', min: [-0.92, 0, -0.02], max: [-0.78, 2.15, 0.12], look: 'frame' },
    ],
  },
  Incline_Inner_Biceps_Curl: {
    camera: { azimuth: -55, elevation: 10 },
    // As the incline dumbbell curl, the arms turned out so the dumbbells curl up wide of the shoulders.
    start: { ...INCLINE_SEAT, arm: { flex: -40, abduct: 22, twist: 30 }, hand: FIST },
    end: { ...INCLINE_SEAT, arm: { flex: -40, abduct: 22, twist: 30, bend: 125 }, hand: { curl: 1, flex: 10 } },
    props: [...INCLINE_BENCH(0.26), { kind: 'dumbbells' }],
  },

  High_Cable_Curls: {
    camera: { azimuth: -15, elevation: 6 },
    // As the overhead cable curl: between two high pulleys, the arms out at shoulder height.
    start: { arm: { abduct: 88, flex: 6, bend: 8 }, hand: FIST },
    end: { arm: { abduct: 88, flex: 6, bend: 120 }, hand: { curl: 1, flex: 10 } },
    props: [
      { kind: 'cable', from: [0.95, 1.55, 0.05], side: 'L' },
      { kind: 'cable', from: [-0.95, 1.55, 0.05], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.02], max: [1.12, 2.15, 0.12], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.02], max: [-0.98, 2.15, 0.12], look: 'frame' },
    ],
  },

  Elevated_Cable_Rows: {
    camera: { azimuth: -72, elevation: 10 },
    // As the seated cable row, on a raised seat.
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

  'Cable_Rope_Rear-Delt_Rows': {
    camera: { azimuth: -55, elevation: 10 },
    // Facing a pulley at chest height, the rope pulled to the face with the elbows high and wide.
    start: {
      root: { pitch: -4 },
      leg: { ik: [0.12, 0.076, 0.1], pole: [0, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.08, -0.05, 0.55] }, pole: [1, 0, 0] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -4 },
      leg: { ik: [0.12, 0.076, 0.1], pole: [0, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.02, 0.18] }, pole: [1, 0.2, -0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'cable', from: [0, 1.35, 1.1], rope: true }, COLUMN(1.15)],
  },

  Low_Pulley_Row_To_Neck: {
    camera: { azimuth: -72, elevation: 10 },
    // Sitting at a low pulley as in the cable row, the bar pulled up to the neck, elbows out.
    start: {
      root: { pitch: 6, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.22, 0.74, 0.64], pole: [0.5, -1, -0.3] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -4, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.05, 0.2] }, pole: [1, 0.2, -0.5] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.17, 0.26, -0.35], max: [0.17, 0.31, 0.3], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.26, -0.1], radius: 0.03 },
      { kind: 'box', min: [-0.22, 0.1, 0.86], max: [0.22, 0.58, 0.9], look: 'frame', fit: 'front' },
      { kind: 'box', min: [-0.12, 0, 0.95], max: [0.12, 1.3, 1.1], look: 'frame' },
      { kind: 'cable', from: [0, 0.45, 0.94] },
      { kind: 'handle', length: 0.6 },
    ],
  },

  Cable_One_Arm_Tricep_Extension: {
    camera: { azimuth: -64, elevation: 8 },
    // As the triceps pushdown, one hand on a single handle; the other rests on the hip.
    start: { root: { pitch: 6 }, arm: { flex: 6, bend: 105, abduct: 3 }, armR: HANG, hand: OVERHAND, handR: { curl: 0.3 } },
    end: { root: { pitch: 6 }, arm: { flex: 8, bend: 4, abduct: 3 }, armR: HANG, hand: OVERHAND, handR: { curl: 0.3 } },
    props: [
      { kind: 'cable', from: [0.05, 2.05, 0.5], side: 'L' },
      { kind: 'box', min: [-0.15, 0, 0.53], max: [0.15, 2.15, 0.66], look: 'frame' },
    ],
  },

  Low_Cable_Triceps_Extension: {
    camera: { azimuth: -75, elevation: 6 },
    // Back to a low pulley, the rope up behind the head: the forearms straighten up overhead.
    start: {
      root: { pitch: 6 },
      leg: { ik: [0.1, 0.076, 0.2], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { flex: 160, abduct: 8, bend: 135 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 6 },
      leg: { ik: [0.1, 0.076, 0.2], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { flex: 168, abduct: 8, bend: 5 },
      hand: NEUTRAL,
    },
    props: [{ kind: 'cable', from: [0, 0.2, -0.6], rope: true }, COLUMN(-0.78, 2)],
  },

  Kneeling_Cable_Triceps_Extension: {
    camera: { azimuth: -75, elevation: 8 },
    // Kneeling with the back to a high pulley, leaning forward, the rope over the head: the
    // forearms straighten forward.
    start: {
      ...KNEEL(30),
      arm: { flex: 150, abduct: 8, bend: 130 },
      hand: NEUTRAL,
    },
    end: {
      ...KNEEL(30),
      arm: { flex: 140, abduct: 8, bend: 5 },
      hand: NEUTRAL,
    },
    props: [{ kind: 'cable', from: [0, 1.3, -0.7], rope: true }, COLUMN(-0.88, 2)],
  },

  Cable_Wrist_Curl: {
    camera: { azimuth: -70, elevation: 20 },
    // As the seated wrist curl, a short bar on a cable from a low pulley in front.
    start: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: -45 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: 50 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'handle', length: 0.45 },
      { kind: 'cable', from: [0, 0.2, 0.85] },
      COLUMN(0.9, 1.4),
    ],
  },

  'Seated_Two-Arm_Palms-Up_Low-Pulley_Wrist_Curl': {
    camera: { azimuth: -70, elevation: 20 },
    start: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: -45 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: 50 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'handle', length: 0.45 },
      { kind: 'cable', from: [0, 0.2, 0.85] },
      COLUMN(0.9, 1.4),
    ],
  },

  'One-Arm_Side_Laterals': {
    camera: { azimuth: -20, elevation: 6 },
    // One dumbbell raised out to the side to shoulder height; the other hand holds the hip.
    start: { arm: { abduct: 6 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    end: { arm: { abduct: 85, flex: 8, bend: 12 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  'Dumbbell_One-Arm_Upright_Row': {
    camera: { azimuth: -50, elevation: 8 },
    // One dumbbell pulled straight up the front of the body to the chest, the elbow leading high.
    start: { arm: { flex: 8, abduct: 1 }, armR: HANG, hand: OVERHAND, handR: { curl: 0.3 } },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.06, -0.06, 0.21] }, pole: [1, 0.8, -0.3] }, armR: HANG, hand: OVERHAND, handR: { curl: 0.3 } },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  Alternating_Deltoid_Raise: {
    camera: { azimuth: -40, elevation: 6 },
    // One arm raised to the front while the other is raised to the side, then they swap.
    start: { arm: { flex: 90, abduct: 4 }, armR: { abduct: 85, flex: 8, bend: 10 }, hand: OVERHAND, handR: NEUTRAL },
    end: { arm: { abduct: 85, flex: 8, bend: 10 }, armR: { flex: 90, abduct: 4 }, hand: NEUTRAL, handR: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  Incline_Cable_Chest_Press: {
    camera: { azimuth: -68, elevation: 14 },
    // As the incline dumbbell press, the handles on cables from low pulleys behind the bench.
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.2, 0.1, 0.1] }, pole: [1, -1, -0.3] }, hand: FIST },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.05, 0.56, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    props: [
      ...INCLINE_BENCH(),
      { kind: 'cable', from: [0.8, 0.2, -0.6], side: 'L' },
      { kind: 'cable', from: [-0.8, 0.2, -0.6], side: 'R' },
      { kind: 'box', min: [0.83, 0, -0.67], max: [0.97, 2.15, -0.53], look: 'frame' },
      { kind: 'box', min: [-0.97, 0, -0.67], max: [-0.83, 2.15, -0.53], look: 'frame' },
    ],
  },

  Incline_Cable_Flye: {
    camera: { azimuth: -40, elevation: 25 },
    // On the incline bench between two low pulleys, the arms opening wide from together overhead.
    start: { ...INCLINE_SEAT, arm: { flex: 130, abduct: 5, bend: 10 }, hand: NEUTRAL },
    end: { ...INCLINE_SEAT, arm: { flex: 70, abduct: 80, bend: 15 }, hand: NEUTRAL },
    props: [
      ...INCLINE_BENCH(),
      { kind: 'cable', from: [0.8, 0.2, -0.3], side: 'L' },
      { kind: 'cable', from: [-0.8, 0.2, -0.3], side: 'R' },
      { kind: 'box', min: [0.83, 0, -0.37], max: [0.97, 2.15, -0.23], look: 'frame' },
      { kind: 'box', min: [-0.97, 0, -0.37], max: [-0.83, 2.15, -0.23], look: 'frame' },
    ],
  },
  Seal_Row: {
    camera: { azimuth: -80, elevation: 12 },
    // Face down on a high bench, the arms hanging straight down off its sides: the bar rowed up
    // to the underside of the bench.
    start: {
      root: { pitch: 90, offset: [0, -0.03, -0.45] },
      ground: false,
      spine: { neck: -25 },
      arm: { flex: 90, abduct: 8 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 90, offset: [0, -0.03, -0.45] },
      ground: false,
      spine: { neck: -25 },
      arm: { ik: [0.26, 0.6, 0.0], pole: [0.4, 1, -0.6] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.65, -1.4], max: [0.18, 0.71, 0.05], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.66, -0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -1.2], to: [0, 0.66, -1.2], radius: 0.03 },
      { kind: 'barbell' },
    ],
  },

  Barbell_Rear_Delt_Row: {
    camera: { azimuth: -66, elevation: 8 },
    // As the bent-over row, a wide grip pulled to the upper chest with the elbows out.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 18 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.34, 0.86, 0.24], pole: [1, 1, -0.3] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Incline_Bench_Pull: {
    camera: { azimuth: -120, elevation: 20 },
    // Chest down on an incline bench, a barbell rowed up from hanging.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 7 }, hand: OVERHAND },
    end: { ...CHEST_PAD_STANCE, arm: { ik: { from: 'shoulder', offset: [0.12, -0.3, -0.05] }, pole: [0.5, 1, -1] }, hand: OVERHAND },
    props: [...CHEST_PAD, { kind: 'barbell', plates: 'small' }],
  },

  'Lying_Close-Grip_Barbell_Triceps_Press_To_Chin': {
    camera: { azimuth: -68, elevation: 18 },
    // As the lying triceps press, the bar lowered to the chin.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.1] }, pole: [0.2, 0.3, 1] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.24, 0.0] }, pole: [0.2, 1, 1] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Reverse_Triceps_Bench_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // As the bench press with the palms turned toward the face, the elbows kept in.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.06] }, pole: [0.4, -1, 0.5] },
      hand: { curl: 1, pronate: 0 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.19, 0.14] }, pole: [0.3, -1, 0.8] },
      hand: { curl: 1, pronate: 0 },
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  One_Arm_Floor_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // Lying on the floor, the knees bent: one dumbbell pressed up until the arm is straight,
    // lowered until the upper arm meets the floor.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.02, 0.56, 0.05] }, pole: [1, -1, 0] },
      armR: { abduct: 25 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.2, 0.2, 0.04] }, pole: [1, -1, 0] },
      armR: { abduct: 25 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  'Bent-Arm_Dumbbell_Pullover': {
    camera: { azimuth: -70, elevation: 18 },
    // On a flat bench, one dumbbell held in both hands with the elbows bent: from behind the head
    // up over the chest.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, 0.05, -0.42] }, pole: [1, 1, 0] },
      hand: { curl: 0.8, pronate: 170 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, 0.42, 0.1] }, pole: [1, 0.3, -0.5] },
      hand: { curl: 0.8, pronate: 170 },
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbell' },
    ],
  },

  'Bent-Arm_Barbell_Pullover': {
    camera: { azimuth: -70, elevation: 18 },
    // As the bent-arm dumbbell pullover, with a barbell.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.05, -0.42] }, pole: [1, 1, 0] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.42, 0.1] }, pole: [1, 0.3, -0.5] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Decline_Dumbbell_Triceps_Extension: {
    camera: { azimuth: -68, elevation: 18 },
    // On the decline bench, the dumbbells straight up over the shoulders, lowered beside the head
    // by bending the elbows.
    start: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.12] }, pole: [0.2, 0.3, 1] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.2, -0.12] }, pole: [0.2, 1, 1] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.15, 0.33, -0.885], max: [0.15, 0.39, 0.315], look: 'pad', tilt: 20, fit: 'under' },
      { kind: 'roller', at: 'shinFront' },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.5, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.2, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.21, 0, 0.45], to: [0.21, 0.75, 0.45], radius: 0.02 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.55], look: 'frame' },
      { kind: 'dumbbells' },
    ],
  },

  Decline_EZ_Bar_Triceps_Extension: {
    camera: { azimuth: -68, elevation: 18 },
    // As the decline dumbbell triceps extension, with a bar.
    start: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.12] }, pole: [0.2, 0.3, 1] },
      hand: FIST,
    },
    end: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.2, -0.12] }, pole: [0.2, 1, 1] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.15, 0.33, -0.885], max: [0.15, 0.39, 0.315], look: 'pad', tilt: 20, fit: 'under' },
      { kind: 'roller', at: 'shinFront' },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.5, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.2, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.21, 0, 0.45], to: [0.21, 0.75, 0.45], radius: 0.02 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.55], look: 'frame' },
      { kind: 'barbell', plates: 'small' },
    ],
  },
  Lying_Cable_Curl: {
    camera: { azimuth: -72, elevation: 16 },
    // Lying on the back, the feet toward a low pulley, the bar curled up from the thighs to the chest.
    start: {
      root: { pitch: -90 },
      arm: { flex: 10, abduct: 4 },
      hand: FIST,
    },
    end: {
      root: { pitch: -90 },
      arm: { flex: 10, abduct: 4, bend: 130 },
      hand: { curl: 1, flex: 10 },
    },
    props: [{ kind: 'handle', length: 0.5 }, { kind: 'cable', from: [0, 0.2, 1.35] }, COLUMN(1.4, 1.2)],
  },

  Cable_Lying_Triceps_Extension: {
    camera: { azimuth: -68, elevation: 18 },
    // As the lying triceps press, the bar on a cable from a low pulley behind the head.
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
      { kind: 'handle', length: 0.4 },
      { kind: 'cable', from: [0, 0.3, -1.6] },
      COLUMN(-1.78, 1.4),
    ],
  },

  Kneeling_High_Pulley_Row: {
    camera: { azimuth: -70, elevation: 8 },
    // Kneeling upright facing a high pulley, the bar pulled down to the chest, elbows back.
    start: {
      ...KNEEL(0),
      arm: { ik: [0.25, 1.55, 0.5], pole: [0.6, -1, -0.4] },
      hand: OVERHAND,
    },
    end: {
      ...KNEEL(0),
      arm: { ik: { from: 'shoulder', offset: [0.08, -0.1, 0.18] }, pole: [0.5, -1, -0.8] },
      hand: OVERHAND,
    },
    props: [{ kind: 'handle', length: 0.6 }, { kind: 'cable', from: [0, 2.2, 0.85] }, COLUMN(0.9)],
  },

  'Kneeling_Single-Arm_High_Pulley_Row': {
    camera: { azimuth: -70, elevation: 8 },
    // As the kneeling high pulley row, one hand on a single handle.
    start: {
      ...KNEEL(0),
      arm: { ik: [0.12, 1.55, 0.5], pole: [0.6, -1, -0.4] },
      armR: HANG,
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      ...KNEEL(0),
      arm: { ik: { from: 'shoulder', offset: [0.04, -0.12, 0.16] }, pole: [0.3, -1, -0.8] },
      armR: HANG,
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'cable', from: [0, 2.2, 0.85], side: 'L' }, COLUMN(0.9)],
  },

  Cable_Shoulder_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // Standing between two low pulleys, pressing the handles from the shoulders to overhead.
    start: { arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] }, hand: OVERHAND },
    end: { arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, hand: OVERHAND },
    props: [
      { kind: 'cable', from: [0.75, 0.2, -0.1], side: 'L' },
      { kind: 'cable', from: [-0.75, 0.2, -0.1], side: 'R' },
      { kind: 'box', min: [0.78, 0, -0.17], max: [0.92, 2.15, -0.03], look: 'frame' },
      { kind: 'box', min: [-0.92, 0, -0.17], max: [-0.78, 2.15, -0.03], look: 'frame' },
    ],
  },

  Alternating_Cable_Shoulder_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // As the cable shoulder press, one arm pressing up while the other comes down.
    start: {
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: OVERHAND,
    },
    end: {
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'cable', from: [0.75, 0.2, -0.1], side: 'L' },
      { kind: 'cable', from: [-0.75, 0.2, -0.1], side: 'R' },
      { kind: 'box', min: [0.78, 0, -0.17], max: [0.92, 2.15, -0.03], look: 'frame' },
      { kind: 'box', min: [-0.92, 0, -0.17], max: [-0.78, 2.15, -0.03], look: 'frame' },
    ],
  },

  Cable_Iron_Cross: {
    camera: { azimuth: -15, elevation: 8 },
    // Between two high pulleys, each hand holding the far one's handle: from the arms out at
    // shoulder height down to the front of the thighs.
    start: { arm: { abduct: 85, flex: 5, bend: 10 }, hand: NEUTRAL },
    end: { arm: { abduct: 15, flex: 20, bend: 10 }, hand: NEUTRAL },
    props: [
      { kind: 'cable', from: [0.95, 2.05, -0.05], side: 'L' },
      { kind: 'cable', from: [-0.95, 2.05, -0.05], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.12], max: [1.12, 2.15, 0.02], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.12], max: [-0.98, 2.15, 0.02], look: 'frame' },
    ],
  },

  Cable_Deadlifts: {
    camera: { azimuth: -66, elevation: 8 },
    // As the deadlift, a straight bar on a cable from a low pulley in front of the feet.
    start: {
      root: { pitch: 60, offset: [0, -0.28, -0.36] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { ik: [0.22, 0.24, 0.05], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: { root: { pitch: -4 }, spine: { chest: -4 }, arm: { flex: 6, abduct: 2 }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 0.6 }, { kind: 'cable', from: [0, 0.15, 0.6] }, COLUMN(0.65, 1.4)],
  },

  Pull_Through: {
    camera: { azimuth: -66, elevation: 8 },
    // Back to a low pulley, the rope between the legs: hinged forward with the hands pulled back
    // through the legs, then standing up tall, the hands in front of the hips.
    start: {
      root: { pitch: 65, offset: [0, -0.06, 0.05] },
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.2, 0.076, 0.15], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.04, 0.5, -0.05], pole: [0.2, 0, -1] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -3, offset: [0, 0, 0.15] },
      leg: { ik: [0.2, 0.076, 0.15], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.05, 0.75, 0.32], pole: [0.2, 0, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'cable', from: [0, 0.2, -0.75], rope: true }, COLUMN(-0.93, 1.6)],
  },

  Rope_Crunch: {
    camera: { azimuth: -70, elevation: 8 },
    // As the kneeling cable crunch.
    start: {
      root: { pitch: 25, offset: [0, -0.4, 0] },
      spine: { lumbar: -5, chest: -5 },
      leg: { flex: 25, bend: 90, foot: -80 },
      arm: { ik: { from: 'head', offset: [0.09, -0.02, 0.07] }, pole: [0.5, -1, 0.6] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 45, offset: [0, -0.4, -0.11] },
      spine: { lumbar: 35, chest: 40, neck: 15 },
      leg: { flex: 30, bend: 90, foot: -80 },
      arm: { ik: { from: 'head', offset: [0.09, -0.02, 0.07] }, pole: [0.5, -1, 0.6] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'cable', from: [0, 2.25, 0.75], rope: true }, COLUMN(0.8, 2.35)],
  },
  Arch_Body_Hold: {
    camera: { azimuth: -72, elevation: 12 },
    // Face down, the arms overhead: the chest, arms and straight legs lifted and held.
    start: { root: { pitch: 90, offset: [0, -0.74, 0] }, leg: { foot: -60 }, arm: { flex: 170 }, hand: { curl: 0.2 } },
    end: {
      root: { pitch: 90, offset: [0, -0.74, 0] },
      spine: { lumbar: -15, chest: -10, neck: -10 },
      leg: { flex: -15, foot: -60 },
      arm: { flex: 160 },
      hand: { curl: 0.2 },
    },
  },

  'Flat_Bench_Leg_Pull-In': {
    camera: { azimuth: -72, elevation: 10 },
    // As the seated leg pull-in on a bench: leaning back on the hands, the knees pulled in to the chest.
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

  Seated_Leg_Tucks: {
    camera: { azimuth: -72, elevation: 10 },
    // Sitting on the floor leaning back on the hands, the legs stretched out off the floor, then
    // the knees tucked in to the chest.
    start: {
      root: { pitch: -45, offset: [0, -0.72, 0] },
      leg: { flex: 30, foot: -20 },
      arm: { ik: [0.2, 0.004, -0.3], pole: [0.3, 0.2, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: -25, offset: [0, -0.72, 0] },
      spine: { chest: 10 },
      leg: { flex: 110, bend: 120, foot: -20 },
      arm: { ik: [0.2, 0.004, -0.3], pole: [0.3, 0.2, -1] },
      hand: { flat: true },
    },
  },

  Leg_Lift: {
    camera: { azimuth: -72, elevation: 14 },
    // Lying on the back, the arms by the sides: one straight leg raised to upright, then the other.
    start: { root: { pitch: -90 }, leg: { flex: 80, foot: -10 }, legR: {}, arm: { abduct: 12 }, hand: { flat: true } },
    end: { root: { pitch: -90 }, leg: {}, legR: { flex: 80, foot: -10 }, arm: { abduct: 12 }, hand: { flat: true } },
  },

  'Long-Lever_Plank': {
    camera: { azimuth: -78, elevation: 10 },
    // As the plank, the elbows set further forward, ahead of the head.
    start: {
      root: { pitch: 80.3, offset: [0, -0.61, 0] },
      ground: false,
      spine: { neck: -20 },
      leg: { foot: -10 },
      arm: { ik: [0.13, 0.035, 0.75], pole: [0.2, -1, -0.3] },
      hand: { curl: 0.6, pronate: 90 },
    },
    end: {
      root: { pitch: 82, offset: [0, -0.62, -0.08] },
      ground: false,
      spine: { neck: -20 },
      leg: { foot: -10 },
      arm: { ik: [0.13, 0.035, 0.92], pole: [0.2, -1, 0.3] },
      hand: { curl: 0.6, pronate: 90 },
    },
  },

  Hollow_Body_Rock: {
    camera: { azimuth: -72, elevation: 14 },
    // Held in the hollow position, rocking back onto the upper back, then forward onto the hips.
    start: {
      root: { pitch: -100 },
      spine: { chest: 22, neck: 10 },
      leg: { flex: 28, foot: -30 },
      arm: { flex: 150, abduct: 6 },
      hand: { curl: 0.3 },
    },
    end: {
      root: { pitch: -75 },
      spine: { chest: 22, neck: 10 },
      leg: { flex: 28, foot: -30 },
      arm: { flex: 150, abduct: 6 },
      hand: { curl: 0.3 },
    },
  },

  'Butt-Ups': {
    camera: { azimuth: -78, elevation: 10 },
    // On the forearms and toes as in the plank, the hips pushed up high, then lowered back into line.
    start: {
      root: { pitch: 80.3, offset: [0, -0.61, 0] },
      ground: false,
      spine: { neck: -20 },
      leg: { foot: -10 },
      arm: { ik: [0.13, 0.035, 0.75], pole: [0.2, -1, -0.3] },
      hand: { curl: 0.6, pronate: 90 },
    },
    end: {
      root: { pitch: 115, offset: [0, -0.36, 0.06] },
      ground: false,
      spine: { neck: 10 },
      leg: { flex: 70, foot: -10 },
      arm: { ik: [0.13, 0.035, 0.6], pole: [0.2, -1, -0.3] },
      hand: { curl: 0.6, pronate: 90 },
    },
  },

  'Scapular_Push-Up': {
    camera: { azimuth: -70, elevation: 9 },
    // At the top of a push-up with the arms straight, the chest let sink between the shoulder
    // blades, then pushed up away from the floor.
    start: { plank: { shoulders: 'straight' }, spine: { chest: -6 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    end: { plank: { shoulders: 'straight' }, spine: { chest: 8 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
  },
  Standing_Dumbbell_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // Standing, both dumbbells pressed from the shoulders to overhead, palms forward.
    start: { arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] }, hand: FIST },
    end: { arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, hand: FIST },
    props: [{ kind: 'dumbbells' }],
  },

  'Standing_Palms-In_Dumbbell_Press': {
    camera: { azimuth: -50, elevation: 8 },
    // As the standing dumbbell press, the palms facing each other and the elbows forward.
    start: { arm: { ik: { from: 'shoulder', offset: [0.06, 0.08, 0.12] }, pole: [0.4, -1, 0.5] }, hand: NEUTRAL },
    end: { arm: { ik: { from: 'shoulder', offset: [0.04, 0.6, 0.05] }, pole: [0.5, -0.3, 0.5] }, hand: NEUTRAL },
    props: [{ kind: 'dumbbells' }],
  },

  Standing_Alternating_Dumbbell_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // As the standing dumbbell press, one arm pressing up while the other comes down.
    start: {
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: FIST,
    },
    end: {
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      hand: FIST,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'Standing_Palm-In_One-Arm_Dumbbell_Press': {
    camera: { azimuth: -50, elevation: 8 },
    // One dumbbell, palm facing in, pressed from the shoulder to overhead; the other hand on the hip.
    start: { arm: { ik: { from: 'shoulder', offset: [0.06, 0.08, 0.12] }, pole: [0.4, -1, 0.5] }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    end: { arm: { ik: { from: 'shoulder', offset: [0.04, 0.6, 0.05] }, pole: [0.5, -0.3, 0.5] }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  Standing_Barbell_Press_Behind_Neck: {
    camera: { azimuth: -60, elevation: 8 },
    // As the military press, the bar lowered behind the head to the base of the neck.
    start: { spine: { neck: 10 }, arm: { ik: { from: 'shoulder', offset: [0.14, 0.12, -0.1] }, pole: [1, -1, 0] }, hand: OVERHAND },
    end: { arm: { ik: { from: 'shoulder', offset: [0.1, 0.6, -0.02] }, pole: [1, -0.3, 0] }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  Standing_Dumbbell_Upright_Row: {
    camera: { azimuth: -50, elevation: 8 },
    // Both dumbbells pulled straight up the front of the body to the chest, the elbows leading high.
    start: { arm: { flex: 8, abduct: 3 }, hand: OVERHAND },
    end: { arm: { ik: { from: 'shoulder', offset: [0.02, -0.06, 0.2] }, pole: [1, 0.8, -0.3] }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  Standing_Dumbbell_Reverse_Curl: {
    camera: { azimuth: -62, elevation: 8 },
    // As the dumbbell curl, palms down.
    start: { arm: { abduct: 4 }, hand: OVERHAND },
    end: { arm: { flex: 12, abduct: 4, bend: 132 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  'Standing_Inner-Biceps_Curl': {
    camera: { azimuth: -40, elevation: 8 },
    // As the dumbbell curl, the arms turned out so the dumbbells curl up wide of the shoulders.
    start: { arm: { flex: 6, abduct: 20, twist: 30 }, hand: FIST },
    end: { arm: { flex: 10, abduct: 20, twist: 30, bend: 130 }, hand: { curl: 1, flex: 12 } },
    props: [{ kind: 'dumbbells' }],
  },

  Zottman_Curl: {
    camera: { azimuth: -62, elevation: 8 },
    // Curled up palms up, turned palms down at the top, and lowered that way.
    start: { arm: { abduct: 4 }, hand: FIST },
    end: { arm: { flex: 12, abduct: 4, bend: 135 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  Standing_Dumbbell_Triceps_Extension: {
    camera: { azimuth: -70, elevation: 6 },
    // Standing, one dumbbell held overhead in both hands, lowered behind the head and pressed back up.
    start: { arm: { flex: 172, abduct: 1, bend: 3 }, hand: { curl: 0.8, pronate: 170 } },
    end: { arm: { flex: 165, abduct: 1, bend: 125 }, hand: { curl: 0.8, pronate: 170 } },
    props: [{ kind: 'dumbbell' }],
  },

  'Standing_One-Arm_Dumbbell_Triceps_Extension': {
    camera: { azimuth: -70, elevation: 6 },
    // One dumbbell straight overhead, lowered behind the head by bending the elbow.
    start: { arm: { flex: 172, abduct: 4, bend: 3 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    end: { arm: { flex: 168, abduct: 4, bend: 125 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  'Standing_Bent-Over_Two-Arm_Dumbbell_Triceps_Extension': {
    camera: { azimuth: -80, elevation: 8 },
    // As the triceps kickback.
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

  'Standing_Bent-Over_One-Arm_Dumbbell_Triceps_Extension': {
    camera: { azimuth: -80, elevation: 8 },
    // As the triceps kickback with one dumbbell; the other arm hangs.
    start: {
      root: { pitch: 70, offset: [0, -0.1, -0.25] },
      spine: { neck: -30, head: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: -10, abduct: 3, bend: 90 },
      armR: { flex: 60, abduct: 3 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: 70, offset: [0, -0.1, -0.25] },
      spine: { neck: -30, head: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: -10, abduct: 3, bend: 3 },
      armR: { flex: 60, abduct: 3 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  Standing_Biceps_Cable_Curl: {
    camera: { azimuth: -62, elevation: 8 },
    // Facing a low pulley, a straight bar curled up palms up.
    start: { arm: { flex: 9, abduct: 5 }, hand: FIST },
    end: { arm: { flex: 14, abduct: 5, bend: 132 }, hand: { curl: 1, flex: 10 } },
    props: [{ kind: 'handle', length: 0.5 }, { kind: 'cable', from: [0, 0.2, 0.55] }, COLUMN(0.6, 2)],
  },

  'Standing_One-Arm_Cable_Curl': {
    camera: { azimuth: -62, elevation: 8 },
    // Facing a low pulley, one handle curled up palm up; the other arm hangs.
    start: { arm: { flex: 8, abduct: 4 }, armR: HANG, hand: FIST, handR: { curl: 0.3 } },
    end: { arm: { flex: 14, abduct: 4, bend: 132 }, armR: HANG, hand: { curl: 1, flex: 10 }, handR: { curl: 0.3 } },
    props: [{ kind: 'cable', from: [0.1, 0.2, 0.55], side: 'L' }, COLUMN(0.6, 2)],
  },

  Triceps_Overhead_Extension_with_Rope: {
    camera: { azimuth: -75, elevation: 6 },
    // As the cable rope overhead triceps extension.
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

  'Wide-Grip_Standing_Barbell_Curl': {
    camera: { azimuth: -62, elevation: 8 },
    // As the barbell curl, the hands wider than the shoulders.
    start: { arm: { abduct: 14 }, hand: FIST },
    end: { arm: { flex: 14, abduct: 14, bend: 132 }, hand: { curl: 1, flex: 10 } },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  'Wide-Grip_Barbell_Bench_Press': {
    camera: { azimuth: -68, elevation: 18 },
    // As the bench press, the hands well outside the shoulders.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.22, 0.54, 0.02] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.24, 0.16, 0.08] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  'Two-Arm_Dumbbell_Preacher_Curl': {
    camera: { azimuth: -70, elevation: 8 },
    // As the preacher curl, a dumbbell in each hand.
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
      { kind: 'dumbbells' },
    ],
  },

  'V-Bar_Pulldown': {
    camera: { azimuth: -58, elevation: 6 },
    // As the lat pulldown, the hands close together on a short bar, palms facing.
    start: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.07, 1.98, 0.2], pole: [0.6, -1, -0.2] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -18, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.07, 1.22, 0.22], pole: [0.3, -1, -0.8] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'handle', length: 0.16 },
      { kind: 'cable', from: [0, 2.42, 0.18] },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },

  Underhand_Cable_Pulldowns: {
    camera: { azimuth: -58, elevation: 6 },
    // As the close-grip pulldown, palms facing back.
    start: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.16, 1.98, 0.2], pole: [0.6, -1, -0.2] },
      hand: FIST,
    },
    end: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.16, 1.24, 0.2], pole: [0.2, -1, -0.8] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'handle', length: 0.7 },
      { kind: 'cable', from: [0, 2.42, 0.18] },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },

  Standing_Dumbbell_Calf_Raise: {
    camera: { azimuth: -72, elevation: 6 },
    // The balls of the feet on a step, a dumbbell hanging in each hand: the heels dropped, then raised.
    start: { root: { offset: [0, 0.103, -0.052] }, ground: 'support', leg: { foot: 15 }, arm: HANG, hand: NEUTRAL },
    end: { root: { offset: [0, 0.204, 0.022] }, ground: 'support', leg: { foot: -35 }, arm: HANG, hand: NEUTRAL },
    props: [{ kind: 'box', min: [-0.3, 0, -0.02], max: [0.3, 0.15, 0.42], look: 'step', support: true }, { kind: 'dumbbells' }],
  },

  Standing_Barbell_Calf_Raise: {
    camera: { azimuth: -72, elevation: 6 },
    // The balls of the feet on a step, a barbell across the upper back: the heels dropped, then raised.
    start: { root: { offset: [0, 0.103, -0.052] }, ground: 'support', leg: { foot: 15 }, arm: ON_BACK, hand: FIST },
    end: { root: { offset: [0, 0.204, 0.022] }, ground: 'support', leg: { foot: -35 }, arm: ON_BACK, hand: FIST },
    props: [{ kind: 'box', min: [-0.3, 0, -0.02], max: [0.3, 0.15, 0.42], look: 'step', support: true }, { kind: 'barbell' }],
  },

  Wall_Sit: {
    camera: { azimuth: -75, elevation: 6 },
    // The back against a wall, sliding down until the thighs are level, the knees over the ankles.
    start: { root: { offset: [0, 0, 0.12] }, leg: { ik: [0.12, 0.076, 0.42], pole: [0.1, 0, 1], foot: 0 }, arm: HANG },
    end: { root: { offset: [0, -0.43, 0.02] }, leg: { ik: [0.12, 0.076, 0.42], pole: [0.1, 0, 1], foot: 0 }, arm: { abduct: 10 }, hand: { flat: true } },
    props: [{ kind: 'box', min: [-0.6, 0, -0.26], max: [0.6, 1.9, -0.16], look: 'step', fit: 'behind' }],
  },

  Side_Plank: {
    camera: { azimuth: 0, elevation: 12 },
    // On the right forearm, the hips resting on the floor, then lifted until the body is straight
    // from the head to the stacked feet.
    start: {
      root: { roll: 82, offset: [0, -0.68, 0] },
      ground: false,
      leg: { abduct: -8 },
      arm: HANG,
      armR: { ik: [0.55, 0.035, 0.25], pole: [0, -1, -0.5] },
      hand: { curl: 0.3 },
      handR: { curl: 0.5 },
    },
    end: {
      root: { roll: 75.5, offset: [0, -0.585, 0] },
      ground: false,
      leg: { abduct: -8 },
      arm: HANG,
      armR: { ik: [0.55, 0.035, 0.25], pole: [0, -1, -0.5] },
      hand: { curl: 0.3 },
      handR: { curl: 0.5 },
    },
  },
  Standing_Cable_Chest_Press: {
    camera: { azimuth: -40, elevation: 10 },
    // As the cable chest press: in a split stance between two pulleys behind, the handles pressed forward.
    start: {
      root: { pitch: 10 },
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, -0.04, 0.12] }, pole: [1, -0.5, -0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10 },
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.06, 0.58] }, pole: [1, -0.5, 0] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'cable', from: [0.75, 1.3, -0.6], side: 'L' },
      { kind: 'cable', from: [-0.75, 1.3, -0.6], side: 'R' },
      { kind: 'box', min: [0.78, 0, -0.67], max: [0.92, 2.15, -0.53], look: 'frame' },
      { kind: 'box', min: [-0.92, 0, -0.67], max: [-0.78, 2.15, -0.53], look: 'frame' },
    ],
  },

  'Standing_Low-Pulley_Deltoid_Raise': {
    camera: { azimuth: -20, elevation: 6 },
    // Side-on to a low pulley, the far hand on the handle: the arm raised out to the side to shoulder height.
    start: { arm: { abduct: 10, flex: 10 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    end: { arm: { abduct: 85, flex: 8, bend: 10 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    props: [{ kind: 'cable', from: [-0.6, 0.2, 0.05], side: 'L' }, COLUMN(-0.02, 2, -0.75)],
  },

  'Standing_Low-Pulley_One-Arm_Triceps_Extension': {
    camera: { azimuth: -75, elevation: 6 },
    // Back to a low pulley, one handle up behind the head: the forearm straightens up overhead.
    start: { arm: { flex: 165, abduct: 6, bend: 130 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    end: { arm: { flex: 170, abduct: 6, bend: 5 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    props: [{ kind: 'cable', from: [0.1, 0.2, -0.5], side: 'L' }, COLUMN(-0.68, 2)],
  },

  Upright_Cable_Row: {
    camera: { azimuth: -50, elevation: 8 },
    // Facing a low pulley, a straight bar pulled up the front of the body to the chest, elbows high.
    start: { arm: { flex: 10, abduct: 1 }, hand: OVERHAND },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.06, -0.04, 0.17] }, pole: [1, 0.8, -0.3] }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 0.4 }, { kind: 'cable', from: [0, 0.2, 0.55] }, COLUMN(0.6, 2)],
  },

  'Single-Arm_Cable_Crossover': {
    camera: { azimuth: -20, elevation: 10 },
    // As the cable crossover with one arm, from out to the side down across in front of the body.
    start: {
      root: { pitch: 10 },
      leg: { ik: [0.12, 0.076, 0.1], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.75, 1.42, 0.08], pole: [0, -1, -0.4] },
      armR: HANG,
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: 10 },
      leg: { ik: [0.12, 0.076, 0.1], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [-0.05, 1.0, 0.5], pole: [1, -0.3, -0.2] },
      armR: HANG,
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'cable', from: [0.95, 2.05, -0.25], side: 'L' }, { kind: 'box', min: [0.98, 0, -0.32], max: [1.12, 2.15, -0.18], look: 'frame' }],
  },

  Standing_Front_Barbell_Raise_Over_Head: {
    camera: { azimuth: -62, elevation: 8 },
    // The bar raised in front with straight arms, all the way up over the head.
    start: { arm: { flex: 10, abduct: 4 }, hand: OVERHAND },
    end: { arm: { flex: 170, abduct: 6 }, hand: OVERHAND },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  'Standing_Dumbbell_Straight-Arm_Front_Delt_Raise_Above_Head': {
    camera: { azimuth: -62, elevation: 8 },
    // The dumbbells raised in front with straight arms, palms down, all the way up overhead.
    start: { arm: { abduct: 3 }, hand: OVERHAND },
    end: { arm: { flex: 170, abduct: 10 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  Single_Dumbbell_Raise: {
    camera: { azimuth: -62, elevation: 8 },
    // One dumbbell held in both hands, raised in front with straight arms to shoulder height.
    start: { arm: { flex: 15, abduct: 1 }, hand: { curl: 0.8, pronate: 170 } },
    end: { arm: { flex: 90, abduct: 1 }, hand: { curl: 0.8, pronate: 170 } },
    props: [{ kind: 'dumbbell' }],
  },

  Side_Laterals_to_Front_Raise: {
    camera: { azimuth: -40, elevation: 6 },
    // The dumbbells raised out to the sides, then swept round to the front at shoulder height.
    start: { arm: { abduct: 85, flex: 8, bend: 10 }, hand: NEUTRAL },
    end: { arm: { flex: 90, abduct: 8 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  Tate_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // On a flat bench, the dumbbells up over the chest, palms toward the feet: the elbows bend out
    // to the sides so the dumbbells come down to the chest.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.56, 0.08] }, pole: [1, -0.2, 0] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.02, 0.24, 0.16] }, pole: [1, 0.4, 0] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'Straight-Arm_Dumbbell_Pullover': {
    camera: { azimuth: -70, elevation: 18 },
    // On a flat bench, one dumbbell held in both hands: with straight arms from behind the head
    // up over the chest.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, 0.12, -0.55] }, pole: [1, 1, 0] },
      hand: { curl: 0.8, pronate: 170 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, 0.55, 0.05] }, pole: [1, 0.3, -0.5] },
      hand: { curl: 0.8, pronate: 170 },
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbell' },
    ],
  },

  'Wide-Grip_Decline_Barbell_Bench_Press': {
    camera: { azimuth: -68, elevation: 18 },
    // As the decline bench press, the hands well outside the shoulders.
    start: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.22, 0.54, 0.1] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.24, 0.22, 0.1] }, pole: [1, -1, 0.3] },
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

  'Wall_Push-Up': {
    camera: { azimuth: -75, elevation: 8 },
    // Leaning on a wall with straight arms, the body straight from the heels, then bending the
    // elbows to bring the chest near the wall.
    start: {
      root: { pitch: 22, offset: [0, -0.06, -0.3] },
      leg: { ik: [0.12, 0.076, -0.55], pole: [0, 0, 1], foot: -15 },
      arm: { ik: [0.22, 1.3, 0.3], pole: [0.6, -1, -0.3] },
      hand: { curl: 0, flex: -80 },
    },
    end: {
      root: { pitch: 32, offset: [0, -0.1, -0.2] },
      leg: { ik: [0.12, 0.076, -0.55], pole: [0, 0, 1], foot: -25 },
      arm: { ik: [0.22, 1.3, 0.3], pole: [0.8, -0.3, -0.6] },
      hand: { curl: 0, flex: -80 },
    },
    props: [{ kind: 'box', min: [-0.7, 0, 0.39], max: [0.7, 2.1, 0.49], look: 'step' }],
  },

  'V-Sit': {
    camera: { azimuth: -72, elevation: 10 },
    // Balanced on the seat, the torso leaned back and the straight legs raised into a V, the
    // arms reaching forward; from sitting with the hands beside the hips.
    start: {
      root: { pitch: -35, offset: [0, -0.72, 0] },
      leg: { flex: 50, foot: -20 },
      arm: { flex: 20, abduct: 10 },
      hand: { curl: 0.3 },
    },
    end: {
      root: { pitch: -40, offset: [0, -0.72, 0] },
      spine: { chest: 10 },
      leg: { flex: 125, foot: -20 },
      arm: { flex: 75, abduct: 6 },
      hand: { curl: 0.3 },
    },
  },

  Tuck_Crunch: {
    camera: { azimuth: -70, elevation: 14 },
    // On the back with the knees bent up and in, the hands by the head: curling the shoulders up
    // toward the knees.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { flex: 90, bend: 100, foot: -20 },
      arm: { ik: { from: 'head', offset: [0.1, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { chest: 30, neck: 12, head: 8 },
      leg: { flex: 110, bend: 110, foot: -20 },
      arm: { ik: { from: 'head', offset: [0.1, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
  },

  Stiff_Leg_Barbell_Good_Morning: {
    camera: { azimuth: -66, elevation: 8 },
    // As the good morning, the knees kept straight.
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 75, offset: [0, -0.02, -0.26] },
      spine: { neck: -25, head: -10 },
      leg: { flex: 75, bend: 2 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },
  'Push-Up_Wide': {
    camera: { azimuth: -70, elevation: 9 },
    // As the push-up, the hands set well outside the shoulders, the elbows flaring out.
    start: { plank: { shoulders: 'straight', width: 0.2 }, arm: { pole: [1, 0.2, -0.3] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.16, width: 0.2 }, arm: { pole: [1, 0.2, -0.3] }, hand: { flat: true } },
  },

  'Push-Ups_-_Close_Triceps_Position': {
    camera: { azimuth: -70, elevation: 9 },
    // As the push-up, the hands close together under the chest, the elbows kept in by the sides.
    start: { plank: { shoulders: 'straight', width: -0.07 }, arm: { pole: [0.2, 0.3, -1] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.18, width: -0.07 }, arm: { pole: [0.2, 0.3, -1] }, hand: { flat: true } },
  },

  'Incline_Push-Up': {
    camera: { azimuth: -72, elevation: 9 },
    // As the push-up, the hands up on a bench, so the body slopes up from the feet.
    start: { plank: { shoulders: 'straight', raise: 0.45 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.24, raise: 0.45 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    props: [{ kind: 'box', min: [-0.45, 0, 0.25], max: [0.45, 0.45, 0.6], look: 'step' }],
  },

  'Incline_Push-Up_Wide': {
    camera: { azimuth: -72, elevation: 9 },
    // As the incline push-up, the hands set wide on the bench.
    start: { plank: { shoulders: 'straight', raise: 0.45, width: 0.2 }, arm: { pole: [1, 0.2, -0.3] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.24, raise: 0.45, width: 0.2 }, arm: { pole: [1, 0.2, -0.3] }, hand: { flat: true } },
    props: [{ kind: 'box', min: [-0.55, 0, 0.25], max: [0.55, 0.45, 0.6], look: 'step' }],
  },

  'Incline_Push-Up_Close-Grip': {
    camera: { azimuth: -72, elevation: 9 },
    // As the incline push-up, the hands close together, the elbows kept in.
    start: { plank: { shoulders: 'straight', raise: 0.45, width: -0.07 }, arm: { pole: [0.2, 0.3, -1] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.23, raise: 0.45, width: -0.07 }, arm: { pole: [0.2, 0.3, -1] }, hand: { flat: true } },
    props: [{ kind: 'box', min: [-0.45, 0, 0.25], max: [0.45, 0.45, 0.6], look: 'step' }],
  },

  'Push-Ups_With_Feet_Elevated': {
    camera: { azimuth: -70, elevation: 9 },
    // As the push-up, the toes up on a bench, so the body slopes down to the hands.
    start: { plank: { shoulders: 'straight', raise: -0.45 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.16, raise: -0.45 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    props: [{ kind: 'box', min: [-0.4, 0, -1.25], max: [0.4, 0.45, -0.85], look: 'step' }],
  },

  Floor_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // As the bench press lying on the floor, the knees bent: lowered until the upper arms meet the floor.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.56, 0.02] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.22, 0.08] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Dumbbell_Floor_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // As the one-arm floor press, a dumbbell in each hand.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.02, 0.56, 0.05] }, pole: [1, -1, 0] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.2, 0.2, 0.04] }, pole: [1, -1, 0] },
      hand: FIST,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'Negative_Pull-Up': {
    camera: { azimuth: -55, elevation: 2 },
    // From the top of a pull-up, the chin over the bar, lowered slowly to hanging on straight arms.
    start: {
      root: { pitch: -18, offset: [0, 0.75, 0.02] },
      spine: { neck: -20 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  Mixed_Grip_Chin: {
    camera: { azimuth: -55, elevation: 2 },
    // As the chin-up, one palm facing in and the other facing away.
    start: {
      root: { pitch: -7, offset: [0, 0.29, -0.03] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.25, 2.26, 0.08], pole: [0.5, -1, 0.6] },
      armR: { ik: [0.25, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: FIST,
      handR: OVERHAND,
    },
    end: {
      root: { pitch: -16, offset: [0, 0.75, 0.02] },
      spine: { neck: -20 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.25, 2.26, 0.08], pole: [0.5, -1, 0.6] },
      armR: { ik: [0.25, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: FIST,
      handR: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'Chest-to-Bar_Pull-Up': {
    camera: { azimuth: -55, elevation: 2 },
    // As the pull-up, pulled higher until the chest touches the bar, leaning back.
    start: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -28, offset: [0, 0.86, 0.06] },
      spine: { chest: -8, neck: -25 },
      ground: false,
      leg: { flex: 20, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.3] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  Parallel_Bar_Dip: {
    camera: { azimuth: -60, elevation: 6 },
    // Between parallel bars on straight arms, lowered until the upper arms are level, leaning a little forward.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 20, bend: 70, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { pitch: 20, offset: [0, 0.2, -0.07] },
      ground: false,
      leg: { flex: 10, bend: 80, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0.35, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  Narrow_Stance_Leg_Press: {
    camera: { azimuth: -75, elevation: 10 },
    // As the leg press, the feet close together on the plate.
    start: {
      root: { pitch: -55, offset: [0, -0.362, 0.004] },
      ground: false,
      leg: { ik: [0.1, 1.037, 0.537], pole: [0.6, 1, -0.4], foot: 135 },
      arm: { ik: [0.27, 0.42, 0.05], pole: [0.3, 1, -0.5] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.35, 0.868, 0.553], max: [0.35, 1.418, 0.593], look: 'frame', tilt: 45, fit: 'front' }],
    },
    end: {
      root: { pitch: -55, offset: [0, -0.362, 0.004] },
      ground: false,
      leg: { ik: [0.1, 0.882, 0.382], pole: [0.8, 1, -0.4], foot: 135 },
      arm: { ik: [0.27, 0.42, 0.05], pole: [0.3, 1, -0.5] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.35, 0.713, 0.398], max: [0.35, 1.263, 0.438], look: 'frame', tilt: 45, fit: 'front' }],
    },
    props: LEG_PRESS_FRAME,
  },

  Calf_Press_On_The_Leg_Press_Machine: {
    camera: { azimuth: -75, elevation: 10 },
    // In the leg press with the legs straight, only the balls of the feet on the plate: the plate
    // pushed away by pointing the toes.
    start: {
      root: { pitch: -55, offset: [0, -0.362, 0.004] },
      ground: false,
      leg: { ik: [0.15, 1.06, 0.56], pole: [0.2, 1, -0.4], foot: 150 },
      arm: { ik: [0.27, 0.42, 0.05], pole: [0.3, 1, -0.5] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.35, 1.12, 0.4], max: [0.35, 1.67, 0.44], look: 'frame', tilt: 45, fit: 'front' }],
    },
    end: {
      root: { pitch: -55, offset: [0, -0.362, 0.004] },
      ground: false,
      leg: { ik: [0.15, 1.06, 0.56], pole: [0.2, 1, -0.4], foot: 115 },
      arm: { ik: [0.27, 0.42, 0.05], pole: [0.3, 1, -0.5] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.35, 1.12, 0.4], max: [0.35, 1.67, 0.44], look: 'frame', tilt: 45, fit: 'front' }],
    },
    props: LEG_PRESS_FRAME,
  },

  'Barbell_Ab_Rollout_-_On_Knees': {
    camera: { azimuth: -75, elevation: 10 },
    // As the ab roller, kneeling behind a loaded barbell and rolling it out.
    start: { ...KNEEL(62), arm: { ik: [0.24, 0.225, 0.5], pole: [0.3, 0, -1] }, hand: OVERHAND },
    end: {
      root: { pitch: 62, offset: [0, -0.6, 0.34] },
      spine: { neck: -10 },
      leg: { bend: 28, foot: -80 },
      arm: { ik: [0.24, 0.225, 1.3], pole: [0.3, -1, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  'Seated_Close-Grip_Concentration_Barbell_Curl': {
    camera: { azimuth: -25, elevation: 12 },
    // As the concentration curl, both upper arms against the inner thighs, a barbell held close.
    start: {
      root: { pitch: 45, offset: [0, -0.32, 0] },
      leg: { ik: [0.3, 0.076, 0.42], pole: [1, 0.5, 0.3], foot: 0 },
      arm: { flex: 45, abduct: -14, bend: 10 },
      hand: FIST,
    },
    end: {
      root: { pitch: 45, offset: [0, -0.32, 0] },
      leg: { ik: [0.3, 0.076, 0.42], pole: [1, 0.5, 0.3], foot: 0 },
      arm: { flex: 45, abduct: -14, bend: 135 },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.55, 0.4, -0.2], max: [0.55, 0.46, 0.14], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0.45, 0, -0.03], to: [0.45, 0.4, -0.03], radius: 0.03 },
      { kind: 'post', from: [-0.45, 0, -0.03], to: [-0.45, 0.4, -0.03], radius: 0.03 },
      { kind: 'barbell' },
    ],
  },

  'Seated_One-Arm_Dumbbell_Palms-Down_Wrist_Curl': {
    camera: { azimuth: -70, elevation: 20 },
    // As the seated palms-down wrist curl, one dumbbell, the other hand resting on its thigh.
    start: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, pronate: 170, flex: 45 },
      handR: { curl: 0.3, pronate: 170 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, pronate: 170, flex: -40 },
      handR: { curl: 0.3, pronate: 170 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells', side: 'L' },
    ],
  },

  'Palms-Down_Dumbbell_Wrist_Curl_Over_A_Bench': {
    camera: { azimuth: -70, elevation: 30 },
    // As the palms-up dumbbell wrist curl over a bench, palms down, lifting the backs of the hands.
    start: { ...KNEEL(50), spine: { neck: -15 }, arm: { flex: 70, abduct: 4, bend: 70 }, hand: { curl: 1, pronate: 170, flex: 45 } },
    end: { ...KNEEL(50), spine: { neck: -15 }, arm: { flex: 70, abduct: 4, bend: 70 }, hand: { curl: 1, pronate: 170, flex: -40 } },
    props: [
      { kind: 'box', min: [-0.45, 0.42, 0.4], max: [0.45, 0.48, 0.64], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0.38, 0, 0.52], to: [0.38, 0.44, 0.52], radius: 0.03 },
      { kind: 'post', from: [-0.38, 0, 0.52], to: [-0.38, 0.44, 0.52], radius: 0.03 },
      { kind: 'dumbbells' },
    ],
  },

  'Seated_Bent-Over_One-Arm_Dumbbell_Triceps_Extension': {
    camera: { azimuth: -80, elevation: 10 },
    // As the two-arm version, one dumbbell, the other hand resting on its knee.
    start: {
      root: { pitch: 50, offset: [0, -0.322, 0.02] },
      spine: { neck: -20 },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: -22, abduct: 14, bend: 90 },
      armR: { flex: 30, abduct: 8, bend: 15 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: 50, offset: [0, -0.322, 0.02] },
      spine: { neck: -20 },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: -22, abduct: 14, bend: 3 },
      armR: { flex: 30, abduct: 8, bend: 15 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells', side: 'L' },
    ],
  },

  One_Arm_Lat_Pulldown: {
    camera: { azimuth: -58, elevation: 6 },
    // As the lat pulldown, one hand on a single handle pulled down to the shoulder.
    start: {
      root: { pitch: -10, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.2, 1.98, 0.15], pole: [0.6, -1, -0.4] },
      armR: HANG,
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: -10, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.05, 0.12] }, pole: [0.5, -1, -0.6] },
      armR: HANG,
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'cable', from: [0.15, 2.42, 0.18], side: 'L' },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },
  'Decline_Push-Up': {
    camera: { azimuth: -70, elevation: 9 },
    // As the push-up, the toes up on a low step.
    start: { plank: { shoulders: 'straight', raise: -0.3 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.16, raise: -0.3 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    props: [{ kind: 'box', min: [-0.4, 0, -1.25], max: [0.4, 0.3, -0.85], look: 'step' }],
  },

  'One_Arm_Chin-Up': {
    camera: { azimuth: -55, elevation: 2 },
    // Hanging from one hand, palm facing in, pulled up until the chin is over the bar.
    start: {
      root: { pitch: -6, offset: [0, 0.29, -0.02] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.12, 2.26, 0.08], pole: [0.5, -1, 0.6] },
      armR: { flex: 15, abduct: 12, bend: 20 },
      hand: FIST,
      handR: { curl: 0.4 },
    },
    end: {
      root: { pitch: -14, offset: [0, 0.72, 0.02] },
      spine: { neck: -20 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.12, 2.26, 0.08], pole: [0.5, -1, 0.6] },
      armR: { flex: 15, abduct: 12, bend: 20 },
      hand: FIST,
      handR: { curl: 0.4 },
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  Gironda_Sternum_Chins: {
    camera: { azimuth: -55, elevation: 2 },
    // As the chin-up, leaning far back at the top and pulling the breastbone to the bar.
    start: {
      root: { pitch: -6, offset: [0, 0.29, -0.02] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.2, 2.26, 0.08], pole: [0.5, -1, 0.6] },
      hand: FIST,
    },
    end: {
      root: { pitch: -38, offset: [0, 0.82, 0.12] },
      spine: { chest: -15, neck: -30 },
      ground: false,
      leg: { flex: 25, bend: 75, foot: -35 },
      arm: { ik: [0.2, 2.26, 0.08], pole: [0.5, -1, 0.3] },
      hand: FIST,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'L-Sit_Pull-Up': {
    camera: { azimuth: -62, elevation: 2 },
    // As the pull-up, the straight legs held out level in front throughout.
    start: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { flex: 88, foot: -20 },
      arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -18, offset: [0, 0.75, 0.02] },
      spine: { neck: -20 },
      ground: false,
      leg: { flex: 80, foot: -20 },
      arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'Scapular_Pull-Up': {
    camera: { azimuth: -55, elevation: 2 },
    // Hanging on straight arms, the body lifted a little by pulling the shoulder blades down.
    start: {
      root: { pitch: -6, offset: [0, 0.14, -0.03] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.1, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -10, offset: [0, 0.2, -0.02] },
      spine: { chest: -8, neck: -5 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.1, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  Negative_Dip: {
    camera: { azimuth: -60, elevation: 6 },
    // From the top of a dip on straight arms, lowered slowly until the upper arms are level.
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

  'One-Arm_Kettlebell_Floor_Press': {
    camera: { azimuth: -68, elevation: 18 },
    // As the one-arm floor press, with a kettlebell resting on the back of the forearm.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.02, 0.56, 0.05] }, pole: [1, -1, 0] },
      armR: { abduct: 25 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.2, 0.2, 0.04] }, pole: [1, -1, 0] },
      armR: { abduct: 25 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'kettlebell', side: 'L' }],
  },

  Alternating_Floor_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // Lying on the floor with a kettlebell in each hand: one pressed up while the other comes down.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.02, 0.56, 0.05] }, pole: [1, -1, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.2, 0.2, 0.04] }, pole: [1, -1, 0] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.2, 0.2, 0.04] }, pole: [1, -1, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.02, 0.56, 0.05] }, pole: [1, -1, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }],
  },

  'Full_Range-Of-Motion_Lat_Pulldown': {
    camera: { azimuth: -58, elevation: 6 },
    // As the lat pulldown, from the arms fully stretched overhead down to the bar at the chest.
    start: {
      root: { pitch: -6, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.36, 2.02, 0.16], pole: [0.6, -1, -0.4] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -20, offset: [0, -0.29, 0] },
      spine: { chest: -6, neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.36, 1.12, 0.18], pole: [0.6, -1, -0.7] },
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

  'Dumbbell_Lying_One-Arm_Rear_Lateral_Raise': {
    camera: { azimuth: -150, elevation: 25 },
    // As the lying rear lateral raise, one dumbbell, the other arm hanging beside the bench.
    start: {
      root: { pitch: 90, offset: [0, -0.31, -0.3] },
      ground: false,
      spine: { neck: -15 },
      arm: { flex: 90, abduct: 6, bend: 10 },
      armR: { flex: 90, abduct: 6, bend: 10 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: 90, offset: [0, -0.31, -0.3] },
      ground: false,
      spine: { neck: -15 },
      arm: { flex: 15, abduct: 82, bend: 15 },
      armR: { flex: 90, abduct: 6, bend: 10 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.16, 0.37, -1.35], max: [0.16, 0.43, 0.15], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.05], to: [0, 0.38, -0.05], radius: 0.03 },
      { kind: 'post', from: [0, 0, -1.15], to: [0, 0.38, -1.15], radius: 0.03 },
      { kind: 'dumbbells', side: 'L' },
    ],
  },

  'Decline_Close-Grip_Bench_To_Skull_Crusher': {
    camera: { azimuth: -68, elevation: 18 },
    // On a decline bench, a close-grip bar lowered to the chest, then pressed and lowered behind the head.
    start: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.0, 0.26, 0.14] }, pole: [0.35, -1, 1] },
      hand: FIST,
    },
    end: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.2, -0.12] }, pole: [0.2, 1, 1] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.15, 0.33, -0.885], max: [0.15, 0.39, 0.315], look: 'pad', tilt: 20, fit: 'under' },
      { kind: 'roller', at: 'shinFront' },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.5, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.2, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.21, 0, 0.45], to: [0.21, 0.75, 0.45], radius: 0.02 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.55], look: 'frame' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  'Janda_Sit-Up': {
    camera: { azimuth: -70, elevation: 12 },
    // As the sit-up, the arms reaching forward and the heels pressed into the floor.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { flex: 60, abduct: 6 },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -40, offset: [0, -0.75, 0] },
      spine: { chest: 20, neck: 10 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { flex: 75, abduct: 6 },
      hand: { curl: 0.2 },
    },
  },

  'Leg_Pull-In': {
    camera: { azimuth: -70, elevation: 14 },
    // Lying on the back, the hands flat by the hips, the legs stretched out just off the floor,
    // then the knees pulled in to the chest.
    start: { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { flex: 12, foot: -20 }, arm: { flex: -5 }, hand: { flat: true } },
    end: {
      root: { pitch: -100, offset: [0, -0.73, 0.02] },
      spine: { lumbar: 10 },
      leg: { flex: 110, bend: 120, foot: -20 },
      arm: { flex: -5 },
      hand: { flat: true },
    },
  },

  Bodyweight_Walking_Lunge: {
    camera: { azimuth: -72, elevation: 8 },
    // Stepping forward into a lunge without weights, the hands on the hips.
    start: { arm: { ik: { from: 'shoulder', offset: [0.1, -0.42, -0.02] }, pole: [1, 0, -0.5] }, hand: { curl: 0.3 } },
    end: {
      root: { offset: [0, -0.33, 0.02] },
      leg: { ik: [0.09, 0.076, 0.4], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.085, 0.2, -0.5], pole: [0, 0, 1], foot: -60 },
      arm: { ik: { from: 'shoulder', offset: [0.1, -0.42, -0.02] }, pole: [1, 0, -0.5] },
      hand: { curl: 0.3 },
    },
  },

  Chair_Squat: {
    camera: { azimuth: -62, elevation: 8 },
    // Sitting back until the hips touch a bench behind, the arms reaching forward.
    start: { leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: { flex: 85, abduct: 8 }, hand: { curl: 0.3 } },
    end: {
      root: { pitch: 30, offset: [0, -0.43, -0.15] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 70, abduct: 8 },
      hand: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.5, 0.4, -0.5], max: [0.5, 0.46, -0.2], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0.4, 0, -0.35], to: [0.4, 0.4, -0.35], radius: 0.03 },
      { kind: 'post', from: [-0.4, 0, -0.35], to: [-0.4, 0.4, -0.35], radius: 0.03 },
    ],
  },

  One_Leg_Barbell_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // As the split squat with the back foot on a bench, a barbell on the shoulders.
    start: {
      root: { offset: [0, -0.02, 0] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: ON_BACK,
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.3, 0.02] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'bench', from: -0.45, to: -0.95, top: 0.45, fit: 'under' }, { kind: 'barbell' }],
  },

  'B-Stance_Hip_Thrust': {
    camera: { azimuth: -70, elevation: 14 },
    // As the single-leg hip thrust, the other foot set forward on its heel for balance.
    start: {
      root: { pitch: -60, offset: [0, -0.64, 0] },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      legR: { ik: [0.16, 0.1, 0.62], pole: [0, 1, 0.3], foot: 20 },
      arm: { abduct: 70, bend: 10 },
      hand: { curl: 0.3 },
    },
    end: {
      root: { pitch: -88, offset: [0, -0.38, 0.03] },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      legR: { ik: [0.16, 0.1, 0.62], pole: [0, 1, 0.3], foot: 20 },
      arm: { abduct: 70, bend: 10 },
      hand: { curl: 0.3 },
    },
    props: [{ kind: 'bench', from: -0.4, to: -0.95, top: 0.4, fit: 'under' }],
  },

  Seated_Good_Mornings: {
    camera: { azimuth: -66, elevation: 8 },
    // Sitting on a bench, a barbell on the shoulders, leaning forward from the hips with a flat back.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.24, 0.076, 0.46], pole: [0.4, 1, 0.2], foot: 0 },
      arm: ON_BACK,
      hand: FIST,
    },
    end: {
      root: { pitch: 60, offset: [0, -0.322, 0.02] },
      spine: { neck: -25, head: -10 },
      leg: { ik: [0.24, 0.076, 0.46], pole: [0.4, 1, 0.2], foot: 0 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.2], max: [0.18, 0.46, 0.2], look: 'pad', fit: 'under' },
      ...SEAT_POST(0, 0.4),
      { kind: 'barbell' },
    ],
  },

  Hyperextensions_With_No_Hyperextension_Bench: {
    camera: { azimuth: -72, elevation: 12 },
    // Face down on the floor, the arms by the sides: the chest and head lifted off the floor.
    start: { root: { pitch: 90, offset: [0, -0.74, 0] }, leg: { foot: -60 }, arm: { flex: -8, abduct: 8 }, hand: { flat: true } },
    end: {
      root: { pitch: 90, offset: [0, -0.74, 0] },
      spine: { lumbar: -18, chest: -14, neck: -10 },
      leg: { foot: -60 },
      arm: { flex: -20, abduct: 10 },
      hand: { curl: 0.2 },
    },
  },

  'Floor_Glute-Ham_Raise': {
    camera: { azimuth: -75, elevation: 10 },
    // Kneeling on the floor with the ankles held down, lowered forward from upright with the
    // hands ready to catch.
    start: {
      ...KNEEL(0),
      arm: { flex: 20, abduct: 8, bend: 70 },
      hand: { curl: 0.2 },
    },
    end: {
      ...KNEEL(55),
      spine: { neck: -15 },
      arm: { flex: 70, abduct: 10, bend: 60 },
      hand: { curl: 0.2 },
    },
    props: [{ kind: 'roller', at: 'shinBack' }],
  },
  'Incline_Push-Up_Medium': {
    camera: { azimuth: -72, elevation: 9 },
    // As the incline push-up, the hands a little wider than the shoulders.
    start: { plank: { shoulders: 'straight', raise: 0.45, width: 0.1 }, arm: { pole: [0.8, 0.2, -0.6] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.24, raise: 0.45, width: 0.1 }, arm: { pole: [0.8, 0.2, -0.6] }, hand: { flat: true } },
    props: [{ kind: 'box', min: [-0.5, 0, 0.25], max: [0.5, 0.45, 0.6], look: 'step' }],
  },

  Alternating_Kettlebell_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // A kettlebell racked on each forearm: one pressed overhead while the other comes down.
    start: {
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: NEUTRAL,
    },
    end: {
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }],
  },

  'One-Arm_Kettlebell_Row': {
    camera: { azimuth: -80, elevation: 10 },
    // As the one-arm dumbbell row, a kettlebell hanging from the hand.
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
      { kind: 'kettlebell', side: 'R', hang: true },
    ],
  },

  'Two-Arm_Kettlebell_Row': {
    camera: { azimuth: -66, elevation: 8 },
    // Bent over with a kettlebell hanging from each hand, both rowed up to the ribs.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 6 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.22, 0.77, 0.02], pole: [0.2, 1, -0.8] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', side: 'L', hang: true }, { kind: 'kettlebell', side: 'R', hang: true }],
  },

  Machine_Preacher_Curls: {
    camera: { azimuth: -70, elevation: 8 },
    // As the preacher curl, on a machine's handle.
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
      { kind: 'handle', length: 0.5 },
    ],
  },

  Narrow_Stance_Hack_Squats: {
    camera: { azimuth: -75, elevation: 8 },
    // As the hack squat, the feet close together.
    start: {
      root: { pitch: -30, offset: [0, -0.045, 0] },
      ground: false,
      leg: { ik: [0.08, 0.15, 0.38], pole: [0.4, 0, 1], foot: 0, twist: 10 },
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
      leg: { ik: [0.08, 0.15, 0.38], pole: [0.5, 0, 1], foot: 0, twist: 10 },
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
      { kind: 'post', from: [0.28, 0.279, 0.064], to: [0.28, 1.448, -0.611], radius: 0.025 },
      { kind: 'post', from: [-0.28, 0.279, 0.064], to: [-0.28, 1.448, -0.611], radius: 0.025 },
      { kind: 'post', from: [0.28, 0, 0.064], to: [0.28, 0.279, 0.064], radius: 0.03 },
      { kind: 'post', from: [-0.28, 0, 0.064], to: [-0.28, 0.279, 0.064], radius: 0.03 },
      { kind: 'post', from: [0.28, 0, -0.611], to: [0.28, 1.448, -0.611], radius: 0.03 },
      { kind: 'post', from: [-0.28, 0, -0.611], to: [-0.28, 1.448, -0.611], radius: 0.03 },
      { kind: 'box', min: [-0.35, 0, -0.7], max: [0.35, 0.03, 0.62], look: 'frame' },
    ],
  },

  Glute_Ham_Raise: {
    camera: { azimuth: -75, elevation: 10 },
    // On the glute-ham machine: the knees on its pad and the ankles under its roller, lowered
    // forward from upright and pulled back up with the hamstrings.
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

  Reverse_Hyperextension: {
    camera: { azimuth: -78, elevation: 10 },
    // Face down on a high bench with the hips at its end, holding on: the legs hang down, then
    // swing up straight until they're in line with the body.
    start: {
      root: { pitch: 90, offset: [0, 0.01, -0.3] },
      ground: false,
      spine: { neck: -15 },
      leg: { flex: 75, bend: 10, foot: -30 },
      arm: { ik: [0.2, 0.72, 0.45], pole: [0.5, 0, -1] },
      hand: FIST,
    },
    end: {
      root: { pitch: 90, offset: [0, 0.01, -0.3] },
      ground: false,
      spine: { neck: -15 },
      leg: { flex: -8, foot: -30 },
      arm: { ik: [0.2, 0.72, 0.45], pole: [0.5, 0, -1] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.69, -0.2], max: [0.18, 0.75, 0.75], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, 0.0], to: [0, 0.69, 0.0], radius: 0.03 },
      { kind: 'post', from: [0, 0, 0.6], to: [0, 0.69, 0.6], radius: 0.03 },
      { kind: 'box', min: [-0.24, 0, -0.1], max: [0.24, 0.03, 0.7], look: 'frame' },
    ],
  },

  Romanian_Deadlift_from_Deficit: {
    camera: { azimuth: -66, elevation: 8 },
    // As the Romanian deadlift, standing on a low platform so the bar goes lower than the feet.
    start: {
      root: { pitch: -4, offset: [0, 0.05, 0] },
      ground: 'support',
      spine: { chest: -4 },
      leg: { ik: [0.085, 0.126, -0.043], pole: [0.3, 0, 1], foot: 0 },
      arm: { flex: 8, abduct: 2 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 76, offset: [0, 0.01, -0.29] },
      ground: 'support',
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.085, 0.126, -0.043], pole: [0.2, 0, 1], foot: 0 },
      arm: { ik: [0.2, 0.36, 0.07], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'box', min: [-0.3, 0, -0.25], max: [0.3, 0.05, 0.25], look: 'step', support: true }, { kind: 'barbell' }],
  },

  'Bench_Press_-_Powerlifting': {
    camera: { azimuth: -68, elevation: 18 },
    // As the bench press with the powerlifter's set-up: the back arched, the feet drawn back
    // under the knees, the grip a little wider, the bar touched low on the chest.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      spine: { lumbar: -12, chest: -8 },
      leg: { ik: [0.28, 0.076, 0.3], pole: [0.3, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.15, 0.55, 0.06] }, pole: [1, -1, 0.4] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      spine: { lumbar: -12, chest: -8 },
      leg: { ik: [0.28, 0.076, 0.3], pole: [0.3, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.15, 0.24, 0.14] }, pole: [1, -1, 0.6] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  Olympic_Squat: {
    camera: { azimuth: -62, elevation: 8 },
    // The high-bar squat of weightlifters: feet about hip-width, the torso upright, all the way down.
    start: { leg: { ik: [0.11, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 12 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 22, offset: [0, -0.54, -0.1] },
      spine: { lumbar: -6, chest: -4, neck: -10, head: -10 },
      leg: { ik: [0.11, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Overhead_Squat: {
    camera: { azimuth: -55, elevation: 8 },
    // A barbell held overhead on straight arms, a wide grip, squatting down with the torso upright.
    start: {
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 20 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.04] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 18, offset: [0, -0.5, -0.1] },
      spine: { lumbar: -8, chest: -8, neck: -5 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 20 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.1] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  'One-Arm_Overhead_Kettlebell_Squats': {
    camera: { azimuth: -50, elevation: 8 },
    // One kettlebell held overhead on a straight arm, the other arm out for balance, squatting down.
    start: {
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 20 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, -0.02] }, pole: [1, -0.3, 0] },
      armR: { abduct: 25, flex: 10 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: 20, offset: [0, -0.48, -0.1] },
      spine: { lumbar: -6, neck: -5 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 20 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, -0.06] }, pole: [1, -0.3, 0] },
      armR: { abduct: 25, flex: 40 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'kettlebell', side: 'L' }],
  },

  Front_Squats_With_Two_Kettlebells: {
    camera: { azimuth: -55, elevation: 8 },
    // A kettlebell racked on each forearm at the shoulders, squatting down with the torso upright.
    start: {
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 18, offset: [0, -0.46, -0.12] },
      spine: { lumbar: -4, neck: -6 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }],
  },

  Kettlebell_Arnold_Press: {
    camera: { azimuth: -45, elevation: 8 },
    // As the Arnold press, a kettlebell on each forearm.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.03, 0.06, 0.2] }, pole: [0.1, -1, 0.4] },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' },
      { kind: 'post', from: [0, 0.46, -0.22], to: [0, 0.2, -0.22], radius: 0.025 },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'kettlebell', side: 'L' },
      { kind: 'kettlebell', side: 'R' },
    ],
  },

  Kettlebell_Sumo_High_Pull: {
    camera: { azimuth: -50, elevation: 8 },
    // A wide stance, toes out, one kettlebell held in both hands: from low between the legs,
    // standing up and pulling it to the chin, the elbows high.
    start: {
      root: { pitch: 35, offset: [0, -0.3, -0.12] },
      spine: { neck: -15 },
      leg: { ik: [0.3, 0.076, -0.03], pole: [1, 0, 1], foot: 0, twist: 35 },
      arm: { flex: 35, abduct: -2 },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, -0.05, 0] },
      leg: { ik: [0.3, 0.076, -0.03], pole: [1, 0, 1], foot: 0, twist: 35 },
      arm: { ik: { from: 'shoulder', offset: [-0.08, -0.02, 0.3] }, pole: [1, 0.6, -0.3] },
      hand: OVERHAND,
    },
    props: [{ kind: 'kettlebell', hang: true }],
  },

  Bottoms_Up: {
    camera: { azimuth: -70, elevation: 14 },
    // Lying on the back, the straight legs pointing up: the hips lifted off the floor, the feet
    // pushed toward the ceiling.
    start: { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { flex: 88, foot: -20 }, arm: { flex: -5 }, hand: { flat: true } },
    end: {
      root: { pitch: -120, offset: [0, -0.68, 0.06] },
      spine: { lumbar: 20, chest: 10 },
      leg: { flex: 100, foot: -20 },
      arm: { flex: -40 },
      hand: { flat: true },
    },
  },

  Gorilla_Chin_Crunch: {
    camera: { azimuth: -60, elevation: 2 },
    // Hanging from a chin-up grip: pulled up with the knees drawn up to the chest at the same time.
    start: {
      root: { pitch: -6, offset: [0, 0.29, -0.02] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.2, 2.26, 0.08], pole: [0.5, -1, 0.6] },
      hand: FIST,
    },
    end: {
      root: { pitch: -30, offset: [0, 0.68, 0.06] },
      spine: { lumbar: 15, chest: 10, neck: -15 },
      ground: false,
      leg: { flex: 110, bend: 110, foot: -35 },
      arm: { ik: [0.2, 2.26, 0.08], pole: [0.5, -1, 0.4] },
      hand: FIST,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'Press_Sit-Up': {
    camera: { azimuth: -70, elevation: 12 },
    // As the sit-up, holding a light barbell up on straight arms over the chest, and pressing it
    // overhead as the body comes up.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { flex: 85, abduct: 8 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -35, offset: [0, -0.75, 0] },
      spine: { chest: 20, neck: 10 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { flex: 150, abduct: 8 },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  Kettlebell_Overhead_Triceps_Extension: {
    camera: { azimuth: -70, elevation: 6 },
    // Standing, a kettlebell held by its handle overhead in both hands, lowered behind the head.
    start: { arm: { flex: 172, abduct: 1, bend: 3 }, hand: { curl: 0.8, pronate: 170 } },
    end: { arm: { flex: 165, abduct: 1, bend: 125 }, hand: { curl: 0.8, pronate: 170 } },
    props: [{ kind: 'kettlebell', hang: true }],
  },
  Double_Kettlebell_Push_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // A kettlebell racked on each forearm, a quick dip of the knees, then driven up overhead.
    start: {
      root: { offset: [0, -0.09, 0] },
      leg: { ik: [0.15, 0.076, 0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] },
      hand: NEUTRAL,
    },
    end: {
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }],
  },

  Kettlebell_Thruster: {
    camera: { azimuth: -55, elevation: 8 },
    // From the bottom of a front squat with two kettlebells racked, standing up and pressing them overhead in one go.
    start: {
      root: { pitch: 18, offset: [0, -0.46, -0.12] },
      spine: { lumbar: -4, neck: -6 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] },
      hand: NEUTRAL,
    },
    end: {
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.02] }, pole: [1, -0.3, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }],
  },

  Alternating_Kettlebell_Row: {
    camera: { azimuth: -66, elevation: 8 },
    // Bent over, a kettlebell hanging from each hand: one rowed up while the other comes down.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.22, 0.77, 0.02], pole: [0.2, 1, -0.8] },
      armR: { flex: 70, abduct: 6 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 6 },
      armR: { ik: [0.22, 0.77, 0.02], pole: [0.2, 1, -0.8] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', side: 'L', hang: true }, { kind: 'kettlebell', side: 'R', hang: true }],
  },

  'One-Arm_Kettlebell_Push_Press': {
    camera: { azimuth: -50, elevation: 8 },
    // One kettlebell racked, a dip of the knees, then driven overhead; the other arm out to the side.
    start: {
      root: { offset: [0, -0.09, 0] },
      leg: { ik: [0.15, 0.076, 0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] },
      armR: { abduct: 20 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      armR: { abduct: 20 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'kettlebell', side: 'L' }],
  },

  Kettlebell_Seesaw_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // A kettlebell racked on each forearm, pressed up in turn like a seesaw: one goes up as the other comes down.
    start: {
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      hand: NEUTRAL,
    },
    end: {
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }],
  },

  Machine_Bicep_Curl: {
    camera: { azimuth: -70, elevation: 8 },
    // Seated at the curl machine, the upper arms down its pad, the handle curled up.
    start: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 15 },
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 105 },
      hand: { curl: 1, flex: 10 },
    },
    props: [
      { kind: 'box', min: [-0.18, 0.36, -0.2], max: [0.18, 0.42, 0.15], look: 'pad', fit: 'under' },
      ...SEAT_POST(-0.02, 0.36),
      { kind: 'box', min: [-0.25, 0.682, 0.152], max: [0.25, 0.742, 0.352], look: 'pad', tilt: -45 },
      { kind: 'post', from: [0, 0, 0.5], to: [0, 0.7, 0.24], radius: 0.03 },
      { kind: 'handle', length: 0.5 },
    ],
  },

  Standing_Concentration_Curl: {
    camera: { azimuth: -40, elevation: 10 },
    // Bent forward from the hips, one hand on its knee, the other arm hanging straight down with a
    // dumbbell, curled up toward the shoulder.
    start: {
      root: { pitch: 70, offset: [0, -0.1, -0.28] },
      spine: { neck: -25 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.3, 0, 1], foot: 0 },
      arm: { ik: [0.15, 0.5, 0.12], pole: [0.5, 0, -1] },
      hand: { flat: true },
      armR: { flex: 70, abduct: 2, bend: 8 },
      handR: FIST,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.1, -0.28] },
      spine: { neck: -25 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.3, 0, 1], foot: 0 },
      arm: { ik: [0.15, 0.5, 0.12], pole: [0.5, 0, -1] },
      hand: { flat: true },
      armR: { flex: 70, abduct: 2, bend: 130 },
      handR: FIST,
    },
    props: [{ kind: 'dumbbells', side: 'R' }],
  },

  Speed_Squats: {
    camera: { azimuth: -62, elevation: 8 },
    // A light bar on the back, squatted to parallel and back up fast.
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 38, offset: [0, -0.42, -0.16] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: 'stand', pole: [0.35, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  'Wide-Grip_Decline_Barbell_Pullover': {
    camera: { azimuth: -68, elevation: 18 },
    // On a decline bench, a barbell held wide on straight arms: from over the chest to behind the head and back.
    start: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.2, 0.52, 0.1] }, pole: [1, 0.3, -0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -110, offset: [0, -0.26, 0] },
      ground: false,
      leg: { ik: [0.1, 0.55, 0.45], pole: [0, 1, 0.3], foot: -30 },
      arm: { ik: { from: 'shoulder', offset: [0.2, -0.05, -0.55] }, pole: [1, 1, 0] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.15, 0.33, -0.885], max: [0.15, 0.39, 0.315], look: 'pad', tilt: 20, fit: 'under' },
      { kind: 'roller', at: 'shinFront' },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.5, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.2, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.21, 0, 0.45], to: [0.21, 0.75, 0.45], radius: 0.02 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.55], look: 'frame' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Elevated_Back_Lunge: {
    camera: { azimuth: -72, elevation: 8 },
    // Standing on a low platform with a barbell on the back, stepping back off it into a deep lunge.
    start: { ground: 'support', arm: ON_BACK, hand: FIST },
    end: {
      root: { offset: [0, -0.2, -0.38] },
      ground: false,
      leg: { ik: [0.09, 0.226, 0], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.085, 0.2, -0.95], pole: [0, 0, 1], foot: -60 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'box', min: [-0.3, 0, -0.2], max: [0.3, 0.15, 0.25], look: 'step', support: true }, { kind: 'barbell' }],
  },

  Barbell_Hack_Squat: {
    camera: { azimuth: -72, elevation: 8 },
    // The barbell held behind the legs on straight arms, squatting down and standing back up.
    start: {
      leg: { ik: [0.15, 0.076, -0.02], pole: [0.4, 0, 1], foot: 0, twist: 12 },
      arm: { ik: [0.22, 0.66, -0.15], pole: [0.3, 0, 1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 22, offset: [0, -0.42, -0.06] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, -0.02], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: [0.22, 0.3, -0.3], pole: [0.3, 0, 1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Clean_Deadlift: {
    camera: { azimuth: -66, elevation: 8 },
    // As the deadlift from the clean's start: hips lower, chest up, the bar over the middle of the feet.
    start: {
      root: { pitch: 50, offset: [0, -0.33, -0.32] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.4, 0, 1] },
      arm: { ik: [0.22, 0.24, 0.07], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: { root: { pitch: -4 }, spine: { chest: -4 }, arm: { flex: 6, abduct: 2 }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  Clean_Pull: {
    camera: { azimuth: -66, elevation: 8 },
    // From the clean's start, pulled up fast to full extension: up on the toes, leaning a little back, arms straight.
    start: {
      root: { pitch: 50, offset: [0, -0.33, -0.32] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.4, 0, 1] },
      arm: { ik: [0.22, 0.24, 0.07], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: { root: { pitch: -10 }, spine: { chest: -6, neck: -5 }, leg: { foot: -35 }, arm: { flex: 4, abduct: 3 }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  Hang_Clean: {
    camera: { azimuth: -55, elevation: 8 },
    // From the bar hanging above the knees, hips back, pulled up and caught on the front of the
    // shoulders in a quarter squat, the elbows high.
    start: {
      root: { pitch: 35, offset: [0, -0.1, -0.16] },
      spine: { neck: -15 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { flex: 32, abduct: 3 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.16, -0.05] },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    props: [{ kind: 'barbell' }],
  },

  Power_Clean: {
    camera: { azimuth: -55, elevation: 8 },
    // From the floor, pulled up in one go and caught on the front of the shoulders in a quarter squat.
    start: {
      root: { pitch: 50, offset: [0, -0.33, -0.32] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.4, 0, 1] },
      arm: { ik: [0.22, 0.24, 0.07], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.16, -0.05] },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    props: [{ kind: 'barbell' }],
  },

  Power_Snatch: {
    camera: { azimuth: -55, elevation: 8 },
    // A wide grip from the floor, pulled up in one go and caught overhead on straight arms in a quarter squat.
    start: {
      root: { pitch: 52, offset: [0, -0.36, -0.31] },
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: [0.36, 0.24, 0.07], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.16, -0.05] },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.05] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Muscle_Snatch: {
    camera: { azimuth: -55, elevation: 8 },
    // A wide grip from the floor, pulled and turned over straight up overhead, standing tall with no dip under it.
    start: {
      root: { pitch: 52, offset: [0, -0.36, -0.31] },
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: [0.36, 0.24, 0.07], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.04] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  'Push_Press_-_Behind_the_Neck': {
    camera: { azimuth: -60, elevation: 8 },
    // The bar behind the neck, a quick dip of the knees, then driven up overhead.
    start: {
      root: { offset: [0, -0.09, 0] },
      spine: { neck: 10 },
      leg: { ik: [0.15, 0.076, 0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.12, -0.1] }, pole: [1, -1, 0] },
      hand: OVERHAND,
    },
    end: { arm: { ik: { from: 'shoulder', offset: [0.1, 0.6, -0.02] }, pole: [1, -0.3, 0] }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  Jerk_Dip_Squat: {
    camera: { azimuth: -55, elevation: 8 },
    // The bar racked on the front of the shoulders: a short, straight dip of the knees, the torso upright.
    start: {
      leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    end: {
      root: { offset: [0, -0.11, 0.02] },
      leg: { ik: [0.15, 0.076, -0.01], pole: [0.5, 0, 1], foot: 0, twist: 10 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    props: [{ kind: 'barbell' }],
  },

  Clean_and_Press: {
    camera: { azimuth: -60, elevation: 8 },
    // From the floor, cleaned to the shoulders and pressed overhead.
    start: {
      root: { pitch: 50, offset: [0, -0.33, -0.32] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.4, 0, 1] },
      arm: { ik: [0.22, 0.24, 0.07], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: { spine: { neck: -5 }, arm: { ik: { from: 'shoulder', offset: [0.08, 0.6, 0.02] }, pole: [0.5, -0.3, 0.3] }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },
  Clean: {
    camera: { azimuth: -55, elevation: 8 },
    // From the floor, pulled up and caught on the front of the shoulders at the bottom of a full front squat.
    start: {
      root: { pitch: 50, offset: [0, -0.33, -0.32] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.4, 0, 1] },
      arm: { ik: [0.22, 0.24, 0.07], pole: [0.2, 0, -1] },
      hand: OVERHAND,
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

  Snatch: {
    camera: { azimuth: -55, elevation: 8 },
    // A wide grip from the floor, pulled up in one go and caught overhead at the bottom of a squat.
    start: {
      root: { pitch: 52, offset: [0, -0.36, -0.31] },
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: [0.36, 0.24, 0.07], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 18, offset: [0, -0.5, -0.1] },
      spine: { lumbar: -8, chest: -8, neck: -5 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 20 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.1] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Snatch_Deadlift: {
    camera: { azimuth: -66, elevation: 8 },
    // The deadlift with a snatch's wide grip, from the floor to standing tall.
    start: {
      root: { pitch: 52, offset: [0, -0.36, -0.31] },
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: [0.36, 0.24, 0.07], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -4 },
      spine: { chest: -4 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { flex: 6, abduct: 16 },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Snatch_Pull: {
    camera: { azimuth: -66, elevation: 8 },
    // With a snatch grip, pulled fast from the floor to full extension: up on the toes, arms straight.
    start: {
      root: { pitch: 52, offset: [0, -0.36, -0.31] },
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: [0.36, 0.24, 0.07], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    end: { root: { pitch: -10 }, spine: { chest: -6, neck: -5 }, leg: { foot: -35 }, arm: { flex: 4, abduct: 16 }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  Hang_Snatch: {
    camera: { azimuth: -55, elevation: 8 },
    // A wide grip, the bar hanging above the knees with the hips back: pulled and caught overhead in a quarter squat.
    start: {
      root: { pitch: 35, offset: [0, -0.1, -0.16] },
      spine: { neck: -15 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { flex: 30, abduct: 16 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.16, -0.05] },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.05] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Power_Jerk: {
    camera: { azimuth: -55, elevation: 8 },
    // From the bar racked on the front of the shoulders, a dip and drive, and the bar caught
    // overhead on locked arms in a quarter squat.
    start: {
      leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    end: {
      root: { offset: [0, -0.13, -0.02] },
      leg: { ik: [0.17, 0.076, -0.01], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: { from: 'shoulder', offset: [0.1, 0.58, -0.03] }, pole: [1, -0.3, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Squat_Jerk: {
    camera: { azimuth: -55, elevation: 8 },
    // From the front rack, driven up and caught overhead at the bottom of a full squat.
    start: {
      leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    end: {
      root: { pitch: 16, offset: [0, -0.5, -0.1] },
      spine: { lumbar: -8, chest: -8, neck: -5 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 20 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.56, -0.08] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  'Two-Arm_Kettlebell_Military_Press': {
    camera: { azimuth: -50, elevation: 8 },
    // A kettlebell racked on each forearm, both pressed overhead together, the legs straight.
    start: {
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] },
      hand: NEUTRAL,
    },
    end: {
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }],
  },

  'Two-Arm_Kettlebell_Clean': {
    camera: { azimuth: -50, elevation: 8 },
    // Two kettlebells on the floor between the feet: pulled up and caught racked on the forearms.
    start: {
      root: { pitch: 55, offset: [0, -0.27, -0.3] },
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 },
      arm: { ik: [0.12, 0.36, 0.17], pole: [0.2, 0, -1] },
      hand: NEUTRAL,
      props: [{ kind: 'kettlebell', side: 'L', hang: true }, { kind: 'kettlebell', side: 'R', hang: true }],
    },
    end: {
      leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] },
      hand: NEUTRAL,
      props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }],
    },
  },

  'Wide-Grip_Rear_Pull-Up': {
    camera: { azimuth: -55, elevation: 2 },
    // A wide grip, pulled up with the head ahead of the bar until the bar meets the back of the neck.
    start: {
      root: { pitch: -4, offset: [0, 0.32, 0.06] },
      ground: false,
      spine: { neck: 15 },
      leg: { flex: 10, bend: 75, foot: -35 },
      arm: { ik: [0.42, 2.26, 0.08], pole: [0.9, -1, 0.2] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 0, offset: [0, 0.68, 0.16] },
      ground: false,
      spine: { neck: 25, head: 10 },
      leg: { flex: 10, bend: 75, foot: -35 },
      arm: { ik: [0.42, 2.26, 0.08], pole: [0.9, -1, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'Wide-Grip_Pulldown_Behind_The_Neck': {
    camera: { azimuth: -58, elevation: 6 },
    // As the wide-grip pulldown, the head forward and the bar pulled down behind it to the neck.
    start: {
      root: { pitch: -4, offset: [0, -0.29, 0] },
      spine: { neck: 15 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.42, 1.98, 0.08], pole: [0.8, -1, -0.2] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 2, offset: [0, -0.29, 0] },
      spine: { neck: 28, head: 10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.42, 1.3, -0.1], pole: [0.8, -1, 0] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'handle', length: 1.2 },
      { kind: 'cable', from: [0, 2.42, 0.0] },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },

  Straight_Bar_Dip: {
    camera: { azimuth: -62, elevation: 6 },
    // Over a single straight bar, the hands just outside the hips: lowered until the bar is at the
    // chest, leaning forward over it, and pushed back up.
    start: { root: { offset: [0, 0.44, -0.1] }, ground: false, leg: { flex: 15, bend: 60, foot: -30 }, arm: { ik: [0.22, 1.27, 0.0], pole: [0, 0.3, -1] }, hand: OVERHAND },
    end: {
      root: { pitch: 30, offset: [0, 0.22, -0.27] },
      ground: false,
      leg: { flex: -5, bend: 80, foot: -30 },
      arm: { ik: [0.22, 1.27, 0.0], pole: [0.3, 0.3, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: [0, 1.25, 0.0], length: 1.0 }],
  },

  Support_Hold: {
    camera: { azimuth: -60, elevation: 6 },
    // Held at the top of a dip on straight arms, the shoulders pressed down, the body still.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 10, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { offset: [0, 0.47, 0.02] },
      ground: false,
      spine: { chest: -4 },
      leg: { flex: 10, bend: 70, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  'L-Sit': {
    camera: { azimuth: -70, elevation: 6 },
    // Held up on straight arms on parallel bars, the straight legs raised level in front.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 10, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { pitch: -8, offset: [0, 0.47, 0.0] },
      ground: false,
      spine: { chest: 8 },
      leg: { flex: 92, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  'Tuck_L-Sit': {
    camera: { azimuth: -70, elevation: 6 },
    // As the L-sit, the knees tucked up to the chest instead.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 10, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { pitch: -6, offset: [0, 0.47, 0.0] },
      ground: false,
      spine: { chest: 10 },
      leg: { flex: 105, bend: 120, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  'Seated_One-Arm_Dumbbell_Palms-Up_Wrist_Curl': {
    camera: { azimuth: -70, elevation: 20 },
    // As the seated palms-up wrist curl, one dumbbell, the other hand resting on its thigh.
    start: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: -45 },
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: 50 },
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells', side: 'L' },
    ],
  },

  Zottman_Preacher_Curl: {
    camera: { azimuth: -70, elevation: 8 },
    // On the preacher bench with dumbbells: curled up palms up, then turned palms down at the top
    // and lowered that way.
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
      hand: { curl: 1, pronate: 170 },
    },
    props: [
      { kind: 'box', min: [-0.18, 0.36, -0.2], max: [0.18, 0.42, 0.15], look: 'pad', fit: 'under' },
      ...SEAT_POST(-0.02, 0.36),
      { kind: 'box', min: [-0.25, 0.682, 0.152], max: [0.25, 0.742, 0.352], look: 'pad', tilt: -45 },
      { kind: 'post', from: [0, 0, 0.5], to: [0, 0.7, 0.24], radius: 0.03 },
      { kind: 'dumbbells' },
    ],
  },

  Wide_Stance_Stiff_Legs: {
    camera: { azimuth: -60, elevation: 8 },
    // As the stiff-legged deadlift, the feet set wide and turned out.
    start: { leg: { ik: [0.3, 0.076, -0.02], pole: [0.8, 0, 1], foot: 0, twist: 25 }, arm: { flex: 10, abduct: 2 }, hand: OVERHAND },
    end: {
      root: { pitch: 80, offset: [0, -0.06, -0.26] },
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.3, 0.076, -0.02], pole: [0.8, 0, 1], foot: 0, twist: 25 },
      arm: { ik: [0.2, 0.28, 0.1], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Lying_Cambered_Barbell_Row: {
    camera: { azimuth: -80, elevation: 12 },
    // As the seal row, the bar rowed up past the bench to the chest (a cambered bar would clear it).
    start: {
      root: { pitch: 90, offset: [0, -0.03, -0.45] },
      ground: false,
      spine: { neck: -25 },
      arm: { flex: 90, abduct: 8 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 90, offset: [0, -0.03, -0.45] },
      ground: false,
      spine: { neck: -25 },
      arm: { ik: [0.26, 0.6, 0.0], pole: [0.4, 1, -0.6] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.65, -1.4], max: [0.18, 0.71, 0.05], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.66, -0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -1.2], to: [0, 0.66, -1.2], radius: 0.03 },
      { kind: 'barbell' },
    ],
  },

  Speed_Box_Squat: {
    camera: { azimuth: -62, elevation: 8 },
    // As the box squat with a light bar, sat back onto the box and driven up fast.
    start: { leg: { ik: [0.2, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 18 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 40, offset: [0, -0.43, -0.22] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: [0.2, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 18 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell', plates: 'small' }, { kind: 'box', min: [-0.22, 0, -0.6], max: [0.22, 0.4, -0.2], look: 'step', fit: 'under' }],
  },
  'Hang_Clean_-_Below_the_Knees': {
    camera: { azimuth: -55, elevation: 8 },
    // From the bar hanging just below the knees, the back flat and leaned forward, pulled up and
    // caught on the front of the shoulders in a quarter squat.
    start: {
      root: { pitch: 45, offset: [0, -0.2, -0.24] },
      spine: { neck: -18 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { ik: [0.22, 0.42, 0.155], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.16, -0.05] },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    props: [{ kind: 'barbell' }],
  },

  'Hang_Snatch_-_Below_Knees': {
    camera: { azimuth: -55, elevation: 8 },
    // A wide grip, the bar hanging just below the knees: pulled and caught overhead in a quarter squat.
    start: {
      root: { pitch: 45, offset: [0, -0.2, -0.24] },
      spine: { neck: -18 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.36, 0.42, 0.155], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.16, -0.05] },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.05] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Calf_Raise_On_A_Dumbbell: {
    camera: { azimuth: -72, elevation: 6 },
    // The ball of one foot on the handle of a dumbbell lying on the floor, a hand on a post for
    // balance: the heel down to the floor, then up on the toes.
    start: {
      root: { offset: [0, 0.07, -0.052] },
      ground: false,
      leg: { foot: 15 },
      legR: { bend: 70, foot: -30 },
      arm: { ik: [0.4, 1.03, 0.2], pole: [0.3, -1, -0.6] },
      armR: HANG,
      hand: { curl: 0.6 },
    },
    end: {
      root: { offset: [0, 0.183, 0.022] },
      ground: false,
      leg: { foot: -35 },
      legR: { bend: 70, foot: -30 },
      arm: { ik: [0.4, 1.03, 0.2], pole: [0.3, -1, -0.6] },
      armR: HANG,
      hand: { curl: 0.6 },
    },
    props: [
      { kind: 'post', from: [-0.2, 0.1, 0.06], to: [0.26, 0.1, 0.06], radius: 0.017 },
      { kind: 'post', from: [-0.24, 0.1, 0.06], to: [-0.2, 0.1, 0.06], radius: 0.1 },
      { kind: 'post', from: [0.26, 0.1, 0.06], to: [0.3, 0.1, 0.06], radius: 0.1 },
      { kind: 'post', from: [0.43, 0, 0.2], to: [0.43, 1.02, 0.2], radius: 0.022, held: true },
    ],
  },

  'Dumbbell_Seated_One-Leg_Calf_Raise': {
    camera: { azimuth: -70, elevation: 8 },
    // On a bench, the ball of the right foot on a block, a dumbbell held on that knee; the other foot flat.
    start: {
      root: { offset: [0, -0.322, 0] },
      ground: false,
      leg: { ik: [0.14, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      legR: { ik: [0.12, 0.16, 0.437], pole: [0, 1, 0.3], foot: 25 },
      arm: { ik: [0.2, 0.6, 0.3], pole: [0.3, -0.5, -1] },
      hand: { flat: true },
      armR: { ik: [0.12, 0.73, 0.42], pole: [0.3, -0.5, -1] },
      handR: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.322, 0] },
      ground: false,
      leg: { ik: [0.14, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      legR: { ik: [0.12, 0.321, 0.522], pole: [0, 1, 0.3], foot: -40 },
      arm: { ik: [0.2, 0.6, 0.3], pole: [0.3, -0.5, -1] },
      hand: { flat: true },
      armR: { ik: [0.12, 0.83, 0.38], pole: [0.3, -0.5, -1] },
      handR: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.2, to: -0.95, top: 0.43, fit: 'under' },
      { kind: 'box', min: [-0.3, 0, 0.565], max: [-0.02, 0.145, 0.75], look: 'step' },
      { kind: 'dumbbells', side: 'R' },
    ],
  },

  Front_Plate_Raise: {
    camera: { azimuth: -62, elevation: 8 },
    // A plate held at its sides, raised on straight arms from in front of the waist to eye height.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.06, -0.5, 0.25] }, pole: [1, -1, 0] }, hand: { curl: 0.7, pronate: 90 } },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.06, 0.08, 0.6] }, pole: [1, -1, 0] }, hand: { curl: 0.7, pronate: 90 } },
    props: [{ kind: 'plate' }],
  },

  Front_Incline_Dumbbell_Raise: {
    camera: { azimuth: -68, elevation: 12 },
    // Sitting back on an incline bench, the dumbbells just over the thighs, raised on straight arms
    // until they're over the shoulders.
    start: { ...INCLINE_SEAT, arm: { flex: 18, abduct: 8 }, hand: OVERHAND },
    end: { ...INCLINE_SEAT, arm: { flex: 125, abduct: 8 }, hand: OVERHAND },
    props: [...INCLINE_BENCH(), { kind: 'dumbbells' }],
  },

  Decline_Reverse_Crunch: {
    camera: { azimuth: -68, elevation: 18 },
    // Head up on a decline bench, holding its top: from the legs straight out level, the knees
    // pulled in to the chest and the hips curled up off the pad.
    start: {
      root: { pitch: -72, offset: [0, -0.41, 0] },
      ground: false,
      leg: { flex: 18, bend: 4, foot: -30 },
      arm: { ik: { from: 'head', offset: [0.12, 0.08, -0.2] }, pole: [1, 1, 0] },
      hand: FIST,
    },
    end: {
      root: { pitch: -125, offset: [0, -0.24, 0.05] },
      ground: false,
      spine: { lumbar: 22, chest: 10 },
      leg: { flex: 120, bend: 120, foot: -30 },
      arm: { ik: { from: 'head', offset: [0.12, 0.08, -0.2] }, pole: [1, 1, 0] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.15, 0.4, -0.9], max: [0.15, 0.46, 0.3], look: 'pad', tilt: -20, fit: 'under' },
      { kind: 'post', from: [0, 0, -0.35], to: [0, 0.3, -0.35], radius: 0.03 },
      { kind: 'post', from: [0, 0, 0.15], to: [0, 0.3, 0.15], radius: 0.03 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.3], look: 'frame' },
    ],
  },

  'Frog_Sit-Ups': {
    camera: { azimuth: -60, elevation: 16 },
    // On the back, the knees out to the sides and the feet together, the arms crossed on the
    // chest: the shoulders curled up the first quarter of a sit-up.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.04, 0.076, 0.32], pole: [1, 0, 0.1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.28, 0.08, 0.02] }, pole: [0.3, 1, 0.6] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { chest: 32, neck: 12, head: 6 },
      leg: { ik: [0.04, 0.076, 0.32], pole: [1, 0, 0.1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.28, 0.08, 0.02] }, pole: [0.3, 1, 0.6] },
      hand: { flat: true },
    },
  },

  'Close-Grip_Push-Up_off_of_a_Dumbbell': {
    camera: { azimuth: -70, elevation: 9 },
    // As the push-up, both hands on a dumbbell standing on its end under the chest, the elbows in.
    start: { plank: { shoulders: 'straight', width: -0.13, raise: 0.27 }, arm: { pole: [0.2, 0.3, -1] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.2, width: -0.13, raise: 0.27 }, arm: { pole: [0.2, 0.3, -1] }, hand: { flat: true } },
    props: [{ kind: 'dumbbell' }],
  },

  Deficit_Reverse_Lunge: {
    camera: { azimuth: -72, elevation: 8 },
    // Standing on a low step, stepping back off it into a lunge deeper than one from the floor.
    start: { ground: 'support', arm: HANG, hand: { curl: 0.3 } },
    end: {
      root: { offset: [0, -0.26, -0.38] },
      ground: false,
      leg: { ik: [0.09, 0.176, 0], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.085, 0.2, -0.95], pole: [0, 0, 1], foot: -60 },
      arm: HANG,
      hand: { curl: 0.3 },
    },
    props: [{ kind: 'box', min: [-0.3, 0, -0.2], max: [0.3, 0.1, 0.25], look: 'step', support: true }],
  },

  Flexor_Incline_Dumbbell_Curls: {
    camera: { azimuth: -70, elevation: 10 },
    // The incline dumbbell curl with the wrists bent back the whole way.
    start: { ...INCLINE_SEAT, arm: { flex: -45, abduct: 6 }, hand: { curl: 1, flex: -35 } },
    end: { ...INCLINE_SEAT, arm: { flex: -45, abduct: 6, bend: 128 }, hand: { curl: 1, flex: -35 } },
    props: [...INCLINE_BENCH(0.26), { kind: 'dumbbells' }],
  },

  Barbell_Curls_Lying_Against_An_Incline: {
    camera: { azimuth: -100, elevation: 12 },
    // Chest down on an incline bench, the bar hanging on straight arms, curled up in front of it.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4 }, hand: FIST },
    end: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4, bend: 125 }, hand: { curl: 1, flex: 10 } },
    props: [
      CHEST_PAD[0],
      { kind: 'post', from: [0, 0, 0.05], to: [0, 0.66, 0.1], radius: 0.03 },
      { kind: 'box', min: [-0.24, 0, -0.2], max: [0.24, 0.03, 0.3], look: 'frame' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  'Feet-Elevated_Inverted_Row': {
    camera: { azimuth: -75, elevation: 10 },
    // As the inverted row with the heels up on a bench, so the body hangs nearly level.
    start: {
      root: { pitch: -89, offset: [0, -0.346, 0.205] },
      ground: false,
      leg: { ik: [0.085, 0.501, 0.987], pole: [0, 1, 0], foot: 70 },
      arm: { ik: [0.3, 1.055, -0.09], pole: [0.8, -1, 0.2] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -70, offset: [0, -0.091, 0.253] },
      ground: false,
      leg: { ik: [0.085, 0.501, 0.987], pole: [0, 1, 0], foot: 70 },
      arm: { ik: [0.3, 1.055, -0.09], pole: [0.8, -1, 0.2] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'bar', at: [0, 1.055, -0.09], length: 1.3 },
      { kind: 'post', from: [0.65, 0, -0.09], to: [0.65, 1.055, -0.09], radius: 0.025 },
      { kind: 'post', from: [-0.65, 0, -0.09], to: [-0.65, 1.055, -0.09], radius: 0.025 },
      { kind: 'box', min: [-0.2, 0.38, 0.8], max: [0.2, 0.44, 1.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.2, 0, 0.85], max: [0.2, 0.38, 1.25], look: 'frame' },
    ],
  },

  Bent_Over_Dumbbell_Rear_Delt_Raise_With_Head_On_Bench: {
    camera: { azimuth: -150, elevation: 22 },
    // Standing bent forward, the forehead resting on the top of an incline bench: the dumbbells
    // raised out to the sides.
    start: {
      root: { pitch: 70, offset: [0, -0.1, -0.28] },
      spine: { neck: -10 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.3, 0, 1], foot: 0 },
      arm: { flex: 70, abduct: 8, bend: 10 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.1, -0.28] },
      spine: { neck: -10 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.3, 0, 1], foot: 0 },
      arm: { flex: 35, abduct: 80, bend: 15 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.15, 0.55, 0.5], max: [0.15, 1.2, 0.56], look: 'pad', tilt: -45, fit: 'front' },
      { kind: 'post', from: [0, 0, 0.85], to: [0, 0.75, 0.6], radius: 0.03 },
      { kind: 'box', min: [-0.24, 0, 0.6], max: [0.24, 0.03, 1.05], look: 'frame' },
      { kind: 'dumbbells' },
    ],
  },

  JM_Press: {
    camera: { azimuth: -55, elevation: 34 },
    // Lying on a bench, a close grip, the bar straight up over the upper chest: lowered by bending
    // the elbows, which tip toward the feet, to just above the chest.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0, 0.56, 0.1] }, pole: [0.4, -1, 0.6] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0, 0.24, 0.1] }, pole: [0.2, 0.5, 1] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  'Standing_One-Arm_Dumbbell_Curl_Over_Incline_Bench': {
    camera: { azimuth: -70, elevation: 10 },
    // Standing behind an incline bench, the chest against its top and the right upper arm down
    // its back: the dumbbell curled up to the shoulder.
    start: {
      root: { pitch: 15, offset: [0, -0.05, -0.06] },
      spine: { chest: 25, neck: -15, head: -5 },
      leg: { ik: [0.2, 0.076, -0.03], pole: [0.3, 0, 1], foot: 0 },
      arm: { ik: [0.2, 1.05, 0.3], pole: [0.3, -1, -0.3] },
      hand: { flat: true },
      armR: { flex: 75, bend: 10 },
      handR: FIST,
    },
    end: {
      root: { pitch: 15, offset: [0, -0.05, -0.06] },
      spine: { chest: 25, neck: -15, head: -5 },
      leg: { ik: [0.2, 0.076, -0.03], pole: [0.3, 0, 1], foot: 0 },
      arm: { ik: [0.2, 1.05, 0.3], pole: [0.3, -1, -0.3] },
      hand: { flat: true },
      armR: { flex: 75, bend: 120 },
      handR: { curl: 1, flex: 10 },
    },
    props: [
      { kind: 'box', min: [-0.2, 0.5, 0.3], max: [0.2, 1.2, 0.36], look: 'pad', tilt: -45, fit: 'front' },
      { kind: 'post', from: [0, 0, 0.7], to: [0, 0.75, 0.45], radius: 0.03 },
      { kind: 'box', min: [-0.24, 0, 0.4], max: [0.24, 0.03, 0.9], look: 'frame' },
      { kind: 'dumbbells', side: 'R' },
    ],
  },

  Straight_Raises_on_Incline_Bench: {
    camera: { azimuth: -110, elevation: 15 },
    // Chest down on an incline bench, a bar hanging on straight arms, raised out in front of the head.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 6 }, hand: OVERHAND },
    end: { ...CHEST_PAD_STANCE, arm: { flex: 150, abduct: 6 }, hand: OVERHAND },
    props: [...CHEST_PAD, { kind: 'barbell', plates: 'small' }],
  },

  One_Arm_Pronated_Dumbbell_Triceps_Extension: {
    camera: { azimuth: -68, elevation: 18 },
    // Lying on a bench, one dumbbell straight up, the palm toward the feet: lowered by bending only
    // the elbow, back past the forehead.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.04, 0.63, -0.12], pole: [1, 0.5, 0] },
      hand: { flat: true },
      armR: { ik: { from: 'shoulder', offset: [0.02, 0.56, 0.06] }, pole: [0.2, 0.3, 1] },
      handR: OVERHAND,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.04, 0.63, -0.12], pole: [1, 0.5, 0] },
      hand: { flat: true },
      armR: { ik: { from: 'shoulder', offset: [0.02, 0.18, -0.16] }, pole: [0.2, 1, 1] },
      handR: OVERHAND,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells', side: 'R' },
    ],
  },

  One_Arm_Supinated_Dumbbell_Triceps_Extension: {
    camera: { azimuth: -68, elevation: 18 },
    // As the pronated one with the palm toward the face.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.04, 0.63, -0.12], pole: [1, 0.5, 0] },
      hand: { flat: true },
      armR: { ik: { from: 'shoulder', offset: [0.02, 0.56, 0.06] }, pole: [0.2, 0.3, 1] },
      handR: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.04, 0.63, -0.12], pole: [1, 0.5, 0] },
      hand: { flat: true },
      armR: { ik: { from: 'shoulder', offset: [0.02, 0.18, -0.16] }, pole: [0.2, 1, 1] },
      handR: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells', side: 'R' },
    ],
  },

  Reverse_Plate_Curls: {
    camera: { azimuth: -62, elevation: 8 },
    // A plate held by its top edge, palms down, curled from in front of the hips up to the chest.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.1, -0.5, 0.16] }, pole: [0, -1, -0.4] }, hand: OVERHAND },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.1, -0.02, 0.16] }, pole: [0, -1, -0.4] }, hand: OVERHAND },
    props: [{ kind: 'plate' }],
  },
  'wger-1652': {
    camera: { azimuth: -66, elevation: 8 },
    // Dumbbell Romanian deadlift: the dumbbells slid down the thighs to below the knees, the back
    // flat and the knees soft, then the hips driven forward to stand.
    start: { root: { pitch: -3 }, arm: { flex: 6, abduct: 3 }, hand: OVERHAND },
    end: {
      root: { pitch: 72, offset: [0, -0.04, -0.27] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: { ik: [0.2, 0.42, 0.1], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1088': {
    camera: { azimuth: -25, elevation: 8 },
    // Dumbbell sumo deadlift: feet wide and turned out, one dumbbell standing on end between them,
    // gripped by its top and stood up with.
    start: {
      root: { pitch: 35, offset: [0, -0.45, -0.12] },
      spine: { neck: -20, head: -8 },
      leg: { ik: [0.36, 0.076, -0.03], pole: [0.9, 0, 0.6], foot: 0, twist: 38 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, -0.57, 0.08] }, pole: [1, 0, -1] },
      hand: { curl: 0.8 },
    },
    end: {
      root: { offset: [0, -0.07, 0] },
      leg: { ik: [0.36, 0.076, -0.03], pole: [0.9, 0, 0.6], foot: 0, twist: 38 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, -0.55, 0.15] }, pole: [1, 0, -1] },
      hand: { curl: 0.8 },
    },
    props: [{ kind: 'dumbbell' }],
  },

  'wger-1612': {
    camera: { azimuth: -25, elevation: 8 },
    // Kettlebell sumo deadlift: feet wide and turned out, the kettlebell lifted from between the feet.
    start: {
      root: { pitch: 35, offset: [0, -0.45, -0.12] },
      spine: { neck: -20, head: -8 },
      leg: { ik: [0.36, 0.076, -0.03], pole: [0.9, 0, 0.6], foot: 0, twist: 38 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, -0.6, 0.08] }, pole: [1, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, -0.07, 0] },
      leg: { ik: [0.36, 0.076, -0.03], pole: [0.9, 0, 0.6], foot: 0, twist: 38 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, -0.58, 0.15] }, pole: [1, 0, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'kettlebell', hang: true }],
  },

  'wger-386': {
    camera: { azimuth: -70, elevation: 9 },
    // Diamond push-up: the hands together under the chest, thumbs and fingers making a diamond.
    start: { plank: { shoulders: 'straight', width: -0.13 }, arm: { pole: [0.6, 0.3, -1] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.2, width: -0.13 }, arm: { pole: [0.6, 0.3, -1] }, hand: { flat: true } },
  },

  'wger-1468': {
    camera: { azimuth: -68, elevation: 18 },
    // Floor skull crusher: lying on the floor, the knees bent, the bar straight up over the chest,
    // lowered by bending only the elbows until it rests on the floor behind the head.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.56, 0.06] }, pole: [0.2, 0.3, 1] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.12, -0.3] }, pole: [0.2, 1, 1] },
      hand: FIST,
    },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  'wger-1498': {
    camera: { azimuth: -68, elevation: 18 },
    // Elbows-tucked dumbbell bench press: the dumbbells along the body, palms in, the elbows kept by the sides.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.0, 0.56, 0.06] }, pole: [0.3, -1, 0.5] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.24, 0.1] }, pole: [0.6, -1, 0.6] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'wger-1893': {
    camera: { azimuth: -60, elevation: 8 },
    // Overhead barbell press: feet together, the bar pressed from the upper chest to straight overhead.
    start: {
      leg: { ik: [0.09, 0.076, -0.03], pole: [0, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.03, 0.15] }, pole: [0.3, -1, 0.4] },
      hand: OVERHAND,
    },
    end: {
      spine: { neck: -5 },
      leg: { ik: [0.09, 0.076, -0.03], pole: [0, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.6, 0.02] }, pole: [0.5, -0.3, 0.3] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  'wger-445': {
    camera: { azimuth: -68, elevation: 18 },
    // Pause bench press: the bar held still on the chest for two seconds, then pressed up.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.15, 0.08] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.56, 0.02] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  'wger-1208': {
    camera: { azimuth: -50, elevation: 8 },
    // Prisoner squat: the fingers laced behind the head, the elbows wide, squatting below parallel.
    start: {
      leg: { ik: [0.13, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 8 },
      arm: { ik: { from: 'head', offset: [0.05, 0.02, -0.12] }, pole: [1, 0.2, 0.1] },
      hand: { curl: 0.5 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.5, -0.14] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.13, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 8 },
      arm: { ik: { from: 'head', offset: [0.05, 0.02, -0.12] }, pole: [1, 0.2, 0.1] },
      hand: { curl: 0.5 },
    },
  },

  'wger-1684': {
    camera: { azimuth: -55, elevation: 8 },
    // Dumbbell thruster: from the bottom of a squat with the dumbbells on the shoulders, standing up
    // and pressing them overhead in one go.
    start: {
      root: { pitch: 18, offset: [0, -0.46, -0.12] },
      spine: { lumbar: -4, neck: -6 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.0, 0.0, 0.17] }, pole: [0.4, -1, 0.3] },
      hand: NEUTRAL,
    },
    end: {
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.02] }, pole: [1, -0.3, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1825': {
    camera: { azimuth: -130, elevation: 20 },
    // Chest-supported rear delt raise: chest down on an incline bench, the dumbbells raised out to
    // the sides, thumbs up.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 6, bend: 10 }, hand: NEUTRAL },
    end: { ...CHEST_PAD_STANCE, arm: { flex: 20, abduct: 80, bend: 15 }, hand: NEUTRAL },
    props: [...CHEST_PAD, { kind: 'dumbbells' }],
  },

  'wger-1109': {
    camera: { azimuth: -25, elevation: 12 },
    // Cable concentration curl: seated, the right upper arm against the inner thigh, curling a
    // handle on a cable from a low pulley in front.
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
      { kind: 'cable', from: [-0.08, 0.1, 1.05], side: 'R' },
      COLUMN(1.1, 1.6),
    ],
  },

  'wger-1303': {
    camera: { azimuth: -120, elevation: 18 },
    // Helms row: standing bent over, the chest on the end of a high bench, the dumbbells rowed up to the ribs.
    start: {
      root: { pitch: 68, offset: [0, -0.1, -0.26] },
      spine: { neck: -12 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.3, 0, 1], foot: 0 },
      arm: { flex: 68, abduct: 4 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 68, offset: [0, -0.1, -0.26] },
      spine: { neck: -12 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.3, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.1, -0.12, -0.24] }, pole: [0.3, 1, -1] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.16, 0.9, 0.12], max: [0.16, 0.96, 0.75], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, 0.6], to: [0, 0.9, 0.6], radius: 0.03 },
      { kind: 'box', min: [-0.24, 0, 0.36], max: [0.24, 0.03, 0.84], look: 'frame' },
      { kind: 'dumbbells' },
    ],
  },

  'wger-1270': {
    camera: { azimuth: -20, elevation: 10 },
    // Low pulley cable fly: from the hands low and out to the sides, brought up and together in front of the chest.
    start: {
      root: { pitch: 5, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.45, 0.85, 0.05], pole: [0.5, -0.3, -1] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 5, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.07, 1.18, 0.55], pole: [1, -0.5, -0.4] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'cable', from: [0.95, 0.15, -0.1], side: 'L' },
      { kind: 'cable', from: [-0.95, 0.15, -0.1], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.17], max: [1.12, 2.15, -0.03], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.17], max: [-0.98, 2.15, -0.03], look: 'frame' },
    ],
  },

  'wger-1745': {
    camera: { azimuth: -62, elevation: 8 },
    // Cable front raise with a short bar: back to a low pulley, the bar raised in front to shoulder height.
    start: { arm: { flex: 8, abduct: 1 }, hand: OVERHAND },
    end: { arm: { flex: 92, abduct: 1 }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 0.36 }, { kind: 'cable', from: [0, 0.2, -0.5] }, COLUMN(-0.68, 2)],
  },

  'wger-1000': {
    camera: { azimuth: -72, elevation: 10 },
    // Floor dips: sitting on the floor, the hands behind the hips: the hips pushed up on straight
    // arms, then lowered back almost to the floor by bending the elbows.
    start: {
      root: { pitch: -50, offset: [0, -0.6, 0.05] },
      ground: false,
      spine: { neck: 10 },
      leg: { ik: [0.12, 0.076, 0.55], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.19, 0.015, -0.4], pole: [0, 0.2, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: -50, offset: [0, -0.762, 0.05] },
      ground: false,
      spine: { neck: 10 },
      leg: { ik: [0.12, 0.076, 0.55], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.19, 0.015, -0.4], pole: [0, 0.2, -1] },
      hand: { flat: true },
    },
  },

  'wger-1830': {
    camera: { azimuth: -72, elevation: 8 },
    // Barbell step-back lunge: a bar on the upper back, the right foot stepping back into a lunge.
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { offset: [0, -0.33, -0.38] },
      leg: { ik: [0.09, 0.076, 0], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.085, 0.2, -0.9], pole: [0, 0, 1], foot: -60 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  'wger-397': {
    camera: { azimuth: -45, elevation: 8 },
    // Low box squat, wide stance: the feet well outside the hips, sitting back all the way down onto
    // a box below knee height.
    start: { leg: { ik: [0.3, 0.076, -0.03], pole: [0.8, 0, 1], foot: 0, twist: 28 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 38, offset: [0, -0.5, -0.24] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: [0.3, 0.076, -0.03], pole: [0.8, 0, 1], foot: 0, twist: 28 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }, { kind: 'box', min: [-0.22, 0, -0.6], max: [0.22, 0.34, -0.2], look: 'step', fit: 'under' }],
  },

  Weighted_Sissy_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // A plate held on the chest: up on the toes, the knees forward and the body leaning back in line with the thighs.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.17, -0.12, 0.27] }, pole: [0.5, -1, 0] }, hand: { curl: 0.7, pronate: 90 } },
    end: {
      root: { pitch: -40 },
      leg: { bend: 85, foot: -10 },
      arm: { ik: { from: 'shoulder', offset: [-0.17, 0.0, 0.25] }, pole: [0.5, -1, 0] },
      hand: { curl: 0.7, pronate: 90 },
    },
    props: [{ kind: 'plate' }],
  },

  'wger-1906': {
    camera: { azimuth: -70, elevation: 14 },
    // Hip bridge: the hips held up on both heels, then one leg straightened out in line with the body.
    start: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.11, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { flex: -24 },
    },
    end: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.11, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      legR: { flex: 0, bend: 0, foot: -20 },
      arm: { flex: -24 },
    },
  },
  'T-Bar_Row_with_Handle': {
    camera: { azimuth: -70, elevation: 12 },
    // Straddling a bar wedged in a corner behind, bent over with the knees soft, a handle under the
    // plates: the plates rowed up toward the chest.
    start: {
      root: { pitch: 45, offset: [0, -0.2, -0.2] },
      spine: { neck: -25 },
      leg: { ik: [0.2, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.05, 0.45, 0.2], pole: [0.3, 0, -1] },
      hand: OVERHAND,
      props: [
        { kind: 'post', from: [0, 0.03, -1.3], to: [0, 0.45, 0.2], radius: 0.014 },
        { kind: 'post', from: [-0.07, 0.45, 0.2], to: [0.07, 0.45, 0.2], radius: 0.015, held: true },
        { kind: 'post', from: [0, 0.472, 0.277], to: [0, 0.482, 0.316], radius: 0.17 },
        { kind: 'post', from: [0, 0.45, 0.2], to: [0, 0.531, 0.489], radius: 0.025 },
      ],
    },
    end: {
      root: { pitch: 45, offset: [0, -0.2, -0.2] },
      spine: { neck: -25 },
      leg: { ik: [0.2, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.05, 0.64, 0.13], pole: [0.4, 1, -1] },
      hand: OVERHAND,
      props: [
        { kind: 'post', from: [0, 0.03, -1.3], to: [0, 0.64, 0.13], radius: 0.014 },
        { kind: 'post', from: [-0.07, 0.64, 0.13], to: [0.07, 0.64, 0.13], radius: 0.015, held: true },
        { kind: 'post', from: [0, 0.671, 0.204], to: [0, 0.687, 0.24], radius: 0.17 },
        { kind: 'post', from: [0, 0.64, 0.13], to: [0, 0.758, 0.406], radius: 0.025 },
      ],
    },
    props: [{ kind: 'box', min: [-0.12, 0, -1.42], max: [0.12, 0.06, -1.18], look: 'frame' }],
  },

  Meadows_Row: {
    camera: { azimuth: -110, elevation: 14 },
    // Side-on to the end of a bar wedged in a corner, the left foot forward with that forearm on the
    // knee: the end of the bar rowed up past the right hip, the elbow high.
    start: {
      root: { pitch: 65, offset: [0, -0.15, -0.15] },
      spine: { neck: -20 },
      leg: { ik: [0.15, 0.076, 0.3], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.15, 0.076, -0.45], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.15, 0.55, 0.42], pole: [0.3, -1, -0.3] },
      hand: { curl: 0.5 },
      armR: { ik: [0.18, 0.4, 0.25], pole: [0.3, 0, -1] },
      handR: NEUTRAL,
      props: [
        { kind: 'post', from: [0.6, 0.03, 1.6], to: [0.0148, 0.3076, 0.5872], radius: 0.014 },
        { kind: 'post', from: [0.0148, 0.3076, 0.5872], to: [-0.18, 0.4, 0.25], radius: 0.025 },
        { kind: 'post', from: [-0.107, 0.3654, 0.3765], to: [-0.1264, 0.3746, 0.3427], radius: 0.14 },
      ],
    },
    end: {
      root: { pitch: 65, offset: [0, -0.15, -0.15] },
      spine: { neck: -20 },
      leg: { ik: [0.15, 0.076, 0.3], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.15, 0.076, -0.45], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.15, 0.55, 0.42], pole: [0.3, -1, -0.3] },
      hand: { curl: 0.5 },
      armR: { ik: [0.34, 0.7, 0.05], pole: [0.3, 1, -0.8] },
      handR: NEUTRAL,
      props: [
        { kind: 'post', from: [0.6, 0.03, 1.6], to: [-0.1454, 0.5613, 0.3708], radius: 0.014 },
        { kind: 'post', from: [-0.1454, 0.5613, 0.3708], to: [-0.34, 0.7, 0.05], radius: 0.025 },
        { kind: 'post', from: [-0.267, 0.648, 0.17], to: [-0.2865, 0.6619, 0.1382], radius: 0.14 },
      ],
    },
    props: [{ kind: 'box', min: [0.48, 0, 1.48], max: [0.72, 0.06, 1.72], look: 'frame' }],
  },

  Butterfly: {
    camera: { azimuth: -35, elevation: 10 },
    // Seated against the back pad, the upper arms level and out to the sides, the forearms up on
    // the handles: the handles squeezed together in front of the chest.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.32, 0.26, 0.0] }, pole: [1, -0.6, -0.3] },
      hand: NEUTRAL,
      props: [
        { kind: 'post', from: [0.49, 1.25, 0.0], to: [0.49, 1.4, 0.0], radius: 0.016, held: true },
        { kind: 'post', from: [-0.49, 1.25, 0.0], to: [-0.49, 1.4, 0.0], radius: 0.016, held: true },
        { kind: 'post', from: [0.49, 1.4, 0.0], to: [0.2, 1.62, -0.3], radius: 0.022 },
        { kind: 'post', from: [-0.49, 1.4, 0.0], to: [-0.2, 1.62, -0.3], radius: 0.022 },
      ],
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.1, 0.26, 0.3] }, pole: [0.5, -0.6, 0.8] },
      hand: NEUTRAL,
      props: [
        { kind: 'post', from: [0.27, 1.25, 0.3], to: [0.27, 1.4, 0.3], radius: 0.016, held: true },
        { kind: 'post', from: [-0.27, 1.25, 0.3], to: [-0.27, 1.4, 0.3], radius: 0.016, held: true },
        { kind: 'post', from: [0.27, 1.4, 0.3], to: [0.2, 1.62, -0.3], radius: 0.022 },
        { kind: 'post', from: [-0.27, 1.4, 0.3], to: [-0.2, 1.62, -0.3], radius: 0.022 },
      ],
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'box', min: [-0.28, 0, -0.42], max: [0.28, 1.68, -0.28], look: 'frame' },
    ],
  },

  'Pike_Push-Up': {
    camera: { azimuth: -80, elevation: 8 },
    // Hands and feet on the floor, the hips high in an upside-down V: the top of the head lowered
    // toward the floor in front of the hands by bending the elbows.
    start: {
      root: { pitch: 120, offset: [0, -0.062, 0] },
      ground: false,
      leg: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: -25 },
      arm: { ik: [0.22, 0.015, 0.7], pole: [0.5, 0.5, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: 150, offset: [0, -0.142, 0.18] },
      ground: false,
      leg: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: -25 },
      arm: { ik: [0.22, 0.015, 0.7], pole: [0.5, 0.5, -1] },
      hand: { flat: true },
    },
  },

  'Elevated_Pike_Push-Up': {
    camera: { azimuth: -80, elevation: 8 },
    // The feet up on a box, the hands on the floor, the hips over the shoulders: the head lowered
    // toward the floor and pushed back up.
    start: {
      root: { pitch: 165, offset: [0, 0.238, 0.25] },
      ground: false,
      leg: { ik: [0.1, 0.68, -0.4], pole: [0, 1, 0], foot: -40 },
      arm: { ik: [0.2, 0.015, 0.45], pole: [0.5, 0.5, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: 175, offset: [0, 0.038, 0.3] },
      ground: false,
      leg: { ik: [0.1, 0.68, -0.4], pole: [0, 1, 0], foot: -40 },
      arm: { ik: [0.2, 0.015, 0.45], pole: [0.5, 0.5, -1] },
      hand: { flat: true },
    },
    props: [{ kind: 'box', min: [-0.3, 0, -0.75], max: [0.3, 0.5, -0.3], look: 'step' }],
  },

  Calf_Press: {
    camera: { azimuth: -75, elevation: 10 },
    // In a calf press machine, the legs nearly straight and the balls of the feet on the plate:
    // the plate pushed away by pointing the toes.
    start: {
      root: { pitch: -55, offset: [0, -0.362, 0.004] },
      ground: false,
      leg: { ik: [0.15, 1.06, 0.56], pole: [0.2, 1, -0.4], foot: 150 },
      arm: { ik: [0.27, 0.42, 0.05], pole: [0.3, 1, -0.5] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.35, 1.12, 0.4], max: [0.35, 1.67, 0.44], look: 'frame', tilt: 45, fit: 'front' }],
    },
    end: {
      root: { pitch: -55, offset: [0, -0.362, 0.004] },
      ground: false,
      leg: { ik: [0.15, 1.06, 0.56], pole: [0.2, 1, -0.4], foot: 115 },
      arm: { ik: [0.27, 0.42, 0.05], pole: [0.3, 1, -0.5] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.35, 1.12, 0.4], max: [0.35, 1.67, 0.44], look: 'frame', tilt: 45, fit: 'front' }],
    },
    props: LEG_PRESS_FRAME,
  },

  Ab_Crunch_Machine: {
    camera: { azimuth: -72, elevation: 8 },
    // Seated in the machine, the hands on its handles beside the head: the chest curled down toward the thighs.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.15, 0.076, 0.44], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.14, 0.04, 0.03] }, pole: [0.5, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      spine: { lumbar: 28, chest: 32, neck: 10 },
      leg: { ik: [0.15, 0.076, 0.44], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.14, 0.04, 0.03] }, pole: [0.5, -1, 0.3] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 0.95, -0.15], look: 'pad', fit: 'behind' },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'box', min: [-0.28, 0, -0.45], max: [0.28, 1.5, -0.31], look: 'frame' },
    ],
  },

  Cable_Seated_Crunch: {
    camera: { azimuth: -72, elevation: 8 },
    // On a bench with the back to a high pulley, the rope's ends held over the shoulders: the chest
    // curled down toward the thighs.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.15, 0.076, 0.44], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.1, -0.15, 0.1] }, pole: [0.5, -1, 0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      spine: { lumbar: 28, chest: 32, neck: 10 },
      leg: { ik: [0.15, 0.076, 0.44], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.1, -0.15, 0.1] }, pole: [0.5, -1, 0.3] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.3, to: -0.4, top: 0.43, fit: 'under' },
      { kind: 'cable', from: [0, 2.3, -0.95], rope: true },
      COLUMN(-1.09, 2.4),
    ],
  },

  Machine_Bench_Press: {
    camera: { azimuth: -40, elevation: 10 },
    // Seated in a chest press, the handles by the chest: pressed forward until the arms are straight.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.14, -0.03, 0.12] }, pole: [1, -0.5, -0.5] },
      hand: OVERHAND,
      props: [
        { kind: 'post', from: [0.25, 1.033, 0.12], to: [0.37, 1.033, 0.12], radius: 0.016, held: true },
        { kind: 'post', from: [-0.25, 1.033, 0.12], to: [-0.37, 1.033, 0.12], radius: 0.016, held: true },
        { kind: 'post', from: [0.37, 1.033, 0.12], to: [0.42, 1.55, -0.3], radius: 0.022 },
        { kind: 'post', from: [-0.37, 1.033, 0.12], to: [-0.42, 1.55, -0.3], radius: 0.022 },
      ],
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, -0.03, 0.56] }, pole: [1, -0.5, 0] },
      hand: OVERHAND,
      props: [
        { kind: 'post', from: [0.17, 1.033, 0.56], to: [0.29, 1.033, 0.56], radius: 0.016, held: true },
        { kind: 'post', from: [-0.17, 1.033, 0.56], to: [-0.29, 1.033, 0.56], radius: 0.016, held: true },
        { kind: 'post', from: [0.29, 1.033, 0.56], to: [0.42, 1.55, -0.3], radius: 0.022 },
        { kind: 'post', from: [-0.29, 1.033, 0.56], to: [-0.42, 1.55, -0.3], radius: 0.022 },
      ],
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'box', min: [-0.48, 0, -0.42], max: [0.48, 1.62, -0.28], look: 'frame' },
    ],
  },

  Leverage_Shoulder_Press: {
    camera: { azimuth: -45, elevation: 8 },
    // Seated in a lever machine, the handles at the tops of the shoulders: pressed up overhead.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      hand: OVERHAND,
      props: [
        { kind: 'post', from: [0.25, 1.163, 0.05], to: [0.37, 1.163, 0.05], radius: 0.016, held: true },
        { kind: 'post', from: [-0.25, 1.163, 0.05], to: [-0.37, 1.163, 0.05], radius: 0.016, held: true },
        { kind: 'post', from: [0.37, 1.163, 0.05], to: [0.45, 1.25, -0.45], radius: 0.022 },
        { kind: 'post', from: [-0.37, 1.163, 0.05], to: [-0.45, 1.25, -0.45], radius: 0.022 },
      ],
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.58, 0.03] }, pole: [1, -0.3, 0] },
      hand: OVERHAND,
      props: [
        { kind: 'post', from: [0.17, 1.643, 0.05], to: [0.29, 1.643, 0.05], radius: 0.016, held: true },
        { kind: 'post', from: [-0.17, 1.643, 0.05], to: [-0.29, 1.643, 0.05], radius: 0.016, held: true },
        { kind: 'post', from: [0.29, 1.643, 0.05], to: [0.45, 1.25, -0.45], radius: 0.022 },
        { kind: 'post', from: [-0.29, 1.643, 0.05], to: [-0.45, 1.25, -0.45], radius: 0.022 },
      ],
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'box', min: [-0.52, 0, -0.55], max: [0.52, 1.3, -0.41], look: 'frame' },
    ],
  },

  Machine_Triceps_Extension: {
    camera: { azimuth: -70, elevation: 8 },
    // Seated, the upper arms down a sloped pad, the handle by the shoulders: pushed down until the arms are straight.
    start: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 115 },
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, bend: 10 },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.18, 0.36, -0.2], max: [0.18, 0.42, 0.15], look: 'pad', fit: 'under' },
      ...SEAT_POST(-0.02, 0.36),
      { kind: 'box', min: [-0.25, 0.682, 0.152], max: [0.25, 0.742, 0.352], look: 'pad', tilt: -45 },
      { kind: 'post', from: [0, 0, 0.5], to: [0, 0.7, 0.24], radius: 0.03 },
      { kind: 'handle', length: 0.5 },
    ],
  },

  'Dumbbell_Tricep_Extension_-Pronated_Grip': {
    camera: { azimuth: -68, elevation: 18 },
    // Lying on a bench, the dumbbells straight up, palms toward the feet: lowered by bending only
    // the elbows, back beside the head.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.06] }, pole: [0.2, 0.3, 1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.18, -0.16] }, pole: [0.2, 1, 1] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  Cable_Incline_Pushdown: {
    camera: { azimuth: -70, elevation: 12 },
    // Sitting back on an incline bench facing away from a high pulley, a straight bar held overhead:
    // pulled down on straight arms to the thighs.
    start: { ...INCLINE_SEAT, arm: { flex: 150, abduct: 8 }, hand: OVERHAND },
    end: { ...INCLINE_SEAT, arm: { flex: 22, abduct: 8 }, hand: OVERHAND },
    props: [...INCLINE_BENCH(), { kind: 'handle', length: 0.55 }, { kind: 'cable', from: [0, 2.2, -1.0] }, COLUMN(-1.15, 2.3)],
  },

  Board_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // The bench press stopped on boards lying on the chest, a few inches above it.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.1, 0.56, 0.04] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.1, 0.28, 0.08] }, pole: [1, -1, 0.3] },
      hand: FIST,
      props: [{ kind: 'box', min: [-0.08, 0.69, -0.5], max: [0.08, 0.8, -0.38], look: 'step' }],
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  Pin_Presses: {
    camera: { azimuth: -55, elevation: 20 },
    // On a bench in a power rack, the bar resting on pins above the chest: pressed up from them.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.3, 0.06] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.56, 0.02] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
      { kind: 'post', from: [0.55, 0, -0.75], to: [0.55, 1.9, -0.75], radius: 0.03 },
      { kind: 'post', from: [-0.55, 0, -0.75], to: [-0.55, 1.9, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.55, 0, -0.15], to: [0.55, 1.9, -0.15], radius: 0.03 },
      { kind: 'post', from: [-0.55, 0, -0.15], to: [-0.55, 1.9, -0.15], radius: 0.03 },
      { kind: 'post', from: [0.55, 0.82, -0.75], to: [0.55, 0.82, -0.15], radius: 0.015 },
      { kind: 'post', from: [-0.55, 0.82, -0.75], to: [-0.55, 0.82, -0.15], radius: 0.015 },
    ],
  },

  Clean_from_Blocks: {
    camera: { azimuth: -55, elevation: 8 },
    // The bar on blocks just below the knees: pulled up and caught on the front of the shoulders in a full squat.
    start: {
      root: { pitch: 45, offset: [0, -0.2, -0.24] },
      spine: { neck: -18 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { ik: [0.22, 0.42, 0.155], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 12, offset: [0, -0.44, -0.12] },
      spine: { lumbar: -4, neck: -5 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    props: [
      { kind: 'barbell' },
      { kind: 'box', min: [0.56, 0, -0.05], max: [0.8, 0.18, 0.36], look: 'step' },
      { kind: 'box', min: [-0.8, 0, -0.05], max: [-0.56, 0.18, 0.36], look: 'step' },
    ],
  },

  Power_Clean_from_Blocks: {
    camera: { azimuth: -55, elevation: 8 },
    // The bar on blocks just below the knees: pulled up and caught on the front of the shoulders in a quarter squat.
    start: {
      root: { pitch: 45, offset: [0, -0.2, -0.24] },
      spine: { neck: -18 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { ik: [0.22, 0.42, 0.155], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.16, -0.05] },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    props: [
      { kind: 'barbell' },
      { kind: 'box', min: [0.56, 0, -0.05], max: [0.8, 0.18, 0.36], look: 'step' },
      { kind: 'box', min: [-0.8, 0, -0.05], max: [-0.56, 0.18, 0.36], look: 'step' },
    ],
  },

  Kettlebell_Seated_Press: {
    camera: { azimuth: -45, elevation: 10 },
    // Sitting on the floor, the legs spread out in front, one kettlebell pressed from the shoulder to overhead.
    start: {
      leg: { flex: 90, abduct: 25, foot: -10 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] },
      hand: NEUTRAL,
      armR: { flex: 30, abduct: 12, bend: 20 },
      handR: { curl: 0.3 },
    },
    end: {
      leg: { flex: 90, abduct: 25, foot: -10 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: NEUTRAL,
      armR: { flex: 30, abduct: 12, bend: 20 },
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'kettlebell', side: 'L' }],
  },

  Pistol_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // On the left leg, the right leg held straight out in front, the arms reaching forward: squatting
    // all the way down on the one leg.
    start: { legR: { flex: 25, foot: -5 }, arm: { flex: 90 }, hand: { curl: 0.3 } },
    end: {
      root: { pitch: 35, offset: [0, -0.55, -0.14] },
      spine: { neck: -10 },
      leg: { ik: [0.09, 0.076, 0.0], pole: [0.2, 0, 1], foot: 0 },
      legR: { flex: 125, foot: -10 },
      arm: { flex: 120 },
      hand: { curl: 0.3 },
    },
  },

  Knee_Side_Plank: {
    camera: { azimuth: 0, elevation: 55 },
    // On the right forearm, the knees bent behind: the hips lifted until the body is straight from the head to the knees.
    start: {
      root: { roll: 82, offset: [0, -0.68, 0] },
      ground: false,
      leg: { abduct: -8, flex: -15, bend: 90, foot: -20 },
      arm: HANG,
      armR: { ik: [0.55, 0.035, 0.25], pole: [0, -1, -0.5] },
      hand: { curl: 0.3 },
      handR: { curl: 0.5 },
    },
    end: {
      root: { roll: 70, offset: [0, -0.62, 0] },
      ground: false,
      leg: { abduct: -8, flex: -15, bend: 90, foot: -20 },
      arm: HANG,
      armR: { ik: [0.55, 0.035, 0.25], pole: [0, -1, -0.5] },
      hand: { curl: 0.3 },
      handR: { curl: 0.5 },
    },
  },
  Leverage_Chest_Press: {
    camera: { azimuth: -40, elevation: 10 },
    // Seated in a lever machine, the handles by the middle of the chest: pressed forward until the arms are straight.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.14, -0.06, 0.1] }, pole: [1, -0.5, -0.5] },
      hand: NEUTRAL,
      props: LEVERS([0.31, 1.003, 0.1], [0.45, 1.55, -0.4], 'y'),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.08, -0.06, 0.56] }, pole: [1, -0.5, 0] },
      hand: NEUTRAL,
      props: LEVERS([0.25, 1.003, 0.56], [0.45, 1.55, -0.4], 'y'),
    },
    props: MACHINE_CHAIR(-0.45),
  },

  Leverage_Incline_Chest_Press: {
    camera: { azimuth: -40, elevation: 10 },
    // Seated in a lever machine, the handles by the top of the chest: pressed up and forward.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.02, 0.1] }, pole: [1, -0.5, -0.5] },
      hand: OVERHAND,
      props: LEVERS([0.31, 1.083, 0.1], [0.45, 0.8, -0.4]),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.4, 0.42] }, pole: [1, -0.5, 0] },
      hand: OVERHAND,
      props: LEVERS([0.25, 1.463, 0.42], [0.45, 0.8, -0.4]),
    },
    props: MACHINE_CHAIR(-0.45),
  },

  Leverage_Decline_Chest_Press: {
    camera: { azimuth: -40, elevation: 10 },
    // Seated in a lever machine, the handles by the bottom of the chest: pressed forward and down.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.14, -0.12, 0.1] }, pole: [1, -0.3, -0.6] },
      hand: OVERHAND,
      props: LEVERS([0.31, 0.943, 0.1], [0.45, 1.7, -0.4]),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.08, -0.3, 0.5] }, pole: [1, -0.3, 0] },
      hand: OVERHAND,
      props: LEVERS([0.25, 0.763, 0.5], [0.45, 1.7, -0.4]),
    },
    props: MACHINE_CHAIR(-0.45, 1.75),
  },

  Leverage_High_Row: {
    camera: { azimuth: -60, elevation: 10 },
    // Seated facing the machine, the thighs under a pad, reaching up to the handles in front: pulled
    // down and back to the sides of the chest.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.5, 0.3] }, pole: [1, -0.5, 0] },
      hand: OVERHAND,
      props: LEVERS([0.29, 1.563, 0.3], [0.38, 1.95, 0.6]),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.18, -0.05, 0.1] }, pole: [1, -0.6, -0.6] },
      hand: OVERHAND,
      props: LEVERS([0.35, 1.013, 0.1], [0.38, 1.95, 0.6]),
    },
    props: [...MACHINE_CHAIR(0.65, 2.0, false), { kind: 'roller', at: 'thighTop' }],
  },

  Leverage_Iso_Row: {
    camera: { azimuth: -60, elevation: 10 },
    // Seated with the chest on a pad, the handles out in front at chest height: rowed back past the sides.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.1, -0.05, 0.55] }, pole: [1, -0.5, 0] },
      hand: NEUTRAL,
      props: LEVERS([0.27, 1.013, 0.55], [0.4, 1.8, 0.75], 'y'),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.2, -0.08, -0.12] }, pole: [1, 0, -1] },
      hand: NEUTRAL,
      props: LEVERS([0.37, 0.983, -0.12], [0.4, 1.8, 0.75], 'y'),
    },
    props: [
      ...MACHINE_CHAIR(0.8, 1.9, false),
      { kind: 'box', min: [-0.15, 0.82, 0.16], max: [0.15, 1.28, 0.22], look: 'pad', fit: 'front' },
      { kind: 'post', from: [0, 0.9, 0.22], to: [0, 0.9, 0.8], radius: 0.025 },
    ],
  },

  Machine_Shoulder_Military_Press: {
    camera: { azimuth: -45, elevation: 8 },
    // Seated in a shoulder press machine, palms in on the handles by the shoulders: pressed overhead.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.1, 0.1, 0.05] }, pole: [0.6, -1, 0.3] },
      hand: NEUTRAL,
      props: LEVERS([0.27, 1.163, 0.05], [0.4, 1.3, -0.45], 'z'),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.58, 0.05] }, pole: [1, -0.3, 0] },
      hand: NEUTRAL,
      props: LEVERS([0.23, 1.643, 0.05], [0.4, 1.3, -0.45], 'z'),
    },
    props: MACHINE_CHAIR(-0.6, 1.4),
  },

  Dip_Machine: {
    camera: { azimuth: -55, elevation: 8 },
    // Seated, the handles beside the ribs, the elbows in and back: pushed down until the arms are straight.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.1, -0.12, 0.05] }, pole: [0.2, 0.2, -1] },
      hand: NEUTRAL,
      props: LEVERS([0.27, 0.943, 0.05], [0.4, 1.25, -0.5], 'y'),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.1, -0.56, 0.06] }, pole: [0.2, 0.2, -1] },
      hand: NEUTRAL,
      props: LEVERS([0.27, 0.503, 0.06], [0.4, 1.25, -0.5], 'z'),
    },
    props: MACHINE_CHAIR(-0.6, 1.35),
  },

  Reverse_Machine_Flyes: {
    camera: { azimuth: -150, elevation: 18 },
    // Seated facing the machine, the chest on its pad, the handles together in front at shoulder
    // height: pulled out and back on straight arms.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [-0.08, 0, 0.58] }, pole: [1, -1, 0] },
      hand: NEUTRAL,
      props: LEVERS([0.09, 1.063, 0.58], [0.15, 1.6, 0.4], 'y'),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.58, 0, 0.08] }, pole: [0, -1, -1] },
      hand: NEUTRAL,
      props: LEVERS([0.75, 1.063, 0.08], [0.15, 1.6, 0.4], 'y'),
    },
    props: [
      ...MACHINE_CHAIR(0.8, 1.7, false),
      { kind: 'box', min: [-0.15, 0.82, 0.16], max: [0.15, 1.28, 0.22], look: 'pad', fit: 'front' },
      { kind: 'post', from: [0, 0.9, 0.22], to: [0, 0.9, 0.8], radius: 0.025 },
    ],
  },

  'wger-1654': {
    camera: { azimuth: -30, elevation: 8 },
    // Machine lateral raise: seated, the elbows bent and pressed against the pads: raised out to the
    // sides to shoulder height.
    start: { ...MACHINE_SEAT, arm: { abduct: 10, bend: 90 }, hand: { curl: 0.8, pronate: 90 } },
    end: { ...MACHINE_SEAT, arm: { abduct: 85, bend: 90 }, hand: { curl: 0.8, pronate: 90 } },
    props: MACHINE_CHAIR(-0.45, 1.5),
  },

  Kneeling_Squat: {
    camera: { azimuth: -70, elevation: 8 },
    // Kneeling with a bar on the upper back: the hips sat back toward the heels, then driven forward upright.
    start: { ...KNEEL(0), arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 40, offset: [0, -0.54, 0] },
      spine: { neck: -10 },
      leg: { flex: 90, bend: 140, foot: -80 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Assisted_Pistol_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // The right hand on a post for balance, the right leg held straight out in front: squatting all
    // the way down on the left leg.
    start: {
      legR: { flex: 25, foot: -5 },
      arm: { flex: 80 },
      hand: { curl: 0.3 },
      armR: { ik: [0.45, 1.0, 0.22], pole: [0.5, -1, -0.3] },
      handR: FIST,
    },
    end: {
      root: { pitch: 35, offset: [0, -0.55, -0.14] },
      spine: { neck: -10 },
      leg: { ik: [0.09, 0.076, 0.0], pole: [0.2, 0, 1], foot: 0 },
      legR: { flex: 125, foot: -10 },
      arm: { flex: 120 },
      hand: { curl: 0.3 },
      armR: { ik: [0.45, 0.62, 0.22], pole: [0.5, -1, -0.3] },
      handR: FIST,
    },
    props: [{ kind: 'post', from: [-0.45, 0, 0.22], to: [-0.45, 1.8, 0.22], radius: 0.022, held: true }],
  },

  Kettlebell_Pistol_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // A kettlebell held by its handle in front of the chest: squatting all the way down on the left
    // leg, the right leg held straight out in front.
    start: {
      legR: { flex: 25, foot: -5 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, -0.14, 0.28] }, pole: [0.3, -1, 0.1] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 35, offset: [0, -0.55, -0.14] },
      spine: { neck: -10 },
      leg: { ik: [0.09, 0.076, 0.0], pole: [0.2, 0, 1], foot: 0 },
      legR: { flex: 125, foot: -10 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, -0.12, 0.3] }, pole: [0.3, -1, 0.1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', hang: true }],
  },

  Power_Snatch_from_Blocks: {
    camera: { azimuth: -55, elevation: 8 },
    // A wide grip, the bar on blocks just below the knees: pulled and caught overhead in a quarter squat.
    start: {
      root: { pitch: 45, offset: [0, -0.2, -0.24] },
      spine: { neck: -18 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.36, 0.42, 0.155], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.16, -0.05] },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.05] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'barbell' },
      { kind: 'box', min: [0.56, 0, -0.05], max: [0.8, 0.18, 0.36], look: 'step' },
      { kind: 'box', min: [-0.8, 0, -0.05], max: [-0.56, 0.18, 0.36], look: 'step' },
    ],
  },

  Neck_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // The bench press lowered to the base of the neck instead of the chest, the elbows out wide.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.56, -0.04] }, pole: [1, -1, 0] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.17, -0.06] }, pole: [1, -1, 0] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  Finger_Curls: {
    camera: { azimuth: -70, elevation: 20 },
    // Seated, the forearms on the thighs, palms up: the bar rolled down to the fingertips, then curled back into the palms.
    start: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 0.2, flex: -40 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.322, 0.02] },
      spine: { neck: -10 },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.16, 0.53, 0.47], pole: [0.2, -0.3, -1] },
      hand: { curl: 1, flex: 10 },
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  'Lying_Close-Grip_Bar_Curl_On_High_Pulley': {
    camera: { azimuth: -70, elevation: 14 },
    // Lying on a bench, the head toward a high pulley, the bar held up on straight arms: curled down
    // to the forehead.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { flex: 110, abduct: 2 },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { flex: 110, abduct: 2, bend: 88 },
      hand: { curl: 1, flex: 10 },
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'handle', length: 0.4 },
      { kind: 'cable', from: [0, 2.2, -1.3] },
      COLUMN(-1.45, 2.3),
    ],
  },

  Cuban_Press: {
    camera: { azimuth: -40, elevation: 8 },
    // From the upper arms out level and the forearms hanging down, the arms turned up and the
    // dumbbells pressed overhead.
    start: { arm: { abduct: 85, bend: 90, twist: -80 }, hand: OVERHAND },
    end: { arm: { ik: { from: 'shoulder', offset: [0.1, 0.6, 0.02] }, pole: [1, -0.3, 0] }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  Reverse_Flyes_With_External_Rotation: {
    camera: { azimuth: -145, elevation: 22 },
    // Chest down on an incline bench: the dumbbells raised out to the sides with the elbows bent,
    // then the forearms turned up and forward.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4, bend: 20 }, hand: OVERHAND },
    end: { ...CHEST_PAD_STANCE, arm: { flex: 10, abduct: 85, bend: 90, twist: 70 }, hand: OVERHAND },
    props: [...CHEST_PAD, { kind: 'dumbbells' }],
  },

  Clean_and_Jerk: {
    camera: { azimuth: -55, elevation: 8 },
    // From the bar on the floor, cleaned to the shoulders and then jerked overhead, caught in a
    // quarter squat on locked arms.
    start: {
      root: { pitch: 50, offset: [0, -0.36, -0.2] },
      spine: { neck: -20 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.22, 0.24, 0.14], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, -0.13, -0.02] },
      leg: { ik: [0.17, 0.076, -0.01], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: { from: 'shoulder', offset: [0.1, 0.58, -0.03] }, pole: [1, -0.3, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Leverage_Deadlift: {
    camera: { azimuth: -55, elevation: 8 },
    // Standing between the handles of a lever machine, squatted down to grip them at the sides:
    // stood up with them.
    start: {
      root: { pitch: 40, offset: [0, -0.35, -0.12] },
      spine: { neck: -18 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { ik: [0.31, 0.4, 0.04], pole: [0.2, 0, -1] },
      hand: NEUTRAL,
      props: LEVERS([0.31, 0.4, 0.04], [0.3, 0.15, 1.0], 'z'),
    },
    end: {
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { ik: [0.3, 0.78, 0.0], pole: [0.2, 0, -1] },
      hand: NEUTRAL,
      props: LEVERS([0.3, 0.78, 0.0], [0.3, 0.15, 1.0], 'z'),
    },
    props: [{ kind: 'box', min: [-0.5, 0, 0.95], max: [0.5, 0.3, 1.1], look: 'frame' }],
  },
  'wger-1102': {
    camera: { azimuth: -72, elevation: 8 },
    // Alternate back lunges: the hands on the hips, one foot stepped back into a lunge, then the other.
    start: { arm: { ik: { onHips: [0.2, 0.02, -0.02] }, pole: [1, -0.2, -0.5] }, hand: { curl: 0.4 } },
    end: {
      root: { offset: [0, -0.33, -0.38] },
      leg: { ik: [0.09, 0.076, 0], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.085, 0.2, -0.9], pole: [0, 0, 1], foot: -60 },
      arm: { ik: { onHips: [0.2, 0.02, -0.02] }, pole: [1, -0.2, -0.5] },
      hand: { curl: 0.4 },
    },
  },

  'wger-82': {
    camera: { azimuth: -150, elevation: 22 },
    // Bent-over lateral raises: sitting on the end of a bench, the chest down over the thighs, the
    // dumbbells raised out to the sides.
    start: {
      root: { pitch: 55, offset: [0, -0.322, 0.02] },
      spine: { chest: 10, neck: -20 },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 60, abduct: 8, bend: 10 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 55, offset: [0, -0.322, 0.02] },
      spine: { chest: 10, neck: -20 },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 25, abduct: 80, bend: 15 },
      hand: OVERHAND,
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'wger-1690': {
    camera: { azimuth: -20, elevation: 10 },
    // Cable fly for the upper chest: from the hands low and a little behind the body, brought up
    // and together in front of the upper chest.
    start: {
      root: { pitch: 5, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.4, 0.82, -0.1], pole: [0.5, -0.3, -1] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 5, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.07, 1.4, 0.5], pole: [1, -0.5, -0.4] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'cable', from: [0.95, 0.15, -0.25], side: 'L' },
      { kind: 'cable', from: [-0.95, 0.15, -0.25], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.32], max: [1.12, 2.15, -0.18], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.32], max: [-0.98, 2.15, -0.18], look: 'frame' },
    ],
  },

  'wger-1689': {
    camera: { azimuth: -20, elevation: 10 },
    // Cable fly for the middle chest: pulleys at shoulder height, from the arms out in a T to the
    // hands together in front of the chest.
    start: {
      root: { pitch: 8, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.76, 1.3, 0.02], pole: [0, -1, -0.4] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 8, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.07, 1.27, 0.6], pole: [1, -0.5, -0.4] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'cable', from: [0.95, 1.35, -0.25], side: 'L' },
      { kind: 'cable', from: [-0.95, 1.35, -0.25], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.32], max: [1.12, 2.15, -0.18], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.32], max: [-0.98, 2.15, -0.18], look: 'frame' },
    ],
  },

  'wger-1691': {
    camera: { azimuth: -20, elevation: 10 },
    // Cable fly for the lower chest: high pulleys, from the arms up and out in a Y, brought down and
    // together in front of the hips.
    start: {
      root: { pitch: 15, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.72, 1.55, 0.05], pole: [0, -1, -0.4] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 15, offset: [0, -0.02, 0.05] },
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.09, 0.98, 0.6], pole: [1, 0, -0.2] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'cable', from: [0.95, 2.05, -0.25], side: 'L' },
      { kind: 'cable', from: [-0.95, 2.05, -0.25], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.32], max: [1.12, 2.15, -0.18], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.32], max: [-0.98, 2.15, -0.18], look: 'frame' },
    ],
  },

  'wger-1127': {
    camera: { azimuth: -58, elevation: 6 },
    // Close-grip supinated lat pulldown: palms facing back, the hands close, the bar pulled to the upper chest.
    start: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.1, 1.98, 0.2], pole: [0.6, -1, -0.2] },
      hand: FIST,
    },
    end: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.1, 1.24, 0.2], pole: [0.2, -1, -0.8] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'handle', length: 0.7 },
      { kind: 'cable', from: [0, 2.42, 0.18] },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },

  'wger-1361': {
    camera: { azimuth: -50, elevation: 8 },
    // Double kettlebell front squat: a kettlebell racked on each forearm, squatting down with the torso upright.
    start: {
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 18 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 15, offset: [0, -0.5, -0.12] },
      spine: { lumbar: -4, neck: -6 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 18 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }],
  },

  'wger-1463': {
    camera: { azimuth: -66, elevation: 8 },
    // Dumbbell underhand dead row: bent over, palms forward, each rep rowed from a dead stop low
    // down up to the hips.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 6 },
      hand: FIST,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.26, 0.74, 0.02], pole: [0.2, 1, -0.6] },
      hand: FIST,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1227': {
    camera: { azimuth: -110, elevation: 15 },
    // Dumbbell rear delt row: bent over with the back almost level, the dumbbells rowed up with the
    // elbows flared wide.
    start: {
      root: { pitch: 75, offset: [0, -0.1, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 75, abduct: 8 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 75, offset: [0, -0.1, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.36, 0.78, 0.1], pole: [1, 1, -0.2] },
      hand: OVERHAND,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1882': {
    camera: { azimuth: -20, elevation: 6 },
    // High-cable lateral raise: side-on to a pulley at waist height, the far hand on its handle:
    // the arm raised out to the side to shoulder height.
    start: { arm: { abduct: 2, flex: 20, bend: 10 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    end: { arm: { abduct: 85, flex: 8, bend: 10 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    // The pulley a little in front of the body, so the cable crosses in front of it rather than through it.
    props: [{ kind: 'cable', from: [-0.6, 0.95, 0.35], side: 'L' }, COLUMN(0.28, 2, -0.75)],
  },

  'wger-2624': {
    camera: { azimuth: -20, elevation: 6 },
    // Lean-away cable lateral raise: side-on to a low pulley, the near hand holding the frame and the
    // body leaned away from it: the far arm raised out to the side.
    start: {
      root: { roll: -14 },
      leg: { ik: 'stand', pole: [0, 0, 1] },
      arm: { abduct: 12, flex: 10 },
      armR: { ik: [0.6, 1.15, 0.3], pole: [0, -1, -0.3] },
      hand: NEUTRAL,
      handR: FIST,
    },
    end: {
      root: { roll: -14 },
      leg: { ik: 'stand', pole: [0, 0, 1] },
      arm: { abduct: 95, flex: 8, bend: 10 },
      armR: { ik: [0.6, 1.15, 0.3], pole: [0, -1, -0.3] },
      hand: NEUTRAL,
      handR: FIST,
    },
    // The low pulley a little in front, so the cable crosses in front of the legs rather than through them.
    props: [{ kind: 'cable', from: [-0.6, 0.2, 0.35], side: 'L' }, COLUMN(0.28, 2, -0.75)],
  },

  'wger-979': {
    camera: { azimuth: -62, elevation: 2 },
    // Leg raises on a pull-up bar: hanging with the legs straight, raised until they're level.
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

  'wger-1658': {
    camera: { azimuth: -70, elevation: 8 },
    // Preacher curl, externally rotated: one dumbbell, the body turned away from the working arm so
    // the arm crosses the pad slanting out.
    start: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, abduct: 16, bend: 10 },
      armR: { flex: 75, bend: 25 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    end: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, abduct: 16, bend: 115 },
      armR: { flex: 75, bend: 25 },
      hand: { curl: 1, flex: 10 },
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.18, 0.36, -0.2], max: [0.18, 0.42, 0.15], look: 'pad', fit: 'under' },
      ...SEAT_POST(-0.02, 0.36),
      { kind: 'box', min: [-0.25, 0.682, 0.152], max: [0.25, 0.742, 0.352], look: 'pad', tilt: -45 },
      { kind: 'post', from: [0, 0, 0.5], to: [0, 0.7, 0.24], radius: 0.03 },
      { kind: 'dumbbells', side: 'L' },
    ],
  },

  'wger-1657': {
    camera: { azimuth: -70, elevation: 8 },
    // Preacher curl, internally rotated: one dumbbell, the body turned toward the working arm so the
    // arm crosses the pad slanting in.
    start: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, abduct: -6, bend: 10 },
      armR: { flex: 75, bend: 25 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    end: {
      root: { offset: [0, -0.36, 0] },
      spine: { chest: 30, neck: -15, head: -5 },
      leg: { ik: [0.16, 0.076, 0.36], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { flex: 75, abduct: -6, bend: 115 },
      armR: { flex: 75, bend: 25 },
      hand: { curl: 1, flex: 10 },
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.18, 0.36, -0.2], max: [0.18, 0.42, 0.15], look: 'pad', fit: 'under' },
      ...SEAT_POST(-0.02, 0.36),
      { kind: 'box', min: [-0.25, 0.682, 0.152], max: [0.25, 0.742, 0.352], look: 'pad', tilt: -45 },
      { kind: 'post', from: [0, 0, 0.5], to: [0, 0.7, 0.24], radius: 0.03 },
      { kind: 'dumbbells', side: 'L' },
    ],
  },

  'wger-1709': {
    camera: { azimuth: -150, elevation: 0 },
    // Reverse fly standing: facing the pulleys, each hand on the far one's cable, from crossed in
    // front of the chest pulled out to the sides.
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

  'wger-1774': {
    camera: { azimuth: -72, elevation: 10 },
    // Chair dips: the hands on the front edge of a chair's seat, the legs out in front: the body
    // lowered until the elbows are bent at right angles.
    start: {
      root: { offset: [0, -0.35, 0.054] },
      leg: { ik: [0.1, 0.08, 0.68], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: [0.19, 0.465, -0.12], pole: [0, 0.2, -1] },
      hand: { flat: true },
    },
    end: {
      root: { offset: [0, -0.53, 0.054] },
      leg: { ik: [0.1, 0.08, 0.68], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: [0.19, 0.465, -0.12], pole: [0, 0.2, -1] },
      hand: { flat: true },
    },
    props: [
      { kind: 'box', min: [-0.24, 0.41, -0.6], max: [0.24, 0.45, -0.1], look: 'pad' },
      { kind: 'box', min: [-0.24, 0.45, -0.62], max: [0.24, 0.95, -0.58], look: 'pad' },
      { kind: 'post', from: [0.2, 0, -0.14], to: [0.2, 0.41, -0.14], radius: 0.02 },
      { kind: 'post', from: [-0.2, 0, -0.14], to: [-0.2, 0.41, -0.14], radius: 0.02 },
      { kind: 'post', from: [0.2, 0, -0.56], to: [0.2, 0.41, -0.56], radius: 0.02 },
      { kind: 'post', from: [-0.2, 0, -0.56], to: [-0.2, 0.41, -0.56], radius: 0.02 },
    ],
  },

  'wger-990': {
    camera: { azimuth: -78, elevation: 10 },
    // Kneeling kickbacks: on all fours, one leg pushed back and up until it's straight.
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
      legR: { flex: -12, bend: 5, foot: -20 },
      arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      hand: { flat: true },
    },
  },

  'wger-1748': {
    camera: { azimuth: -25, elevation: 20 },
    // Machine hip abduction: seated, the pads outside the knees: the knees pushed apart.
    start: { ...THIGH_MACHINE_SEAT, leg: { ik: [0.1, 0.18, 0.42], pole: [0, 1, 0.5] } },
    end: { ...THIGH_MACHINE_SEAT, leg: { ik: [0.32, 0.18, 0.37], pole: [0.6, 1, 0.4] } },
    props: [...THIGH_MACHINE, { kind: 'thighPads', side: 'outside', pivot: [0.12, 0.3, 0.3] }],
  },

  'wger-1353': {
    camera: { azimuth: -68, elevation: 18 },
    // Dumbbell hex press: lying on a bench, the dumbbells squeezed together the whole time, lowered
    // to the lower chest and pressed back up.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.05, 0.56, 0.08] }, pole: [1, -0.6, 0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.05, 0.28, 0.16] }, pole: [1, -0.6, 0.3] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'wger-1461': {
    camera: { azimuth: -68, elevation: 18 },
    // No-leg-drive dumbbell chest press: the dumbbell bench press with the feet up off the floor,
    // the knees bent over the hips.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { flex: 90, bend: 90, foot: -10 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.03] }, pole: [1, -1, 0] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { flex: 90, bend: 90, foot: -10 },
      arm: { ik: { from: 'shoulder', offset: [0.16, 0.12, 0.05] }, pole: [1, -1, 0] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },
  'wger-1087': {
    camera: { azimuth: -55, elevation: 8 },
    // Dumbbell hang power clean: hinged with the dumbbells at the knees, then pulled up and caught
    // on the shoulders in a quarter squat.
    start: {
      root: { pitch: 40, offset: [0, -0.09, -0.15] },
      spine: { neck: -15 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { flex: 40, abduct: 6 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.16, -0.05] },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: { from: 'shoulder', offset: [0.0, 0.0, 0.17] }, pole: [0.4, -1, 0.3] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1440': {
    camera: { azimuth: -60, elevation: 8 },
    // Push press: the bar on the front of the shoulders, a short dip at the knees, then the legs
    // drive it up and the arms press it overhead.
    start: {
      root: { offset: [0, -0.1, -0.02] },
      leg: { ik: [0.14, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 8 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.03, 0.15] }, pole: [0.3, -1, 0.4] },
      hand: OVERHAND,
    },
    end: {
      spine: { neck: -5 },
      leg: { ik: [0.14, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 8 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.6, 0.02] }, pole: [0.5, -0.3, 0.3] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  'wger-1439': {
    camera: { azimuth: -50, elevation: 10 },
    // Pin overhead press: standing in a rack, the bar on pins at chin height: pressed overhead from a dead stop.
    start: { arm: { ik: { from: 'shoulder', offset: [0.08, 0.08, 0.15] }, pole: [0.3, -1, 0.4] }, hand: OVERHAND },
    end: { spine: { neck: -5 }, arm: { ik: { from: 'shoulder', offset: [0.08, 0.6, 0.02] }, pole: [0.5, -0.3, 0.3] }, hand: OVERHAND },
    props: [
      { kind: 'barbell' },
      { kind: 'post', from: [0.55, 0, -0.3], to: [0.55, 2.2, -0.3], radius: 0.03 },
      { kind: 'post', from: [-0.55, 0, -0.3], to: [-0.55, 2.2, -0.3], radius: 0.03 },
      { kind: 'post', from: [0.55, 0, 0.4], to: [0.55, 2.2, 0.4], radius: 0.03 },
      { kind: 'post', from: [-0.55, 0, 0.4], to: [-0.55, 2.2, 0.4], radius: 0.03 },
      { kind: 'post', from: [0.55, 1.43, -0.3], to: [0.55, 1.43, 0.4], radius: 0.015 },
      { kind: 'post', from: [-0.55, 1.43, -0.3], to: [-0.55, 1.43, 0.4], radius: 0.015 },
    ],
  },

  'wger-1441': {
    camera: { azimuth: -60, elevation: 12 },
    // Incline dumbbell overhead press: sitting back on a 45-degree bench, the dumbbells beside the
    // shoulders, pressed up along the line of the body until they meet.
    start: {
      ...INCLINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.2, 0.1, 0.06] }, pole: [1, -0.6, 0.3] },
      hand: OVERHAND,
    },
    end: {
      ...INCLINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.42, -0.4] }, pole: [1, -0.3, 0.3] },
      hand: OVERHAND,
    },
    props: [...INCLINE_BENCH(), { kind: 'dumbbells' }],
  },

  'wger-292': {
    camera: { azimuth: -70, elevation: 14 },
    // Hip raise, lying: on the back, the feet flat and the arms on the floor: the hips raised evenly.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.38], pole: [0, 1, 0.3], foot: 0 },
      arm: { flex: 6, abduct: 12 },
      hand: { flat: true },
    },
    end: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.12, 0.076, 0.38], pole: [0, 1, 0.3], foot: 0 },
      arm: { flex: -24, abduct: 12 },
      hand: { flat: true },
    },
  },

  'wger-1137': {
    camera: { azimuth: -66, elevation: 8 },
    // High-pulley pullover: facing a high pulley, the bar held up in front on straight arms, pulled
    // down in an arc to the thighs.
    start: {
      root: { pitch: 15, offset: [0, -0.02, -0.05] },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.26, 1.78, 0.45], pole: [0.4, -1, 0] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 15, offset: [0, -0.02, -0.05] },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.24, 0.8, 0.2], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'handle', length: 0.6 }, { kind: 'cable', from: [0, 2.2, 0.95] }, COLUMN(1)],
  },

  'wger-974': {
    camera: { azimuth: -62, elevation: 8 },
    // Two-handed kettlebell curl: both hands on the handle, the bell hanging below, curled up to the chest.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.12, -0.56, 0.21] }, pole: [0.3, 0, -1] }, hand: FIST },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.12, -0.12, 0.3] }, pole: [0.4, -1, -0.2] }, hand: { curl: 1, flex: 10 } },
    props: [{ kind: 'kettlebell', hang: true }],
  },

  'wger-975': {
    camera: { azimuth: -40, elevation: 8 },
    // One-handed kettlebell curl: the bell hanging from the left hand, curled up to the shoulder.
    start: { arm: { abduct: 6 }, armR: HANG, hand: FIST, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { arm: { flex: 14, abduct: 6, bend: 135 }, armR: HANG, hand: { curl: 1, flex: 10 }, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'wger-1415': {
    camera: { azimuth: -70, elevation: 16 },
    // Dumbbell crunch: on the back, the knees bent, one dumbbell held on the chest: the shoulders curled up.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, 0.42, 0.1] }, pole: [1, -0.2, 0.3] },
      hand: { curl: 0.8, pronate: 170 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { chest: 28, neck: 12, head: 8 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, 0.4, 0.16] }, pole: [1, -0.2, 0.3] },
      hand: { curl: 0.8, pronate: 170 },
    },
    props: [{ kind: 'dumbbell' }],
  },

  'wger-1889': {
    camera: { azimuth: -68, elevation: 18 },
    // Decline bench leg raise: head up on a decline bench, holding its top: the straight legs raised
    // from just off level to straight up.
    start: {
      root: { pitch: -72, offset: [0, -0.41, 0] },
      ground: false,
      leg: { flex: 22, bend: 3, foot: -30 },
      arm: { ik: { from: 'head', offset: [0.12, 0.08, -0.2] }, pole: [1, 1, 0] },
      hand: FIST,
    },
    end: {
      root: { pitch: -72, offset: [0, -0.41, 0] },
      ground: false,
      leg: { flex: 100, bend: 3, foot: -30 },
      arm: { ik: { from: 'head', offset: [0.12, 0.08, -0.2] }, pole: [1, 1, 0] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.15, 0.4, -0.9], max: [0.15, 0.46, 0.3], look: 'pad', tilt: -20, fit: 'under' },
      { kind: 'post', from: [0, 0, -0.35], to: [0, 0.3, -0.35], radius: 0.03 },
      { kind: 'post', from: [0, 0, 0.15], to: [0, 0.3, 0.15], radius: 0.03 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.3], look: 'frame' },
    ],
  },

  'wger-1485': {
    camera: { azimuth: -64, elevation: 8 },
    // Rocking triceps pushdown: a split stance under a rope, leaning in over it: pushed down while
    // rocking the body back onto the rear foot.
    start: {
      root: { pitch: 22, offset: [0, -0.04, 0.05] },
      leg: { ik: [0.12, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.076, -0.3], pole: [0, 0, 1], foot: 0 },
      arm: { flex: 22, bend: 110, abduct: 3 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -2, offset: [0, -0.04, -0.06] },
      leg: { ik: [0.12, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.076, -0.3], pole: [0, 0, 1], foot: 0 },
      arm: { flex: 2, bend: 4, abduct: 9 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'cable', from: [0, 2.05, 0.5], rope: true },
      { kind: 'box', min: [-0.15, 0, 0.53], max: [0.15, 2.15, 0.66], look: 'frame' },
    ],
  },

  'wger-1481': {
    camera: { azimuth: -64, elevation: 8 },
    // Drag pushdown: hinged forward a little, the rope dragged down close to the body and back past the hips.
    start: { root: { pitch: 15 }, arm: { flex: 15, bend: 110, abduct: 3 }, hand: NEUTRAL },
    end: { root: { pitch: 15 }, arm: { flex: -8, bend: 8, abduct: 7 }, hand: NEUTRAL },
    props: [
      { kind: 'cable', from: [0, 2.05, 0.5], rope: true },
      { kind: 'box', min: [-0.15, 0, 0.53], max: [0.15, 2.15, 0.66], look: 'frame' },
    ],
  },

  'wger-161': {
    camera: { azimuth: -70, elevation: 18 },
    // Cross-bench dumbbell pullover: the upper back across a bench, the hips low and the feet on the
    // floor, one dumbbell lowered on straight arms behind the head and pulled back over the chest.
    start: {
      root: { pitch: -78, offset: [0, -0.5, 0.05] },
      ground: false,
      leg: { ik: [0.16, 0.076, 0.45], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, 0.55, 0.05] }, pole: [1, 0.3, -0.5] },
      hand: { curl: 0.8, pronate: 170 },
    },
    end: {
      root: { pitch: -78, offset: [0, -0.5, 0.05] },
      ground: false,
      leg: { ik: [0.16, 0.076, 0.45], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, 0.1, -0.55] }, pole: [1, 1, 0] },
      hand: { curl: 0.8, pronate: 170 },
    },
    props: [
      { kind: 'box', min: [-0.6, 0.38, -0.62], max: [0.6, 0.44, -0.3], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0.5, 0, -0.46], to: [0.5, 0.4, -0.46], radius: 0.03 },
      { kind: 'post', from: [-0.5, 0, -0.46], to: [-0.5, 0.4, -0.46], radius: 0.03 },
      { kind: 'dumbbell' },
    ],
  },

  'wger-1616': {
    camera: { azimuth: -78, elevation: 10 },
    // Dumbbell donkey kick: on all fours, a light dumbbell held behind the right knee, that thigh
    // lifted in line with the back, the knee kept bent.
    start: {
      root: { pitch: 83, offset: [0, -0.37, 0] },
      spine: { head: 5 },
      leg: { flex: 83, bend: 90, foot: -80 },
      legR: { flex: 70, bend: 120, foot: -10 },
      arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: 83, offset: [0, -0.37, 0] },
      spine: { head: 5 },
      leg: { flex: 83, bend: 90, foot: -80 },
      legR: { flex: -5, bend: 110, foot: -10 },
      arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      hand: { flat: true },
    },
  },

  'wger-958': {
    camera: { azimuth: -75, elevation: 8 },
    // TRX biceps curl: leaning back from the heels on straight arms, palms up on the strap handles:
    // the body curled up to the hands by bending only the elbows.
    start: {
      root: { pitch: -30, offset: [0, -0.1, -0.1] },
      ground: false,
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 30 },
      arm: { ik: [0.15, 1.51, 0.16], pole: [0.5, -1, 0] },
      hand: FIST,
      props: [
        { kind: 'post', from: [0.03, 2.3, 1.5], to: [0.15, 1.51, 0.16], radius: 0.008 },
        { kind: 'post', from: [-0.03, 2.3, 1.5], to: [-0.15, 1.51, 0.16], radius: 0.008 },
      ],
    },
    end: {
      root: { pitch: -15, offset: [0, -0.022, 0.096] },
      ground: false,
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 15 },
      arm: { ik: [0.12, 1.62, 0.2], pole: [0.5, -0.3, 0.8] },
      hand: { curl: 1, flex: 10 },
      props: [
        { kind: 'post', from: [0.03, 2.3, 1.5], to: [0.12, 1.62, 0.2], radius: 0.008 },
        { kind: 'post', from: [-0.03, 2.3, 1.5], to: [-0.12, 1.62, 0.2], radius: 0.008 },
      ],
    },
    props: [{ kind: 'box', min: [-0.1, 2.25, 1.45], max: [0.1, 2.35, 1.6], look: 'frame' }],
  },

  'wger-1136': {
    camera: { azimuth: -58, elevation: 6 },
    // Neutral-grip chest pulldown: palms facing on a close handle, leaned back a little, pulled down to the chest.
    start: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.08, 1.98, 0.2], pole: [0.6, -1, -0.2] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -24, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.08, 1.2, 0.24], pole: [0.3, -1, -0.8] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'handle', length: 0.18 },
      { kind: 'cable', from: [0, 2.42, 0.18] },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },

  'wger-1470': {
    camera: { azimuth: -60, elevation: 8 },
    // One-arm half-kneeling lat pulldown: the right knee down and the left foot forward, a single
    // handle pulled down from a high pulley to the side of the chest.
    start: {
      root: { offset: [0, -0.4, 0] },
      leg: { ik: [0.13, 0.076, 0.42], pole: [0, 0.3, 1], foot: 0 },
      legR: { flex: 0, bend: 90, foot: -80 },
      arm: { ik: [0.2, 1.92, 0.25], pole: [0.6, -1, -0.2] },
      armR: HANG,
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { offset: [0, -0.4, 0] },
      leg: { ik: [0.13, 0.076, 0.42], pole: [0, 0.3, 1], foot: 0 },
      legR: { flex: 0, bend: 90, foot: -80 },
      arm: { ik: { from: 'shoulder', offset: [0.1, -0.06, 0.04] }, pole: [0.5, -1, -0.4] },
      armR: HANG,
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'cable', from: [0.18, 2.3, 0.45], side: 'L' }, COLUMN(0.6, 2.4, 0.18)],
  },

  'wger-1639': {
    camera: { azimuth: -110, elevation: 15 },
    // Dumbbell bent-over face pull: bent over with the back nearly level, the dumbbells pulled up
    // toward the face, the elbows high and wide and the forearms turned up.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 8 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: { from: 'shoulder', offset: [0.18, 0.02, 0.16] }, pole: [1, 1, -0.3] },
      hand: OVERHAND,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-406': {
    camera: { azimuth: 0, elevation: 25 },
    // Lying rotator cuff exercise: on the right side, the top elbow at the waist bent 90 degrees, the
    // forearm turned up from across the belly.
    start: {
      root: { roll: 90, offset: [0, -0.16, 0] },
      ground: false,
      arm: { abduct: 2, bend: 90, twist: -45 },
      armR: { flex: 175 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    end: {
      root: { roll: 90, offset: [0, -0.16, 0] },
      ground: false,
      arm: { abduct: 2, bend: 90, twist: 40 },
      armR: { flex: 175 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.75, 0.4, -0.18], max: [0.9, 0.46, 0.18], look: 'pad' },
      { kind: 'post', from: [-0.55, 0, 0], to: [-0.55, 0.41, 0], radius: 0.03 },
      { kind: 'post', from: [0.7, 0, 0], to: [0.7, 0.41, 0], radius: 0.03 },
      { kind: 'dumbbells', side: 'L' },
    ],
  },

  'wger-1608': {
    camera: { azimuth: -75, elevation: 10 },
    // Bodyweight biceps curl: under a bar at chest height, palms up, leaning back on straight arms
    // from the heels: the body curled up to the bar by bending only the elbows.
    start: {
      root: { pitch: -45, offset: [0, -0.227, -0.31] },
      ground: false,
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 45 },
      arm: { ik: [0.16, 1.2, -0.12], pole: [0.3, -1, 0.5] },
      hand: FIST,
    },
    end: {
      root: { pitch: -30, offset: [0, -0.1, -0.145] },
      ground: false,
      leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 30 },
      arm: { ik: [0.16, 1.2, -0.12], pole: [0.3, -1, 0.5] },
      hand: FIST,
    },
    props: [
      { kind: 'bar', at: [0, 1.2, -0.12], length: 1.3 },
      { kind: 'post', from: [0.65, 0, -0.12], to: [0.65, 1.2, -0.12], radius: 0.025 },
      { kind: 'post', from: [-0.65, 0, -0.12], to: [-0.65, 1.2, -0.12], radius: 0.025 },
    ],
  },
  'wger-245': {
    camera: { azimuth: -68, elevation: 18 },
    // Dumbbell skullcrusher: lying on a bench, the dumbbells straight up, palms in: lowered by
    // bending only the elbows to beside the head.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.06] }, pole: [0.2, 0.3, 1] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.18, -0.18] }, pole: [0.2, 1, 1] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'wger-1725': {
    camera: { azimuth: -60, elevation: 10 },
    // Seated row machine: the chest on the pad, the handles out in front: rowed back, the shoulder blades squeezed.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.06, -0.06, 0.55] }, pole: [1, -0.5, 0] },
      hand: NEUTRAL,
      props: LEVERS([0.23, 1.003, 0.55], [0.35, 1.0, 0.85], 'y'),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.12, -0.1, -0.06] }, pole: [0.6, 0, -1] },
      hand: NEUTRAL,
      props: LEVERS([0.29, 0.963, -0.06], [0.35, 1.0, 0.85], 'y'),
    },
    props: [
      ...MACHINE_CHAIR(0.8, 1.5, false),
      { kind: 'box', min: [-0.15, 0.82, 0.16], max: [0.15, 1.28, 0.22], look: 'pad', fit: 'front' },
      { kind: 'post', from: [0, 0.9, 0.22], to: [0, 0.9, 0.8], radius: 0.025 },
    ],
  },

  Snatch_from_Blocks: {
    camera: { azimuth: -55, elevation: 8 },
    // A wide grip, the bar on blocks just below the knees: pulled and caught overhead at the bottom of a squat.
    start: {
      root: { pitch: 45, offset: [0, -0.2, -0.24] },
      spine: { neck: -18 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.36, 0.42, 0.155], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 18, offset: [0, -0.5, -0.1] },
      spine: { lumbar: -8, chest: -8, neck: -5 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 20 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.1] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'barbell' },
      { kind: 'box', min: [0.56, 0, -0.05], max: [0.8, 0.18, 0.36], look: 'step' },
      { kind: 'box', min: [-0.8, 0, -0.05], max: [-0.56, 0.18, 0.36], look: 'step' },
    ],
  },

  Split_Jerk: {
    camera: { azimuth: -75, elevation: 8 },
    // From the bar racked on the front of the shoulders, a dip and drive, the bar caught overhead
    // with the left foot forward and the right back in a split.
    start: {
      leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    end: {
      root: { offset: [0, -0.2, -0.08] },
      ground: false,
      leg: { ik: [0.14, 0.076, 0.42], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.14, 0.14, -0.62], pole: [0, 0, 1], foot: -45 },
      arm: { ik: { from: 'shoulder', offset: [0.1, 0.58, -0.03] }, pole: [1, -0.3, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Split_Clean: {
    camera: { azimuth: -75, elevation: 8 },
    // From the bar on the floor, pulled up and caught on the front of the shoulders with the feet
    // split, the left forward and the right back.
    start: {
      root: { pitch: 50, offset: [0, -0.36, -0.2] },
      spine: { neck: -20 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.22, 0.24, 0.14], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, -0.24, -0.08] },
      ground: false,
      leg: { ik: [0.14, 0.076, 0.42], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.14, 0.12, -0.6], pole: [0, 0, 1], foot: -45 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    props: [{ kind: 'barbell' }],
  },

  Split_Snatch: {
    camera: { azimuth: -75, elevation: 8 },
    // A wide grip from the floor, pulled up in one go and caught overhead with the feet split.
    start: {
      root: { pitch: 52, offset: [0, -0.36, -0.31] },
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { ik: [0.36, 0.24, 0.07], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, -0.24, -0.08] },
      ground: false,
      leg: { ik: [0.14, 0.076, 0.42], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.14, 0.12, -0.6], pole: [0, 0, 1], foot: -45 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.06] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Snatch_Balance: {
    camera: { azimuth: -55, elevation: 8 },
    // The bar across the back of the shoulders in a snatch grip: dropped under it into the bottom of
    // an overhead squat, the arms pressed straight.
    start: {
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.1, -0.1] }, pole: [1, -1, 0] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 18, offset: [0, -0.5, -0.1] },
      spine: { lumbar: -8, chest: -8, neck: -5 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 20 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.1] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Heaving_Snatch_Balance: {
    camera: { azimuth: -55, elevation: 8 },
    // The bar across the back of the shoulders in a snatch grip, a dip of the knees: the bar driven
    // up and caught overhead in a quarter squat.
    start: {
      root: { offset: [0, -0.1, 0] },
      leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.1, -0.1] }, pole: [1, -1, 0] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.18, -0.05] },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.3, 0.5, -0.05] }, pole: [1, -0.2, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  Jerk_Balance: {
    camera: { azimuth: -75, elevation: 8 },
    // From a short split with the bar racked on the shoulders, the front foot stepped forward into
    // a full split as the bar is driven overhead.
    start: {
      root: { offset: [0, -0.06, -0.08] },
      ground: false,
      leg: { ik: [0.14, 0.076, 0.15], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.14, 0.11, -0.4], pole: [0, 0, 1], foot: -35 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    end: {
      root: { offset: [0, -0.2, -0.04] },
      ground: false,
      leg: { ik: [0.14, 0.076, 0.46], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.14, 0.14, -0.6], pole: [0, 0, 1], foot: -45 },
      arm: { ik: { from: 'shoulder', offset: [0.1, 0.58, -0.03] }, pole: [1, -0.3, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },

  'wger-1736': {
    camera: { azimuth: -75, elevation: 8 },
    // Single-leg deadlift with dumbbells: on the left leg, tipping forward with the right leg going
    // back in line with the body, the dumbbells lowered toward the floor.
    start: { leg: { ik: 'stand', pole: [0.2, 0, 1] }, legR: { flex: -8, bend: 40, foot: -10 }, arm: { abduct: 4 }, hand: NEUTRAL },
    end: {
      root: { pitch: 80, offset: [0, -0.03, -0.05] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      legR: { foot: -10 },
      arm: { flex: 80, abduct: 4 },
      hand: NEUTRAL,
    },
    props: [{ kind: 'dumbbells' }],
  },

  Standing_Leg_Curl: {
    camera: { azimuth: -80, elevation: 8 },
    // Standing in the machine, leaning on its pad and holding the handles: the right heel curled up behind.
    start: {
      root: { pitch: 25, offset: [0, -0.03, -0.04] },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      legR: { flex: -3, bend: 6, foot: -15 },
      arm: { ik: [0.2, 1.12, 0.4], pole: [0.3, -1, -0.4] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 25, offset: [0, -0.03, -0.04] },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      legR: { flex: 0, bend: 105, foot: -15 },
      arm: { ik: [0.2, 1.12, 0.4], pole: [0.3, -1, -0.4] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.85, 0.2], max: [0.2, 1.05, 0.26], look: 'pad', tilt: -25, fit: 'front' },
      { kind: 'post', from: [-0.27, 1.12, 0.4], to: [0.27, 1.12, 0.4], radius: 0.016, held: true },
      { kind: 'box', min: [-0.3, 0, 0.45], max: [0.3, 1.2, 0.6], look: 'frame' },
    ],
  },

  'Single-Leg_Leg_Extension': {
    camera: { azimuth: -70, elevation: 8 },
    // As the leg extension, the left leg alone kicked straight; the right stays bent under the seat.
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
      legR: { flex: 82, bend: 88 },
      arm: { ik: [0.26, 0.6, 0.02], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.49, -0.15], max: [0.2, 0.55, 0.36], look: 'pad', support: true },
      { kind: 'box', min: [-0.18, 0.58, -0.25], max: [0.18, 1.32, -0.18], look: 'pad', tilt: -8, fit: 'behind' },
      { kind: 'post', from: [0.26, 0.5, 0.02], to: [0.26, 0.62, 0.02], radius: 0.015, held: true },
      { kind: 'post', from: [-0.26, 0.5, 0.02], to: [-0.26, 0.62, 0.02], radius: 0.015, held: true },
      ...SEAT_POST(0.1, 0.49),
    ],
  },

  'wger-1443': {
    camera: { azimuth: -40, elevation: 6 },
    // Shoulder raise side and front: the dumbbells raised out to the sides to shoulder height, then
    // lowered and raised to the front.
    start: { arm: { abduct: 85, flex: 8, bend: 10 }, hand: OVERHAND },
    end: { arm: { flex: 90, abduct: 8 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  'See-Saw_Press_Alternating_Side_Press': {
    camera: { azimuth: -50, elevation: 8 },
    // The dumbbells at the shoulders, pressed up in turn: one goes up as the other comes down.
    start: {
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      hand: FIST,
    },
    end: {
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      armR: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      hand: FIST,
    },
    props: [{ kind: 'dumbbells' }],
  },

  Pushups_Close_and_Wide_Hand_Positions: {
    camera: { azimuth: -70, elevation: 9 },
    // Push-ups done in turn with the hands close under the chest and wide outside the shoulders.
    start: { plank: { shoulders: 0.18, width: -0.07 }, arm: { pole: [0.2, 0.3, -1] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.16, width: 0.16 }, arm: { pole: [1, 0.2, -0.4] }, hand: { flat: true } },
  },

  'Standing_Palms-Up_Barbell_Behind_The_Back_Wrist_Curl': {
    camera: { azimuth: -150, elevation: 8 },
    // Standing with a bar held behind the thighs, palms facing back: curled up by bending only the wrists.
    start: { arm: { flex: -17, abduct: 6 }, hand: { curl: 1, pronate: 170, flex: -40 } },
    end: { arm: { flex: -17, abduct: 6 }, hand: { curl: 1, pronate: 170, flex: 55 } },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  'wger-578': {
    camera: { azimuth: 0, elevation: 25 },
    // Side-lying external rotation: on the right side, the top elbow held at the waist bent 90
    // degrees, the forearm turned up from across the belly.
    start: {
      root: { roll: 90, offset: [0, -0.16, 0] },
      ground: false,
      arm: { abduct: 2, bend: 90, twist: -45 },
      armR: { flex: 175 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    end: {
      root: { roll: 90, offset: [0, -0.16, 0] },
      ground: false,
      arm: { abduct: 2, bend: 90, twist: 40 },
      armR: { flex: 175 },
      hand: FIST,
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.75, 0.4, -0.18], max: [0.9, 0.46, 0.18], look: 'pad' },
      { kind: 'post', from: [-0.55, 0, 0], to: [-0.55, 0.41, 0], radius: 0.03 },
      { kind: 'post', from: [0.7, 0, 0], to: [0.7, 0.41, 0], radius: 0.03 },
      { kind: 'dumbbells', side: 'L' },
    ],
  },

  'wger-174': {
    camera: { azimuth: -72, elevation: 14 },
    // Crunches with the legs up: on the back, the legs straight up, reaching for the toes with the
    // shoulder blades curled off the floor.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { flex: 88, foot: -10 },
      arm: { flex: 70, abduct: 6 },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { chest: 30, neck: 12, head: 8 },
      leg: { flex: 88, foot: -10 },
      arm: { flex: 75, abduct: 6 },
      hand: { curl: 0.2 },
    },
  },

  'wger-1578': {
    camera: { azimuth: -66, elevation: 8 },
    // Hip hinge: a light bar on the upper back, the knees soft, the hips pushed back until the back is
    // nearly level, the back kept straight.
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 68, offset: [0, -0.05, -0.24] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  'wger-1963': {
    camera: { azimuth: -55, elevation: 8 },
    // Slow squat: the arms out in front, three seconds down to below parallel, a pause, then up.
    start: { leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: { flex: 85, abduct: 6 }, hand: { curl: 0.3 } },
    end: {
      root: { pitch: 30, offset: [0, -0.5, -0.14] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 115, abduct: 6 },
      hand: { curl: 0.3 },
    },
  },
  'wger-1775': {
    camera: { azimuth: -150, elevation: 18 },
    // Pec deck rear delt fly: facing the machine, the chest on its pad, the handles together in front:
    // pulled out and back on straight arms.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [-0.06, 0, 0.58] }, pole: [1, -1, 0] },
      hand: OVERHAND,
      props: LEVERS([0.11, 1.063, 0.58], [0.15, 1.65, 0.4]),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.58, 0, 0.1] }, pole: [0, -1, -1] },
      hand: OVERHAND,
      props: LEVERS([0.75, 1.063, 0.1], [0.15, 1.65, 0.4]),
    },
    props: [
      ...MACHINE_CHAIR(0.8, 1.75, false),
      { kind: 'box', min: [-0.15, 0.82, 0.16], max: [0.15, 1.28, 0.22], look: 'pad', fit: 'front' },
      { kind: 'post', from: [0, 0.9, 0.22], to: [0, 0.9, 0.8], radius: 0.025 },
    ],
  },

  'wger-1694': {
    camera: { azimuth: -40, elevation: 10 },
    // Flat machine press: seated, the handles just outside the chest, the elbows bent 90 degrees:
    // pressed straight forward.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.16, -0.04, 0.1] }, pole: [1, -0.4, -0.6] },
      hand: OVERHAND,
      props: LEVERS([0.33, 1.023, 0.1], [0.45, 1.6, -0.4]),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.08, -0.04, 0.56] }, pole: [1, -0.5, 0] },
      hand: OVERHAND,
      props: LEVERS([0.25, 1.023, 0.56], [0.45, 1.6, -0.4]),
    },
    props: MACHINE_CHAIR(-0.45),
  },

  'wger-1831': {
    camera: { azimuth: -40, elevation: 10 },
    // Hammer Strength decline chest press: seated, the handles by the lower chest: pressed forward and down.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.14, -0.12, 0.1] }, pole: [1, -0.3, -0.6] },
      hand: NEUTRAL,
      props: LEVERS([0.31, 0.943, 0.1], [0.45, 1.7, -0.4], 'y'),
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.08, -0.3, 0.5] }, pole: [1, -0.3, 0] },
      hand: NEUTRAL,
      props: LEVERS([0.25, 0.763, 0.5], [0.45, 1.7, -0.4], 'y'),
    },
    props: MACHINE_CHAIR(-0.45, 1.75),
  },

  'wger-2623': {
    camera: { azimuth: -58, elevation: 6 },
    // Plate-loaded lat pulldown: the thighs under the pads, the handles up overhead on lever arms:
    // pulled down to the tops of the shoulders.
    start: {
      root: { pitch: -10, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.36, 1.96, 0.15], pole: [0.6, -1, -0.4] },
      hand: OVERHAND,
      props: LEVERS([0.36, 1.96, 0.15], [0.5, 2.25, -0.55]),
    },
    end: {
      root: { pitch: -16, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.38, 1.24, 0.12], pole: [0.6, -1, -0.6] },
      hand: OVERHAND,
      props: LEVERS([0.38, 1.24, 0.12], [0.5, 2.25, -0.55]),
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'box', min: [-0.6, 0, -0.66], max: [0.6, 2.3, -0.52], look: 'frame' },
    ],
  },

  'wger-395': {
    camera: { azimuth: -72, elevation: 10 },
    // Long pulley, narrow grip: seated with the feet on the platform, a close handle rowed to the belly.
    start: {
      root: { pitch: 8, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.07, 0.74, 0.64], pole: [0.3, -1, -0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -6, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.07, 0.72, 0.18], pole: [0.2, -0.4, -1] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.17, 0.26, -0.35], max: [0.17, 0.31, 0.3], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.26, -0.1], radius: 0.03 },
      { kind: 'box', min: [-0.22, 0.1, 0.86], max: [0.22, 0.58, 0.9], look: 'frame', fit: 'front' },
      { kind: 'box', min: [-0.12, 0, 0.95], max: [0.12, 1.3, 1.1], look: 'frame' },
      { kind: 'cable', from: [0, 0.45, 0.94] },
      { kind: 'handle', length: 0.12 },
    ],
  },

  'wger-512': {
    camera: { azimuth: -72, elevation: 10 },
    // Seated row, narrow grip: the upper body kept upright, a close handle pulled in to the chest.
    start: {
      root: { offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.07, 0.8, 0.64], pole: [0.3, -1, -0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.07, 0.8, 0.2], pole: [0.2, -0.4, -1] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'box', min: [-0.17, 0.26, -0.35], max: [0.17, 0.31, 0.3], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.26, -0.1], radius: 0.03 },
      { kind: 'box', min: [-0.22, 0.1, 0.86], max: [0.22, 0.58, 0.9], look: 'frame', fit: 'front' },
      { kind: 'box', min: [-0.12, 0, 0.95], max: [0.12, 1.3, 1.1], look: 'frame' },
      { kind: 'cable', from: [0, 0.5, 0.94] },
      { kind: 'handle', length: 0.12 },
    ],
  },

  'wger-1971': {
    camera: { azimuth: -58, elevation: 6 },
    // Mentzer pulldown: a close underhand grip, the bar pulled down to the chest, the biceps doing the work.
    start: {
      root: { pitch: -10, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.08, 1.98, 0.2], pole: [0.6, -1, -0.2] },
      hand: FIST,
    },
    end: {
      root: { pitch: -10, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.08, 1.26, 0.22], pole: [0.2, -1, -0.8] },
      hand: { curl: 1, flex: 10 },
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'handle', length: 0.7 },
      { kind: 'cable', from: [0, 2.42, 0.18] },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },

  'wger-828': {
    camera: { azimuth: -145, elevation: 22 },
    // Incline bench reverse fly: chest down on an incline bench, the dumbbells raised out to the sides.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 6, bend: 10 }, hand: OVERHAND },
    end: { ...CHEST_PAD_STANCE, arm: { flex: 12, abduct: 85, bend: 15 }, hand: OVERHAND },
    props: [...CHEST_PAD, { kind: 'dumbbells' }],
  },

  'wger-1922': {
    camera: { azimuth: -20, elevation: 10 },
    // Seated cable chest fly: on a bench between two pulleys at chest height, the arms out to the
    // sides: brought together in front of the chest.
    start: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [0.58, -0.05, 0.02] }, pole: [0, -1, -0.4] },
      hand: NEUTRAL,
    },
    end: {
      ...MACHINE_SEAT,
      arm: { ik: { from: 'shoulder', offset: [-0.09, -0.05, 0.56] }, pole: [1, -0.5, -0.4] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.3, to: -0.6, top: 0.43, fit: 'under' },
      { kind: 'cable', from: [0.95, 1.05, -0.2], side: 'L' },
      { kind: 'cable', from: [-0.95, 1.05, -0.2], side: 'R' },
      { kind: 'box', min: [0.98, 0, -0.27], max: [1.12, 2.15, -0.13], look: 'frame' },
      { kind: 'box', min: [-1.12, 0, -0.27], max: [-0.98, 2.15, -0.13], look: 'frame' },
    ],
  },

  Ring_Dips: {
    camera: { azimuth: -60, elevation: 6 },
    // On a pair of rings on straight arms, lowered until the upper arms are level, then pushed back up.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 20, bend: 70, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { pitch: 20, offset: [0, 0.2, -0.07] },
      ground: false,
      leg: { flex: 10, bend: 80, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0.35, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'post', from: [0.25, 1.27, -0.04], to: [0.25, 1.27, 0.12], radius: 0.016, held: true },
      { kind: 'post', from: [-0.25, 1.27, -0.04], to: [-0.25, 1.27, 0.12], radius: 0.016, held: true },
      { kind: 'post', from: [0.25, 1.27, 0.12], to: [0.25, 2.8, 0.04], radius: 0.008 },
      { kind: 'post', from: [0.25, 1.27, -0.04], to: [0.25, 2.8, 0.04], radius: 0.008 },
      { kind: 'post', from: [-0.25, 1.27, 0.12], to: [-0.25, 2.8, 0.04], radius: 0.008 },
      { kind: 'post', from: [-0.25, 1.27, -0.04], to: [-0.25, 2.8, 0.04], radius: 0.008 },
    ],
  },

  Muscle_Up: {
    camera: { azimuth: -62, elevation: 4 },
    // From hanging under the bar, pulled up and over it in one go to the top of a dip above it.
    start: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { flex: 15, bend: 40, foot: -35 },
      arm: { ik: [0.24, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, 1.45, -0.02] },
      ground: false,
      leg: { flex: 15, bend: 40, foot: -30 },
      arm: { ik: [0.22, 2.28, 0.08], pole: [0, 0.3, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'Negative_Muscle-Up': {
    camera: { azimuth: -62, elevation: 4 },
    // From the top of a dip above the bar, lowered slowly over it and down to hanging under it.
    start: {
      root: { offset: [0, 1.45, -0.02] },
      ground: false,
      leg: { flex: 15, bend: 40, foot: -30 },
      arm: { ik: [0.22, 2.28, 0.08], pole: [0, 0.3, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { flex: 15, bend: 40, foot: -35 },
      arm: { ik: [0.24, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'wger-1808': {
    camera: { azimuth: -60, elevation: 6 },
    // Parallel bar hold: between the bars on straight arms, the shoulders pressed down, held still.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 10, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { offset: [0, 0.47, 0.02] },
      ground: false,
      spine: { chest: -4 },
      leg: { flex: 10, bend: 70, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  'wger-616': {
    camera: { azimuth: -72, elevation: 9 },
    // Squat thrust: from a squat with the hands on the floor, the feet jumped back to a plank, and back in.
    start: {
      root: { pitch: 40, offset: [0, -0.52, -0.08] },
      ground: false,
      spine: { neck: -10 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { ik: [0.2, 0.015, 0.36], pole: [0.2, 0.3, -1] },
      hand: { flat: true },
    },
    end: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
  },

  Standing_Bradford_Press: {
    camera: { azimuth: -60, elevation: 8 },
    // The bar pressed from the front of the shoulders to just over the head and lowered behind the
    // neck, then back over to the front.
    start: { arm: { ik: { from: 'shoulder', offset: [0.08, 0.03, 0.15] }, pole: [0.3, -1, 0.4] }, hand: OVERHAND },
    end: { spine: { neck: 10 }, arm: { ik: { from: 'shoulder', offset: [0.12, 0.14, -0.1] }, pole: [1, -1, 0] }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  'wger-1504': {
    camera: { azimuth: -50, elevation: 8 },
    // Dumbbell Bradford press: from the dumbbells at the front of the shoulders, pressed just over the
    // head and lowered toward the back of the shoulders.
    start: { arm: { ik: { from: 'shoulder', offset: [0.1, 0.06, 0.12] }, pole: [0.5, -1, 0.3] }, hand: OVERHAND },
    end: { spine: { neck: 8 }, arm: { ik: { from: 'shoulder', offset: [0.14, 0.18, -0.1] }, pole: [1, -1, 0] }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1575': {
    camera: { azimuth: -60, elevation: 8 },
    // Standing dowel shoulder press: a light dowel pressed from the front of the shoulders to overhead.
    start: { arm: { ik: { from: 'shoulder', offset: [0.12, 0.03, 0.15] }, pole: [0.3, -1, 0.4] }, hand: OVERHAND },
    end: { spine: { neck: -5 }, arm: { ik: { from: 'shoulder', offset: [0.12, 0.6, 0.02] }, pole: [0.5, -0.3, 0.3] }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 1.2 }],
  },

  'wger-12': {
    camera: { azimuth: -25, elevation: 20 },
    // Seated hip adduction: the pads inside the knees: the knees squeezed together.
    start: { ...THIGH_MACHINE_SEAT, leg: { ik: [0.3, 0.18, 0.38], pole: [0.6, 1, 0.4] } },
    end: { ...THIGH_MACHINE_SEAT, leg: { ik: [0.14, 0.18, 0.42], pole: [0.1, 1, 0.5] } },
    props: [...THIGH_MACHINE, { kind: 'thighPads', side: 'inside', pivot: [0.04, 0.3, 0.3] }],
  },

  'wger-1734': {
    camera: { azimuth: -72, elevation: 8 },
    // Single-leg lunge with a kettlebell: the bell held by its handle in front of the chest, the right
    // foot stepped back into a lunge.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.12, -0.14, 0.26] }, pole: [0.3, -1, 0.1] }, hand: NEUTRAL },
    end: {
      root: { offset: [0, -0.33, -0.38] },
      leg: { ik: [0.09, 0.076, 0], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.085, 0.2, -0.9], pole: [0, 0, 1], foot: -60 },
      arm: { ik: { from: 'shoulder', offset: [-0.12, -0.14, 0.26] }, pole: [0.3, -1, 0.1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'kettlebell', hang: true }],
  },

  Shrimp_Squat: {
    camera: { azimuth: -78, elevation: 8 },
    // On the left leg, the right knee bent and that foot held behind by the right hand: squatting
    // down until the right knee nearly touches the floor.
    start: {
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      legR: { flex: -10, bend: 115, foot: -30 },
      arm: { flex: 60 },
      armR: { flex: -35, abduct: 4, bend: 30 },
      hand: { curl: 0.3 },
      handR: { curl: 0.7 },
    },
    end: {
      root: { pitch: 40, offset: [0, -0.48, -0.06] },
      spine: { neck: -12 },
      leg: { ik: [0.09, 0.076, 0.1], pole: [0.2, 0, 1], foot: 0 },
      legR: { flex: 10, bend: 125, foot: -30 },
      arm: { flex: 110 },
      armR: { flex: -5, abduct: 4, bend: 30 },
      hand: { curl: 0.3 },
      handR: { curl: 0.7 },
    },
  },
  Double_Kettlebell_Jerk: {
    camera: { azimuth: -50, elevation: 8 },
    // A kettlebell racked on each forearm, a dip and drive: both caught overhead on locked arms in a quarter squat.
    start: { root: { offset: [0, -0.09, 0] }, leg: { ik: [0.15, 0.076, 0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, hand: NEUTRAL, props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }] },
    end: { root: { offset: [0, -0.13, -0.02] }, leg: { ik: [0.17, 0.076, -0.01], pole: [0.5, 0, 1], foot: 0, twist: 12 }, arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, hand: NEUTRAL, props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }] },
  },

  Double_Kettlebell_Snatch: {
    camera: { azimuth: -50, elevation: 8 },
    // Two kettlebells swung back between the legs, then pulled up and punched overhead in one go.
    start: { root: { pitch: 55, offset: [0, -0.3, -0.28] }, spine: { neck: -20, head: -10 }, leg: { ik: [0.25, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 20 }, arm: { ik: [0.09, 0.48, 0.06], pole: [0.2, 0, -1] }, hand: NEUTRAL, props: [{ kind: 'kettlebell', side: 'L', hang: true }, { kind: 'kettlebell', side: 'R', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, hand: NEUTRAL, props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }] },
  },

  Double_Kettlebell_Alternating_Hang_Clean: {
    camera: { azimuth: -50, elevation: 8 },
    // Hinged with both kettlebells hanging: one cleaned to the shoulder while the other stays down, then they swap.
    start: { root: { pitch: 45, offset: [0, -0.2, -0.2] }, spine: { neck: -18 }, leg: { ik: [0.25, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 20 }, arm: { ik: [0.09, 0.5, 0.1], pole: [0.2, 0, -1] }, hand: NEUTRAL, props: [{ kind: 'kettlebell', side: 'L', hang: true }, { kind: 'kettlebell', side: 'R', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, armR: { abduct: 6 }, hand: NEUTRAL, props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R', hang: true }] },
  },

  Alternating_Hang_Clean: {
    camera: { azimuth: -50, elevation: 8 },
    // One kettlebell racked and one hanging: the hanging one cleaned up as the racked one is lowered.
    start: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, armR: { abduct: 6 }, hand: NEUTRAL, props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { abduct: 6 }, armR: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, hand: NEUTRAL, props: [{ kind: 'kettlebell', side: 'L', hang: true }, { kind: 'kettlebell', side: 'R' }] },
  },

  Kettlebell_Hang_Clean: {
    camera: { azimuth: -50, elevation: 8 },
    // Hinged with the kettlebell hanging between the knees: cleaned up and caught racked on the forearm.
    start: { root: { pitch: 45, offset: [0, -0.2, -0.2] }, spine: { neck: -18 }, leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.05, 0.42, -0.06], pole: [0.2, 0, -1] }, armR: { flex: 45, abduct: 10 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  Kettlebell_Dead_Clean: {
    camera: { azimuth: -50, elevation: 8 },
    // The kettlebell lifted from a dead stop on the floor between the feet and cleaned to the rack.
    start: { root: { pitch: 55, offset: [0, -0.3, -0.28] }, spine: { neck: -20, head: -10 }, leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.06, 0.3, 0.08], pole: [0.2, 0, -1] }, armR: { flex: 45, abduct: 10 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'One-Arm_Kettlebell_Clean': {
    camera: { azimuth: -50, elevation: 8 },
    // The kettlebell swung back between the legs, then cleaned up to rest on the forearm at the shoulder.
    start: { root: { pitch: 45, offset: [0, -0.2, -0.2] }, spine: { neck: -18 }, leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.04, 0.45, -0.14], pole: [0.2, 0, -1] }, armR: { flex: 45, abduct: 10 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  Open_Palm_Kettlebell_Clean: {
    camera: { azimuth: -50, elevation: 8 },
    // The kettlebell swung back between the legs and cleaned up, let go at the top and caught on the open palm.
    start: { root: { pitch: 45, offset: [0, -0.2, -0.2] }, spine: { neck: -18 }, leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.04, 0.45, -0.14], pole: [0.2, 0, -1] }, armR: { flex: 45, abduct: 10 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, armR: { abduct: 20 }, hand: { curl: 0.35, pronate: 90 }, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'One-Arm_Open_Palm_Kettlebell_Clean': {
    camera: { azimuth: -50, elevation: 8 },
    // As the open palm clean, one hand: the bell caught on the flat palm by the shoulder.
    start: { root: { pitch: 45, offset: [0, -0.2, -0.2] }, spine: { neck: -18 }, leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.04, 0.45, -0.14], pole: [0.2, 0, -1] }, armR: { flex: 45, abduct: 10 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, armR: { abduct: 20 }, hand: { curl: 0.35, pronate: 90 }, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'One-Arm_Kettlebell_Jerk': {
    camera: { azimuth: -50, elevation: 8 },
    // Racked on the forearm, a dip and drive: caught overhead on a locked arm in a quarter squat.
    start: { root: { offset: [0, -0.09, 0] }, leg: { ik: [0.15, 0.076, 0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
    end: { root: { offset: [0, -0.13, -0.02] }, leg: { ik: [0.17, 0.076, -0.01], pole: [0.5, 0, 1], foot: 0, twist: 12 }, arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'One-Arm_Kettlebell_Snatch': {
    camera: { azimuth: -50, elevation: 8 },
    // The kettlebell swung back between the legs, then pulled up and punched overhead in one go.
    start: { root: { pitch: 45, offset: [0, -0.2, -0.2] }, spine: { neck: -18 }, leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.04, 0.45, -0.14], pole: [0.2, 0, -1] }, armR: { flex: 45, abduct: 10 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'One-Arm_Kettlebell_Split_Jerk': {
    camera: { azimuth: -75, elevation: 8 },
    // Racked on the forearm, a dip and drive: caught overhead with the feet split.
    start: { root: { offset: [0, -0.09, 0] }, leg: { ik: [0.15, 0.076, 0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
    end: { root: { offset: [0, -0.2, -0.08] }, ground: false, leg: { ik: [0.14, 0.076, 0.42], pole: [0.2, 0, 1], foot: 0 }, legR: { ik: [0.14, 0.14, -0.62], pole: [0, 0, 1], foot: -45 }, arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'One-Arm_Kettlebell_Split_Snatch': {
    camera: { azimuth: -75, elevation: 8 },
    // Swung back between the legs, then pulled overhead and caught with the feet split.
    start: { root: { pitch: 45, offset: [0, -0.2, -0.2] }, spine: { neck: -18 }, leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.04, 0.45, -0.14], pole: [0.2, 0, -1] }, armR: { flex: 45, abduct: 10 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { root: { offset: [0, -0.2, -0.08] }, ground: false, leg: { ik: [0.14, 0.076, 0.42], pole: [0.2, 0, 1], foot: 0 }, legR: { ik: [0.14, 0.14, -0.62], pole: [0, 0, 1], foot: -45 }, arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'One-Arm_Kettlebell_Clean_and_Jerk': {
    camera: { azimuth: -50, elevation: 8 },
    // Hinged with the kettlebell between the knees: cleaned to the shoulder, then jerked overhead.
    start: { root: { pitch: 45, offset: [0, -0.2, -0.2] }, spine: { neck: -18 }, leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.05, 0.42, -0.06], pole: [0.2, 0, -1] }, armR: { flex: 45, abduct: 10 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { root: { offset: [0, -0.13, -0.02] }, leg: { ik: [0.17, 0.076, -0.01], pole: [0.5, 0, 1], foot: 0, twist: 12 }, arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'One-Arm_Kettlebell_Military_Press_To_The_Side': {
    camera: { azimuth: -50, elevation: 8 },
    // Racked on the forearm: pressed up and out to the side, the body leaning a little the other way.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
    end: { root: { roll: -6 }, arm: { ik: { from: 'shoulder', offset: [0.24, 0.55, 0.02] }, pole: [1, -0.3, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'One-Arm_Kettlebell_Para_Press': {
    camera: { azimuth: -50, elevation: 8 },
    // The upper arm out to the side and level, the bell behind the forearm: pressed straight up overhead.
    start: { arm: { abduct: 85, bend: 100, twist: 70 }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
    end: { arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'Bottoms-Up_Clean_From_The_Hang_Position': {
    camera: { azimuth: -50, elevation: 8 },
    // From hanging between the knees, cleaned and caught upside down, the bell balanced above the fist.
    start: { root: { pitch: 45, offset: [0, -0.2, -0.2] }, spine: { neck: -18 }, leg: { ik: [0.18, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.05, 0.42, -0.06], pole: [0.2, 0, -1] }, armR: { flex: 45, abduct: 10 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.02, -0.02, 0.24] }, pole: [0.3, -1, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 }, props: [{ kind: 'kettlebell', side: 'L' }] },
  },

  'wger-1360': {
    camera: { azimuth: -50, elevation: 8 },
    // Double kettlebell clean and press: from hanging between the knees, cleaned to the shoulders and pressed overhead.
    start: { root: { pitch: 45, offset: [0, -0.2, -0.2] }, spine: { neck: -18 }, leg: { ik: [0.25, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 20 }, arm: { ik: [0.09, 0.5, 0.1], pole: [0.2, 0, -1] }, hand: NEUTRAL, props: [{ kind: 'kettlebell', side: 'L', hang: true }, { kind: 'kettlebell', side: 'R', hang: true }] },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, hand: NEUTRAL, props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }] },
  },

  Dumbbell_Clean: {
    camera: { azimuth: -55, elevation: 8 },
    // From the dumbbells by the feet, pulled up and caught on the shoulders in a quarter squat.
    start: { root: { pitch: 50, offset: [0, -0.33, -0.25] }, spine: { neck: -20 }, leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 }, arm: { ik: [0.27, 0.22, 0.04], pole: [0.2, 0, -1] }, hand: NEUTRAL },
    end: { root: { pitch: 10, offset: [0, -0.16, -0.05] }, leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 }, arm: { ik: { from: 'shoulder', offset: [0, 0, 0.17] }, pole: [0.4, -1, 0.3] }, hand: NEUTRAL },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1947': {
    camera: { azimuth: -55, elevation: 8 },
    // Dumbbell snatch: one dumbbell between the feet, pulled up in one go and punched overhead.
    start: { root: { pitch: 50, offset: [0, -0.33, -0.25] }, spine: { neck: -20 }, leg: { ik: [0.16, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 12 }, arm: { ik: [0.0, 0.22, 0.1], pole: [0.2, 0, -1] }, armR: { flex: 45, abduct: 10 }, hand: NEUTRAL, handR: { curl: 0.3 } },
    end: { leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, armR: { abduct: 20 }, hand: NEUTRAL, handR: { curl: 0.3 } },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },
  Cable_Incline_Triceps_Extension: {
    camera: { azimuth: -70, elevation: 12 },
    // Sitting back on an incline bench facing away from a high pulley, the upper arms pointing up
    // past the head: the bar pushed from behind the head to straight up by bending only the elbows.
    start: { ...INCLINE_SEAT, arm: { flex: 125, abduct: 6, bend: 106 }, hand: OVERHAND },
    end: { ...INCLINE_SEAT, arm: { flex: 125, abduct: 6, bend: 5 }, hand: OVERHAND },
    props: [...INCLINE_BENCH(), { kind: 'handle', length: 0.4 }, { kind: 'cable', from: [0, 2.1, -1.0] }, COLUMN(-1.15, 2.2)],
  },

  'Incline_Dumbbell_Flyes_-_With_A_Twist': {
    camera: { azimuth: -40, elevation: 25 },
    // As the incline dumbbell fly, the dumbbells turned at the top so the little fingers face each other.
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.5, -0.035, -0.035] }, pole: [0.2, -0.7, -0.7] }, hand: NEUTRAL },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.04, 0.55, 0.1] }, pole: [1, -0.5, -0.5] }, hand: { curl: 1, pronate: 20 } },
    props: [...INCLINE_BENCH(), { kind: 'dumbbells' }],
  },

  Front_Raise_And_Pullover: {
    camera: { azimuth: -70, elevation: 18 },
    // Lying on a bench, a close grip on the bar resting over the thighs: raised on straight arms up
    // over the chest and on back behind the head.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.06, 0.22, 0.54] }, pole: [1, 1, 0] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.06, 0.12, -0.55] }, pole: [1, 1, 0] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell', plates: 'small' },
    ],
  },

  Barbell_Guillotine_Bench_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // The bench press lowered to the neck, the elbows flared wide out to the sides.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.16, 0.56, -0.06] }, pole: [1, -0.6, 0] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.18, 0.18, -0.1] }, pole: [1, -0.6, 0] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  'Anti-Gravity_Press': {
    camera: { azimuth: -110, elevation: 15 },
    // Chest down on an incline bench, the bar held up behind the head: pressed out in line with the body.
    start: { ...CHEST_PAD_STANCE, arm: { ik: { from: 'shoulder', offset: [0.22, 0.14, 0.02] }, pole: [1, -0.5, -0.3] }, hand: OVERHAND },
    end: { ...CHEST_PAD_STANCE, arm: { ik: { from: 'shoulder', offset: [0.14, 0.42, 0.4] }, pole: [1, -0.5, 0] }, hand: OVERHAND },
    props: [...CHEST_PAD, { kind: 'barbell', plates: 'small' }],
  },

  'Bent_Over_Low-Pulley_Side_Lateral': {
    camera: { azimuth: -40, elevation: 15 },
    // Bent over beside a low pulley, the handle in the far hand across the body: raised out to the side.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [-0.08, 0.5, 0.2], pole: [1, 0, -0.5] },
      armR: { flex: 70, abduct: 4 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 25, abduct: 82, bend: 12 },
      armR: { flex: 70, abduct: 4 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'cable', from: [-0.55, 0.15, 0.42], side: 'L' }, COLUMN(0.35, 2, -0.72)],
  },

  'wger-79': {
    camera: { azimuth: -55, elevation: 8 },
    // Bent high pulls: leaning forward a little, the dumbbells pulled up to the chest with the elbows as high as they go.
    start: { root: { pitch: 30, offset: [0, -0.04, -0.12] }, spine: { neck: -10 }, leg: { ik: 'stand', pole: [0.25, 0, 1] }, arm: { flex: 30, abduct: 6 }, hand: OVERHAND },
    end: {
      root: { pitch: 30, offset: [0, -0.04, -0.12] },
      spine: { neck: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: { from: 'shoulder', offset: [0.16, -0.08, 0.14] }, pole: [1, 1, -0.2] },
      hand: OVERHAND,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1807': {
    camera: { azimuth: -20, elevation: 6 },
    // Behind-the-back cable lateral raise: side-on to a low pulley, the cable running behind the
    // body to the far hand: the arm raised out to the side.
    start: { arm: { ik: [0.24, 0.8, -0.2], pole: [1, 0, 0.3] }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    end: { arm: { abduct: 85, flex: 0, bend: 10 }, armR: HANG, hand: NEUTRAL, handR: { curl: 0.3 } },
    props: [{ kind: 'cable', from: [-0.6, 0.2, -0.62], side: 'L' }, COLUMN(-0.69, 2, -0.75)],
  },

  Bodyweight_Mid_Row: {
    camera: { azimuth: -75, elevation: 10 },
    // Under a bar at waist height, the body straight from the heels: the chest pulled up to the bar,
    // palms facing away.
    start: {
      root: { pitch: -71, offset: [0, -0.541, 0.024] },
      ground: false,
      leg: { ik: [0.085, 0.065, 0.763], pole: [0, 1, 0], foot: 70 },
      arm: { ik: [0.34, 0.925, -0.09], pole: [0.8, -1, 0.2] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -52, offset: [0, -0.313, 0.148] },
      ground: false,
      leg: { ik: [0.085, 0.065, 0.763], pole: [0, 1, 0], foot: 70 },
      arm: { ik: [0.34, 0.925, -0.09], pole: [1, -1, 0.2] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'bar', at: [0, 0.925, -0.09], length: 1.3 },
      { kind: 'post', from: [0.65, 0, -0.09], to: [0.65, 0.925, -0.09], radius: 0.025 },
      { kind: 'post', from: [-0.65, 0, -0.09], to: [-0.65, 0.925, -0.09], radius: 0.025 },
    ],
  },

  Inverted_Row_with_Straps: {
    camera: { azimuth: -75, elevation: 10 },
    // Holding the handles of two straps hung from above, the body straight from the heels: the chest
    // pulled up between the hands.
    start: {
      root: { pitch: -71, offset: [0, -0.541, 0.024] },
      ground: false,
      leg: { ik: [0.085, 0.065, 0.763], pole: [0, 1, 0], foot: 70 },
      arm: { ik: [0.24, 0.925, -0.09], pole: [0.8, -1, 0.2] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -52, offset: [0, -0.313, 0.148] },
      ground: false,
      leg: { ik: [0.085, 0.065, 0.763], pole: [0, 1, 0], foot: 70 },
      arm: { ik: [0.24, 0.925, -0.09], pole: [0.6, -1, 0.2] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'post', from: [0.24, 0.86, -0.09], to: [0.24, 0.99, -0.09], radius: 0.016, held: true },
      { kind: 'post', from: [-0.24, 0.86, -0.09], to: [-0.24, 0.99, -0.09], radius: 0.016, held: true },
      { kind: 'post', from: [0.24, 0.99, -0.09], to: [0.2, 2.5, -0.09], radius: 0.008 },
      { kind: 'post', from: [-0.24, 0.99, -0.09], to: [-0.2, 2.5, -0.09], radius: 0.008 },
      { kind: 'box', min: [-0.4, 2.5, -0.15], max: [0.4, 2.56, -0.03], look: 'frame' },
    ],
  },

  'wger-1738': {
    camera: { azimuth: -55, elevation: 2 },
    // Neutral-grip pull-up: palms facing on parallel handles, pulled up until the chin clears them.
    start: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.22, 2.26, 0.08], pole: [0.5, -1, 0.5] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -18, offset: [0, 0.75, 0.02] },
      spine: { neck: -20 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.22, 2.26, 0.08], pole: [0.3, -1, 0.8] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'Rocky_Pull-Ups_Pulldowns': {
    camera: { azimuth: -55, elevation: 2 },
    // A wide grip: pulled up to the bar in front of the head, then lowered and pulled up behind it in turn.
    start: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.42, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 2, offset: [0, 0.72, 0.1] },
      spine: { neck: 18 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.42, 2.26, 0.08], pole: [1, -1, -0.2] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  Side_To_Side_Chins: {
    camera: { azimuth: -20, elevation: 2 },
    // A wide grip: pulled up toward the left hand, lowered, then up toward the right.
    start: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.42, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -14, offset: [0.15, 0.7, 0.02] },
      spine: { neck: -12 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.42, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      armR: { ik: [0.42, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'Archer_Pull-Up': {
    camera: { azimuth: -20, elevation: 2 },
    // A very wide grip: pulled up toward the left hand while the right arm straightens out along the bar.
    start: {
      root: { pitch: -6, offset: [0, 0.36, -0.04] },
      ground: false,
      leg: { foot: -30 },
      arm: { ik: [0.5, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -10, offset: [0.24, 0.62, 0.02] },
      spine: { neck: -10 },
      ground: false,
      leg: { foot: -30 },
      arm: { ik: [0.5, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      armR: { ik: [0.5, 2.26, 0.08], pole: [0, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.4 }],
  },

  'Handstand_Push-Ups': {
    camera: { azimuth: -110, elevation: 8 },
    // In a handstand with the heels against a wall: lowered until the head nearly touches the floor,
    // then pressed back up.
    start: {
      root: { pitch: 180, offset: [0, 0.27, 0] },
      ground: false,
      leg: { foot: -20 },
      arm: { ik: [0.2, 0.015, 0.0], pole: [1, 0.3, -0.5] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: 180, offset: [0, 0.03, 0] },
      ground: false,
      leg: { foot: -20 },
      arm: { ik: [0.2, 0.015, 0.0], pole: [1, 0.3, -0.5] },
      hand: { flat: true },
    },
    props: [{ kind: 'box', min: [-0.6, 0, 0.22], max: [0.6, 2.3, 0.3], look: 'frame' }],
  },

  Freestanding_Handstand: {
    camera: { azimuth: -75, elevation: 8 },
    // From a lunge with the arms overhead, the hands put down and the legs kicked up to balance in a handstand.
    start: {
      root: { offset: [0, -0.2, -0.2] },
      ground: false,
      leg: { ik: [0.12, 0.076, 0.25], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.08, -0.55], pole: [0, 0, 1], foot: -40 },
      arm: { flex: 170, abduct: 6 },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: 180, offset: [0, 0.27, 0] },
      ground: false,
      leg: { foot: -30 },
      arm: { ik: [0.2, 0.015, 0.0], pole: [1, 0.3, -0.5] },
      hand: { flat: true },
    },
  },

  Pike_Compression_Lift: {
    camera: { azimuth: -72, elevation: 10 },
    // Sitting with the legs straight and together, the hands on the floor beside the knees: the heels
    // lifted off the floor by the hip flexors.
    start: { root: { pitch: 15 }, spine: { chest: 10, neck: -5 }, leg: { flex: 105, foot: -20 }, arm: { ik: [0.2, 0.015, 0.42], pole: [0.3, -0.2, -1] }, hand: { flat: true } },
    end: { root: { pitch: 15 }, spine: { chest: 10, neck: -5 }, leg: { flex: 117, foot: -25 }, arm: { ik: [0.2, 0.015, 0.42], pole: [0.3, -0.2, -1] }, hand: { flat: true } },
  },

  'wger-1659': {
    camera: { azimuth: -40, elevation: 6 },
    // Cross-body single-arm lat pulldown: sitting at an angle, the left hand reaching up across to the
    // pulley above the right side, pulled down to the left of the chest.
    start: {
      root: { pitch: -10, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [-0.1, 1.95, 0.18], pole: [0.6, -1, -0.2] },
      armR: { flex: 20, abduct: 10, bend: 30 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: -10, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.08, -0.06, 0.06] }, pole: [0.6, -1, -0.5] },
      armR: { flex: 20, abduct: 10, bend: 30 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'cable', from: [-0.15, 2.42, 0.18], side: 'L' },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.2, 2.44, -0.56], max: [-0.1, 2.52, 0.24], look: 'frame' },
    ],
  },

  'Single-Leg_High_Box_Squat': {
    camera: { azimuth: -60, elevation: 8 },
    // Standing on a high box on the left leg, the right leg hanging off its side: squatting down on
    // the one leg until the right foot reaches below the box top.
    start: {
      root: { offset: [0, 0.4, 0] },
      ground: false,
      leg: { ik: [0.09, 0.476, 0.0], pole: [0.2, 0, 1], foot: 0 },
      legR: { flex: 8, foot: -10 },
      arm: { flex: 60 },
      hand: { curl: 0.3 },
    },
    end: {
      root: { pitch: 35, offset: [0, -0.08, -0.12] },
      ground: false,
      spine: { neck: -10 },
      leg: { ik: [0.09, 0.476, 0.02], pole: [0.2, 0, 1], foot: 0 },
      legR: { flex: 50, bend: 15, foot: -10 },
      arm: { flex: 115 },
      hand: { curl: 0.3 },
    },
    props: [{ kind: 'box', min: [-0.02, 0, -0.25], max: [0.32, 0.4, 0.3], look: 'step' }],
  },

  'wger-1948': {
    camera: { azimuth: -70, elevation: 8 },
    // One-leg box squat: on the left leg in front of a box, the right leg held out in front: sat back
    // down onto the box and stood back up.
    start: { legR: { flex: 25, foot: -5 }, arm: { flex: 70 }, hand: { curl: 0.3 } },
    end: {
      root: { pitch: 30, offset: [0, -0.43, -0.2] },
      spine: { neck: -10 },
      leg: { ik: [0.09, 0.076, 0.04], pole: [0.2, 0, 1], foot: 0 },
      legR: { flex: 110, foot: -10 },
      arm: { flex: 110 },
      hand: { curl: 0.3 },
    },
    props: [{ kind: 'box', min: [-0.22, 0, -0.62], max: [0.22, 0.42, -0.22], look: 'step', fit: 'under' }],
  },
  'wger-378': {
    camera: { azimuth: -62, elevation: 6 },
    // Leg raises, standing (captain's chair): the forearms on the pads, the body hanging: the straight
    // legs raised as high as they go.
    start: { root: { offset: [0, 0.35, 0] }, ground: false, leg: { foot: -25 }, arm: { bend: 90, abduct: 4 }, hand: NEUTRAL },
    end: { root: { pitch: -8, offset: [0, 0.35, 0] }, ground: false, leg: { flex: 95, bend: 4, foot: -25 }, arm: { bend: 90, abduct: 4 }, hand: NEUTRAL },
    props: [
      { kind: 'box', min: [0.17, 1.35, -0.06], max: [0.33, 1.41, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.33, 1.35, -0.06], max: [-0.17, 1.41, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.18, 0.95, -0.22], max: [0.18, 1.7, -0.16], look: 'pad', fit: 'behind' },
      { kind: 'post', from: [0.36, 0, -0.25], to: [0.36, 1.4, -0.25], radius: 0.03 },
      { kind: 'post', from: [-0.36, 0, -0.25], to: [-0.36, 1.4, -0.25], radius: 0.03 },
      { kind: 'box', min: [-0.4, 0, -0.4], max: [0.4, 0.03, 0.3], look: 'frame' },
    ],
  },

  'wger-291': {
    camera: { azimuth: -62, elevation: 8 },
    // Hindu squats: the arms swung back as the body squats down onto the toes, then forward and up
    // as it stands.
    start: { arm: { flex: 80, abduct: 6 }, hand: { curl: 0.6 } },
    end: {
      root: { pitch: 22, offset: [0, -0.5, -0.02] },
      spine: { neck: -8 },
      leg: { ik: [0.14, 0.13, 0.0], pole: [0.4, 0, 1], foot: -40 },
      arm: { flex: -30, abduct: 6 },
      hand: { curl: 0.6 },
    },
  },

  'wger-1733': {
    camera: { azimuth: -55, elevation: 8 },
    // Isometric squat to failure: lowered to the thighs level, the arms out in front, and held there.
    start: { leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: { flex: 10, abduct: 6 }, hand: { curl: 0.3 } },
    end: {
      root: { pitch: 30, offset: [0, -0.42, -0.14] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 115, abduct: 6 },
      hand: { curl: 0.3 },
    },
  },

  'wger-1514': {
    camera: { azimuth: -20, elevation: 8 },
    // Lateral walk: in a half squat, the left foot stepped out to the side, the right following.
    start: {
      root: { pitch: 20, offset: [0, -0.22, -0.06] },
      leg: { ik: [0.13, 0.076, 0.0], pole: [0.4, 0, 1], foot: 0 },
      arm: { flex: 40, bend: 60 },
      hand: { curl: 0.6 },
    },
    end: {
      root: { pitch: 20, offset: [0.15, -0.26, -0.06] },
      leg: { ik: [0.52, 0.076, 0.0], pole: [0.6, 0, 1], foot: 0 },
      legR: { ik: [0.0, 0.076, 0.0], pole: [0.4, 0, 1], foot: 0 },
      arm: { flex: 40, bend: 60 },
      hand: { curl: 0.6 },
    },
  },

  'wger-1910': {
    camera: { azimuth: -78, elevation: 10 },
    // Kneeling superman: on all fours, the right leg pushed back straight and the left arm reached
    // forward, both level with the back.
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
      legR: { flex: -8, foot: -40 },
      arm: { flex: 172 },
      hand: { curl: 0.2 },
      armR: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      handR: { flat: true },
    },
  },

  'wger-957': {
    camera: { azimuth: -78, elevation: 10 },
    // Quadruped arm and leg raise: on all fours, the left arm and right leg raised level together.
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
      arm: { flex: 168, abduct: 10 },
      hand: { curl: 0.3 },
      armR: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      handR: { flat: true },
    },
  },

  'wger-1287': {
    camera: { azimuth: -72, elevation: 14 },
    // Reach ups: on the back, the knees bent, the arms reaching up: the shoulders curled off the floor
    // as the hands reach toward the knees.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { flex: 95, abduct: 6 },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { chest: 32, neck: 12, head: 8 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { flex: 70, abduct: 6 },
      hand: { curl: 0.2 },
    },
  },

  'wger-1105': {
    camera: { azimuth: -72, elevation: 10 },
    // Seated knee tuck: sitting back on the hands, the legs held up: stretched out long, then the
    // knees pulled in to the chest.
    start: {
      root: { pitch: -45, offset: [0, -0.72, 0] },
      leg: { flex: 30, foot: -20 },
      arm: { ik: [0.2, 0.004, -0.3], pole: [0.3, 0.2, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: -25, offset: [0, -0.72, 0] },
      spine: { chest: 10 },
      leg: { flex: 110, bend: 120, foot: -20 },
      arm: { ik: [0.2, 0.004, -0.3], pole: [0.3, 0.2, -1] },
      hand: { flat: true },
    },
  },

  'wger-171': {
    camera: { azimuth: -68, elevation: 18 },
    // Incline crunches: on a sloped bench, the head low and the feet hooked at the top: the shoulders
    // curled up off it.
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

  'wger-1141': {
    camera: { azimuth: -75, elevation: 8 },
    // Arabesque: on the left leg, the hips level: tipped forward as the straight right leg lifts
    // behind, the arms reaching forward.
    start: { leg: { ik: 'stand', pole: [0.2, 0, 1] }, legR: { flex: -5, foot: -10 }, arm: { abduct: 25 }, hand: { curl: 0.2 } },
    end: {
      root: { pitch: 70, offset: [0, -0.03, -0.05] },
      spine: { neck: -20 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      legR: { flex: -10, foot: -20 },
      arm: { flex: 150, abduct: 20 },
      hand: { curl: 0.2 },
    },
  },

  'wger-1243': {
    camera: { azimuth: -72, elevation: 6 },
    // Double leg calf raise: standing on the floor, a hand on a post for balance: up onto the toes.
    start: { leg: { foot: 0 }, arm: { ik: [0.4, 1.0, 0.2], pole: [0.3, -1, -0.6] }, armR: HANG, hand: { curl: 0.6 } },
    end: { root: { offset: [0, 0.1, 0.06] }, ground: false, leg: { foot: -35 }, arm: { ik: [0.4, 1.0, 0.2], pole: [0.3, -1, -0.6] }, armR: HANG, hand: { curl: 0.6 } },
    props: [{ kind: 'post', from: [0.43, 0, 0.2], to: [0.43, 1.05, 0.2], radius: 0.022, held: true }],
  },

  'wger-1804': {
    camera: { azimuth: -75, elevation: 8 },
    // Ankle dorsiflexion rocks: half kneeling, the left foot flat in front: the knee rocked forward
    // over the toes, the heel kept down.
    start: {
      root: { offset: [0, -0.4, 0] },
      leg: { ik: [0.13, 0.076, 0.42], pole: [0, 0.3, 1], foot: 0 },
      legR: { flex: 0, bend: 90, foot: -80 },
      arm: { ik: { onHips: [0.2, 0.05, 0.3] }, pole: [0.5, -0.3, -0.5] },
      hand: { curl: 0.2 },
    },
    end: {
      root: { offset: [0, -0.4, 0.1] },
      leg: { ik: [0.13, 0.076, 0.42], pole: [0, 0, 1], foot: 0 },
      legR: { flex: -12, bend: 95, foot: -80 },
      arm: { ik: { onHips: [0.2, 0.05, 0.3] }, pole: [0.5, -0.3, -0.5] },
      hand: { curl: 0.2 },
    },
  },

  'wger-124': {
    camera: { azimuth: -55, elevation: 8 },
    // Braced squat: a plate held out in front at chest height on straight arms, squatting down.
    start: {
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [-0.17, -0.05, 0.52] }, pole: [0.5, -1, 0] },
      hand: { curl: 0.7, pronate: 90 },
    },
    end: {
      root: { pitch: 25, offset: [0, -0.48, -0.14] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [-0.17, -0.08, 0.52] }, pole: [0.5, -1, 0] },
      hand: { curl: 0.7, pronate: 90 },
    },
    props: [{ kind: 'plate' }],
  },

  'wger-1528': {
    camera: { azimuth: -70, elevation: 14 },
    // Glute drive: the upper back on the machine's pad, a belt over the hips: the hips driven up
    // until the body is level from the shoulders to the knees.
    start: {
      root: { pitch: -60, offset: [0, -0.64, 0] },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.3, 0.42, -0.1], pole: [0.5, 1, -0.2] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: -88, offset: [0, -0.38, 0.03] },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.3, 0.42, -0.1], pole: [0.5, 1, -0.2] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: -0.4, to: -0.95, top: 0.4, fit: 'under' },
      { kind: 'post', from: [0.3, 0.3, -0.1], to: [0.3, 0.5, -0.1], radius: 0.016, held: true },
      { kind: 'post', from: [-0.3, 0.3, -0.1], to: [-0.3, 0.5, -0.1], radius: 0.016, held: true },
      { kind: 'box', min: [-0.4, -0.03, -1.0], max: [0.4, 0.0, 0.6], look: 'frame' },
    ],
  },

  'wger-2538': {
    camera: { azimuth: -20, elevation: 6 },
    // Lateral raise isometric: the dumbbells raised out to the sides and held there.
    start: { arm: { abduct: 6 }, hand: NEUTRAL },
    end: { arm: { abduct: 80, flex: 8, bend: 12 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1429': {
    camera: { azimuth: -40, elevation: 8 },
    // Dumbbell shoulder rotations: the upper arms out level, the elbows bent 90 degrees: the forearms
    // turned from pointing down to pointing up.
    start: { arm: { abduct: 85, bend: 90, twist: -80 }, hand: OVERHAND },
    end: { arm: { abduct: 85, bend: 90, twist: 80 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1686': {
    camera: { azimuth: -70, elevation: 14 },
    // Glute bridge single-arm press: holding a bridge, one dumbbell pressed from the chest to straight up.
    start: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.11, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.14, 0.06] }, pole: [1, -1, 0] },
      hand: NEUTRAL,
      armR: { flex: -24 },
      handR: { flat: true },
    },
    end: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.11, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.0] }, pole: [1, -1, 0] },
      hand: NEUTRAL,
      armR: { flex: -24 },
      handR: { flat: true },
    },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  'wger-1195': {
    camera: { azimuth: -20, elevation: 8 },
    // Side slides and squats: low in a defensive stance, a quick slide to the side, then a squat.
    start: {
      root: { pitch: 25, offset: [0, -0.24, -0.06] },
      leg: { ik: [0.25, 0.076, 0.0], pole: [0.6, 0, 1], foot: 0 },
      arm: { flex: 40, bend: 50 },
      hand: { curl: 0.5 },
    },
    end: {
      root: { pitch: 30, offset: [0, -0.48, -0.14] },
      spine: { neck: -8 },
      leg: { ik: [0.25, 0.076, -0.03], pole: [0.6, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 100, bend: 20 },
      hand: { curl: 0.5 },
    },
  },

  Bear_Crawl: {
    camera: { azimuth: -78, elevation: 10 },
    // On the hands and feet, the knees hovering just off the floor, the back flat: the left hand and
    // the right foot stepped forward together.
    start: {
      root: { pitch: 80, offset: [0, -0.29, 0] },
      ground: false,
      spine: { head: 5 },
      leg: { ik: [0.12, 0.076, -0.18], pole: [0, 0, 1], foot: -50 },
      arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: 80, offset: [0, -0.29, 0.06] },
      ground: false,
      spine: { head: 5 },
      leg: { ik: [0.12, 0.076, -0.14], pole: [0, 0, 1], foot: -50 },
      legR: { ik: [0.12, 0.1, 0.0], pole: [0, 0, 1], foot: -50 },
      arm: { ik: [0.19, 0.04, 0.78], pole: [0.2, 0, -1] },
      hand: { flat: true },
      armR: { ik: [0.19, 0.004, 0.58], pole: [0.2, 0, -1] },
      handR: { flat: true },
    },
  },

  Trap_Bar_Deadlift: {
    camera: { azimuth: -50, elevation: 10 },
    // Standing inside a hexagonal bar, squatted down to its handles at the sides: stood up with it.
    start: { root: { pitch: 35, offset: [0, -0.45, -0.1] }, spine: { neck: -15 }, leg: { ik: [0.15, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: [0.31, 0.3, 0], pole: [0.2, 0, -1] }, hand: NEUTRAL, props: [{ kind: 'post', from: [0.31, 0.3, -0.07], to: [0.31, 0.3, 0.07], radius: 0.016, held: true }, { kind: 'post', from: [0.31, 0.3, 0.07], to: [0.44, 0.3, 0.07], radius: 0.016 }, { kind: 'post', from: [0.31, 0.3, -0.07], to: [0.44, 0.3, -0.07], radius: 0.016 }, { kind: 'post', from: [0.44, 0.3, 0], to: [0.15, 0.3, 0.44], radius: 0.016 }, { kind: 'post', from: [0.44, 0.3, 0], to: [0.15, 0.3, -0.44], radius: 0.016 }, { kind: 'post', from: [0.44, 0.3, 0], to: [0.85, 0.3, 0], radius: 0.025 }, { kind: 'post', from: [0.6, 0.3, 0], to: [0.65, 0.3, 0], radius: 0.225 }, { kind: 'post', from: [-0.31, 0.3, -0.07], to: [-0.31, 0.3, 0.07], radius: 0.016, held: true }, { kind: 'post', from: [-0.31, 0.3, 0.07], to: [-0.44, 0.3, 0.07], radius: 0.016 }, { kind: 'post', from: [-0.31, 0.3, -0.07], to: [-0.44, 0.3, -0.07], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.3, 0], to: [-0.15, 0.3, 0.44], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.3, 0], to: [-0.15, 0.3, -0.44], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.3, 0], to: [-0.85, 0.3, 0], radius: 0.025 }, { kind: 'post', from: [-0.6, 0.3, 0], to: [-0.65, 0.3, 0], radius: 0.225 }, { kind: 'post', from: [-0.15, 0.3, 0.44], to: [0.15, 0.3, 0.44], radius: 0.016 }, { kind: 'post', from: [-0.15, 0.3, -0.44], to: [0.15, 0.3, -0.44], radius: 0.016 }] },
    end: { leg: { ik: [0.15, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: [0.31, 0.76, 0], pole: [0.2, 0, -1] }, hand: NEUTRAL, props: [{ kind: 'post', from: [0.31, 0.76, -0.07], to: [0.31, 0.76, 0.07], radius: 0.016, held: true }, { kind: 'post', from: [0.31, 0.76, 0.07], to: [0.44, 0.76, 0.07], radius: 0.016 }, { kind: 'post', from: [0.31, 0.76, -0.07], to: [0.44, 0.76, -0.07], radius: 0.016 }, { kind: 'post', from: [0.44, 0.76, 0], to: [0.15, 0.76, 0.44], radius: 0.016 }, { kind: 'post', from: [0.44, 0.76, 0], to: [0.15, 0.76, -0.44], radius: 0.016 }, { kind: 'post', from: [0.44, 0.76, 0], to: [0.85, 0.76, 0], radius: 0.025 }, { kind: 'post', from: [0.6, 0.76, 0], to: [0.65, 0.76, 0], radius: 0.225 }, { kind: 'post', from: [-0.31, 0.76, -0.07], to: [-0.31, 0.76, 0.07], radius: 0.016, held: true }, { kind: 'post', from: [-0.31, 0.76, 0.07], to: [-0.44, 0.76, 0.07], radius: 0.016 }, { kind: 'post', from: [-0.31, 0.76, -0.07], to: [-0.44, 0.76, -0.07], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.76, 0], to: [-0.15, 0.76, 0.44], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.76, 0], to: [-0.15, 0.76, -0.44], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.76, 0], to: [-0.85, 0.76, 0], radius: 0.025 }, { kind: 'post', from: [-0.6, 0.76, 0], to: [-0.65, 0.76, 0], radius: 0.225 }, { kind: 'post', from: [-0.15, 0.76, 0.44], to: [0.15, 0.76, 0.44], radius: 0.016 }, { kind: 'post', from: [-0.15, 0.76, -0.44], to: [0.15, 0.76, -0.44], radius: 0.016 }] },
  },

  'wger-1803': {
    camera: { azimuth: -50, elevation: 10 },
    // Trap bar squat: inside a hexagonal bar, the chest up, squatted down until the thighs are level and stood back up.
    start: { leg: { ik: [0.16, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.31, 0.76, 0], pole: [0.2, 0, -1] }, hand: NEUTRAL, props: [{ kind: 'post', from: [0.31, 0.76, -0.07], to: [0.31, 0.76, 0.07], radius: 0.016, held: true }, { kind: 'post', from: [0.31, 0.76, 0.07], to: [0.44, 0.76, 0.07], radius: 0.016 }, { kind: 'post', from: [0.31, 0.76, -0.07], to: [0.44, 0.76, -0.07], radius: 0.016 }, { kind: 'post', from: [0.44, 0.76, 0], to: [0.15, 0.76, 0.44], radius: 0.016 }, { kind: 'post', from: [0.44, 0.76, 0], to: [0.15, 0.76, -0.44], radius: 0.016 }, { kind: 'post', from: [0.44, 0.76, 0], to: [0.85, 0.76, 0], radius: 0.025 }, { kind: 'post', from: [0.6, 0.76, 0], to: [0.65, 0.76, 0], radius: 0.225 }, { kind: 'post', from: [-0.31, 0.76, -0.07], to: [-0.31, 0.76, 0.07], radius: 0.016, held: true }, { kind: 'post', from: [-0.31, 0.76, 0.07], to: [-0.44, 0.76, 0.07], radius: 0.016 }, { kind: 'post', from: [-0.31, 0.76, -0.07], to: [-0.44, 0.76, -0.07], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.76, 0], to: [-0.15, 0.76, 0.44], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.76, 0], to: [-0.15, 0.76, -0.44], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.76, 0], to: [-0.85, 0.76, 0], radius: 0.025 }, { kind: 'post', from: [-0.6, 0.76, 0], to: [-0.65, 0.76, 0], radius: 0.225 }, { kind: 'post', from: [-0.15, 0.76, 0.44], to: [0.15, 0.76, 0.44], radius: 0.016 }, { kind: 'post', from: [-0.15, 0.76, -0.44], to: [0.15, 0.76, -0.44], radius: 0.016 }] },
    end: { root: { pitch: 22, offset: [0, -0.48, -0.08] }, spine: { neck: -10 }, leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: { ik: [0.31, 0.32, 0], pole: [0.2, 0, -1] }, hand: NEUTRAL, props: [{ kind: 'post', from: [0.31, 0.32, -0.07], to: [0.31, 0.32, 0.07], radius: 0.016, held: true }, { kind: 'post', from: [0.31, 0.32, 0.07], to: [0.44, 0.32, 0.07], radius: 0.016 }, { kind: 'post', from: [0.31, 0.32, -0.07], to: [0.44, 0.32, -0.07], radius: 0.016 }, { kind: 'post', from: [0.44, 0.32, 0], to: [0.15, 0.32, 0.44], radius: 0.016 }, { kind: 'post', from: [0.44, 0.32, 0], to: [0.15, 0.32, -0.44], radius: 0.016 }, { kind: 'post', from: [0.44, 0.32, 0], to: [0.85, 0.32, 0], radius: 0.025 }, { kind: 'post', from: [0.6, 0.32, 0], to: [0.65, 0.32, 0], radius: 0.225 }, { kind: 'post', from: [-0.31, 0.32, -0.07], to: [-0.31, 0.32, 0.07], radius: 0.016, held: true }, { kind: 'post', from: [-0.31, 0.32, 0.07], to: [-0.44, 0.32, 0.07], radius: 0.016 }, { kind: 'post', from: [-0.31, 0.32, -0.07], to: [-0.44, 0.32, -0.07], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.32, 0], to: [-0.15, 0.32, 0.44], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.32, 0], to: [-0.15, 0.32, -0.44], radius: 0.016 }, { kind: 'post', from: [-0.44, 0.32, 0], to: [-0.85, 0.32, 0], radius: 0.025 }, { kind: 'post', from: [-0.6, 0.32, 0], to: [-0.65, 0.32, 0], radius: 0.225 }, { kind: 'post', from: [-0.15, 0.32, 0.44], to: [0.15, 0.32, 0.44], radius: 0.016 }, { kind: 'post', from: [-0.15, 0.32, -0.44], to: [0.15, 0.32, -0.44], radius: 0.016 }] },
  },

  'wger-650': {
    camera: { azimuth: -55, elevation: 8 },
    // Thruster: from the bottom of a front squat with the bar racked, stood up and pressed overhead in one go.
    start: { root: { pitch: 12, offset: [0, -0.44, -0.12] }, spine: { lumbar: -4, neck: -5 }, leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: { flex: 50, bend: 125 }, hand: { curl: 0.6, pronate: 170, flex: -80 } },
    end: { leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: { ik: { from: 'shoulder', offset: [0.08, 0.6, 0.02] }, pole: [0.5, -0.3, 0.3] }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  Weighted_Pull_Ups: {
    camera: { azimuth: -55, elevation: 2 },
    // A pull-up with a weight hung from a belt: from straight arms until the chin is over the bar.
    start: { root: { pitch: -8, offset: [0, 0.29, -0.04] }, ground: false, leg: { flex: 15, bend: 75, foot: -35 }, arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] }, hand: OVERHAND },
    end: { root: { pitch: -18, offset: [0, 0.75, 0.02] }, spine: { neck: -20 }, ground: false, leg: { flex: 15, bend: 75, foot: -35 }, arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] }, hand: OVERHAND },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  'V-Bar_Pullup': {
    camera: { azimuth: -55, elevation: 2 },
    // Hanging from a V-handle over the bar, palms facing: pulled up until the chest nears the handle.
    start: { root: { pitch: -8, offset: [0, 0.29, -0.04] }, ground: false, leg: { flex: 15, bend: 75, foot: -35 }, arm: { ik: [0.06, 2.2, 0.08], pole: [0.5, -1, 0.6] }, hand: NEUTRAL },
    end: { root: { pitch: -18, offset: [0, 0.75, 0.02] }, spine: { neck: -20 }, ground: false, leg: { flex: 15, bend: 75, foot: -35 }, arm: { ik: [0.06, 2.2, 0.08], pole: [0.3, -1, 0.9] }, hand: NEUTRAL },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }, { kind: 'handle', length: 0.12 }],
  },

  Weighted_Dip: {
    camera: { azimuth: -60, elevation: 6 },
    // A dip with a weight hung from a belt: lowered until the upper arms are level, leaning a little forward.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 20, bend: 70, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: { root: { pitch: 20, offset: [0, 0.2, -0.07] }, ground: false, leg: { flex: 10, bend: 80, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0.35, 0.3, -1] }, hand: NEUTRAL },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  Weighted_Bench_Dip: {
    camera: { azimuth: -72, elevation: 10 },
    // Hands on one bench and heels on another, a plate on the lap: lowered until the elbows are bent at right angles.
    start: { root: { offset: [0, -0.35, 0.054] }, ground: false, leg: { ik: [0.1, 0.5, 0.78], pole: [0, 1, 0.2], foot: 10 }, arm: { ik: [0.19, 0.465, -0.12], pole: [0, 0.2, -1] }, hand: { flat: true } },
    end: { root: { offset: [0, -0.53, 0.054] }, ground: false, leg: { ik: [0.1, 0.5, 0.78], pole: [0, 1, 0.2], foot: 10 }, arm: { ik: [0.19, 0.465, -0.12], pole: [0, 0.2, -1] }, hand: { flat: true } },
    props: [{ kind: 'bench', from: -0.1, to: -0.62, top: 0.45, width: 0.36 }, { kind: 'bench', from: 0.7, to: 1.1, top: 0.42, width: 0.36 }],
  },

  'wger-1902': {
    camera: { azimuth: -70, elevation: 9 },
    // Weighted push-ups: a push-up with a plate on the upper back.
    start: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.16 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
  },

  Weighted_Squat: {
    camera: { azimuth: -55, elevation: 8 },
    // A weight held in front of the chest, squatting down until the thighs pass level.
    start: { leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 }, arm: { ik: { from: 'shoulder', offset: [-0.12, -0.14, 0.28] }, pole: [0.3, -1, 0.1] }, hand: NEUTRAL },
    end: { root: { pitch: 28, offset: [0, -0.48, -0.12] }, spine: { lumbar: -4, neck: -8 }, leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 }, arm: { ik: { from: 'shoulder', offset: [-0.12, -0.14, 0.28] }, pole: [0.3, -1, 0.1] }, hand: NEUTRAL },
    props: [{ kind: 'kettlebell', hang: true }],
  },

  'Two-Arm_Kettlebell_Jerk': {
    camera: { azimuth: -50, elevation: 8 },
    // A kettlebell racked on each forearm, a dip and drive: both caught overhead in a quarter squat.
    start: { root: { offset: [0, -0.09, 0] }, leg: { ik: [0.15, 0.076, 0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.04, -0.12, 0.17] }, pole: [0.4, -1, 0] }, hand: NEUTRAL },
    end: { root: { offset: [0, -0.13, -0.02] }, leg: { ik: [0.17, 0.076, -0.01], pole: [0.5, 0, 1], foot: 0, twist: 12 }, arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, hand: NEUTRAL },
    props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R' }],
  },

  'wger-694': {
    camera: { azimuth: -50, elevation: 8 },
    // Upright row with dumbbells: pulled up along the body to the chest, the elbows leading high.
    start: { arm: { flex: 8, abduct: 3 }, hand: OVERHAND },
    end: { arm: { ik: { from: 'shoulder', offset: [0.02, -0.06, 0.2] }, pole: [1, 0.8, -0.3] }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1336': {
    camera: { azimuth: -70, elevation: 6 },
    // Overhead triceps extension: one dumbbell in both hands straight overhead, lowered behind the head.
    start: { arm: { flex: 172, abduct: 1, bend: 3 }, hand: { curl: 0.8, pronate: 170 } },
    end: { arm: { flex: 165, abduct: 1, bend: 125 }, hand: { curl: 0.8, pronate: 170 } },
    props: [{ kind: 'dumbbell' }],
  },

  'wger-660': {
    camera: { azimuth: -64, elevation: 8 },
    // Triceps extension on a cable with a bar: the bar pushed down from the chest until the arms are straight.
    start: { root: { pitch: 6 }, arm: { flex: 6, bend: 105, abduct: 4 }, hand: OVERHAND },
    end: { root: { pitch: 6 }, arm: { flex: 8, bend: 4, abduct: 4 }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 0.5 }, { kind: 'cable', from: [0, 2.05, 0.5] }, { kind: 'box', min: [-0.15, 0, 0.53], max: [0.15, 2.15, 0.66], look: 'frame' }],
  },

  Straight_Bar_Bench_Mid_Rows: {
    camera: { azimuth: -80, elevation: 12 },
    // Lying face down on a high flat bench, a bar rowed up from straight arms to the bench.
    start: { root: { pitch: 90, offset: [0, -0.03, -0.45] }, ground: false, spine: { neck: -25 }, arm: { flex: 90, abduct: 10 }, hand: OVERHAND },
    end: { root: { pitch: 90, offset: [0, -0.03, -0.45] }, ground: false, spine: { neck: -25 }, arm: { ik: [0.3, 0.6, 0], pole: [0.6, 1, -0.4] }, hand: OVERHAND },
    props: [{ kind: 'box', min: [-0.18, 0.65, -1.4], max: [0.18, 0.71, 0.05], look: 'pad', fit: 'under' }, { kind: 'post', from: [0, 0, -0.1], to: [0, 0.66, -0.1], radius: 0.03 }, { kind: 'post', from: [0, 0, -1.2], to: [0, 0.66, -1.2], radius: 0.03 }, { kind: 'barbell' }],
  },

  'wger-632': {
    camera: { azimuth: -25, elevation: 8 },
    // Sumo squats: the feet wide and turned out, the hands together in front of the chest, squatting straight down.
    start: { root: { offset: [0, -0.06, 0] }, leg: { ik: [0.32, 0.076, -0.03], pole: [0.8, 0, 0.6], foot: 0, twist: 40 }, arm: { ik: { from: 'shoulder', offset: [-0.15, -0.2, 0.25] }, pole: [0.5, -1, 0] }, hand: { curl: 0.6 } },
    end: { root: { pitch: 10, offset: [0, -0.4, -0.04] }, spine: { lumbar: -4 }, leg: { ik: [0.32, 0.076, -0.03], pole: [0.8, 0, 0.6], foot: 0, twist: 40 }, arm: { ik: { from: 'shoulder', offset: [-0.15, -0.2, 0.25] }, pole: [0.5, -1, 0] }, hand: { curl: 0.6 } },
  },

  'Step-up_with_Knee_Raise': {
    camera: { azimuth: -70, elevation: 8 },
    // One foot on a box: stepped up onto it, the other knee driven up to hip height at the top.
    start: { root: { pitch: 10, offset: [0, -0.02, -0.05] }, leg: { ik: [0.1, 0.496, 0.36], pole: [0.1, 0, 1], foot: 0 }, legR: { ik: 'stand', pole: [0, 0, 1] }, arm: HANG },
    end: { root: { offset: [0, 0.42, 0.32] }, ground: 'support', leg: { foot: 0 }, legR: { flex: 95, bend: 95 }, arm: { flex: 30, bend: 70 }, armR: { flex: -20, bend: 40 } },
    props: [{ kind: 'box', min: [-0.25, 0, 0.18], max: [0.25, 0.42, 0.62], look: 'step', support: true }],
  },

  'wger-1776': {
    camera: { azimuth: -70, elevation: 8 },
    // Suitcase carry: walking tall with one heavy dumbbell at the side, not leaning toward it.
    start: { arm: { abduct: 6 }, armR: { abduct: 12 }, hand: NEUTRAL, handR: { curl: 0.3 } },
    end: { root: { offset: [0, -0.03, 0.05] }, leg: { ik: [0.09, 0.09, 0.28], pole: [0, 0, 1], foot: 12 }, legR: { ik: [0.09, 0.13, -0.28], pole: [0, 0, 1], foot: -28 }, arm: { abduct: 6 }, armR: { abduct: 12 }, hand: NEUTRAL, handR: { curl: 0.3 } },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  Z_Press: {
    camera: { azimuth: -45, elevation: 10 },
    // Sitting on the floor with the legs straight out in front: the bar pressed from the shoulders to overhead.
    start: { leg: { flex: 90, abduct: 8, foot: -10 }, arm: { ik: { from: 'shoulder', offset: [0.08, 0.03, 0.15] }, pole: [0.3, -1, 0.4] }, hand: OVERHAND },
    end: { leg: { flex: 90, abduct: 8, foot: -10 }, arm: { ik: { from: 'shoulder', offset: [0.08, 0.6, 0.02] }, pole: [0.5, -0.3, 0.3] }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  Suspended_Row: {
    camera: { azimuth: -75, elevation: 10 },
    // Holding the handles of two straps, leaning back from the heels: the chest pulled up to the hands.
    start: { root: { pitch: -71, offset: [0, -0.541, 0.024] }, ground: false, leg: { ik: [0.085, 0.065, 0.763], pole: [0, 1, 0], foot: 70 }, arm: { ik: [0.24, 0.925, -0.09], pole: [0.8, -1, 0.2] }, hand: NEUTRAL },
    end: { root: { pitch: -52, offset: [0, -0.313, 0.148] }, ground: false, leg: { ik: [0.085, 0.065, 0.763], pole: [0, 1, 0], foot: 70 }, arm: { ik: [0.24, 0.925, -0.09], pole: [0.6, -1, 0.2] }, hand: NEUTRAL },
    props: [{ kind: 'post', from: [0.24, 0.86, -0.09], to: [0.24, 0.99, -0.09], radius: 0.016, held: true }, { kind: 'post', from: [-0.24, 0.86, -0.09], to: [-0.24, 0.99, -0.09], radius: 0.016, held: true }, { kind: 'post', from: [0.24, 0.99, -0.09], to: [0.2, 2.5, -0.09], radius: 0.008 }, { kind: 'post', from: [-0.24, 0.99, -0.09], to: [-0.2, 2.5, -0.09], radius: 0.008 }, { kind: 'box', min: [-0.4, 2.5, -0.15], max: [0.4, 2.56, -0.03], look: 'frame' }],
  },

  'Lying_T-Bar_Row': {
    camera: { azimuth: -110, elevation: 15 },
    // Chest down on a T-bar machine's sloped pad: the handles rowed up from straight arms to the sides of the chest.
    start: { root: { pitch: 45, offset: [0, -0.1, -0.1] }, spine: { neck: -25, head: -10 }, leg: { ik: [0.12, 0.12, -0.55], pole: [0, 0, 1], foot: -40 }, arm: { flex: 45, abduct: 10 }, hand: OVERHAND },
    end: { root: { pitch: 45, offset: [0, -0.1, -0.1] }, spine: { neck: -25, head: -10 }, leg: { ik: [0.12, 0.12, -0.55], pole: [0, 0, 1], foot: -40 }, arm: { ik: { from: 'shoulder', offset: [0.16, -0.15, -0.22] }, pole: [0.5, 1, -1] }, hand: OVERHAND },
    props: [{ kind: 'box', min: [-0.15, 0.55, 0.22], max: [0.15, 1.25, 0.28], look: 'pad', tilt: -45, fit: 'front' }, { kind: 'post', from: [0, 0, 0.4], to: [0, 0.75, 0.2], radius: 0.03 }, { kind: 'box', min: [-0.24, 0, 0.16], max: [0.24, 0.03, 0.64], look: 'frame' }, { kind: 'barbell', plates: 'small' }],
  },
  'Bent_Over_Two-Arm_Long_Bar_Row': {
    camera: { azimuth: -70, elevation: 12 },
    // Straddling a bar wedged in a corner behind, both hands on it just behind the plates: rowed up toward the chest.
    start: {
      root: { pitch: 45, offset: [0, -0.2, -0.2] },
      spine: { neck: -25 },
      leg: { ik: [0.2, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.05, 0.45, 0.2], pole: [0.3, 0, -1] },
      hand: OVERHAND,
      props: [
        { kind: 'post', from: [0, 0.03, -1.3], to: [0, 0.45, 0.2], radius: 0.014 },
        { kind: 'post', from: [-0.07, 0.45, 0.2], to: [0.07, 0.45, 0.2], radius: 0.015, held: true },
        { kind: 'post', from: [0, 0.472, 0.277], to: [0, 0.482, 0.316], radius: 0.17 },
        { kind: 'post', from: [0, 0.45, 0.2], to: [0, 0.531, 0.489], radius: 0.025 },
      ],
    },
    end: {
      root: { pitch: 45, offset: [0, -0.2, -0.2] },
      spine: { neck: -25 },
      leg: { ik: [0.2, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.05, 0.64, 0.13], pole: [0.4, 1, -1] },
      hand: OVERHAND,
      props: [
        { kind: 'post', from: [0, 0.03, -1.3], to: [0, 0.64, 0.13], radius: 0.014 },
        { kind: 'post', from: [-0.07, 0.64, 0.13], to: [0.07, 0.64, 0.13], radius: 0.015, held: true },
        { kind: 'post', from: [0, 0.671, 0.204], to: [0, 0.687, 0.24], radius: 0.17 },
        { kind: 'post', from: [0, 0.64, 0.13], to: [0, 0.758, 0.406], radius: 0.025 },
      ],
    },
    props: [{ kind: 'box', min: [-0.12, 0, -1.42], max: [0.12, 0.06, -1.18], look: 'frame' }],
  },
  'One-Arm_Long_Bar_Row': {
    camera: { azimuth: -110, elevation: 14 },
    // Side-on to the end of a bar wedged in a corner, the free forearm on the front knee: the bar end rowed up past the hip.
    start: {
      root: { pitch: 65, offset: [0, -0.15, -0.15] },
      spine: { neck: -20 },
      leg: { ik: [0.15, 0.076, 0.3], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.15, 0.076, -0.45], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.15, 0.55, 0.42], pole: [0.3, -1, -0.3] },
      hand: { curl: 0.5 },
      armR: { ik: [0.18, 0.4, 0.25], pole: [0.3, 0, -1] },
      handR: NEUTRAL,
      props: [
        { kind: 'post', from: [0.6, 0.03, 1.6], to: [0.0148, 0.3076, 0.5872], radius: 0.014 },
        { kind: 'post', from: [0.0148, 0.3076, 0.5872], to: [-0.18, 0.4, 0.25], radius: 0.025 },
        { kind: 'post', from: [-0.107, 0.3654, 0.3765], to: [-0.1264, 0.3746, 0.3427], radius: 0.14 },
      ],
    },
    end: {
      root: { pitch: 65, offset: [0, -0.15, -0.15] },
      spine: { neck: -20 },
      leg: { ik: [0.15, 0.076, 0.3], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.15, 0.076, -0.45], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.15, 0.55, 0.42], pole: [0.3, -1, -0.3] },
      hand: { curl: 0.5 },
      armR: { ik: [0.34, 0.7, 0.05], pole: [0.3, 1, -0.8] },
      handR: NEUTRAL,
      props: [
        { kind: 'post', from: [0.6, 0.03, 1.6], to: [-0.1454, 0.5613, 0.3708], radius: 0.014 },
        { kind: 'post', from: [-0.1454, 0.5613, 0.3708], to: [-0.34, 0.7, 0.05], radius: 0.025 },
        { kind: 'post', from: [-0.267, 0.648, 0.17], to: [-0.2865, 0.6619, 0.1382], radius: 0.14 },
      ],
    },
    props: [{ kind: 'box', min: [0.48, 0, 1.48], max: [0.72, 0.06, 1.72], look: 'frame' }],
  },
  'Bent_Over_One-Arm_Long_Bar_Row': {
    camera: { azimuth: -110, elevation: 14 },
    // Bent over beside the loaded end of a bar wedged in a corner, the other hand on the knee: rowed up to the side.
    start: {
      root: { pitch: 65, offset: [0, -0.15, -0.15] },
      spine: { neck: -20 },
      leg: { ik: [0.15, 0.076, 0.3], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.15, 0.076, -0.45], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.15, 0.55, 0.42], pole: [0.3, -1, -0.3] },
      hand: { curl: 0.5 },
      armR: { ik: [0.18, 0.4, 0.25], pole: [0.3, 0, -1] },
      handR: NEUTRAL,
      props: [
        { kind: 'post', from: [0.6, 0.03, 1.6], to: [0.0148, 0.3076, 0.5872], radius: 0.014 },
        { kind: 'post', from: [0.0148, 0.3076, 0.5872], to: [-0.18, 0.4, 0.25], radius: 0.025 },
        { kind: 'post', from: [-0.107, 0.3654, 0.3765], to: [-0.1264, 0.3746, 0.3427], radius: 0.14 },
      ],
    },
    end: {
      root: { pitch: 65, offset: [0, -0.15, -0.15] },
      spine: { neck: -20 },
      leg: { ik: [0.15, 0.076, 0.3], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.15, 0.076, -0.45], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.15, 0.55, 0.42], pole: [0.3, -1, -0.3] },
      hand: { curl: 0.5 },
      armR: { ik: [0.34, 0.7, 0.05], pole: [0.3, 1, -0.8] },
      handR: NEUTRAL,
      props: [
        { kind: 'post', from: [0.6, 0.03, 1.6], to: [-0.1454, 0.5613, 0.3708], radius: 0.014 },
        { kind: 'post', from: [-0.1454, 0.5613, 0.3708], to: [-0.34, 0.7, 0.05], radius: 0.025 },
        { kind: 'post', from: [-0.267, 0.648, 0.17], to: [-0.2865, 0.6619, 0.1382], radius: 0.14 },
      ],
    },
    props: [{ kind: 'box', min: [0.48, 0, 1.48], max: [0.72, 0.06, 1.72], look: 'frame' }],
  },
  'Incline_Push-Up_Reverse_Grip': {
    camera: { azimuth: -72, elevation: 9 },
    // The incline push-up with the hands turned so the fingers point back, the elbows kept in by the sides.
    start: { plank: { shoulders: 'straight', raise: 0.45 }, arm: { pole: [0.2, 0.3, -1] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.24, raise: 0.45 }, arm: { pole: [0.2, 0.3, -1] }, hand: { flat: true } },
    props: [{ kind: 'box', min: [-0.45, 0, 0.25], max: [0.45, 0.45, 0.6], look: 'step' }],
  },
  'wger-1693': {
    camera: { azimuth: -68, elevation: 14 },
    // Incline static hold: on an incline bench, the dumbbells pressed halfway up and held still, the elbows bent.
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.2, 0.1, 0.1] }, pole: [1, -1, -0.3] }, hand: FIST },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.12, 0.34, 0.1] }, pole: [1, -0.8, -0.4] }, hand: FIST },
    props: [...INCLINE_BENCH(), { kind: 'dumbbells' }],
  },
  Good_Morning_off_Pins: {
    camera: { azimuth: -66, elevation: 8 },
    // From standing with a bar on the back, bent forward until it settles on pins set in a rack, then stood back up.
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 72, offset: [0, -0.03, -0.24] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [
      { kind: 'barbell' },
      { kind: 'post', from: [0.55, 0, -0.2], to: [0.55, 1.6, -0.2], radius: 0.03 },
      { kind: 'post', from: [-0.55, 0, -0.2], to: [-0.55, 1.6, -0.2], radius: 0.03 },
      { kind: 'post', from: [0.55, 0, 0.6], to: [0.55, 1.6, 0.6], radius: 0.03 },
      { kind: 'post', from: [-0.55, 0, 0.6], to: [-0.55, 1.6, 0.6], radius: 0.03 },
      { kind: 'post', from: [0.55, 0.95, -0.2], to: [0.55, 0.95, 0.6], radius: 0.015 },
      { kind: 'post', from: [-0.55, 0.95, -0.2], to: [-0.55, 0.95, 0.6], radius: 0.015 },
    ],
  },
  Bradford_Rocky_Presses: {
    camera: { azimuth: -60, elevation: 8 },
    // The bar pressed from the front of the shoulders to just over the head and lowered behind the neck, then back over to the front.
    start: { arm: { ik: { from: 'shoulder', offset: [0.08, 0.03, 0.15] }, pole: [0.3, -1, 0.4] }, hand: OVERHAND },
    end: { spine: { neck: 10 }, arm: { ik: { from: 'shoulder', offset: [0.12, 0.14, -0.1] }, pole: [1, -1, 0] }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },
  'wger-1445': {
    camera: { azimuth: -75, elevation: 8 },
    // Jerk: from the bar racked on the shoulders, a dip and drive, caught overhead in a split.
    start: {
      leg: { ik: [0.15, 0.076, -0.01], pole: [0.4, 0, 1], foot: 0, twist: 10 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    end: {
      root: { offset: [0, -0.2, -0.08] },
      ground: false,
      leg: { ik: [0.14, 0.076, 0.42], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [0.14, 0.14, -0.62], pole: [0, 0, 1], foot: -45 },
      arm: { ik: { from: 'shoulder', offset: [0.1, 0.58, -0.03] }, pole: [1, -0.3, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell' }],
  },
  'Extended_Range_One-Arm_Kettlebell_Floor_Press': {
    camera: { azimuth: -68, elevation: 18 },
    // Lying on the floor, one kettlebell pressed up from as low as the elbow can go to straight over the shoulder.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.02, 0.56, 0.05] }, pole: [1, -1, 0] },
      armR: { abduct: 25 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.2, 0.2, 0.04] }, pole: [1, -1, 0] },
      armR: { abduct: 25 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'kettlebell', side: 'L' }],
  },
  'Leg-Over_Floor_Press': {
    camera: { azimuth: -68, elevation: 18 },
    // On the floor, the working side leg straight and the other bent, one kettlebell pressed from the chest to straight up.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { foot: -10 },
      legR: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.02, 0.56, 0.05] }, pole: [1, -1, 0] },
      armR: { abduct: 25 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { foot: -10 },
      legR: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.2, 0.2, 0.04] }, pole: [1, -1, 0] },
      armR: { abduct: 25 },
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'kettlebell', side: 'L' }],
  },
  'wger-1260': {
    camera: { azimuth: -75, elevation: 8 },
    // TRX hammer curl: leaning back from the heels, palms facing on the straps: the body curled up to the hands.
    start: {
      root: { pitch: -30, offset: [0, -0.1, -0.1] },
      ground: false,
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 30 },
      arm: { ik: [0.15, 1.51, 0.16], pole: [0.5, -1, 0] },
      hand: NEUTRAL,
      props: [
        { kind: 'post', from: [0.03, 2.3, 1.5], to: [0.15, 1.51, 0.16], radius: 0.008 },
        { kind: 'post', from: [-0.03, 2.3, 1.5], to: [-0.15, 1.51, 0.16], radius: 0.008 },
      ],
    },
    end: {
      root: { pitch: -15, offset: [0, -0.022, 0.096] },
      ground: false,
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 15 },
      arm: { ik: [0.12, 1.62, 0.2], pole: [0.5, -0.3, 0.8] },
      hand: NEUTRAL,
      props: [
        { kind: 'post', from: [0.03, 2.3, 1.5], to: [0.12, 1.62, 0.2], radius: 0.008 },
        { kind: 'post', from: [-0.03, 2.3, 1.5], to: [-0.12, 1.62, 0.2], radius: 0.008 },
      ],
    },
    props: [{ kind: 'box', min: [-0.1, 2.25, 1.45], max: [0.1, 2.35, 1.6], look: 'frame' }],
  },
  'wger-1269': {
    camera: { azimuth: -60, elevation: 6 },
    // TRX dips: on the strap handles on straight arms, lowered until the upper arms are level, then pushed back up.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 20, bend: 70, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { pitch: 20, offset: [0, 0.2, -0.07] },
      ground: false,
      leg: { flex: 10, bend: 80, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0.35, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'post', from: [0.25, 1.27, -0.04], to: [0.25, 1.27, 0.12], radius: 0.016, held: true },
      { kind: 'post', from: [-0.25, 1.27, -0.04], to: [-0.25, 1.27, 0.12], radius: 0.016, held: true },
      { kind: 'post', from: [0.25, 1.27, 0.12], to: [0.25, 2.8, 0.04], radius: 0.008 },
      { kind: 'post', from: [0.25, 1.27, -0.04], to: [0.25, 2.8, 0.04], radius: 0.008 },
      { kind: 'post', from: [-0.25, 1.27, 0.12], to: [-0.25, 2.8, 0.04], radius: 0.008 },
      { kind: 'post', from: [-0.25, 1.27, -0.04], to: [-0.25, 2.8, 0.04], radius: 0.008 },
    ],
  },
  'wger-2676': {
    camera: { azimuth: -70, elevation: 12 },
    // Weighted neck flexion: lying on a bench, the head off its end, a plate on the forehead: the chin brought up toward the chest.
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
  Weighted_Crunches: {
    camera: { azimuth: -70, elevation: 16 },
    // Weighted crunches: on the back, a weight held up over the chest, the shoulders curled up off the floor.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, 0.42, 0.1] }, pole: [1, -0.2, 0.3] },
      hand: { curl: 0.8, pronate: 170 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { chest: 28, neck: 12, head: 8 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.13, 0.4, 0.16] }, pole: [1, -0.2, 0.3] },
      hand: { curl: 0.8, pronate: 170 },
    },
    props: [{ kind: 'dumbbell' }],
  },

  Svend_Press: {
    camera: { azimuth: -62, elevation: 8 },
    // Standing, two light plates squeezed together between the palms at the chest: pushed straight out and back.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.15, -0.1, 0.2] }, pole: [0.6, -1, -0.2] }, hand: { curl: 0.3, pronate: 90 } },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.15, -0.08, 0.52] }, pole: [0.6, -1, 0] }, hand: { curl: 0.3, pronate: 90 } },
    props: [{ kind: 'plate' }],
  },

  Jefferson_Curl: {
    camera: { azimuth: -75, elevation: 8 },
    // Holding a light dumbbell, the chin tucked: the spine rolled down one bone at a time until the
    // weight hangs by the feet, then rolled back up.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.13, -0.55, 0.15] }, pole: [1, 0, -1] }, hand: { curl: 0.8 } },
    end: {
      root: { pitch: 45, offset: [0, -0.02, -0.12] },
      spine: { lumbar: 30, chest: 35, neck: 25 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: { ik: [0.07, 0.2, 0.22], pole: [1, 0, -1] },
      hand: { curl: 0.8 },
    },
    props: [{ kind: 'dumbbell' }],
  },

  'wger-2454': {
    camera: { azimuth: -145, elevation: 22 },
    // YTW raises: chest down on an incline bench, the arms raised in a Y over the head, then pulled
    // back and down into a W with the elbows bent.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 150, abduct: 35 }, hand: { curl: 0.5, pronate: 90 } },
    end: { ...CHEST_PAD_STANCE, arm: { flex: 15, abduct: 50, bend: 100, twist: 70 }, hand: { curl: 0.5, pronate: 90 } },
    props: [...CHEST_PAD],
  },

  'wger-1834': {
    camera: { azimuth: -60, elevation: 12 },
    // Trap-3 raise: hinged forward, the right hand on the right knee: the left arm raised from
    // hanging to up past the head at an angle, thumb up.
    start: {
      root: { pitch: 55, offset: [0, -0.1, -0.2] },
      spine: { neck: -20 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { flex: 55, abduct: 6 },
      armR: { ik: [0.15, 0.55, 0.22], pole: [0.5, 0, -1] },
      hand: { curl: 0.6, pronate: 90 },
      handR: { flat: true },
    },
    end: {
      root: { pitch: 55, offset: [0, -0.1, -0.2] },
      spine: { neck: -20 },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { flex: 165, abduct: 40 },
      armR: { ik: [0.15, 0.55, 0.22], pole: [0.5, 0, -1] },
      hand: { curl: 0.6, pronate: 90 },
      handR: { flat: true },
    },
  },

  'wger-1679': {
    camera: { azimuth: -30, elevation: 8 },
    // Wall angels: the back and arms against a wall, from a W with the elbows bent down by the sides,
    // slid up into a Y over the head.
    start: { arm: { ik: { from: 'shoulder', offset: [0.32, 0.12, -0.08] }, pole: [1, -1, -0.2] }, hand: { curl: 0.2, pronate: 170 } },
    end: { arm: { ik: { from: 'shoulder', offset: [0.24, 0.56, -0.08] }, pole: [1, -0.3, -0.2] }, hand: { curl: 0.2, pronate: 170 } },
    props: [{ kind: 'box', min: [-0.8, 0, -0.26], max: [0.8, 2.2, -0.2], look: 'frame', fit: 'behind' }],
  },

  Rack_Delivery: {
    camera: { azimuth: -55, elevation: 8 },
    // From the bar held at the chest with the elbows high and out (the scarecrow), the elbows whipped
    // round and up so the bar settles on the front of the shoulders.
    start: { arm: { ik: { from: 'shoulder', offset: [0.1, -0.12, 0.2] }, pole: [1, 1, -0.2] }, hand: OVERHAND },
    end: { arm: { flex: 50, bend: 125 }, hand: { curl: 0.6, pronate: 170, flex: -80 } },
    props: [{ kind: 'barbell' }],
  },
  'wger-1473': {
    camera: { azimuth: -150, elevation: 0 },
    // Reverse cable flye: each hand on the far pulley's cable, from crossed in front pulled out wide to the sides.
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

  Shotgun_Row: {
    camera: { azimuth: -72, elevation: 10 },
    // One hand on a low pulley's handle: rowed back to the side of the waist, the palm turning up as it comes in.
    start: {
      root: { pitch: 6, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.04, 0.74, 0.64], pole: [0.3, -1, -0.3] },
      armR: { ik: [0.16, 0.5, 0.35], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
      handR: { flat: true },
    },
    end: {
      root: { pitch: -6, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.12, 0.72, 0.16], pole: [0.2, -0.4, -1] },
      armR: { ik: [0.16, 0.5, 0.35], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
      handR: { flat: true },
    },
    props: [
      { kind: 'box', min: [-0.17, 0.26, -0.35], max: [0.17, 0.31, 0.3], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.26, -0.1], radius: 0.03 },
      { kind: 'box', min: [-0.22, 0.1, 0.86], max: [0.22, 0.58, 0.9], look: 'frame', fit: 'front' },
      { kind: 'box', min: [-0.12, 0, 0.95], max: [0.12, 1.3, 1.1], look: 'frame' },
      { kind: 'cable', from: [0, 0.45, 0.94], side: 'L' },
    ],
  },

  'wger-1634': {
    camera: { azimuth: -66, elevation: 8 },
    // Rope pullover: hinged a little in front of a high pulley, the rope pulled down on straight arms to the thighs.
    start: {
      root: { pitch: 30, offset: [0, -0.03, -0.1] },
      spine: { neck: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.12, 1.5, 0.62], pole: [0.4, -1, 0] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 30, offset: [0, -0.03, -0.1] },
      spine: { neck: -10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.2, 0.76, 0.2], pole: [0.3, 0, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'cable', from: [0, 2.2, 0.95], rope: true }, COLUMN(1)],
  },

  'wger-1905': {
    camera: { azimuth: -66, elevation: 8 },
    // Pullback: facing a high pulley, the bar pulled down and back past the hips on nearly straight arms.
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

  'wger-1138': {
    camera: { azimuth: -70, elevation: 12 },
    // Incline bench pulldown: sitting back on an incline bench facing away from a high pulley, the bar pulled down on straight arms.
    start: { ...INCLINE_SEAT, arm: { flex: 150, abduct: 8 }, hand: OVERHAND },
    end: { ...INCLINE_SEAT, arm: { flex: 22, abduct: 8 }, hand: OVERHAND },
    props: [...INCLINE_BENCH(), { kind: 'handle', length: 0.55 }, { kind: 'cable', from: [0, 2.2, -1.0] }, COLUMN(-1.15, 2.3)],
  },

  'wger-1635': {
    camera: { azimuth: -58, elevation: 6 },
    // Modified pulldown: a close grip, leaning back a little, the bar pulled down to the upper chest.
    start: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.16, 1.98, 0.2], pole: [0.6, -1, -0.2] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.16, 1.24, 0.2], pole: [0.4, -1, -0.8] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'handle', length: 0.7 },
      { kind: 'cable', from: [0, 2.42, 0.18] },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },

  'wger-2540': {
    camera: { azimuth: -58, elevation: 6 },
    // Isometric lat pulldown: the bar pulled down to the upper chest and held there.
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

  'wger-1486': {
    camera: { azimuth: -70, elevation: 8 },
    // Alternating high cable row: kneeling, one handle at a time rowed down from a high pulley to the side of the chest.
    start: {
      ...KNEEL(0),
      arm: { ik: [0.12, 1.55, 0.5], pole: [0.6, -1, -0.4] },
      armR: HANG,
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    end: {
      ...KNEEL(0),
      arm: { ik: { from: 'shoulder', offset: [0.04, -0.12, 0.16] }, pole: [0.3, -1, -0.8] },
      armR: HANG,
      hand: NEUTRAL,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'cable', from: [0, 2.2, 0.85], side: 'L' }, COLUMN(0.9)],
  },

  'wger-349': {
    camera: { azimuth: -72, elevation: 10 },
    // One-arm lateral cable row: one handle rowed back with the elbow out wide.
    start: {
      root: { pitch: 6, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.04, 0.74, 0.64], pole: [0.3, -1, -0.3] },
      armR: { ik: [0.16, 0.5, 0.35], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
      handR: { flat: true },
    },
    end: {
      root: { pitch: -6, offset: [0, -0.46, -0.02] },
      leg: { ik: [0.13, 0.34, 0.78], pole: [0.1, 1, 0], foot: 70 },
      arm: { ik: [0.12, 0.72, 0.16], pole: [0.2, -0.4, -1] },
      armR: { ik: [0.16, 0.5, 0.35], pole: [0.3, -1, -0.5] },
      hand: NEUTRAL,
      handR: { flat: true },
    },
    props: [
      { kind: 'box', min: [-0.17, 0.26, -0.35], max: [0.17, 0.31, 0.3], look: 'pad', fit: 'under' },
      { kind: 'post', from: [0, 0, -0.1], to: [0, 0.26, -0.1], radius: 0.03 },
      { kind: 'box', min: [-0.22, 0.1, 0.86], max: [0.22, 0.58, 0.9], look: 'frame', fit: 'front' },
      { kind: 'box', min: [-0.12, 0, 0.95], max: [0.12, 1.3, 1.1], look: 'frame' },
      { kind: 'cable', from: [0, 0.45, 0.94], side: 'L' },
    ],
  },

  'wger-1501': {
    camera: { azimuth: -66, elevation: 8 },
    // Gorilla rows: a wide stance bent over the dumbbells, rowed up one side at a time.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 6 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.25, 0.77, 0.02], pole: [0.4, 1, -0.6] },
      hand: OVERHAND,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1666': {
    camera: { azimuth: -62, elevation: 8 },
    // Curl with the shoulder raised: the dumbbells curled up with the shoulders shrugged up a little.
    start: { arm: { abduct: 4 }, hand: FIST },
    end: { arm: { flex: 12, abduct: 4, bend: 138 }, hand: { curl: 1, flex: 12 } },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1496': {
    camera: { azimuth: -68, elevation: 14 },
    // Dumbbell press for the upper chest on a low incline bench, from the shoulders to straight up.
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.2, 0.1, 0.1] }, pole: [1, -1, -0.3] }, hand: FIST },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.05, 0.56, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    props: [...INCLINE_BENCH(), { kind: 'dumbbells' }],
  },

  Dumbbell_Raise: {
    camera: { azimuth: -62, elevation: 8 },
    // The dumbbells raised in front on straight arms from the thighs to shoulder height.
    start: { arm: { abduct: 3 }, hand: OVERHAND },
    end: { arm: { flex: 90, abduct: 3 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-193': {
    camera: { azimuth: -50, elevation: 8 },
    // Diagonal shoulder press: one dumbbell pressed up and slightly across from the shoulder.
    start: {
      arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] },
      armR: HANG,
      hand: FIST,
      handR: { curl: 0.3 },
    },
    end: {
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] },
      armR: HANG,
      hand: FIST,
      handR: { curl: 0.3 },
    },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  'wger-1442': {
    camera: { azimuth: -45, elevation: 8 },
    // Kreis press: the dumbbells turned out from in front of the face as they are pressed overhead.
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

  Power_Partials: {
    camera: { azimuth: -20, elevation: 6 },
    // Short, fast lateral raises through the top part of the range, the arms just below shoulder height.
    start: { arm: { abduct: 50, flex: 6, bend: 12 }, hand: NEUTRAL },
    end: { arm: { abduct: 85, flex: 8, bend: 12 }, hand: NEUTRAL },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1298': {
    camera: { azimuth: -64, elevation: 8 },
    // High-cable cross triceps extension: a handle from the high pulley on the other side pushed down and out until the arm is straight.
    start: { root: { pitch: 6 }, arm: { flex: 6, bend: 105, abduct: 3 }, armR: HANG, hand: OVERHAND, handR: { curl: 0.3 } },
    end: { root: { pitch: 6 }, arm: { flex: 8, bend: 4, abduct: 3 }, armR: HANG, hand: OVERHAND, handR: { curl: 0.3 } },
    props: [
      { kind: 'cable', from: [0.05, 2.05, 0.5], side: 'L' },
      { kind: 'box', min: [-0.15, 0, 0.53], max: [0.15, 2.15, 0.66], look: 'frame' },
    ],
  },

  'wger-1261': {
    camera: { azimuth: -75, elevation: 8 },
    // TRX gorilla biceps curl: leaning back on the straps, palms up: the body curled up to the hands.
    start: {
      root: { pitch: -30, offset: [0, -0.1, -0.1] },
      ground: false,
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 30 },
      arm: { ik: [0.15, 1.51, 0.16], pole: [0.5, -1, 0] },
      hand: FIST,
      props: [
        { kind: 'post', from: [0.03, 2.3, 1.5], to: [0.15, 1.51, 0.16], radius: 0.008 },
        { kind: 'post', from: [-0.03, 2.3, 1.5], to: [-0.15, 1.51, 0.16], radius: 0.008 },
      ],
    },
    end: {
      root: { pitch: -15, offset: [0, -0.022, 0.096] },
      ground: false,
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 15 },
      arm: { ik: [0.12, 1.62, 0.2], pole: [0.5, -0.3, 0.8] },
      hand: { curl: 1, flex: 10 },
      props: [
        { kind: 'post', from: [0.03, 2.3, 1.5], to: [0.12, 1.62, 0.2], radius: 0.008 },
        { kind: 'post', from: [-0.03, 2.3, 1.5], to: [-0.12, 1.62, 0.2], radius: 0.008 },
      ],
    },
    props: [{ kind: 'box', min: [-0.1, 2.25, 1.45], max: [0.1, 2.35, 1.6], look: 'frame' }],
  },

  'wger-1262': {
    camera: { azimuth: -75, elevation: 8 },
    // TRX single arm biceps curl: leaning back on one strap, palm up: the body curled up to the hand.
    start: {
      root: { pitch: -30, offset: [0, -0.1, -0.1] },
      ground: false,
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 30 },
      arm: { ik: [0.15, 1.51, 0.16], pole: [0.5, -1, 0] },
      hand: FIST,
      props: [
        { kind: 'post', from: [0.03, 2.3, 1.5], to: [0.15, 1.51, 0.16], radius: 0.008 },
        { kind: 'post', from: [-0.03, 2.3, 1.5], to: [-0.15, 1.51, 0.16], radius: 0.008 },
      ],
    },
    end: {
      root: { pitch: -15, offset: [0, -0.022, 0.096] },
      ground: false,
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 15 },
      arm: { ik: [0.12, 1.62, 0.2], pole: [0.5, -0.3, 0.8] },
      hand: { curl: 1, flex: 10 },
      props: [
        { kind: 'post', from: [0.03, 2.3, 1.5], to: [0.12, 1.62, 0.2], radius: 0.008 },
        { kind: 'post', from: [-0.03, 2.3, 1.5], to: [-0.12, 1.62, 0.2], radius: 0.008 },
      ],
    },
    props: [{ kind: 'box', min: [-0.1, 2.25, 1.45], max: [0.1, 2.35, 1.6], look: 'frame' }],
  },

  'wger-1607': {
    camera: { azimuth: -20, elevation: 2 },
    // Typewriter pull-ups: pulled up, then slid across to one hand and the other along the bar at the top.
    start: {
      root: { pitch: -6, offset: [0, 0.36, -0.04] },
      ground: false,
      leg: { foot: -30 },
      arm: { ik: [0.5, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -10, offset: [0.24, 0.62, 0.02] },
      spine: { neck: -10 },
      ground: false,
      leg: { foot: -30 },
      arm: { ik: [0.5, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      armR: { ik: [0.5, 2.26, 0.08], pole: [0, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.4 }],
  },
  'wger-2620': {
    camera: { azimuth: -75, elevation: 8 },
    // Reverse V-squat: in the machine, the shoulders under its pads, squatted down along its slope and pushed back up.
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

  'wger-1527': {
    camera: { azimuth: -75, elevation: 8 },
    // Pendulum squat: the shoulders under the pads of a swinging sled, squatted down deep and pushed back up.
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

  Lying_Machine_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // Lying back in the squat machine, the shoulders under its pads: squatted down and pushed back up.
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

  'wger-1094': {
    camera: { azimuth: -40, elevation: 10 },
    // Seated bench press: in a seated press machine, the handles pressed forward from the chest until the arms are straight.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.14, -0.03, 0.12] }, pole: [1, -0.5, -0.5] },
      hand: OVERHAND,
      props: [
        { kind: 'post', from: [0.25, 1.033, 0.12], to: [0.37, 1.033, 0.12], radius: 0.016, held: true },
        { kind: 'post', from: [-0.25, 1.033, 0.12], to: [-0.37, 1.033, 0.12], radius: 0.016, held: true },
        { kind: 'post', from: [0.37, 1.033, 0.12], to: [0.42, 1.55, -0.3], radius: 0.022 },
        { kind: 'post', from: [-0.37, 1.033, 0.12], to: [-0.42, 1.55, -0.3], radius: 0.022 },
      ],
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, -0.03, 0.56] }, pole: [1, -0.5, 0] },
      hand: OVERHAND,
      props: [
        { kind: 'post', from: [0.17, 1.033, 0.56], to: [0.29, 1.033, 0.56], radius: 0.016, held: true },
        { kind: 'post', from: [-0.17, 1.033, 0.56], to: [-0.29, 1.033, 0.56], radius: 0.016, held: true },
        { kind: 'post', from: [0.29, 1.033, 0.56], to: [0.42, 1.55, -0.3], radius: 0.022 },
        { kind: 'post', from: [-0.29, 1.033, 0.56], to: [-0.42, 1.55, -0.3], radius: 0.022 },
      ],
    },
    props: [
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'box', min: [-0.48, 0, -0.42], max: [0.48, 1.62, -0.28], look: 'frame' },
    ],
  },

  'wger-1484': {
    camera: { azimuth: -20, elevation: 10 },
    // Omni cable crossover: from the hands together in front, the arms opened out to the high pulleys on each side.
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

  'wger-1457': {
    camera: { azimuth: -40, elevation: 10 },
    // Cable press around: the handles pressed forward and around in an arc until they meet in front.
    start: {
      root: { pitch: 10 },
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, -0.04, 0.12] }, pole: [1, -0.5, -0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10 },
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, -0.06, 0.58] }, pole: [1, -0.5, 0] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'cable', from: [0.75, 1.3, -0.6], side: 'L' },
      { kind: 'cable', from: [-0.75, 1.3, -0.6], side: 'R' },
      { kind: 'box', min: [0.78, 0, -0.67], max: [0.92, 2.15, -0.53], look: 'frame' },
      { kind: 'box', min: [-0.92, 0, -0.67], max: [-0.78, 2.15, -0.53], look: 'frame' },
    ],
  },

  Straddle_Leg_Lift: {
    camera: { azimuth: -72, elevation: 10 },
    // Sitting with the legs straight and wide apart, the hands on the floor in front: the legs lifted off the floor.
    start: { root: { pitch: 15 }, spine: { chest: 10, neck: -5 }, leg: { flex: 105, abduct: 35, foot: -20 }, arm: { ik: [0.2, 0.015, 0.42], pole: [0.3, -0.2, -1] }, hand: { flat: true } },
    end: { root: { pitch: 15 }, spine: { chest: 10, neck: -5 }, leg: { flex: 117, abduct: 35, foot: -25 }, arm: { ik: [0.2, 0.015, 0.42], pole: [0.3, -0.2, -1] }, hand: { flat: true } },
  },

  'wger-1672': {
    camera: { azimuth: -25, elevation: 20 },
    // Seated hip abduction: sitting tall, the knees pushed out against resistance and brought back in.
    start: { ...THIGH_MACHINE_SEAT, leg: { ik: [0.1, 0.18, 0.42], pole: [0, 1, 0.5] } },
    end: { ...THIGH_MACHINE_SEAT, leg: { ik: [0.3, 0.18, 0.38], pole: [0.6, 1, 0.4] } },
    props: [...THIGH_MACHINE, { kind: 'thighPads', side: 'outside', pivot: [0.12, 0.3, 0.3] }],
  },

  'Side-Lying_Hip_Adduction': {
    camera: { azimuth: 0, elevation: 25 },
    // Lying on the side, the bottom leg lifted up toward the top one and lowered again.
    start: { root: { roll: 90 }, leg: {}, arm: HANG, armR: { flex: 175 }, hand: { curl: 0.3 } },
    end: { root: { roll: 90 }, leg: { abduct: 40, twist: -8 }, legR: {}, arm: HANG, armR: { flex: 175 }, hand: { curl: 0.3 } },
  },

  'wger-2449': {
    camera: { azimuth: 15, elevation: 30 },
    // Clamshell to reverse clamshell: on the side with the knees bent, the top knee opened up, then the top foot lifted instead.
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

  'wger-1294': {
    camera: { azimuth: -70, elevation: 14 },
    // Single-leg hamstring curl: on the back with one heel down, the hips lifted by pulling that heel toward the seat.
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

  Slider_Leg_Curl: {
    camera: { azimuth: -70, elevation: 14 },
    // On the back with the heels on sliders: the hips lifted and the heels pulled in toward the seat.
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

  'wger-1833': {
    camera: { azimuth: -70, elevation: 14 },
    // Floor glider hamstring curl: the heels on gliders, the hips held up while the heels are pulled in.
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

  'wger-1455': {
    camera: { azimuth: -72, elevation: 12 },
    // Towel superman: face down holding a towel tight between the hands, the arms, chest and legs lifted off the floor.
    start: { root: { pitch: 90, offset: [0, -0.74, 0] }, leg: { foot: -60 }, arm: { flex: 170 }, hand: { curl: 0.2 } },
    end: {
      root: { pitch: 90, offset: [0, -0.74, 0] },
      spine: { lumbar: -15, chest: -10, neck: -10 },
      leg: { flex: -15, foot: -60 },
      arm: { flex: 160 },
      hand: { curl: 0.2 },
    },
  },

  'wger-468': {
    camera: { azimuth: -72, elevation: 12 },
    // Prone scapular retraction: face down, the shoulder blades squeezed together as the chest and arms lift.
    start: { root: { pitch: 90, offset: [0, -0.74, 0] }, leg: { foot: -60 }, arm: { flex: 170 }, hand: { curl: 0.2 } },
    end: {
      root: { pitch: 90, offset: [0, -0.74, 0] },
      spine: { lumbar: -15, chest: -10, neck: -10 },
      leg: { flex: -15, foot: -60 },
      arm: { flex: 160 },
      hand: { curl: 0.2 },
    },
  },

  'wger-1487': {
    camera: { azimuth: -75, elevation: 10 },
    // Hyper Y-W combo: on the back extension bench, the body raised level, the arms making a Y, then a W.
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

  'wger-2533': {
    camera: { azimuth: -55, elevation: 2 },
    // Arch hang: hanging on straight arms, the shoulder blades pulled down and back, arching the chest up.
    start: {
      root: { pitch: -6, offset: [0, 0.14, -0.03] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.1, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -10, offset: [0, 0.2, -0.02] },
      spine: { chest: -8, neck: -5 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.1, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  'wger-1435': {
    camera: { azimuth: -55, elevation: 2 },
    // Scapula pulls: hanging on straight arms, the body lifted a little by pulling the shoulder blades down.
    start: {
      root: { pitch: -6, offset: [0, 0.14, -0.03] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.1, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -10, offset: [0, 0.2, -0.02] },
      spine: { chest: -8, neck: -5 },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -35 },
      arm: { ik: [0.3, 2.1, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  Hanging_Pike: {
    camera: { azimuth: -62, elevation: 2 },
    // Hanging from a bar, the straight legs piked up toward the bar.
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

  'Otis-Up': {
    camera: { azimuth: -70, elevation: 12 },
    // A sit-up holding a plate on the chest, pressed overhead at the top.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { flex: 85, abduct: 8 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -35, offset: [0, -0.75, 0] },
      spine: { chest: 20, neck: 10 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { flex: 150, abduct: 8 },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  // Holds and stretches, kept in their own file.
  ...HOLD_POSES,
  // Stretches, bodyweight moves and drills added later, also in their own file.
  ...MORE_POSES,
  Car_Drivers: {
    camera: { azimuth: -62, elevation: 8 },
    // A plate held out in front at shoulder height on straight arms, turned one way and then the other like a steering wheel.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.06, 0.08, 0.6] }, pole: [1, -1, 0] }, hand: { curl: 0.7, pronate: 90 } },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.06, 0.08, 0.6] }, pole: [1, -1, 0] }, hand: { curl: 0.7, pronate: 150 } },
    props: [{ kind: 'plate' }],
  },

  'wger-915': {
    camera: { azimuth: -62, elevation: 8 },
    // Bus drivers: a plate held out in front on straight arms, turned left and right like a big steering wheel.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.06, 0.08, 0.6] }, pole: [1, -1, 0] }, hand: { curl: 0.7, pronate: 90 } },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.06, 0.08, 0.6] }, pole: [1, -1, 0] }, hand: { curl: 0.7, pronate: 30 } },
    props: [{ kind: 'plate' }],
  },

  Around_The_Worlds: {
    camera: { azimuth: -35, elevation: 30 },
    // Lying on a bench, the dumbbells swept on straight arms in a wide arc from the thighs out round to overhead.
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

  'wger-1223': {
    camera: { azimuth: -15, elevation: 4 },
    // Claps over the head: the arms swung up from the sides to clap above the head.
    start: { arm: { abduct: 4 }, hand: { curl: 0.3 } },
    end: { arm: { abduct: 165, bend: 10 }, hand: { curl: 0.3 }, leg: { abduct: 14 } },
  },

  'wger-1576': {
    camera: { azimuth: -62, elevation: 8 },
    // Snap down: from up on the toes with the arms overhead, dropped quickly into a quarter squat with the arms swung back.
    start: { arm: { flex: 80, abduct: 6 }, hand: { curl: 0.6 } },
    end: {
      root: { pitch: 22, offset: [0, -0.5, -0.02] },
      spine: { neck: -8 },
      leg: { ik: [0.14, 0.13, 0.0], pole: [0.4, 0, 1], foot: -40 },
      arm: { flex: -30, abduct: 6 },
      hand: { curl: 0.6 },
    },
  },

  'wger-1604': {
    camera: { azimuth: -15, elevation: 6 },
    // Sliding lateral lunge: one foot slid out to the side as the body sits down over the other leg.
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

  'wger-1397': {
    camera: { azimuth: -60, elevation: 8 },
    // Standing pancake good morning: the feet very wide, the back flat, the hips pushed back to fold forward.
    start: { leg: { ik: [0.3, 0.076, -0.02], pole: [0.8, 0, 1], foot: 0, twist: 25 }, arm: { ik: { from: 'head', offset: [0.1, 0.01, -0.08] }, pole: [1, 0.3, -0.1] }, hand: { curl: 0.3 } },
    end: {
      root: { pitch: 80, offset: [0, -0.06, -0.26] },
      spine: { neck: -20, head: -10 },
      leg: { ik: [0.3, 0.076, -0.02], pole: [0.8, 0, 1], foot: 0, twist: 25 },
      arm: { ik: { from: 'head', offset: [0.1, 0.01, -0.08] }, pole: [1, 0.3, -0.1] },
      hand: { curl: 0.3 },
    },
  },

  'Exercise_Ball_Pull-In': {
    camera: { azimuth: -70, elevation: 14 },
    // Pull-in: the legs drawn in from straight to the knees at the chest.
    start: { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { flex: 12, foot: -20 }, arm: { flex: -5 }, hand: { flat: true } },
    end: {
      root: { pitch: -100, offset: [0, -0.73, 0.02] },
      spine: { lumbar: 10 },
      leg: { flex: 110, bend: 120, foot: -20 },
      arm: { flex: -5 },
      hand: { flat: true },
    },
  },

  Standing_Towel_Triceps_Extension: {
    camera: { azimuth: -70, elevation: 6 },
    // A towel held overhead in both hands: lowered behind the head by bending the elbows and pushed back up.
    start: { arm: { flex: 172, abduct: 1, bend: 3 }, hand: { curl: 0.8, pronate: 170 } },
    end: { arm: { flex: 165, abduct: 1, bend: 125 }, hand: { curl: 0.8, pronate: 170 } },
      },

  'wger-1425': {
    camera: { azimuth: -72, elevation: 14 },
    // Toe taps: on the back with the legs straight up, the shoulders curled up to reach toward the toes.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { flex: 88, foot: -10 },
      arm: { flex: 70, abduct: 6 },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { chest: 30, neck: 12, head: 8 },
      leg: { flex: 88, foot: -10 },
      arm: { flex: 75, abduct: 6 },
      hand: { curl: 0.2 },
    },
  },

  'wger-607': {
    camera: { azimuth: -70, elevation: 12 },
    // Splinter sit-ups: a sit-up from flat on the back up to sitting.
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

  'wger-1479': {
    camera: { azimuth: -70, elevation: 12 },
    // Sit-up elbow thrust: a sit-up, the elbows driven forward at the top.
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

  'wger-505': {
    camera: { azimuth: -68, elevation: 18 },
    // Roman chair crunch: the feet hooked, the shoulders curled up off the sloped pad.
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

  Elbow_to_Knee: {
    camera: { azimuth: -70, elevation: 16 },
    // On the back, the hands by the head: curled up bringing the elbows toward the knees.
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

  Cocoons: {
    camera: { azimuth: -72, elevation: 10 },
    // On the back: the knees and chest drawn in together, balancing on the seat.
    start: {
      root: { pitch: -35, offset: [0, -0.72, 0] },
      leg: { flex: 50, foot: -20 },
      arm: { flex: 20, abduct: 10 },
      hand: { curl: 0.3 },
    },
    end: {
      root: { pitch: -40, offset: [0, -0.72, 0] },
      spine: { chest: 10 },
      leg: { flex: 125, foot: -20 },
      arm: { flex: 75, abduct: 6 },
      hand: { curl: 0.3 },
    },
  },

  'wger-1827': {
    camera: { azimuth: -70, elevation: 16 },
    // Double-leg abdominal press: on the back, the knees up over the hips and the hands pressing into them.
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

  'wger-1080': {
    camera: { azimuth: -80, elevation: 8 },
    // Hindu push-up: from the hips high in an upside-down V, swooped down and forward between the hands.
    start: {
      root: { pitch: 120, offset: [0, -0.062, 0] },
      ground: false,
      leg: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: -25 },
      arm: { ik: [0.22, 0.015, 0.7], pole: [0.5, 0.5, -1] },
      hand: { flat: true },
    },
    end: {
      root: { pitch: 150, offset: [0, -0.142, 0.18] },
      ground: false,
      leg: { ik: [0.1, 0.076, -0.25], pole: [0, 0, 1], foot: -25 },
      arm: { ik: [0.22, 0.015, 0.7], pole: [0.5, 0.5, -1] },
      hand: { flat: true },
    },
  },

  'wger-1217': {
    camera: { azimuth: -70, elevation: 9 },
    // Finger push-up: a push-up on the fingertips, the body straight.
    start: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.16 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
  },

  'wger-2529': {
    camera: { azimuth: -70, elevation: 9 },
    // Explosive push-up: lowered to the bottom of a push-up and driven up hard so the hands leave the floor.
    start: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.16 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
  },

  'wger-1554': {
    camera: { azimuth: -70, elevation: 9 },
    // Clap push-up: driven up from the bottom of a push-up so the hands clap before landing.
    start: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
    end: { plank: { shoulders: 0.16 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: { flat: true } },
  },

  Smith_Machine_Squat: {
    camera: { azimuth: -62, elevation: 8 },
    // In a Smith machine: the bar across the upper back runs on fixed rails as the body squats down.
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 42, offset: [0, -0.44, -0.17] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: 'stand', pole: [0.35, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'rails' }, { kind: 'barbell' }],
  },

  Smith_Machine_Bench_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // In a Smith machine: the bar on its rails lowered to the chest and pressed back up.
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
    props: [{ kind: 'rails' },
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  'Smith_Machine_Close-Grip_Bench_Press': {
    camera: { azimuth: -55, elevation: 34 },
    // In a Smith machine, the hands close: the bar lowered to the chest and pressed up.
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
    props: [{ kind: 'rails' },
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  Smith_Machine_Decline_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // In a Smith machine, head down on a decline bench: the bar lowered to the lower chest and pressed up.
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
    props: [{ kind: 'rails' },
      { kind: 'box', min: [-0.15, 0.33, -0.885], max: [0.15, 0.39, 0.315], look: 'pad', tilt: 20, fit: 'under' },
      { kind: 'roller', at: 'shinFront' },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.5, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.2, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.21, 0, 0.45], to: [0.21, 0.75, 0.45], radius: 0.02 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.55], look: 'frame' },
      { kind: 'barbell' },
    ],
  },

  Decline_Smith_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // In a Smith machine, head down on a decline bench: the bar pressed up from the lower chest.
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
    props: [{ kind: 'rails' },
      { kind: 'box', min: [-0.15, 0.33, -0.885], max: [0.15, 0.39, 0.315], look: 'pad', tilt: 20, fit: 'under' },
      { kind: 'roller', at: 'shinFront' },
      { kind: 'post', from: [0, 0, 0.1], to: [0, 0.5, 0.1], radius: 0.03 },
      { kind: 'post', from: [0, 0, -0.75], to: [0, 0.2, -0.75], radius: 0.03 },
      { kind: 'post', from: [0.21, 0, 0.45], to: [0.21, 0.75, 0.45], radius: 0.02 },
      { kind: 'box', min: [-0.24, 0, -0.85], max: [0.24, 0.03, 0.55], look: 'frame' },
      { kind: 'barbell' },
    ],
  },

  Smith_Machine_Incline_Bench_Press: {
    camera: { azimuth: -60, elevation: 14 },
    // In a Smith machine, on an incline bench: the bar lowered to the upper chest and pressed up.
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.12, 0.55, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.12, 0.057, 0.127] }, pole: [1, -1, -0.3] }, hand: FIST },
    props: [{ kind: 'rails' }, ...INCLINE_BENCH(), { kind: 'barbell' }],
  },

  'wger-925': {
    camera: { azimuth: -60, elevation: 14 },
    // Smith machine slight incline press: the bar on its rails pressed up from the upper chest.
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.12, 0.55, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    end: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.12, 0.057, 0.127] }, pole: [1, -1, -0.3] }, hand: FIST },
    props: [{ kind: 'rails' }, ...INCLINE_BENCH(), { kind: 'barbell' }],
  },

  Smith_Machine_Overhead_Shoulder_Press: {
    camera: { azimuth: -50, elevation: 8 },
    // Seated in a Smith machine: the bar on its rails pressed from the shoulders to overhead.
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
    props: [{ kind: 'rails' },
      { kind: 'box', min: [-0.18, 0.4, -0.12], max: [0.18, 0.46, 0.3], look: 'pad', fit: 'under' },
      { kind: 'box', min: [-0.16, 0.46, -0.21], max: [0.16, 1.32, -0.15], look: 'pad', fit: 'behind' },
      { kind: 'post', from: [0, 0.46, -0.22], to: [0, 0.2, -0.22], radius: 0.025 },
      ...SEAT_POST(0.05, 0.4),
      { kind: 'barbell' },
    ],
  },

  Smith_Machine_Upright_Row: {
    camera: { azimuth: -50, elevation: 8 },
    // In a Smith machine: the bar pulled up along its rails to the chest, the elbows high.
    start: { arm: { flex: 10, abduct: 1 }, hand: OVERHAND },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.06, -0.04, 0.16] }, pole: [1, 0.8, -0.3] }, hand: OVERHAND },
    props: [{ kind: 'rails' }, { kind: 'barbell', plates: 'small' }],
  },

  Smith_Machine_Bent_Over_Row: {
    camera: { azimuth: -66, elevation: 8 },
    // Bent over in a Smith machine: the bar rowed up its rails to the belly.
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
    props: [{ kind: 'rails' }, { kind: 'barbell' }],
  },

  'Smith_Machine_Stiff-Legged_Deadlift': {
    camera: { azimuth: -66, elevation: 8 },
    // In a Smith machine: from standing, bent at the hips with the legs straight, the bar sliding down its rails.
    start: { root: { pitch: -3 }, arm: { flex: 10, abduct: 2 }, hand: OVERHAND },
    end: {
      root: { pitch: 82, offset: [0, -0.02, -0.28] },
      spine: { neck: -20, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: { ik: [0.2, 0.3, 0.12], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'rails' }, { kind: 'barbell' }],
  },

  Smith_Machine_Calf_Raise: {
    camera: { azimuth: -72, elevation: 6 },
    // In a Smith machine, the balls of the feet on a step: the heels dropped, then raised.
    start: { root: { offset: [0, 0.103, -0.052] }, ground: 'support', leg: { foot: 15 }, arm: ON_BACK, hand: FIST },
    end: { root: { offset: [0, 0.204, 0.022] }, ground: 'support', leg: { foot: -35 }, arm: ON_BACK, hand: FIST },
    props: [{ kind: 'rails' }, { kind: 'box', min: [-0.3, 0, -0.02], max: [0.3, 0.15, 0.42], look: 'step', support: true }, { kind: 'barbell' }],
  },

  'wger-1593': {
    camera: { azimuth: -75, elevation: 8 },
    // Smith machine split squat: the bar across the back on its rails, the rear foot on a bench, lowered on the front leg.
    start: {
      root: { offset: [0, -0.02, 0] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: ON_BACK,
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.3, 0.02] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'rails' }, { kind: 'bench', from: -0.45, to: -0.95, top: 0.45, fit: 'under' }, { kind: 'barbell' }],
  },

  'Smith_Single-Leg_Split_Squat': {
    camera: { azimuth: -75, elevation: 8 },
    // In a Smith machine, the rear foot on a bench behind: lowered on the front leg and pressed back up.
    start: {
      root: { offset: [0, -0.02, 0] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: ON_BACK,
      hand: FIST,
    },
    end: {
      root: { offset: [0, -0.3, 0.02] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'rails' }, { kind: 'bench', from: -0.45, to: -0.95, top: 0.45, fit: 'under' }, { kind: 'barbell' }],
  },

  Squat_with_Bands: {
    camera: { azimuth: -62, elevation: 8 },
    // A back squat with bands from the bar's ends to the floor, pulling harder as the bar rises.
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 42, offset: [0, -0.44, -0.17] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: 'stand', pole: [0.35, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'band', from: 'barL', to: 'floorL' }, { kind: 'band', from: 'barR', to: 'floorR' }, { kind: 'barbell' }],
  },

  Squat_with_Chains: {
    camera: { azimuth: -62, elevation: 8 },
    // A back squat with chains hanging from the bar's ends, more of them lifted off the floor as the bar rises.
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 42, offset: [0, -0.44, -0.17] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: 'stand', pole: [0.35, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'band', from: 'barL', to: 'floorL', radius: 0.014 }, { kind: 'band', from: 'barR', to: 'floorR', radius: 0.014 }, { kind: 'barbell' }],
  },

  Reverse_Band_Power_Squat: {
    camera: { azimuth: -62, elevation: 8 },
    // A back squat with bands from the bar up to the top of a rack, helping most at the bottom.
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 42, offset: [0, -0.44, -0.17] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: 'stand', pole: [0.35, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'band', from: 'barL', to: 'topL' }, { kind: 'band', from: 'barR', to: 'topR' }, { kind: 'barbell' }],
  },

  Box_Squat_with_Bands: {
    camera: { azimuth: -62, elevation: 8 },
    // A box squat with bands from the bar's ends to the floor.
    start: { leg: { ik: [0.18, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 40, offset: [0, -0.43, -0.22] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: [0.18, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'band', from: 'barL', to: 'floorL' }, { kind: 'band', from: 'barR', to: 'floorR' }, { kind: 'barbell' }, { kind: 'box', min: [-0.22, 0, -0.6], max: [0.22, 0.4, -0.2], look: 'step', fit: 'under' }],
  },

  Box_Squat_with_Chains: {
    camera: { azimuth: -62, elevation: 8 },
    // A box squat with chains hanging from the bar's ends.
    start: { leg: { ik: [0.18, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 40, offset: [0, -0.43, -0.22] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: [0.18, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'band', from: 'barL', to: 'floorL', radius: 0.014 }, { kind: 'band', from: 'barR', to: 'floorR', radius: 0.014 }, { kind: 'barbell' }, { kind: 'box', min: [-0.22, 0, -0.6], max: [0.22, 0.4, -0.2], look: 'step', fit: 'under' }],
  },

  Reverse_Band_Box_Squat: {
    camera: { azimuth: -62, elevation: 8 },
    // A box squat with bands from the bar up to the top of a rack.
    start: { leg: { ik: [0.18, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 40, offset: [0, -0.43, -0.22] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: [0.18, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'band', from: 'barL', to: 'topL' }, { kind: 'band', from: 'barR', to: 'topR' }, { kind: 'barbell' }, { kind: 'box', min: [-0.22, 0, -0.6], max: [0.22, 0.4, -0.2], look: 'step', fit: 'under' }],
  },

  Deadlift_with_Bands: {
    camera: { azimuth: -66, elevation: 8 },
    // A deadlift with bands from the bar's ends down to the floor.
    start: {
      root: { pitch: 60, offset: [0, -0.28, -0.36] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { ik: [0.22, 0.24, 0.05], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: { root: { pitch: -4 }, spine: { chest: -4 }, arm: { flex: 6, abduct: 2 }, hand: OVERHAND },
    props: [{ kind: 'band', from: 'barL', to: 'floorL' }, { kind: 'band', from: 'barR', to: 'floorR' }, { kind: 'barbell' }],
  },

  Deadlift_with_Chains: {
    camera: { azimuth: -66, elevation: 8 },
    // A deadlift with chains hanging from the bar's ends.
    start: {
      root: { pitch: 60, offset: [0, -0.28, -0.36] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { ik: [0.22, 0.24, 0.05], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: { root: { pitch: -4 }, spine: { chest: -4 }, arm: { flex: 6, abduct: 2 }, hand: OVERHAND },
    props: [{ kind: 'band', from: 'barL', to: 'floorL', radius: 0.014 }, { kind: 'band', from: 'barR', to: 'floorR', radius: 0.014 }, { kind: 'barbell' }],
  },

  Reverse_Band_Deadlift: {
    camera: { azimuth: -66, elevation: 8 },
    // A deadlift with bands from the bar up to the top of a rack, helping it off the floor.
    start: {
      root: { pitch: 60, offset: [0, -0.28, -0.36] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { ik: [0.22, 0.24, 0.05], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: { root: { pitch: -4 }, spine: { chest: -4 }, arm: { flex: 6, abduct: 2 }, hand: OVERHAND },
    props: [{ kind: 'band', from: 'barL', to: 'topL' }, { kind: 'band', from: 'barR', to: 'topR' }, { kind: 'barbell' }],
  },

  Sumo_Deadlift_with_Bands: {
    camera: { azimuth: -35, elevation: 10 },
    // A sumo deadlift with bands from the bar's ends down to the floor.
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
    props: [{ kind: 'band', from: 'barL', to: 'floorL' }, { kind: 'band', from: 'barR', to: 'floorR' }, { kind: 'barbell' }],
  },

  Sumo_Deadlift_with_Chains: {
    camera: { azimuth: -35, elevation: 10 },
    // A sumo deadlift with chains hanging from the bar's ends.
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
    props: [{ kind: 'band', from: 'barL', to: 'floorL', radius: 0.014 }, { kind: 'band', from: 'barR', to: 'floorR', radius: 0.014 }, { kind: 'barbell' }],
  },

  Reverse_Band_Sumo_Deadlift: {
    camera: { azimuth: -35, elevation: 10 },
    // A sumo deadlift with bands from the bar up to the top of a rack.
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
    props: [{ kind: 'band', from: 'barL', to: 'topL' }, { kind: 'band', from: 'barR', to: 'topR' }, { kind: 'barbell' }],
  },

  Rack_Pull_with_Bands: {
    camera: { azimuth: -66, elevation: 8 },
    // A rack pull with bands from the bar's ends down to the floor.
    start: {
      root: { pitch: 55, offset: [0, -0.127, -0.296] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { ik: [0.22, 0.45, 0.08], pole: [0.2, 0, -1] },
      hand: OVERHAND,
    },
    end: { root: { pitch: -4 }, spine: { chest: -4 }, arm: { flex: 6, abduct: 2 }, hand: OVERHAND },
    props: [{ kind: 'band', from: 'barL', to: 'floorL' }, { kind: 'band', from: 'barR', to: 'floorR' },
      { kind: 'barbell' },
      { kind: 'post', from: [0.55, 0.3955, -0.3], to: [0.55, 0.3955, 0.45], radius: 0.02 },
      { kind: 'post', from: [-0.55, 0.3955, -0.3], to: [-0.55, 0.3955, 0.45], radius: 0.02 },
      { kind: 'post', from: [0.55, 0, -0.25], to: [0.55, 2.1, -0.25], radius: 0.03 },
      { kind: 'post', from: [-0.55, 0, -0.25], to: [-0.55, 2.1, -0.25], radius: 0.03 },
      { kind: 'post', from: [0.55, 0, 0.4], to: [0.55, 2.1, 0.4], radius: 0.03 },
      { kind: 'post', from: [-0.55, 0, 0.4], to: [-0.55, 2.1, 0.4], radius: 0.03 },
    ],
  },

  Bench_Press_with_Chains: {
    camera: { azimuth: -68, elevation: 18 },
    // A bench press with chains hanging from the bar's ends.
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
    props: [{ kind: 'band', from: 'barL', to: 'floorL', radius: 0.014 }, { kind: 'band', from: 'barR', to: 'floorR', radius: 0.014 },
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  'Bench_Press_-_With_Bands': {
    camera: { azimuth: -68, elevation: 18 },
    // A bench press with bands from the bar's ends down to the floor.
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
    props: [{ kind: 'band', from: 'barL', to: 'floorL' }, { kind: 'band', from: 'barR', to: 'floorR' },
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  Reverse_Band_Bench_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // A bench press with bands from the bar up to the top of a rack, helping at the chest.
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
    props: [{ kind: 'band', from: 'barL', to: 'topL' }, { kind: 'band', from: 'barR', to: 'topR' },
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'barbell' },
    ],
  },

  Floor_Press_with_Chains: {
    camera: { azimuth: -68, elevation: 18 },
    // A floor press with chains hanging from the bar's ends.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.56, 0.02] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.18, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.12, 0.22, 0.08] }, pole: [1, -1, 0.3] },
      hand: FIST,
    },
    props: [{ kind: 'band', from: 'barL', to: 'floorL', radius: 0.014 }, { kind: 'band', from: 'barR', to: 'floorR', radius: 0.014 }, { kind: 'barbell' }],
  },

  'wger-1732': {
    camera: { azimuth: -40, elevation: 10 },
    // Face pulls with a band: a band round a post at face height, pulled toward the face, the elbows high and wide.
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
    props: [
      { kind: 'band', from: 'L', to: [0, 1.65, 0.97] },
      { kind: 'band', from: 'R', to: [0, 1.65, 0.97] },
      { kind: 'post', from: [0, 0, 1.0], to: [0, 1.9, 1.0], radius: 0.03 },
    ],
  },

  Pallof_Press_With_Rotation: {
    camera: { azimuth: -35, elevation: 12 },
    // Side-on to a pulley at chest height: the handle pressed straight out, then turned away from the pulley.
    start: {
      root: { offset: [0, -0.04, 0] },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: { ik: [0.045, 1.2, 0.2], pole: [0.3, -1, -0.2] },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.04, 0] },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      spine: { twist: -30 },
      arm: { ik: [0.045, 1.24, 0.56], pole: [0.3, -1, -0.2] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'handle', length: 0.14 }, { kind: 'cable', from: [0.95, 1.25, 0.05] }, COLUMN(-0.02, 2, 1.07)],
  },

  'wger-1613': {
    camera: { azimuth: -78, elevation: 10 },
    // Rubber band glute kickback: on all fours, a band from the hands round one foot, the heel kicked back and up.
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
    props: [{ kind: 'band', from: [-0.19, 0.01, 0.52], to: 'footR' }],
  },

  'wger-1098': {
    camera: { azimuth: -150, elevation: 22 },
    // Seated rear delt raise: bent forward over the thighs, the dumbbells raised out to the sides.
    start: {
      root: { pitch: 55, offset: [0, -0.322, 0.02] },
      spine: { chest: 10, neck: -20 },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 60, abduct: 8, bend: 10 },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 55, offset: [0, -0.322, 0.02] },
      spine: { chest: 10, neck: -20 },
      leg: { ik: [0.16, 0.076, 0.42], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { flex: 25, abduct: 80, bend: 15 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'dumbbells' },
    ],
  },

  'wger-1730': {
    camera: { azimuth: -20, elevation: 6 },
    // Cable side lateral raise: a low pulley's handle in each hand, raised out to the sides, the elbows leading.
    start: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { abduct: 12, flex: 8 },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, -0.322, 0.02] },
      leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { abduct: 85, flex: 8, bend: 12 },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'bench', from: 0.25, to: -0.9, top: 0.43, fit: 'under' },
      { kind: 'cable', from: [0.75, 0.2, 0.05], side: 'L' },
      { kind: 'cable', from: [-0.75, 0.2, 0.05], side: 'R' },
      { kind: 'box', min: [0.78, 0, -0.02], max: [0.92, 2.15, 0.12], look: 'frame' },
      { kind: 'box', min: [-0.92, 0, -0.02], max: [-0.78, 2.15, 0.12], look: 'frame' },
    ],
  },

  Cable_Reverse_Crunch: {
    camera: { azimuth: -70, elevation: 14 },
    // On the back, a low pulley's cable to the ankles: from the knees bent over the hips, the hips curled up off the floor.
    start: { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { flex: 90, bend: 90 }, arm: { flex: -5 }, hand: { flat: true } },
    end: {
      root: { pitch: -130, offset: [0, -0.7, 0.05] },
      spine: { lumbar: 25, chest: 15 },
      leg: { flex: 115, bend: 115 },
      arm: { flex: -45 },
      hand: { flat: true },
    },
    props: [{ kind: 'band', from: [0, 0.15, 1.15], to: 'footL', radius: 0.005 }, { kind: 'band', from: [0, 0.15, 1.15], to: 'footR', radius: 0.005 }, COLUMN(1.15, 2.1)],
  },

  'Band_Assisted_Pull-Up': {
    camera: { azimuth: -55, elevation: 2 },
    // A pull-up with a band from the bar looped under one bent knee, helping the body up.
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
    props: [{ kind: 'band', from: [0, 2.26, 0.08], to: 'footL', radius: 0.012 }, { kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },

  Barbell_Incline_Shoulder_Raise: {
    camera: { azimuth: -60, elevation: 14 },
    // On an incline bench, a barbell held straight up, then raised further by lifting the shoulder blades off the bench.
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.12, 0.55, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    end: { ...INCLINE_SEAT, spine: { reach: 0.06 }, arm: { ik: { from: 'shoulder', offset: [0.12, 0.55, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    props: [...INCLINE_BENCH(), { kind: 'barbell' }],
  },

  Smith_Incline_Shoulder_Raise: {
    camera: { azimuth: -60, elevation: 14 },
    // In a Smith machine on an incline bench, the bar held straight up, then raised further by lifting the shoulder blades off the bench.
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.12, 0.55, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    end: { ...INCLINE_SEAT, spine: { reach: 0.06 }, arm: { ik: { from: 'shoulder', offset: [0.12, 0.55, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    props: [{ kind: 'rails' }, ...INCLINE_BENCH(), { kind: 'barbell' }],
  },

  Dumbbell_Incline_Shoulder_Raise: {
    camera: { azimuth: -68, elevation: 14 },
    // On an incline bench, dumbbells held straight up, then raised further by lifting the shoulder blades off the bench.
    start: { ...INCLINE_SEAT, arm: { ik: { from: 'shoulder', offset: [0.05, 0.56, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    end: { ...INCLINE_SEAT, spine: { reach: 0.06 }, arm: { ik: { from: 'shoulder', offset: [0.05, 0.56, 0.1] }, pole: [1, -0.5, -0.5] }, hand: FIST },
    props: [...INCLINE_BENCH(), { kind: 'dumbbells' }],
  },

  Hanging_Bar_Good_Morning: {
    camera: { azimuth: -66, elevation: 8 },
    // A bar hung from straps across the back of the shoulders: from bent over under it, standing up straight.
    start: { arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 72, offset: [0, -0.03, -0.24] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'band', from: 'barL', to: 'topL' }, { kind: 'band', from: 'barR', to: 'topR' }, { kind: 'barbell' }],
  },

  Oblique_Crunches: {
    camera: { azimuth: -70, elevation: 16 },
    // On the back, the knees bent, one hand by the head: curling up and turning that elbow across toward the opposite knee.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.1, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { chest: 25, neck: 12, head: 8, twist: 25 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'head', offset: [0.1, 0.02, 0] }, pole: [1, 0.5, 0.4] },
      hand: { curl: 0.2 },
    },
  },

  Decline_Oblique_Crunch: {
    camera: { azimuth: -68, elevation: 18 },
    // Head down on a decline bench, the ankles hooked: curling up and turning one elbow across toward the opposite knee.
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
      spine: { chest: 28, neck: 12, head: 8, twist: 25 },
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

  Kneeling_Cable_Crunch_With_Alternating_Oblique_Twists: {
    camera: { azimuth: -70, elevation: 8 },
    // Kneeling below a high pulley holding a rope by the head: crunching down and turning toward one knee.
    start: {
      root: { pitch: 25, offset: [0, -0.4, 0] },
      spine: { lumbar: -5, chest: -5 },
      leg: { flex: 25, bend: 90, foot: -80 },
      arm: { ik: { from: 'head', offset: [0.09, -0.02, 0.07] }, pole: [0.5, -1, 0.6] },
      hand: NEUTRAL,
    },
    end: {
      root: { pitch: 45, offset: [0, -0.4, -0.11] },
      spine: { lumbar: 35, chest: 40, neck: 15, twist: 25 },
      leg: { flex: 30, bend: 90, foot: -80 },
      arm: { ik: { from: 'head', offset: [0.09, -0.02, 0.07] }, pole: [0.5, -1, 0.6] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'cable', from: [0, 2.25, 0.75], rope: true }, COLUMN(0.8, 2.35)],
  },

  'Weighted_Sit-Ups_-_With_Bands': {
    camera: { azimuth: -70, elevation: 12 },
    // A sit-up with a band from behind the head held at the chest, curling all the way up against it.
    start: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.08, 0.05, 0.12] }, pole: [1, -0.5, 0] },
      hand: { curl: 1, pronate: 90 },
    },
    end: {
      root: { pitch: -35, offset: [0, -0.75, 0] },
      spine: { chest: 20, neck: 10 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.08, 0.05, 0.12] }, pole: [1, -0.5, 0] },
      hand: { curl: 1, pronate: 90 },
    },
    props: [{ kind: 'band', from: [0, 0.1, -1.0], to: 'L' }, { kind: 'band', from: [0, 0.1, -1.0], to: 'R' }],
  },

  Smith_Machine_Hang_Power_Clean: {
    camera: { azimuth: -55, elevation: 8 },
    // In a Smith machine: from the hang above the knees, the bar pulled up its rails and caught on the front of the shoulders.
    start: {
      root: { pitch: 35, offset: [0, -0.1, -0.16] },
      spine: { neck: -15 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.4, 0, 1], foot: 0 },
      arm: { flex: 32, abduct: 3 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 10, offset: [0, -0.16, -0.05] },
      leg: { ik: [0.15, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { flex: 50, bend: 125 },
      hand: { curl: 0.6, pronate: 170, flex: -80 },
    },
    props: [{ kind: 'rails' }, { kind: 'barbell' }],
  },

  Smith_Machine_Pistol_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // In a Smith machine with the bar across the back: squatting all the way down on one leg, the other held out in front.
    start: { legR: { flex: 25, foot: -5 }, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 35, offset: [0, -0.55, -0.14] },
      spine: { neck: -10 },
      leg: { ik: [0.09, 0.076, 0.0], pole: [0.2, 0, 1], foot: 0 },
      legR: { flex: 125, foot: -10 },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }, { kind: 'rails' }],
  },

  Middle_Back_Shrug: {
    camera: { azimuth: -120, elevation: 20 },
    // Chest down on an incline bench, dumbbells hanging, then the shoulder blades squeezed together without bending the arms.
    start: { ...CHEST_PAD_STANCE, arm: { flex: 45, abduct: 4 }, hand: NEUTRAL },
    end: { ...CHEST_PAD_STANCE, spine: { neck: -25, head: -10, reach: -0.05 }, arm: { flex: 45, abduct: 4 }, hand: NEUTRAL },
    props: [...CHEST_PAD, { kind: 'dumbbells' }],
  },

  'wger-1927': {
    camera: { azimuth: -58, elevation: 6 },
    // Inverted (reverse-grip) lat pulldown: an underhand grip on the bar, pulled down to the upper chest.
    start: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.16, 1.98, 0.2], pole: [0.6, -1, -0.2] },
      hand: FIST,
    },
    end: {
      root: { pitch: -14, offset: [0, -0.29, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.15, 0.076, 0.47], pole: [0.2, 1, 0.3], foot: 0 },
      arm: { ik: [0.16, 1.24, 0.2], pole: [0.2, -1, -0.8] },
      hand: FIST,
    },
    props: [
      { kind: 'box', min: [-0.2, 0.45, -0.15], max: [0.2, 0.5, 0.3], look: 'pad', fit: 'under' },
      ...SEAT_POST(0.05, 0.45),
      { kind: 'roller', at: 'thighTop' },
      { kind: 'handle', length: 0.7 },
      { kind: 'cable', from: [0, 2.42, 0.18] },
      { kind: 'box', min: [-0.1, 0, -0.56], max: [0.1, 2.52, -0.44], look: 'frame' },
      { kind: 'box', min: [-0.05, 2.44, -0.56], max: [0.05, 2.52, 0.24], look: 'frame' },
    ],
  },

  'wger-1434': {
    camera: { azimuth: -66, elevation: 8 },
    // Lat pull with dumbbells: bent forward, the dumbbells drawn back close to the body with the arms slightly bent.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 6 },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.25, 0.77, 0.02], pole: [0.4, 1, -0.6] },
      hand: OVERHAND,
    },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-1935': {
    camera: { azimuth: -55, elevation: 8 },
    // Belt squat: the weight hung from a belt at the hips, squatting down with the back upright.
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
    props: [{ kind: 'band', from: [0, 0.05, 0.05], to: [0, 0.6, 0.05], radius: 0.014 }],
  },

  Squat_with_Plate_Movers: {
    camera: { azimuth: -62, elevation: 8 },
    // A back squat taken from the rack, squatting down and back up between moving plates.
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

  'wger-148': {
    camera: { azimuth: -72, elevation: 6 },
    // Calf raises on a hack machine: the back against the pad, the shoulders under it, the heels dropped then raised.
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

  'wger-1605': {
    camera: { azimuth: 0, elevation: 12 },
    // Copenhagen adduction: on one forearm, the top leg on a bench, the hips lifted until the body is straight.
    start: {
      root: { roll: 82, offset: [0, -0.68, 0] },
      ground: false,
      leg: { abduct: -8 },
      arm: HANG,
      armR: { ik: [0.55, 0.035, 0.25], pole: [0, -1, -0.5] },
      hand: { curl: 0.3 },
      handR: { curl: 0.5 },
    },
    end: {
      root: { roll: 75.5, offset: [0, -0.585, 0] },
      ground: false,
      leg: { abduct: -8 },
      arm: HANG,
      armR: { ik: [0.55, 0.035, 0.25], pole: [0, -1, -0.5] },
      hand: { curl: 0.3 },
      handR: { curl: 0.5 },
    },
    props: [{ kind: 'box', min: [0.55, 0, -0.25], max: [1.0, 0.3, 0.25], look: 'pad' }],
  },

  'wger-1735': {
    camera: { azimuth: -75, elevation: 10 },
    // Single-leg side glute press: on a leg press with one foot on the plate, the other leg tucked aside, pressing the plate up its rails.
    start: {
      root: { pitch: -55, offset: [0, -0.362, 0.004] },
      ground: false,
      leg: { ik: [0.15, 1.037, 0.537], pole: [0.2, 1, -0.4], foot: 135 },
      legR: { flex: 60, abduct: 25, bend: 110, foot: 0 },
      arm: { ik: [0.27, 0.42, 0.05], pole: [0.3, 1, -0.5] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.35, 0.868, 0.553], max: [0.35, 1.418, 0.593], look: 'frame', tilt: 45, fit: 'front' }],
    },
    end: {
      root: { pitch: -55, offset: [0, -0.362, 0.004] },
      ground: false,
      leg: { ik: [0.15, 0.882, 0.382], pole: [0.2, 1, -0.4], foot: 135 },
      legR: { flex: 60, abduct: 25, bend: 110, foot: 0 },
      arm: { ik: [0.27, 0.42, 0.05], pole: [0.3, 1, -0.5] },
      hand: NEUTRAL,
      props: [{ kind: 'box', min: [-0.35, 0.713, 0.398], max: [0.35, 1.263, 0.438], look: 'frame', tilt: 45, fit: 'front' }],
    },
    props: LEG_PRESS_FRAME,
  },

  Kipping_Muscle_Up: {
    camera: { azimuth: -62, elevation: 4 },
    // From hanging under the bar, a swing of the legs to kip up and over the bar to the top of a dip above it.
    start: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { flex: 45, bend: 30, foot: -35 },
      arm: { ik: [0.24, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { offset: [0, 1.45, -0.02] },
      ground: false,
      leg: { flex: 15, bend: 40, foot: -30 },
      arm: { ik: [0.22, 2.28, 0.08], pole: [0, 0.3, -1] },
      hand: OVERHAND,
    },
    props: [{ kind: 'bar', at: PULL_UP_BAR, length: 1.3 }],
  },
};
