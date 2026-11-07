// Holds and stretches for the 3D body: planche, lever and handstand progressions, isometric
// presses and pulls, and floor and standing stretches. Each is given as getting into the
// position (start) and holding it (end); a progression starts from the step before it.
// Same conventions as scripts/exercise-poses-3d.ts, which spreads these into EXERCISE_POSES_3D.

import type { ExercisePoses, Hand, Limb, Pose, V3 } from './exercise-poses-3d.ts';

const FLAT: Hand = { flat: true };
const OVERHAND: Hand = { curl: 1, pronate: 170 };
const HANG: Limb = { abduct: 3 };
const SOFT: Hand = { curl: 0.3 };
/** A bar overhead to hang from, as in the dead hang. */
const BAR: V3 = [0, 2.1, 0.08];
const BAR_PROP = { kind: 'bar', at: BAR, length: 1.3 } as const;

/** On all fours, as in the bird dog. */
const ALL_FOURS: Pose = {
  root: { pitch: 83, offset: [0, -0.37, 0] },
  spine: { head: 5 },
  leg: { flex: 83, bend: 90, foot: -80 },
  arm: { ik: [0.19, 0.004, 0.52], pole: [0.2, 0, -1] },
  hand: FLAT,
};
/** Sitting on the floor, the legs straight out in front. */
const LONG_SIT: Pose = {
  root: { offset: [0, -0.75, 0] },
  leg: { flex: 90, foot: 10 },
  arm: { ik: [0.24, 0.015, -0.05], pole: [0.3, 0, -1] },
  hand: FLAT,
};
/** Half kneeling: the right knee down, the left foot flat in front. */
const HALF_KNEEL: Pose = {
  root: { offset: [0, -0.4, 0] },
  leg: { ik: [0.13, 0.076, 0.42], pole: [0, 0.3, 1], foot: 0 },
  legR: { flex: 0, bend: 90, foot: -80 },
  arm: { ik: { onHips: [0.2, 0.05, 0.3] }, pole: [0.5, -0.3, -0.5] },
  hand: { curl: 0.2 },
};
/** Hanging from the bar on straight arms, the legs straight. */
const HANG_BAR: Pose = {
  root: { pitch: -6, offset: [0, 0.14, -0.03] },
  ground: false,
  leg: { flex: 6, foot: -35 },
  arm: { ik: [0.24, BAR[1], BAR[2]], pole: [0.8, -1, 0.5] },
  hand: OVERHAND,
};

// Planche: face down, level, held up on straight arms, the shoulders in front of the hands.
const planche = (leg: Limb, pitch = 90, chest = 8): Pose => ({
  root: { pitch, offset: [0, -0.29, 0] },
  ground: false,
  spine: { chest, neck: -15 },
  leg,
  arm: { ik: [0.2, 0.015, 0.36], pole: [0.3, 0, -1] },
  hand: FLAT,
});
const TUCK_PLANCHE: Pose = {
  root: { pitch: 75, offset: [0, -0.4, 0] },
  ground: false,
  spine: { chest: 25, neck: -15 },
  leg: { flex: 150, bend: 150, foot: -40 },
  arm: { ik: [0.2, 0.015, 0.36], pole: [0.3, 0, -1] },
  hand: FLAT,
};
const ADVANCED_TUCK_PLANCHE = planche({ flex: 90, bend: 120, foot: -40 });
const STRADDLE_PLANCHE = planche({ ik: [0.42, 0.6, -0.74], pole: [0, -1, 0], foot: -40 });

// Front lever: face up, level, hanging from the bar on straight arms.
const frontLever = (leg: Limb, chest = 0): Pose => ({
  root: { pitch: -90, offset: [0, 0.65, 0.45] },
  ground: false,
  spine: { chest, neck: 15 },
  leg,
  arm: { ik: [0.24, BAR[1], BAR[2]], pole: [0.5, 1, 0] },
  hand: OVERHAND,
});
const TUCK_FRONT_LEVER = frontLever({ flex: 130, bend: 140, foot: -30 }, 15);
const ADVANCED_TUCK_FRONT_LEVER = frontLever({ flex: 90, bend: 90, foot: -30 });
const STRADDLE_FRONT_LEVER = frontLever({ ik: [0.42, 1.54, 1.19], pole: [0, 1, 0], foot: -40 });

