// Scripted shot lists for capture mode (see useCapture.ts and the README): camera flights and
// layer changes on the 3D body, played in order, for recording clean clips of it.

import type { BodyAreaId } from '../data/bodyMap';
import type { MuscleGroupId, SubMuscleId } from '../data/muscles';
import type { OrganPartId } from '../data/organs';
import type { BodyFacing } from '../components/anatomy/cameraCommands';
import type { ViewerMode } from '../components/anatomy/parts';

/** What a step does, through the same actions as tapping in the app. */
type StepAction =
  // The whole body from the front with nothing picked, on the layer that's showing.
  | { do: 'home' }
  // Switch to another layer; the camera flies to where that layer was left (the whole body, at first).
  | { do: 'layer'; layer: ViewerMode }
  // Open a muscle group and frame it (muscles layer).
  | { do: 'group'; group: MuscleGroupId }
  // Pick a muscle of the open group and frame it; picking it again unpicks it (muscles layer).
  | { do: 'muscle'; muscle: SubMuscleId }
  // How many muscle layers are peeled away from the outside: 0 shows them all, 2 only the deepest.
  | { do: 'peel'; depth: number }
  // Open a body area and frame its parts, like the heart (organs layer).
  | { do: 'area'; area: BodyAreaId }
  // Pick an organ part and frame it; picking it again goes back to its area (organs layer).
  | { do: 'part'; part: OrganPartId }
  // Turn the body to face that way, keeping the zoom.
  | { do: 'face'; facing: BodyFacing }
  // Turn to look from any angle, keeping the zoom: 0 is the front, -90 the body's right, 180 the back.
  | { do: 'orbit'; azimuth: number }
  // Slide the layer's panel up or down (only seen with ui=sheet or ui=all).
  | { do: 'sheet'; open: boolean }
  // Nothing: just holds the shot.
  | { do: 'wait' };

/** One step of a shot list, and its timing. */
export type CaptureStep = StepAction & {
  /** How long this step's camera flight takes, in ms. Defaults to the list's `fly`. */
  fly?: number;
  /**
   * How long until the next step, in ms, counted from the start of this one. Defaults to the
   * list's `hold`. Keep it longer than `fly`, or the next step cuts the flight short.
   */
  hold?: number;
};

export interface ShotList {
  title: string;
  /** Default flight time for every step, in ms (the app itself flies in 750). */
  fly: number;
  /** Default time from one step to the next, in ms. */
  hold: number;
  steps: CaptureStep[];
}

export const SHOT_LISTS = {
  /** The tour from the brief: whole body → chest → one muscle → peel to the deep layer → organs → heart. */
  'chest-to-heart': {
    title: 'Chest muscles down to the heart',
    fly: 1400,
    hold: 2200,
    steps: [
      { do: 'home', hold: 1200 },
      { do: 'group', group: 'chest' },
      { do: 'muscle', muscle: 'pec_major_sternocostal', fly: 1200 },
      { do: 'peel', depth: 1, hold: 1500 },
      { do: 'peel', depth: 2, hold: 1800 },
      { do: 'layer', layer: 'organs', fly: 1600, hold: 1800 },
      { do: 'area', area: 'heart', fly: 1800, hold: 2400 },
      { do: 'part', part: 'left_ventricle', fly: 1400, hold: 2600 },
      { do: 'orbit', azimuth: -60, fly: 2400, hold: 3000 },
    ],
  },
  /** The abs, peeled layer by layer down to the deepest muscle. */
  'peel-abs': {
    title: 'Peeling the abs',
    fly: 1400,
    hold: 2000,
    steps: [
      { do: 'home', hold: 1000 },
      { do: 'group', group: 'abdominals', hold: 2200 },
      { do: 'peel', depth: 1, hold: 1600 },
      { do: 'peel', depth: 2, hold: 1600 },
      { do: 'muscle', muscle: 'transversus_abdominis', hold: 2600 },
      { do: 'peel', depth: 0, hold: 1600 },
    ],
  },
  /** A slow turn all the way round the body on the muscles, then again on the organs. */
  turntable: {
    title: 'Turntable, muscles then organs',
    fly: 2000,
    hold: 2100,
    steps: [
      { do: 'home', hold: 800 },
      { do: 'face', facing: 'right' },
      { do: 'face', facing: 'back' },
      { do: 'face', facing: 'left' },
      { do: 'face', facing: 'front' },
      // Only switch layers facing the front: the organs layer starts on the whole body from there.
      { do: 'layer', layer: 'organs', hold: 1400 },
      { do: 'face', facing: 'right' },
      { do: 'face', facing: 'back' },
      { do: 'face', facing: 'left' },
      { do: 'face', facing: 'front' },
    ],
  },
  /** Straight into the brain and its lobes. */
  brain: {
    title: 'Into the brain',
    fly: 1600,
    hold: 2200,
    steps: [
      { do: 'layer', layer: 'organs', fly: 1, hold: 1000 },
      { do: 'area', area: 'brain', fly: 1800, hold: 2400 },
      { do: 'part', part: 'frontal_lobe' },
      { do: 'part', part: 'cerebellum' },
      { do: 'orbit', azimuth: 90, fly: 2600, hold: 3000 },
    ],
  },
  /** Store screenshot: the whole body from the front, nothing picked (use ui=all). */
  'store-body': {
    title: 'Store: the whole body',
    fly: 900,
    hold: 1400,
    steps: [{ do: 'home', hold: 1500 }],
  },
  /** Store screenshot: the middle of the chest picked, with its panel open (use ui=all). */
  'store-chest': {
    title: 'Store: chest picked',
    fly: 900,
    hold: 1400,
    steps: [
      { do: 'home', hold: 600 },
      { do: 'group', group: 'chest' },
      { do: 'muscle', muscle: 'pec_major_sternocostal' },
      { do: 'sheet', open: true, hold: 1500 },
    ],
  },
  /** Store screenshot: the heart on the organs layer, with its panel open (use ui=all). */
  'store-heart': {
    title: 'Store: the heart',
    fly: 900,
    hold: 1400,
    steps: [
      { do: 'layer', layer: 'organs', fly: 1, hold: 800 },
      { do: 'area', area: 'heart' },
      { do: 'sheet', open: true, hold: 1500 },
    ],
  },
} satisfies Record<string, ShotList>;

export type ShotListName = keyof typeof SHOT_LISTS;

export function isShotListName(name: string): name is ShotListName {
  return Object.hasOwn(SHOT_LISTS, name);
}
