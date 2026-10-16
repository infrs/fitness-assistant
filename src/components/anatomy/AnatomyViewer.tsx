'use dom';

// Interactive 3D body, rendered with three.js. On Android/iOS this runs inside a
// WebView (an Expo DOM component); on web it renders inline.
//
// Drag to rotate, pinch or scroll to zoom, two-finger drag to pan, tap to select.
// The screens steer the camera with commands (fly to these parts, back home, turn around);
// between commands the camera is entirely the user's.

import { IS_DOM, type DOMProps } from 'expo/dom';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { SUB_MUSCLE_BY_ID, SUB_MUSCLES, type MuscleGroupId, type MuscleLayer, type SubMuscleId } from '../../data/muscles';
import { ORGAN_PART_BY_ID, partsOf, type OrganAreaId, type OrganPart, type OrganPartId } from '../../data/organs';
import { ANATOMY_MODEL_GLB_BASE64 } from './model.generated';
import {
  DETAIL_NODES,
  OTHER_MUSCLE_LAYERS,
  type DetailNode,
  type CameraCommand,
  type CameraPose,
  type CameraShot,
  type GlowLayer,
  type ModelNodeName,
  type PainLook,
  type ViewerMode,
} from './parts';
import { createTissueMaterial, tissueUniforms } from './tissueShader';

export interface ViewerColors {
  background: string;
  muscle: string;
  muscleMuted: string;
  bone: string;
  skin: string;
  accent: string;
}

export interface AnatomyViewerProps {
  mode: ViewerMode;
  /** Ids of selected parts: muscle ids in muscle mode, organ part ids in organ and bone mode. */
  selected: string[];
  /** Ids kept at full strength while everything else fades back; null keeps everything as is. */
  bright: string[] | null;
  /** A whole layer to light up (organ mode). */
  glow: GlowLayer | null;
  /** Aches and pains on the bones (bone mode): spots to mark, and areas a tap opens. */
  pain: PainLook | null;
  /**
   * How many muscle layers are peeled away from the outside (muscle mode), from 0 to 2; see
   * MuscleLayer. The bones stay.
   */
  peel: number;
  /** Part ids hidden from view (organ and bone mode). */
  hidden: string[];
  /** The one part shown on its own, with everything else hidden; null shows everything. */
  isolated: string | null;
  /** A group of parts shown on their own (a muscle group, a body area); null shows everything. */
  isolatedGroup: string[] | null;
  /** Runs each time its `key` changes. */
  camera: CameraCommand;
  /** Pixels at the bottom covered by the app's panel; the body centers in the rest. */
  inset: number;
  colors: ViewerColors;
  /**
   * Painted behind the body instead of `colors.background`: a color, or 'transparent' (capture
   * mode, for compositing). Faded parts still fade toward `colors.background`.
   */
  backdrop?: string | null;
  onSelect: (id: string) => Promise<void>;
  onReady: () => Promise<void>;
  /** Each time the camera comes to rest: after a command, or after the user turned, zoomed or panned it. */
  onCameraSettled: (settled: { pose: CameraPose; byUser: boolean }) => Promise<void>;
  /** Parts to label on the plate; where they sit goes to `onAnchors`. Null labels nothing. */
  annotate: Annotate | null;
  /** Where the parts to label sit on screen, each time the view comes to rest; null as soon as it moves. */
  onAnchors: (anchors: Anchors | null) => Promise<void>;
  dom?: DOMProps;
}

/**
 * Parts to label, by id, and the side of the screen their labels go: a part on both sides of the
 * body (a pair of muscles) is labelled on its half toward that side, when both halves are as near.
 */
export interface Annotate {
  ids: string[];
  side: 'left' | 'right';
}

/** Where a labelled part sits on screen, in CSS pixels from the view's top left. */
export interface Anchor {
  /** A point on the part that the camera sees, or its middle when nothing of it shows. */
  at: [number, number];
  /** Its bounds on screen, left, top, right, bottom: what a label keeps clear of. */
  box: [number, number, number, number];
  /** Nothing of it shows from here: it lies under other parts. */
  deep: boolean;
}

export type Anchors = Record<string, Anchor>;

const KIND_COLORS = {
  organ: '#cc8888',
  artery: '#c3313c',
  vein: '#3d5fb4',
  nerve: '#e8cf6e',
  lymph: '#a3d17c',
} as const;

/** The lymph nodes are a deeper green than their vessels, so they stand out along them. */
const LYMPH_NODE_COLOR = '#5f9b3a';

/** Organ colors; vessels, nerves and lymph nodes use their kind's color, bones the theme's. */
const PART_COLORS: Partial<Record<OrganPartId, string>> = {
  frontal_lobe: '#e9b9b5',
  parietal_lobe: '#e2a9a5',
  temporal_lobe: '#edc4bf',
  occipital_lobe: '#dc9f9b',
  limbic_lobe: '#d6918c',
  insula: '#d38a86',
  cerebellum: '#d8958f',
  brainstem: '#e2b8a6',
  spinal_cord: '#efe0b0',
  sclera: '#f2efe8',
  cornea: '#d5e8ee',
  iris: '#7a5a43',
  lens: '#ebe5c8',
  retina: '#c8644f',
  thyroid_gland: '#c8565f',
  right_atrium: '#c13b46',
  right_ventricle: '#aa2d38',
  left_atrium: '#c6444e',
  left_ventricle: '#9c2531',
  liver_right_lobe: '#8e3b2f',
  liver_left_lobe: '#9b4638',
  caudate_lobe: '#82352a',
  gallbladder: '#6f9a4f',
  esophagus: '#d48f7e',
  stomach: '#dfa27f',
  duodenum: '#e6b38d',
  small_intestine: '#e9b896',
  appendix: '#d39a80',
  ascending_colon: '#cf9d7c',
  transverse_colon: '#d7a686',
  descending_colon: '#c99475',
  sigmoid_colon: '#c28b6c',
  pancreas: '#e6c37d',
  thymus: '#d8aaa0',
  spleen: '#7d3045',
  palatine_tonsils: '#d4848b',
  right_lung: '#e8a3a0',
  left_lung: '#e3999a',
  trachea_bronchi: '#e6c6bd',
};

/** Lightness shift per muscle group, so neighbouring groups read as separate areas. */
const GROUP_SHADES: Record<MuscleGroupId, number> = {
  chest: 0,
  shoulders: 0.05,
  biceps: -0.03,
  triceps: 0.02,
  forearms: 0.04,
  abdominals: 0.04,
  neck: -0.03,
  traps: 0.05,
  middle_back: -0.03,
  lats: 0.02,
  lower_back: -0.05,
  glutes: 0.03,
  abductors: -0.04,
  adductors: -0.04,
  quadriceps: 0.03,
  hamstrings: -0.02,
  calves: 0.04,
};