// Back lever: face down, level, the arms straight behind to the bar.
const backLever = (leg: Limb, chest = 0): Pose => ({
  root: { pitch: 90, offset: [0, 0.97, 0.1] },
  ground: false,
  spine: { chest, neck: -10 },
  leg,
  arm: { ik: [0.24, BAR[1], BAR[2]], pole: [0.5, 1, 0] },
  hand: OVERHAND,
});
const TUCK_BACK_LEVER = backLever({ flex: 130, bend: 140, foot: -30 }, 10);

/** A handstand, the hands under the shoulders. */
const HANDSTAND: Pose = {
  root: { pitch: 180, offset: [0, 0.27, 0] },
  ground: false,
  leg: { foot: -30 },
  arm: { ik: [0.2, 0.015, 0], pole: [1, 0.3, -0.5] },
  hand: FLAT,
};

/** Half kneeling, then the right knee slid back and hips forward with the front heel down: front split on the hands. */
const HALF_SPLIT: Pose = {
  root: { pitch: 70, offset: [0, -0.42, -0.05] },
  spine: { chest: 10, neck: -15 },
  leg: { flex: 135, foot: 15 },
  legR: { flex: 70, bend: 90, foot: -80 },
  arm: { ik: [0.2, 0.015, 0.5], pole: [0.3, 0, -1] },
  hand: FLAT,
};

/** Lying on the back, the knees bent and the feet flat. */
const HOOK_LYING: Pose = {
  root: { pitch: -90, offset: [0, -0.742, 0] },
  leg: { ik: [0.12, 0.076, 0.4], pole: [0, 1, 0.2], foot: 0 },
  arm: { abduct: 12 },
  hand: { curl: 0.2 },
};

