// Training areas: the muscle groups the way they're trained in a gym (a back day covers the
// traps, the middle back, the lats and the lower back). The Exercises menu starts here, then
// narrows down to a group and a muscle.
//
// Imported by the app and the Node build scripts, so this file must not import anything at
// runtime (type-only imports are fine).

import type { GroupCamera, MuscleGroupId } from './muscles';

interface RegionDef {
  id: string;
  label: string;
  /** Most important first: the area's best-exercise list takes each group's top picks in turn, in this order. */
  groups: readonly MuscleGroupId[];
  /** How its picture frames it (see scripts/render-group-images.ts). */
  camera: GroupCamera;
}

export const REGIONS = [
  { id: 'chest', label: 'Chest', groups: ['chest'], camera: { azimuth: 0, frame: 'both' } },
  { id: 'back', label: 'Back', groups: ['lats', 'middle_back', 'traps', 'lower_back'], camera: { azimuth: 180, frame: 'both' } },
  { id: 'shoulders', label: 'Shoulders', groups: ['shoulders'], camera: { azimuth: -65, frame: 'right' } },
  { id: 'arms', label: 'Arms', groups: ['biceps', 'triceps', 'forearms'], camera: { azimuth: -70, frame: 'right' } },
  { id: 'abs', label: 'Abs', groups: ['abdominals'], camera: { azimuth: 0, frame: 'both' } },
  { id: 'glutes', label: 'Glutes & hips', groups: ['glutes', 'abductors'], camera: { azimuth: 180, frame: 'both' } },
  { id: 'legs', label: 'Legs', groups: ['quadriceps', 'hamstrings', 'adductors', 'calves'], camera: { azimuth: -30, frame: 'both' } },
  { id: 'neck', label: 'Neck', groups: ['neck'], camera: { azimuth: -50, frame: 'both' } },
] as const satisfies readonly RegionDef[];

export type Region = (typeof REGIONS)[number];
export type RegionId = Region['id'];

export const REGION_BY_ID = Object.fromEntries(REGIONS.map((r) => [r.id, r])) as Record<RegionId, Region>;