/** Within a group, alternate slightly so each muscle stands out from its neighbours. */
const SUB_STEPS = [0, 0.05, -0.04, 0.025, -0.02, 0.035];

const MUSCLE_SHADES = new Map<string, number>(
  SUB_MUSCLES.map((sub) => {
    const index = SUB_MUSCLES.filter((s) => s.group === sub.group).findIndex((s) => s.id === sub.id);
    return [`muscle-${sub.id}`, GROUP_SHADES[sub.group] + SUB_STEPS[index % SUB_STEPS.length]];
  }),
);

const HOME_TARGET = new THREE.Vector3(0, 0.9, 0);
const HOME_POSITION = new THREE.Vector3(0, 0.95, 3.7);

const isOtherMuscle = (node: ModelNodeName): node is keyof typeof OTHER_MUSCLE_LAYERS => node in OTHER_MUSCLE_LAYERS;

/** Muscle id of a model node, or null for anything that isn't a selectable muscle. */
function muscleId(node: ModelNodeName): SubMuscleId | null {
  if (!node.startsWith('muscle-') || isOtherMuscle(node)) return null;
  return node.slice('muscle-'.length) as SubMuscleId;
}

/** How deep a muscle node lies (1 = on top), or null for anything that isn't muscle. */
function muscleLayer(node: ModelNodeName): MuscleLayer | null {
  if (isOtherMuscle(node)) return OTHER_MUSCLE_LAYERS[node];
  const id = muscleId(node);
  return id ? SUB_MUSCLE_BY_ID[id].layer : null;
}

/** The organ part a model node shows, or null (muscles, skin, lungs). */
function organPart(node: ModelNodeName): OrganPart | null {
  if (!node.startsWith('organ-')) return null;
  return ORGAN_PART_BY_ID[node.slice('organ-'.length) as OrganPartId] ?? null;
}

type DetailKind = (typeof DETAIL_NODES)[DetailNode];

/** The kind of part a detail network carries on from (artery, vein or nerve), or null for any other node. */
const detailKind = (node: ModelNodeName): DetailKind | null => (node in DETAIL_NODES ? DETAIL_NODES[node as DetailNode] : null);

/** The area holding the named vessels or nerves each network branches from. */
const DETAIL_AREAS: Record<DetailKind, OrganAreaId> = { artery: 'heart', vein: 'heart', nerve: 'brain', lymph: 'immunity' };

/**
 * The named parts each network branches from. The network goes with them: it stays bright while
 * they are, shows when they're shown on their own, and hides when they're all hidden.
 */
const NETWORK_PARTS = Object.fromEntries(
  (Object.keys(DETAIL_AREAS) as DetailKind[]).map((kind) => [
    kind,
    partsOf(DETAIL_AREAS[kind])
      .filter((p) => p.kind === kind)
      .map((p) => p.id as string),
  ]),
) as Record<DetailKind, string[]>;

/** Part id the app uses for a model node in a given mode, or null if it can't be tapped. */
function partId(node: ModelNodeName, mode: ViewerMode): string | null {
  if (mode === 'muscles') return muscleId(node);
  const part = organPart(node);
  if (mode === 'bones') return part?.kind === 'bone' ? part.id : null;
  // In organ mode the bones are a whole-body system, like the muscles: never picked one by one.
  return part && part.kind !== 'bone' ? part.id : null;
}

function isGlowing(node: ModelNodeName, glow: GlowLayer | null): boolean {
  if (glow === 'skin') return node === 'skin';
  if (glow === 'muscles') return node.startsWith('muscle-');
  if (glow === 'bones') return organPart(node)?.kind === 'bone';
  if (glow === 'vessels') {
    const part = organPart(node);
    const kind = part?.kind ?? detailKind(node);
    return kind === 'artery' || kind === 'vein' || part?.area === 'heart';
  }
  return false;
}

