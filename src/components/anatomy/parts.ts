// Names shared by the 3D model build script, the WebGL viewer and the screens.
// Plain TypeScript with type-only imports: this file is imported by Node, the DOM component and React Native.

import type { GroupCamera, MuscleLayer, SubMuscleId } from '../../data/muscles';
import type { BodySex, OrganPartId } from '../../data/organs';

export type Vec3 = [x: number, y: number, z: number];

/** Where the camera is and the point it orbits around, in meters. */
export interface CameraPose {
  position: Vec3;
  target: Vec3;
}

/** A camera move. The viewer runs a command each time its `key` changes, so free movement is never overridden. */
export type CameraShot =
  /** Back to the starting view of the whole body. */
  | { to: 'home' }
  /** Turn around the body to look from `azimuth` degrees (0 = front, -90 = the body's right), keeping the zoom. */
  | { to: 'turn'; azimuth: number }
  /** Fly back to an exact view, as the viewer reported it. */
  | ({ to: 'pose' } & CameraPose)
  /**
   * Stay where it is. The viewer still reports where the camera rests, so a change that doesn't
   * move it (like peeling a muscle layer away) still counts as a step to undo.
   */
  | { to: 'stay' }
  /** Fly in to frame some parts (muscle ids or organ part ids, depending on the mode). */
  | ({
      to: 'parts';
      ids: string[];
      /** Frame at least this many meters, so small parts keep some context. */
      minSize?: number;
      /** Frame the joint where the two parts meet, rather than all of them. */
      joint?: boolean;
    } & GroupCamera);

export type CameraCommand = CameraShot & {
  key: number;
  /** How long the flight takes, in milliseconds; the usual pace when left out (scripted captures set it). */
  duration?: number;
};

/** A sore spot shown as a dot on the bones; the viewer places it from the bones' shapes. */
export interface PainMark {
  id: string;
  /** The bones it's on: with `joint`, the joint between the two. */
  on: string[];
  joint: boolean;
  /** The body's right arm or leg, or both sides (the spine). */
  side: 'right' | 'both';
  /** The side of those bones it's on: x toward the body's left (the inner side of a right limb), z forward. */
  facing: [x: number, z: number];
  /** A nudge from there, in meters: toward the body's left, up, forward. */
  shift: [x: number, y: number, z: number];
}

/** The bones layer showing aches and pains: the areas a tap can open, and the open area's spots. */
export interface PainLook {
  areas: { id: string; on: string[]; joint: boolean; side: 'right' | 'both'; size: number }[];
  marks: PainMark[];
  /** The dots' radius in meters, in step with how much of the body the area shows. */
  dotSize: number;
  picked: string | null;
}

/** A whole layer lit up on the body in food mode. */
export type GlowLayer = 'skin' | 'muscles' | 'vessels' | 'bones';

/**
 * Node names inside the generated GLB. Hyphens, because GLTFLoader strips "." and ":".
 * - `muscle-<sub-muscle>`: selectable muscles
 * - `muscle-other-<layer>`: visible but not selectable, by how deep they lie (see MuscleLayer)
 * - `muscle-sheets`: tendon sheets on top of the muscles, like the IT band; taps go through them
 * - `organ-<part>`: organ parts, bones, blood vessels, nerves and immune organs (see organs.ts)
 * - `detail-<kind>`: every other branch of the arteries, veins and nerves; shown, but taps pass through
 * - `skin`
 * - `<node>--male`, `<node>--female`: a part as it is in that sex's body, shown only for that
 *   sex (see SexedNode); `skin--male` and `skin--female` are the genitals, the rest of the skin is
 *   `skin`; `detail-arteries--male` and `detail-veins--male` the vessels of the penis and testes
 */
export type ModelNodeName =
  | `muscle-${SubMuscleId}`
  | `muscle-other-${MuscleLayer}`
  | 'muscle-sheets'
  | `organ-${OrganPartId}`
  | DetailNode
  | 'skin'
  | SexedNode;

/**
 * A part that differs between the sexes, as it is in one of them. The model's body is a man's;
 * for a woman's the build adds the female organs (and the skin of her genitals) and moves the
 * organs around them aside, like the bladder, so each of those comes in two.
 */
export type SexedNode = `${`organ-${OrganPartId}` | 'skin' | DetailNode}--${BodySex}`;

const SEX_SUFFIX = /--(male|female)$/;

/** The node a sexed node is a version of (`organ-urinary_bladder--female` → `organ-urinary_bladder`); others as they are. */
export function baseNode(node: ModelNodeName): Exclude<ModelNodeName, SexedNode> {
  return node.replace(SEX_SUFFIX, '') as Exclude<ModelNodeName, SexedNode>;
}

/** The sex a node's version is for, or null for a node every body has. */
export function nodeSex(node: ModelNodeName): BodySex | null {
  return (SEX_SUFFIX.exec(node)?.[1] as BodySex | undefined) ?? null;
}

/** The branches of each network that aren't named parts, by the kind of part they continue. */
export const DETAIL_NODES = {
  'detail-arteries': 'artery',
  'detail-veins': 'vein',
  'detail-nerves': 'nerve',
  /** Made by the build, as the source has no lymphatic vessels (see scripts/lib/lymphatics.ts). */
  'detail-lymph': 'lymph',
} as const;

export type DetailNode = keyof typeof DETAIL_NODES;

/**
 * How deep the muscle nodes that can't be tapped lie; tappable muscles carry their own layer
 * (see SUB_MUSCLES). The tendon sheets lie on top of everything.
 */
export const OTHER_MUSCLE_LAYERS: Record<'muscle-sheets' | `muscle-other-${MuscleLayer}`, MuscleLayer> = {
  'muscle-sheets': 1,
  'muscle-other-1': 1,
  'muscle-other-2': 2,
  'muscle-other-3': 3,
};

/**
 * The longest way around a muscle the model can say, in meters. The build writes each muscle's
 * girth as a share of this (its square root, to keep small muscles' exact), for the viewer to
 * space the fibres by (see scripts/lib/fibres.ts).
 */
export const MAX_GIRTH = 1.6;

/** Which layer of the body is shown and can be tapped. */
export type ViewerMode = 'muscles' | 'organs' | 'bones';
