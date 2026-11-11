// More start and end positions for the 3D body: stretches, bodyweight moves, jumps and drills
// that were still without pictures. Same conventions as scripts/exercise-poses-3d.ts, which
// spreads these into EXERCISE_POSES_3D.

import type { ExercisePoses, Hand, Limb, Pose, Prop, V3 } from './exercise-poses-3d.ts';

const FLAT: Hand = { flat: true };
const SOFT: Hand = { curl: 0.3 };
const FIST: Hand = { curl: 1 };
const OVERHAND: Hand = { curl: 1, pronate: 170 };
const HANG: Limb = { abduct: 3 };

/** Lying on the back, the knees bent and the feet flat. */
const HOOK_LYING: Pose = {
  root: { pitch: -90, offset: [0, -0.742, 0] },
  leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
  arm: { abduct: 12 },
  hand: { curl: 0.2 },
};
/** Hands loosely behind the head, the elbows out. */
const HANDS_BEHIND_HEAD: Limb = { ik: { from: 'head', offset: [0.09, -0.02, -0.06] }, pole: [1, 0.3, 0.3] };
/** Lying on the back, the hands behind the head. */
const LYING_HANDS_UP: Limb = { ik: { from: 'head', offset: [0.09, -0.05, -0.02] }, pole: [1, 0, 0.3] };
/** Sitting on the floor, the knees up and the feet flat. */
const KNEES_UP_SIT: Pose = {
  root: { offset: [0, -0.75, 0] },
  leg: { ik: [0.13, 0.076, 0.45], pole: [0, 1, 0.3], foot: 0 },
  arm: { ik: [0.22, 0.015, -0.2], pole: [0, 0, -1] },
  hand: FLAT,
};
/** On all fours, as in the bird dog. */
const ALL_FOURS: Pose = {
  root: { pitch: 83, offset: [0, -0.37, 0] },
  spine: { head: 5 },
  leg: { flex: 83, bend: 90, foot: -80 },
  arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
  hand: FLAT,
};
/** Sitting on a chair, the feet on the floor. */
const CHAIR_SIT: Pose = { root: { offset: [0, -0.322, 0.02] }, leg: { ik: [0.18, 0.076, 0.46], pole: [0.2, 1, 0.2], foot: 0 } };
const CHAIR: Prop[] = [
  { kind: 'box', min: [-0.2, 0.4, -0.15], max: [0.2, 0.46, 0.25], look: 'pad', fit: 'under' },
  { kind: 'post', from: [0, 0, 0.05], to: [0, 0.4, 0.05], radius: 0.03 },
  { kind: 'box', min: [-0.24, 0, -0.19], max: [0.24, 0.03, 0.29], look: 'frame' },
];
/** A post to hold on the right, for balance. */
const SUPPORT: Prop = { kind: 'post', from: [-0.45, 0, 0.1], to: [-0.45, 0.95, 0.1], radius: 0.02, held: true };
const HOLD_SUPPORT: Limb = { ik: [0.45, 0.95, 0.1], pole: [1, -1, -0.3] };
/** Hands on the hips. */
const ON_HIPS: Limb = { ik: { onHips: [0.2, 0.05, 0.03] }, pole: [1, -0.3, 0] };

/** Palms facing each other. */
const NEUTRAL: Hand = { curl: 1, pronate: 90 };
/** A barbell across the upper back. */
const ON_BACK: Limb = { ik: { onBack: [0.27, -0.035, -0.085] }, pole: [0.5, -1, -0.6] };
/** Half kneeling: the right knee down, the left foot flat in front. */
const HALF_KNEEL: Pose = {
  root: { offset: [0, -0.4, 0] },
  leg: { ik: [0.13, 0.076, 0.42], pole: [0, 0.3, 1], foot: 0 },
  legR: { flex: 0, bend: 90, foot: -80 },
  arm: { ik: { onHips: [0.2, 0.05, 0.3] }, pole: [0.5, -0.3, -0.5] },
  hand: { curl: 0.2 },
};
/** Gripping the side of the seat. */
const SEAT_GRIP: Limb = { ik: [0.24, 0.47, 0.08], pole: [1, 0, -0.3] };
/** Sat down low between the heels, as in Deep_Squat_Hold. */
const DEEP_SQUAT: Pose = {
  root: { pitch: 30, offset: [0, -0.55, -0.1] },
  spine: { chest: -10, neck: -10 },
  leg: { ik: [0.2, 0.076, 0.02], pole: [0.6, 0, 1], twist: 20, foot: 0 },
};
/** A low lunge, the hands on the floor inside the front foot, the back knee off the floor. */
const LOW_LUNGE: Pose = {
  root: { pitch: 60, offset: [0, -0.45, 0] },
  spine: { chest: 10, neck: -15 },
  leg: { ik: [0.13, 0.076, 0.42], pole: [0, 0.3, 1], foot: 0 },
  legR: { ik: [0.12, 0.09, -0.65], pole: [0, 0, 1], foot: -50 },
  arm: { ik: [0.02, 0.015, 0.45], pole: [0.3, 0, -1] },
  armR: { ik: [0.24, 0.015, 0.45], pole: [0.3, 0, -1] },
  hand: FLAT,
};
/** A treadmill: the deck stood on, its uprights and the bar in front. */
const TREADMILL: Prop[] = [
  { kind: 'box', min: [-0.4, 0, -0.9], max: [0.4, 0.15, 0.9], look: 'frame', support: true },
  { kind: 'post', from: [0.38, 0.15, 0.8], to: [0.38, 1.1, 0.6], radius: 0.025 },
  { kind: 'post', from: [-0.38, 0.15, 0.8], to: [-0.38, 1.1, 0.6], radius: 0.025 },
  { kind: 'post', from: [-0.38, 1.1, 0.6], to: [0.38, 1.1, 0.6], radius: 0.025 },
];
/** Walking, running and jogging strides, the left leg forward (A) or back (B). */
const stride = (a: Limb, b: Limb, armA: Limb, armB: Limb, pitch = 0, hand: Hand = SOFT): [Pose, Pose] => [
  { root: { pitch }, leg: a, legR: b, arm: armA, armR: armB, hand },
  { root: { pitch }, leg: b, legR: a, arm: armB, armR: armA, hand },
];
const WALK = stride({ flex: 22, foot: 12 }, { flex: -15, bend: 10, foot: -12 }, { flex: -18, bend: 15 }, { flex: 20, bend: 15 });
const JOG = stride({ flex: 40, bend: 50, foot: 0 }, { flex: -20, bend: 40, foot: -25 }, { flex: -30, bend: 90 }, { flex: 35, bend: 90 }, 8, { curl: 0.6 });
const RUN = stride({ flex: 60, bend: 80, foot: -5 }, { flex: -25, bend: 30, foot: -35 }, { flex: -40, bend: 90 }, { flex: 50, bend: 85 }, 12, { curl: 0.6 });
const ON_DECK = (pose: Pose): Pose => ({ ...pose, ground: 'support' });