// Note: GLTFLoader strips "." and ":" from node names, which is why model nodes use "-".
function decodeModel(): ArrayBuffer {
  const binary = atob(ANATOMY_MODEL_GLB_BASE64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
// Matches the panel's slide in the app.
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const INSET_DURATION = 280;

interface Look {
  mode: ViewerMode;
  selected: string[];
  bright: string[] | null;
  glow: GlowLayer | null;
  pain: PainLook | null;
  peel: number;
  hidden: string[];
  isolated: string | null;
  isolatedGroup: string[] | null;
  colors: ViewerColors;
  backdrop: string | null;
}

/** How near a tap must be to a spot's dot, in CSS pixels. */
const MARK_TAP_RADIUS = 28;
/** How far from an area a tap on a bone still opens it, in meters. */
const AREA_TAP_REACH = 0.08;

interface SceneApi {
  update(look: Look): void;
  move(shot: CameraShot, duration?: number): void;
  setInset(pixels: number): void;
  annotate(next: Annotate | null): void;
  dispose(): void;
}

function createScene(
  container: HTMLDivElement,
  onPick: (id: string) => void,
  onLoaded: () => void,
  onSettled: (pose: CameraPose, byUser: boolean) => void,
  onAnchors: (anchors: Anchors | null) => void,
): SceneApi {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.8;
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:none;';
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  // Soft studio reflections bring out the shape of each muscle; lights add direction.
  const pmrem = new THREE.PMREMGenerator(renderer);
  const environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  scene.environment = environment;
  scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 0.8));
  const key = new THREE.DirectionalLight(0xffffff, 2.0);
  key.position.set(1.5, 2.5, 3);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 1.0);
  rim.position.set(-1.5, 1.5, -3);
  scene.add(rim);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.02, 50);
  camera.position.copy(HOME_POSITION);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(HOME_TARGET);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.rotateSpeed = 0.9;
  controls.screenSpacePanning = true;
  controls.zoomToCursor = true;
  controls.minDistance = 0.12;
  controls.maxDistance = 5;
  controls.minPolarAngle = 0.25;
  controls.maxPolarAngle = Math.PI - 0.25;
  controls.update();

  const meshes = new Map<ModelNodeName, THREE.Mesh>();
  /** Each part's bounds in world space: all of it, and each side of the body (all of it if none there). */
  const bounds = new Map<ModelNodeName, { all: THREE.Box3; right: THREE.Box3; left: THREE.Box3 }>();
  /** See-through highlight drawn on top of everything, so a selected part is visible even inside others. */
  const xrays = new Map<ModelNodeName, THREE.Mesh>();
  const xrayMaterial = new THREE.MeshBasicMaterial({
    transparent: true,
    opacity: 0.3,
    depthTest: false,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  let look: Look | null = null;
  /** The last look as JSON. Props arrive as new objects with every message from the app. */
  let lookKey = '';

  // --- Rendering only when something changes, to save battery -----------------
  let frame = 0;
  let dirty = true;
  let idleFrames = 0;

  /** Camera move that orbits around the body (instead of cutting through it). */
  let flight: {
    fromTarget: THREE.Vector3;
    toTarget: THREE.Vector3;
    from: THREE.Spherical;
    to: THREE.Spherical;
    start: number;
    duration: number;
  } | null = null;

  /** The panel covering the bottom of the view, in CSS pixels, and its slide. */
  let inset = 0;
  let insetSlide: { from: number; to: number; start: number } | null = null;

  /** Fingers on the canvas. */
  let activePointers = 0;
  /** The camera has moved, or been sent somewhere, since it last came to rest. */
  let settling = false;
  /** The user turned, zoomed or panned since the camera last came to rest. */
  let byUser = false;
  /** Frames in a row that nothing has moved the camera. */
  let stillFrames = 0;

  /** Parts to label on the plate, as last sent by the app (and as JSON, to skip repeats). */
  let annotate: Annotate | null = null;
  let annotateKey = '';
  /** The app is showing labels where the parts last were. */
  let anchorsShown = false;
  /** Something moved the labelled parts (or changed which), so they're sent again once at rest. */
  let anchorsStale = false;

  /** Tells the app where the camera came to rest, rounded so the message stays small. */
  const reportPose = () => {
    const round = (v: THREE.Vector3) => v.toArray().map((n) => Math.round(n * 1e4) / 1e4) as CameraPose['position'];
    onSettled({ position: round(camera.position), target: round(controls.target) }, byUser);
    byUser = false;
  };

  /** How many of a part's points to try before calling it hidden under others. */
  const SIGHT_TRIES = 16;

  /**
   * Where each part to label sits on screen. The anchor is a point of the part the camera
   * really sees, so a label never points at the muscle covering it: the middle of the part (or
   * for a part on both sides of the body, of its half nearer the camera, or toward the labels'
   * side from the front or back) if that's what a ray toward it meets first, else the nearest of
   * its points that is. A part nothing of which shows is anchored at its middle, marked deep.
   */
  const anchorsNow = (): Anchors | null => {
    if (!annotate?.ids.length || !look) return null;
    const width = container.clientWidth;
    const height = container.clientHeight;
    const toScreen = (point: THREE.Vector3): [number, number] => {
      const ndc = point.clone().project(camera);
      return [((ndc.x + 1) / 2) * width, ((1 - ndc.y) / 2) * height];
    };
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    // What can hide a part: what's drawn and opaque. See-through parts (the skin, the lungs before
    // their area opens) show what's behind them, so they hide nothing.
    const opaque = [...meshes].flatMap(([node, mesh]) => {
      const material = mesh.material as THREE.MeshStandardMaterial;
      const seeThrough = material.transparent && material.opacity < 0.95;
      return drawn(mesh) && !seeThrough && node !== 'skin' && node !== 'muscle-sheets' ? [mesh] : [];
    });
    /** Where a ray from the camera toward `point` first meets `mesh`, if nothing else comes first. */
    const seen = (point: THREE.Vector3, mesh: THREE.Mesh) => {
      const direction = point.clone().sub(camera.position);
      raycaster.set(camera.position, direction.clone().normalize());
      raycaster.far = direction.length() + 0.01;
      const hit = raycaster.intersectObjects(opaque.includes(mesh) ? opaque : [...opaque, mesh], false)[0];
      raycaster.far = Infinity;
      return hit && hit.object === mesh ? hit.point : null;
    };

    const anchors: Anchors = {};
    for (const id of annotate.ids) {
      const node = `${look.mode === 'muscles' ? 'muscle' : 'organ'}-${id}` as ModelNodeName;
      const box = bounds.get(node);
      const mesh = meshes.get(node);
      if (!box || !mesh) continue;
      let half = box.all;
      if (box.right !== box.all && box.left !== box.all) {
        const right = box.right.getCenter(new THREE.Vector3());
        const left = box.left.getCenter(new THREE.Vector3());
        const nearer = right.distanceTo(camera.position) - left.distanceTo(camera.position);
        if (Math.abs(nearer) > 0.03) half = nearer < 0 ? box.right : box.left;
        else {
          const rightIsRighter = toScreen(right)[0] > toScreen(left)[0];
          half = rightIsRighter === (annotate.side === 'right') ? box.right : box.left;
        }
      }
      const middle = half.getCenter(new THREE.Vector3());
      let point = seen(middle, mesh);
      if (!point) {
        // The part's own points on that half, nearest its middle first.
        const position = mesh.geometry.getAttribute('position');
        const stride = Math.max(1, Math.floor(position.count / 160));
        const candidates: THREE.Vector3[] = [];
        for (let i = 0; i < position.count; i += stride) {
          const vertex = new THREE.Vector3().fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
          if (half.containsPoint(vertex)) candidates.push(vertex);
        }
        candidates.sort((a, b) => a.distanceToSquared(middle) - b.distanceToSquared(middle));
        for (const vertex of candidates.slice(0, SIGHT_TRIES)) {
          point = seen(vertex, mesh);
          if (point) break;
        }
      }
      const ndc = (point ?? middle).clone().project(camera);
      if (ndc.z > 1 || Math.abs(ndc.x) > 1 || Math.abs(ndc.y) > 1) continue;
      // The whole part's bounds on screen, from the corners of its box.
      let [left, top, right, bottom] = [Infinity, Infinity, -Infinity, -Infinity];
      for (const x of [box.all.min.x, box.all.max.x])
        for (const y of [box.all.min.y, box.all.max.y])
          for (const z of [box.all.min.z, box.all.max.z]) {
            const [sx, sy] = toScreen(new THREE.Vector3(x, y, z));
            [left, top, right, bottom] = [Math.min(left, sx), Math.min(top, sy), Math.max(right, sx), Math.max(bottom, sy)];
          }
      const [ax, ay] = toScreen(point ?? middle);
      anchors[id] = {
        at: [Math.round(ax), Math.round(ay)],
        box: [Math.round(left), Math.round(top), Math.round(right), Math.round(bottom)],
        deep: point === null,
      };
    }
    return anchors;
  };

  const showAnchors = () => {
    anchorsStale = false;
    const anchors = anchorsNow();
    anchorsShown = anchors !== null;
    onAnchors(anchors);
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (insetSlide) {
      const t = Math.min(1, (now - insetSlide.start) / INSET_DURATION);
      inset = THREE.MathUtils.lerp(insetSlide.from, insetSlide.to, easeOut(t));
      applyView();
      if (t === 1) {
        insetSlide = null;
        anchorsStale = true;
      }
      dirty = true;
    }
    if (flight) {
      const t = Math.min(1, (now - flight.start) / flight.duration);
      const e = easeInOut(t);
      controls.target.lerpVectors(flight.fromTarget, flight.toTarget, e);
      const spherical = new THREE.Spherical(
        THREE.MathUtils.lerp(flight.from.radius, flight.to.radius, e),
        THREE.MathUtils.lerp(flight.from.phi, flight.to.phi, e),
        THREE.MathUtils.lerp(flight.from.theta, flight.to.theta, e),
      );
      camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(spherical));
      if (t === 1) flight = null;
      dirty = true;
    }
    const turning = controls.update();
    if (turning) dirty = true;
    stillFrames = flight || turning || activePointers > 0 ? 0 : stillFrames + 1;
    // Labels come off the moment the body moves (or the panel slides), and go back on at rest.
    const moving = stillFrames === 0 || insetSlide !== null;
    if (moving && anchorsShown) {
      anchorsShown = false;
      anchorsStale = true;
      onAnchors(null);
    }
    // At rest once nothing has moved the camera for a few frames. The damping after a drag
    // still creeps by fractions of a millimeter, which could count as a step of its own later,
    // so finish it now: without damping, one update applies what's left and stops.
    if (settling && stillFrames >= 12 && meshes.size) {
      controls.enableDamping = false;
      controls.update();
      controls.enableDamping = true;
      settling = false;
      reportPose();
      anchorsStale = true;
    }
    if (anchorsStale && !moving && stillFrames >= 12 && meshes.size && (annotate?.ids.length || anchorsShown)) {
      showAnchors();
    }
    if (dirty) {
      renderer.render(scene, camera);
      dirty = false;
      idleFrames = 0;
    } else if (++idleFrames > 30) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  };
  const wake = () => {
    dirty = true;
    if (!frame) frame = requestAnimationFrame(tick);
  };
  controls.addEventListener('change', () => {
    settling = true;
    wake();
  });
  // Any touch or scroll hands the camera back to the user, even mid-flight.
  canvas.addEventListener(
    'wheel',
    () => {
      flight = null;
      byUser = true;
      wake();
    },
    { passive: true },
  );

  const flyTo = (toPosition: THREE.Vector3, toTarget: THREE.Vector3, duration = 750) => {
    // Animation frames don't run while the page is hidden (e.g. the app is in the background),
    // so jump straight there instead of leaving the camera stuck halfway.
    if (document.visibilityState !== 'visible') {
      flight = null;
      controls.target.copy(toTarget);
      camera.position.copy(toPosition);
      controls.update();
      wake();
      return;
    }
    const from = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    const to = new THREE.Spherical().setFromVector3(toPosition.clone().sub(toTarget));
    // Take the short way round.
    while (to.theta - from.theta > Math.PI) to.theta -= 2 * Math.PI;
    while (to.theta - from.theta < -Math.PI) to.theta += 2 * Math.PI;
    // At least a millisecond, so a flight of 0 still lands rather than dividing by zero.
    flight = {
      fromTarget: controls.target.clone(),
      toTarget: toTarget.clone(),
      from,
      to,
      start: performance.now(),
      duration: Math.max(1, duration),
    };
    wake();
  };

  // Keep panning from losing the body off-screen. Close up, the point the camera looks at can be
  // anywhere on the body; zooming out draws it in toward the middle of the body, a little more the
  // farther out, so zooming out always brings the whole body back into view instead of leaving
  // you looking past it at the height you were at. The camera moves along with the point, so
  // the view only slides; it never turns.
  const panBounds = new THREE.Box3(new THREE.Vector3(-0.5, 0, -0.3), new THREE.Vector3(0.5, 1.8, 0.3));
  const middleBounds = new THREE.Box3(new THREE.Vector3(-0.04, 0.72, -0.04), new THREE.Vector3(0.04, 1.08, 0.04));
  const targetBounds = new THREE.Box3();
  let lastDistance = camera.position.distanceTo(controls.target);
  controls.addEventListener('change', () => {
    const distance = camera.position.distanceTo(controls.target);
    // Only while you zoom out yourself: flights and turns are left exactly as they were.
    const zoomingOut = !flight && distance > lastDistance + 1e-4;
    lastDistance = distance;
    const out = zoomingOut ? THREE.MathUtils.smoothstep(distance, 1.6, 3.4) : 0;
    targetBounds.min.lerpVectors(panBounds.min, middleBounds.min, out);
    targetBounds.max.lerpVectors(panBounds.max, middleBounds.max, out);
    const clamped = controls.target.clone().clamp(targetBounds.min, targetBounds.max);
    if (!clamped.equals(controls.target)) {
      camera.position.add(clamped.clone().sub(controls.target));
      controls.target.copy(clamped);
    }
  });

  // --- Size --------------------------------------------------------------------
  /**
   * The camera sees the part of the view above the panel, as if it were the whole view, and the
   * canvas carries on below it. So the body centers (and camera moves frame parts) above the panel.
   */
  function applyView() {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    const visible = Math.max(height * 0.3, height - inset);
    camera.setViewOffset(width, visible, 0, 0, width, height);
  }
  const resize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    applyView();
    anchorsStale = true;
    wake();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();

  // --- Camera framing ------------------------------------------------------------
  /** Camera position that fits a box on screen when looking from `azimuthDeg` around the body. */
  const frameBox = (box: THREE.Box3, azimuthDeg: number) => {
    const center = box.getCenter(new THREE.Vector3());
    const azimuth = THREE.MathUtils.degToRad(azimuthDeg);
    const elevation = 0.12;
    const toCamera = new THREE.Vector3(
      Math.sin(azimuth) * Math.cos(elevation),
      Math.sin(elevation),
      Math.cos(azimuth) * Math.cos(elevation),
    );
    const forward = toCamera.clone().negate();
    const right = forward.clone().cross(new THREE.Vector3(0, 1, 0)).normalize();
    const up = right.clone().cross(forward).normalize();
    let halfWidth = 0;
    let halfHeight = 0;
    let nearest = 0;
    for (const x of [box.min.x, box.max.x]) {
      for (const y of [box.min.y, box.max.y]) {
        for (const z of [box.min.z, box.max.z]) {
          const corner = new THREE.Vector3(x, y, z).sub(center);
          halfWidth = Math.max(halfWidth, Math.abs(corner.dot(right)));
          halfHeight = Math.max(halfHeight, Math.abs(corner.dot(up)));
          nearest = Math.max(nearest, corner.dot(toCamera));
        }
      }
    }
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const fit = Math.max(halfHeight / tan, halfWidth / (tan * camera.aspect)) * 1.2 + nearest;
    const distance = THREE.MathUtils.clamp(fit, controls.minDistance, controls.maxDistance);
    return { target: center, position: center.clone().add(toCamera.multiplyScalar(distance)) };
  };

  const turnTo = (azimuthDeg: number, duration = 500) => {
    const radius = camera.position.distanceTo(controls.target);
    const offset = new THREE.Vector3().setFromSpherical(
      new THREE.Spherical(radius, Math.PI / 2 - 0.12, THREE.MathUtils.degToRad(azimuthDeg)),
    );
    flyTo(controls.target.clone().add(offset), controls.target.clone(), duration);
  };

  /**
   * The box around some parts on one side of the body or both. With `joint`, the space where
   * the two parts meet instead: where their boxes overlap, or the gap between them, on each axis.
   */
  const boxOf = (ids: string[], side: 'right' | 'both', joint = false): THREE.Box3 => {
    const boxes = ids.flatMap((id) => {
      const b = bounds.get(`muscle-${id}` as ModelNodeName) ?? bounds.get(`organ-${id}` as ModelNodeName);
      return b ? [side === 'right' ? b.right : b.all] : [];
    });
    if (joint && boxes.length === 2) {
      const [a, b] = boxes;
      const min = new THREE.Vector3();
      const max = new THREE.Vector3();
      for (const axis of ['x', 'y', 'z'] as const) {
        const low = Math.max(a.min[axis], b.min[axis]);
        const high = Math.min(a.max[axis], b.max[axis]);
        min[axis] = Math.min(low, high);
        max[axis] = Math.max(low, high);
      }
      return new THREE.Box3(min, max);
    }
    const box = new THREE.Box3();
    for (const b of boxes) box.union(b);
    return box;
  };

  /** Grows a box around its center to at least `size` meters on every side. */
  const atLeast = (box: THREE.Box3, size: number) => {
    const missing = new THREE.Vector3().setScalar(size).sub(box.getSize(new THREE.Vector3()));
    return box.expandByVector(missing.max(new THREE.Vector3()).multiplyScalar(0.5));
  };

  const move = (shot: CameraShot, duration?: number) => {
    if (shot.to === 'stay') return;
    if (shot.to === 'home') return flyTo(HOME_POSITION, HOME_TARGET, duration);
    if (shot.to === 'turn') return turnTo(shot.azimuth, duration);
    if (shot.to === 'pose') return flyTo(new THREE.Vector3(...shot.position), new THREE.Vector3(...shot.target), duration);
    const box = boxOf(shot.ids, shot.frame, shot.joint);
    if (box.isEmpty()) return;
    // Grow small parts' boxes around their center, so they're seen in context.
    if (shot.minSize) atLeast(box, shot.minSize);
    const { position, target } = frameBox(box, shot.azimuth);
    flyTo(position, target, duration);
  };

  // --- Materials ------------------------------------------------------------------
  const applyLook = () => {
    if (!look) return;
    const { mode, colors, glow, isolated } = look;
    const selected = new Set(look.selected);
    const hidden = new Set(look.hidden);
    const group = look.isolatedGroup ? new Set(look.isolatedGroup) : null;
    const bright = look.bright ? new Set(look.bright) : null;
    const accent = new THREE.Color(colors.accent);
    const background = new THREE.Color(colors.background);
    const black = new THREE.Color(0x000000);
    const muted = new THREE.Color(colors.muscleMuted);
    // Tendons are a pearly shade of the bones' colour with a blush of the muscle in it; the
    // shader lays them over the muscle like a film.
    const tendon = new THREE.Color(colors.bone).lerp(new THREE.Color(0xffffff), 0.1).lerp(new THREE.Color(colors.muscle), 0.22);
    xrayMaterial.color.copy(accent);

    for (const [node, mesh] of meshes) {
      const material = mesh.material as THREE.MeshStandardMaterial;
      const part = organPart(node);
      const detail = detailKind(node);
      const network = detail ? NETWORK_PARTS[detail] : null;
      const id = partId(node, mode);
      const isSelected = id !== null && selected.has(id);
      const glowing = mode === 'organs' && isGlowing(node, glow);
      // Faded back: outside the open group or area, or not part of a glowing system.
      const dimmed =
        (bright !== null && (id === null || !bright.has(id)) && !(mode === 'muscles' && part?.kind === 'bone')) ||
        (mode === 'organs' && (glow === 'vessels' || glow === 'bones') && part !== null && !glowing);
      // The part shown on its own keeps its own colours rather than the selection's.
      const painted = isSelected && id !== isolated;
      let color = new THREE.Color();
      let tendonColor = tendon.clone();
      let emissive = black;
      let emissiveIntensity = 0;
      let opacity = 1;
      let visible = true;
      /** In a muscle layer that's peeled away. */
      let peeled = false;

      if (node.startsWith('muscle-')) {
        visible = mode === 'muscles' || glowing;
        peeled = mode === 'muscles' && (muscleLayer(node) ?? 0) <= look.peel && id !== isolated;
        color.set(colors.muscle);
        // Muscles that can't be tapped are a little greyer. The tendon sheets keep the full
        // muscle colour, as it's the muscle under them that shows through.
        if (isOtherMuscle(node) && node !== 'muscle-sheets') color.lerp(muted, 0.45);
        color.offsetHSL(0, 0, MUSCLE_SHADES.get(node) ?? 0);
        if (mode === 'muscles' && dimmed) {
          color = color.offsetHSL(0, -0.35, 0).lerp(background, 0.55);
          tendonColor = tendonColor.lerp(background, 0.55);
        }
        if (glowing) {
          emissive = accent;
          emissiveIntensity = 0.08;
        }
      } else if (node === 'skin') {
        visible = mode === 'organs';
        color.set(colors.skin);
        opacity = 0.14;
        if (glowing) {
          color.lerp(accent, 0.3);
          emissive = accent;
          emissiveIntensity = 0.15;
          opacity = 0.4;
        }
      } else if (part?.kind === 'bone') {
        color.set(colors.bone);
        if (mode === 'muscles') {
          if (bright) color.lerp(background, 0.35); // the skeleton fades with the muscles around an open group
        } else if (mode === 'organs') {
          opacity = glowing ? 1 : dimmed ? 0.12 : bright ? 0.95 : 0.4;
          if (glowing) {
            emissive = color.clone();
            emissiveIntensity = 0.12;
          }
        }
        // Bone mode: the skeleton alone, solid.
      } else if (detail) {
        // The branches of the vessels and nerves, out to the fingers. They fade with the rest
        // unless the named parts they carry on from stay bright, or their system glows.
        visible = mode === 'organs';
        color.set(KIND_COLORS[detail]);
        const open = bright === null || network!.some((p) => bright.has(p));
        if (!open || ((glow === 'vessels' || glow === 'bones') && !glowing)) {
          // Fainter than other faded parts, as there are so many of them.
          color = color.offsetHSL(0, -0.3, 0).lerp(background, 0.45);
          opacity = 0.12;
        } else if (glowing) {
          emissive = color.clone();
          emissiveIntensity = 0.45;
        }
      } else if (part) {
        visible = mode === 'organs';
        color.set(
          PART_COLORS[part.id] ?? (part.kind === 'lymph' ? LYMPH_NODE_COLOR : KIND_COLORS[part.kind as keyof typeof KIND_COLORS]),
        );
        if (dimmed) {
          color = color.offsetHSL(0, -0.3, 0).lerp(background, 0.45);
          opacity = 0.22;
        } else if (glowing || part.kind === 'lymph') {
          // Lymph nodes are small; a little glow keeps them findable.
          emissive = color.clone();
          emissiveIntensity = glowing ? 0.45 : 0.18;
        }
        // The lungs wrap around the heart, so unless they're what you're looking at they stay
        // see-through, to show what's inside.
        const inFocus = isSelected || id === isolated || (bright?.has(part.id) ?? false);
        if (part.area === 'lungs' && !inFocus) opacity = Math.min(opacity, bright || glow ? 0.12 : 0.35);
      }

      // Hidden by the user, or not among the parts shown on their own. A network of branches goes
      // with its named parts: hidden once they all are, and shown with them on their own.
      const userHidden = id !== null ? hidden.has(id) : network !== null && network.every((p) => hidden.has(p));
      const inGroup = group === null || (id !== null ? group.has(id) : network !== null && network.some((p) => group.has(p)));
      if (userHidden || !inGroup || (isolated !== null && id !== isolated)) visible = false;
      // A peeled muscle is gone, unless it's selected: then its see-through highlight stays,
      // a ghost of it, so you can still see where it is.
      mesh.visible = visible && (!peeled || isSelected);
      material.visible = !peeled;
      material.color.copy(painted ? accent : color);
      material.emissive.copy(painted ? accent : emissive);
      material.emissiveIntensity = painted ? 0.35 : emissiveIntensity;
      const tissue = tissueUniforms(material);
      if (tissue) {
        tissue.tendonColor.value.copy(tendonColor);
        // A picked muscle is the accent colour from end to end, tendons and all.
        tissue.tendonMix.value = painted ? 0 : 1;
      }
      material.opacity = opacity;
      material.depthWrite = opacity >= 0.9;
      const transparent = opacity < 1;
      // Only the outside of the see-through skin, so it doesn't look doubled.
      const side = node === 'skin' ? THREE.FrontSide : THREE.DoubleSide;
      // Colors and opacity are read on every draw; these two pick the shader, which three.js
      // then has to look up again, so only flag the materials where they change.
      if (material.transparent !== transparent || material.side !== side) {
        material.transparent = transparent;
        material.side = side;
        material.needsUpdate = true;
      }
      // Draw see-through layers after solid ones, outermost last.
      mesh.renderOrder = node === 'skin' ? 3 : opacity < 1 ? 2 : 0;

      const xray = xrays.get(node);
      if (xray) xray.visible = painted && visible;
    }
    placeMarks(look.mode === 'bones' ? look.pain : null, accent);
    if (look.backdrop === 'transparent') renderer.setClearColor(background, 0);
    else renderer.setClearColor(look.backdrop ?? background, 1);
    wake();
  };

  // --- Sore spots ----------------------------------------------------------------
  /** Dots on the open area's sore spots, drawn over everything so the ones round the back show too. */
  const marks = new THREE.Group();
  scene.add(marks);
  const dotGeometry = new THREE.SphereGeometry(1, 20, 14);
  /** Each dot's spot and where it is, for taps. */
  let dots: { id: string; position: THREE.Vector3 }[] = [];

  function placeMarks(pain: PainLook | null, accent: THREE.Color) {
    for (const child of [...marks.children]) {
      marks.remove(child);
      ((child as THREE.Mesh).material as THREE.Material).dispose();
    }
    dots = [];
    if (!pain || !meshes.size) return;
    const dotMaterial = (opacity: number) =>
      new THREE.MeshBasicMaterial({ color: accent, transparent: true, opacity, depthTest: false, depthWrite: false });
    for (const mark of pain.marks) {
      const box = boxOf(mark.on, mark.side, mark.joint);
      if (box.isEmpty()) continue;
      const half = box.getSize(new THREE.Vector3()).multiplyScalar(0.5);
      const [x, z] = mark.facing;
      const position = box
        .getCenter(new THREE.Vector3())
        .add(new THREE.Vector3(x * half.x, 0, z * half.z))
        // Just off the bone's surface, on that side.
        .add(new THREE.Vector3(x, 0, z).multiplyScalar(0.012))
        .add(new THREE.Vector3(...mark.shift));
      const picked = mark.id === pain.picked;
      const dot = new THREE.Mesh(dotGeometry, dotMaterial(picked ? 1 : 0.8));
      dot.position.copy(position);
      dot.scale.setScalar(pain.dotSize * (picked ? 1.45 : 1));
      dot.renderOrder = 21;
      dot.raycast = () => {};
      marks.add(dot);
      if (picked) {
        const halo = new THREE.Mesh(dotGeometry, dotMaterial(0.22));
        halo.position.copy(position);
        halo.scale.setScalar(pain.dotSize * 2.7);
        halo.renderOrder = 20;
        halo.raycast = () => {};
        marks.add(halo);
      }
      dots.push({ id: mark.id, position });
    }
  }

  /**
   * The area a tap at this point on a bone belongs to: of the areas close enough, the one whose
   * middle is nearest for its size (so a tap just above the knee is the knee, not the thigh).
   */
  const areaAt = (pain: PainLook, point: THREE.Vector3): string | null => {
    let best: { id: string; score: number } | null = null;
    for (const area of pain.areas) {
      // The arm and leg areas are on the right side; a tap on the left one counts too.
      const p = area.side === 'right' ? new THREE.Vector3(-Math.abs(point.x), point.y, point.z) : point;
      const box = atLeast(boxOf(area.on, area.side, area.joint), area.size);
      if (box.isEmpty() || box.distanceToPoint(p) > AREA_TAP_REACH) continue;
      const score = box.getCenter(new THREE.Vector3()).distanceTo(p) / area.size;
      if (!best || score < best.score) best = { id: area.id, score };
    }
    return best?.id ?? null;
  };

  // --- Picking -------------------------------------------------------------------
  /** Drawn on screen: not hidden, and not a ghost of a peeled muscle (whose material is off). */
  const drawn = (mesh: THREE.Mesh) => mesh.visible && (mesh.material as THREE.Material).visible;
  const raycaster = new THREE.Raycaster();
  /** The one finger on the canvas, and whether its drag has set the point to turn around yet. */
  let down: { x: number; y: number; time: number; id: number; anchored: boolean } | null = null;

  /**
   * Moves the point the camera turns around to the middle of the body where you're looking:
   * along the line of sight, halfway through the parts it passes through. A turn then swings
   * around what's in the middle of the screen, not around a point that earlier pans and zooms
   * left in front of the body, behind it, or at another height. The point only moves along the
   * line of sight, so the view doesn't change.
   */
  const anchorPivot = () => {
    applyView();
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    const sight = controls.target.clone().sub(camera.position).normalize();
    raycaster.set(camera.position, sight);
    const solid = [...meshes].filter(([node, mesh]) => drawn(mesh) && node !== 'skin' && node !== 'muscle-sheets');
    const hits = raycaster.intersectObjects(
      solid.map(([, mesh]) => mesh),
      false,
    );
    if (!hits.length) return;
    // Where the line enters the body and where it leaves, up to a body's depth further on.
    const enter = hits[0].distance;
    const leave = Math.min(hits[hits.length - 1].distance, enter + 0.35);
    // Within the zoom limits, or the controls would move the camera to meet them.
    const depth = THREE.MathUtils.clamp((enter + leave) / 2, controls.minDistance, controls.maxDistance);
    controls.target.copy(camera.position).addScaledVector(sight, depth);
    // Not a zoom: the camera hasn't moved.
    lastDistance = depth;
  };

  canvas.addEventListener('pointerdown', (e) => {
    activePointers++;
    down =
      activePointers === 1 ? { x: e.clientX, y: e.clientY, time: performance.now(), id: e.pointerId, anchored: false } : null;
    flight = null;
    byUser = true;
    wake();
  });
  // Once one finger has moved far enough to be turning the body (not tapping), set the point to turn around.
  canvas.addEventListener('pointermove', (e) => {
    if (!down || down.anchored || e.pointerId !== down.id || activePointers !== 1) return;
    if (Math.hypot(e.clientX - down.x, e.clientY - down.y) < 6) return;
    down.anchored = true;
    anchorPivot();
  });
  const release = (e: PointerEvent) => {
    activePointers = Math.max(0, activePointers - 1);
    // A finger held still lets the frames stop; lifting it must still report where the camera rests.
    settling = true;
    wake();
    const start = down;
    down = null;
    if (!start || start.id !== e.pointerId || e.type === 'pointercancel') return;
    const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y);
    if (moved > 8 || performance.now() - start.time > 400) return;
    pick(e.clientX, e.clientY);
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

  /** The last tap that missed the body, for telling a double tap. */
  let lastMiss: { x: number; y: number; time: number } | null = null;
  /**
   * A tap that hit nothing to pick. Two in a row, quickly, go back to the whole body, seen from
   * the side the camera is on: a way back from wherever turning, zooming and panning have led.
   */
  const missed = (x: number, y: number) => {
    const now = performance.now();
    const double = lastMiss !== null && now - lastMiss.time < 350 && Math.hypot(x - lastMiss.x, y - lastMiss.y) < 40;
    lastMiss = double ? null : { x, y, time: now };
    if (!double) return;
    const side = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target)).theta;
    const offset = HOME_POSITION.clone().sub(HOME_TARGET).applyAxisAngle(new THREE.Vector3(0, 1, 0), side);
    flyTo(HOME_TARGET.clone().add(offset), HOME_TARGET.clone(), 600);
  };

  const pick = (clientX: number, clientY: number) => {
    if (!look) return;
    const { mode } = look;
    const rect = canvas.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );
    // The compressed model keeps each part's real size in its node transform, so make sure
    // world matrices (and the camera's shape) are current even if nothing has been drawn yet.
    applyView();
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    raycaster.setFromCamera(pointer, camera);

    // Aches and pains: a dot near the tap picks its spot; a tap on a bone opens its area.
    if (mode === 'bones' && look.pain) {
      const tap = new THREE.Vector2(clientX - rect.left, clientY - rect.top);
      let nearest: { id: string; distance: number } | null = null;
      for (const dot of dots) {
        const ndc = dot.position.clone().project(camera);
        const screen = new THREE.Vector2(((ndc.x + 1) / 2) * rect.width, ((1 - ndc.y) / 2) * rect.height);
        const distance = screen.distanceTo(tap);
        if (distance <= MARK_TAP_RADIUS && (!nearest || distance < nearest.distance)) nearest = { id: dot.id, distance };
      }
      if (nearest) return onPick(`spot:${nearest.id}`);
      const solid = [...meshes.values()].filter(drawn);
      const hit = raycaster.intersectObjects(solid, false)[0];
      if (!hit) return missed(clientX, clientY);
      const area = areaAt(look.pain, hit.point);
      if (area) onPick(`area:${area}`);
      return;
    }

    if (mode === 'muscles' || mode === 'bones') {
      // Everything solid blocks the tap, so tapping a bone or a gap between muscles
      // never selects a muscle on the far side of the body. In bone mode only bones are shown.
      // The thin tendon sheets on top are the exception: a tap on the IT band means the thigh muscle under it.
      const solid = [...meshes.values()].filter((mesh) => drawn(mesh) && mesh.name !== 'muscle-sheets');
      const first = raycaster.intersectObjects(solid, false)[0];
      if (!first) return missed(clientX, clientY);
      const id = partId(first.object.name as ModelNodeName, mode);
      if (id) onPick(id);
      return;
    }

    // Organ mode: the skin and bones are see-through to taps. A tap that passes through faded
    // parts onto a part of the open area means that part; on the whole body, the first part hit
    // other than the lungs, which wrap around the heart, so a lung is what a tap on its own edge
    // means. The muscle layer, when lit up, covers everything inside.
    const visible = [...meshes].filter(([node, mesh]) => drawn(mesh) && node !== 'skin');
    const hits = raycaster.intersectObjects(
      visible.map(([, mesh]) => mesh),
      false,
    );
    if (hits.length === 0) {
      // Off the body altogether, not just on the see-through skin between the organs.
      const skin = meshes.get('skin');
      if (!skin || !drawn(skin) || raycaster.intersectObject(skin, false).length === 0) missed(clientX, clientY);
      return;
    }
    if (hits[0].object.name.startsWith('muscle-')) return;
    const parts = hits.flatMap((h) => organPart(h.object.name as ModelNodeName) ?? []).filter((p) => p.kind !== 'bone');
    const bright = look.bright ? new Set(look.bright) : null;
    const part = (bright && parts.find((p) => bright.has(p.id))) ?? parts.find((p) => p.area !== 'lungs') ?? parts[0];
    if (part) onPick(part.id);
  };

  // --- Model ---------------------------------------------------------------------
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  loader.parse(
    decodeModel(),
    '',
    (gltf) => {
      scene.add(gltf.scene);
      scene.updateMatrixWorld(true);
      // Collect first: the x-ray overlays added below are meshes too and must not be visited.
      const loaded: THREE.Mesh[] = [];
      gltf.scene.traverse((object) => {
        if ((object as THREE.Mesh).isMesh) loaded.push(object as THREE.Mesh);
      });
      const point = new THREE.Vector3();
      for (const mesh of loaded) {
        const node = mesh.name as ModelNodeName;
        const layer = muscleLayer(node);
        const bone = organPart(node)?.kind === 'bone';
        const material = createTissueMaterial(layer !== null ? 'muscle' : bone ? 'bone' : 'plain', mesh.geometry);
        // Where layers touch, the outer one wins the tie, so touching surfaces don't flicker.
        const behind = layer !== null ? layer - 1 : bone ? 3 : 0;
        if (behind > 0) {
          material.polygonOffset = true;
          material.polygonOffsetFactor = behind;
          material.polygonOffsetUnits = behind;
        }
        mesh.material = material;
        meshes.set(node, mesh);

        const all = new THREE.Box3();
        const right = new THREE.Box3();
        const left = new THREE.Box3();
        const position = mesh.geometry.getAttribute('position');
        for (let i = 0; i < position.count; i++) {
          point.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
          all.expandByPoint(point);
          // The body's right side is -x.
          if (point.x < 0) right.expandByPoint(point);
          else left.expandByPoint(point);
        }
        bounds.set(node, { all, right: right.isEmpty() ? all : right, left: left.isEmpty() ? all : left });

        if (!muscleId(node) && !organPart(node)) continue;
        const xray = new THREE.Mesh(mesh.geometry, xrayMaterial);
        xray.visible = false;
        xray.renderOrder = 10;
        xray.raycast = () => {};
        mesh.add(xray);
        xrays.set(node, xray);
      }
      applyLook();
      onLoaded();
      // The starting view, as the first step to undo back to.
      settling = true;
      wake();
    },
    (error) => console.error('Failed to load body model', error),
  );

  return {
    update(next) {
      // A camera move re-sends the selection too; only repaint when the look itself changed.
      const key = JSON.stringify(next);
      if (key === lookKey) return;
      lookKey = key;
      look = next;
      applyLook();
    },
    move(shot, duration) {
      if (!meshes.size) return;
      // Report even when the camera doesn't need to move, so a change of picks still counts as a step.
      settling = true;
      wake();
      move(shot, duration);
    },
    setInset(pixels) {
      if (pixels === (insetSlide?.to ?? inset)) return;
      // Before the body shows, or while the page is hidden (no animation frames), jump there.
      if (!meshes.size || document.visibilityState !== 'visible') {
        insetSlide = null;
        inset = pixels;
        applyView();
        wake();
        return;
      }
      insetSlide = { from: inset, to: pixels, start: performance.now() };
      wake();
    },
    annotate(next) {
      const key = JSON.stringify(next);
      if (key === annotateKey) return;
      annotateKey = key;
      annotate = next;
      anchorsStale = true;
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      environment.dispose();
      xrayMaterial.dispose();
      placeMarks(null, new THREE.Color());
      dotGeometry.dispose();
      renderer.dispose();
      for (const mesh of meshes.values()) {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      }
      canvas.remove();
    },
  };
}