export const HOLD_POSES: Record<string, ExercisePoses> = {
  Tuck_Planche: {
    camera: { azimuth: -75, elevation: 8 },
    // Crouched with the hands on the floor beside the hips, then leaning forward until the feet lift, the knees tucked in.
    start: {
      root: { pitch: 60, offset: [0, -0.55, 0] },
      ground: false,
      spine: { chest: 20, neck: -15 },
      leg: { ik: [0.14, 0.076, 0.0], pole: [0.3, 0, 1], foot: -30 },
      arm: { ik: [0.2, 0.015, 0.36], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
    end: TUCK_PLANCHE,
  },

  Advanced_Tuck_Planche: {
    camera: { azimuth: -75, elevation: 8 },
    // From the tuck planche, the back flattened level and the hips opened, the knees still bent under.
    start: TUCK_PLANCHE,
    end: ADVANCED_TUCK_PLANCHE,
  },

  Straddle_Planche: {
    camera: { azimuth: -135, elevation: 25 },
    // From the advanced tuck, the legs straightened out wide to the sides, level with the floor.
    start: ADVANCED_TUCK_PLANCHE,
    end: STRADDLE_PLANCHE,
  },

  Full_Planche: {
    camera: { azimuth: -75, elevation: 8 },
    // From the straddle, the legs brought together: the whole body straight and level on straight arms.
    start: STRADDLE_PLANCHE,
    end: planche({ abduct: 3, foot: -40 }),
  },

  Planche_Lean: {
    camera: { azimuth: -75, elevation: 8 },
    // In a push-up position on straight arms, then leaning the shoulders forward past the hands, up on the toes.
    start: {
      root: { pitch: 70, offset: [0, -0.46, 0] },
      ground: false,
      spine: { neck: -15 },
      leg: { foot: -30 },
      arm: { ik: [0.2, 0.015, 0.49], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
    end: {
      root: { pitch: 70, offset: [0, -0.48, 0.15] },
      ground: false,
      spine: { chest: 6, neck: -15 },
      leg: { foot: -65 },
      arm: { ik: [0.2, 0.015, 0.49], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
  },

  Frog_Stand: {
    camera: { azimuth: -70, elevation: 8 },
    // Squatting with the hands flat on the floor and the knees on the backs of the upper arms, then
    // leaning forward until the feet float.
    start: {
      root: { pitch: 55, offset: [0, -0.5, -0.05] },
      ground: false,
      spine: { chest: 20, neck: -20 },
      leg: { ik: [0.2, 0.076, 0.02], pole: [1, 0, 1], foot: -10 },
      arm: { ik: [0.17, 0.015, 0.4], pole: [0.6, 0, -1] },
      hand: FLAT,
    },
    end: {
      root: { pitch: 75, offset: [0, -0.43, 0.02] },
      ground: false,
      spine: { chest: 22, neck: -25 },
      leg: { flex: 135, abduct: 28, bend: 135, foot: -40 },
      arm: { ik: [0.17, 0.015, 0.4], pole: [0.6, 0, -1] },
      hand: FLAT,
    },
  },

  Tuck_Front_Lever: {
    camera: { azimuth: -75, elevation: 4 },
    // From a hang, the knees pulled to the chest and the bar pressed down until the back is level, face up.
    start: HANG_BAR,
    end: TUCK_FRONT_LEVER,
    props: [BAR_PROP],
  },

  Advanced_Tuck_Front_Lever: {
    camera: { azimuth: -75, elevation: 4 },
    // From the tuck front lever, the back flattened and the knees moved away until the hips are at 90°.
    start: TUCK_FRONT_LEVER,
    end: ADVANCED_TUCK_FRONT_LEVER,
    props: [BAR_PROP],
  },

  Straddle_Front_Lever: {
    camera: { azimuth: -135, elevation: 20 },
    // From the advanced tuck, the legs straightened out wide, the body straight and level.
    start: ADVANCED_TUCK_FRONT_LEVER,
    end: STRADDLE_FRONT_LEVER,
    props: [BAR_PROP],
  },

  Front_Lever: {
    camera: { azimuth: -75, elevation: 4 },
    // From the straddle, the legs brought together: the whole body straight and level, face up.
    start: STRADDLE_FRONT_LEVER,
    end: frontLever({ abduct: 3, foot: -40 }),
    props: [BAR_PROP],
  },

  Tuck_Back_Lever: {
    camera: { azimuth: -75, elevation: 4 },
    // From a hang, turned face down with the arms straight behind and the knees tucked, the back level.
    start: HANG_BAR,
    end: TUCK_BACK_LEVER,
    props: [BAR_PROP],
  },

  Back_Lever: {
    camera: { azimuth: -75, elevation: 4 },
    // From the tuck back lever, the body straightened out level, face down.
    start: TUCK_BACK_LEVER,
    end: backLever({ abduct: 3, foot: -40 }),
    props: [BAR_PROP],
  },

  Wall_Handstand_Hold: {
    camera: { azimuth: -110, elevation: 8 },
    // Facing the wall in a lunge, the arms overhead, then kicked up into a handstand with the heels on the wall.
    start: {
      root: { offset: [0, -0.2, -0.75] },
      ground: false,
      leg: { ik: [0.12, 0.076, -0.3], pole: [0.1, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.08, -1.1], pole: [0, 0, 1], foot: -40 },
      arm: { flex: 170, abduct: 6 },
      hand: { curl: 0.2 },
    },
    end: HANDSTAND,
    props: [{ kind: 'box', min: [-0.6, 0, 0.22], max: [0.6, 2.3, 0.3], look: 'frame' }],
  },

  'Chest-to-Wall_Handstand': {
    camera: { azimuth: -75, elevation: 8 },
    // Walking the feet up the wall from a push-up position, then the hands walked in until the chest
    // and toes face the wall, the body straight.
    start: {
      root: { pitch: 135, offset: [0, 0.11, 0.5] },
      ground: false,
      spine: { neck: -10 },
      leg: { foot: -30 },
      arm: { ik: [0.2, 0.015, 0.87], pole: [1, 0.3, -0.5] },
      hand: FLAT,
    },
    end: { ...HANDSTAND, leg: { foot: -60 }, spine: { neck: -10 } },
    props: [{ kind: 'box', min: [-0.6, 0, -0.32], max: [0.6, 2.3, -0.24], look: 'frame' }],
  },

  Isometric_Chest_Squeezes: {
    camera: { azimuth: -30, elevation: 6 },
    // The arms at the sides, then bent to 90° with the palms pressed together in front of the chest.
    start: { arm: HANG, hand: SOFT },
    end: {
      arm: { ik: { from: 'shoulder', offset: [-0.15, -0.14, 0.3] }, pole: [1, -0.3, -0.3] },
      hand: { curl: 0, pronate: 90 },
    },
  },

  Behind_Head_Chest_Stretch: {
    camera: { azimuth: -40, elevation: 8 },
    // Sitting tall, the hands behind the head, then the elbows pushed back as far as they go.
    start: { ...LONG_SIT, arm: { ik: { from: 'head', offset: [0.05, 0.03, -0.1] }, pole: [1, -0.2, 0.6] }, hand: { curl: 0.4 } },
    end: { ...LONG_SIT, spine: { chest: -6 }, arm: { ik: { from: 'head', offset: [0.07, 0.03, -0.11] }, pole: [0.7, 0, -1] }, hand: { curl: 0.4 } },
  },

  Elbows_Back: {
    camera: { azimuth: -110, elevation: 8 },
    // Standing tall, the hands on the lower back, fingers down, then the elbows pulled back together.
    start: { arm: { ik: { onHips: [0.12, 0.05, -0.2] }, pole: [1, 0, 0] }, hand: { curl: 0.1, pronate: 90 } },
    end: { spine: { chest: -6 }, arm: { ik: { onHips: [0.1, 0.05, -0.2] }, pole: [0.6, 0, -1] }, hand: { curl: 0.1, pronate: 90 } },
  },

  Childs_Pose: {
    camera: { azimuth: -78, elevation: 10 },
    // From all fours, the hips sat back onto the heels, the arms long on the floor and the forehead down.
    start: ALL_FOURS,
    end: {
      root: { pitch: 100, offset: [0, -0.61, -0.3] },
      spine: { chest: 8, neck: 5 },
      leg: { ik: [0.11, 0.08, -0.33], pole: [0, -1, 0.6], foot: -80 },
      arm: { ik: [0.22, 0.01, 0.75], pole: [0.3, 1, 0] },
      hand: FLAT,
    },
  },

  Downward_Dog: {
    camera: { azimuth: -78, elevation: 8 },
    // From all fours, the hips lifted up and back and the legs straightened: an upside-down V.
    start: ALL_FOURS,
    end: {
      root: { pitch: 133, offset: [0, -0.11, 0] },
      spine: { neck: 10 },
      leg: { ik: [0.12, 0.09, -0.37], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.2, 0.015, 0.8], pole: [0.5, -0.5, -1] },
      hand: FLAT,
    },
  },

  'wger-1450': {
    camera: { azimuth: -75, elevation: 10 },
    // Cobra: lying face down, the hands under the shoulders, then the chest pressed up, the hips down.
    start: {
      root: { pitch: 90, offset: [0, -0.74, 0] },
      leg: { foot: -60 },
      arm: { ik: [0.22, 0.01, 0.45], pole: [0.5, 1, -0.5] },
      hand: FLAT,
    },
    end: {
      root: { pitch: 90, offset: [0, -0.74, 0] },
      spine: { lumbar: -25, chest: -20, neck: -10 },
      leg: { foot: -60 },
      arm: { ik: [0.22, 0.01, 0.45], pole: [0.5, 1, -0.5] },
      hand: FLAT,
    },
  },

  Butterfly_Stretch: {
    camera: { azimuth: -30, elevation: 20 },
    // Sitting tall, the soles together and the knees out, holding the feet; then leaning forward from the hips.
    start: {
      root: { offset: [0, -0.75, 0] },
      leg: { ik: [0.06, 0.08, 0.36], pole: [1, 0.3, 0.3], foot: 0 },
      arm: { ik: [0.08, 0.12, 0.4], pole: [1, 0, 0] },
      hand: { curl: 0.6 },
    },
    end: {
      root: { pitch: 20, offset: [0, -0.75, 0] },
      spine: { chest: 15 },
      leg: { ik: [0.06, 0.08, 0.36], pole: [1, 0.3, 0.3], foot: 0 },
      arm: { ik: [0.08, 0.12, 0.4], pole: [1, 0, 0] },
      hand: { curl: 0.6 },
    },
  },

  Deep_Squat_Hold: {
    camera: { azimuth: -40, elevation: 8 },
    // Standing, the feet a little wide, then sat down low between the heels, the elbows pressing the knees out.
    start: { leg: { ik: [0.2, 0.076, 0.02], pole: [0.6, 0, 1], twist: 20, foot: 0 }, arm: HANG, hand: SOFT },
    end: {
      root: { pitch: 30, offset: [0, -0.55, -0.1] },
      spine: { chest: -10, neck: -10 },
      leg: { ik: [0.2, 0.076, 0.02], pole: [0.6, 0, 1], twist: 20, foot: 0 },
      arm: { ik: { from: 'shoulder', offset: [-0.15, -0.28, 0.3] }, pole: [1, -1, 0] },
      hand: { curl: 0.2, pronate: 90 },
    },
  },

  One_Knee_To_Chest: {
    camera: { azimuth: -75, elevation: 14 },
    // Lying on the back, both legs straight, then one knee pulled to the chest, the hands under it.
    start: { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { foot: 0 }, arm: { abduct: 12 }, hand: SOFT },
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

  Couch_Stretch: {
    camera: { azimuth: -78, elevation: 6 },
    // The back knee in the corner of a wall, its shin up the wall, the other foot forward: from leaning
    // over the front knee, the chest lifted upright.
    start: {
      root: { pitch: 35, offset: [0, -0.4, 0] },
      leg: { ik: [0.13, 0.076, 0.45], pole: [0, 0.3, 1], foot: 0 },
      legR: { flex: 35, bend: 155, foot: -60 },
      arm: { ik: [0.18, 0.5, 0.45], pole: [0.5, -0.3, -0.5] },
      hand: FLAT,
    },
    end: {
      root: { pitch: -5, offset: [0, -0.4, 0.02] },
      leg: { ik: [0.13, 0.076, 0.45], pole: [0, 0.3, 1], foot: 0 },
      legR: { flex: -12, bend: 160, foot: -60 },
      arm: { ik: { onHips: [0.2, 0.05, 0.3] }, pole: [0.5, -0.3, -0.5] },
      hand: { curl: 0.2 },
    },
    props: [{ kind: 'box', min: [-0.6, 0, -0.32], max: [0.6, 0.7, -0.24], look: 'step', fit: 'behind' }],
  },

  Standing_Toe_Touches: {
    camera: { azimuth: -78, elevation: 6 },
    // Standing, then bent at the waist with the legs straight, the upper body and arms hanging down.
    start: { arm: HANG, hand: SOFT },
    end: {
      root: { pitch: 95, offset: [0, 0, -0.15] },
      spine: { chest: 20, neck: 20 },
      leg: { ik: 'stand', pole: [0.25, 0, 1] },
      arm: { ik: [0.15, 0.22, 0.2], pole: [0.5, 0, -1] },
      hand: { curl: 0.2 },
    },
  },

  Seated_Floor_Hamstring_Stretch: {
    camera: { azimuth: -60, elevation: 14 },
    // Sitting with the left leg out straight and the right foot against the left inner thigh, then
    // leaning forward from the hips, reaching for the ankle.
    start: {
      root: { offset: [0, -0.75, 0] },
      leg: { flex: 90, foot: 10 },
      legR: { ik: [-0.03, 0.08, 0.36], pole: [1, 0.5, 0], foot: 0 },
      arm: { ik: [0.15, 0.2, 0.4], pole: [0.5, 0, -1] },
      armR: { ik: [0.24, 0.015, -0.05], pole: [0.3, 0, -1] },
      hand: SOFT,
      handR: FLAT,
    },
    end: {
      root: { pitch: 40, offset: [0, -0.75, 0] },
      spine: { chest: 20, neck: 10 },
      leg: { flex: 130, foot: 10 },
      legR: { ik: [-0.03, 0.08, 0.36], pole: [1, 0.5, 0], foot: 0 },
      arm: { ik: [0.12, 0.12, 0.8], pole: [1, 0, -0.5] },
      armR: { ik: [-0.06, 0.14, 0.78], pole: [1, 0, -0.5] },
      hand: { curl: 0.5 },
    },
  },

  Upward_Stretch: {
    camera: { azimuth: -30, elevation: 6 },
    // Standing, then both hands reached straight up overhead, the palms together.
    start: { arm: HANG, hand: SOFT },
    end: { arm: { ik: { from: 'shoulder', offset: [-0.155, 0.6, 0.02] }, pole: [1, 0, 0] }, hand: { curl: 0, pronate: 90 } },
  },

  Overhead_Triceps: {
    camera: { azimuth: -45, elevation: 8 },
    // Sitting tall: one arm raised straight up, then the elbow bent, the hand reaching down the back.
    start: { ...LONG_SIT, arm: { flex: 172, abduct: 4 }, hand: SOFT, armR: LONG_SIT.arm, handR: FLAT },
    end: { ...LONG_SIT, arm: { flex: 165, abduct: 8, bend: 150 }, hand: SOFT, armR: LONG_SIT.arm, handR: FLAT },
  },

  Chin_To_Chest_Stretch: {
    camera: { azimuth: -55, elevation: 8 },
    // Sitting, the fingers laced behind the head and the elbows forward, then the head pulled down to the chest.
    start: { ...LONG_SIT, arm: { ik: { from: 'head', offset: [0.04, 0.03, -0.1] }, pole: [0.5, -0.5, 1] }, hand: { curl: 0.4 } },
    end: { ...LONG_SIT, spine: { neck: 35, head: 15 }, arm: { ik: { from: 'head', offset: [0.04, 0.05, -0.1] }, pole: [0.3, -1, 1] }, hand: { curl: 0.4 } },
  },

  Calf_Stretch_Hands_Against_Wall: {
    camera: { azimuth: -78, elevation: 6 },
    // Facing a wall in a staggered stance, the hands on it, then leaning in with the back heel kept down.
    start: {
      root: { pitch: 8, offset: [0, -0.04, 0.1] },
      leg: { ik: [0.12, 0.076, 0.3], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.076, -0.1], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.22, 1.35, 0.75], pole: [0.5, -1, -0.5] },
      hand: { curl: 0, flex: -70 },
    },
    end: {
      root: { pitch: 15, offset: [0, -0.11, 0.15] },
      leg: { ik: [0.12, 0.076, 0.35], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.076, -0.25], pole: [0, 0, 1], foot: 0 },
      arm: { ik: [0.22, 1.3, 0.725], pole: [0.5, -1, -0.5] },
      hand: { curl: 0, flex: -70 },
    },
    props: [{ kind: 'box', min: [-0.7, 0, 0.815], max: [0.7, 2.0, 0.895], look: 'step' }],
  },

  Hug_Knees_To_Chest: {
    camera: { azimuth: -75, elevation: 14 },
    // Lying on the back, the knees bent, then both knees pulled up to the chest, the hands behind them.
    start: HOOK_LYING,
    end: {
      root: { pitch: -90, offset: [0, -0.742, 0] },
      spine: { neck: 10 },
      leg: { flex: 130, bend: 120, foot: -20 },
      arm: { ik: { from: 'hip', offset: [0.15, 0.25, -0.2] }, pole: [1, 0.5, 0] },
      hand: { curl: 0.6 },
    },
  },

  Lying_Hamstring: {
    camera: { azimuth: -75, elevation: 12 },
    // Lying flat on the back, then one straight leg raised toward the ceiling.
    start: { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { foot: 0 }, arm: { abduct: 12 }, hand: SOFT },
    end: { root: { pitch: -90, offset: [0, -0.742, 0] }, leg: { flex: 80, foot: 0 }, legR: { foot: 0 }, arm: { abduct: 12 }, hand: SOFT },
  },

  Middle_Split: {
    camera: { azimuth: -15, elevation: 15 },
    // Standing wide, the hands on the hips, then the feet slid apart until the hips are low, the hands on the floor in front.
    start: { leg: { abduct: 25, foot: 0 }, arm: { ik: { onHips: [0.2, 0.05, 0.3] }, pole: [0.5, -0.3, -0.5] }, hand: { curl: 0.2 } },
    end: {
      root: { pitch: 10, offset: [0, -0.74, 0] },
      spine: { chest: 10 },
      leg: { flex: 10, abduct: 86, foot: 10 },
      arm: { ik: [0.18, 0.015, 0.32], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
  },

  Front_Split: {
    camera: { azimuth: -85, elevation: 8 },
    // From a half split on the hands, the front heel slid forward and the back knee back until the hips are down.
    start: HALF_SPLIT,
    end: {
      root: { offset: [0, -0.74, 0] },
      spine: { neck: -5 },
      leg: { flex: 90, foot: 10 },
      legR: { flex: -88, foot: -80 },
      arm: { ik: [0.25, 0.015, 0.1], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
  },

  Half_Split: {
    camera: { azimuth: -85, elevation: 8 },
    // Half kneeling, then the front leg straightened, heel down, and hinged forward over it, the hands on the floor.
    start: HALF_KNEEL,
    end: HALF_SPLIT,
  },

  Pancake_Stretch: {
    camera: { azimuth: -30, elevation: 20 },
    // Sitting with the legs straight and wide, then hinged forward with a flat back, the hands walked out in front.
    start: {
      root: { offset: [0, -0.75, 0] },
      leg: { flex: 90, abduct: 40, foot: 15 },
      arm: { ik: [0.15, 0.015, 0.3], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
    end: {
      root: { pitch: 15, offset: [0, -0.75, 0] },
      spine: { lumbar: 25, chest: 25, neck: -10 },
      leg: { flex: 105, abduct: 40, foot: 15 },
      arm: { ik: [0.2, 0.015, 0.75], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
  },

  Standing_Biceps_Stretch: {
    camera: { azimuth: -75, elevation: 6 },
    // The hands clasped behind the back, the arms straight, then raised up behind.
    start: { arm: { flex: -20, abduct: -6 }, hand: { curl: 0.5, pronate: 170 } },
    end: { root: { pitch: 8 }, arm: { flex: -60, abduct: -6 }, hand: { curl: 0.5, pronate: 170 } },
  },

  Reverse_Tabletop: {
    camera: { azimuth: -80, elevation: 8 },
    // Sitting with the knees bent and the hands behind the hips, then the hips lifted until flat from the
    // knees to the shoulders, the head back.
    start: {
      root: { pitch: -30, offset: [0, -0.74, 0.04] },
      leg: { ik: [0.13, 0.076, 0.45], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.2, 0.015, -0.2], pole: [0, 0, -1] },
      hand: FLAT,
    },
    end: {
      root: { pitch: -90, offset: [0, -0.28, 0.04] },
      ground: false,
      spine: { neck: -20 },
      leg: { ik: [0.13, 0.076, 0.45], pole: [0, 1, 0.3], foot: 0 },
      arm: { ik: [0.2, 0.015, -0.46], pole: [0, 0, -1] },
      hand: FLAT,
    },
  },

  Puppy_Pose: {
    camera: { azimuth: -78, elevation: 10 },
    // From all fours, the hands walked forward and the chest lowered toward the floor, the hips kept over the knees.
    start: ALL_FOURS,
    end: {
      root: { pitch: 128, offset: [0, -0.37, 0] },
      spine: { chest: -30, neck: -25 },
      leg: { flex: 128, bend: 90, foot: -80 },
      arm: { ik: [0.2, 0.015, 0.95], pole: [0.3, 1, 0] },
      hand: FLAT,
    },
  },

  Runners_Stretch: {
    camera: { azimuth: -80, elevation: 8 },
    // A low lunge with the hands either side of the front foot, then the hips pushed back and up, the front leg straightened.
    start: {
      root: { pitch: 60, offset: [0, -0.45, 0] },
      spine: { chest: 10, neck: -15 },
      leg: { ik: [0.13, 0.076, 0.42], pole: [0, 0.3, 1], foot: 0 },
      legR: { ik: [0.12, 0.09, -0.65], pole: [0, 0, 1], foot: -50 },
      arm: { ik: [0.22, 0.015, 0.5], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
    end: {
      root: { pitch: 95, offset: [0, -0.25, -0.1] },
      spine: { chest: 15, neck: -5 },
      leg: { ik: [0.13, 0.076, 0.42], pole: [0, 0, 1], foot: 0 },
      legR: { ik: [0.12, 0.09, -0.65], pole: [0, 0, 1], foot: -50 },
      arm: { ik: [0.22, 0.015, 0.5], pole: [0.3, 0, -1] },
      hand: FLAT,
    },
  },
};