/** An upright exercise bike: saddle, column and handlebars; the cranks run from the hub to the feet. */
const BIKE: Prop[] = [
  { kind: 'box', min: [-0.09, 0.84, -0.14], max: [0.09, 0.9, 0.08], look: 'pad' },
  { kind: 'post', from: [0, 0.25, -0.04], to: [0, 0.84, -0.04], radius: 0.03 },
  { kind: 'box', min: [-0.25, 0, -0.3], max: [0.25, 0.04, 0.75], look: 'frame' },
  { kind: 'post', from: [0, 0.04, 0.0], to: [0, 0.38, 0.27], radius: 0.035 },
  { kind: 'post', from: [-0.13, 0.38, 0.27], to: [0.13, 0.38, 0.27], radius: 0.03 },
  { kind: 'post', from: [0, 0.04, 0.62], to: [0, 1.05, 0.58], radius: 0.035 },
  { kind: 'post', from: [-0.26, 1.05, 0.58], to: [0.26, 1.05, 0.58], radius: 0.016, held: true },
  { kind: 'band', from: [0.13, 0.38, 0.27], to: 'footL', radius: 0.015 },
  { kind: 'band', from: [-0.13, 0.38, 0.27], to: 'footR', radius: 0.015 },
];
const PEDAL_UP: V3 = [0.15, 0.56, 0.34];
const PEDAL_DOWN: V3 = [0.15, 0.32, 0.1];
const bike = (left: V3, right: V3): Pose => ({
  root: { pitch: 35, offset: [0, 0.118, 0] },
  ground: false,
  spine: { neck: -15 },
  leg: { ik: left, pole: [0, 0, 1], foot: -10 },
  legR: { ik: right, pole: [0, 0, 1], foot: -10 },
  arm: { ik: [0.2, 1.05, 0.58], pole: [0.5, -1, -0.3] },
  hand: OVERHAND,
});
/** A recumbent bike: a low seat with a back, the pedals out in front. */
const RECUMBENT: Prop[] = [
  { kind: 'box', min: [-0.2, 0.44, -0.22], max: [0.2, 0.5, 0.18], look: 'pad', fit: 'under' },
  { kind: 'box', min: [-0.2, 0.5, -0.34], max: [0.2, 1.1, -0.28], look: 'pad', tilt: 25, fit: 'behind' },
  { kind: 'box', min: [-0.25, 0, -0.4], max: [0.25, 0.04, 0.85], look: 'frame' },
  { kind: 'post', from: [0, 0.04, 0.0], to: [0, 0.44, 0.0], radius: 0.035 },
  { kind: 'post', from: [0, 0.04, 0.6], to: [0, 0.55, 0.6], radius: 0.035 },
  { kind: 'post', from: [-0.13, 0.55, 0.6], to: [0.13, 0.55, 0.6], radius: 0.03 },
  { kind: 'post', from: [0.27, 0.3, 0.0], to: [0.27, 0.5, 0.0], radius: 0.016, held: true },
  { kind: 'post', from: [-0.27, 0.3, 0.0], to: [-0.27, 0.5, 0.0], radius: 0.016, held: true },
  { kind: 'band', from: [0.13, 0.55, 0.6], to: 'footL', radius: 0.015 },
  { kind: 'band', from: [-0.13, 0.55, 0.6], to: 'footR', radius: 0.015 },
];
const recumbent = (left: V3, right: V3): Pose => ({
  root: { pitch: -25, offset: [0, -0.3, 0] },
  leg: { ik: left, pole: [0, 1, 0.3], foot: 0 },
  legR: { ik: right, pole: [0, 1, 0.3], foot: 0 },
  arm: { ik: [0.27, 0.48, 0.0], pole: [0.3, -1, -0.3] },
  hand: NEUTRAL,
});
/** A rowing machine's rail, foot plate, flywheel, chain and handle; the seat goes with each picture. */
const ROWER: Prop[] = [
  { kind: 'box', min: [-0.06, 0.22, -0.8], max: [0.06, 0.27, 1.0], look: 'frame' },
  { kind: 'post', from: [0, 0, -0.75], to: [0, 0.22, -0.75], radius: 0.03 },
  { kind: 'post', from: [0, 0, 0.95], to: [0, 0.22, 0.95], radius: 0.03 },
  { kind: 'box', min: [-0.18, 0.27, 0.7], max: [0.18, 0.5, 0.74], look: 'frame' },
  { kind: 'box', min: [-0.15, 0.27, 0.9], max: [0.15, 0.62, 1.1], look: 'frame' },
  { kind: 'cable', from: [0, 0.55, 0.9] },
  { kind: 'handle', length: 0.5 },
];
const ROWER_SEAT = (z: number): Prop => ({ kind: 'box', min: [-0.15, 0.27, z - 0.15], max: [0.15, 0.33, z + 0.15], look: 'pad', fit: 'under' });
/** Kneeling upright on both knees. */
const KNEELING: Pose = { root: { offset: [0, -0.4, 0] }, leg: { bend: 90, foot: -80 } };
/** A medicine ball pulled in to the chest. */
const BALL_AT_CHEST: Limb = { ik: { from: 'shoulder', offset: [-0.05, -0.12, 0.2] }, pole: [1, -1, 0] };
const BALL_PUSHED: Limb = { ik: { from: 'shoulder', offset: [-0.05, 0.05, 0.55] }, pole: [1, -1, 0] };
const BALL_HANDS: Hand = { curl: 0.3, pronate: 90 };
const MED_BALL: Prop = { kind: 'ball' };
/** A stair climber: the next stair up, and a rail each side. */
const STAIRS: Prop[] = [
  { kind: 'box', min: [-0.3, 0, 0.15], max: [0.3, 0.22, 0.6], look: 'step' },
  { kind: 'box', min: [-0.3, 0, -0.5], max: [0.3, 0.02, 0.15], look: 'frame' },
  { kind: 'post', from: [0.3, 0, 0.2], to: [0.3, 1.0, 0.2], radius: 0.02, held: true },
  { kind: 'post', from: [-0.3, 0, 0.2], to: [-0.3, 1.0, 0.2], radius: 0.02, held: true },
  { kind: 'post', from: [0.3, 1.0, -0.3], to: [0.3, 1.0, 0.6], radius: 0.02, held: true },
  { kind: 'post', from: [-0.3, 1.0, -0.3], to: [-0.3, 1.0, 0.6], radius: 0.02, held: true },
];
/** A half squat, holding battle ropes anchored ahead. */
const ROPE_STANCE: Pose = {
  root: { pitch: 25, offset: [0, -0.2, -0.08] },
  spine: { neck: -10 },
  leg: { ik: [0.17, 0.076, 0], pole: [0.4, 0, 1], foot: 0 },
  hand: NEUTRAL,
};
const ROPES: Prop[] = [
  { kind: 'band', from: 'L', to: [0.12, 0.3, 1.9], radius: 0.02 },
  { kind: 'band', from: 'R', to: [-0.12, 0.3, 1.9], radius: 0.02 },
  { kind: 'post', from: [0, 0, 1.95], to: [0, 0.45, 1.95], radius: 0.05 },
];
/** Turning a skipping rope: the elbows in, the hands out by the hips. */
const SKIP_ARM: Limb = { abduct: 22, flex: 15, bend: 30 };
/** Bent over with a flat back in a wide stance, the knees soft. */
const WIDE_HINGE: Pose = {
  root: { pitch: 65, offset: [0, -0.12, -0.2] },
  spine: { neck: -25 },
  leg: { ik: [0.3, 0.076, 0.02], pole: [0.5, 0, 1], foot: 0, twist: 10 },
};
/** Hinged forward from the hips with a flat back, the knees soft. */
const HINGE: Pose = { root: { pitch: 60, offset: [0, -0.06, -0.2] }, spine: { neck: -25 }, leg: { ik: 'stand', pole: [0.25, 0, 1] } };
/** On the back, the soles together and the knees dropped out. */
const FROG_LEGS: Limb = { ik: [0.04, 0.08, 0.32], pole: [1, 0.6, 0.2], foot: 0 };
/** Leaning forward over straight legs, the right hand on a chair in front. */
const BENT_ON_CHAIR: Pose = {
  root: { pitch: 70, offset: [0, -0.04, -0.2] },
  spine: { neck: -20 },
  leg: { ik: [0.12, 0.076, -0.05], pole: [0.2, 0, 1], foot: 0 },
  legR: { ik: [0.12, 0.076, -0.05], pole: [0.2, 0, 1], foot: 0 },
  armR: { ik: [0.42, 0.48, 0.45], pole: [0.5, 0, -1] },
  hand: FIST,
  handR: FLAT,
};
const CHAIR_AHEAD: Prop[] = [
  { kind: 'box', min: [-0.7, 0.42, 0.25], max: [-0.25, 0.47, 0.65], look: 'pad' },
  { kind: 'post', from: [-0.47, 0, 0.45], to: [-0.47, 0.42, 0.45], radius: 0.03 },
];
/** A post in front to hold. */
const POST_AHEAD: Prop = { kind: 'post', from: [0, 0, 0.48], to: [0, 1.5, 0.48], radius: 0.03, held: true };
const HOLD_POST_AHEAD: Limb = { ik: [0.04, 1.05, 0.45], pole: [0.5, -1, -0.3] };
/** A cable tower's column in front, with a low pulley. */
const CABLE_TOWER: Prop = { kind: 'box', min: [-0.12, 0, 0.48], max: [0.12, 2.1, 0.62], look: 'frame' };
/** A half squat with the hands on the hips, for band walks. */
const BAND_WALK: Pose = { root: { pitch: 18, offset: [0, -0.12, -0.03] }, arm: ON_HIPS, hand: SOFT };
/** A foam roller lying across, at a point. */
const ROLLER = (at: V3): Prop => ({ kind: 'post', from: [-0.36, at[1], at[2]], to: [0.36, at[1], at[2]], radius: 0.075 });
/** Sitting with the legs out, the hips lifted off the floor on the hands behind. */
const ROLL_SIT: Pose = {
  root: { offset: [0, -0.64, 0] },
  ground: false,
  leg: { flex: 88, foot: 10 },
  arm: { ik: [0.22, 0.015, -0.2], pole: [0, 0, -1] },
  hand: FLAT,
};
/** Face down on the forearms, the body straight, held up off the floor. */
const FOREARM_PRONE: Pose = {
  root: { pitch: 82, offset: [0, -0.6, 0] },
  ground: false,
  spine: { neck: -20 },
  leg: { foot: -20 },
  arm: { ik: [0.13, 0.035, 0.75], pole: [0.2, -1, -0.3] },
  hand: { curl: 0.6, pronate: 90 },
};
/** On the back with the knees bent, the back on a roller, the arms crossed on the chest. */
const ROLL_BACK: Pose = {
  root: { pitch: -86, offset: [0, -0.64, 0] },
  ground: false,
  leg: { ik: [0.13, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
  arm: { flex: 60, abduct: -35, bend: 120 },
  hand: SOFT,
};
/** Sitting on a roller, the hands on the floor behind, the right foot flat in front. */
const ROLL_SEAT: Pose = {
  root: { offset: [0, -0.64, 0] },
  ground: false,
  legR: { ik: [0.13, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
  arm: { ik: [0.22, 0.015, -0.25], pole: [0, 0, -1] },
  hand: FLAT,
};
/** On a chair, one ankle across the other knee. */
const FIGURE_FOUR_CHAIR: Limb = { ik: [-0.08, 0.6, 0.42], pole: [1, 0.6, 0.2], foot: 0 };
/** Sitting with the soles together and the knees out, holding the feet. */
const BUTTERFLY: Pose = {
  root: { offset: [0, -0.75, 0] },
  leg: { ik: [0.06, 0.08, 0.36], pole: [1, 0.3, 0.3], foot: 0 },
  arm: { ik: [0.08, 0.12, 0.4], pole: [1, 0, 0] },
  hand: { curl: 0.6 },
};
/** The elbows on a bench in front, the palms together. */
const ELBOWS_ON_BENCH: Limb = { ik: [0.03, 0.65, 0.62], pole: [0.5, -1, 0.3] };
/** A quick dip before a jump, the arms swung back. */
const DIP: Pose = {
  root: { pitch: 30, offset: [0, -0.14, -0.06] },
  spine: { neck: -10 },
  leg: { ik: 'stand', pole: [0.3, 0, 1] },
  arm: { flex: -35, abduct: 4 },
  hand: SOFT,
};
/** In the air with the knees tucked up, the arms forward. */
const TUCK_AIR = (offset: V3 = [0, 0.35, 0]): Pose => ({
  root: { offset },
  ground: false,
  leg: { flex: 75, bend: 100, foot: -30 },
  arm: { flex: 60, bend: 30 },
  hand: SOFT,
});
/** A box to jump onto or off, its top at `top`, from z0 to z1. */
const BOX = (z0: number, z1: number, top = 0.45, x = 0): Prop => ({ kind: 'box', min: [x - 0.3, 0, z0], max: [x + 0.3, top, z1], look: 'step', support: true });
/** A small hurdle in front. */
const HURDLE = (z: number, x = 0, along: 'x' | 'z' = 'x'): Prop[] =>
  along === 'x'
    ? [
        { kind: 'post', from: [x - 0.3, 0, z], to: [x - 0.3, 0.35, z], radius: 0.015 },
        { kind: 'post', from: [x + 0.3, 0, z], to: [x + 0.3, 0.35, z], radius: 0.015 },
        { kind: 'post', from: [x - 0.3, 0.35, z], to: [x + 0.3, 0.35, z], radius: 0.015 },
      ]
    : [
        { kind: 'post', from: [x, 0, z - 0.3], to: [x, 0.35, z - 0.3], radius: 0.015 },
        { kind: 'post', from: [x, 0, z + 0.3], to: [x, 0.35, z + 0.3], radius: 0.015 },
        { kind: 'post', from: [x, 0.35, z - 0.3], to: [x, 0.35, z + 0.3], radius: 0.015 },
      ];
/** On one leg with the other knee raised, the arms bent. */
const ONE_LEG_KNEE_UP: Pose = { leg: { foot: 0 }, legR: { flex: 70, bend: 80, foot: -10 }, arm: { flex: 30, bend: 70 }, armR: { flex: -20, bend: 70 }, hand: { curl: 0.6 } };
/** A skater's stride: low on one leg, the other pushed out to the side behind. */
const SKATE: Pose = {
  root: { pitch: 35, offset: [0, -0.2, 0] },
  spine: { neck: -15 },
  leg: { flex: 70, bend: 80, foot: 10 },
  legR: { flex: 10, abduct: 35, foot: -10 },
  arm: { flex: -30, abduct: 10, bend: 20 },
  armR: { flex: 60, abduct: -10, bend: 30 },
  hand: SOFT,
};
const SKATE_R: Pose = { ...SKATE, leg: SKATE.legR, legR: SKATE.leg, arm: SKATE.armR, armR: SKATE.arm };
/** A sled ahead with upright handles to push. */
const SLED: Prop[] = [
  { kind: 'box', min: [-0.35, 0, 0.6], max: [0.35, 0.12, 1.2], look: 'frame' },
  { kind: 'box', min: [-0.2, 0.12, 0.75], max: [0.2, 0.3, 1.05], look: 'pad' },
  { kind: 'post', from: [0.25, 0.12, 0.65], to: [0.25, 1.15, 0.6], radius: 0.022, held: true },
  { kind: 'post', from: [-0.25, 0.12, 0.65], to: [-0.25, 1.15, 0.6], radius: 0.022, held: true },
];
/** One foot up on a box in front. */
const STEP_UP_START: Pose = {
  leg: { ik: [0.1, 0.43, 0.38], pole: [0, 0, 1], foot: 0 },
  legR: { ik: [0.1, 0.076, -0.1], pole: [0, 0, 1], foot: 0 },
  arm: { flex: -30, bend: 20 },
  hand: SOFT,
};
/** Jumping high off the foot on the box, the other knee driven up, the arms up. */
const STEP_UP_JUMP: Pose = {
  root: { offset: [0, 0.5, 0.35] },
  ground: false,
  leg: { foot: -35 },
  legR: { flex: 80, bend: 90, foot: -20 },
  arm: { flex: 150, bend: 10 },
  hand: SOFT,
};
/** Leaning into a sled's uprights on straight arms. */
const SLED_PUSH: Pose = {
  root: { pitch: 50, offset: [0, -0.1, -0.15] },
  spine: { neck: -20 },
  arm: { flex: 120 },
  hand: NEUTRAL,
};
/** Hanging from a bar on straight arms. */
const BAR_HANG: Pose = {
  root: { pitch: -4, offset: [0, 0.14, -0.03] },
  ground: false,
  arm: { ik: [0.24, 2.1, 0.08], pole: [0.8, -1, 0.5] },
  hand: OVERHAND,
};
/** On the forearms, the elbows under the shoulders, the body straight, as in Plank. */
const FOREARM_PLANK: Pose = {
  root: { pitch: 80.3, offset: [0, -0.61, 0] },
  ground: false,
  spine: { neck: -20 },
  leg: { foot: -10 },
  arm: { ik: [0.13, 0.035, 0.75], pole: [0.2, -1, -0.3] },
  hand: { curl: 0.6, pronate: 90 },
};
/** A landmine bar from its pivot on the floor ahead up to a hand (or between the hands). */
const LANDMINE = (to: 'L' | 'mid'): Prop => ({ kind: 'band', from: [0, 0.03, 1.75], to, radius: 0.025 });
/** Standing in a staggered stance, the left foot forward. */
const STAGGER: Pose = {
  leg: { ik: [0.12, 0.076, 0.25], pole: [0, 0, 1], foot: 0 },
  legR: { ik: [0.12, 0.076, -0.2], pole: [0, 0, 1], foot: 0 },
  armR: HANG,
  handR: SOFT,
};
/** A side plank on the right forearm, as in Side_Plank: the hips down, then lifted. */
const SIDE_PLANK_DOWN: Pose = {
  root: { roll: 82, offset: [0, -0.68, 0] },
  ground: false,
  leg: { abduct: -8 },
  arm: HANG,
  armR: { ik: [0.55, 0.035, 0.25], pole: [0, -1, -0.5] },
  hand: SOFT,
  handR: { curl: 0.5 },
};
const SIDE_PLANK_UP: Pose = { ...SIDE_PLANK_DOWN, root: { roll: 75.5, offset: [0, -0.585, 0] } };
/** A bench by the feet of a side plank, for the top leg. */
const COPENHAGEN_BENCH: Prop = { kind: 'box', min: [0.55, 0, -0.25], max: [1.0, 0.3, 0.25], look: 'pad' };
/** Suspension straps from an anchor overhead in front, to the hands or to the feet behind. */
const STRAPS_TO_HANDS: Prop[] = [
  { kind: 'band', from: [0, 2.4, 1.1], to: 'L' },
  { kind: 'band', from: [0, 2.4, 1.1], to: 'R' },
];
const STRAPS_TO_FEET: Prop[] = [
  { kind: 'band', from: [0, 2.2, -1.3], to: 'footL' },
  { kind: 'band', from: [0, 2.2, -1.3], to: 'footR' },
];
/** On the hands and toes, the knees hovering just off the floor. */
const BEAR: Pose = {
  root: { pitch: 83, offset: [0, -0.33, 0] },
  ground: false,
  spine: { head: 5 },
  leg: { flex: 83, bend: 90, foot: -20 },
  arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
  hand: FLAT,
};
/** On the hands and feet with the hips high. */
const BEAR_HIGH: Pose = { root: { pitch: 115, offset: [0, -0.15, 0] }, spine: { neck: 5 }, hand: FLAT };
/** A boxer's stance, the hands up in guard. */
const FIGHT_STANCE: Pose = {
  root: { pitch: 8 },
  leg: { ik: [0.12, 0.076, 0.2], pole: [0.2, 0, 1], foot: 0 },
  legR: { ik: [0.14, 0.076, -0.2], pole: [0.2, 0, 1], foot: -15 },
  hand: FIST,
};
/** A heavy bag hanging in front. */
const HEAVY_BAG: Prop = { kind: 'post', from: [0, 0.5, 0.82], to: [0, 1.6, 0.82], radius: 0.17 };
/** A sled on the floor ahead with straps to the hands. */
const SLED_STRAPS: Prop[] = [
  { kind: 'box', min: [-0.35, 0, 1.75], max: [0.35, 0.25, 2.25], look: 'frame' },
  { kind: 'band', from: [0, 0.2, 1.75], to: 'L' },
  { kind: 'band', from: [0, 0.2, 1.75], to: 'R' },
];
/**
 * A kettlebell windmill: the bell straight up overhead, then folded down to the side. A sideways bend
 * of `side` degrees tips the chest, so the arm is abducted 180 − side to stay pointing straight up.
 */
const WINDMILL_TOP: Pose = { leg: { abduct: 10, foot: 0 }, arm: { abduct: 172 }, armR: HANG, hand: { curl: 1, pronate: 90 }, handR: SOFT };
const WINDMILL_BOTTOM: Pose = {
  root: { pitch: 25, offset: [0.08, -0.06, -0.05] },
  spine: { side: 50, chest: 10, neck: -10 },
  leg: { ik: [0.24, 0.076, 0.02], pole: [0.4, 0, 1], foot: 0, twist: 20 },
  arm: { abduct: 130 },
  armR: { ik: [0.2, 0.12, 0.1], pole: [1, 0, 0] },
  hand: { curl: 1, pronate: 90 },
  handR: SOFT,
};
/** A foam roller lying front to back under a side-lying body, `x` along it (feet toward +x). */
const SIDE_ROLLER = (x: number): Prop => ({ kind: 'post', from: [x, 0.075, -0.36], to: [x, 0.075, 0.36], radius: 0.075 });
/** A calf machine's shoulder pads, their tops at `y`. */
const SHRUG_PADS = (y: number): Prop[] => [
  { kind: 'box', min: [0.08, y, -0.1], max: [0.24, y + 0.06, 0.1], look: 'pad', fit: 'over' },
  { kind: 'box', min: [-0.24, y, -0.1], max: [-0.08, y + 0.06, 0.1], look: 'pad', fit: 'over' },
  { kind: 'post', from: [0.16, y + 0.03, -0.45], to: [0.16, y + 0.03, -0.1], radius: 0.02 },
  { kind: 'post', from: [-0.16, y + 0.03, -0.45], to: [-0.16, y + 0.03, -0.1], radius: 0.02 },
];
/** A lever machine's upright handles at the sides, raised `lift`. */
const LEVER_HANDLES = (lift: number): Prop[] =>
  [1, -1].flatMap((s): Prop[] => [
    { kind: 'post', from: [s * 0.24, 0.72 + lift, 0.0], to: [s * 0.24, 0.86 + lift, 0.0], radius: 0.016, held: true },
    { kind: 'post', from: [s * 0.24, 0.86 + lift, 0.0], to: [s * 0.24, 0.9 + lift, -0.38], radius: 0.022 },
  ]);
/** Face down along a bench, the left arm hanging off its side, the elbow bent. */
const PRONE_BENCH: Pose = {
  root: { pitch: 90, offset: [0, -0.31, 0] },
  ground: false,
  spine: { neck: -10 },
  leg: { foot: -60 },
  arm: { flex: 90, abduct: 18, bend: 60 },
  armR: { flex: 160, abduct: -20, bend: 120 },
  handR: SOFT,
};
/** On a bench gripping it behind the head, the body straight from the shoulders (root set per picture). */
const DRAGON: Pose = {
  ground: false,
  spine: { neck: 20 },
  leg: { foot: -20 },
  arm: { ik: [0.14, 0.47, -0.5], pole: [1, 0, 0] },
  hand: FIST,
};
/** A front lever under a bar at 2.1 m, as in the holds file. */
const FRONT_LEVER_HOLD: Pose = {
  root: { pitch: -90, offset: [0, 0.65, 0.45] },
  ground: false,
  spine: { neck: 15 },
  leg: { foot: -20 },
  arm: { ik: [0.24, 2.1, 0.08], pole: [0.5, 1, 0] },
  hand: OVERHAND,
};
/** On the back along a flat bench, the feet on the floor. */
const BENCH_BACK: Pose = {
  root: { pitch: -90, offset: [0, -0.322, 0] },
  ground: false,
  leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
  arm: { abduct: 15 },
  hand: SOFT,
};
/** Chains hanging from the fists to the floor. */
const CHAINS: Prop[] = [
  { kind: 'band', from: 'L', to: 'belowL', radius: 0.014 },
  { kind: 'band', from: 'R', to: 'belowR', radius: 0.014 },
];
/** A head harness: a strap from the head down to a weight plate hanging at `at`. */
const HARNESS = (at: V3): Prop[] => [
  { kind: 'band', from: 'head', to: at, radius: 0.01 },
  { kind: 'post', from: [at[0], at[1] - 0.02, at[2]], to: [at[0], at[1] - 0.02, at[2] + 0.03], radius: 0.12 },
];
/** The shoulders on a stability ball, the hips up level with them, the feet on the floor, a handle held straight up. */
const BALL_BRIDGE: Pose = {
  root: { pitch: -90, offset: [0, -0.24, 0.05] },
  ground: false,
  leg: { ik: [0.16, 0.076, 0.45], pole: [0, 1, 0.3], foot: 0 },
  arm: { flex: 90, abduct: -14 },
  hand: NEUTRAL,
};
/**
 * A human flag: lying on the right side in the air, level, gripping an upright pole beyond the head,
 * the top (left) hand pulling high and the bottom (right) hand pushing low.
 */
const FLAG: Pose = {
  root: { roll: 90, offset: [0, 0.14, 0] },
  ground: false,
  spine: { neck: 0 },
  leg: { foot: -20 },
  arm: { ik: [-0.78, 1.55, 0], pole: [0, 1, 0.3] },
  armR: { ik: [0.78, 0.55, 0], pole: [0, -1, 0.3] },
  hand: NEUTRAL,
};
const FLAG_POLE: Prop = { kind: 'post', from: [-0.8, 0, 0], to: [-0.8, 2.5, 0], radius: 0.035, held: true };
/** Hanging behind the arms from a bar, the shoulders turned over, the feet pointing down. */
const GERMAN_HANG: Pose = {
  root: { pitch: 35, offset: [0, 0.2, 0.25] },
  ground: false,
  spine: { neck: -10 },
  leg: { flex: 20, bend: 30, foot: -40 },
  arm: { ik: [0.24, 2.1, 0.08], pole: [0.5, -1, -0.3] },
  hand: OVERHAND,
};
/** Sitting on the floor for 90/90 hip work: the feet placed by ik, the front shin across, the back shin out to the side. */
const SIT_90: Pose = { root: { offset: [0, -0.75, 0] }, ground: false, arm: { ik: [0.25, 0.015, -0.1], pole: [0.3, 0, -1] }, hand: FLAT };
const FRONT_90: Limb = { ik: [-0.05, 0.08, 0.45], pole: [1, 0, 0.5], foot: 0 };
const BACK_90: Limb = { ik: [0.4, 0.08, -0.35], pole: [1, 0, 0], foot: -20 };
/** Lying sideways over a ball on the right side, the legs reaching down to the floor, a plate held by the head. */
const BALL_SIDE: Pose = {
  root: { roll: 80, offset: [0, -0.16, 0] },
  ground: false,
  leg: { abduct: -45, foot: 0 },
  legR: { abduct: 30, foot: 0 },
  arm: HANDS_BEHIND_HEAD,
  armR: { ik: [0.2, 0.62, 0.15], pole: [0, -1, 0] },
  hand: FIST,
  handR: SOFT,
};
/** How far a shrug lifts the shoulders. */
const SHRUG = 0.05;
/** A band from under each foot up to the hand on that side. */
const BANDS_UNDERFOOT: Prop[] = [
  { kind: 'band', from: 'footL', to: 'L' },
  { kind: 'band', from: 'footR', to: 'R' },
];

/** Lying flat on the back, the arms by the sides. */
const SUPINE: Pose = { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { foot: 0 }, arm: { abduct: 12 }, hand: SOFT };
/** Lying face down, the hands under the shoulders. */
const PRONE: Pose = {
  root: { pitch: 90, offset: [0, -0.74, 0] },
  leg: { foot: -60 },
  arm: { ik: [0.22, 0.01, 0.45], pole: [0.5, 1, -0.5] },
  hand: FLAT,
};
/** Sitting on the floor, the legs straight out in front. */
const LONG_SIT: Pose = {
  root: { offset: [0, -0.75, 0] },
  leg: { flex: 90, foot: 10 },
  arm: { ik: [0.24, 0.015, -0.05], pole: [0.3, 0, -1] },
  hand: FLAT,
};
/** Sitting, folded forward over straight legs, reaching for the toes. */
const SEATED_REACH: Pose = {
  root: { pitch: 40, offset: [0, -0.75, 0] },
  spine: { chest: 20, neck: 10 },
  leg: { flex: 130, foot: 10 },
  arm: { ik: [0.12, 0.12, 0.8], pole: [1, 0, -0.5] },
  hand: { curl: 0.5 },
};
/** The top of a push-up, as in Pushups. */
const PLANK_TOP: Pose = { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT };
/** Squatting low, the hands on the floor in front of the feet. */
const SQUAT_HANDS_DOWN: Pose = {
  root: { pitch: 45, offset: [0, -0.5, -0.12] },
  spine: { chest: 10, neck: -20 },
  leg: { ik: 'stand', pole: [0.4, 0, 1] },
  arm: { ik: [0.18, 0.015, 0.3], pole: [0.3, 0, -1] },
  hand: FLAT,
};
/** In the air at the top of a jump, the arms reached overhead. */
const JUMP_REACH: Pose = {
  root: { offset: [0, 0.18, 0] },
  ground: false,
  leg: { foot: -40 },
  arm: { flex: 170, abduct: 8 },
  hand: SOFT,
};

export const MORE_POSES: Record<string, ExercisePoses> = {
  'wger-1394': {
    camera: { azimuth: -70, elevation: 12 },
    // Sit & reach: sitting with the legs straight, then reaching past the toes.
    start: { ...LONG_SIT, arm: { flex: 90, abduct: 4 }, hand: SOFT },
    end: SEATED_REACH,
  },

  Seated_Hamstring: {
    camera: { azimuth: -70, elevation: 12 },
    // Sitting with the legs straight, leaning forward, then folded further over them.
    start: { ...SEATED_REACH, root: { pitch: 20, offset: [0, -0.75, 0] }, spine: { chest: 10 }, leg: { flex: 110, foot: 10 }, arm: { ik: [0.14, 0.2, 0.55], pole: [1, 0, -0.5] } },
    end: SEATED_REACH,
  },

  Seated_Hamstring_and_Calf_Stretch: {
    camera: { azimuth: -70, elevation: 12 },
    // Sitting with the legs straight, a strap round one foot, then leaning forward and pulling the toes back.
    start: {
      ...LONG_SIT,
      arm: { ik: [0.13, 0.4, 0.42], pole: [1, -0.5, -0.5] },
      hand: FIST,
      props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
    },
    end: {
      root: { pitch: 25, offset: [0, -0.75, 0] },
      spine: { chest: 12 },
      leg: { flex: 115, foot: 25 },
      arm: { ik: [0.13, 0.33, 0.58], pole: [1, -0.5, -0.5] },
      hand: FIST,
      props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
    },
  },

  Hamstring_Stretch: {
    camera: { azimuth: -75, elevation: 12 },
    // Lying on the back, one leg straight up with a strap round the foot, then pulled toward the head.
    start: {
      ...SUPINE,
      leg: { flex: 85, foot: 10 },
      legR: { foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, 0.5, 0.3] }, pole: [1, 0, -0.3] },
      hand: FIST,
      props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
    },
    end: {
      ...SUPINE,
      leg: { flex: 105, foot: 25 },
      legR: { foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.04, 0.48, 0.22] }, pole: [1, 0, -0.3] },
      hand: FIST,
      props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
    },
  },

  Lying_Prone_Quadriceps: {
    camera: { azimuth: -80, elevation: 12 },
    // Lying face down, one knee bent, then the foot pressed toward the buttock.
    start: { ...PRONE, leg: { bend: 85, foot: -30 }, legR: { foot: -60 } },
    end: { ...PRONE, leg: { bend: 140, foot: -30 }, legR: { foot: -60 } },
  },

  'Knee_Push-Up': {
    camera: { azimuth: -70, elevation: 9 },
    // A push-up from the knees, the body straight from the knees to the head.
    start: {
      root: { pitch: 50, offset: [0, -0.55, 0] },
      spine: { neck: -10 },
      leg: { bend: 40, foot: -60 },
      arm: { ik: [0.24, 0.015, 0.52], pole: [0.7, 0.2, -0.7] },
      hand: FLAT,
    },
    end: {
      root: { pitch: 75, offset: [0, -0.7, 0.085] },
      spine: { neck: -15 },
      leg: { bend: 15, foot: -60 },
      arm: { ik: [0.24, 0.015, 0.52], pole: [0.7, 0.2, -0.7] },
      hand: FLAT,
    },
  },

  Burpee: {
    camera: { azimuth: -70, elevation: 9 },
    // From the push-up position, the feet jumped back to the hands and up into a jump, the arms overhead.
    start: PLANK_TOP,
    end: JUMP_REACH,
  },

  'wger-997': {
    camera: { azimuth: -70, elevation: 9 },
    // 4-count burpee: squatting with the hands on the floor, then the legs jumped back into a high plank.
    start: SQUAT_HANDS_DOWN,
    end: PLANK_TOP,
  },

  'wger-998': {
    camera: { azimuth: -70, elevation: 9 },
    // No push-up burpee: from squatting with the hands down (after the plank), up into a jump.
    start: SQUAT_HANDS_DOWN,
    end: JUMP_REACH,
  },

  Inchworm: {
    camera: { azimuth: -75, elevation: 9 },
    // Bent over with straight legs and the hands on the floor, then the hands walked out to a push-up position.
    start: {
      root: { pitch: 120, offset: [0, 0, -0.15] },
      spine: { chest: 10, neck: 10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.2, 0.015, 0.32], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
    end: PLANK_TOP,
  },

  Triceps_Stretch: {
    camera: { azimuth: -40, elevation: 10 },
    // One arm up, then the elbow bent so the hand reaches down the back, the other hand pulling the elbow.
    start: { arm: { flex: 172, abduct: 4 }, hand: SOFT, armR: HANG },
    end: {
      arm: { flex: 165, abduct: 8, bend: 150 },
      hand: SOFT,
      armR: { ik: [-0.17, 1.68, 0.09], pole: [1, 0.5, 0.3] },
      handR: { curl: 0.6 },
    },
  },

  Tricep_Side_Stretch: {
    camera: { azimuth: -20, elevation: 10 },
    // One arm brought across, the hand over the other shoulder, the other hand pulling the elbow in.
    start: { arm: HANG, hand: SOFT },
    end: {
      arm: { ik: [-0.13, 1.45, 0.06], pole: [0, -0.4, 1] },
      hand: { curl: 0.4 },
      armR: { ik: [0.0, 1.27, 0.26], pole: [1, -1, 0] },
      handR: { curl: 0.6 },
    },
  },

  Shoulder_Stretch: {
    camera: { azimuth: 30, elevation: 35 },
    // One arm reached straight across the body, the other hand holding it close by the elbow.
    start: { arm: HANG, hand: SOFT },
    end: {
      arm: { ik: [-0.3, 1.35, 0.4], pole: [0, -1, 0] },
      hand: SOFT,
      armR: HANG,
      handR: SOFT,
    },
  },

  'wger-1713': {
    camera: { azimuth: 55, elevation: 14 },
    // Doorway pectoral stretch: the forearm upright against a door frame, then stepping forward past it.
    start: {
      arm: { ik: [0.47, 1.68, 0.0], pole: [1, -1, 0] },
      hand: { curl: 0.2, pronate: 90 },
    },
    end: {
      root: { offset: [0, 0, 0.15] },
      leg: { ik: [0.1, 0.076, 0.4], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, 0.0], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.47, 1.68, 0.0], pole: [1, -1, -0.5] },
      hand: { curl: 0.2, pronate: 90 },
    },
    props: [{ kind: 'box', min: [0.5, 0, 0.05], max: [0.62, 2.1, 0.17], look: 'step' }],
  },

  Chest_And_Front_Of_Shoulder_Stretch: {
    camera: { azimuth: -75, elevation: 8 },
    // Holding a stick wide in front, then lifting it up over and behind the head.
    start: { arm: { flex: 8, abduct: 22 }, hand: OVERHAND },
    end: { arm: { flex: 195, abduct: 28 }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 1.1 }],
  },

  'wger-1452': {
    camera: { azimuth: -75, elevation: 14 },
    // Knee to chest: lying flat, then one knee pulled to the chest, the hands round the shin.
    start: SUPINE,
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { neck: 10 },
      leg: { flex: 130, bend: 120, foot: -20 },
      legR: { foot: 0 },
      arm: { ik: { from: 'hip', offset: [0.12, 0.25, -0.2] }, pole: [1, 0.5, 0] },
      armR: { ik: { from: 'hip', offset: [-0.02, 0.25, -0.2] }, pole: [1, 0.5, 0] },
      hand: { curl: 0.6 },
    },
  },

  Lying_Glute: {
    camera: { azimuth: -40, elevation: 25 },
    // Lying on the back, one hip bent and turned out so the shin lies across over the other hip.
    start: { ...SUPINE, leg: { flex: 90, bend: 90, foot: 0 }, legR: { foot: 0 } },
    end: { ...SUPINE, leg: { ik: [-0.12, 0.42, 0.1], pole: [1, 0.4, 0.3], foot: 0 }, legR: { foot: 0 } },
  },

  Star_Jump: {
    camera: { azimuth: -30, elevation: 6 },
    // From a half squat, the arms in, exploding up with the arms and legs spread wide.
    start: {
      root: { pitch: 25, offset: [0, -0.14, -0.06] },
      spine: { neck: -10 },
      leg: { ik: 'stand', pole: [0.4, 0, 1] },
      arm: { flex: -10, abduct: 6 },
      hand: SOFT,
    },
    end: {
      root: { offset: [0, 0.25, 0] },
      ground: false,
      leg: { abduct: 25, foot: -40 },
      arm: { abduct: 140, flex: 10 },
      hand: { curl: 0 },
    },
  },

  Standing_Long_Jump: {
    camera: { azimuth: -85, elevation: 6 },
    // From a partial squat with the arms swung back, jumping forward, the legs reaching out in front.
    start: {
      root: { pitch: 40, offset: [0, -0.16, -0.1] },
      spine: { neck: -15 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { flex: -45, abduct: 4 },
      hand: SOFT,
    },
    end: {
      root: { pitch: 20, offset: [0, 0.15, 0.6] },
      ground: false,
      spine: { neck: -10 },
      leg: { flex: 75, bend: 45, foot: 0 },
      arm: { flex: 70, abduct: 4 },
      hand: SOFT,
    },
  },

  Calf_Stretch_Elbows_Against_Wall: {
    camera: { azimuth: -78, elevation: 6 },
    // Facing a wall, the forearms on it, then leaning in with the heels kept down.
    start: {
      root: { pitch: 10, offset: [0, -0.04, 0.05] },
      leg: { ik: [0.12, 0.076, 0.05], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.15, 1.5, 0.48], pole: [0.3, -1, -0.2] },
      hand: { curl: 0.2, pronate: 90 },
    },
    end: {
      root: { pitch: 22, offset: [0, -0.1, 0.12] },
      leg: { ik: [0.12, 0.076, -0.15], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.15, 1.45, 0.48], pole: [0.3, -1, -0.2] },
      hand: { curl: 0.2, pronate: 90 },
    },
    props: [{ kind: 'box', min: [-0.7, 0, 0.53], max: [0.7, 2.0, 0.61], look: 'step' }],
  },

  // Batch 43: twists, side bends, crunch variations, leg swings, warm-ups.
  Russian_Twist: {
    camera: { azimuth: -40, elevation: 15 },
    // Sitting leaned back in a V, the knees bent and the arms out in front, turned to one side and then the other.
    start: { ...KNEES_UP_SIT, root: { pitch: -40, offset: [0, -0.75, 0] }, spine: { twist: -35, neck: 10 }, arm: { flex: 75, abduct: -12 }, hand: { curl: 0.6 } },
    end: { ...KNEES_UP_SIT, root: { pitch: -40, offset: [0, -0.75, 0] }, spine: { twist: 35, neck: 10 }, arm: { flex: 75, abduct: -12 }, hand: { curl: 0.6 } },
  },

  'wger-1377': {
    camera: { azimuth: -20, elevation: 10 },
    // Torso twist: standing, the arms out to the sides, the chest turned one way and then the other, the hips still.
    start: { leg: { abduct: 6, foot: 0 }, spine: { twist: -45 }, arm: { abduct: 85 }, hand: SOFT },
    end: { leg: { abduct: 6, foot: 0 }, spine: { twist: 45 }, arm: { abduct: 85 }, hand: SOFT },
  },

  Middle_Back_Stretch: {
    camera: { azimuth: -20, elevation: 10 },
    // Standing, the hands on the hips, then twisted at the waist and held.
    start: { leg: { abduct: 6, foot: 0 }, arm: ON_HIPS, hand: SOFT },
    end: { leg: { abduct: 6, foot: 0 }, spine: { twist: 50 }, arm: ON_HIPS, hand: SOFT },
  },

  Standing_Lateral_Stretch: {
    camera: { azimuth: -10, elevation: 8 },
    // A wide stance, one hand on the hip and the other behind the head, then leaning over to the side.
    start: { leg: { abduct: 9, foot: 0 }, arm: HANDS_BEHIND_HEAD, hand: SOFT, armR: ON_HIPS },
    end: { leg: { abduct: 9, foot: 0 }, spine: { side: 30 }, arm: HANDS_BEHIND_HEAD, hand: SOFT, armR: ON_HIPS },
  },

  Seated_Overhead_Stretch: {
    camera: { azimuth: -10, elevation: 15 },
    // Sitting with the soles together, one hand on the floor and the other behind the head, then leaning over to the side.
    start: {
      root: { offset: [0, -0.75, 0] },
      leg: { ik: [0.06, 0.08, 0.36], pole: [1, 0.3, 0.3], foot: 0 },
      arm: HANDS_BEHIND_HEAD,
      armR: { ik: [0.32, 0.015, 0.02], pole: [1, 0, -0.5] },
      hand: SOFT,
      handR: FLAT,
    },
    end: {
      root: { offset: [0, -0.75, 0] },
      spine: { side: 28 },
      leg: { ik: [0.06, 0.08, 0.36], pole: [1, 0.3, 0.3], foot: 0 },
      arm: HANDS_BEHIND_HEAD,
      armR: { ik: [0.32, 0.015, 0.02], pole: [1, 0, -0.5] },
      hand: SOFT,
      handR: FLAT,
    },
  },

  'Cross-Body_Crunch': {
    camera: { azimuth: -60, elevation: 20 },
    // On the back, the knees bent and the hands behind the head, then one elbow curled across to the opposite knee as it comes in.
    start: { ...HOOK_LYING, arm: LYING_HANDS_UP },
    end: {
      ...HOOK_LYING,
      spine: { chest: 25, neck: 15, twist: 25 },
      leg: { flex: 105, bend: 110, foot: 0 },
      legR: HOOK_LYING.leg,
      arm: LYING_HANDS_UP,
    },
  },

  'wger-1412': {
    camera: { azimuth: -60, elevation: 20 },
    // Bicycle crunch: on the back, the shoulders up and the legs out, then one knee in and the opposite elbow turned to meet it.
    start: { ...SUPINE, spine: { chest: 20, neck: 10 }, leg: { flex: 30, foot: 0 }, arm: LYING_HANDS_UP },
    end: {
      ...SUPINE,
      spine: { chest: 25, neck: 12, twist: 30 },
      leg: { flex: 110, bend: 110, foot: 0 },
      legR: { flex: 25, foot: 0 },
      arm: LYING_HANDS_UP,
    },
  },

  Air_Bike: {
    camera: { azimuth: -60, elevation: 20 },
    // On the back, the shoulders up and the knees up at right angles, then one knee in and the other leg kicked out, the elbow turned to the knee.
    start: { ...SUPINE, spine: { chest: 20, neck: 10 }, leg: { flex: 90, bend: 90, foot: 0 }, arm: LYING_HANDS_UP },
    end: {
      ...SUPINE,
      spine: { chest: 25, neck: 12, twist: 30 },
      leg: { flex: 115, bend: 120, foot: 0 },
      legR: { flex: 30, bend: 5, foot: 0 },
      arm: LYING_HANDS_UP,
    },
  },

  Alternate_Heel_Touchers: {
    camera: { azimuth: -65, elevation: 25 },
    // On the back, the knees bent, the shoulders a little up and the arms long, then bending to the side to touch one heel.
    start: { ...HOOK_LYING, spine: { chest: 18, neck: 10 }, arm: { flex: 8, abduct: 8 }, hand: SOFT },
    end: { ...HOOK_LYING, spine: { chest: 18, neck: 10, side: 25 }, arm: { flex: 8, abduct: 8 }, hand: SOFT },
  },

  'wger-1411': {
    camera: { azimuth: -65, elevation: 25 },
    // Heel touches: on the back, the knees bent, the shoulders up, then side-bending to reach one heel and then the other.
    start: { ...HOOK_LYING, spine: { chest: 18, neck: 10, side: -25 }, arm: { flex: 8, abduct: 8 }, hand: SOFT },
    end: { ...HOOK_LYING, spine: { chest: 18, neck: 10, side: 25 }, arm: { flex: 8, abduct: 8 }, hand: SOFT },
  },

  Arm_Circles: {
    camera: { azimuth: -35, elevation: 8 },
    // Standing, the arms straight out to the sides, then circled forward and up.
    start: { arm: { abduct: 88, flex: -12 }, hand: { curl: 0.2, pronate: 170 } },
    end: { arm: { abduct: 100, flex: 18 }, hand: { curl: 0.2, pronate: 170 } },
  },

  Elbow_Circles: {
    camera: { azimuth: -35, elevation: 8 },
    // The fingertips on the shoulders, the elbows out at shoulder height, then circled forward.
    start: { arm: { abduct: 88, bend: 150 }, hand: SOFT },
    end: { arm: { abduct: 70, flex: 50, bend: 150 }, hand: SOFT },
  },

  'wger-1081': {
    camera: { azimuth: -75, elevation: 8 },
    // Shoulder dislocates: a stick held wide in straight arms, from in front of the hips up over the head and down behind.
    start: { arm: { flex: 8, abduct: 32 }, hand: OVERHAND },
    end: { arm: { flex: -28, abduct: 35 }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 1.4 }],
  },

  Overhead_Stretch: {
    camera: { azimuth: -30, elevation: 6 },
    // Standing, the fingers laced, then the arms pushed straight up with the palms to the ceiling.
    start: { arm: HANG, hand: SOFT },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.15, 0.6, 0.03] }, pole: [1, 0, 0] }, hand: { curl: 0.3, flex: -70, pronate: 170 } },
  },

  Overhead_Lat: {
    camera: { azimuth: -45, elevation: 8 },
    // Sitting, one arm up, then the elbow bent and the upper arm drawn back beside the head.
    start: { ...KNEES_UP_SIT, arm: { flex: 170, abduct: 6 }, hand: SOFT, armR: KNEES_UP_SIT.arm, handR: FLAT },
    end: { ...KNEES_UP_SIT, arm: { flex: 160, abduct: 18, bend: 150 }, hand: SOFT, armR: KNEES_UP_SIT.arm, handR: FLAT },
  },

  Seated_Biceps: {
    camera: { azimuth: -80, elevation: 8 },
    // Sitting, the knees bent, the arms straight behind, palms in, then the arms raised further behind.
    start: { ...KNEES_UP_SIT, arm: { flex: -40, abduct: 6 }, hand: { curl: 0.2, pronate: 90 } },
    end: { ...KNEES_UP_SIT, arm: { flex: -62, abduct: 6 }, hand: { curl: 0.2, pronate: 90 } },
  },

  Seated_Front_Deltoid: {
    camera: { azimuth: -40, elevation: 15 },
    // Sitting, the arms straight out to the sides, palms down, then taken back as far as they go.
    start: { ...KNEES_UP_SIT, arm: { abduct: 88 }, hand: { curl: 0.2, pronate: 170 } },
    end: { ...KNEES_UP_SIT, arm: { abduct: 85, flex: -35 }, hand: { curl: 0.2, pronate: 170 } },
  },

  Front_Leg_Raises: {
    camera: { azimuth: 75, elevation: 6 },
    // Standing, holding a support, one straight leg swung back and then forward and up.
    start: { leg: { flex: -25, foot: -10 }, legR: { foot: 0 }, arm: HANG, armR: HOLD_SUPPORT, hand: SOFT, handR: FIST },
    end: { leg: { flex: 70, foot: 0 }, legR: { foot: 0 }, arm: HANG, armR: HOLD_SUPPORT, hand: SOFT, handR: FIST },
    props: [SUPPORT],
  },

  Side_Leg_Raises: {
    camera: { azimuth: 15, elevation: 6 },
    // Standing, holding a support, one straight leg swung across in front and then out to the side.
    start: { leg: { abduct: -14, flex: 12, foot: 0 }, legR: { foot: 0 }, arm: HANG, armR: HOLD_SUPPORT, hand: SOFT, handR: FIST },
    end: { leg: { abduct: 45, foot: 0 }, legR: { foot: 0 }, arm: HANG, armR: HOLD_SUPPORT, hand: SOFT, handR: FIST },
    props: [SUPPORT],
  },

  Rear_Leg_Raises: {
    camera: { azimuth: -80, elevation: 10 },
    // On all fours, then one leg straightened back and up in line with the body.
    start: ALL_FOURS,
    end: { ...ALL_FOURS, leg: { flex: -5, foot: -20 }, legR: ALL_FOURS.leg },
  },

  'wger-1584': {
    camera: { azimuth: -70, elevation: 6 },
    // Jogging in place: one knee up and the opposite arm forward, then the other.
    start: {
      leg: { flex: 45, bend: 70, foot: -20 },
      legR: { foot: -10 },
      arm: { flex: -30, bend: 90 },
      armR: { flex: 35, bend: 90 },
      hand: { curl: 0.6 },
    },
    end: {
      leg: { foot: -10 },
      legR: { flex: 45, bend: 70, foot: -20 },
      arm: { flex: 35, bend: 90 },
      armR: { flex: -30, bend: 90 },
      hand: { curl: 0.6 },
    },
  },

  'wger-1965': {
    camera: { azimuth: -70, elevation: 6 },
    // Marching high knees: standing tall, then one knee lifted to hip height, the opposite arm swung forward.
    start: { arm: HANG, hand: SOFT },
    end: {
      leg: { flex: 90, bend: 90, foot: -10 },
      legR: { foot: 0 },
      arm: { flex: -25, bend: 60 },
      armR: { flex: 50, bend: 80 },
      hand: { curl: 0.6 },
    },
  },

  'wger-1318': {
    camera: { azimuth: -70, elevation: 6 },
    // High knee skips: a skip off one foot, driving the other knee high and the opposite arm up.
    start: {
      leg: { flex: 20, bend: 30, foot: -10 },
      legR: { foot: 0 },
      arm: { flex: 20, bend: 70 },
      armR: { flex: -20, bend: 70 },
      hand: { curl: 0.6 },
    },
    end: {
      root: { offset: [0, 0.15, 0] },
      ground: false,
      leg: { flex: 95, bend: 95, foot: -20 },
      legR: { foot: -40 },
      arm: { flex: -30, bend: 80 },
      armR: { flex: 80, bend: 80 },
      hand: { curl: 0.6 },
    },
  },

  Single_Leg_Butt_Kick: {
    camera: { azimuth: -75, elevation: 6 },
    // Standing on one leg, the other knee raised, then jumping off the standing leg and kicking its heel to the buttock.
    start: { leg: { flex: 60, bend: 80, foot: -10 }, legR: { foot: 0 }, arm: { flex: 10, bend: 60 }, hand: { curl: 0.6 } },
    end: {
      root: { offset: [0, 0.2, 0] },
      ground: false,
      leg: { flex: 30, bend: 60, foot: -20 },
      legR: { flex: -10, bend: 140, foot: -40 },
      arm: { flex: 30, bend: 70 },
      hand: { curl: 0.6 },
    },
  },

  Double_Leg_Butt_Kick: {
    camera: { azimuth: -75, elevation: 6 },
    // From a quick dip, jumping straight up and kicking both heels to the buttocks.
    start: {
      root: { pitch: 30, offset: [0, -0.12, -0.06] },
      spine: { neck: -10 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { flex: -30, abduct: 4 },
      hand: SOFT,
    },
    end: {
      root: { offset: [0, 0.35, 0] },
      ground: false,
      leg: { flex: -5, bend: 140, foot: -40 },
      arm: { flex: 45, bend: 40 },
      hand: SOFT,
    },
  },

  Fast_Skipping: {
    camera: { azimuth: -70, elevation: 6 },
    // Quick, low skips: a step and a hop on one foot, the other knee coming through, the arms swinging.
    start: {
      leg: { flex: 20, foot: 0 },
      legR: { flex: -15, foot: -15 },
      arm: { flex: -25, bend: 80 },
      armR: { flex: 25, bend: 80 },
      hand: { curl: 0.6 },
    },
    end: {
      root: { offset: [0, 0.06, 0] },
      ground: false,
      leg: { foot: -30 },
      legR: { flex: 60, bend: 80, foot: -10 },
      arm: { flex: 35, bend: 80 },
      armR: { flex: -25, bend: 80 },
      hand: { curl: 0.6 },
    },
  },

  Scissor_Kick: {
    camera: { azimuth: -70, elevation: 15 },
    // On the back, the arms out at the sides, the legs a little up, then one raised higher and the other lowered, crossing.
    start: { ...SUPINE, leg: { flex: 15, foot: 10 }, arm: { abduct: 30 }, hand: { curl: 0 } },
    end: { ...SUPINE, leg: { flex: 40, foot: 10 }, legR: { flex: 8, foot: 10 }, arm: { abduct: 30 }, hand: { curl: 0 } },
  },

  Toe_Touchers: {
    camera: { azimuth: -70, elevation: 15 },
    // On the back, the legs up nearly straight, then curling up to reach the hands to the toes.
    start: { ...SUPINE, leg: { flex: 85, bend: 10, foot: 0 } },
    end: { ...SUPINE, spine: { chest: 28, neck: 15 }, leg: { flex: 85, bend: 10, foot: 0 }, arm: { flex: 75, abduct: 4 }, hand: SOFT },
  },

  Standing_Hip_Flexors: {
    camera: { azimuth: -80, elevation: 6 },
    // A staggered stance, the hands on the hips, then both knees bent with the back heel up and the hip pressed forward.
    start: {
      leg: { ik: [0.1, 0.076, 0.22], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.22], pole: [0, 0, 1], foot: 0 },
      arm: ON_HIPS,
      hand: SOFT,
    },
    end: {
      root: { pitch: -8, offset: [0, -0.12, 0.03] },
      leg: { ik: [0.1, 0.076, 0.28], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.13, -0.32], pole: [0, 0, 1], foot: -45 },
      arm: ON_HIPS,
      hand: SOFT,
    },
  },

  Spinal_Stretch: {
    camera: { azimuth: -35, elevation: 12 },
    // Sitting on a chair, the fingers laced behind the head, twisted to one side, then leaning forward to bring an elbow inside the opposite knee.
    start: { ...CHAIR_SIT, spine: { twist: 40 }, arm: HANDS_BEHIND_HEAD, hand: SOFT },
    end: { ...CHAIR_SIT, root: { pitch: 35, offset: [0, -0.322, 0.02] }, spine: { twist: -30, chest: 15 }, arm: HANDS_BEHIND_HEAD, hand: SOFT },
    props: CHAIR,
  },

  // Batch 44: bands, side bends, twists, medicine balls.
  'Lateral_Raise_-_With_Bands': {
    camera: { azimuth: -20, elevation: 6 },
    // Standing on a band, the handles at the sides, raised out to shoulder height.
    start: { arm: { abduct: 6 }, hand: NEUTRAL },
    end: { arm: { abduct: 85, flex: 8, bend: 12 }, hand: NEUTRAL },
    props: BANDS_UNDERFOOT,
  },

  'Shoulder_Press_-_With_Bands': {
    camera: { azimuth: -50, elevation: 8 },
    // Standing on a band, the handles at the shoulders, pressed overhead.
    start: { arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] }, hand: FIST },
    end: { arm: { ik: { from: 'shoulder', offset: [0.06, 0.6, 0.03] }, pole: [1, -0.3, 0] }, hand: FIST },
    props: BANDS_UNDERFOOT,
  },

  'Upright_Row_-_With_Bands': {
    camera: { azimuth: -50, elevation: 8 },
    // Standing on a band, the handles on the thighs, pulled up to the chest, the elbows high.
    start: { arm: { flex: 10, abduct: 1 }, hand: OVERHAND },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.06, -0.04, 0.16] }, pole: [1, 0.8, -0.3] }, hand: OVERHAND },
    props: BANDS_UNDERFOOT,
  },

  'wger-2622': {
    camera: { azimuth: -62, elevation: 8 },
    // Banded front raise: standing on a band, the hands in front of the thighs, raised forward to shoulder height.
    start: { arm: { abduct: 3 }, hand: OVERHAND },
    end: { arm: { flex: 90, abduct: 3 }, hand: OVERHAND },
    props: BANDS_UNDERFOOT,
  },

  'Calf_Raises_-_With_Bands': {
    camera: { azimuth: -70, elevation: 6 },
    // Standing on a band, the handles at the shoulders, then up onto the toes.
    start: { arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] }, hand: FIST },
    end: { leg: { foot: -30 }, arm: { ik: { from: 'shoulder', offset: [0.14, 0.1, 0.03] }, pole: [1, -0.7, 0] }, hand: FIST },
    props: BANDS_UNDERFOOT,
  },

  'Squats_-_With_Bands': {
    camera: { azimuth: -55, elevation: 8 },
    // Standing on a band, the handles at the shoulders, squatting down.
    start: {
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.04, 0.12] }, pole: [1, -1, 0] },
      hand: FIST,
    },
    end: {
      root: { pitch: 30, offset: [0, -0.5, -0.14] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [0.08, 0.04, 0.12] }, pole: [1, -1, 0] },
      hand: FIST,
    },
    props: BANDS_UNDERFOOT,
  },

  Band_Good_Morning: {
    camera: { azimuth: -66, elevation: 8 },
    // Standing on a band looped behind the neck, bent forward at the hips, then standing up straight.
    start: {
      root: { pitch: 72, offset: [0, -0.03, -0.24] },
      spine: { neck: -25, head: -10 },
      leg: { ik: 'stand', pole: [0.2, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    end: { arm: ON_BACK, hand: FIST },
    props: BANDS_UNDERFOOT,
  },

  Band_Pull_Apart: {
    camera: { azimuth: -30, elevation: 10 },
    // The arms straight out in front holding a band, then pulled apart out to the sides.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.04, 0, 0.6] }, pole: [1, -1, 0] }, hand: OVERHAND },
    end: { arm: { abduct: 85, flex: 15 }, hand: OVERHAND },
    props: [{ kind: 'band', from: 'L', to: 'R' }],
  },

  'wger-1826': {
    camera: { azimuth: -30, elevation: 12 },
    // Band pull-apart with external rotation: the elbows bent at the sides, the forearms forward, then turned out.
    start: { arm: { abduct: 4, bend: 90, twist: -10 }, hand: { curl: 1, pronate: 30 } },
    end: { arm: { abduct: 4, bend: 90, twist: 55 }, hand: { curl: 1, pronate: 30 } },
    props: [{ kind: 'band', from: 'L', to: 'R' }],
  },

  External_Rotation_with_Band: {
    camera: { azimuth: -10, elevation: 15 },
    // A band tied to a post at elbow height on the other side, the elbow at the side, the forearm turned out across the body and away.
    start: { arm: { abduct: 4, bend: 90, twist: -55 }, hand: FIST, armR: HANG, handR: SOFT },
    end: { arm: { abduct: 4, bend: 90, twist: 35 }, hand: FIST, armR: HANG, handR: SOFT },
    props: [
      { kind: 'post', from: [-0.7, 0, 0.25], to: [-0.7, 1.4, 0.25], radius: 0.03 },
      { kind: 'band', from: 'L', to: [-0.67, 1.05, 0.25] },
    ],
  },

  Internal_Rotation_with_Band: {
    camera: { azimuth: -10, elevation: 15 },
    // A band tied to a post at elbow height on the same side, the elbow at the side, the forearm turned in across the body.
    start: { arm: { abduct: 4, bend: 90, twist: 40 }, hand: FIST, armR: HANG, handR: SOFT },
    end: { arm: { abduct: 4, bend: 90, twist: -50 }, hand: FIST, armR: HANG, handR: SOFT },
    props: [
      { kind: 'post', from: [0.75, 0, 0.25], to: [0.75, 1.4, 0.25], radius: 0.03 },
      { kind: 'band', from: 'L', to: [0.72, 1.05, 0.25] },
    ],
  },

  'wger-2635': {
    camera: { azimuth: -72, elevation: 10 },
    // Seated band row: sitting with the legs straight, a band round the feet, pulled to the ribs.
    start: { ...LONG_SIT, leg: { flex: 85, bend: 10, foot: 15 }, arm: { ik: [0.12, 0.35, 0.55], pole: [0.3, -1, -0.3] }, hand: NEUTRAL },
    end: { ...LONG_SIT, leg: { flex: 85, bend: 10, foot: 15 }, arm: { ik: [0.12, 0.42, 0.1], pole: [0.2, -0.4, -1] }, hand: NEUTRAL },
    props: BANDS_UNDERFOOT,
  },

  'Back_Flyes_-_With_Bands': {
    camera: { azimuth: -40, elevation: 12 },
    // A band round a post in front, the arms straight out in front, then opened out to the sides.
    start: { arm: { flex: 88, abduct: 4 }, hand: NEUTRAL },
    end: { arm: { abduct: 85, flex: 8 }, hand: NEUTRAL },
    props: [
      { kind: 'post', from: [0, 0, 1.35], to: [0, 1.6, 1.35], radius: 0.03 },
      { kind: 'band', from: 'L', to: [0, 1.35, 1.32] },
      { kind: 'band', from: 'R', to: [0, 1.35, 1.32] },
    ],
  },

  'Cross_Over_-_With_Bands': {
    camera: { azimuth: -40, elevation: 12 },
    // A band round a post behind, the arms out to the sides, then brought together in front.
    start: { arm: { abduct: 85, flex: 5, bend: 10 }, hand: NEUTRAL },
    end: { arm: { flex: 88, abduct: -8, bend: 10 }, hand: NEUTRAL },
    props: [
      { kind: 'post', from: [0, 0, -0.75], to: [0, 1.6, -0.75], radius: 0.03 },
      { kind: 'band', from: 'L', to: [0, 1.35, -0.72] },
      { kind: 'band', from: 'R', to: [0, 1.35, -0.72] },
    ],
  },

  Band_Skull_Crusher: {
    camera: { azimuth: -68, elevation: 18 },
    // Lying on a bench, a band anchored low behind the head, the elbows pointing up, then the arms straightened.
    start: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.16, -0.16] }, pole: [0.2, 1, 1] },
      hand: FIST,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.322, 0] },
      leg: { ik: [0.22, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [0.06, 0.56, 0.06] }, pole: [0.2, 0.3, 1] },
      hand: FIST,
    },
    props: [
      { kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' },
      { kind: 'band', from: 'L', to: [0, 0.08, -1.0] },
      { kind: 'band', from: 'R', to: [0, 0.08, -1.0] },
    ],
  },

  Barbell_Side_Bend: {
    camera: { azimuth: -10, elevation: 8 },
    // Standing, a barbell across the back of the shoulders, then bending at the waist to the side.
    start: { leg: { abduct: 6, foot: 0 }, arm: ON_BACK, hand: FIST },
    end: { leg: { abduct: 6, foot: 0 }, spine: { side: 28 }, arm: ON_BACK, hand: FIST },
    props: [{ kind: 'barbell' }],
  },

  Dumbbell_Side_Bend: {
    camera: { azimuth: -10, elevation: 8 },
    // Standing, a dumbbell in one hand and the other on the waist, then bending to the other side.
    start: { leg: { abduct: 6, foot: 0 }, arm: HANG, hand: NEUTRAL, armR: ON_HIPS, handR: SOFT },
    end: { leg: { abduct: 6, foot: 0 }, spine: { side: 25 }, arm: HANG, hand: NEUTRAL, armR: ON_HIPS, handR: SOFT },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  'wger-577': {
    camera: { azimuth: -10, elevation: 8 },
    // Side dumbbell trunk flexion: the knees soft, a dumbbell in one hand, bending sideways toward it and back up.
    start: { leg: { abduct: 6, bend: 8, foot: 0 }, arm: HANG, hand: NEUTRAL, armR: HANG, handR: SOFT },
    end: { leg: { abduct: 6, bend: 8, foot: 0 }, spine: { side: -32 }, arm: HANG, hand: NEUTRAL, armR: HANG, handR: SOFT },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  Seated_Barbell_Twist: {
    camera: { azimuth: -30, elevation: 12 },
    // Sitting on the end of a bench, a barbell across the back of the shoulders, the torso turned one way and then the other.
    start: { ...CHAIR_SIT, spine: { twist: -35 }, arm: ON_BACK, hand: FIST },
    end: { ...CHAIR_SIT, spine: { twist: 35 }, arm: ON_BACK, hand: FIST },
    props: [...CHAIR, { kind: 'barbell' }],
  },

  Plate_Twist: {
    camera: { azimuth: -40, elevation: 15 },
    // Sitting leaned back, the feet lifted, a plate held in front of the belly, turned to one side and then the other.
    start: { ...KNEES_UP_SIT, root: { pitch: -40, offset: [0, -0.75, 0] }, spine: { twist: -35, neck: 10 }, leg: { flex: 75, bend: 70, foot: 0 }, arm: { flex: 45, abduct: -10, bend: 45 }, hand: NEUTRAL },
    end: { ...KNEES_UP_SIT, root: { pitch: -40, offset: [0, -0.75, 0] }, spine: { twist: 35, neck: 10 }, leg: { flex: 75, bend: 70, foot: 0 }, arm: { flex: 45, abduct: -10, bend: 45 }, hand: NEUTRAL },
    props: [{ kind: 'plate' }],
  },

  Torso_Rotation: {
    camera: { azimuth: -20, elevation: 12 },
    // Standing, an exercise ball held straight out in front, the torso turned one way and then the other.
    start: { leg: { abduct: 6, foot: 0 }, spine: { twist: -40 }, arm: { flex: 85, abduct: 10 }, hand: { curl: 0.2, pronate: 90 } },
    end: { leg: { abduct: 6, foot: 0 }, spine: { twist: 40 }, arm: { flex: 85, abduct: 10 }, hand: { curl: 0.2, pronate: 90 } },
    props: [{ kind: 'ball', radius: 0.2, look: 'step' }],
  },

  Medicine_Ball_Full_Twist: {
    camera: { azimuth: -20, elevation: 12 },
    // Standing, a medicine ball held in front of the trunk, the hips and shoulders turned together one way and then the other.
    start: { leg: { abduct: 8, foot: 0 }, spine: { twist: -45 }, arm: { flex: 40, abduct: -6, bend: 60 }, hand: { curl: 0.3, pronate: 90 } },
    end: { leg: { abduct: 8, foot: 0 }, spine: { twist: 45 }, arm: { flex: 40, abduct: -6, bend: 60 }, hand: { curl: 0.3, pronate: 90 } },
    props: [{ kind: 'ball' }],
  },

  Medicine_Ball_Chest_Pass: {
    camera: { azimuth: -65, elevation: 8 },
    // A medicine ball pulled in to the chest, then pushed straight out by straightening the arms.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.05, -0.12, 0.22] }, pole: [1, -1, 0] }, hand: { curl: 0.3, pronate: 90 } },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.05, -0.02, 0.58] }, pole: [1, -1, 0] }, hand: { curl: 0.3, pronate: 90 } },
    props: [{ kind: 'ball' }],
  },

  Overhead_Slam: {
    camera: { azimuth: -70, elevation: 8 },
    // A medicine ball raised overhead with the body stretched tall, then slammed into the floor in front.
    start: { leg: { foot: -15 }, arm: { ik: { from: 'shoulder', offset: [-0.05, 0.6, 0.06] }, pole: [1, 0, 0] }, hand: { curl: 0.3, pronate: 90 } },
    end: {
      root: { pitch: 60, offset: [0, -0.2, -0.2] },
      spine: { chest: 10, neck: -20 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { ik: [0.12, 0.17, 0.42], pole: [0.5, 0, -1] },
      hand: { curl: 0.3, pronate: 90 },
    },
    props: [{ kind: 'ball' }],
  },

  'wger-1100': {
    camera: { azimuth: -70, elevation: 8 },
    // Wall balls: squatting with a medicine ball at the chest, then driving up and throwing it high overhead.
    start: {
      root: { pitch: 30, offset: [0, -0.48, -0.14] },
      spine: { neck: -8 },
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [-0.05, -0.12, 0.2] }, pole: [1, -1, 0] },
      hand: { curl: 0.3, pronate: 90 },
    },
    end: {
      leg: { ik: [0.16, 0.076, -0.03], pole: [0.5, 0, 1], foot: -20, twist: 15 },
      arm: { ik: { from: 'shoulder', offset: [-0.05, 0.58, 0.12] }, pole: [1, 0, 0] },
      hand: { curl: 0.3, pronate: 90 },
    },
    props: [{ kind: 'ball' }],
  },

  Windmills: {
    camera: { azimuth: -30, elevation: 40 },
    // Lying on the back, the arms out wide, then one leg swung across the body toward the opposite hand.
    start: { ...SUPINE, arm: { abduct: 85 }, hand: { curl: 0 } },
    end: { ...SUPINE, leg: { flex: 75, abduct: -70, foot: 0 }, legR: { foot: 0 }, arm: { abduct: 85 }, hand: { curl: 0 } },
  },

  Barbell_Ab_Rollout: {
    camera: { azimuth: -75, elevation: 10 },
    // On the knees holding a loaded barbell on the floor, rolled out until the body leans far forward, then back.
    start: {
      root: { pitch: 70, offset: [0, -0.4, 0] },
      leg: { flex: 70, bend: 90, foot: -80 },
      arm: { ik: [0.22, 0.14, 0.5], pole: [0.3, 0, -1] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: 68, offset: [0, -0.695, 0.38] },
      spine: { neck: -10 },
      leg: { bend: 22, foot: -80 },
      arm: { ik: [0.22, 0.14, 1.35], pole: [0.3, -1, 0] },
      hand: OVERHAND,
    },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  // Batch 45: more stretches, mobility and bodyweight drills.
  'wger-1966': {
    camera: { azimuth: -30, elevation: 12 },
    // Half-kneeling thoracic rotation: the hands together in front, then one arm opened back, the chest turning with it.
    start: { ...HALF_KNEEL, arm: { flex: 88, abduct: -6 }, hand: SOFT },
    end: { ...HALF_KNEEL, spine: { twist: 50 }, arm: { abduct: 88, flex: -15 }, armR: { flex: 88, abduct: -6 }, hand: SOFT },
  },

  '90_90_Hamstring': {
    camera: { azimuth: -75, elevation: 12 },
    // On the back, one hip and knee bent to 90 degrees, held behind the thigh, then the knee straightened.
    start: { ...SUPINE, leg: { flex: 90, bend: 90, foot: 0 }, legR: { foot: 0 }, arm: { ik: { from: 'hip', offset: [0.12, 0.25, -0.1] }, pole: [1, 0.3, 0] }, hand: { curl: 0.6 } },
    end: { ...SUPINE, leg: { flex: 90, foot: 15 }, legR: { foot: 0 }, arm: { ik: { from: 'hip', offset: [0.12, 0.25, -0.1] }, pole: [1, 0.3, 0] }, hand: { curl: 0.6 } },
  },

  Back_Bridge: {
    camera: { azimuth: -80, elevation: 8 },
    // On the back, the feet near the hips and the hands by the ears, then pushed up into a full arch.
    start: { ...HOOK_LYING, arm: { ik: { from: 'shoulder', offset: [0.02, 0.12, -0.12] }, pole: [0.5, 1, 0.5] }, hand: SOFT },
    end: {
      root: { pitch: -90, offset: [0, -0.11, 0] },
      ground: false,
      spine: { lumbar: -35, chest: -40, neck: -30 },
      leg: { ik: [0.13, 0.076, 0.36], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.2, 0.015, -0.6], pole: [0.4, 0, 0.3] },
      hand: FLAT,
    },
  },

  Chair_Leg_Extended_Stretch: {
    camera: { azimuth: -35, elevation: 12 },
    // Sitting tall, gripping the seat, one leg raised straight with the toes back, then moved out to the side.
    start: { ...CHAIR_SIT, leg: { flex: 85, foot: 15 }, legR: CHAIR_SIT.leg, arm: SEAT_GRIP, hand: FIST },
    end: { ...CHAIR_SIT, leg: { flex: 80, abduct: 40, foot: 15 }, legR: CHAIR_SIT.leg, arm: SEAT_GRIP, hand: FIST },
    props: CHAIR,
  },

  Chair_Lower_Back_Stretch: {
    camera: { azimuth: -15, elevation: 10 },
    // Sitting tall, one arm over the head and the other hand on the seat, then bending over to the side.
    start: { ...CHAIR_SIT, arm: { abduct: 165 }, hand: SOFT, armR: SEAT_GRIP, handR: FIST },
    end: { ...CHAIR_SIT, spine: { side: 30 }, arm: { abduct: 165 }, hand: SOFT, armR: SEAT_GRIP, handR: FIST },
    props: CHAIR,
  },

  Chair_Upper_Body_Stretch: {
    camera: { azimuth: -75, elevation: 10 },
    // Sitting on the edge of a chair, gripping its back with straight arms, then the chest pulled forward.
    start: { root: { offset: [0, -0.322, 0.12] }, leg: { ik: [0.18, 0.076, 0.55], pole: [0.2, 1, 0.2], foot: 0 }, arm: { ik: [0.2, 0.9, -0.2], pole: [1, 0, 0] }, hand: FIST },
    end: {
      root: { pitch: 20, offset: [0, -0.322, 0.12] },
      spine: { chest: -10 },
      leg: { ik: [0.18, 0.076, 0.55], pole: [0.2, 1, 0.2], foot: 0 },
      arm: { ik: [0.2, 0.9, -0.2], pole: [1, 0, 0] },
      hand: FIST,
    },
    props: [...CHAIR, { kind: 'box', min: [-0.22, 0.46, -0.22], max: [0.22, 0.92, -0.16], look: 'pad' }],
  },

  'wger-1395': {
    camera: { azimuth: 15, elevation: 6 },
    // Crossbody leg swings: holding a support, one straight leg swung across the front of the body, then out to the side.
    start: { leg: { abduct: -28, flex: 22, foot: 0 }, legR: { foot: 0 }, arm: HANG, armR: HOLD_SUPPORT, hand: SOFT, handR: FIST },
    end: { leg: { abduct: 40, foot: 0 }, legR: { foot: 0 }, arm: HANG, armR: HOLD_SUPPORT, hand: SOFT, handR: FIST },
    props: [SUPPORT],
  },

  Crossover_Reverse_Lunge: {
    camera: { azimuth: -45, elevation: 8 },
    // Standing, then one foot stepped back into a lunge, the chest turned across the front leg.
    start: { arm: { flex: 60, abduct: -18, bend: 30 }, hand: SOFT },
    end: {
      root: { offset: [0, -0.36, 0] },
      spine: { twist: 35 },
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.11, -0.6], pole: [0, 0, 1], foot: -45 },
      arm: { flex: 60, abduct: -18, bend: 30 },
      hand: SOFT,
    },
  },

  Dancers_Stretch: {
    camera: { azimuth: -20, elevation: 18 },
    // Sitting, one knee bent and crossed over the straight leg, the opposite elbow against it, then turning toward the bent knee.
    start: {
      root: { offset: [0, -0.75, 0] },
      leg: { ik: [-0.12, 0.076, 0.35], pole: [1, 1, 0], foot: 0 },
      legR: { flex: 90, foot: 10 },
      arm: { ik: [0.2, 0.015, -0.2], pole: [0, 0, -1] },
      armR: { ik: [0.02, 0.42, 0.25], pole: [1, -1, 0] },
      hand: FLAT,
      handR: SOFT,
    },
    end: {
      root: { offset: [0, -0.75, 0] },
      spine: { twist: 40, neck: 5 },
      leg: { ik: [-0.12, 0.076, 0.35], pole: [1, 1, 0], foot: 0 },
      legR: { flex: 90, foot: 10 },
      arm: { ik: [0.2, 0.015, -0.25], pole: [0, 0, -1] },
      armR: { ik: [0.02, 0.42, 0.25], pole: [1, -1, 0] },
      hand: FLAT,
      handR: SOFT,
    },
  },

  Dynamic_Back_Stretch: {
    camera: { azimuth: -70, elevation: 6 },
    // Standing, the straight arms swung up in front until they are overhead.
    start: { arm: { flex: 20, abduct: 4 }, hand: SOFT },
    end: { arm: { flex: 175, abduct: 6 }, hand: SOFT },
  },

  Dynamic_Chest_Stretch: {
    camera: { azimuth: -40, elevation: 15 },
    // Standing, the straight arms together in front, then swung back as far as they go.
    start: { arm: { flex: 88, abduct: -8 }, hand: { curl: 0.2, pronate: 90 } },
    end: { arm: { abduct: 85, flex: -25 }, hand: { curl: 0.2, pronate: 90 } },
  },

  'wger-1387': {
    camera: { azimuth: -75, elevation: 6 },
    // Hamstring kicks: one arm out in front, the straight leg swung up toward it.
    start: { leg: { flex: -10, foot: 0 }, legR: { foot: 0 }, arm: HANG, armR: { flex: 90 }, hand: SOFT },
    end: { leg: { flex: 85, foot: 20 }, legR: { foot: 0 }, arm: { flex: -20 }, armR: { flex: 90 }, hand: SOFT },
  },

  'wger-1846': {
    camera: { azimuth: -20, elevation: 10 },
    // Horse stance: the feet wide and turned out, sinking into a deep, wide squat.
    start: { leg: { ik: [0.36, 0.076, 0], pole: [1, 0, 0.6], twist: 35, foot: 0 }, arm: { flex: 70, abduct: -8, bend: 20 }, hand: SOFT },
    end: { root: { offset: [0, -0.42, 0] }, leg: { ik: [0.36, 0.076, 0], pole: [1, 0, 0.6], twist: 35, foot: 0 }, arm: { flex: 70, abduct: -8, bend: 20 }, hand: SOFT },
  },

  Hug_A_Ball: {
    camera: { azimuth: -45, elevation: 12 },
    // Straddling an exercise ball, then the hips lowered toward the floor, the arms hugging the ball.
    start: { leg: { ik: [0.36, 0.076, -0.05], pole: [1, 0, 0.6], twist: 30, foot: 0 }, arm: { ik: [0.3, 0.75, 0.3], pole: [1, 0, -0.3] }, hand: SOFT },
    end: {
      root: { pitch: 35, offset: [0, -0.5, -0.12] },
      spine: { chest: 15 },
      leg: { ik: [0.36, 0.076, -0.05], pole: [1, 0, 0.6], twist: 30, foot: 0 },
      arm: { ik: [0.26, 0.45, 0.42], pole: [1, 0.3, 0] },
      hand: SOFT,
    },
    props: [{ kind: 'ball', radius: 0.28, at: [0, 0.28, 0.32], look: 'step' }],
  },

  Iron_Crosses_stretch: {
    camera: { azimuth: -40, elevation: 45 },
    // Face down, the arms out wide, then one knee bent and the leg brought across behind toward the opposite hand.
    start: { ...PRONE, arm: { abduct: 85 }, hand: FLAT },
    end: { ...PRONE, leg: { flex: -25, abduct: -45, bend: 80, foot: -30 }, legR: { foot: -60 }, arm: { abduct: 85 }, hand: FLAT },
  },

  'Leg-Up_Hamstring_Stretch': {
    camera: { azimuth: -75, elevation: 12 },
    // On the back, one foot flat, the other leg raised and then straightened until the sole faces the ceiling.
    start: { ...HOOK_LYING, leg: { flex: 70, bend: 40, foot: 0 }, legR: HOOK_LYING.leg },
    end: { ...HOOK_LYING, leg: { flex: 88, foot: 20 }, legR: HOOK_LYING.leg },
  },

  Looking_At_Ceiling: {
    camera: { azimuth: -80, elevation: 8 },
    // Kneeling upright, then the hands reaching back to the heels, the hips pushed forward and the head back.
    start: { root: { offset: [0, -0.4, 0] }, leg: { bend: 90, foot: -80 }, arm: HANG, hand: SOFT },
    end: {
      root: { pitch: -20, offset: [0, -0.4, 0.04] },
      spine: { lumbar: -25, chest: -25, neck: -30 },
      leg: { flex: -20, bend: 90, foot: -80 },
      arm: { ik: [0.13, 0.13, -0.38], pole: [1, 0, 0] },
      hand: SOFT,
    },
  },

  Pelvic_Tilt_Into_Bridge: {
    camera: { azimuth: -70, elevation: 14 },
    // On the back, the knees bent, then the hips lifted into a bridge.
    start: { ...HOOK_LYING, leg: { ik: [0.11, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 } },
    end: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.11, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { flex: -24 },
      hand: SOFT,
    },
  },

  'wger-2488': {
    camera: { azimuth: -75, elevation: 10 },
    // Posterior pelvic tilt: on the back, the knees bent, then the lower back flattened into the floor by tilting the pelvis.
    start: { ...HOOK_LYING, spine: { lumbar: -8 } },
    end: { ...HOOK_LYING, root: { pitch: -98, offset: [0, -0.742, 0] }, spine: { lumbar: 6 } },
  },

  'wger-1215': {
    camera: { azimuth: -55, elevation: 30 },
    // Reverse snow angel: face down, the arms reaching forward just off the floor, then swept round to the sides.
    start: { ...PRONE, spine: { chest: -8, neck: -10 }, arm: { flex: 175, abduct: 20 }, hand: { curl: 0.2, pronate: 170 } },
    end: { ...PRONE, spine: { chest: -8, neck: -10 }, arm: { flex: -15, abduct: 15 }, hand: { curl: 0.2, pronate: 90 } },
  },

  Seated_Calf_Stretch: {
    camera: { azimuth: -60, elevation: 12 },
    // Sitting, one knee up, the other leg straight with a band round the foot, the toes pulled back.
    start: { ...KNEES_UP_SIT, leg: { flex: 90, foot: 5 }, arm: { ik: [0.12, 0.35, 0.45], pole: [1, -0.5, -0.5] }, hand: FIST },
    end: {
      ...KNEES_UP_SIT,
      root: { pitch: 15, offset: [0, -0.75, 0] },
      leg: { flex: 105, foot: 25 },
      arm: { ik: [0.12, 0.33, 0.55], pole: [1, -0.5, -0.5] },
      hand: FIST,
    },
    props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
  },

  'wger-1810': {
    camera: { azimuth: -75, elevation: 10 },
    // Sphinx: face down, then up on the forearms, the elbows under the shoulders and the chest lifted.
    start: PRONE,
    end: {
      root: { pitch: 90, offset: [0, -0.74, 0] },
      spine: { lumbar: -18, chest: -12, neck: -10 },
      leg: { foot: -60 },
      arm: { ik: [0.17, 0.01, 0.62], pole: [0.3, -1, -0.5] },
      hand: FLAT,
    },
  },

  Split_Squats: {
    camera: { azimuth: -75, elevation: 6 },
    // From standing, jumping into a split stance with the knees bent, ready to switch legs.
    start: { arm: { flex: 10, bend: 40 }, hand: { curl: 0.5 } },
    end: {
      root: { offset: [0, -0.3, 0] },
      leg: { ik: [0.1, 0.076, 0.38], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.11, -0.48], pole: [0, 0, 1], foot: -45 },
      arm: { flex: -30, bend: 60 },
      armR: { flex: 40, bend: 60 },
      hand: { curl: 0.5 },
    },
  },

  'wger-2528': {
    camera: { azimuth: -15, elevation: 15 },
    // Squat sky reach: deep in a squat, one hand holding the opposite ankle, the other arm turned up toward the ceiling.
    start: { ...DEEP_SQUAT, arm: { flex: 50, abduct: -20, bend: 130 }, armR: { ik: [-0.17, 0.12, 0.08], pole: [1, 0, 0] }, hand: SOFT },
    end: { ...DEEP_SQUAT, spine: { twist: 45, chest: -5 }, arm: { abduct: 150, flex: 20 }, armR: { ik: [-0.17, 0.12, 0.08], pole: [1, 0, 0] }, hand: SOFT },
  },

  Standing_Pelvic_Tilt: {
    camera: { azimuth: -80, elevation: 6 },
    // Standing, the knees soft, then the tailbone tucked under and held.
    start: { root: { pitch: 6, offset: [0, -0.02, 0] }, leg: { ik: 'stand', pole: [0, 0, 1] }, arm: ON_HIPS, hand: SOFT },
    end: { root: { pitch: -12, offset: [0, -0.04, 0.02] }, leg: { ik: 'stand', pole: [0, 0, 1] }, arm: ON_HIPS, hand: SOFT },
  },

  'wger-1962': {
    camera: { azimuth: -25, elevation: 6 },
    // Step jack: the feet together and arms down, then one foot stepped out wide as both arms swing up overhead.
    start: { arm: HANG, hand: SOFT },
    end: { leg: { foot: 0 }, legR: { abduct: 22, foot: 0 }, arm: { abduct: 160 }, hand: SOFT },
  },

  'wger-1426': {
    camera: { azimuth: -10, elevation: 8 },
    // Standing side crunch: the hands behind the head, then bending down to one side.
    start: { leg: { abduct: 6, foot: 0 }, arm: HANDS_BEHIND_HEAD, hand: SOFT },
    end: { leg: { abduct: 6, foot: 0 }, spine: { side: 30 }, arm: HANDS_BEHIND_HEAD, hand: SOFT },
  },

  'wger-716': {
    camera: { azimuth: -35, elevation: 8 },
    // Wall slides: back against a wall, the upper arms out and the forearms up, then slid up overhead.
    start: { arm: { abduct: 88, bend: 90, twist: 90 }, hand: SOFT },
    end: { arm: { abduct: 160, bend: 20, twist: 90 }, hand: SOFT },
    props: [{ kind: 'box', min: [-0.8, 0, -0.26], max: [0.8, 2.2, -0.18], look: 'step', fit: 'behind' }],
  },

  Worlds_Greatest_Stretch: {
    camera: { azimuth: -30, elevation: 15 },
    // In a low lunge with both hands down inside the front foot, then the inside arm turned up to the ceiling.
    start: LOW_LUNGE,
    end: { ...LOW_LUNGE, spine: { twist: 50, chest: -5 }, arm: { abduct: 165 }, hand: SOFT, handR: FLAT },
  },

  'wger-1244': {
    camera: { azimuth: -80, elevation: 10 },
    // Cat-cow: on all fours, the back rounded up, then dropped and arched with the head up.
    start: { ...ALL_FOURS, spine: { lumbar: 15, chest: 22, neck: 20 } },
    end: { ...ALL_FOURS, spine: { lumbar: -18, chest: -18, neck: -25 } },
  },

  Sit_Squats: {
    camera: { azimuth: -55, elevation: 8 },
    // Standing, then sitting back part of the way down and straight back up.
    start: { leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 }, arm: { flex: 85 }, hand: SOFT },
    end: {
      root: { pitch: 25, offset: [0, -0.3, -0.12] },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 12 },
      arm: { flex: 85 },
      hand: SOFT,
    },
  },

  The_Straddle: {
    camera: { azimuth: -30, elevation: 20 },
    // Sitting with the legs straight in a V, the hands on the floor, then leaning forward as far as possible.
    start: { root: { offset: [0, -0.75, 0] }, leg: { flex: 90, abduct: 32, foot: 15 }, arm: { ik: [0.15, 0.015, 0.3], pole: [0.3, 0, -1] }, hand: FLAT },
    end: {
      root: { pitch: 15, offset: [0, -0.75, 0] },
      spine: { lumbar: 20, chest: 25, neck: -10 },
      leg: { flex: 105, abduct: 32, foot: 15 },
      arm: { ik: [0.2, 0.015, 0.7], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
  },

  Groiners: {
    camera: { azimuth: -40, elevation: 12 },
    // From a push-up position, both feet jumped forward to land wide, beside the hands.
    start: PLANK_TOP,
    end: {
      root: { pitch: 45, offset: [0, -0.55, -0.05] },
      spine: { chest: 10, neck: -25 },
      leg: { ik: [0.34, 0.076, 0.2], pole: [1, 0, 0.6], twist: 30, foot: 0 },
      arm: { ik: [0.17, 0.015, 0.42], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
  },

  'wger-1201': {
    camera: { azimuth: -25, elevation: 8 },
    // Dragon squat: standing, then one foot crossed far behind the other and both knees bent low.
    start: { arm: { flex: 30, bend: 60 }, hand: { curl: 0.5 } },
    end: {
      root: { pitch: 12, offset: [0, -0.36, 0] },
      leg: { ik: [0.12, 0.076, 0.15], pole: [0.2, 0, 1], foot: 0 },
      legR: { ik: [-0.18, 0.1, -0.4], pole: [0, 0, 1], foot: -45 },
      arm: { flex: 45, bend: 60 },
      hand: { curl: 0.5 },
    },
  },

  // Batch 47: cardio machines, medicine-ball throws, ropes.
  Walking_Treadmill: {
    camera: { azimuth: -75, elevation: 8 },
    // Walking on a treadmill: one heel reaching forward, then the other.
    start: ON_DECK(WALK[0]),
    end: ON_DECK(WALK[1]),
    props: TREADMILL,
  },

  Jogging_Treadmill: {
    camera: { azimuth: -75, elevation: 8 },
    // Jogging on a treadmill, the arms bent and swinging.
    start: ON_DECK(JOG[0]),
    end: ON_DECK(JOG[1]),
    props: TREADMILL,
  },

  Running_Treadmill: {
    camera: { azimuth: -75, elevation: 8 },
    // Running on a treadmill: a long stride, the knee driving up and the arms pumping.
    start: ON_DECK(RUN[0]),
    end: ON_DECK(RUN[1]),
    props: TREADMILL,
  },

  Trail_Running_Walking: {
    camera: { azimuth: -75, elevation: 8 },
    // Running outdoors: a long stride, the knee driving up and the arms pumping.
    start: JOG[0],
    end: RUN[1],
  },

  Bicycling_Stationary: {
    camera: { azimuth: -70, elevation: 10 },
    // On an exercise bike, leaning to the bars: one pedal pushed down and the other brought round.
    start: bike(PEDAL_UP, PEDAL_DOWN),
    end: bike(PEDAL_DOWN, PEDAL_UP),
    props: BIKE,
  },

  'wger-177': {
    camera: { azimuth: -70, elevation: 10 },
    // Cycling: one pedal pushed down and the other brought round.
    start: bike(PEDAL_UP, PEDAL_DOWN),
    end: bike(PEDAL_DOWN, PEDAL_UP),
    props: BIKE,
  },

  Bicycling: {
    camera: { azimuth: -70, elevation: 10 },
    // Cycling: one pedal pushed down and the other brought round.
    start: bike(PEDAL_UP, PEDAL_DOWN),
    end: bike(PEDAL_DOWN, PEDAL_UP),
    props: BIKE,
  },

  Recumbent_Bike: {
    camera: { azimuth: -70, elevation: 10 },
    // Sitting back on a recumbent bike, the pedals out in front: one leg pushed out straight and the other drawn in.
    start: recumbent([0.15, 0.6, 0.42], [0.15, 0.6, 0.74]),
    end: recumbent([0.15, 0.6, 0.74], [0.15, 0.6, 0.42]),
    props: RECUMBENT,
  },

  Elliptical_Trainer: {
    camera: { azimuth: -70, elevation: 8 },
    // Standing on an elliptical's pedals, holding its handles: one foot forward and high, then the other.
    start: {
      root: { offset: [0, 0.2, 0] },
      ground: false,
      leg: { ik: [0.12, 0.4, 0.25], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.32, -0.22], pole: [0, 0, 1], foot: -20 },
      arm: { ik: [0.28, 1.15, 0.42], pole: [0.5, -1, -0.3] },
      armR: { ik: [0.28, 1.05, 0.3], pole: [0.5, -1, -0.3] },
      hand: NEUTRAL,
      props: [
        { kind: 'box', min: [0.03, 0.29, 0.12], max: [0.21, 0.32, 0.42], look: 'frame' },
        { kind: 'box', min: [-0.21, 0.21, -0.36], max: [-0.03, 0.24, -0.06], look: 'frame' },
      ],
    },
    end: {
      root: { offset: [0, 0.2, 0] },
      ground: false,
      leg: { ik: [0.12, 0.32, -0.22], pole: [0, 0, 1], foot: -20 },
      legR: { ik: [0.12, 0.4, 0.25], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.28, 1.05, 0.3], pole: [0.5, -1, -0.3] },
      armR: { ik: [0.28, 1.15, 0.42], pole: [0.5, -1, -0.3] },
      hand: NEUTRAL,
      props: [
        { kind: 'box', min: [0.03, 0.21, -0.36], max: [0.21, 0.24, -0.06], look: 'frame' },
        { kind: 'box', min: [-0.21, 0.29, 0.12], max: [-0.03, 0.32, 0.42], look: 'frame' },
      ],
    },
    props: [
      { kind: 'box', min: [-0.3, 0, -0.7], max: [0.3, 0.06, 0.8], look: 'frame' },
      { kind: 'box', min: [-0.15, 0.06, 0.6], max: [0.15, 0.6, 0.8], look: 'frame' },
      { kind: 'post', from: [0.3, 0.6, 0.65], to: [0.3, 1.2, 0.4], radius: 0.02 },
      { kind: 'post', from: [-0.3, 0.6, 0.65], to: [-0.3, 1.2, 0.4], radius: 0.02 },
    ],
  },

  Stairmaster: {
    camera: { azimuth: -70, elevation: 8 },
    // Holding the rails, one foot stepped up onto the next stair, then the body driven up onto it.
    start: {
      leg: { ik: [0.1, 0.3, 0.32], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.05], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.3, 1.0, 0.2], pole: [0.5, -1, -0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, 0.2, 0.22] },
      ground: false,
      leg: { ik: [0.1, 0.3, 0.32], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.25, 0.0], pole: [0, 0, 1], foot: -30 },
      arm: { ik: [0.3, 1.0, 0.3], pole: [0.5, -1, -0.3] },
      hand: NEUTRAL,
    },
    props: STAIRS,
  },

  Step_Mill: {
    camera: { azimuth: -70, elevation: 8 },
    // Climbing a revolving staircase, holding the rails: one foot up a stair, then the body driven up onto it.
    start: {
      leg: { ik: [0.1, 0.3, 0.32], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.05], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.3, 1.0, 0.2], pole: [0.5, -1, -0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, 0.2, 0.22] },
      ground: false,
      leg: { ik: [0.1, 0.3, 0.32], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.25, 0.0], pole: [0, 0, 1], foot: -30 },
      arm: { ik: [0.3, 1.0, 0.3], pole: [0.5, -1, -0.3] },
      hand: NEUTRAL,
    },
    props: STAIRS,
  },

  'wger-1548': {
    camera: { azimuth: -70, elevation: 8 },
    // Stair master: one foot stepped up onto the next stair, then the body driven up onto it.
    start: {
      leg: { ik: [0.1, 0.3, 0.32], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.05], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.3, 1.0, 0.2], pole: [0.5, -1, -0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, 0.2, 0.22] },
      ground: false,
      leg: { ik: [0.1, 0.3, 0.32], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.25, 0.0], pole: [0, 0, 1], foot: -30 },
      arm: { ik: [0.3, 1.0, 0.3], pole: [0.5, -1, -0.3] },
      hand: NEUTRAL,
    },
    props: STAIRS,
  },

  Rowing_Stationary: {
    camera: { azimuth: -72, elevation: 10 },
    // On a rowing machine: from the catch, the knees up and the arms forward, driven back to the finish, the legs straight and the handle at the ribs.
    start: {
      root: { pitch: 25, offset: [0, -0.45, 0.2] },
      ground: false,
      leg: { ik: [0.12, 0.4, 0.62], pole: [0.1, 1, 0], foot: 40 },
      arm: { ik: [0.2, 0.55, 0.78], pole: [0.3, -1, 0] },
      hand: OVERHAND,
      props: [ROWER_SEAT(0.2)],
    },
    end: {
      root: { pitch: -20, offset: [0, -0.45, -0.12] },
      ground: false,
      leg: { ik: [0.12, 0.4, 0.62], pole: [0.1, 1, 0], foot: 40 },
      arm: { ik: [0.2, 0.62, 0.08], pole: [0.3, -0.4, -1] },
      hand: OVERHAND,
      props: [ROWER_SEAT(-0.12)],
    },
    props: ROWER,
  },

  'wger-1526': {
    camera: { azimuth: -70, elevation: 8 },
    // Ski machine: the handles high in front, then pulled down and back past the hips, hinging forward with the knees bent.
    start: { arm: { ik: [0.22, 1.85, 0.4], pole: [0.5, -1, 0] }, hand: NEUTRAL },
    end: {
      root: { pitch: 45, offset: [0, -0.12, -0.15] },
      spine: { neck: -20 },
      leg: { ik: 'stand', pole: [0.3, 0, 1] },
      arm: { ik: [0.24, 0.75, -0.05], pole: [0.5, 0, -1] },
      hand: NEUTRAL,
    },
    props: [
      { kind: 'post', from: [0, 0, 0.62], to: [0, 2.3, 0.62], radius: 0.06 },
      { kind: 'cable', from: [0.22, 2.3, 0.55], side: 'L' },
      { kind: 'cable', from: [-0.22, 2.3, 0.55], side: 'R' },
    ],
  },

  Battling_Ropes: {
    camera: { azimuth: -60, elevation: 10 },
    // In a half squat holding the ends of two heavy ropes, the arms whipped up and then slammed down.
    start: { ...ROPE_STANCE, arm: { ik: { from: 'shoulder', offset: [0, 0.05, 0.42] }, pole: [0.5, -1, 0] } },
    end: { ...ROPE_STANCE, arm: { ik: { from: 'shoulder', offset: [0, -0.45, 0.35] }, pole: [0.5, -1, 0] } },
    props: ROPES,
  },

  'wger-1524': {
    camera: { azimuth: -60, elevation: 10 },
    // Battle ropes: in a half squat, the ropes' ends whipped up and then slammed down.
    start: { ...ROPE_STANCE, arm: { ik: { from: 'shoulder', offset: [0, 0.05, 0.42] }, pole: [0.5, -1, 0] } },
    end: { ...ROPE_STANCE, arm: { ik: { from: 'shoulder', offset: [0, -0.45, 0.35] }, pole: [0.5, -1, 0] } },
    props: ROPES,
  },

  Rope_Jumping: {
    camera: { azimuth: -60, elevation: 6 },
    // Turning a skipping rope: the rope over the head, then hopping over it as it passes under the feet.
    start: { arm: SKIP_ARM, hand: FIST, props: [{ kind: 'band', from: 'L', to: [0, 2.0, -0.15], radius: 0.006 }, { kind: 'band', from: 'R', to: [0, 2.0, -0.15], radius: 0.006 }] },
    end: {
      root: { offset: [0, 0.08, 0] },
      ground: false,
      leg: { foot: -35 },
      arm: SKIP_ARM,
      hand: FIST,
      props: [{ kind: 'band', from: 'L', to: [0, 0.0, 0.08], radius: 0.006 }, { kind: 'band', from: 'R', to: [0, 0.0, 0.08], radius: 0.006 }],
    },
  },

  'wger-595': {
    camera: { azimuth: -60, elevation: 6 },
    // Skipping: the rope over the head, then a small hop on the toes as it passes under the feet.
    start: { arm: SKIP_ARM, hand: FIST, props: [{ kind: 'band', from: 'L', to: [0, 2.0, -0.15], radius: 0.006 }, { kind: 'band', from: 'R', to: [0, 2.0, -0.15], radius: 0.006 }] },
    end: {
      root: { offset: [0, 0.08, 0] },
      ground: false,
      leg: { foot: -35 },
      arm: SKIP_ARM,
      hand: FIST,
      props: [{ kind: 'band', from: 'L', to: [0, 0.0, 0.08], radius: 0.006 }, { kind: 'band', from: 'R', to: [0, 0.0, 0.08], radius: 0.006 }],
    },
  },

  Rope_Climb: {
    camera: { azimuth: -70, elevation: 6 },
    // Climbing a hanging rope hand over hand, the legs bent below.
    start: {
      root: { offset: [0, 0.35, 0] },
      ground: false,
      leg: { flex: 40, bend: 60, foot: -30 },
      arm: { ik: [0.03, 2.05, 0.18], pole: [0.8, -1, 0.2] },
      armR: { ik: [-0.03, 1.72, 0.18], pole: [0.8, -1, 0.2] },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, 0.6, 0] },
      ground: false,
      leg: { flex: 40, bend: 60, foot: -30 },
      arm: { ik: [0.03, 1.97, 0.18], pole: [0.8, -1, 0.2] },
      armR: { ik: [-0.03, 2.3, 0.18], pole: [0.8, -1, 0.2] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'post', from: [0, 0, 0.18], to: [0, 3.0, 0.18], radius: 0.02, held: true }],
  },

  Chest_Push_single_response: {
    camera: { azimuth: -70, elevation: 8 },
    // Kneeling with a medicine ball at the chest, then falling forward and pushing it out hard.
    start: { ...KNEELING, arm: BALL_AT_CHEST, hand: BALL_HANDS },
    end: { root: { pitch: 40, offset: [0, -0.45, 0.05] }, leg: { flex: 40, bend: 90, foot: -80 }, arm: BALL_PUSHED, hand: BALL_HANDS },
    props: [MED_BALL],
  },

  Chest_Push_multiple_response: {
    camera: { azimuth: -70, elevation: 8 },
    // Kneeling with a medicine ball at the chest, then falling forward and pushing it out, again and again.
    start: { ...KNEELING, arm: BALL_AT_CHEST, hand: BALL_HANDS },
    end: { root: { pitch: 40, offset: [0, -0.45, 0.05] }, leg: { flex: 40, bend: 90, foot: -80 }, arm: BALL_PUSHED, hand: BALL_HANDS },
    props: [MED_BALL],
  },

  Chest_Push_from_3_point_stance: {
    camera: { azimuth: -70, elevation: 8 },
    // Crouched low with a medicine ball at the chest, then driving forward off the legs and pushing it out.
    start: { root: { pitch: 50, offset: [0, -0.3, -0.1] }, spine: { neck: -20 }, leg: { ik: 'stand', pole: [0.3, 0, 1] }, arm: BALL_AT_CHEST, hand: BALL_HANDS },
    end: {
      root: { pitch: 30, offset: [0, -0.12, 0.2] },
      spine: { neck: -15 },
      leg: { ik: [0.12, 0.076, 0.45], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.11, -0.35], pole: [0, 0, 1], foot: -45 },
      arm: BALL_PUSHED,
      hand: BALL_HANDS,
    },
    props: [MED_BALL],
  },

  Chest_Push_with_Run_Release: {
    camera: { azimuth: -70, elevation: 8 },
    // From a crouch with a medicine ball at the chest, pushing it out and running after it.
    start: { root: { pitch: 50, offset: [0, -0.3, -0.1] }, spine: { neck: -20 }, leg: { ik: 'stand', pole: [0.3, 0, 1] }, arm: BALL_AT_CHEST, hand: BALL_HANDS },
    end: { ...RUN[0], root: { pitch: 25 }, arm: BALL_PUSHED, armR: BALL_PUSHED, hand: BALL_HANDS },
    props: [MED_BALL],
  },

  'Standing_Two-Arm_Overhead_Throw': {
    camera: { azimuth: -75, elevation: 8 },
    // A medicine ball taken back behind the head, then thrown forward overhead with both arms.
    start: { spine: { chest: -10 }, arm: { flex: 165, abduct: 6, bend: 70 }, hand: BALL_HANDS },
    end: {
      root: { pitch: 12 },
      leg: { ik: [0.1, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.09, -0.25], pole: [0, 0, 1], foot: -25 },
      arm: { flex: 120, abduct: 6 },
      hand: BALL_HANDS,
    },
    props: [MED_BALL],
  },

  Catch_and_Overhead_Throw: {
    camera: { azimuth: -75, elevation: 8 },
    // A medicine ball caught overhead and drawn back behind the head, then thrown forward again.
    start: { spine: { chest: -10 }, arm: { flex: 165, abduct: 6, bend: 70 }, hand: BALL_HANDS },
    end: { root: { pitch: 10 }, arm: { flex: 125, abduct: 6 }, hand: BALL_HANDS },
    props: [MED_BALL],
  },

  Supine_Chest_Throw: {
    camera: { azimuth: -70, elevation: 14 },
    // Lying on the back, a medicine ball at the chest, then pushed straight up and released.
    start: { ...HOOK_LYING, arm: { ik: { from: 'shoulder', offset: [-0.05, 0.15, 0.12] }, pole: [1, 0, 0.5] }, hand: BALL_HANDS },
    end: { ...HOOK_LYING, arm: { ik: { from: 'shoulder', offset: [-0.05, 0.58, 0.08] }, pole: [1, 0, 0.5] }, hand: BALL_HANDS },
    props: [MED_BALL],
  },

  'Supine_Two-Arm_Overhead_Throw': {
    camera: { azimuth: -70, elevation: 14 },
    // Lying with a medicine ball overhead, then sitting up and throwing it forward.
    start: { ...HOOK_LYING, arm: { flex: 165, abduct: 6 }, hand: BALL_HANDS },
    end: { ...HOOK_LYING, root: { pitch: -40, offset: [0, -0.75, 0] }, spine: { chest: 10 }, arm: { flex: 100, abduct: 6 }, hand: BALL_HANDS },
    props: [MED_BALL],
  },

  Backward_Medicine_Ball_Throw: {
    camera: { azimuth: -75, elevation: 8 },
    // Squatting with a medicine ball low between the legs, then exploding up and throwing it back overhead.
    start: {
      root: { pitch: 45, offset: [0, -0.35, -0.12] },
      spine: { neck: -20 },
      leg: { ik: [0.17, 0.076, 0], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { ik: [0.1, 0.4, 0.12], pole: [0.3, 0, -1] },
      hand: BALL_HANDS,
    },
    end: { spine: { chest: -15, neck: -15 }, leg: { foot: -30 }, arm: { flex: 190, abduct: 6 }, hand: BALL_HANDS },
    props: [MED_BALL],
  },

  Medicine_Ball_Scoop_Throw: {
    camera: { azimuth: -40, elevation: 8 },
    // Squatting with a medicine ball low by one hip, then turning and driving up to throw it high across.
    start: {
      root: { pitch: 35, offset: [0, -0.3, -0.1] },
      spine: { twist: -40, neck: -10 },
      leg: { ik: [0.18, 0.076, 0], pole: [0.5, 0, 1], foot: 0, twist: 10 },
      arm: { flex: 20, abduct: -10, bend: 10 },
      hand: BALL_HANDS,
    },
    end: { spine: { twist: 25 }, leg: { foot: -20 }, arm: { flex: 150, abduct: -6 }, hand: BALL_HANDS },
    props: [MED_BALL],
  },

  // Batch 48: kettlebells, dumbbells, cables and bands.
  Kettlebell_Pass_Between_The_Legs: {
    camera: { azimuth: -40, elevation: 12 },
    // Bent over in a wide stance, the kettlebell passed from one hand to the other between the legs.
    start: { ...WIDE_HINGE, arm: { ik: [0.02, 0.38, -0.05], pole: [0.5, 0, -1] }, armR: HANG, hand: FIST, handR: SOFT },
    end: { ...WIDE_HINGE, arm: { ik: [0.32, 0.38, 0.12], pole: [0.5, 0, -1] }, armR: HANG, hand: FIST, handR: SOFT },
    props: [{ kind: 'kettlebell', side: 'L', hang: true }],
  },

  Kettlebell_Figure_8: {
    camera: { azimuth: -40, elevation: 12 },
    // Bent over in a wide stance, the kettlebell passed between the legs and round the outside of one leg in a figure 8.
    start: { ...WIDE_HINGE, arm: { ik: [0.02, 0.38, -0.08], pole: [0.5, 0, -1] }, armR: HANG, hand: FIST, handR: SOFT },
    end: { ...WIDE_HINGE, arm: { ik: [0.38, 0.4, 0.05], pole: [0.5, 0, -1] }, armR: HANG, hand: FIST, handR: SOFT },
    props: [{ kind: 'kettlebell', side: 'L', hang: true }],
  },

  Kettlebell_Halo: {
    camera: { azimuth: -40, elevation: 8 },
    // A kettlebell held upside down by the horns at the chest, then circled round the head.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.13, -0.05, 0.22] }, pole: [1, -1, 0] }, hand: { curl: 1, pronate: 90 } },
    end: { arm: { ik: { from: 'head', offset: [0.06, 0.02, -0.16] }, pole: [1, 0.2, 0.5] }, hand: { curl: 1, pronate: 90 } },
    props: [{ kind: 'kettlebell' }],
  },

  Kettlebell_Halo_With_Overhead_Extension: {
    camera: { azimuth: -40, elevation: 8 },
    // A kettlebell circled round the head, then pressed straight up overhead.
    start: { arm: { ik: { from: 'head', offset: [0.06, 0.02, -0.16] }, pole: [1, 0.2, 0.5] }, hand: { curl: 1, pronate: 90 } },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.13, 0.58, 0.04] }, pole: [1, 0, 0] }, hand: { curl: 1, pronate: 90 } },
    props: [{ kind: 'kettlebell' }],
  },

  Kettlebell_Pirate_Ships: {
    camera: { azimuth: -30, elevation: 8 },
    // A wide stance, a kettlebell hanging in both hands, then swung up to head height to one side, the torso turning.
    start: { leg: { abduct: 10, foot: 0 }, arm: { flex: 8, abduct: -10 }, hand: FIST },
    end: { leg: { abduct: 10, foot: 0 }, spine: { twist: -40 }, arm: { flex: 100, abduct: -10 }, hand: FIST },
    props: [{ kind: 'kettlebell', hang: true }],
  },

  Lunge_Pass_Through: {
    camera: { azimuth: -55, elevation: 8 },
    // Standing with a kettlebell in one hand, then stepping into a lunge and passing it under the front thigh to the other hand.
    start: { arm: HANG, hand: SOFT, armR: HANG, handR: FIST, props: [{ kind: 'kettlebell', side: 'R', hang: true }] },
    end: {
      root: { offset: [0, -0.36, 0.05] },
      leg: { ik: [0.1, 0.076, 0.4], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.11, -0.5], pole: [0, 0, 1], foot: -45 },
      arm: { ik: [0.22, 0.25, 0.25], pole: [0.5, 0, -1] },
      armR: { ik: [-0.02, 0.25, 0.25], pole: [0.5, 0, -1] },
      hand: FIST,
      props: [{ kind: 'kettlebell', side: 'L', hang: true }],
    },
  },

  'wger-1642': {
    camera: { azimuth: -70, elevation: 14 },
    // Dumbbell hip thrust: on the back, the knees bent and a dumbbell across the hips, then the hips driven up.
    start: { ...HOOK_LYING, arm: { ik: { onHips: [0.0, 0.08, 0.15] }, pole: [0.5, 1, -0.2] }, hand: OVERHAND },
    end: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: { onHips: [0.0, 0.08, 0.15] }, pole: [0.5, 1, -0.2] },
      hand: OVERHAND,
    },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  'wger-1503': {
    camera: { azimuth: -55, elevation: 20 },
    // Dumbbell frog press: on the back, the soles together and the knees out, a dumbbell on the hips, then the hips lifted.
    start: { ...HOOK_LYING, leg: FROG_LEGS, arm: { ik: { onHips: [0.0, 0.08, 0.15] }, pole: [0.5, 1, -0.2] }, hand: OVERHAND },
    end: {
      root: { pitch: -110, offset: [0, -0.56, 0.02] },
      spine: { neck: 20, head: 6 },
      leg: FROG_LEGS,
      arm: { ik: { onHips: [0.0, 0.08, 0.15] }, pole: [0.5, 1, -0.2] },
      hand: OVERHAND,
    },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  'wger-1886': {
    camera: { azimuth: -40, elevation: 35 },
    // Supine hip abduction: lying flat, one straight leg lifted a little, then moved out to the side.
    start: { ...SUPINE, leg: { flex: 12, foot: 0 }, legR: { foot: 0 } },
    end: { ...SUPINE, leg: { flex: 12, abduct: 35, foot: 0 }, legR: { foot: 0 } },
  },

  'wger-1714': {
    camera: { azimuth: -60, elevation: 12 },
    // Pendulum: leaning forward with one hand on a chair, the other arm hanging with a dumbbell, swung gently in small circles.
    start: { ...BENT_ON_CHAIR, arm: { flex: 70, abduct: 4 } },
    end: { ...BENT_ON_CHAIR, arm: { flex: 85, abduct: 18 } },
    props: [...CHAIR_AHEAD, { kind: 'dumbbells', side: 'L' }],
  },

  Spell_Caster: {
    camera: { azimuth: -20, elevation: 8 },
    // A wide stance, dumbbells pulled down beside one hip, then swung across and up past the other shoulder.
    start: { leg: { abduct: 10, foot: 0 }, spine: { twist: -40 }, arm: { flex: 15, abduct: -15, bend: 20 }, hand: OVERHAND },
    end: { leg: { abduct: 10, foot: 0 }, spine: { twist: 40 }, arm: { flex: 125, abduct: -10 }, hand: OVERHAND },
    props: [{ kind: 'dumbbells' }],
  },

  Vertical_Swing: {
    camera: { azimuth: -70, elevation: 8 },
    // One dumbbell in both hands swung back between the legs, then driven up overhead as the hips snap forward.
    start: {
      root: { pitch: 60, offset: [0, -0.2, -0.2] },
      spine: { neck: -25 },
      leg: { ik: [0.17, 0.076, 0.02], pole: [0.4, 0, 1], foot: 0 },
      arm: { ik: [0.03, 0.55, -0.05], pole: [0.5, 0, -1] },
      hand: FIST,
    },
    end: { leg: { ik: [0.17, 0.076, 0.02], pole: [0.4, 0, 1], foot: 0 }, arm: { flex: 165, abduct: -4 }, hand: FIST },
    props: [{ kind: 'dumbbell' }],
  },

  'wger-1885': {
    camera: { azimuth: -60, elevation: 15 },
    // YTWL: hinged forward with a flat back, the arms raised overhead in a Y, then out to the sides in a T.
    start: { ...HINGE, arm: { flex: 165, abduct: 30 }, hand: { curl: 1, pronate: 90 } },
    end: { ...HINGE, arm: { abduct: 88, flex: 60 }, hand: { curl: 1, pronate: 170 } },
    props: [{ kind: 'dumbbells' }],
  },

  Hip_Extension_with_Bands: {
    camera: { azimuth: -78, elevation: 8 },
    // Facing a post and holding it, a band from low on the post to one ankle, the leg pushed straight back.
    start: { leg: { flex: 10, foot: 0 }, legR: { foot: 0 }, arm: HOLD_POST_AHEAD, hand: FIST },
    end: { leg: { flex: -32, foot: -10 }, legR: { foot: 0 }, arm: HOLD_POST_AHEAD, hand: FIST },
    props: [POST_AHEAD, { kind: 'band', from: [0.06, 0.2, 0.42], to: 'footL' }],
  },

  'One-Legged_Cable_Kickback': {
    camera: { azimuth: -78, elevation: 8 },
    // Facing a low pulley, holding the frame, a cuff on one ankle, the leg kicked straight back.
    start: { root: { pitch: 12 }, leg: { flex: 18, foot: 0 }, legR: { ik: 'stand', pole: [0, 0, 1] }, arm: HOLD_POST_AHEAD, hand: FIST },
    end: { root: { pitch: 18 }, leg: { flex: -28, foot: -10 }, legR: { ik: 'stand', pole: [0, 0, 1] }, arm: HOLD_POST_AHEAD, hand: FIST },
    props: [CABLE_TOWER, { kind: 'band', from: [0.06, 0.15, 0.45], to: 'footL', radius: 0.005 }],
  },

  'wger-1131': {
    camera: { azimuth: -78, elevation: 8 },
    // Cable glute extension: facing a low pulley, a cuff on one ankle, the straight leg pushed back and up.
    start: { root: { pitch: 12 }, leg: { flex: 18, foot: 0 }, legR: { ik: 'stand', pole: [0, 0, 1] }, arm: HOLD_POST_AHEAD, hand: FIST },
    end: { root: { pitch: 18 }, leg: { flex: -32, foot: -10 }, legR: { ik: 'stand', pole: [0, 0, 1] }, arm: HOLD_POST_AHEAD, hand: FIST },
    props: [CABLE_TOWER, { kind: 'band', from: [0.06, 0.15, 0.45], to: 'footL', radius: 0.005 }],
  },

  Cable_Hip_Adduction: {
    camera: { azimuth: -10, elevation: 10 },
    // Side-on to a low pulley, a cuff on the near ankle, the leg pulled in across in front of the other.
    start: { leg: { abduct: 28, foot: 0 }, legR: { foot: 0 }, arm: { abduct: 45 }, hand: SOFT },
    end: { leg: { abduct: -14, flex: 10, foot: 0 }, legR: { foot: 0 }, arm: { abduct: 45 }, hand: SOFT },
    props: [
      { kind: 'box', min: [0.85, 0, -0.07], max: [0.99, 2.1, 0.07], look: 'frame' },
      { kind: 'band', from: [0.84, 0.15, 0], to: 'footL', radius: 0.005 },
    ],
  },

  Hip_Flexion_with_Band: {
    camera: { azimuth: -78, elevation: 8 },
    // Facing away from a post, a band from low on it to one ankle, the knee driven up to hip height.
    start: { leg: { flex: -8, foot: 0 }, legR: { foot: 0 }, arm: HANG, hand: SOFT },
    end: { leg: { flex: 85, bend: 80, foot: -10 }, legR: { foot: 0 }, arm: HANG, hand: SOFT },
    props: [
      { kind: 'post', from: [0, 0, -0.5], to: [0, 1.4, -0.5], radius: 0.03 },
      { kind: 'band', from: [0.06, 0.2, -0.47], to: 'footL' },
    ],
  },

  Monster_Walk: {
    camera: { azimuth: -40, elevation: 10 },
    // Bands round the ankles, in a half squat, taking short steps forward with the feet kept wide.
    start: { ...BAND_WALK, leg: { ik: [0.2, 0.076, 0.05], pole: [0.4, 0, 1], foot: 0 }, legR: { ik: [0.2, 0.076, -0.1], pole: [0.4, 0, 1], foot: 0 } },
    end: { ...BAND_WALK, leg: { ik: [0.22, 0.076, 0.25], pole: [0.4, 0, 1], foot: 0 }, legR: { ik: [0.2, 0.076, -0.1], pole: [0.4, 0, 1], foot: 0 } },
    props: [{ kind: 'band', from: 'footL', to: 'footR', radius: 0.012 }],
  },

  Standing_Cable_Lift: {
    camera: { azimuth: -30, elevation: 8 },
    // Side-on to a low pulley, the handle low by the near knee, then lifted up and across past the far shoulder.
    start: { root: { pitch: 25, offset: [0, -0.1, -0.05] }, spine: { twist: 40 }, leg: { ik: 'stand', pole: [0.4, 0, 1] }, arm: { flex: 40, abduct: -10 }, hand: NEUTRAL },
    end: { spine: { twist: -40 }, arm: { flex: 135, abduct: -10 }, hand: NEUTRAL },
    props: [
      { kind: 'handle', length: 0.14 },
      { kind: 'cable', from: [0.9, 0.15, 0.1] },
      { kind: 'box', min: [0.95, 0, 0.03], max: [1.09, 2.2, 0.17], look: 'frame' },
    ],
  },

  Standing_Cable_Wood_Chop: {
    camera: { azimuth: -30, elevation: 8 },
    // Side-on to a high pulley, the handle up by the near shoulder, then chopped down and across to the far knee.
    start: { spine: { twist: 40 }, arm: { flex: 135, abduct: -10 }, hand: NEUTRAL },
    end: { root: { pitch: 25, offset: [0, -0.1, -0.05] }, spine: { twist: -40 }, leg: { ik: 'stand', pole: [0.4, 0, 1] }, arm: { flex: 40, abduct: -10 }, hand: NEUTRAL },
    props: [
      { kind: 'handle', length: 0.14 },
      { kind: 'cable', from: [0.9, 2.1, 0.1] },
      { kind: 'box', min: [0.95, 0, 0.03], max: [1.09, 2.2, 0.17], look: 'frame' },
    ],
  },

  // Batch 49: foam rolling and more stretches.
  'Calves-SMR': {
    camera: { azimuth: -70, elevation: 12 },
    // Sitting with the hands behind, the hips lifted and the calves on a foam roller, rolled from the knee down to the ankle.
    start: { ...ROLL_SIT, props: [ROLLER([0, 0.075, 0.42])] },
    end: { ...ROLL_SIT, root: { offset: [0, -0.64, -0.2] }, arm: { ik: [0.22, 0.015, -0.4], pole: [0, 0, -1] }, props: [ROLLER([0, 0.075, 0.42])] },
  },

  'Hamstring-SMR': {
    camera: { azimuth: -70, elevation: 12 },
    // Sitting with the hands behind and a foam roller under the backs of the thighs, rolled from the hips to the knees.
    start: { ...ROLL_SIT, root: { offset: [0, -0.64, 0] }, props: [ROLLER([0, 0.075, 0.15])] },
    end: { ...ROLL_SIT, root: { offset: [0, -0.64, -0.2] }, arm: { ik: [0.22, 0.015, -0.4], pole: [0, 0, -1] }, props: [ROLLER([0, 0.075, 0.15])] },
  },

  'Quadriceps-SMR': {
    camera: { azimuth: -75, elevation: 12 },
    // Face down on the forearms, a foam roller under the fronts of the thighs, rolled from the hips to above the knees.
    start: { ...FOREARM_PRONE, props: [ROLLER([0, 0.075, -0.15])] },
    end: { ...FOREARM_PRONE, root: { pitch: 82, offset: [0, -0.6, 0.2] }, arm: { ik: [0.13, 0.035, 0.95], pole: [0.2, -1, -0.3] }, props: [ROLLER([0, 0.075, -0.15])] },
  },

  'Lower_Back-SMR': {
    camera: { azimuth: -70, elevation: 14 },
    // On the back, the knees bent, a foam roller under the lower back, the arms crossed on the chest, rolled a little up and down.
    start: { ...ROLL_BACK, props: [ROLLER([0, 0.075, -0.18])] },
    end: { ...ROLL_BACK, root: { pitch: -84, offset: [0, -0.64, 0.08] }, props: [ROLLER([0, 0.075, -0.18])] },
  },

  'Rhomboids-SMR': {
    camera: { azimuth: -70, elevation: 14 },
    // On the back, the hips lifted, a foam roller under the upper back, the arms hugging the chest, rolled up and down.
    start: { ...ROLL_BACK, root: { pitch: -80, offset: [0, -0.6, 0.02] }, props: [ROLLER([0, 0.075, -0.4])] },
    end: { ...ROLL_BACK, root: { pitch: -78, offset: [0, -0.6, 0.12] }, props: [ROLLER([0, 0.075, -0.4])] },
  },

  Foam_Roller_Thoracic_Extension: {
    camera: { azimuth: -75, elevation: 12 },
    // On the back with a foam roller across the upper back, the hands behind the head, then arching back over it.
    start: { ...ROLL_BACK, root: { pitch: -80, offset: [0, -0.62, 0.02] }, arm: LYING_HANDS_UP, props: [ROLLER([0, 0.075, -0.38])] },
    end: { ...ROLL_BACK, root: { pitch: -80, offset: [0, -0.62, 0.02] }, spine: { chest: -25, neck: -15 }, arm: LYING_HANDS_UP, props: [ROLLER([0, 0.075, -0.38])] },
  },

  'Piriformis-SMR': {
    camera: { azimuth: -40, elevation: 15 },
    // Sitting on a foam roller, the hands behind, then one ankle crossed over the other knee and leaning into that hip.
    start: { ...ROLL_SEAT, leg: { ik: [0.13, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 } },
    end: { ...ROLL_SEAT, spine: { side: -10 }, leg: { ik: [-0.06, 0.42, 0.3], pole: [1, 0.8, 0.2], foot: 0 } },
    props: [ROLLER([0, 0.075, 0.0])],
  },

  'Anterior_Tibialis-SMR': {
    camera: { azimuth: -78, elevation: 12 },
    // On the hands and knees with the shins on a foam roller, rolled from below the knees to the ankles.
    start: { ...ALL_FOURS, root: { pitch: 80, offset: [0, -0.28, 0] }, leg: { flex: 80, bend: 95, foot: -60 }, props: [ROLLER([0, 0.075, -0.2])] },
    end: { ...ALL_FOURS, root: { pitch: 76, offset: [0, -0.28, -0.12] }, leg: { flex: 76, bend: 95, foot: -60 }, arm: { ik: [0.19, 0.004, 0.42], pole: [0.2, 0, -1] }, props: [ROLLER([0, 0.075, -0.2])] },
  },

  Seated_Glute: {
    camera: { azimuth: -40, elevation: 12 },
    // Sitting on a chair, one ankle across the other knee, then leaning forward over it.
    start: { ...CHAIR_SIT, leg: FIGURE_FOUR_CHAIR, legR: CHAIR_SIT.leg, arm: { ik: [0.12, 0.6, 0.3], pole: [1, -1, 0] }, hand: SOFT },
    end: { ...CHAIR_SIT, root: { pitch: 30, offset: [0, -0.322, 0.02] }, spine: { chest: 10 }, leg: FIGURE_FOUR_CHAIR, legR: CHAIR_SIT.leg, arm: { ik: [0.12, 0.6, 0.3], pole: [1, -1, 0] }, hand: SOFT },
    props: CHAIR,
  },

  'wger-1680': {
    camera: { azimuth: -40, elevation: 12 },
    // Seated figure four: sitting on a chair, one ankle across the other knee, then leaning forward.
    start: { ...CHAIR_SIT, leg: FIGURE_FOUR_CHAIR, legR: CHAIR_SIT.leg, arm: { ik: [0.12, 0.6, 0.3], pole: [1, -1, 0] }, hand: SOFT },
    end: { ...CHAIR_SIT, root: { pitch: 30, offset: [0, -0.322, 0.02] }, spine: { chest: 10 }, leg: FIGURE_FOUR_CHAIR, legR: CHAIR_SIT.leg, arm: { ik: [0.12, 0.6, 0.3], pole: [1, -1, 0] }, hand: SOFT },
    props: CHAIR,
  },

  Ankle_On_The_Knee: {
    camera: { azimuth: -45, elevation: 25 },
    // On the back, the knees bent, then one ankle crossed over the other knee and the knee let fall open.
    start: HOOK_LYING,
    end: { ...HOOK_LYING, leg: { ik: [-0.05, 0.42, 0.28], pole: [1, 0.6, 0.2], foot: 0 }, legR: HOOK_LYING.leg },
  },

  Lying_Bent_Leg_Groin: {
    camera: { azimuth: -30, elevation: 30 },
    // On the back, the knees bent, then one knee let fall out to the side, the sole against the other ankle.
    start: HOOK_LYING,
    end: { ...HOOK_LYING, leg: { ik: [0.04, 0.08, 0.38], pole: [1, 0.3, 0], foot: 0 }, legR: HOOK_LYING.leg },
  },

  Groin_and_Back_Stretch: {
    camera: { azimuth: -30, elevation: 20 },
    // Sitting with the soles together and the knees out, holding the feet, then leaning forward from the hips.
    start: BUTTERFLY,
    end: { ...BUTTERFLY, root: { pitch: 25, offset: [0, -0.75, 0] }, spine: { chest: 20, neck: 10 } },
  },

  Adductor_Groin: {
    camera: { azimuth: -30, elevation: 20 },
    // Sitting with the soles together and the knees out, the elbows pressing the knees down.
    start: BUTTERFLY,
    end: { ...BUTTERFLY, root: { pitch: 15, offset: [0, -0.75, 0] }, spine: { chest: 10 } },
  },

  'wger-2666': {
    camera: { azimuth: -72, elevation: 6 },
    // Step calf stretch: the balls of the feet on a step, holding a rail, the heels lowered below the step.
    start: { root: { offset: [0, 0.103, -0.052] }, ground: 'support', leg: { foot: 0 }, arm: { ik: [0.4, 1.06, 0.2], pole: [0.3, -1, -0.6] }, armR: HANG, hand: { curl: 0.6 } },
    end: { root: { offset: [0, 0.103, -0.052] }, ground: 'support', leg: { foot: 22 }, arm: { ik: [0.4, 1.06, 0.2], pole: [0.3, -1, -0.6] }, armR: HANG, hand: { curl: 0.6 } },
    props: [
      { kind: 'box', min: [-0.3, 0, -0.02], max: [0.3, 0.15, 0.42], look: 'step', support: true },
      { kind: 'post', from: [0.43, 0, 0.2], to: [0.43, 1.05, 0.2], radius: 0.022, held: true },
    ],
  },

  Standing_Soleus_And_Achilles_Stretch: {
    camera: { azimuth: -78, elevation: 6 },
    // Facing a wall with the hands on it, one foot back, then both knees bent with the back heel kept down.
    start: {
      root: { pitch: 8, offset: [0, -0.04, 0.1] },
      leg: { ik: [0.12, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.076, -0.15], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.22, 1.3, 0.725], pole: [0.5, -1, -0.5] },
      hand: { curl: 0, flex: -70 },
    },
    end: {
      root: { pitch: 5, offset: [0, -0.16, 0.1] },
      leg: { ik: [0.12, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.076, -0.15], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.22, 1.2, 0.725], pole: [0.5, -1, -0.5] },
      hand: { curl: 0, flex: -70 },
    },
    props: [{ kind: 'box', min: [-0.7, 0, 0.815], max: [0.7, 2.0, 0.895], look: 'step' }],
  },

  Standing_Hamstring_and_Calf_Stretch: {
    camera: { azimuth: -70, elevation: 8 },
    // A band round the front foot, its heel down and toes up, the back knee bent, then leaning forward and pulling the toes back.
    start: {
      leg: { ik: [0.1, 0.076, 0.35], pole: [0, 0, 1], foot: 25 },
      legR: { ik: [0.1, 0.076, -0.1], pole: [0, 0, 1], foot: 0 },
      arm: { flex: 20, bend: 20 },
      hand: FIST,
    },
    end: {
      root: { pitch: 40, offset: [0, -0.1, -0.12] },
      spine: { neck: -10 },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0, 0, 1], foot: 30 },
      legR: { ik: [0.1, 0.076, -0.1], pole: [0.2, 0, 1], foot: 0 },
      arm: { flex: 55, bend: 20 },
      hand: FIST,
    },
    props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
  },

  'Upper_Back-Leg_Grab': {
    camera: { azimuth: -75, elevation: 10 },
    // Sitting with the knees up, holding behind the knees, then leaning back and rounding the upper back.
    start: { ...KNEES_UP_SIT, arm: { ik: [0.15, 0.32, 0.3], pole: [1, -1, 0] }, hand: { curl: 0.7 } },
    end: { ...KNEES_UP_SIT, root: { pitch: -20, offset: [0, -0.75, 0] }, spine: { chest: 25, neck: 20 }, arm: { ik: [0.15, 0.32, 0.3], pole: [1, -1, 0] }, hand: { curl: 0.7 } },
  },

  Upper_Back_Stretch: {
    camera: { azimuth: -60, elevation: 10 },
    // Standing, the fingers laced, then the shoulders rounded as the hands reach forward.
    start: { arm: { flex: 20, abduct: -6 }, hand: { curl: 0.4, pronate: 170 } },
    end: { spine: { chest: 22, neck: 15 }, arm: { ik: { from: 'shoulder', offset: [-0.15, -0.05, 0.6] }, pole: [1, -1, 0] }, hand: { curl: 0.4, pronate: 170 } },
  },

  'wger-1027': {
    camera: { azimuth: -78, elevation: 10 },
    // Elevated prayer stretch: kneeling before a bench, the elbows on it and the palms together, then the hips sat back.
    start: { ...KNEELING, root: { pitch: 20, offset: [0, -0.4, -0.05] }, leg: { flex: 20, bend: 90, foot: -80 }, arm: { flex: 120, abduct: 8, bend: 110 }, hand: { curl: 0, pronate: 90 } },
    end: { root: { pitch: 92, offset: [0, -0.46, -0.32] }, spine: { neck: 5 }, leg: { ik: [0.11, 0.08, -0.36], pole: [0, -1, 0.6], foot: -80 }, arm: { flex: 172, abduct: 10, bend: 125 }, hand: { curl: 0, pronate: 90 } },
    props: [{ kind: 'bench', from: 0.35, to: 0.95, top: 0.42, fit: 'under' }],
  },

  'wger-1710': {
    camera: { azimuth: -78, elevation: 10 },
    // Butcher's block stretch: kneeling before a bench, the elbows on it and the hands behind the head, then the hips sat back.
    start: { ...KNEELING, root: { pitch: 20, offset: [0, -0.4, -0.05] }, leg: { flex: 20, bend: 90, foot: -80 }, arm: { flex: 120, abduct: 8, bend: 110 }, hand: { curl: 0, pronate: 90 } },
    end: { root: { pitch: 92, offset: [0, -0.46, -0.32] }, spine: { neck: 5 }, leg: { ik: [0.11, 0.08, -0.36], pole: [0, -1, 0.6], foot: -80 }, arm: { flex: 172, abduct: 10, bend: 125 }, hand: { curl: 0, pronate: 90 } },
    props: [{ kind: 'bench', from: 0.35, to: 0.95, top: 0.42, fit: 'under' }],
  },

  'wger-1841': {
    camera: { azimuth: -78, elevation: 10 },
    // Seated shoulder extension stretch: sitting, the hands on the floor far behind, then the hips slid forward away from them.
    start: { ...KNEES_UP_SIT, arm: { ik: [0.18, 0.015, -0.3], pole: [0, 0, -1] } },
    end: { ...KNEES_UP_SIT, root: { offset: [0, -0.75, 0.14] }, leg: { ik: [0.13, 0.076, 0.55], pole: [0, 1, 0.3], foot: 0 }, arm: { ik: [0.18, 0.015, -0.3], pole: [0, 0, -1] } },
  },

  'wger-1712': {
    camera: { azimuth: 30, elevation: 35 },
    // Horizontal shoulder flexion stretch: one arm reached across the chest, pulled in by the other forearm.
    start: { arm: HANG, hand: SOFT },
    end: { arm: { ik: [-0.3, 1.35, 0.35], pole: [0, -1, 0] }, hand: SOFT, armR: { ik: [0.0, 1.28, 0.28], pole: [1, -1, 0] }, handR: SOFT },
  },

  'wger-2523': {
    camera: { azimuth: -70, elevation: 8 },
    // Serratus wall slide: facing a wall, the forearms on it at shoulder height, then slid up overhead.
    start: { root: { pitch: 4 }, arm: { ik: [0.18, 1.42, 0.3], pole: [0.3, -1, 0] }, hand: { curl: 0.1, pronate: 90 } },
    end: { root: { pitch: 4 }, arm: { ik: [0.15, 1.95, 0.3], pole: [0.3, -1, 0.3] }, hand: { curl: 0.1, pronate: 90 } },
    props: [{ kind: 'box', min: [-0.7, 0, 0.36], max: [0.7, 2.2, 0.44], look: 'step' }],
  },

  One_Handed_Hang: {
    camera: { azimuth: -55, elevation: 2 },
    // Hanging from a bar by one hand, the body long.
    start: { root: { pitch: -4, offset: [0, 0.14, -0.03] }, ground: false, leg: { flex: 6, foot: -35 }, arm: { ik: [0.24, 2.1, 0.08], pole: [0.8, -1, 0.5] }, hand: OVERHAND },
    end: {
      root: { pitch: -4, roll: -8, offset: [0.05, 0.14, -0.03] },
      ground: false,
      leg: { flex: 6, foot: -35 },
      arm: { ik: [0.1, 2.1, 0.08], pole: [0.8, -1, 0.5] },
      armR: HANG,
      hand: OVERHAND,
      handR: SOFT,
    },
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  'Oblique_Crunches_-_On_The_Floor': {
    camera: { azimuth: -15, elevation: 30 },
    // Lying on one side, the knees a little bent and the top hand behind the head, then crunching the top elbow up toward the hip.
    start: { root: { roll: 84 }, leg: { flex: 25, bend: 35, foot: 0 }, arm: HANDS_BEHIND_HEAD, armR: { flex: 70, abduct: 10 }, hand: SOFT },
    end: { root: { roll: 84 }, spine: { side: -25 }, leg: { flex: 25, bend: 35, foot: 0 }, arm: HANDS_BEHIND_HEAD, armR: { flex: 70, abduct: 10 }, hand: SOFT },
  },

  // Batch 50: jumps, hops, sprint drills, sleds.
  Bench_Jump: {
    camera: { azimuth: -75, elevation: 8 },
    // From a dip in front of a box, jumping up to land on top of it.
    start: DIP,
    end: { root: { pitch: 20, offset: [0, 0.3, 0.7] }, ground: 'support', spine: { neck: -10 }, leg: { flex: 30, bend: 45, foot: 15 }, arm: { flex: 40, bend: 20 }, hand: SOFT },
    props: [BOX(0.5, 0.95)],
  },

  Quick_Leap: {
    camera: { azimuth: -75, elevation: 8 },
    // Facing a box, hopping up onto it with both feet and landing softly.
    start: DIP,
    end: { root: { pitch: 30, offset: [0, 0.25, 0.7] }, ground: 'support', spine: { neck: -10 }, leg: { flex: 45, bend: 70, foot: 25 }, arm: { flex: 50, bend: 20 }, hand: SOFT },
    props: [BOX(0.5, 0.95, 0.35)],
  },

  Depth_Jump_Leap: {
    camera: { azimuth: -75, elevation: 8 },
    // Standing on a low box, stepping off to land and leaping straight up toward a higher box.
    start: { root: { offset: [0, 0.4, 0] }, ground: 'support', arm: HANG, hand: SOFT, props: [BOX(-0.25, 0.25, 0.4)] },
    end: { root: { offset: [0, 0.35, 0.7] }, ground: false, leg: { foot: -35 }, arm: { flex: 160 }, hand: SOFT, props: [BOX(-0.25, 0.25, 0.4)] },
  },

  Linear_Depth_Jump: {
    camera: { azimuth: -75, elevation: 8 },
    // Stepping off a box to land in a dip, then rebounding straight up.
    start: { root: { offset: [0, 0.4, 0] }, ground: 'support', arm: HANG, hand: SOFT, props: [BOX(-0.25, 0.25, 0.4)] },
    end: { root: { pitch: 30, offset: [0, -0.2, 0.6] }, spine: { neck: -10 }, leg: { flex: 45, bend: 70, foot: 25 }, arm: { flex: -35, abduct: 4 }, hand: SOFT, props: [BOX(-0.25, 0.25, 0.4)] },
  },

  Frog_Hops: {
    camera: { azimuth: -75, elevation: 8 },
    // Squatting low with the hands behind the head, then jumping forward and landing back in the squat.
    start: {
      root: { pitch: 30, offset: [0, -0.5, -0.14] },
      spine: { lumbar: -4, neck: -8 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: HANDS_BEHIND_HEAD,
      hand: SOFT,
    },
    end: { root: { pitch: 20, offset: [0, 0.15, 0.5] }, ground: false, leg: { flex: 30, bend: 40, foot: -30 }, arm: HANDS_BEHIND_HEAD, hand: SOFT },
  },

  Front_Cone_Hops_or_hurdle_hops: {
    camera: { azimuth: -75, elevation: 8 },
    // From a dip in front of a small hurdle, jumping over it with the knees tucked.
    start: DIP,
    end: TUCK_AIR([0, 0.35, 0.4]),
    props: HURDLE(0.4),
  },

  Hurdle_Hops: {
    camera: { azimuth: -75, elevation: 8 },
    // From a dip in front of a small hurdle, jumping over it with the knees tucked high.
    start: DIP,
    end: TUCK_AIR([0, 0.4, 0.4]),
    props: HURDLE(0.4),
  },

  'wger-285': {
    camera: { azimuth: -70, elevation: 8 },
    // High knee jumps: from the bottom of a squat, exploding up and tucking the knees to the chest.
    start: {
      root: { pitch: 30, offset: [0, -0.5, -0.14] },
      spine: { neck: -8 },
      leg: { ik: [0.17, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 70, bend: 30 },
      hand: SOFT,
    },
    end: { ...TUCK_AIR([0, 0.45, 0]), leg: { flex: 100, bend: 120, foot: -30 } },
  },

  Lateral_Bound: {
    camera: { azimuth: -15, elevation: 8 },
    // In a half squat on one leg, then bounding far out sideways to land on the other.
    start: { root: { pitch: 25, offset: [0, -0.15, 0] }, leg: { flex: 30, bend: 50, foot: 10 }, legR: { flex: 30, bend: 70, abduct: -10, foot: -10 }, arm: { flex: -20, bend: 30 }, armR: { flex: 40, bend: 30 }, hand: SOFT },
    end: { root: { pitch: 25, offset: [-0.7, -0.15, 0] }, leg: { flex: 30, bend: 70, abduct: -10, foot: -10 }, legR: { flex: 30, bend: 50, foot: 10 }, arm: { flex: 40, bend: 30 }, armR: { flex: -20, bend: 30 }, hand: SOFT },
  },

  Lateral_Box_Jump: {
    camera: { azimuth: -15, elevation: 8 },
    // Standing beside a low box, a quick dip, then jumping sideways to land on top of it.
    start: DIP,
    end: { root: { pitch: 20, offset: [-0.65, 0.2, 0] }, ground: 'support', leg: { flex: 30, bend: 45, foot: 15 }, arm: { flex: 40, bend: 20 }, hand: SOFT },
    props: [BOX(-0.25, 0.25, 0.35, -0.65)],
  },

  Lateral_Cone_Hops: {
    camera: { azimuth: -15, elevation: 8 },
    // Standing beside a cone, a dip, then hopping sideways over it with both feet.
    start: DIP,
    end: TUCK_AIR([-0.4, 0.3, 0]),
    props: HURDLE(0, -0.35, 'z'),
  },

  'Side_Hop-Sprint': {
    camera: { azimuth: -15, elevation: 8 },
    // Hopping sideways back and forth over a cone, then sprinting off.
    start: DIP,
    end: TUCK_AIR([-0.4, 0.3, 0]),
    props: HURDLE(0, -0.35, 'z'),
  },

  'Single-Leg_Lateral_Hop': {
    camera: { azimuth: -15, elevation: 8 },
    // On one leg beside a cone, the knee soft, then hopping sideways over it on that leg.
    start: { ...ONE_LEG_KNEE_UP, root: { pitch: 15, offset: [0, -0.05, 0] }, leg: { flex: 20, bend: 30, foot: 0 } },
    end: { ...ONE_LEG_KNEE_UP, root: { offset: [-0.4, 0.25, 0] }, ground: false, leg: { flex: 20, bend: 40, foot: -30 } },
    props: HURDLE(0, -0.35, 'z'),
  },

  'Single-Leg_Hop_Progression': {
    camera: { azimuth: -75, elevation: 8 },
    // Balanced on one leg with the other knee raised, then hopping forward on the standing leg.
    start: ONE_LEG_KNEE_UP,
    end: { ...ONE_LEG_KNEE_UP, root: { pitch: 10, offset: [0, 0.2, 0.4] }, ground: false, leg: { flex: 10, bend: 30, foot: -30 } },
  },

  'wger-1325': {
    camera: { azimuth: -15, elevation: 8 },
    // Lateral push off: low on one leg, pushing off sideways to land and balance on the other.
    start: SKATE,
    end: { ...SKATE_R, root: { pitch: 35, offset: [-0.5, -0.2, 0] } },
  },

  Skating: {
    camera: { azimuth: -40, elevation: 10 },
    // Skating: low on one leg, the other pushed out to the side behind, then the other way.
    start: SKATE,
    end: SKATE_R,
  },

  Side_Standing_Long_Jump: {
    camera: { azimuth: -15, elevation: 8 },
    // From an athletic stance, jumping as far as possible to the side.
    start: DIP,
    end: { root: { pitch: 10, offset: [-0.6, 0.15, 0] }, ground: false, leg: { flex: 30, bend: 40, abduct: -8, foot: -20 }, arm: { abduct: 60 }, hand: SOFT },
  },

  'Single_Leg_Push-off': {
    camera: { azimuth: -75, elevation: 8 },
    // One foot up on a box, then driving off it to jump as high as possible.
    start: STEP_UP_START,
    end: STEP_UP_JUMP,
    props: [BOX(0.15, 0.6, 0.35)],
  },

  Bench_Sprint: {
    camera: { azimuth: -75, elevation: 8 },
    // One foot up on a bench, then driving off it and switching feet quickly, as in a sprint.
    start: STEP_UP_START,
    end: STEP_UP_JUMP,
    props: [BOX(0.15, 0.6, 0.35)],
  },

  'Single-Leg_Stride_Jump': {
    camera: { azimuth: -40, elevation: 8 },
    // Beside a box with the inside foot on top, swinging the arms up and jumping as high as possible off it.
    start: STEP_UP_START,
    end: STEP_UP_JUMP,
    props: [BOX(0.15, 0.6, 0.35)],
  },

  Stride_Jump_Crossover: {
    camera: { azimuth: -40, elevation: 8 },
    // The inside foot on a box, jumping up off it and crossing over to land on the other side.
    start: STEP_UP_START,
    end: { ...STEP_UP_JUMP, root: { offset: [-0.2, 0.5, 0.3] } },
    props: [BOX(0.15, 0.6, 0.35)],
  },

  Box_Skip: {
    camera: { azimuth: -75, elevation: 8 },
    // Driving off the back leg toward a box, the other knee high, skipping up onto it.
    start: JOG[0],
    end: { ...RUN[1], root: { pitch: 10, offset: [0, 0.35, 0.3] }, ground: false },
    props: [BOX(0.7, 1.15, 0.45)],
  },

  Alternate_Leg_Diagonal_Bound: {
    camera: { azimuth: -55, elevation: 8 },
    // Bounding forward and out to one side off one leg, the opposite knee driven high.
    start: JOG[0],
    end: { ...RUN[1], root: { pitch: 10, offset: [-0.25, 0.3, 0.4] }, ground: false },
  },

  'Single-Cone_Sprint_Drill': {
    camera: { azimuth: -75, elevation: 8 },
    // Quick feet beside a cone, one arm forward and one back, then sprinting off.
    start: JOG[0],
    end: RUN[1],
    props: HURDLE(0.3, 0.6, 'z'),
  },

  'Linear_3-Part_Start_Technique': {
    camera: { azimuth: -75, elevation: 8 },
    // A sprint start: crouched with one foot forward and the opposite arm forward, then driving out into the first stride.
    start: {
      root: { pitch: 50, offset: [0, -0.22, 0] },
      spine: { neck: -10 },
      leg: { ik: [0.1, 0.076, 0.2], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.09, -0.35], pole: [0, 0, 1], foot: -40 },
      arm: { flex: -30, bend: 60 },
      armR: { flex: 50, bend: 60 },
      hand: SOFT,
    },
    end: { ...RUN[1], root: { pitch: 40 } },
  },

  Linear_Acceleration_Wall_Drill: {
    camera: { azimuth: -75, elevation: 8 },
    // Leaning into a wall at about 45 degrees on straight arms, one knee driven up and then the other.
    start: { root: { pitch: 45 }, leg: { foot: -20 }, legR: { flex: 125, bend: 100, foot: -10 }, arm: { flex: 135 }, hand: { flat: false, curl: 0, flex: -70 } },
    end: { root: { pitch: 45 }, leg: { flex: 125, bend: 100, foot: -10 }, legR: { foot: -20 }, arm: { flex: 135 }, hand: { curl: 0, flex: -70 } },
    props: [{ kind: 'box', min: [-0.7, 0, 1.0], max: [0.7, 2.0, 1.08], look: 'step' }],
  },

  Carioca_Quick_Step: {
    camera: { azimuth: -15, elevation: 8 },
    // Moving sideways: the trailing foot stepped quickly behind, then brought through across the front with the knee up.
    start: { spine: { twist: -15 }, leg: { foot: 0 }, legR: { ik: [-0.12, 0.076, -0.15], pole: [0, 0, 1], foot: 0 }, arm: { abduct: 30, bend: 40 }, hand: SOFT },
    end: { spine: { twist: 15 }, leg: { foot: 0 }, legR: { flex: 70, bend: 80, abduct: -25, foot: -10 }, arm: { abduct: 30, bend: 40 }, hand: SOFT },
  },

  Kneeling_Jump_Squat: {
    camera: { azimuth: -62, elevation: 8 },
    // Kneeling upright with a barbell on the back, then jumping the feet through to land in a squat.
    start: { ...KNEELING, arm: ON_BACK, hand: FIST },
    end: {
      root: { pitch: 42, offset: [0, -0.44, -0.17] },
      spine: { lumbar: -6, chest: -4, neck: -14, head: -16 },
      leg: { ik: 'stand', pole: [0.35, 0, 1] },
      arm: ON_BACK,
      hand: FIST,
    },
    props: [{ kind: 'barbell' }],
  },

  Balance_Board: {
    camera: { azimuth: -30, elevation: 10 },
    // Standing on a balance board with the arms out, keeping it level, then tipping and catching it.
    start: { root: { offset: [0, 0.14, 0] }, ground: 'support', leg: { abduct: 5, bend: 10, foot: 0 }, arm: { abduct: 45 }, hand: SOFT },
    end: { root: { roll: 6, offset: [0, 0.14, 0] }, ground: 'support', spine: { side: -6 }, leg: { abduct: 5, bend: 10, foot: 0 }, arm: { abduct: 50 }, hand: SOFT },
    props: [
      { kind: 'box', min: [-0.32, 0.1, -0.2], max: [0.32, 0.13, 0.2], look: 'pad', support: true },
      { kind: 'post', from: [-0.25, 0.05, 0], to: [0.25, 0.05, 0], radius: 0.05 },
    ],
  },

  Kneeling_Arm_Drill: {
    camera: { azimuth: -70, elevation: 8 },
    // Half kneeling, the arms swinging as in running, one forward and one back, then switched.
    start: { ...HALF_KNEEL, arm: { flex: -35, bend: 90 }, armR: { flex: 45, bend: 90 }, hand: { curl: 0.6 } },
    end: { ...HALF_KNEEL, arm: { flex: 45, bend: 90 }, armR: { flex: -35, bend: 90 }, hand: { curl: 0.6 } },
  },

  'wger-1449': {
    camera: { azimuth: -70, elevation: 8 },
    // ClimbMill: holding the rails, one foot stepped up onto the next stair, then the body driven up onto it.
    start: {
      leg: { ik: [0.1, 0.3, 0.32], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.076, -0.05], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.3, 1.0, 0.2], pole: [0.5, -1, -0.3] },
      hand: NEUTRAL,
    },
    end: {
      root: { offset: [0, 0.2, 0.22] },
      ground: false,
      leg: { ik: [0.1, 0.3, 0.32], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.25, 0.0], pole: [0, 0, 1], foot: -30 },
      arm: { ik: [0.3, 1.0, 0.3], pole: [0.5, -1, -0.3] },
      hand: NEUTRAL,
    },
    props: STAIRS,
  },

  Prowler_Sprint: {
    camera: { azimuth: -70, elevation: 8 },
    // Leaning hard into a sled's uprights on straight arms, driving it forward with long steps.
    start: { ...SLED_PUSH, leg: { flex: 70, bend: 90, foot: 0 }, legR: { flex: 10, foot: -40 } },
    end: { ...SLED_PUSH, leg: { flex: 10, foot: -40 }, legR: { flex: 70, bend: 90, foot: 0 } },
    props: SLED,
  },

  'wger-1523': {
    camera: { azimuth: -70, elevation: 8 },
    // Sled push: leaning into the sled's uprights, driving it forward one step at a time.
    start: { ...SLED_PUSH, leg: { flex: 70, bend: 90, foot: 0 }, legR: { flex: 10, foot: -40 } },
    end: { ...SLED_PUSH, leg: { flex: 10, foot: -40 }, legR: { flex: 70, bend: 90, foot: 0 } },
    props: SLED,
  },

  Wind_Sprints: {
    camera: { azimuth: -55, elevation: 2 },
    // Hanging from a bar, one knee driven up quickly, then the other.
    start: { ...BAR_HANG, leg: { flex: 95, bend: 100, foot: -20 }, legR: { foot: -30 } },
    end: { ...BAR_HANG, leg: { foot: -30 }, legR: { flex: 95, bend: 100, foot: -20 } },
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  // Batch 51: shrugs (the shoulders lifted with spine.shrug).
  Barbell_Shrug: {
    camera: { azimuth: -40, elevation: 8 },
    // Standing, a barbell hanging at arm's length in front of the thighs, the shoulders shrugged up toward the ears.
    start: { arm: { flex: 6, abduct: 4 }, hand: OVERHAND },
    end: { spine: { shrug: SHRUG }, arm: { flex: 6, abduct: 4 }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  Barbell_Shrug_Behind_The_Back: {
    camera: { azimuth: -140, elevation: 8 },
    // Standing, a barbell held behind the back at arm's length, the shoulders shrugged up.
    start: { arm: { flex: -14, abduct: 4 }, hand: { curl: 1, pronate: 10 } },
    end: { spine: { shrug: SHRUG }, arm: { flex: -14, abduct: 4 }, hand: { curl: 1, pronate: 10 } },
    props: [{ kind: 'barbell' }],
  },

  Smith_Machine_Behind_the_Back_Shrug: {
    camera: { azimuth: -140, elevation: 8 },
    // In a Smith machine, the bar held behind the back on its rails, the shoulders shrugged up.
    start: { arm: { flex: -14, abduct: 4 }, hand: { curl: 1, pronate: 10 } },
    end: { spine: { shrug: SHRUG }, arm: { flex: -14, abduct: 4 }, hand: { curl: 1, pronate: 10 } },
    props: [{ kind: 'barbell' }, { kind: 'rails' }],
  },

  Dumbbell_Shrug: {
    camera: { azimuth: -30, elevation: 8 },
    // Standing, a dumbbell hanging in each hand at the sides, the shoulders shrugged up.
    start: { arm: { abduct: 5 }, hand: NEUTRAL },
    end: { spine: { shrug: SHRUG }, arm: { abduct: 5 }, hand: NEUTRAL },
    props: [{ kind: 'dumbbells' }],
  },

  Cable_Shrugs: {
    camera: { azimuth: -50, elevation: 8 },
    // Facing a low pulley, a straight bar held at arm's length, the shoulders shrugged up.
    start: { arm: { flex: 8, abduct: 3 }, hand: OVERHAND },
    end: { spine: { shrug: SHRUG }, arm: { flex: 8, abduct: 3 }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 0.5 }, { kind: 'cable', from: [0, 0.15, 0.5] }, { kind: 'box', min: [-0.12, 0, 0.55], max: [0.12, 2.1, 0.69], look: 'frame' }],
  },

  Clean_Shrug: {
    camera: { azimuth: -66, elevation: 8 },
    // From the hang, the bar above the knees, driving up onto the toes with the shoulders shrugged hard.
    start: { root: { pitch: 18, offset: [0, -0.08, -0.08] }, spine: { neck: -10 }, leg: { ik: 'stand', pole: [0.3, 0, 1] }, arm: { flex: 18, abduct: 3 }, hand: OVERHAND },
    end: { spine: { shrug: SHRUG }, leg: { foot: -25 }, arm: { flex: 4, abduct: 3 }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  Snatch_Shrug: {
    camera: { azimuth: -66, elevation: 8 },
    // A wide grip, from the hang above the knees, driving up onto the toes with the shoulders shrugged hard.
    start: { root: { pitch: 18, offset: [0, -0.08, -0.08] }, spine: { neck: -10 }, leg: { ik: 'stand', pole: [0.3, 0, 1] }, arm: { flex: 18, abduct: 22 }, hand: OVERHAND },
    end: { spine: { shrug: SHRUG }, leg: { foot: -25 }, arm: { flex: 4, abduct: 22 }, hand: OVERHAND },
    props: [{ kind: 'barbell' }],
  },

  // Batch 52: push-up and plank variations (the plank rig's free hand and hand placement).
  'Archer_Push-Up': {
    camera: { azimuth: -40, elevation: 15 },
    // Hands very wide, then lowered toward one hand, the other arm straightening out to the side.
    start: { plank: { shoulders: 'straight', width: 0.42 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 0.2, width: 0.42 }, arm: { pole: [0.7, 0.2, -0.7] }, armR: { pole: [0, 1, 0] }, hand: FLAT },
  },

  'Clock_Push-Up': {
    camera: { azimuth: -40, elevation: 15 },
    // A push-up, then the hands walked round a step, changing the angle of the body, and another push-up.
    start: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 0.18, width: 0.3, widthR: -0.05 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
  },

  'Single-Arm_Push-Up': {
    camera: { azimuth: -40, elevation: 15 },
    // The feet wide, one hand under the chest and the other behind the back, lowered and pressed up on one arm.
    start: { plank: { shoulders: 'straight', width: -0.06, free: 'R' }, leg: { abduct: 14, foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, armR: { flex: -40, bend: 90 }, hand: FLAT, handR: SOFT },
    end: { plank: { shoulders: 0.24, width: -0.06, free: 'R' }, leg: { abduct: 14, foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, armR: { flex: -40, bend: 90 }, hand: FLAT, handR: SOFT },
  },

  'Pseudo_Planche_Push-Up': {
    camera: { azimuth: -70, elevation: 9 },
    // A push-up with the hands back by the waist, the shoulders leaning far forward past them.
    start: { plank: { shoulders: 'straight', forward: -0.22 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 0.2, forward: -0.22 }, arm: { pole: [0.5, 0.2, -1] }, hand: FLAT },
  },

  'wger-1209': {
    camera: { azimuth: -70, elevation: 9 },
    // Three-point push-up: a push-up with one foot lifted off the floor.
    start: { plank: { shoulders: 'straight' }, legR: { flex: -18, foot: -40 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 0.16 }, legR: { flex: -18, foot: -40 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
  },

  'wger-1091': {
    camera: { azimuth: -50, elevation: 12 },
    // Plank shoulder taps: in a high plank, one hand lifted to tap the opposite shoulder.
    start: { plank: { shoulders: 'straight' }, leg: { abduct: 6, foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 'straight', free: 'R' }, leg: { abduct: 6, foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, armR: { flex: 60, abduct: -30, bend: 120 }, hand: FLAT, handR: SOFT },
  },

  'wger-1766': {
    camera: { azimuth: -60, elevation: 12 },
    // Plank reach: in a high plank, one arm reached straight out in front.
    start: { plank: { shoulders: 'straight' }, leg: { abduct: 6, foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 'straight', free: 'R' }, leg: { abduct: 6, foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, armR: { flex: 150 }, hand: FLAT, handR: SOFT },
  },

  'wger-1406': {
    camera: { azimuth: -75, elevation: 10 },
    // Plank-to-elbow extension: from a forearm plank, pushed up one arm at a time to a high plank.
    start: FOREARM_PLANK,
    end: PLANK_TOP,
  },

  Spider_Crawl: {
    camera: { azimuth: -40, elevation: 15 },
    // In a push-up position, one knee brought up outside toward the elbow, then the other.
    start: { plank: { shoulders: 0.3 }, legR: { flex: 80, abduct: 35, bend: 100, foot: -30 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 0.3 }, leg: { flex: 80, abduct: 35, bend: 100, foot: -30 }, legR: { foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
  },

  Alternating_Renegade_Row: {
    camera: { azimuth: -50, elevation: 12 },
    // In a push-up position on two kettlebells' handles, one bell rowed up to the ribs, then the other.
    start: { plank: { shoulders: 'straight', raise: 0.12 }, leg: { abduct: 8, foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: NEUTRAL },
    end: { plank: { shoulders: 'straight', raise: 0.12, free: 'R' }, leg: { abduct: 8, foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, armR: { flex: 40, bend: 100 }, hand: NEUTRAL },
    props: [{ kind: 'kettlebell', side: 'L', hang: true }, { kind: 'kettlebell', side: 'R', hang: true }],
  },

  'wger-490': {
    camera: { azimuth: -50, elevation: 12 },
    // Renegade row: in a push-up position gripping dumbbells, one dumbbell rowed up to the ribs.
    start: { plank: { shoulders: 'straight', raise: 0.06 }, leg: { abduct: 8, foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: NEUTRAL },
    end: { plank: { shoulders: 'straight', raise: 0.06, free: 'R' }, leg: { abduct: 8, foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, armR: { flex: 40, bend: 100 }, hand: NEUTRAL },
    props: [{ kind: 'dumbbells' }],
  },

  // Batch 53: landmines, Turkish get-ups, Jefferson squats.
  Landmine_Press: {
    camera: { azimuth: -40, elevation: 10 },
    // A staggered stance, the end of a landmine bar at the shoulder in one hand, pressed up and forward.
    start: { ...STAGGER, arm: { ik: { from: 'shoulder', offset: [-0.02, -0.02, 0.14] }, pole: [0.5, -1, 0] }, hand: NEUTRAL },
    end: { ...STAGGER, root: { pitch: 10 }, arm: { ik: { from: 'shoulder', offset: [-0.08, 0.32, 0.48] }, pole: [0.5, -1, 0] }, hand: NEUTRAL },
    props: [LANDMINE('L')],
  },

  'Single-Arm_Linear_Jammer': {
    camera: { azimuth: -40, elevation: 10 },
    // A wide stance, a landmine bar's end at one shoulder, then driven up and forward off the legs.
    start: { root: { pitch: 20, offset: [0, -0.15, -0.05] }, leg: { ik: [0.2, 0.076, 0.05], pole: [0.4, 0, 1], foot: 0 }, arm: { ik: { from: 'shoulder', offset: [-0.02, -0.02, 0.14] }, pole: [0.5, -1, 0] }, hand: NEUTRAL },
    end: { root: { pitch: 15 }, leg: { ik: [0.2, 0.076, 0.05], pole: [0.4, 0, 1], foot: -20 }, arm: { ik: { from: 'shoulder', offset: [-0.08, 0.32, 0.5] }, pole: [0.5, -1, 0] }, hand: NEUTRAL },
    props: [LANDMINE('L')],
  },

  Landmine_Linear_Jammer: {
    camera: { azimuth: -40, elevation: 10 },
    // A wide stance, a landmine bar's handles at the shoulders, then driven up and forward off the legs.
    start: { root: { pitch: 20, offset: [0, -0.15, -0.05] }, leg: { ik: [0.2, 0.076, 0.05], pole: [0.4, 0, 1], foot: 0 }, arm: { ik: { from: 'shoulder', offset: [-0.1, -0.02, 0.18] }, pole: [0.5, -1, 0] }, hand: NEUTRAL },
    end: { root: { pitch: 15 }, leg: { ik: [0.2, 0.076, 0.05], pole: [0.4, 0, 1], foot: -20 }, arm: { ik: { from: 'shoulder', offset: [-0.13, 0.3, 0.5] }, pole: [0.5, -1, 0] }, hand: NEUTRAL },
    props: [LANDMINE('mid')],
  },

  Landmine_180s: {
    camera: { azimuth: -20, elevation: 15 },
    // A wide stance, a landmine bar's end held out at shoulder height in both hands, then swung down to one hip.
    start: { leg: { abduct: 10, foot: 0 }, arm: { flex: 80, abduct: -22 }, hand: FIST },
    end: { root: { pitch: 10 }, leg: { abduct: 10, foot: 0 }, spine: { twist: -55 }, arm: { flex: 35, abduct: -22 }, hand: FIST },
    props: [LANDMINE('mid')],
  },

  'wger-1779': {
    camera: { azimuth: -20, elevation: 15 },
    // Landmine rotation: the bar's end held up in front with straight arms, then lowered round to one side.
    start: { leg: { abduct: 8, foot: 0 }, arm: { flex: 130, abduct: -24 }, hand: FIST },
    end: { leg: { abduct: 8, foot: 0 }, spine: { twist: -50 }, arm: { flex: 65, abduct: -22 }, hand: FIST },
    props: [LANDMINE('mid')],
  },

  'wger-1580': {
    camera: { azimuth: -10, elevation: 15 },
    // Perpendicular landmine row: hinged a little, a landmine bar running out to the side gripped by its sleeve, rowed up to the chest.
    start: { root: { pitch: 35, offset: [0, -0.06, -0.12] }, spine: { neck: -20 }, leg: { ik: 'stand', pole: [0.3, 0, 1] }, arm: { flex: 40, abduct: 6 }, armR: HANG, hand: NEUTRAL, handR: SOFT },
    end: { root: { pitch: 35, offset: [0, -0.06, -0.12] }, spine: { neck: -20 }, leg: { ik: 'stand', pole: [0.3, 0, 1] }, arm: { flex: -20, abduct: 20, bend: 90 }, armR: HANG, hand: NEUTRAL, handR: SOFT },
    props: [{ kind: 'band', from: [1.7, 0.03, 0.15], to: 'L', radius: 0.025 }],
  },

  'Kettlebell_Turkish_Get-Up_Lunge_style': {
    camera: { azimuth: -40, elevation: 15 },
    // Lying with a kettlebell pressed straight up, one knee bent, then rising up through a lunge with the bell kept overhead.
    start: { ...SUPINE, leg: { ik: [0.14, 0.076, 0.38], pole: [0, 1, 0.3], foot: 0 }, legR: { foot: 0 }, arm: { flex: 90, abduct: 6 }, armR: { abduct: 40 }, hand: { curl: 1, pronate: 90 } },
    end: { ...HALF_KNEEL, arm: { flex: 178, abduct: 6 }, armR: HANG, hand: { curl: 1, pronate: 90 }, handR: SOFT },
    props: [{ kind: 'kettlebell', side: 'L' }],
  },

  'Kettlebell_Turkish_Get-Up_Squat_style': {
    camera: { azimuth: -40, elevation: 15 },
    // Lying with a kettlebell pressed straight up, then rising up through a deep squat with the bell kept overhead.
    start: { ...SUPINE, leg: { ik: [0.14, 0.076, 0.38], pole: [0, 1, 0.3], foot: 0 }, legR: { foot: 0 }, arm: { flex: 90, abduct: 6 }, armR: { abduct: 40 }, hand: { curl: 1, pronate: 90 } },
    end: { ...DEEP_SQUAT, arm: { flex: 175, abduct: 8 }, armR: { flex: 60 }, hand: { curl: 1, pronate: 90 }, handR: SOFT },
    props: [{ kind: 'kettlebell', side: 'L' }],
  },

  'wger-675': {
    camera: { azimuth: -40, elevation: 15 },
    // Turkish get-up: from lying with a dumbbell held straight up, standing up through a lunge with it kept overhead.
    start: { ...SUPINE, leg: { ik: [0.14, 0.076, 0.38], pole: [0, 1, 0.3], foot: 0 }, legR: { foot: 0 }, arm: { flex: 90, abduct: 6 }, armR: { abduct: 40 }, hand: NEUTRAL },
    end: { ...HALF_KNEEL, arm: { flex: 178, abduct: 6 }, armR: HANG, hand: NEUTRAL, handR: SOFT },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  Jefferson_Squats: {
    camera: { azimuth: -30, elevation: 12 },
    // Straddling a barbell, one hand on it in front and one behind, squatting down and then standing up with it between the legs.
    start: {
      root: { pitch: 20, offset: [0, -0.4, -0.05] },
      spine: { neck: -10 },
      leg: { ik: [0.3, 0.076, 0.0], pole: [1, 0, 0.6], twist: 30, foot: 0 },
      arm: { ik: [0.02, 0.32, 0.2], pole: [1, 0, 0] },
      armR: { ik: [0.02, 0.32, -0.2], pole: [1, 0, 0] },
      hand: NEUTRAL,
    },
    end: {
      leg: { ik: [0.3, 0.076, 0.0], pole: [1, 0, 0.6], twist: 30, foot: 0 },
      arm: { ik: [0.02, 0.72, 0.12], pole: [1, 0, 0] },
      armR: { ik: [0.02, 0.72, -0.12], pole: [1, 0, 0] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'barbell' }],
  },

  // Batch 54: side planks, suspension straps, mobility circles, more stretches.
  Copenhagen_Plank: {
    camera: { azimuth: 0, elevation: 12 },
    // On one forearm, the top foot up on a bench, then the hips lifted until the body is straight.
    start: { ...SIDE_PLANK_DOWN, leg: { abduct: 14 }, legR: { abduct: -8 }, props: [COPENHAGEN_BENCH] },
    end: { ...SIDE_PLANK_UP, leg: { abduct: 8 }, legR: { abduct: -8 }, props: [COPENHAGEN_BENCH] },
  },

  'Short-Lever_Copenhagen_Plank': {
    camera: { azimuth: 0, elevation: 12 },
    // On one forearm, the top knee up on a bench, then the hips lifted until the body is straight from the head to the knee.
    start: { ...SIDE_PLANK_DOWN, leg: { abduct: 14, bend: 80, foot: -20 }, legR: { abduct: -8 }, props: [COPENHAGEN_BENCH] },
    end: { ...SIDE_PLANK_UP, leg: { abduct: 8, bend: 80, foot: -20 }, legR: { abduct: -8 }, props: [COPENHAGEN_BENCH] },
  },

  Kneeling_Hip_Flexor: {
    camera: { azimuth: -78, elevation: 8 },
    // Half kneeling, then the weight shifted forward until the front of the back hip stretches.
    start: { ...HALF_KNEEL, arm: ON_HIPS, hand: SOFT },
    end: {
      ...HALF_KNEEL,
      root: { pitch: -5, offset: [0, -0.415, 0.12] },
      legR: { flex: -15, bend: 105, foot: -80 },
      arm: ON_HIPS,
      hand: SOFT,
    },
  },

  All_Fours_Quad_Stretch: {
    camera: { azimuth: -78, elevation: 10 },
    // On all fours, then one foot drawn up behind and held by the hand on that side.
    start: ALL_FOURS,
    end: { ...ALL_FOURS, leg: { flex: 70, bend: 150, foot: -40 }, legR: ALL_FOURS.leg, arm: { flex: -40, abduct: 10, bend: 20 }, armR: ALL_FOURS.arm, hand: { curl: 0.6 } },
  },

  Standing_Elevated_Quad_Stretch: {
    camera: { azimuth: -75, elevation: 8 },
    // The back foot up on a bench behind, the hands on the hips, then the standing knee bent a little and the hips pressed forward.
    start: {
      root: { offset: [0, -0.02, 0] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: ON_HIPS,
      hand: SOFT,
    },
    end: {
      root: { pitch: -6, offset: [0, -0.12, 0.04] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.53, -0.62], pole: [0, 0, 1], foot: -70 },
      arm: ON_HIPS,
      hand: SOFT,
    },
    props: [{ kind: 'bench', from: -0.45, to: -0.95, top: 0.45, fit: 'under' }],
  },

  Standing_Gastrocnemius_Calf_Stretch: {
    camera: { azimuth: -70, elevation: 8 },
    // One heel up on a step with the knee straight, then leaning forward to pull the toes back toward the knee.
    start: { leg: { ik: [0.1, 0.25, 0.42], pole: [0, 0, 1], foot: 20 }, legR: { ik: [0.1, 0.076, -0.1], pole: [0, 0, 1], foot: 0 }, arm: HANG, hand: SOFT },
    end: {
      root: { pitch: 40, offset: [0, -0.06, -0.08] },
      spine: { neck: -10 },
      leg: { ik: [0.1, 0.25, 0.42], pole: [0, 0, 1], foot: 30 },
      legR: { ik: [0.1, 0.076, -0.1], pole: [0.2, 0, 1], foot: 0 },
      arm: { ik: [0.11, 0.4, 0.6], pole: [0.5, -1, 0] },
      armR: { ik: [-0.12, 0.6, 0.15], pole: [1, 0, 0] },
      hand: { curl: 0.6 },
    },
    props: [{ kind: 'box', min: [-0.3, 0, 0.32], max: [0.3, 0.18, 0.7], look: 'step' }],
  },

  Quad_Stretch: {
    camera: { azimuth: -150, elevation: 30 },
    // Lying on one side, the top knee bent and the foot pulled back toward the buttock with a strap.
    start: { root: { roll: 84 }, leg: { flex: 10, foot: 0 }, legR: { foot: 0 }, arm: { flex: -20 }, armR: { flex: 160 }, hand: FIST },
    end: { root: { roll: 84 }, leg: { flex: -15, bend: 130, foot: -30 }, legR: { foot: 0 }, arm: { flex: -20 }, armR: { flex: 160 }, hand: FIST, props: [{ kind: 'band', from: 'L', to: 'footL' }] },
  },

  On_Your_Side_Quad_Stretch: {
    camera: { azimuth: -150, elevation: 30 },
    // Lying on one side, the head on the lower arm, the top foot held and drawn back toward the buttock.
    start: { root: { roll: 84 }, leg: { flex: 10, foot: 0 }, legR: { foot: 0 }, arm: HANG, armR: { flex: 160 }, hand: SOFT },
    end: { root: { roll: 84 }, leg: { flex: -15, bend: 140, foot: -30 }, legR: { foot: 0 }, arm: { flex: -45, bend: 20 }, armR: { flex: 160 }, hand: { curl: 0.6 } },
  },

  Intermediate_Hip_Flexor_and_Quad_Stretch: {
    camera: { azimuth: -60, elevation: 20 },
    // Face down, a strap round one foot held in both hands, the knee bent and the thigh pulled up off the floor.
    start: { ...PRONE, leg: { bend: 90, foot: -30 }, legR: { foot: -60 }, arm: { flex: -20, abduct: 12 }, hand: FIST },
    end: { ...PRONE, spine: { chest: -12 }, leg: { flex: -20, bend: 110, foot: -30 }, legR: { foot: -60 }, arm: { flex: -35, abduct: 12 }, hand: FIST },
    props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
  },

  Thread_the_Needle: {
    camera: { azimuth: -30, elevation: 20 },
    // On all fours, then one arm threaded under the other, the shoulder and side of the head lowered to the floor.
    start: ALL_FOURS,
    end: {
      ...ALL_FOURS,
      root: { pitch: 83, offset: [0, -0.45, 0] },
      spine: { twist: -40, chest: 10 },
      armR: { ik: [-0.35, 0.03, 0.42], pole: [0, 1, 0] },
      handR: { curl: 0.2, pronate: 90 },
    },
  },

  Knee_Across_The_Body: {
    camera: { azimuth: -30, elevation: 35 },
    // On the back, one knee bent and lowered across the body toward the floor, the arms out.
    start: { ...SUPINE, arm: { abduct: 70 } },
    end: { ...SUPINE, leg: { flex: 90, bend: 90, abduct: -50, foot: 0 }, legR: { foot: 0 }, arm: { abduct: 70 } },
  },

  Lying_Crossover: {
    camera: { azimuth: -30, elevation: 35 },
    // On the back, one bent knee crossed over the body toward the floor, held there.
    start: { ...SUPINE, leg: { flex: 90, bend: 90, foot: 0 }, legR: { foot: 0 }, arm: { abduct: 50 } },
    end: { ...SUPINE, leg: { flex: 90, bend: 90, abduct: -55, foot: 0 }, legR: { foot: 0 }, arm: { abduct: 50 } },
  },

  'wger-1845': {
    camera: { azimuth: -30, elevation: 20 },
    // Seated pancake good morning: sitting in a wide straddle with the hands behind the neck, hinging the chest toward the floor.
    start: { root: { offset: [0, -0.75, 0] }, leg: { flex: 90, abduct: 38, foot: 15 }, arm: HANDS_BEHIND_HEAD, hand: SOFT },
    end: { root: { pitch: 30, offset: [0, -0.75, 0] }, spine: { lumbar: 10, chest: 10 }, leg: { flex: 120, abduct: 38, foot: 15 }, arm: HANDS_BEHIND_HEAD, hand: SOFT },
  },

  'wger-2664': {
    camera: { azimuth: -75, elevation: 10 },
    // Seated knee extension with overpressure: sitting with one heel propped forward, the hands pressing the knee straight.
    start: { ...LONG_SIT, leg: { flex: 80, bend: 20, foot: 10 }, legR: { ik: [0.13, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 }, arm: { ik: [0.12, 0.3, 0.45], pole: [1, -1, 0] }, hand: FLAT },
    end: { ...LONG_SIT, root: { pitch: 15, offset: [0, -0.75, 0] }, leg: { flex: 105, foot: 10 }, legR: { ik: [0.13, 0.076, 0.42], pole: [0, 1, 0.3], foot: 0 }, arm: { ik: [0.12, 0.2, 0.45], pole: [1, -1, 0] }, hand: FLAT },
  },

  Shoulder_CARs: {
    camera: { azimuth: -70, elevation: 8 },
    // Standing tall, one straight arm raised in front and up overhead, then turned and circled back down behind.
    start: { arm: { flex: 170, abduct: 4 }, hand: FIST },
    end: { arm: { flex: -40, abduct: 10 }, hand: { curl: 1, pronate: 170 } },
  },

  Shoulder_Circles: {
    camera: { azimuth: -60, elevation: 8 },
    // The arms relaxed at the sides, the shoulders rolled up toward the ears, then back and down.
    start: { spine: { shrug: SHRUG }, arm: HANG, hand: SOFT },
    end: { spine: { reach: -0.04 }, arm: HANG, hand: SOFT },
  },

  Hip_CARs: {
    camera: { azimuth: -40, elevation: 8 },
    // Standing tall holding a support, one knee lifted high in front, then opened out to the side.
    start: { leg: { flex: 100, bend: 100, foot: -10 }, legR: { foot: 0 }, arm: HANG, armR: HOLD_SUPPORT, hand: SOFT, handR: FIST },
    end: { leg: { flex: 70, abduct: 55, bend: 100, twist: 30, foot: -10 }, legR: { foot: 0 }, arm: HANG, armR: HOLD_SUPPORT, hand: SOFT, handR: FIST },
    props: [SUPPORT],
  },

  Standing_Hip_Circles: {
    camera: { azimuth: -20, elevation: 8 },
    // Standing with the hands on the hips, the hips circled out to one side and then round to the other.
    start: { root: { offset: [0.07, 0, 0] }, leg: { ik: [0.15, 0.076, 0], pole: [0, 0, 1], foot: 0 }, spine: { side: -8 }, arm: ON_HIPS, hand: SOFT },
    end: { root: { offset: [-0.07, 0, 0] }, leg: { ik: [0.15, 0.076, 0], pole: [0, 0, 1], foot: 0 }, spine: { side: 8 }, arm: ON_HIPS, hand: SOFT },
  },

  Knee_Circles: {
    camera: { azimuth: -40, elevation: 10 },
    // The feet together, the knees bent and the hands on them, the knees circled one way and then the other.
    start: { root: { pitch: 40, offset: [0.04, -0.12, -0.08] }, leg: { ik: [0.06, 0.076, 0], pole: [-0.4, 0, 1], foot: 0 }, arm: { ik: [0.12, 0.5, 0.18], pole: [1, 0, -0.3] }, hand: FLAT },
    end: { root: { pitch: 40, offset: [-0.04, -0.12, -0.08] }, leg: { ik: [0.06, 0.076, 0], pole: [0.4, 0, 1], foot: 0 }, arm: { ik: [0.12, 0.5, 0.18], pole: [1, 0, -0.3] }, hand: FLAT },
  },

  Ankle_Circles: {
    camera: { azimuth: -60, elevation: 10 },
    // Sitting with one leg out, the foot circled: toes pulled up, then pointed away.
    start: { ...LONG_SIT, leg: { flex: 80, bend: 20, foot: 25 } },
    end: { ...LONG_SIT, leg: { flex: 80, bend: 20, foot: -30 } },
  },

  Wrist_Circles: {
    camera: { azimuth: -55, elevation: 8 },
    // The arms out in front, the hands circled at the wrists, bent up and then down.
    start: { arm: { flex: 85 }, hand: { curl: 0.5, flex: -50, pronate: 170 } },
    end: { arm: { flex: 85 }, hand: { curl: 0.5, flex: 60, pronate: 170 } },
  },

  'Suspended_Push-Up': {
    camera: { azimuth: -70, elevation: 9 },
    // Hands in suspension straps, the body straight and leaning in, lowered until the chest is between the hands and pressed back up.
    start: { plank: { shoulders: 'straight', raise: 0.45 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: NEUTRAL, props: STRAPS_TO_HANDS },
    end: { plank: { shoulders: 0.2, raise: 0.45 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: NEUTRAL, props: STRAPS_TO_HANDS },
  },

  Suspended_Fallout: {
    camera: { azimuth: -70, elevation: 9 },
    // Leaning on suspension straps' handles in an incline push-up position, then the arms let out overhead as the body falls forward.
    start: { plank: { shoulders: 'straight', raise: 0.6 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: NEUTRAL, props: STRAPS_TO_HANDS },
    end: { root: { pitch: 55 }, leg: { foot: -40 }, arm: { flex: 165 }, hand: NEUTRAL, props: STRAPS_TO_HANDS },
  },

  'wger-1246': {
    camera: { azimuth: -70, elevation: 9 },
    // TRX roll out: holding the handles with the arms out at chest height, then leaning forward as they open overhead.
    start: { root: { pitch: 20 }, leg: { foot: -20 }, arm: { flex: 85 }, hand: NEUTRAL, props: STRAPS_TO_HANDS },
    end: { root: { pitch: 50 }, leg: { foot: -40 }, arm: { flex: 165 }, hand: NEUTRAL, props: STRAPS_TO_HANDS },
  },

  'wger-1266': {
    camera: { azimuth: -70, elevation: 9 },
    // TRX tricep extension: leaning into the straps with the elbows bent and the hands by the forehead, then the arms straightened.
    start: { root: { pitch: 30 }, leg: { foot: -30 }, arm: { flex: 130, bend: 120 }, hand: NEUTRAL, props: STRAPS_TO_HANDS },
    end: { root: { pitch: 22 }, leg: { foot: -25 }, arm: { flex: 120 }, hand: NEUTRAL, props: STRAPS_TO_HANDS },
  },

  Suspended_Reverse_Crunch: {
    camera: { azimuth: -70, elevation: 9 },
    // In a push-up position with the feet in suspension straps, then the knees pulled in to the chest.
    start: { plank: { shoulders: 'straight', raise: -0.3 }, ground: false, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT, props: STRAPS_TO_FEET },
    end: { plank: { shoulders: 'straight', raise: -0.3 }, ground: false, leg: { flex: 100, bend: 120, foot: -30 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT, props: STRAPS_TO_FEET },
  },

  'wger-1259': {
    camera: { azimuth: -40, elevation: 12 },
    // TRX obliques: a high plank with the feet in the straps, the knees pulled in toward one elbow.
    start: { plank: { shoulders: 'straight', raise: -0.3 }, ground: false, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT, props: STRAPS_TO_FEET },
    end: { plank: { shoulders: 'straight', raise: -0.3 }, ground: false, leg: { flex: 100, abduct: -25, bend: 120, foot: -30 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT, props: STRAPS_TO_FEET },
  },

  Suspended_Split_Squat: {
    camera: { azimuth: -75, elevation: 8 },
    // The back foot in a suspension strap behind, lowered on the front leg and pressed back up.
    start: {
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.45, -0.6], pole: [0, 0, 1], foot: -70 },
      arm: ON_HIPS,
      hand: SOFT,
    },
    end: {
      root: { offset: [0, -0.3, 0.02] },
      leg: { ik: [0.1, 0.076, 0.35], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.09, 0.3, -0.7], pole: [0, 0, 1], foot: -70 },
      arm: ON_HIPS,
      hand: SOFT,
    },
    props: [{ kind: 'band', from: [-0.09, 2.3, -0.9], to: 'footR' }],
  },

  // Batch 55: mobility drills, bands, sleds, and the rest that the rig can show.
  'wger-1398': {
    camera: { azimuth: -75, elevation: 10 },
    // Hamstring chokes: sitting, one knee pulled to the chest by the hands behind the thigh, then the leg straightened up.
    start: { ...KNEES_UP_SIT, leg: { flex: 120, bend: 125, foot: 0 }, arm: { ik: [0.15, 0.4, 0.25], pole: [1, -1, 0] }, hand: { curl: 0.7 } },
    end: { ...KNEES_UP_SIT, leg: { flex: 125, bend: 30, foot: 10 }, arm: { ik: [0.15, 0.4, 0.25], pole: [1, -1, 0] }, hand: { curl: 0.7 } },
  },

  'wger-1391': {
    camera: { azimuth: -78, elevation: 6 },
    // Elephant walks: folded forward with the hands near the floor, one knee bent while the other leg straightens, then switching.
    start: { root: { pitch: 100, offset: [0, -0.05, -0.15] }, spine: { chest: 20, neck: 20 }, leg: { ik: 'stand', pole: [0.25, 0, 1] }, legR: { flex: 100, bend: 35, foot: 0 }, arm: { flex: 100 }, hand: SOFT },
    end: { root: { pitch: 100, offset: [0, -0.05, -0.15] }, spine: { chest: 20, neck: 20 }, leg: { flex: 100, bend: 35, foot: 0 }, legR: { ik: 'stand', pole: [0.25, 0, 1] }, arm: { flex: 100 }, hand: SOFT },
  },

  'wger-1909': {
    camera: { azimuth: -50, elevation: 20 },
    // Leg wheel: on the back, the legs straight up and together, circled in small circles one way and then the other.
    start: { ...SUPINE, leg: { flex: 88, abduct: -2, foot: 10 }, arm: { abduct: 30 } },
    end: { ...SUPINE, root: { pitch: -90, roll: 12, offset: [0, -0.742, 0] }, leg: { flex: 78, abduct: -2, foot: 10 }, arm: { abduct: 30 } },
  },

  'wger-1478': {
    camera: { azimuth: -70, elevation: 16 },
    // Levitation crunch: on the back, the feet flat, the arms long, then the upper back curled up off the floor, the arms reaching forward.
    start: { ...HOOK_LYING, arm: { flex: 20 } },
    end: { ...HOOK_LYING, spine: { chest: 28, neck: 15 }, arm: { flex: 45 } },
  },

  'wger-1474': {
    camera: { azimuth: -70, elevation: 16 },
    // W-raise: on the back with the legs straight and low, then raised up and the hips lifted off the floor.
    start: { ...SUPINE, leg: { flex: 15, foot: 10 }, arm: { abduct: 15 }, hand: FLAT },
    end: { ...SUPINE, root: { pitch: -120, offset: [0, -0.7, 0.05] }, spine: { lumbar: 15 }, leg: { flex: 100, foot: 10 }, arm: { abduct: 15 }, hand: FLAT },
  },

  'wger-1477': {
    camera: { azimuth: -40, elevation: 15 },
    // Seated corkscrew: leaning back on the hands, then the knees drawn in and across to one side.
    start: { ...KNEES_UP_SIT, root: { pitch: -30, offset: [0, -0.75, 0] }, leg: { flex: 70, bend: 40, foot: 0 }, arm: { ik: [0.2, 0.015, -0.3], pole: [0, 0, -1] } },
    end: { ...KNEES_UP_SIT, root: { pitch: -30, offset: [0, -0.75, 0] }, leg: { flex: 110, bend: 120, abduct: -20, foot: 0 }, legR: { flex: 110, bend: 120, abduct: 20, foot: 0 }, arm: { ik: [0.2, 0.015, -0.3], pole: [0, 0, -1] } },
  },

  'wger-1912': {
    camera: { azimuth: -40, elevation: 15 },
    // Core rotation: sitting back with the feet off the floor, turning to touch the floor beside one hip and then the other.
    start: { ...KNEES_UP_SIT, root: { pitch: -40, offset: [0, -0.75, 0] }, spine: { twist: -40 }, leg: { flex: 75, bend: 70, foot: 0 }, arm: { flex: 50, abduct: -10, bend: 20 }, hand: SOFT },
    end: { ...KNEES_UP_SIT, root: { pitch: -40, offset: [0, -0.75, 0] }, spine: { twist: 40 }, leg: { flex: 75, bend: 70, foot: 0 }, arm: { flex: 50, abduct: -10, bend: 20 }, hand: SOFT },
  },

  'wger-1711': {
    camera: { azimuth: -10, elevation: 30 },
    // Sleeper stretch: lying on one side, the lower arm out in front with the elbow bent and the forearm up, then the forearm pressed down.
    start: { root: { roll: 84 }, leg: { flex: 25, bend: 35, foot: 0 }, arm: HANG, armR: { flex: 90, bend: 90 }, hand: SOFT },
    end: { root: { roll: 84 }, leg: { flex: 25, bend: 35, foot: 0 }, arm: HANG, armR: { flex: 90, bend: 90, twist: -70 }, hand: SOFT },
  },

  'wger-1582': {
    camera: { azimuth: -10, elevation: 30 },
    // Side-lying internal rotation: on one side, the lower elbow bent at 90 degrees holding a weight, rotated in toward the belly.
    start: { root: { roll: 84 }, leg: { flex: 25, bend: 35, foot: 0 }, arm: HANG, armR: { flex: 90, bend: 90, twist: 60 }, hand: SOFT, handR: FIST },
    end: { root: { roll: 84 }, leg: { flex: 25, bend: 35, foot: 0 }, arm: HANG, armR: { flex: 90, bend: 90, twist: -30 }, hand: SOFT, handR: FIST },
    props: [{ kind: 'dumbbells', side: 'R' }],
  },

  'wger-1844': {
    camera: { azimuth: -40, elevation: 25 },
    // Frog stretch: on the elbows, the knees wide apart, rocking the hips back toward the feet.
    start: { root: { pitch: 85, offset: [0, -0.55, 0] }, spine: { neck: -15 }, leg: { flex: 70, abduct: 60, bend: 90, foot: -80 }, arm: { ik: [0.13, 0.035, 0.55], pole: [0.2, -1, -0.3] }, hand: { curl: 0.4, pronate: 90 } },
    end: { root: { pitch: 85, offset: [0, -0.55, -0.12] }, spine: { neck: -15 }, leg: { flex: 80, abduct: 60, bend: 100, foot: -80 }, arm: { ik: [0.13, 0.035, 0.55], pole: [0.2, -1, -0.3] }, hand: { curl: 0.4, pronate: 90 } },
  },

  'wger-2668': {
    camera: { azimuth: -40, elevation: 8 },
    // Single-leg balance with kettlebell circles: on one leg with the knee soft, a kettlebell passed round the body from hand to hand.
    start: { leg: { bend: 10, foot: 0 }, legR: { flex: -10, bend: 70, foot: -20 }, arm: HANG, armR: HANG, hand: FIST, handR: SOFT, props: [{ kind: 'kettlebell', side: 'L', hang: true }] },
    end: { leg: { bend: 10, foot: 0 }, legR: { flex: -10, bend: 70, foot: -20 }, arm: { flex: -20 }, armR: { flex: -20 }, hand: SOFT, handR: FIST, props: [{ kind: 'kettlebell', side: 'R', hang: true }] },
  },

  'wger-2447': {
    camera: { azimuth: -40, elevation: 12 },
    // Hip airplane: on one leg, the body tipped forward with the free leg straight out behind, then the hips turned open to the side.
    start: { root: { pitch: 80, offset: [0, -0.02, -0.1] }, spine: { neck: -20 }, leg: { ik: 'stand', pole: [0.2, 0, 1] }, legR: { foot: -20 }, arm: ON_HIPS, hand: SOFT },
    end: { root: { pitch: 80, roll: -30, offset: [0, -0.02, -0.1] }, spine: { neck: -20 }, leg: { ik: 'stand', pole: [0.2, 0, 1] }, legR: { foot: -20 }, arm: ON_HIPS, hand: SOFT },
  },

  'wger-1099': {
    camera: { azimuth: -30, elevation: 8 },
    // Dynamic side hold: a kettlebell hanging by a band at one side, standing on one leg and then the other.
    start: { leg: { foot: 0 }, legR: { flex: 30, bend: 60, foot: -10 }, arm: HANG, armR: { abduct: 20 }, hand: FIST, handR: SOFT },
    end: { leg: { flex: 30, bend: 60, foot: -10 }, legR: { foot: 0 }, arm: HANG, armR: { abduct: 20 }, hand: FIST, handR: SOFT },
    props: [{ kind: 'kettlebell', side: 'L', hang: true }],
  },

  'wger-1458': {
    camera: { azimuth: -10, elevation: 10 },
    // Cross-body cable Y-raise: a low pulley's handle held by the opposite hip, drawn up and out across the body like a sword.
    start: { arm: { ik: [-0.12, 0.85, 0.18], pole: [0, -1, 1] }, armR: HANG, hand: NEUTRAL, handR: SOFT },
    end: { arm: { abduct: 140, flex: 30 }, armR: HANG, hand: NEUTRAL, handR: SOFT },
    props: [{ kind: 'cable', from: [-0.85, 0.15, 0.1], side: 'L' }, { kind: 'box', min: [-1.0, 0, 0.03], max: [-0.86, 2.1, 0.17], look: 'frame' }],
  },

  'wger-1687': {
    camera: { azimuth: -40, elevation: 15 },
    // Bear crawl pull through: on the hands and toes, the knees hovering, one hand reaching under to drag a dumbbell across.
    start: BEAR,
    end: { ...BEAR, spine: { twist: -15 }, armR: { ik: [-0.3, 0.05, 0.25], pole: [0, 1, 0] }, handR: FIST },
  },

  'wger-57': {
    camera: { azimuth: -75, elevation: 10 },
    // Bear walk: on the hands and feet with the hips high, stepping a hand and the opposite foot forward together.
    start: { ...BEAR_HIGH, arm: { ik: [0.2, 0.015, 0.75], pole: [0.3, 0, -1] }, armR: { ik: [0.2, 0.015, 0.55], pole: [0.3, 0, -1] }, leg: { ik: [0.12, 0.08, -0.4], pole: [0, 0, 1], foot: 0 }, legR: { ik: [0.12, 0.08, -0.2], pole: [0, 0, 1], foot: 0 } },
    end: { ...BEAR_HIGH, arm: { ik: [0.2, 0.015, 0.55], pole: [0.3, 0, -1] }, armR: { ik: [0.2, 0.015, 0.75], pole: [0.3, 0, -1] }, leg: { ik: [0.12, 0.08, -0.2], pole: [0, 0, 1], foot: 0 }, legR: { ik: [0.12, 0.08, -0.4], pole: [0, 0, 1], foot: 0 } },
  },

  'wger-1286': {
    camera: { azimuth: -70, elevation: 9 },
    // Dynamic planche: from a straight-arm plank, the shoulders leaned far forward over the hands.
    start: PLANK_TOP,
    end: { plank: { shoulders: 'straight', forward: -0.22 }, arm: { pole: [0.5, 0.2, -1] }, hand: FLAT },
  },

  'wger-980': {
    camera: { azimuth: -20, elevation: 2 },
    // Commando pull-up: under a bar running front to back, one hand in front of the other, pulled up so the head passes beside the bar.
    start: { root: { pitch: -6, offset: [0, 0.29, 0] }, ground: false, leg: { flex: 15, bend: 75, foot: -35 }, arm: { ik: [0.0, 2.26, 0.08], pole: [0.8, -1, 0.5] }, armR: { ik: [0.0, 2.26, -0.08], pole: [0.8, -1, -0.5] }, hand: NEUTRAL },
    end: { root: { pitch: -10, offset: [0.12, 0.72, 0] }, ground: false, spine: { neck: -15 }, leg: { flex: 15, bend: 75, foot: -35 }, arm: { ik: [0.0, 2.26, 0.08], pole: [0.8, -1, 0.5] }, armR: { ik: [0.0, 2.26, -0.08], pole: [0.8, -1, -0.5] }, hand: NEUTRAL },
    props: [{ kind: 'post', from: [0, 2.26, -0.6], to: [0, 2.26, 0.6], radius: 0.016, held: true }],
  },

  'wger-1433': {
    camera: { azimuth: -30, elevation: 8 },
    // Reverse wood chops: a band anchored low at one side held like a bat, pulled up and across the body.
    start: { root: { pitch: 25, offset: [0, -0.1, -0.05] }, spine: { twist: 40 }, leg: { ik: 'stand', pole: [0.4, 0, 1] }, arm: { flex: 40, abduct: -10 }, hand: NEUTRAL },
    end: { spine: { twist: -40 }, arm: { flex: 135, abduct: -10 }, hand: NEUTRAL },
    props: [{ kind: 'band', from: [0.9, 0.3, 0.1], to: 'mid' }, { kind: 'post', from: [0.95, 0, 0.1], to: [0.95, 1.2, 0.1], radius: 0.03 }],
  },

  'wger-2663': {
    camera: { azimuth: -40, elevation: 10 },
    // Single-arm cable row with rotation: half kneeling, a low cable reached for with the body turned, then rowed back as the chest turns open.
    start: { ...HALF_KNEEL, spine: { twist: -30 }, arm: { ik: [0.0, 0.6, 0.6], pole: [0.3, -1, 0] }, armR: HANG, hand: NEUTRAL, handR: SOFT },
    end: { ...HALF_KNEEL, spine: { twist: 30 }, arm: { flex: -20, bend: 100 }, armR: HANG, hand: NEUTRAL, handR: SOFT },
    props: [{ kind: 'cable', from: [0.1, 0.2, 1.0], side: 'L' }, { kind: 'box', min: [-0.02, 0, 1.03], max: [0.22, 2.1, 1.17], look: 'frame' }],
  },

  'wger-1915': {
    camera: { azimuth: -30, elevation: 20 },
    // Quadruped hip abduction: on all fours with a band round the knees, one bent leg lifted out to the side.
    start: ALL_FOURS,
    end: { ...ALL_FOURS, leg: { flex: 83, abduct: 45, bend: 90, foot: -80 }, legR: ALL_FOURS.leg },
  },

  'wger-1475': {
    camera: { azimuth: -40, elevation: 15 },
    // Black widow knee slides: in a high plank, one knee drawn across under the body toward the opposite elbow.
    start: PLANK_TOP,
    end: { plank: { shoulders: 0.4 }, leg: { flex: 80, abduct: -25, bend: 100, foot: -30 }, legR: { foot: -60 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
  },

  'wger-1092': {
    camera: { azimuth: -40, elevation: 8 },
    // Bag training: in a guard in front of a heavy bag, then a straight punch thrown into it.
    start: { ...FIGHT_STANCE, arm: { flex: 40, abduct: 10, bend: 130 }, armR: { flex: 40, abduct: 10, bend: 130 } },
    end: { ...FIGHT_STANCE, spine: { twist: -20 }, arm: { flex: 85, abduct: 5, bend: 5 }, armR: { flex: 40, abduct: 10, bend: 130 } },
    props: [HEAVY_BAG],
  },

  Heavy_Bag_Thrust: {
    camera: { azimuth: -60, elevation: 8 },
    // Facing a heavy bag, the hands at the chest, then driving it away by straightening the arms.
    start: { ...STAGGER, arm: BALL_AT_CHEST, armR: BALL_AT_CHEST, hand: FLAT },
    end: { ...STAGGER, root: { pitch: 15 }, arm: { ik: { from: 'shoulder', offset: [-0.05, 0.02, 0.55] }, pole: [1, -1, 0] }, armR: { ik: { from: 'shoulder', offset: [-0.05, 0.02, 0.55] }, pole: [1, -1, 0] }, hand: FLAT },
    props: [{ kind: 'post', from: [0, 0.4, 0.62], to: [0, 1.6, 0.62], radius: 0.17 }],
  },

  Body_Tricep_Press: {
    camera: { azimuth: -70, elevation: 8 },
    // Leaning onto a bar at chest height, the elbows bent, then the arms straightened to push the body back up.
    start: { root: { pitch: 50 }, leg: { foot: -30 }, arm: { ik: [0.2, 1.0, 0.8], pole: [0.2, -1, -0.2] }, hand: OVERHAND },
    end: { root: { pitch: 35 }, leg: { foot: -20 }, arm: { ik: [0.2, 1.0, 0.8], pole: [0.2, -1, -0.2] }, hand: OVERHAND },
    props: [{ kind: 'post', from: [-0.6, 1.0, 0.82], to: [0.6, 1.0, 0.82], radius: 0.016, held: true }],
  },

  'Body-Up': {
    camera: { azimuth: -75, elevation: 10 },
    // From a forearm plank, the elbows pushed up off the floor until the arms are straight, the hands staying put.
    start: FOREARM_PLANK,
    end: { root: { pitch: 72, offset: [0, -0.42, 0.05] }, ground: false, spine: { neck: -15 }, leg: { foot: -20 }, arm: { ik: [0.13, 0.015, 0.75], pole: [0.2, -1, -0.3] }, hand: FLAT },
  },

  'wger-112': {
    camera: { azimuth: -75, elevation: 10 },
    // Body-ups: from a forearm plank, pushed up onto the hands until the arms are straight.
    start: FOREARM_PLANK,
    end: { root: { pitch: 72, offset: [0, -0.42, 0.05] }, ground: false, spine: { neck: -15 }, leg: { foot: -20 }, arm: { ik: [0.13, 0.015, 0.75], pole: [0.2, -1, -0.3] }, hand: FLAT },
  },

  Sled_Row: {
    camera: { azimuth: -70, elevation: 10 },
    // Facing a loaded sled with its straps in the hands, leaning back, then rowing the handles to the ribs.
    start: { root: { pitch: 20, offset: [0, -0.15, -0.1] }, leg: { ik: 'stand', pole: [0.3, 0, 1] }, arm: { flex: 70 }, hand: NEUTRAL },
    end: { root: { pitch: 10, offset: [0, -0.15, -0.1] }, leg: { ik: 'stand', pole: [0.3, 0, 1] }, arm: { flex: -20, bend: 100 }, hand: NEUTRAL },
    props: SLED_STRAPS,
  },

  Sled_Reverse_Flye: {
    camera: { azimuth: -40, elevation: 10 },
    // Facing a sled with its straps in the hands, the straight arms opened out to the sides.
    start: { root: { pitch: 15 }, arm: { flex: 85 }, hand: NEUTRAL },
    end: { root: { pitch: 15 }, arm: { abduct: 85, flex: 10 }, hand: NEUTRAL },
    props: SLED_STRAPS,
  },

  Sled_Overhead_Backward_Walk: {
    camera: { azimuth: -70, elevation: 10 },
    // Facing a sled, its straps held overhead, walking backward with long steps.
    start: { ...WALK[0], root: { pitch: -10 }, arm: { flex: 160 }, armR: { flex: 160 }, hand: NEUTRAL },
    end: { ...WALK[1], root: { pitch: -10 }, arm: { flex: 160 }, armR: { flex: 160 }, hand: NEUTRAL },
    props: SLED_STRAPS,
  },

  Sled_Overhead_Triceps_Extension: {
    camera: { azimuth: -70, elevation: 10 },
    // Facing away from a sled, its straps over the shoulders, the hands behind the head straightened out forward overhead.
    start: { root: { pitch: 25 }, leg: { foot: -20 }, arm: { flex: 160, bend: 130 }, hand: NEUTRAL },
    end: { root: { pitch: 25 }, leg: { foot: -20 }, arm: { flex: 150 }, hand: NEUTRAL },
    props: [{ kind: 'band', from: [0, 0.2, -1.1], to: 'L' }, { kind: 'band', from: [0, 0.2, -1.1], to: 'R' }, { kind: 'box', min: [-0.35, 0, -1.5], max: [0.35, 0.25, -1.05], look: 'frame' }],
  },

  Wrist_Roller: {
    camera: { azimuth: -60, elevation: 8 },
    // A wrist roller held out in front, a weight hanging from its cord, the wrists turned to roll the cord up.
    start: { arm: { flex: 88, abduct: 6 }, hand: { curl: 1, flex: -45, pronate: 170 } },
    end: { arm: { flex: 88, abduct: 6 }, hand: { curl: 1, flex: 50, pronate: 170 } },
    props: [{ kind: 'handle', length: 0.45 }, { kind: 'band', from: 'mid', to: [0, 0.55, 0.62], radius: 0.004 }, { kind: 'post', from: [0, 0.5, 0.62], to: [0, 0.55, 0.62], radius: 0.12 }],
  },

  Wrist_Rotations_with_Straight_Bar: {
    camera: { azimuth: -60, elevation: 8 },
    // A straight bar held out in front, palms down, then the wrists turned until the palms face up.
    start: { arm: { flex: 70, bend: 30, abduct: 6 }, hand: { curl: 1, pronate: 170 } },
    end: { arm: { flex: 70, bend: 30, abduct: 6 }, hand: { curl: 1, pronate: 10 } },
    props: [{ kind: 'handle', length: 1.0 }],
  },

  'wger-1877': {
    camera: { azimuth: -50, elevation: 12 },
    // Banded scapular retraction: a band held out in front on straight arms, the shoulder blades squeezed back.
    start: { spine: { reach: 0.03 }, arm: { ik: { from: 'shoulder', offset: [-0.04, 0, 0.6] }, pole: [1, -1, 0] }, hand: OVERHAND },
    end: { spine: { reach: -0.05 }, arm: { ik: { from: 'shoulder', offset: [-0.02, 0, 0.6] }, pole: [1, -1, 0] }, hand: OVERHAND },
    props: [{ kind: 'band', from: 'L', to: 'R' }],
  },

  Speed_Band_Overhead_Triceps: {
    camera: { azimuth: -70, elevation: 8 },
    // Standing on a band, its ends behind the head with the elbows up, then the arms straightened overhead.
    start: { arm: { flex: 165, abduct: 8, bend: 135 }, hand: OVERHAND },
    end: { arm: { flex: 170, abduct: 8 }, hand: OVERHAND },
    props: BANDS_UNDERFOOT,
  },

  Band_Good_Morning_Pull_Through: {
    camera: { azimuth: -70, elevation: 8 },
    // Facing away from a band anchored low behind, its end between the legs in both hands, hinged forward and then standing up.
    start: { root: { pitch: 70, offset: [0, -0.06, -0.24] }, spine: { neck: -20 }, leg: { ik: [0.17, 0.076, 0.02], pole: [0.3, 0, 1], foot: 0 }, arm: { ik: [0.03, 0.45, -0.05], pole: [0.5, 0, -1] }, hand: NEUTRAL },
    end: { leg: { ik: [0.17, 0.076, 0.02], pole: [0.3, 0, 1], foot: 0 }, arm: { ik: [0.03, 0.75, 0.15], pole: [0.5, 0, -1] }, hand: NEUTRAL },
    props: [{ kind: 'band', from: [0, 0.25, -1.0], to: 'mid' }, { kind: 'post', from: [0, 0, -1.03], to: [0, 0.6, -1.03], radius: 0.03 }],
  },

  Band_Hip_Adductions: {
    camera: { azimuth: -10, elevation: 10 },
    // Side-on to a post, a band from low on it round the near ankle, the leg pulled in across the other.
    start: { leg: { abduct: 28, foot: 0 }, legR: { foot: 0 }, arm: ON_HIPS, hand: SOFT },
    end: { leg: { abduct: -14, flex: 10, foot: 0 }, legR: { foot: 0 }, arm: ON_HIPS, hand: SOFT },
    props: [{ kind: 'post', from: [0.9, 0, 0], to: [0.9, 1.2, 0], radius: 0.03 }, { kind: 'band', from: [0.87, 0.15, 0], to: 'footL' }],
  },

  'wger-1241': {
    camera: { azimuth: -60, elevation: 12 },
    // Band dorsiflexion: sitting with one leg out, a band from an anchor in front round the top of the foot, the toes pulled back toward the shin.
    start: { ...LONG_SIT, leg: { flex: 85, foot: -25 } },
    end: { ...LONG_SIT, leg: { flex: 85, foot: 25 } },
    props: [{ kind: 'band', from: [0.1, 0.1, 1.35], to: 'footL' }, { kind: 'post', from: [0.1, 0, 1.38], to: [0.1, 0.3, 1.38], radius: 0.03 }],
  },

  'wger-1242': {
    camera: { azimuth: -60, elevation: 12 },
    // Band plantarflexion: sitting with one leg out, a band round the ball of the foot held in both hands, the foot pointed away against it.
    start: { ...LONG_SIT, leg: { flex: 85, foot: 20 }, arm: { ik: [0.12, 0.35, 0.42], pole: [1, -0.5, -0.5] }, hand: FIST },
    end: { ...LONG_SIT, leg: { flex: 85, foot: -30 }, arm: { ik: [0.12, 0.35, 0.42], pole: [1, -0.5, -0.5] }, hand: FIST },
    props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
  },

  'wger-1603': {
    camera: { azimuth: -75, elevation: 12 },
    // Leg curl with an elastic: face down, a band from an anchor behind round one ankle, the heel curled up toward the buttock.
    start: { ...PRONE, leg: { foot: -60 } },
    end: { ...PRONE, leg: { bend: 110, foot: -30 }, legR: { foot: -60 } },
    props: [{ kind: 'band', from: [0.1, 0.08, -1.45], to: 'footL' }, { kind: 'post', from: [0.1, 0, -1.48], to: [0.1, 0.3, -1.48], radius: 0.03 }],
  },

  Seated_Band_Hamstring_Curl: {
    camera: { azimuth: -75, elevation: 10 },
    // Sitting on a chair, a band from an anchor in front round one ankle, the straight leg curled down and back under the seat.
    start: { ...CHAIR_SIT, leg: { flex: 80, bend: 15, foot: 0 }, arm: SEAT_GRIP, hand: FIST },
    end: { ...CHAIR_SIT, leg: { flex: 80, bend: 120, foot: -20 }, arm: SEAT_GRIP, hand: FIST },
    props: [...CHAIR, { kind: 'band', from: [0.18, 0.15, 1.1], to: 'footL' }, { kind: 'post', from: [0.18, 0, 1.13], to: [0.18, 0.4, 1.13], radius: 0.03 }],
  },

  Prone_Manual_Hamstring: {
    camera: { azimuth: -75, elevation: 12 },
    // Face down, one knee bent, curling the heel toward the buttock against a partner's resistance.
    start: { ...PRONE, leg: { bend: 30, foot: -40 }, legR: { foot: -60 } },
    end: { ...PRONE, leg: { bend: 110, foot: -30 }, legR: { foot: -60 } },
  },

  Lunge_Sprint: {
    camera: { azimuth: -75, elevation: 6 },
    // From a deep lunge, jumping up and switching the legs in the air.
    start: {
      root: { offset: [0, -0.36, 0] },
      leg: { ik: [0.1, 0.076, 0.38], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.1, 0.11, -0.5], pole: [0, 0, 1], foot: -45 },
      arm: { flex: -30, bend: 60 },
      armR: { flex: 40, bend: 60 },
      hand: { curl: 0.5 },
    },
    end: { root: { offset: [0, 0.15, 0] }, ground: false, leg: { flex: -20, bend: 40, foot: -30 }, legR: { flex: 40, bend: 60, foot: -20 }, arm: { flex: 40, bend: 60 }, armR: { flex: -30, bend: 60 }, hand: { curl: 0.5 } },
  },

  Side_to_Side_Box_Shuffle: {
    camera: { azimuth: -15, elevation: 8 },
    // One foot on a low box beside, jumping across it to land with the other foot on top.
    start: { leg: { ik: [0.0, 0.33, 0.0], pole: [0.3, 0, 1], foot: 0 }, legR: { ik: [0.15, 0.076, 0], pole: [0, 0, 1], foot: 0 }, arm: { flex: 30, bend: 60 }, hand: SOFT },
    end: { root: { offset: [0.4, 0.2, 0] }, ground: false, leg: { flex: 20, bend: 40, foot: -20 }, legR: { flex: 30, bend: 50, foot: -20 }, arm: { flex: 70, bend: 40 }, hand: SOFT },
    props: [{ kind: 'box', min: [0.08, 0, -0.25], max: [0.42, 0.25, 0.25], look: 'step' }],
  },

  Bodyweight_Flyes: {
    camera: { azimuth: -40, elevation: 15 },
    // In a push-up position with the hands on rolling bars, the hands rolled out wide to lower the chest, then drawn back in.
    start: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 0.3, width: 0.38 }, arm: { pole: [0, 1, 0] }, hand: FLAT },
  },

  'One-Arm_High-Pulley_Cable_Side_Bends': {
    camera: { azimuth: -10, elevation: 10 },
    // Side-on to a high pulley, its handle in the near hand overhead, then bending away from it at the waist.
    start: { leg: { abduct: 6, foot: 0 }, arm: { abduct: 160 }, hand: NEUTRAL, armR: ON_HIPS, handR: SOFT },
    end: { leg: { abduct: 6, foot: 0 }, spine: { side: 28 }, arm: { abduct: 160 }, hand: NEUTRAL, armR: ON_HIPS, handR: SOFT },
    props: [{ kind: 'cable', from: [0.75, 2.2, 0.05], side: 'L' }, { kind: 'box', min: [0.78, 0, -0.02], max: [0.92, 2.3, 0.12], look: 'frame' }],
  },

  // Batch 56: the neck (spine.headTurn, headTilt) and the last stretches.
  Side_Neck_Stretch: {
    camera: { azimuth: -15, elevation: 8 },
    // The shoulders relaxed, the head tilted toward one shoulder, a hand over it adding a gentle pull.
    start: { arm: HANG, hand: SOFT },
    end: { spine: { headTilt: 32 }, arm: HANG, armR: { ik: { from: 'head', offset: [-0.09, 0.06, 0.0] }, pole: [1, 0.3, 0.3] }, hand: SOFT },
  },

  'wger-1007': {
    camera: { azimuth: -15, elevation: 8 },
    // Head turns: sitting tall, the head turned as far as it goes to one side, then to the other.
    start: { ...CHAIR_SIT, spine: { headTurn: -60 }, arm: { ik: [0.22, 0.5, 0.25], pole: [1, 0, 0] }, hand: FLAT },
    end: { ...CHAIR_SIT, spine: { headTurn: 60 }, arm: { ik: [0.22, 0.5, 0.25], pole: [1, 0, 0] }, hand: FLAT },
    props: CHAIR,
  },

  'wger-1939': {
    camera: { azimuth: -40, elevation: 8 },
    // Neck CARs: the head circled slowly, tipped to one side and round to look up the other way.
    start: { spine: { headTilt: 25, neck: 15 }, arm: HANG, hand: SOFT },
    end: { spine: { headTilt: -25, neck: -20 }, arm: HANG, hand: SOFT },
  },

  Shoulder_Raise: {
    camera: { azimuth: -30, elevation: 8 },
    // The arms relaxed at the sides, the shoulders raised up toward the ears, then lowered.
    start: { arm: HANG, hand: SOFT },
    end: { spine: { shrug: SHRUG }, arm: HANG, hand: SOFT },
  },

  Kneeling_Forearm_Stretch: {
    camera: { azimuth: -75, elevation: 10 },
    // Kneeling with the palms flat and the fingers pointing back toward the knees, then leaning back.
    start: { ...KNEELING, root: { pitch: 30, offset: [0, -0.4, -0.05] }, leg: { flex: 30, bend: 90, foot: -80 }, arm: { ik: [0.17, 0.015, 0.3], pole: [0.3, 0, -1] }, hand: { curl: 0, flex: -80, pronate: 170 } },
    end: { ...KNEELING, root: { pitch: 15, offset: [0, -0.45, -0.12] }, leg: { flex: 15, bend: 100, foot: -80 }, arm: { ik: [0.17, 0.015, 0.3], pole: [0.3, 0, -1] }, hand: { curl: 0, flex: -80, pronate: 170 } },
  },

  One_Arm_Against_Wall: {
    camera: { azimuth: -40, elevation: 10 },
    // Side-on to a wall, one bent arm up against it, then leaning the body in toward it.
    start: { arm: { ik: [0.45, 1.7, 0.05], pole: [1, -0.5, 0] }, hand: FLAT },
    end: { root: { offset: [0.05, 0, 0] }, spine: { side: -12 }, arm: { ik: [0.45, 1.7, 0.05], pole: [1, -0.5, 0] }, hand: FLAT },
    props: [{ kind: 'box', min: [0.5, 0, -0.6], max: [0.58, 2.2, 0.6], look: 'step' }],
  },

  Round_The_World_Shoulder_Stretch: {
    camera: { azimuth: -75, elevation: 8 },
    // A stick held wide behind the hips, palms down, then lifted up behind as far as it goes.
    start: { arm: { flex: -15, abduct: 30 }, hand: OVERHAND },
    end: { root: { pitch: 10 }, arm: { flex: -55, abduct: 30 }, hand: OVERHAND },
    props: [{ kind: 'handle', length: 1.3 }],
  },

  Side_Wrist_Pull: {
    camera: { azimuth: -15, elevation: 10 },
    // One arm crossed in front at hip level, its wrist held by the other hand, then pulled down and across.
    start: { arm: { ik: [-0.05, 0.85, 0.25], pole: [0, -1, 1] }, armR: { ik: [0.02, 0.85, 0.28], pole: [1, -1, 0] }, hand: SOFT, handR: { curl: 0.6 } },
    end: { spine: { side: 15 }, arm: { ik: [-0.2, 0.8, 0.2], pole: [0, -1, 1] }, armR: { ik: [-0.17, 0.8, 0.23], pole: [1, -1, 0] }, hand: SOFT, handR: { curl: 0.6 } },
  },

  Lower_Back_Curl: {
    camera: { azimuth: -75, elevation: 10 },
    // Face down with the arms out to the sides, then the chest lifted off the floor by the back alone.
    start: { ...PRONE, arm: { abduct: 70 }, hand: FLAT },
    end: { ...PRONE, spine: { lumbar: -18, chest: -15, neck: -10 }, arm: { abduct: 70 }, hand: FLAT },
  },

  One_Half_Locust: {
    camera: { azimuth: -60, elevation: 15 },
    // Face down, one knee bent and its foot held in the same hand, then the foot and chest lifted together.
    start: { ...PRONE, leg: { bend: 100, foot: -30 }, legR: { foot: -60 }, arm: { flex: -20, abduct: 10, bend: 20 }, armR: PRONE.arm, hand: { curl: 0.6 }, handR: FLAT },
    end: { ...PRONE, spine: { lumbar: -12, chest: -12, neck: -10 }, leg: { flex: -20, bend: 100, foot: -30 }, legR: { foot: -60 }, arm: { flex: -30, abduct: 10, bend: 20 }, armR: PRONE.arm, hand: { curl: 0.6 }, handR: FLAT },
  },

  Peroneals_Stretch: {
    camera: { azimuth: -40, elevation: 15 },
    // Sitting with one leg out and a strap round the foot, the foot pulled to turn its sole inward.
    start: { ...LONG_SIT, leg: { flex: 85, foot: 10 }, arm: { ik: [0.12, 0.35, 0.42], pole: [1, -0.5, -0.5] }, hand: FIST },
    end: { ...LONG_SIT, leg: { flex: 85, twist: -25, foot: 15 }, arm: { ik: [0.08, 0.35, 0.42], pole: [1, -0.5, -0.5] }, hand: FIST },
    props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
  },

  Posterior_Tibialis_Stretch: {
    camera: { azimuth: -40, elevation: 15 },
    // Sitting with one leg out and a strap round the foot, the foot pulled to turn its sole outward.
    start: { ...LONG_SIT, leg: { flex: 85, foot: 10 }, arm: { ik: [0.12, 0.35, 0.42], pole: [1, -0.5, -0.5] }, hand: FIST },
    end: { ...LONG_SIT, leg: { flex: 85, twist: 25, foot: 15 }, arm: { ik: [0.16, 0.35, 0.42], pole: [1, -0.5, -0.5] }, hand: FIST },
    props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
  },

  IT_Band_and_Glute_Stretch: {
    camera: { azimuth: -30, elevation: 35 },
    // On the back, a strap round one foot, the straight leg swung across the body toward the floor on the other side.
    start: { ...SUPINE, leg: { flex: 80, foot: 10 }, legR: { foot: 0 }, arm: { ik: { from: 'shoulder', offset: [-0.04, 0.45, 0.25] }, pole: [1, 0, -0.3] }, hand: FIST },
    end: { ...SUPINE, leg: { flex: 80, abduct: -45, foot: 10 }, legR: { foot: 0 }, arm: { ik: { from: 'shoulder', offset: [-0.2, 0.35, 0.3] }, pole: [1, 0, -0.3] }, hand: FIST },
    props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
  },

  Intermediate_Groin_Stretch: {
    camera: { azimuth: -30, elevation: 35 },
    // On the back, a strap round one foot, the straight leg swung out to the side as far as it goes.
    start: { ...SUPINE, leg: { flex: 80, foot: 10 }, legR: { foot: 0 }, arm: { ik: { from: 'shoulder', offset: [-0.04, 0.45, 0.25] }, pole: [1, 0, -0.3] }, hand: FIST },
    end: { ...SUPINE, leg: { flex: 60, abduct: 50, foot: 10 }, legR: { foot: 0 }, arm: { ik: { from: 'shoulder', offset: [0.15, 0.35, 0.3] }, pole: [1, 0, -0.3] }, hand: FIST },
    props: [{ kind: 'band', from: 'L', to: 'footL' }, { kind: 'band', from: 'R', to: 'footL' }],
  },

  Hip_Circles_prone: {
    camera: { azimuth: -30, elevation: 20 },
    // On the hands and knees, one bent knee lifted off the floor and circled out to the side and round.
    start: { ...ALL_FOURS, leg: { flex: 100, bend: 90, foot: -80 }, legR: ALL_FOURS.leg },
    end: { ...ALL_FOURS, leg: { flex: 70, abduct: 45, bend: 90, foot: -80 }, legR: ALL_FOURS.leg },
  },

  Platform_Hamstring_Slides: {
    camera: { azimuth: -70, elevation: 14 },
    // On the back with the heels on towels, the hips lifted, then the heels slid in toward the buttocks.
    start: { root: { pitch: -100, offset: [0, -0.62, 0] }, ground: false, leg: { flex: 5, foot: 10 }, arm: { abduct: 15 }, hand: FLAT },
    end: { root: { pitch: -114, offset: [0, -0.49, 0.04] }, leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 }, arm: { abduct: 15 }, hand: FLAT },
  },

  'wger-2531': {
    camera: { azimuth: -75, elevation: 8 },
    // Elbow lever: the hands on the floor by the hips, the elbows tucked into the belly, the body tipped forward until it balances level.
    start: { ...KNEELING, root: { pitch: 50, offset: [0, -0.42, 0] }, leg: { flex: 50, bend: 90, foot: -80 }, arm: { ik: [0.12, 0.015, 0.25], pole: [0, 1, -1] }, hand: { flat: true } },
    end: { root: { pitch: 92, offset: [0, -0.47, -0.05] }, ground: false, spine: { neck: -20 }, leg: { foot: -20 }, arm: { ik: [0.12, 0.015, 0.12], pole: [0, 1, -1] }, hand: FLAT },
  },

  'Push_Up_to_Side_Plank': {
    camera: { azimuth: -40, elevation: 15 },
    // A push-up, then turning onto one hand with the other arm reaching up into a side plank.
    start: { plank: { shoulders: 0.16 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 'straight', free: 'R' }, spine: { twist: -75 }, arm: { pole: [0.7, 0.2, -0.7] }, armR: { abduct: 160 }, hand: FLAT, handR: SOFT },
  },

  'wger-985': {
    camera: { azimuth: -40, elevation: 15 },
    // Push-up rotations: a push-up, then turning onto one hand with the other arm up toward the ceiling.
    start: { plank: { shoulders: 0.16 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 'straight', free: 'R' }, spine: { twist: -75 }, arm: { pole: [0.7, 0.2, -0.7] }, armR: { abduct: 160 }, hand: FLAT, handR: SOFT },
  },

  'wger-2530': {
    camera: { azimuth: -70, elevation: 9 },
    // Russian push-ups: lowered to the floor, then the body shifted forward with the chest low before pressing back up.
    start: { plank: { shoulders: 0.16, width: 0.12 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 0.2, width: 0.12, forward: -0.18 }, arm: { pole: [0.5, 0.2, -1] }, hand: FLAT },
  },

  Isometric_Wipers: {
    camera: { azimuth: -40, elevation: 15 },
    // In a wide push-up position, the weight shifted over to one hand, the elbow bending, then over to the other.
    start: { plank: { shoulders: 0.28, width: 0.3, widthR: 0.42 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 0.28, width: 0.42, widthR: 0.3 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
  },

  Wall_Walk: {
    camera: { azimuth: -80, elevation: 8 },
    // From a push-up position with the feet at a wall, walking the feet up the wall and the hands back toward it.
    start: { plank: { shoulders: 'straight' }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: {
      root: { pitch: 160, offset: [0, 0.2, 0] },
      ground: false,
      spine: { neck: -20 },
      leg: { foot: -40 },
      arm: { ik: [0.2, 0.015, 0.3], pole: [1, 0.3, -0.5] },
      hand: FLAT,
      props: [{ kind: 'box', min: [-0.7, 0, -0.55], max: [0.7, 2.2, -0.47], look: 'step' }],
    },
  },

  // Batch 57: windmills, side-lying foam rolling, one-hand ball throws, balls, machine shrugs.
  Kettlebell_Windmill: {
    camera: { azimuth: -15, elevation: 10 },
    // A kettlebell locked out overhead in one hand, then the hips pushed out and the body folded down sideways, the free hand to the foot.
    start: WINDMILL_TOP,
    end: WINDMILL_BOTTOM,
    props: [{ kind: 'kettlebell', side: 'L' }],
  },

  Advanced_Kettlebell_Windmill: {
    camera: { azimuth: -15, elevation: 10 },
    // A kettlebell locked out overhead, the hips pushed out toward it and the body folded down until the free hand touches the floor.
    start: WINDMILL_TOP,
    end: { ...WINDMILL_BOTTOM, spine: { side: 60, chest: 15 }, arm: { abduct: 120 }, armR: { ik: [0.0, 0.03, 0.2], pole: [1, 0, 0] } },
    props: [{ kind: 'kettlebell', side: 'L' }],
  },

  Double_Kettlebell_Windmill: {
    camera: { azimuth: -15, elevation: 10 },
    // One kettlebell locked out overhead and another hanging in the other hand, the body folded down sideways to lower the low bell to the foot.
    start: { ...WINDMILL_TOP, handR: FIST },
    end: { ...WINDMILL_BOTTOM, handR: FIST },
    props: [{ kind: 'kettlebell', side: 'L' }, { kind: 'kettlebell', side: 'R', hang: true }],
  },

  Bent_Press: {
    camera: { azimuth: -15, elevation: 10 },
    // A kettlebell racked at the shoulder, then the body leaned away and down under it until the arm is straight overhead.
    start: { leg: { abduct: 10, foot: 0 }, arm: { ik: { from: 'shoulder', offset: [0.0, 0.0, 0.12] }, pole: [0.5, -1, 0] }, armR: HANG, hand: { curl: 1, pronate: 90 }, handR: SOFT },
    end: WINDMILL_BOTTOM,
    props: [{ kind: 'kettlebell', side: 'L' }],
  },

  'Iliotibial_Tract-SMR': {
    camera: { azimuth: 0, elevation: 15 },
    // On one side, propped on the forearm, the outside of the bottom thigh on a foam roller, rolled from the hip toward the knee.
    start: { ...SIDE_PLANK_DOWN, root: { roll: 80, offset: [0, -0.6, 0] }, leg: { flex: 40, bend: 60, foot: 0 }, legR: { abduct: -8 }, props: [SIDE_ROLLER(0.25)] },
    end: { ...SIDE_PLANK_DOWN, root: { roll: 80, offset: [-0.25, -0.6, 0] }, leg: { flex: 40, bend: 60, foot: 0 }, legR: { abduct: -8 }, armR: { ik: [0.3, 0.035, 0.25], pole: [0, -1, -0.5] }, props: [SIDE_ROLLER(0.25)] },
  },

  'Peroneals-SMR': {
    camera: { azimuth: 0, elevation: 15 },
    // On one side, propped on the forearm, the outside of the lower leg on a foam roller, rolled from below the knee to the ankle.
    start: { ...SIDE_PLANK_DOWN, root: { roll: 80, offset: [0, -0.62, 0] }, leg: { flex: 40, bend: 60, foot: 0 }, legR: { abduct: -6 }, props: [SIDE_ROLLER(0.62)] },
    end: { ...SIDE_PLANK_DOWN, root: { roll: 80, offset: [-0.2, -0.62, 0] }, leg: { flex: 40, bend: 60, foot: 0 }, legR: { abduct: -6 }, armR: { ik: [0.35, 0.035, 0.25], pole: [0, -1, -0.5] }, props: [SIDE_ROLLER(0.62)] },
  },

  'Latissimus_Dorsi-SMR': {
    camera: { azimuth: 0, elevation: 20 },
    // On one side with the bottom arm overhead, a foam roller just under the armpit, rolled down along the side of the back.
    start: { root: { roll: 75, offset: [0, -0.62, 0] }, ground: false, leg: { flex: 20, bend: 40, foot: 0 }, legR: { flex: 20, bend: 40, foot: 0 }, arm: { flex: 40, bend: 60 }, armR: { abduct: 170 }, hand: FLAT, handR: SOFT, props: [SIDE_ROLLER(-0.42)] },
    end: { root: { roll: 75, offset: [0.12, -0.62, 0] }, ground: false, leg: { flex: 20, bend: 40, foot: 0 }, legR: { flex: 20, bend: 40, foot: 0 }, arm: { flex: 40, bend: 60 }, armR: { abduct: 170 }, hand: FLAT, handR: SOFT, props: [SIDE_ROLLER(-0.42)] },
  },

  'Brachialis-SMR': {
    camera: { azimuth: 0, elevation: 20 },
    // On one side with the lower arm along the body, the outside of the upper arm on a foam roller, rolled toward the elbow.
    start: { root: { roll: 70, offset: [0, -0.6, 0] }, ground: false, leg: { flex: 20, bend: 40, foot: 0 }, legR: { flex: 10, foot: 0 }, arm: { flex: 40, bend: 60 }, armR: { abduct: 100 }, hand: FLAT, handR: SOFT, props: [SIDE_ROLLER(-0.62)] },
    end: { root: { roll: 70, offset: [0.1, -0.6, 0] }, ground: false, leg: { flex: 20, bend: 40, foot: 0 }, legR: { flex: 10, foot: 0 }, arm: { flex: 40, bend: 60 }, armR: { abduct: 100 }, hand: FLAT, handR: SOFT, props: [SIDE_ROLLER(-0.62)] },
  },

  Adductor: {
    camera: { azimuth: -30, elevation: 25 },
    // Face down on the forearms, one leg bent out to the side with the inner thigh on a foam roller, rolled along it.
    start: { ...FOREARM_PRONE, leg: { flex: 40, abduct: 55, bend: 90, foot: -40 }, legR: { foot: -20 }, props: [{ kind: 'post', from: [0.38, 0.075, -0.45], to: [0.38, 0.075, 0.25], radius: 0.075 }] },
    end: { ...FOREARM_PRONE, root: { pitch: 82, offset: [-0.1, -0.6, 0] }, leg: { flex: 40, abduct: 55, bend: 90, foot: -40 }, legR: { foot: -20 }, props: [{ kind: 'post', from: [0.38, 0.075, -0.45], to: [0.38, 0.075, 0.25], radius: 0.075 }] },
  },

  'Neck-SMR': {
    camera: { azimuth: -60, elevation: 15 },
    // On the back with a roller behind the neck, the head turned slowly one way and then the other over it.
    start: { ...HOOK_LYING, spine: { headTurn: -35 }, props: [{ kind: 'post', from: [-0.25, 0.05, -0.68], to: [0.25, 0.05, -0.68], radius: 0.04 }] },
    end: { ...HOOK_LYING, spine: { headTurn: 35 }, props: [{ kind: 'post', from: [-0.25, 0.05, -0.68], to: [0.25, 0.05, -0.68], radius: 0.04 }] },
  },

  'Foot-SMR': {
    camera: { azimuth: -60, elevation: 15 },
    // Sitting on a chair, one foot rolling a small roller back and forth under the sole.
    start: { ...CHAIR_SIT, leg: { ik: [0.18, 0.12, 0.5], pole: [0.2, 1, 0.2], foot: 0 }, arm: SEAT_GRIP, hand: FIST },
    end: { ...CHAIR_SIT, leg: { ik: [0.18, 0.12, 0.38], pole: [0.2, 1, 0.2], foot: 0 }, arm: SEAT_GRIP, hand: FIST },
    props: [...CHAIR, { kind: 'post', from: [0.1, 0.03, 0.48], to: [0.26, 0.03, 0.48], radius: 0.03 }],
  },

  'One-Arm_Medicine_Ball_Slam': {
    camera: { azimuth: -60, elevation: 8 },
    // A staggered stance, a medicine ball in one hand wound up high overhead, then slammed down into the floor in front.
    start: { ...STAGGER, leg: { ik: [0.12, 0.076, -0.15], pole: [0, 0, 1], foot: -20 }, legR: { ik: [0.12, 0.076, 0.2], pole: [0, 0, 1], foot: 0 }, spine: { chest: -10 }, arm: { flex: 170, bend: 20 }, hand: BALL_HANDS },
    end: { root: { pitch: 50, offset: [0, -0.18, -0.15] }, spine: { neck: -20 }, leg: { ik: [0.12, 0.076, -0.15], pole: [0, 0, 1], foot: 0 }, legR: { ik: [0.12, 0.076, 0.2], pole: [0, 0, 1], foot: 0 }, arm: { flex: 60 }, armR: HANG, hand: BALL_HANDS, handR: SOFT },
    props: [{ kind: 'ball', side: 'L' }],
  },

  'Supine_One-Arm_Overhead_Throw': {
    camera: { azimuth: -70, elevation: 14 },
    // Lying with the knees bent, a medicine ball in one hand stretched back behind the head, then thrown up and forward as the body sits up.
    start: { ...HOOK_LYING, arm: { flex: 170 }, hand: BALL_HANDS },
    end: { ...HOOK_LYING, root: { pitch: -45, offset: [0, -0.75, 0] }, spine: { chest: 10 }, arm: { flex: 120 }, hand: BALL_HANDS },
    props: [{ kind: 'ball', side: 'L' }],
  },

  Return_Push_from_Stance: {
    camera: { azimuth: -70, elevation: 8 },
    // From an athletic stance, catching a medicine ball at the chest and pushing it straight back out.
    start: { root: { pitch: 30, offset: [0, -0.15, -0.06] }, spine: { neck: -15 }, leg: { ik: [0.18, 0.076, 0], pole: [0.4, 0, 1], foot: 0 }, arm: BALL_AT_CHEST, hand: BALL_HANDS },
    end: { root: { pitch: 20, offset: [0, -0.1, 0.05] }, leg: { ik: [0.18, 0.076, 0], pole: [0.4, 0, 1], foot: -15 }, arm: BALL_PUSHED, hand: BALL_HANDS },
    props: [MED_BALL],
  },

  Pyramid: {
    camera: { azimuth: -75, elevation: 10 },
    // Rolled forward over an exercise ball until the hips are the highest point, the hands and feet on the floor, then relaxing over it.
    start: { root: { pitch: 120, offset: [0, -0.2, 0] }, ground: false, spine: { chest: 15, neck: 10 }, leg: { flex: 80, foot: -20 }, arm: { ik: [0.2, 0.015, 0.62], pole: [0.3, 0, -1] }, hand: FLAT },
    end: { root: { pitch: 125, offset: [0, -0.22, 0] }, ground: false, spine: { chest: 25, neck: 15 }, leg: { flex: 85, bend: 10, foot: -20 }, arm: { ik: [0.2, 0.015, 0.55], pole: [0.3, 0, -1] }, hand: FLAT },
    props: [{ kind: 'ball', at: [0, 0.32, 0.08], radius: 0.32, look: 'step' }],
  },

  Chest_Stretch_on_Stability_Ball: {
    camera: { azimuth: -30, elevation: 20 },
    // On the hands and knees beside an exercise ball, one elbow on top of it with the arm out to the side, then the chest lowered.
    start: { ...ALL_FOURS, arm: { ik: [0.62, 0.62, 0.35], pole: [0, -1, 0] }, hand: SOFT, handR: FLAT },
    end: { ...ALL_FOURS, root: { pitch: 83, offset: [0, -0.42, 0] }, spine: { twist: -15 }, arm: { ik: [0.62, 0.62, 0.35], pole: [0, -1, 0] }, hand: SOFT, handR: FLAT },
    props: [{ kind: 'ball', at: [0.65, 0.3, 0.3], radius: 0.3, look: 'step' }],
  },

  'Calf-Machine_Shoulder_Shrug': {
    camera: { azimuth: -72, elevation: 6 },
    // Standing under a calf machine's shoulder pads, the arms by the sides, the shoulders shrugged up against them.
    start: { arm: HANG, hand: FIST, props: SHRUG_PADS(1.47) },
    end: { spine: { shrug: SHRUG }, arm: HANG, hand: FIST, props: SHRUG_PADS(1.52) },
    props: [{ kind: 'box', min: [-0.12, 0, -0.55], max: [0.12, 2, -0.41], look: 'frame' }],
  },

  Leverage_Shrug: {
    camera: { azimuth: -40, elevation: 8 },
    // Standing between a lever machine's handles, gripping them at the sides, then the shoulders shrugged up.
    start: { arm: { abduct: 6 }, hand: NEUTRAL, props: LEVER_HANDLES(0) },
    end: { spine: { shrug: SHRUG }, arm: { abduct: 6 }, hand: NEUTRAL, props: LEVER_HANDLES(SHRUG) },
    props: [{ kind: 'box', min: [-0.5, 0, -0.45], max: [0.5, 1.4, -0.31], look: 'frame' }],
  },

  Stomach_Vacuum: {
    camera: { azimuth: -75, elevation: 6 },
    // Standing tall with the hands on the hips, breathing out and drawing the belly in toward the spine, then holding it.
    start: { arm: ON_HIPS, hand: SOFT },
    end: { spine: { lumbar: 4, chest: -4 }, arm: ON_HIPS, hand: SOFT },
  },

  'wger-1828': {
    camera: { azimuth: -70, elevation: 14 },
    // Abdominal draw-in: on the back with the knees bent, the belly drawn in toward the spine and held.
    start: HOOK_LYING,
    end: { ...HOOK_LYING, spine: { lumbar: 5 } },
  },

  'wger-2555': {
    camera: { azimuth: -70, elevation: 14 },
    // Kegel exercise: on the back with the knees bent, the pelvic floor squeezed and lifted, then relaxed.
    start: HOOK_LYING,
    end: { ...HOOK_LYING, root: { pitch: -94, offset: [0, -0.742, 0] } },
  },

  Dumbbell_Lying_Pronation: {
    camera: { azimuth: -40, elevation: 25 },
    // Face down on a bench, one arm hanging off the side with a dumbbell, the forearm turned until the palm faces down.
    start: { ...PRONE_BENCH, hand: { curl: 1, pronate: 90 } },
    end: { ...PRONE_BENCH, hand: { curl: 1, pronate: 170 } },
    props: [{ kind: 'bench', from: 0.75, to: -0.9, top: 0.43, fit: 'under' }, { kind: 'dumbbells', side: 'L' }],
  },

  Dumbbell_Lying_Supination: {
    camera: { azimuth: -40, elevation: 25 },
    // Face down on a bench, one arm hanging off the side with a dumbbell, the forearm turned until the palm faces up.
    start: { ...PRONE_BENCH, hand: { curl: 1, pronate: 90 } },
    end: { ...PRONE_BENCH, hand: { curl: 1, pronate: 10 } },
    props: [{ kind: 'bench', from: 0.75, to: -0.9, top: 0.43, fit: 'under' }, { kind: 'dumbbells', side: 'L' }],
  },

  // Batch 58: dragon flags, plate pinches, side-lying stretches, front-lever pulls.
  Dragon_Flag: {
    camera: { azimuth: -75, elevation: 10 },
    // On a bench gripping it behind the head, the body held straight up from the shoulders, then lowered as one piece until nearly level.
    start: { ...DRAGON, root: { pitch: -160, offset: [0, 0.13, 0.08] } },
    end: { ...DRAGON, root: { pitch: -112, offset: [0, -0.17, 0.38] } },
    props: [{ kind: 'bench', from: 0.5, to: -0.55, top: 0.43 }],
  },

  Dragon_Flag_Negative: {
    camera: { azimuth: -75, elevation: 10 },
    // On a bench gripping it behind the head, the straight body lowered slowly from upright toward level.
    start: { ...DRAGON, root: { pitch: -160, offset: [0, 0.13, 0.08] } },
    end: { ...DRAGON, root: { pitch: -120, offset: [0, -0.1, 0.32] } },
    props: [{ kind: 'bench', from: 0.5, to: -0.55, top: 0.43 }],
  },

  Smith_Machine_Reverse_Calf_Raises: {
    camera: { azimuth: -70, elevation: 6 },
    // In a Smith machine, the bar across the back, standing on the heels with the toes raised as high as they go.
    start: { arm: ON_BACK, hand: FIST },
    end: { leg: { foot: 28 }, arm: ON_BACK, hand: FIST },
    props: [{ kind: 'barbell' }, { kind: 'rails' }],
  },

  Plate_Pinch: {
    camera: { azimuth: -30, elevation: 8 },
    // A weight plate pinched between the fingers and thumb at one side, held at arm's length.
    start: { arm: { abduct: 8 }, hand: { curl: 0.5, pronate: 90 }, armR: HANG, handR: SOFT },
    end: { spine: { side: -6 }, arm: { abduct: 8 }, hand: { curl: 0.7, pronate: 90 }, armR: HANG, handR: SOFT },
    props: [{ kind: 'plate', side: 'L' }],
  },

  Standing_Olympic_Plate_Hand_Squeeze: {
    camera: { azimuth: -30, elevation: 8 },
    // A plate gripped by its rim at one side, the fingers squeezed hard, then relaxed.
    start: { arm: { abduct: 8 }, hand: { curl: 0.5, pronate: 90 }, armR: HANG, handR: SOFT },
    end: { arm: { abduct: 8 }, hand: { curl: 0.9, pronate: 90 }, armR: HANG, handR: SOFT },
    props: [{ kind: 'plate', side: 'L' }],
  },

  'Side-Lying_Floor_Stretch': {
    camera: { azimuth: -10, elevation: 30 },
    // Lying on one side, the bottom knee bent in front, the top leg back, then the top arm reached long over the head.
    start: { root: { roll: 84 }, leg: { flex: -10, foot: 0 }, legR: { flex: 60, bend: 80, foot: 0 }, arm: HANG, armR: { flex: 90 }, hand: SOFT },
    end: { root: { roll: 84 }, leg: { flex: -10, foot: 0 }, legR: { flex: 60, bend: 80, foot: 0 }, arm: { flex: 175 }, armR: { flex: 90 }, hand: SOFT },
  },

  Side_Lying_Groin_Stretch: {
    camera: { azimuth: -10, elevation: 30 },
    // Lying on one side, the bottom knee bent, the top leg lifted up and held behind the knee.
    start: { root: { roll: 84 }, leg: { foot: 0 }, legR: { flex: 60, bend: 80, foot: 0 }, arm: HANG, armR: { flex: 150, bend: 120 }, hand: SOFT },
    end: { root: { roll: 84 }, leg: { flex: 40, abduct: 55, bend: 20, foot: 0 }, legR: { flex: 60, bend: 80, foot: 0 }, arm: { flex: 60, abduct: 40 }, armR: { flex: 150, bend: 120 }, hand: { curl: 0.6 } },
  },

  'wger-1252': {
    camera: { azimuth: -70, elevation: 5 },
    // Front lever pull-up: held level under the bar face up, then the chest pulled up toward it with the body kept straight.
    start: FRONT_LEVER_HOLD,
    end: { ...FRONT_LEVER_HOLD, root: { pitch: -90, offset: [0, 0.98, 0.22] }, arm: { ik: [0.24, 2.1, 0.08], pole: [0.5, -1, 0.3] } },
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  'wger-1248': {
    camera: { azimuth: -70, elevation: 5 },
    // Ice cream maker: from the top of a pull-up, pushed away with straight arms down into a front lever, and back.
    start: { root: { pitch: -18, offset: [0, 0.6, 0.02] }, ground: false, spine: { neck: -20 }, leg: { flex: 10, foot: -35 }, arm: { ik: [0.24, 2.1, 0.08], pole: [0.8, -1, 0.5] }, hand: OVERHAND },
    end: FRONT_LEVER_HOLD,
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  // Batch 59: the hard leftovers (bars on the shoulders, feet or in one hand; bands at the knees, hips and head).
  Frankenstein_Squat: {
    camera: { azimuth: -55, elevation: 8 },
    // A barbell resting on the front of the shoulders, the arms held straight out in front, squatting down with the torso upright.
    start: { leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 }, arm: { flex: 90, abduct: 6 }, hand: { curl: 0.2 } },
    end: {
      root: { pitch: 12, offset: [0, -0.44, -0.12] },
      spine: { lumbar: -4, neck: -5 },
      leg: { ik: [0.14, 0.076, -0.03], pole: [0.5, 0, 1], foot: 0, twist: 15 },
      arm: { flex: 102, abduct: 6 },
      hand: { curl: 0.2 },
    },
    props: [{ kind: 'barbell', on: 'shoulders' }],
  },

  'One-Arm_Side_Deadlift': {
    camera: { azimuth: -20, elevation: 10 },
    // Standing beside a barbell lying front to back, squatting down to grip its middle with one hand like a briefcase, then standing up.
    start: {
      root: { pitch: 25, offset: [0, -0.4, -0.1] },
      spine: { side: -10, neck: -10 },
      leg: { ik: [0.16, 0.076, 0], pole: [0.5, 0, 1], foot: 0, twist: 10 },
      arm: { ik: [0.33, 0.24, 0.05], pole: [1, 0, 0] },
      armR: { abduct: 25 },
      hand: NEUTRAL,
      handR: SOFT,
    },
    end: { leg: { ik: [0.16, 0.076, 0], pole: [0.5, 0, 1], foot: 0, twist: 10 }, arm: { abduct: 12 }, armR: { abduct: 25 }, hand: NEUTRAL, handR: SOFT },
    props: [{ kind: 'barbell', side: 'L', along: 'z' }],
  },

  'Smith_Machine_One-Arm_Upright_Row': {
    camera: { azimuth: -40, elevation: 8 },
    // In a Smith machine, the bar held in one hand in front of the thigh, pulled up to the chest with the elbow leading.
    start: { arm: { flex: 8, abduct: -4 }, armR: { abduct: 8 }, hand: OVERHAND, handR: SOFT },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.04, -0.06, 0.16] }, pole: [1, 0.8, -0.3] }, armR: { abduct: 8 }, hand: OVERHAND, handR: SOFT },
    props: [{ kind: 'barbell', side: 'L' }, { kind: 'rails', side: 'L' }],
  },

  Smith_Machine_Hip_Raise: {
    camera: { azimuth: -70, elevation: 12 },
    // On the back on a bench, the feet pressing a Smith machine bar up overhead, then the hips curled up off the bench.
    start: { ...BENCH_BACK, leg: { flex: 92, foot: 15 } },
    end: { ...BENCH_BACK, root: { pitch: -125, offset: [0, -0.24, 0.05] }, spine: { lumbar: 15 }, leg: { flex: 92, foot: 15 } },
    props: [{ kind: 'bench', from: 0.25, to: -0.95, top: 0.43 }, { kind: 'barbell', on: 'feet' }, { kind: 'rails', on: 'feet' }],
  },

  Smith_Machine_Leg_Press: {
    camera: { azimuth: -70, elevation: 12 },
    // On the back under a Smith machine bar, the feet on it with the knees to the chest, then pressed up until the legs are straight.
    start: { ...SUPINE, leg: { flex: 120, bend: 120, foot: 10 }, arm: { abduct: 20 } },
    end: { ...SUPINE, leg: { flex: 90, bend: 5, foot: 10 }, arm: { abduct: 20 } },
    props: [{ kind: 'barbell', on: 'feet' }, { kind: 'rails', on: 'feet' }],
  },

  Chain_Press: {
    camera: { azimuth: -68, elevation: 18 },
    // On a flat bench, handles with chains hanging from them pressed up from the chest, the chains lifting off the floor.
    start: { ...BENCH_BACK, arm: { ik: { from: 'shoulder', offset: [0.04, 0.56, 0.03] }, pole: [1, -1, 0] }, hand: FIST },
    end: { ...BENCH_BACK, arm: { ik: { from: 'shoulder', offset: [0.16, 0.12, 0.05] }, pole: [1, -1, 0] }, hand: FIST },
    props: [{ kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' }, ...CHAINS],
  },

  Chain_Handle_Extension: {
    camera: { azimuth: -68, elevation: 18 },
    // On a flat bench, the elbows pointing up and handles with chains in the hands, the elbows straightened to lift the chains.
    start: { ...BENCH_BACK, arm: { ik: { from: 'shoulder', offset: [0.06, 0.16, -0.16] }, pole: [0.2, 1, 1] }, hand: FIST },
    end: { ...BENCH_BACK, arm: { ik: { from: 'shoulder', offset: [0.06, 0.56, 0.06] }, pole: [0.2, 0.3, 1] }, hand: FIST },
    props: [{ kind: 'bench', from: 0.22, to: -0.98, top: 0.43, fit: 'under' }, ...CHAINS],
  },

  Plyo_Kettlebell_Pushups: {
    camera: { azimuth: -40, elevation: 12 },
    // A push-up with one hand on a kettlebell, then driving up hard and switching the hands across.
    start: { plank: { shoulders: 'straight', raiseR: 0.12 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT, handR: NEUTRAL },
    end: { plank: { shoulders: 0.2, raiseR: 0.12 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT, handR: NEUTRAL },
    props: [{ kind: 'kettlebell', side: 'R', hang: true }],
  },

  'wger-1581': {
    camera: { azimuth: -68, elevation: 18 },
    // Trap press: on the back, a barbell held straight up, then raised further by the shoulders alone.
    start: { ...HOOK_LYING, arm: { ik: { from: 'shoulder', offset: [0.12, 0.56, 0.02] }, pole: [1, -1, 0.3] }, hand: FIST },
    end: { ...HOOK_LYING, spine: { reach: 0.06 }, arm: { ik: { from: 'shoulder', offset: [0.12, 0.56, 0.02] }, pole: [1, -1, 0.3] }, hand: FIST },
    props: [{ kind: 'barbell', plates: 'small' }],
  },

  Hip_Lift_with_Band: {
    camera: { azimuth: -55, elevation: 14 },
    // On the back with the knees bent and a band over the hips pinned down at each side, the hips driven up into a bridge.
    start: { ...HOOK_LYING, leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 } },
    end: {
      root: { pitch: -114, offset: [0, -0.49, 0.04] },
      spine: { neck: 20, head: 6 },
      leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.3], foot: 0 },
      arm: { flex: -24 },
      hand: SOFT,
    },
    props: [{ kind: 'band', from: [0.45, 0.02, 0.05], to: 'hipL' }, { kind: 'band', from: 'hipL', to: 'hipR' }, { kind: 'band', from: [-0.45, 0.02, 0.05], to: 'hipR' }],
  },

  'wger-2494': {
    camera: { azimuth: -75, elevation: 8 },
    // Band terminal knee extension: a band from an anchor in front round the back of the front knee, the bent knee pulled straight against it.
    start: { leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 }, legR: { ik: [0.1, 0.09, -0.2], pole: [0, 0, 1], foot: -25 }, root: { offset: [0, -0.06, 0] }, arm: ON_HIPS, hand: SOFT },
    end: { leg: { ik: [0.1, 0.076, 0.25], pole: [0, 0, 1], foot: 0 }, legR: { ik: [0.1, 0.09, -0.2], pole: [0, 0, 1], foot: -25 }, root: { offset: [0, 0.0, 0.03] }, arm: ON_HIPS, hand: SOFT },
    props: [{ kind: 'band', from: [0.1, 0.45, 1.1], to: 'kneeL' }, { kind: 'post', from: [0.1, 0, 1.13], to: [0.1, 0.8, 1.13], radius: 0.03 }],
  },

  'wger-1842': {
    camera: { azimuth: -10, elevation: 25 },
    // Banded clamshell: in a side plank on the forearm with the knees bent, a band round the thighs, the top knee opened up.
    start: { ...SIDE_PLANK_UP, leg: { flex: 40, bend: 80, foot: 0 }, legR: { flex: 40, bend: 80, foot: 0 } },
    end: { ...SIDE_PLANK_UP, leg: { flex: 40, abduct: 35, bend: 80, foot: 0 }, legR: { flex: 40, bend: 80, foot: 0 } },
    props: [{ kind: 'band', from: 'kneeL', to: 'kneeR', radius: 0.012 }],
  },

  Seated_Head_Harness_Neck_Resistance: {
    camera: { azimuth: -70, elevation: 8 },
    // Sitting on the end of a bench leaning forward, hands on the knees, a weight hanging from a harness on the head: the head lowered, then raised.
    start: { ...CHAIR_SIT, root: { pitch: 50, offset: [0, -0.322, 0.02] }, spine: { neck: 30, head: 10 }, arm: { ik: [0.18, 0.5, 0.35], pole: [1, 0, -0.3] }, hand: FLAT, props: [...HARNESS([0, 0.25, 0.55])] },
    end: { ...CHAIR_SIT, root: { pitch: 50, offset: [0, -0.322, 0.02] }, spine: { neck: -25, head: -10 }, arm: { ik: [0.18, 0.5, 0.35], pole: [1, 0, -0.3] }, hand: FLAT, props: [...HARNESS([0, 0.4, 0.55])] },
    props: CHAIR,
  },

  'wger-1911': {
    camera: { azimuth: -78, elevation: 10 },
    // Cat plank: on the hands and toes with the knees just off the floor, the back rounded up and pushed away from the hands.
    start: BEAR,
    end: { ...BEAR, spine: { lumbar: 15, chest: 25, neck: 20, reach: 0.04 } },
  },

  'wger-1103': {
    camera: { azimuth: -75, elevation: 9 },
    // Walking bridge: bent over with the hands on the floor, then walking the hands forward with the hips kept in check.
    start: {
      root: { pitch: 120, offset: [0, 0, -0.15] },
      spine: { chest: 10, neck: 10 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.2, 0.015, 0.32], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
    end: { plank: { shoulders: 0.42 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
  },

  'wger-260': {
    camera: { azimuth: -40, elevation: 15 },
    // Full sit outs: from a high plank, onto one hand with the body turned, the opposite leg kicked through underneath and the free arm up.
    start: PLANK_TOP,
    end: {
      plank: { shoulders: 0.45, free: 'R' },
      spine: { twist: -45 },
      legR: { flex: 65, abduct: -40, bend: 95, foot: -20 },
      arm: { pole: [0.7, 0.2, -0.7] },
      armR: { flex: 120, abduct: 30 },
      hand: FLAT,
      handR: SOFT,
    },
  },

  'wger-1662': {
    camera: { azimuth: -15, elevation: 10 },
    // Cable triceps extension with internal rotation: a cable handle held at the opposite shoulder, the elbow straightened down across the body.
    start: { arm: { ik: [-0.12, 1.36, 0.14], pole: [0.3, -1, 1] }, armR: HANG, hand: NEUTRAL, handR: SOFT },
    end: { spine: { twist: -15 }, arm: { ik: [-0.32, 0.9, 0.28], pole: [0.3, -1, 1] }, armR: HANG, hand: NEUTRAL, handR: SOFT },
    props: [{ kind: 'cable', from: [-0.85, 1.7, 0.1], side: 'L' }, { kind: 'box', min: [-1.0, 0, 0.03], max: [-0.86, 2.1, 0.17], look: 'frame' }],
  },

  Cable_Judo_Flip: {
    camera: { azimuth: -20, elevation: 10 },
    // Side-on to a low pulley in a wide stance, a rope held low at the near side, then pulled up and over the far shoulder, the body turning away.
    start: { root: { pitch: 20, offset: [0, -0.12, -0.05] }, spine: { twist: 45 }, leg: { ik: [0.24, 0.076, 0], pole: [0.5, 0, 1], foot: 0 }, arm: { flex: 35, abduct: -10 }, hand: NEUTRAL },
    end: { spine: { twist: -50 }, leg: { ik: [0.24, 0.076, 0], pole: [0.5, 0, 1], foot: 0 }, arm: { flex: 110, abduct: -20, bend: 90 }, hand: NEUTRAL },
    props: [{ kind: 'cable', from: [0.9, 0.15, 0.1], rope: true }, { kind: 'box', min: [0.95, 0, 0.03], max: [1.09, 2.2, 0.17], look: 'frame' }],
  },

  Standing_Rope_Crunch: {
    camera: { azimuth: -70, elevation: 8 },
    // Back to a high pulley, the rope held over the shoulders at the upper chest, crunching the spine down.
    start: { arm: { ik: { from: 'shoulder', offset: [-0.06, -0.12, 0.14] }, pole: [1, -1, 0] }, hand: NEUTRAL },
    end: { root: { pitch: 15 }, spine: { lumbar: 20, chest: 35, neck: 15 }, arm: { ik: { from: 'shoulder', offset: [-0.06, -0.25, 0.2] }, pole: [1, -1, 0] }, hand: NEUTRAL },
    props: [{ kind: 'band', from: [0.12, 2.3, -0.45], to: 'L', radius: 0.004 }, { kind: 'band', from: [-0.12, 2.3, -0.45], to: 'R', radius: 0.004 }, { kind: 'box', min: [-0.12, 0, -0.65], max: [0.12, 2.4, -0.51], look: 'frame' }],
  },

  Cable_Russian_Twists: {
    camera: { azimuth: -40, elevation: 20 },
    // The shoulders on a stability ball, the hips up level and the feet on the floor, a cable handle held straight up, turned away from the pulley.
    start: { ...BALL_BRIDGE, spine: { twist: 35 } },
    end: { ...BALL_BRIDGE, spine: { twist: -35 } },
    props: [{ kind: 'ball', at: [0, 0.3, -0.5], radius: 0.3, look: 'step' }, { kind: 'cable', from: [0.95, 0.85, -0.45] }, { kind: 'handle', length: 0.14 }, { kind: 'box', min: [1.0, 0, -0.52], max: [1.14, 2.1, -0.38], look: 'frame' }],
  },

  Bosu_Ball_Cable_Crunch_With_Side_Bends: {
    camera: { azimuth: -55, elevation: 18 },
    // Lying arched back over a Bosu ball, low cable handles held by the head, crunching up and bending to one side.
    start: { root: { pitch: -100, offset: [0, -0.64, 0] }, ground: false, spine: { chest: -20, neck: -10 }, leg: { ik: [0.18, 0.076, 0.45], pole: [0, 1, 0.3], foot: 0 }, arm: LYING_HANDS_UP, hand: FIST },
    end: { root: { pitch: -100, offset: [0, -0.64, 0] }, ground: false, spine: { chest: 25, neck: 10, side: 18 }, leg: { ik: [0.18, 0.076, 0.45], pole: [0, 1, 0.3], foot: 0 }, arm: LYING_HANDS_UP, hand: FIST },
    props: [
      { kind: 'ball', at: [0, -0.05, -0.22], radius: 0.3, look: 'pad' },
      { kind: 'band', from: [0.25, 0.15, -1.4], to: 'L', radius: 0.004 },
      { kind: 'band', from: [-0.25, 0.15, -1.4], to: 'R', radius: 0.004 },
    ],
  },

  Downward_Facing_Balance: {
    camera: { azimuth: -75, elevation: 10 },
    // Face down over an exercise ball, the hands walked out on the floor, then the legs lifted level.
    start: { root: { pitch: 115, offset: [0, -0.18, 0] }, ground: false, spine: { neck: -15 }, leg: { flex: 55, foot: -30 }, arm: { ik: [0.2, 0.015, 0.62], pole: [0.3, 0, -1] }, hand: FLAT },
    end: { root: { pitch: 100, offset: [0, -0.16, -0.05] }, ground: false, spine: { neck: -15 }, leg: { flex: 5, foot: -30 }, arm: { ik: [0.2, 0.015, 0.75], pole: [0.3, 0, -1] }, hand: FLAT },
    props: [{ kind: 'ball', at: [0, 0.3, 0.02], radius: 0.3, look: 'step' }],
  },

  Barbell_Rollout_from_Bench: {
    camera: { azimuth: -75, elevation: 10 },
    // Kneeling on the end of a bench holding a loaded barbell on the floor in front, rolled out until the body is stretched long.
    start: { root: { pitch: 80, offset: [0, 0.02, 0] }, ground: false, spine: { neck: -10 }, leg: { flex: 80, bend: 90, foot: -80 }, arm: { ik: [0.22, 0.14, 0.62], pole: [0.3, 0, -1] }, hand: OVERHAND },
    end: { root: { pitch: 98, offset: [0, -0.22, 0.35] }, ground: false, spine: { neck: -15 }, leg: { flex: 30, bend: 30, foot: -80 }, arm: { ik: [0.22, 0.14, 1.45], pole: [0.3, -1, 0] }, hand: OVERHAND },
    props: [{ kind: 'box', min: [-0.18, 0, -0.75], max: [0.18, 0.43, 0.05], look: 'pad' }, { kind: 'barbell', plates: 'small' }],
  },

  Sledgehammer_Swings: {
    camera: { azimuth: -70, elevation: 8 },
    // In front of a tyre, a sledgehammer raised up over the shoulder, then swung down to strike the tyre.
    start: {
      ...STAGGER,
      spine: { chest: -8, twist: 15 },
      arm: { flex: 160, abduct: 10, bend: 40 },
      armR: { flex: 150, abduct: -5, bend: 50 },
      hand: FIST,
      handR: FIST,
      props: [{ kind: 'band', from: 'mid', to: [0.05, 2.25, -0.45], radius: 0.018 }, { kind: 'post', from: [-0.05, 2.25, -0.45], to: [0.15, 2.25, -0.45], radius: 0.06 }],
    },
    end: {
      ...STAGGER,
      root: { pitch: 45, offset: [0, -0.15, -0.1] },
      spine: { neck: -15 },
      arm: { flex: 55, abduct: -10 },
      armR: { flex: 55, abduct: -10 },
      hand: FIST,
      handR: FIST,
      props: [{ kind: 'band', from: 'mid', to: [0, 0.38, 0.9], radius: 0.018 }, { kind: 'post', from: [-0.1, 0.38, 0.9], to: [0.1, 0.38, 0.9], radius: 0.06 }],
    },
    props: [{ kind: 'post', from: [0, 0, 1.05], to: [0, 0.3, 1.05], radius: 0.42 }],
  },

  Dumbbell_Seated_Box_Jump: {
    camera: { azimuth: -75, elevation: 8 },
    // Sitting on a bench holding a dumbbell at the chest, then jumping up off it to land on a box in front.
    start: { ...CHAIR_SIT, arm: { ik: { from: 'shoulder', offset: [-0.12, -0.15, 0.2] }, pole: [1, -1, 0] }, hand: { curl: 0.8, pronate: 90 }, props: CHAIR },
    end: { root: { pitch: 25, offset: [0, 0.3, 0.75] }, ground: 'support', leg: { flex: 40, bend: 60, foot: 20 }, arm: { ik: { from: 'shoulder', offset: [-0.12, -0.15, 0.2] }, pole: [1, -1, 0] }, hand: { curl: 0.8, pronate: 90 } },
    props: [BOX(0.55, 1.0, 0.45), { kind: 'dumbbell' }],
  },

  'wger-1835': {
    camera: { azimuth: -40, elevation: 15 },
    // External rotation stretch: sitting with one knee raised out to the side, the elbow on it bent at 90 degrees with a weight, the forearm raised upright.
    start: { ...KNEES_UP_SIT, leg: { ik: [0.3, 0.076, 0.35], pole: [1, 1, 0], foot: 0 }, arm: { ik: [0.36, 0.55, 0.62], pole: [0.3, -1, -0.3] }, hand: FIST },
    end: { ...KNEES_UP_SIT, leg: { ik: [0.3, 0.076, 0.35], pole: [1, 1, 0], foot: 0 }, arm: { ik: [0.36, 0.82, 0.4], pole: [0.3, -1, -0.3] }, hand: FIST },
    props: [{ kind: 'dumbbells', side: 'L' }],
  },

  'On-Your-Back_Quad_Stretch': {
    camera: { azimuth: -30, elevation: 20 },
    // On the back along a bench, one leg hung over its side with the knee bent, the hand holding the top of the foot.
    start: { ...BENCH_BACK, leg: { flex: -10, abduct: 22, foot: 0 }, legR: BENCH_BACK.leg, arm: { abduct: 25 }, hand: SOFT },
    end: { ...BENCH_BACK, leg: { flex: -25, abduct: 22, bend: 120, foot: -20 }, legR: BENCH_BACK.leg, arm: { flex: -20, abduct: 30 }, hand: { curl: 0.6 } },
    props: [{ kind: 'bench', from: 0.6, to: -0.98, top: 0.43, fit: 'under' }],
  },

  'wger-1590': {
    camera: { azimuth: -20, elevation: 8 },
    // Arm and neck stretch: one hand drawing the head over toward the shoulder while the other arm reaches down and away.
    start: { arm: HANG, armR: HANG, hand: SOFT },
    end: { spine: { headTilt: -30 }, arm: { ik: { from: 'head', offset: [0.09, 0.07, 0.0] }, pole: [1, 0.3, 0.3] }, armR: { abduct: 25 }, hand: SOFT },
  },

  'wger-1589': {
    camera: { azimuth: -80, elevation: 8 },
    // Leg and hip stretch: in a low lunge with the hands down, the hips eased forward and down.
    start: LOW_LUNGE,
    end: { ...LOW_LUNGE, root: { pitch: 45, offset: [0, -0.5, 0.06] } },
  },

  Moving_Claw_Series: {
    camera: { azimuth: -75, elevation: 8 },
    // Running with a claw-like action: the heel kicked up toward the buttock as the leg comes through, the arms punching.
    start: { ...RUN[0], legR: { flex: -15, bend: 130, foot: -30 } },
    end: { ...RUN[1], leg: { flex: -15, bend: 130, foot: -30 } },
  },

  Hanging_Windshield_Wiper: {
    camera: { azimuth: -60, elevation: 10 },
    // Hanging from a bar with the straight legs raised in front, then swung over to one side and back through to the other.
    start: { ...BAR_HANG, spine: { twist: 20 }, leg: { flex: 95, abduct: 35, foot: -20 }, legR: { flex: 95, abduct: -35, foot: -20 } },
    end: { ...BAR_HANG, spine: { twist: -20 }, leg: { flex: 95, abduct: -35, foot: -20 }, legR: { flex: 95, abduct: 35, foot: -20 } },
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  Pigeon_Pose: {
    camera: { azimuth: -40, elevation: 15 },
    // From the hands and knees, one shin laid across in front, the other leg slid straight back, the chest held upright.
    start: ALL_FOURS,
    end: {
      root: { offset: [0, -0.66, 0] },
      ground: false,
      leg: { flex: 80, abduct: 20, bend: 110, twist: 70, foot: 0 },
      legR: { flex: -85, foot: -70 },
      arm: { ik: [0.25, 0.015, 0.2], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
  },

  Human_Flag: {
    camera: { azimuth: 0, elevation: 5 },
    // Gripping an upright pole, one hand high and one low: from the knees tucked in, the legs pushed out until the body is level like a flag.
    start: { ...FLAG, leg: { flex: 110, bend: 120, foot: -20 } },
    end: FLAG,
    props: [FLAG_POLE],
  },

  Tuck_Human_Flag: {
    camera: { azimuth: 0, elevation: 5 },
    // Standing beside an upright pole, one hand high and one low, then the hips jumped up sideways with the knees tucked to the chest.
    start: { arm: { ik: [-0.6, 1.9, 0], pole: [0, 0, 1] }, armR: { ik: [0.6, 0.95, 0], pole: [0, -1, 0] }, hand: NEUTRAL, spine: { side: -10 } },
    end: { ...FLAG, leg: { flex: 110, bend: 120, foot: -20 } },
    props: [FLAG_POLE],
  },

  German_Hang: {
    camera: { azimuth: -75, elevation: 6 },
    // Hanging from a bar, then turned back through the arms until the body hangs behind them with the feet pointing down.
    start: { ...BAR_HANG, leg: { flex: 6, foot: -35 } },
    end: GERMAN_HANG,
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  // Batch 60: the last leftovers.
  'wger-2613': {
    camera: { azimuth: -20, elevation: 35 },
    // 90/90 hip switches: sitting with one shin across in front and the other out to the side behind, then both knees swung over to switch.
    start: { ...SIT_90, leg: FRONT_90, legR: BACK_90 },
    end: { ...SIT_90, leg: BACK_90, legR: FRONT_90 },
  },

  'wger-1884': {
    camera: { azimuth: -20, elevation: 35 },
    // Shinbox stretch: sitting with one shin across in front and the other out to the side, then hinging forward over the front shin.
    start: { ...SIT_90, leg: FRONT_90, legR: BACK_90 },
    end: { ...SIT_90, root: { pitch: 30, offset: [0, -0.75, 0] }, spine: { chest: 15 }, leg: FRONT_90, legR: BACK_90, arm: { ik: [0.25, 0.015, 0.45], pole: [0.3, 0, -1] } },
  },

  'wger-312': {
    camera: { azimuth: -40, elevation: 12 },
    // Incline plank with alternate floor touch: a plank with the feet up on a gym ball, one foot moved off it to touch the floor at the side.
    start: { plank: { shoulders: 'straight', raise: -0.5 }, ground: false, leg: { foot: -40 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT, props: [{ kind: 'ball', on: 'feet', radius: 0.3, look: 'step' }] },
    end: { plank: { shoulders: 'straight', raise: -0.5 }, ground: false, leg: { foot: -40 }, legR: { flex: -20, abduct: 30, foot: -40 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT, props: [{ kind: 'ball', on: 'feet', radius: 0.3, look: 'step' }] },
  },

  London_Bridges: {
    camera: { azimuth: -75, elevation: 8 },
    // Standing on a locked bar holding a hanging rope, then leaning back with the body straight and walking the hands down the rope.
    start: { root: { offset: [0, 0.55, 0] }, ground: 'support', arm: { ik: [0.04, 1.85, 0.25], pole: [0.8, -1, 0] }, hand: NEUTRAL },
    end: { root: { pitch: -55, offset: [0, 0.45, -0.25] }, ground: false, spine: { neck: 15 }, leg: { flex: -55, foot: 30 }, arm: { ik: [0.04, 1.35, 0.25], pole: [0.8, -1, 0] }, hand: NEUTRAL },
    props: [
      { kind: 'box', min: [-0.5, 0.52, -0.12], max: [0.5, 0.56, 0.12], look: 'frame', support: true },
      { kind: 'post', from: [0, 0, 0.28], to: [0, 3.0, 0.28], radius: 0.02, held: true },
    ],
  },

  'One-Arm_Incline_Lateral_Raise': {
    camera: { azimuth: 10, elevation: 12 },
    // Lying sideways against an incline bench, a dumbbell in the top hand held across the body, then raised up and out.
    start: { root: { roll: 45, offset: [-0.1, -0.2, 0] }, ground: false, leg: { abduct: -5, foot: 0 }, arm: { abduct: -25, flex: 30 }, armR: { flex: 40, bend: 90 }, hand: NEUTRAL, handR: SOFT },
    end: { root: { roll: 45, offset: [-0.1, -0.2, 0] }, ground: false, leg: { abduct: -5, foot: 0 }, arm: { abduct: 100 }, armR: { flex: 40, bend: 90 }, hand: NEUTRAL, handR: SOFT },
    props: [{ kind: 'post', from: [-0.25, 0.25, -0.1], to: [-0.85, 1.3, -0.1], radius: 0.14 }, { kind: 'dumbbells', side: 'L' }],
  },

  Weighted_Ball_Side_Bend: {
    camera: { azimuth: 0, elevation: 15 },
    // Lying sideways over an exercise ball, the feet on the floor, a plate held by the head, then bending up off the ball.
    start: { ...BALL_SIDE, spine: { side: 25 } },
    end: { ...BALL_SIDE, spine: { side: -25 } },
    props: [{ kind: 'ball', at: [0.05, 0.3, 0], radius: 0.3, look: 'step' }, { kind: 'plate', side: 'L' }],
  },

  'wger-1630': {
    camera: { azimuth: -40, elevation: 8 },
    // Blaze: a mix of combat moves and strength work, here a guard with light dumbbells and a straight punch.
    start: { ...FIGHT_STANCE, arm: { flex: 40, abduct: 10, bend: 130 }, armR: { flex: 40, abduct: 10, bend: 130 } },
    end: { ...FIGHT_STANCE, spine: { twist: -20 }, arm: { flex: 85, abduct: 5, bend: 5 }, armR: { flex: 40, abduct: 10, bend: 130 } },
    props: [{ kind: 'dumbbells' }],
  },

  'wger-2483': {
    camera: { azimuth: -60, elevation: 15 },
    // Wall-hold rotation: floating face down holding the pool's edge, then the head turned to the side to breathe.
    start: { root: { pitch: 90, offset: [0, -0.2, -0.5] }, ground: false, leg: { flex: -5, foot: -60 }, arm: { ik: [0.15, 0.7, 0.55], pole: [0.3, 1, -0.3] }, armR: { flex: 10 }, hand: FIST, handR: SOFT },
    end: { root: { pitch: 90, roll: 15, offset: [0, -0.2, -0.5] }, ground: false, spine: { headTurn: 70 }, leg: { flex: -5, foot: -60 }, legR: { flex: 10, foot: -60 }, arm: { ik: [0.15, 0.7, 0.55], pole: [0.3, 1, -0.3] }, armR: { flex: 10 }, hand: FIST, handR: SOFT },
    props: [{ kind: 'box', min: [-0.8, 0, 0.6], max: [0.8, 0.7, 0.9], look: 'step' }],
  },

  'wger-1577': {
    camera: { azimuth: -10, elevation: 45 },
    // Bretzel stretch: lying on one side, the top knee bent forward on the floor and the bottom foot drawn back, then the chest turned open to the ceiling.
    start: { root: { roll: 84 }, leg: { flex: 90, bend: 90, foot: 0 }, legR: { flex: -15, bend: 120, foot: -30 }, arm: { flex: 60, bend: 20 }, armR: { flex: 70 }, hand: SOFT },
    end: { root: { roll: 84 }, spine: { twist: 60 }, leg: { flex: 90, bend: 90, foot: 0 }, legR: { flex: -15, bend: 120, foot: -30 }, arm: { abduct: 80, flex: -20 }, armR: { flex: 70 }, hand: SOFT },
  },

  Skin_the_Cat: {
    camera: { azimuth: -75, elevation: 6 },
    // Hanging from a bar, the knees tucked and pulled up through the arms, rolling back until the body hangs behind them.
    start: { ...BAR_HANG, root: { pitch: -60, offset: [0, 0.2, 0] }, leg: { flex: 120, bend: 110, foot: -20 } },
    end: GERMAN_HANG,
    props: [{ kind: 'bar', at: [0, 2.1, 0.08], length: 1.3 }],
  },

  'Toes-Assisted_Pull-Up': {
    camera: { azimuth: -55, elevation: 2 },
    // A pull-up with the toes kept on a box under the bar, the knees bent low at the start and pushing the body up.
    start: {
      root: { pitch: -8, offset: [0, 0.29, -0.04] },
      ground: false,
      leg: { ik: [0.12, 0.85, 0.12], pole: [0, 0, 1], foot: -55 },
      arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    end: {
      root: { pitch: -10, offset: [0, 0.75, 0.02] },
      spine: { neck: -20 },
      ground: false,
      leg: { ik: [0.12, 0.85, 0.12], pole: [0, 0, 1], foot: -55 },
      arm: { ik: [0.3, 2.26, 0.08], pole: [0.8, -1, 0.5] },
      hand: OVERHAND,
    },
    props: [
      { kind: 'bar', at: [0, 2.26, 0.08], length: 1.3 },
      { kind: 'box', min: [-0.25, 0, -0.05], max: [0.25, 0.66, 0.35], look: 'step' },
    ],
  },

  Half_Dip: {
    camera: { azimuth: -60, elevation: 6 },
    // Between parallel bars on straight arms, lowered only about halfway, the elbows bent to about 45 degrees.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 20, bend: 70, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { pitch: 8, offset: [0, 0.36, -0.02] },
      ground: false,
      leg: { flex: 15, bend: 75, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0.2, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  'Three-Quarter_Dip': {
    camera: { azimuth: -60, elevation: 6 },
    // As the half dip, lowered further, just short of the upper arms reaching level.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 20, bend: 70, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { pitch: 15, offset: [0, 0.28, -0.05] },
      ground: false,
      leg: { flex: 12, bend: 78, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0.3, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  'Deficit_Push-Up': {
    camera: { azimuth: -70, elevation: 9 },
    // As the push-up, the hands on two blocks, so the chest sinks below the hands at the bottom.
    start: { plank: { shoulders: 'straight', raise: 0.15, width: 0.05 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    end: { plank: { shoulders: 0.1, raise: 0.15, width: 0.05 }, arm: { pole: [0.7, 0.2, -0.7] }, hand: FLAT },
    props: [
      { kind: 'box', min: [0.21, 0, 0.25], max: [0.39, 0.15, 0.55], look: 'step' },
      { kind: 'box', min: [-0.39, 0, 0.25], max: [-0.21, 0.15, 0.55], look: 'step' },
    ],
  },

  Underhand_Dumbbell_Row: {
    camera: { azimuth: -66, elevation: 8 },
    // As the bent-over two-dumbbell row, the palms facing forward and the elbows kept close.
    start: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { flex: 70, abduct: 4 },
      hand: { curl: 1, pronate: 0 },
    },
    end: {
      root: { pitch: 70, offset: [0, -0.07, -0.29] },
      spine: { neck: -30, head: -15 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.3, 0.88, -0.04], pole: [0.3, 1, -0.6] },
      hand: { curl: 1, pronate: 0 },
    },
    props: [{ kind: 'dumbbells' }],
  },

  Dip_Bar_Knee_Raise: {
    camera: { azimuth: -62, elevation: 6 },
    // Held up between parallel bars on straight arms, the knees raised to the chest from hanging straight.
    start: { root: { offset: [0, 0.45, 0.02] }, ground: false, leg: { flex: 3, foot: -30 }, arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] }, hand: NEUTRAL },
    end: {
      root: { pitch: -12, offset: [0, 0.45, 0.02] },
      ground: false,
      spine: { lumbar: 10 },
      leg: { flex: 100, bend: 100, foot: -30 },
      arm: { ik: [0.25, 1.27, 0.04], pole: [0, 0.3, -1] },
      hand: NEUTRAL,
    },
    props: [{ kind: 'bars', top: 1.25, apart: 0.5, from: -0.35, to: 0.45 }],
  },

  Hand_Gripper_Squeeze: {
    camera: { azimuth: -35, elevation: 8 },
    // A hand gripper held in front, the hand open on its handles, then squeezed shut.
    start: { arm: { flex: 40, bend: 50 }, hand: { curl: 0.45, pronate: 90 }, armR: HANG, handR: SOFT },
    end: { arm: { flex: 40, bend: 50 }, hand: { curl: 1, pronate: 90 }, armR: HANG, handR: SOFT },
    props: [{ kind: 'ball', side: 'L', radius: 0.03, look: 'plate' }],
  },

  Grip_Ball_Squeeze: {
    camera: { azimuth: -35, elevation: 8 },
    // A soft ball held in front in one hand, then squeezed hard.
    start: { arm: { flex: 40, bend: 50 }, hand: { curl: 0.5, pronate: 90 }, armR: HANG, handR: SOFT },
    end: { arm: { flex: 40, bend: 50 }, hand: { curl: 0.85, pronate: 90 }, armR: HANG, handR: SOFT },
    props: [{ kind: 'ball', side: 'L', radius: 0.04, look: 'pad' }],
  },

  Thumb_Fist: {
    camera: { azimuth: -35, elevation: 8 },
    // The hand held out in front, open, then closed tight over the tucked thumb.
    start: { arm: { flex: 70, bend: 20 }, hand: { curl: 0, pronate: 90 }, armR: HANG, handR: SOFT },
    end: { arm: { flex: 70, bend: 20 }, hand: { curl: 1, pronate: 90 }, armR: HANG, handR: SOFT },
  },

  'Wrist_Push-Up': {
    camera: { azimuth: -70, elevation: 9 },
    // On all fours, the hands flat, then the shoulders rocked forward past the hands, bending the wrists back.
    start: ALL_FOURS,
    end: { ...ALL_FOURS, root: { pitch: 70, offset: [0, -0.4, 0.2] }, leg: { flex: 70, bend: 100, foot: -80 }, arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] } },
  },
};