export default function AnatomyViewer({
  mode,
  selected,
  bright,
  glow,
  pain,
  peel,
  hidden,
  isolated,
  isolatedGroup,
  camera,
  inset,
  colors,
  backdrop = null,
  onSelect,
  onReady,
  onCameraSettled,
  annotate,
  onAnchors,
}: AnatomyViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SceneApi | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Always call the latest callbacks without re-creating the scene.
  const handlePick = useEffectEvent((id: string) => void onSelect(id));
  const handleLoaded = useEffectEvent(() => {
    setLoaded(true);
    void onReady();
  });
  const handleSettled = useEffectEvent((pose: CameraPose, byUser: boolean) => void onCameraSettled({ pose, byUser }));
  const handleAnchors = useEffectEvent((anchors: Anchors | null) => void onAnchors(anchors));
  const runCamera = useEffectEvent(() => sceneRef.current?.move(camera, camera.duration));

  useEffect(() => {
    if (!containerRef.current) return;
    const api = createScene(containerRef.current, handlePick, handleLoaded, handleSettled, handleAnchors);
    sceneRef.current = api;
    return () => {
      api.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.annotate(annotate);
  }, [annotate, loaded]);

  useEffect(() => {
    sceneRef.current?.update({ mode, selected, bright, glow, pain, peel, hidden, isolated, isolatedGroup, colors, backdrop });
  }, [mode, selected, bright, glow, pain, peel, hidden, isolated, isolatedGroup, colors, backdrop, loaded]);

  useEffect(() => {
    sceneRef.current?.setInset(inset);
  }, [inset]);

  // Only a new command moves the camera; re-renders with the same key leave it alone.
  useEffect(() => {
    if (loaded && camera.key > 0) runCamera();
  }, [camera.key, loaded]);

  return (
    <>
      {IS_DOM && (
        <style>{'html,body,#root{margin:0;padding:0;height:100%;overflow:hidden;background:transparent;}'}</style>
      )}
      <div ref={containerRef} style={{ position: 'absolute', inset: 0, background: backdrop ?? colors.background }}>
        {!loaded && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: colors.muscleMuted,
              font: '500 15px system-ui, sans-serif',
            }}
          >
            Loading 3D body…
          </div>
        )}
      </div>
    </>
  );
}
