// Camera moves for the 3D body, built from the camera angles in the data files, so every
// layer flies the same way: open a group or area → frame it; pick a part → frame that part;
// tap it again → back to the group or area; back out of the group or area → back to the whole
// body. In the muscles and organs layers that's for taps on the body: picks from the panel's list
// leave the camera be, and so does the panel's X, which clears what's picked.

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
import type { Joint } from '../../data/joints';
import { PAIN_AREA_BY_ID, type Facing, type PainArea, type PainSpot } from '../../data/pains';
import type { CameraCommand, CameraPose, CameraShot } from './parts';

/**
 * The camera of a BodyViewer: the latest command, and a function that issues the next one,
 * optionally taking `duration` milliseconds to fly there.
 */
export function useCamera() {
  const [camera, setCamera] = useState<CameraCommand>({ to: 'home', key: 0 });
  const go = useCallback(
    (shot: CameraShot, duration?: number) => setCamera((current) => ({ ...shot, duration, key: current.key + 1 })),
    [],
  );
  return [camera, go] as const;
}

export const home = (): CameraShot => ({ to: 'home' });

/** Keeps the camera where it is, for changes that are a step of their own but don't move it. */
export const stay = (): CameraShot => ({ to: 'stay' });

/**
 * Where a pick was made: a tap on the body (or a scripted capture step, which stands in for one),
 * or the list in the panel. You're looking at what you tap, so the camera flies to it; a pick
 * from the list leaves the camera where you put it.
 */
export type PickedFrom = 'body' | 'list';

/** The camera move for a pick: `shot` for a tap on the body, none for a pick from the list. */
export const moveFor = (from: PickedFrom, shot: CameraShot): CameraShot => (from === 'body' ? shot : stay());

/** Which way the body faces on screen. Facing right shows its right side, so the camera looks from there. */
export type BodyFacing = 'front' | 'back' | 'left' | 'right';

export const FACING_AZIMUTHS: Record<BodyFacing, number> = { front: 0, back: 180, left: 90, right: -90 };

/** Turns the body to face that way, keeping the zoom. */
export const face = (facing: BodyFacing): CameraShot => ({ to: 'turn', azimuth: FACING_AZIMUTHS[facing] });

/** Which way the body faces from this view, if the camera is near one of the four; null in between. */
export function facingOf({ position, target }: CameraPose): BodyFacing | null {
  const azimuth = (Math.atan2(position[0] - target[0], position[2] - target[2]) * 180) / Math.PI;
  for (const [facing, angle] of Object.entries(FACING_AZIMUTHS) as [BodyFacing, number][]) {
    const off = Math.abs((((azimuth - angle) % 360) + 540) % 360 - 180);
    if (off < 12) return facing;
  }
  return null;
}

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

/**
 * Where the camera looks from for each side of a sore spot. On an arm or leg (the body's right
 * side), the inner side is seen at an angle from the front or back, past the other limb.
 */
const PAIN_AZIMUTHS: Record<'right' | 'both', Record<Facing, number>> = {
  right: {
    front: -15,
    back: -165,
    inner: 40,
    outer: -90,
    'front-inner': 20,
    'front-outer': -50,
    'back-inner': 160,
    'back-outer': -130,
    center: -30,
  },
  both: {
    front: 0,
    back: 180,
    inner: 90,
    outer: -90,
    'front-inner': 45,
    'front-outer': -45,
    'back-inner': 135,
    'back-outer': -135,
    center: -30,
  },
};

type PartsShot = Extract<CameraShot, { to: 'parts' }>;

/** Frames an area of aches and pains, like the knee. */
export function framePainArea(area: PainArea): PartsShot {
  return {
    to: 'parts',
    ids: area.on,
    joint: area.joint,
    minSize: area.size,
    azimuth: PAIN_AZIMUTHS[area.side][area.facing],
    frame: area.side,
  };
}

/** Frames a joint: as its aches and pains area does, or by its own view of the bones that meet there. */
export function frameJoint(joint: Joint): CameraShot {
  if (!joint.view) return framePainArea(PAIN_AREA_BY_ID[joint.aches]);
  const { meet, size, azimuth, frame } = joint.view;
  return { to: 'parts', ids: joint.bones, joint: meet, minSize: size, azimuth, frame };
}

/** Keeps the area framed and turns to the side its sore spot is on. */
export function framePainSpot(area: PainArea, spot: PainSpot): PartsShot {
  const facing = spot.facing === 'center' ? area.facing : spot.facing;
  return { ...framePainArea(area), azimuth: PAIN_AZIMUTHS[area.side][facing] };
}

export function framePart(id: OrganPartId): CameraShot {
  const part = ORGAN_PART_BY_ID[id];
  const { view } = BODY_AREA_BY_ID[part.area];
  const camera = ORGAN_PART_CAMERAS[id] ?? (view.kind === 'parts' ? view.camera : { azimuth: -20, frame: 'both' as const });
  return { to: 'parts', ids: [id], minSize: part.area === 'eyes' ? 0.06 : 0.1, ...camera };
}
