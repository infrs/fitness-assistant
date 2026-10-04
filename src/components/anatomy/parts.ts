// Names shared by the 3D model build script, the WebGL viewer and the screens.
// Plain TypeScript only: this file is imported by Node, the DOM component and React Native.

/** Muscle groups, named after the muscles in the exercise data (spaces become underscores). */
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

/** Organs that exist as meshes in the model. */
export const MODEL_ORGANS = ['brain', 'eyes', 'thyroid', 'heart', 'lungs', 'liver', 'digestion'] as const;

export type ModelOrganId = (typeof MODEL_ORGANS)[number];

/** Organs the viewer lets you tap in food mode (lungs are shown for context only). */
export const PICKABLE_ORGANS: readonly ModelOrganId[] = ['brain', 'eyes', 'thyroid', 'heart', 'liver', 'digestion'];

/**
 * Node names inside the generated GLB.
 * - `muscle-<group>`: selectable muscle groups; `muscle-other`: visible but not selectable
 * - `bones`, `skin`
 * - `organ-<organ>`
 */
export type ModelNodeName =
  | `muscle-${MuscleGroupId}`
  | 'muscle-other'
  | 'bones'
  | 'skin'
  | `organ-${ModelOrganId}`;

export type ViewerMode = 'muscles' | 'organs';

export type ViewSide = 'front' | 'back';
