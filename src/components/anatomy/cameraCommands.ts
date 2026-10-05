// Camera moves for the 3D body, built from the camera angles in the data files, so every
// layer flies the same way: open a group or area → frame it; pick a part → frame that part;
// tap it again → back to the group or area; close → back to the whole body.

import { useCallback, useState } from 'react';
import { BODY_AREA_BY_ID, type BodyAreaId } from '../../data/bodyMap';
import {
  MUSCLE_CAMERAS,
  MUSCLE_GROUP_BY_ID,
  SUB_MUSCLE_BY_ID,
  subMusclesOf,
  type MuscleGroupId,
  type SubMuscleId,
} from '../../data/muscles';
import { ORGAN_PART_BY_ID, ORGAN_PART_CAMERAS, partsOf, type OrganAreaId, type OrganPartId } from '../../data/organs';
import type { CameraCommand, CameraShot } from './parts';

/** The camera of a BodyViewer: the latest command, and a function that issues the next one. */
export function useCamera() {
  const [camera, setCamera] = useState<CameraCommand>({ to: 'home', key: 0 });
  const go = useCallback((shot: CameraShot) => setCamera((current) => ({ ...shot, key: current.key + 1 })), []);
  return [camera, go] as const;
}

export const home = (): CameraShot => ({ to: 'home' });

export function frameGroup(group: MuscleGroupId): CameraShot {
  return { to: 'parts', ids: subMusclesOf(group).map((m) => m.id), ...MUSCLE_GROUP_BY_ID[group].camera };
}

export function frameMuscle(id: SubMuscleId): CameraShot {
  const camera = MUSCLE_CAMERAS[id] ?? MUSCLE_GROUP_BY_ID[SUB_MUSCLE_BY_ID[id].group].camera;
  return { to: 'parts', ids: [id], minSize: 0.1, ...camera };
}

/** Frames a body area's parts; areas that aren't one place on the body show the whole body. */
export function frameArea(area: BodyAreaId): CameraShot {
  const { view } = BODY_AREA_BY_ID[area];
  if (view.kind !== 'parts') return home();
  return { to: 'parts', ids: view.frame ?? partsOf(area as OrganAreaId).map((p) => p.id), ...view.camera };
}

export function framePart(id: OrganPartId): CameraShot {
  const part = ORGAN_PART_BY_ID[id];
  const { view } = BODY_AREA_BY_ID[part.area];
  const camera = ORGAN_PART_CAMERAS[id] ?? (view.kind === 'parts' ? view.camera : { azimuth: 0, frame: 'both' as const });
  return { to: 'parts', ids: [id], minSize: part.area === 'eyes' ? 0.06 : 0.1, ...camera };
}
