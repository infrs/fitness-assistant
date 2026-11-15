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
import { acceleratedRaycast, MeshBVH } from 'three-mesh-bvh';
import { SUB_MUSCLE_BY_ID, SUB_MUSCLES, type MuscleGroupId, type MuscleLayer, type SubMuscleId } from '../../data/muscles';
import { ORGAN_PART_BY_ID, partsOf, SEXED_PARTS, type BodySex, type OrganAreaId, type OrganPart, type OrganPartId } from '../../data/organs';
import { ANATOMY_MODEL_GLB_BASE64 } from './model.generated';
import { startSpeedLab } from './speedLab';
import {
  baseNode,
  DETAIL_NODES,
  nodeSex,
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
import {
  createFibreMap,
  createTissueMaterial,
  dropFibres,
  GHOST_OPACITY,
  isGhostShader,
  isLevelReadShader,
  setFibreDetail,
  setGhost,
  setLevelReads,
  stopGhosts,
  tissueUniforms,
  usesLevelReads,
  type CornerLook,
  type FibreDetail,
  type TissueKind,
} from './tissueShader';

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
  /** The body's sex: the other sex's parts are left out (see SexedNode). */
  sex: BodySex;
  /** The one part shown on its own, with everything else hidden; null shows everything. */
  isolated: string | null;
  /** A group of parts shown on their own (a muscle group, a body area); null shows everything. */
  isolatedGroup: string[] | null;
  /** Runs each time its `key` changes. */
  camera: CameraCommand;
  /** Pixels at the bottom covered by the app's panel; the body centers in the rest. */
  inset: number;
  /**
   * Goes up each time the body's tab comes back into view: the view is measured again then, as
   * it can be resized while the tab is out of view without the page hearing of it.
   */
  refit?: number;
  colors: ViewerColors;
  /**
   * Painted behind the body instead of `colors.background`: a color, or 'transparent' (capture
   * mode, for compositing). Faded parts still fade toward `colors.background`.
   */
  backdrop?: string | null;
  /**
   * The theme's backdrop as a CSS background, painted behind the body and seen through the
   * canvas, the floor's shadow on it. `backdrop` wins over it; with neither, `colors.background`.
   */
  page?: string | null;
  onSelect: (id: string) => Promise<void>;
  onReady: () => Promise<void>;
  /** Each time the camera comes to rest: after a command, or after the user turned, zoomed or panned it. */
  onCameraSettled: (settled: { pose: CameraPose; byUser: boolean }) => Promise<void>;
  dom?: DOMProps;
}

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
  tongue: '#c9666e',
  salivary_glands: '#e2b9a0',
  hypothalamus: '#dba39b',
  pituitary_gland: '#c97d70',
  pineal_gland: '#cf9a86',
  parathyroid_glands: '#c58a4c',
  adrenal_glands: '#d9a548',
  kidneys: '#8f3b36',
  ureters: '#e0c7a0',
  urinary_bladder: '#d9a58c',
  testes: '#e6cdc3',
  vas_deferens: '#e3d2b8',
  seminal_vesicles: '#d8b48e',
  prostate: '#c98d7c',
  ovaries: '#e8c4ab',
  fallopian_tubes: '#d88f88',
  uterus: '#c9727a',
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

/** The organ part a model node shows (either sex's version of it), or null (muscles, skin, lungs). */
function organPart(node: ModelNodeName): OrganPart | null {
  const base = baseNode(node);
  if (!base.startsWith('organ-')) return null;
  return ORGAN_PART_BY_ID[base.slice('organ-'.length) as OrganPartId] ?? null;
}

/** Whether a node is the skin, or the skin of either sex's genitals. */
const isSkin = (node: ModelNodeName) => baseNode(node) === 'skin';

/** The sex a node is only for (its version of a part, or a part only that sex has), or null for both. */
function sexOf(node: ModelNodeName): BodySex | null {
  const part = organPart(node);
  return nodeSex(node) ?? (part ? (SEXED_PARTS[part.id] ?? null) : null);
}

type DetailKind = (typeof DETAIL_NODES)[DetailNode];

/** The kind of part a detail network carries on from (artery, vein or nerve), or null for any other node. */
const detailKind = (node: ModelNodeName): DetailKind | null => {
  const base = baseNode(node);
  return base in DETAIL_NODES ? DETAIL_NODES[base as DetailNode] : null;
};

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
  if (glow === 'skin') return isSkin(node);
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

/**
 * How much of what's left of a turn or pan the camera catches up in a 60th of a second. Higher
 * follows the finger more directly and glides less after letting go.
 */
const DAMPING = 0.35;
const FRAME_MS = 1000 / 60;

/**
 * While the body is being turned, zoomed or moved, frames that come further apart than this
 * (the middle of them, in milliseconds) mean the phone can't keep up: once it comes to rest, the
 * body is drawn more simply. See "Keeping up" in createScene.
 */
const SLOW_FRAME_MS = 22;
/** The fewest frames of a move worth judging it by. */
const MIN_JUDGED_FRAMES = 20;
/** Where the most fibre layers this device keeps up with while the body moves is kept. */
const DETAIL_CAP_KEY = 'anatomy-fibre-cap-2';
/** How long after the last touch the body waits before indexing a part for taps (see indexNext). */
const INDEX_AFTER_TOUCH_MS = 1500;

function readStored(key: string): number | null {
  try {
    const value = Number(localStorage.getItem(key));
    return localStorage.getItem(key) !== null && Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
}

function store(key: string, value: number) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Not kept: worked out again next time.
  }
}

/**
 * How long a frame of the body filling the screen close up may take, in milliseconds, before the
 * muscles' fibres are drawn with fewer layers of detail. See chooseFibreDetail.
 */
const FRAME_BUDGET_MS = 22;
/** Where the fibre detail this device managed is kept, to start from next time. */
// (The "-2" keys start again from full detail: the fibres are far cheaper to draw than when the
// first ones were kept, and those were also turned down by slow frames on the organs.)
const DETAIL_KEY = 'anatomy-fibre-detail-2';

interface Look {
  mode: ViewerMode;
  selected: string[];
  bright: string[] | null;
  glow: GlowLayer | null;
  pain: PainLook | null;
  peel: number;
  hidden: string[];
  sex: BodySex;
  isolated: string | null;
  isolatedGroup: string[] | null;
  colors: ViewerColors;
  backdrop: string | null;
  /** Whether a page shows through the canvas. */
  page: boolean;
}

/** How near a tap must be to a spot's dot, in CSS pixels. */
const MARK_TAP_RADIUS = 28;
/** How far from an area a tap on a bone still opens it, in meters. */
const AREA_TAP_REACH = 0.08;

// --- Parts that reach over the whole body ---------------------------------------------------------
// The branches of the vessels, nerves and lymph, the skin, and the muscles that aren't picked
// one by one each run from head to toe in one piece. three.js leaves out what's out of view a whole
// piece at a time, so close up on the belly the graphics chip still went through every branch down
// to the toes: on a phone, half of everything it drew. These are drawn in pieces, each a compact
// region of the body; the same triangles, so it looks the same, but those out of view are left out.

/** The most triangles in a piece; a part with more is split, at the middle of its longest side, until none has more. */
const PIECE_TRIANGLES = 5000;
/** Parts at least this long (in meters) and with this many triangles are drawn in pieces. */
const SPLIT_LENGTH = 0.8;
const SPLIT_TRIANGLES = 3 * PIECE_TRIANGLES;

/**
 * Pieces of a part, each with the part's own vertices (shared, uploaded once) and a share of its
 * triangles, near one another. They're drawn in its place as its children: hidden with it, in its
 * material. Null for a part too small or too compact to gain from it.
 */
function splitIntoPieces(mesh: THREE.Mesh): THREE.Mesh[] | null {
  const { geometry } = mesh;
  const index = geometry.index;
  const position = geometry.getAttribute('position');
  if (!index || index.count / 3 < SPLIT_TRIANGLES || geometry.groups.length) return null;
  geometry.computeBoundingBox();
  const extent = geometry.boundingBox!.clone().applyMatrix4(mesh.matrixWorld).getSize(new THREE.Vector3());
  if (Math.max(extent.x, extent.y, extent.z) < SPLIT_LENGTH) return null;

  const points = new Float32Array(position.count * 3);
  for (let v = 0; v < position.count; v++) {
    points[v * 3] = position.getX(v);
    points[v * 3 + 1] = position.getY(v);
    points[v * 3 + 2] = position.getZ(v);
  }
  const indices = index.array;
  const triangles = index.count / 3;
  /** Each triangle's middle (three times it: only the order along an axis matters). */
  const middles = new Float32Array(triangles * 3);
  for (let t = 0; t < triangles; t++) {
    for (let k = 0; k < 3; k++) {
      const v = indices[t * 3 + k] * 3;
      middles[t * 3] += points[v];
      middles[t * 3 + 1] += points[v + 1];
      middles[t * 3 + 2] += points[v + 2];
    }
  }
  // Halve at the middle of the longest side, again and again, till each piece is small enough.
  const groups: Uint32Array[] = [];
  const queue = [Uint32Array.from({ length: triangles }, (_, t) => t)];
  while (queue.length) {
    const ids = queue.pop()!;
    if (ids.length <= PIECE_TRIANGLES) {
      groups.push(ids);
      continue;
    }
    const low = [Infinity, Infinity, Infinity];
    const high = [-Infinity, -Infinity, -Infinity];
    for (const t of ids) {
      for (let k = 0; k < 3; k++) {
        low[k] = Math.min(low[k], middles[t * 3 + k]);
        high[k] = Math.max(high[k], middles[t * 3 + k]);
      }
    }
    const spans = [0, 1, 2].map((k) => high[k] - low[k]);
    const axis = spans.indexOf(Math.max(...spans));
    ids.sort((a, b) => middles[a * 3 + axis] - middles[b * 3 + axis]);
    const half = ids.length >> 1;
    queue.push(ids.slice(0, half), ids.slice(half));
  }

  const IndexArray = indices.constructor as Uint16ArrayConstructor | Uint32ArrayConstructor;
  const point = new THREE.Vector3();
  return groups.map((ids) => {
    // Back in the part's own order: the build laid its triangles out for the graphics chip's cache
    // of finished corners, and where two meet at the same depth the later one shows, as before.
    ids.sort();
    const own = new IndexArray(ids.length * 3);
    const box = new THREE.Box3();
    ids.forEach((t, i) => {
      for (let k = 0; k < 3; k++) {
        const v = indices[t * 3 + k];
        own[i * 3 + k] = v;
        box.expandByPoint(point.fromArray(points, v * 3));
      }
    });
    const piece = new THREE.BufferGeometry();
    for (const [name, attribute] of Object.entries(geometry.attributes)) piece.setAttribute(name, attribute);
    piece.setIndex(new THREE.BufferAttribute(own, 1));
    // What three.js tests against the view: this piece's own bounds, not the whole part's.
    piece.boundingBox = box;
    piece.boundingSphere = box.getBoundingSphere(new THREE.Sphere());
    const child = new THREE.Mesh(piece, mesh.material);
    child.name = mesh.name;
    child.raycast = () => {};
    return child;
  });
}

// --- Speed readout (development builds only) ----------------------------------------------------
// The phone draws the body in its web view, where nothing can be timed from the computer. In a
// development build (Expo Go) a line over the body shows how it keeps up while it's turned, and a
// tap on it switches a test: the vessel and nerve branches left out, the faded parts lit at every
// pixel as before, or a quarter of the pixels (a test only: the body is never drawn so). Whichever
// makes it smooth says what the phone is short of.

const SHOW_READOUT = process.env.NODE_ENV !== 'production';

const TEST_MODES = ['normal', 'no branches', 'old faded', '¼ pixels (test)'] as const;
type TestMode = (typeof TEST_MODES)[number];

interface Readout {
  mode: TestMode;
  /** A frame drawn while moving: the time since the one before, and how long drawing took the processor. */
  frame(gapMs: number, drawMs: number): void;
  /** Work done between frames, to name what held one up. */
  task(ms: number, label: string): void;
  /** Something that went wrong, shown on the phone (where the console can't be seen). */
  problem(text: string): void;
  /** What the speed lab is doing, shown while it works; null when it's done. */
  status(text: string | null): void;
  dispose(): void;
}

function createReadout(container: HTMLDivElement, renderer: THREE.WebGLRenderer, onMode: (mode: TestMode) => void): Readout | null {
  if (!SHOW_READOUT) return null;
  const box = document.createElement('div');
  box.style.cssText =
    'position:absolute;top:6px;left:50%;transform:translateX(-50%);z-index:5;padding:4px 8px;border-radius:6px;' +
    'background:rgba(0,0,0,0.62);color:#fff;font:600 11px/1.35 ui-monospace,monospace;white-space:pre;text-align:center;';
  container.appendChild(box);
  const gaps: number[] = [];
  const draws: number[] = [];
  let worst = { ms: 0, label: '' };
  let lastTask = { ms: 0, label: '', at: 0 };
  const problems: string[] = [];
  let statusLine: string | null = null;
  const onError = (event: ErrorEvent) => api.problem(`error: ${event.message}`);
  const onRejection = (event: PromiseRejectionEvent) => api.problem(`error: ${String(event.reason?.message ?? event.reason)}`);
  const onLost = () => api.problem('graphics context lost');
  const onRestored = () => api.problem('graphics context back');
  window.addEventListener('error', onError);
  window.addEventListener('unhandledrejection', onRejection);
  renderer.domElement.addEventListener('webglcontextlost', onLost);
  renderer.domElement.addEventListener('webglcontextrestored', onRestored);
  const api: Readout = {
    mode: 'normal',
    frame(gap, draw) {
      gaps.push(gap);
      draws.push(draw);
      if (gaps.length > 90) {
        gaps.shift();
        draws.shift();
      }
      if (gap > worst.ms) {
        // A task that ran just before the late frame is the likely cause.
        // Otherwise the drawing code's share of it; the rest went to the graphics chip or the app.
        const blamed =
          performance.now() - lastTask.at < gap ? `${lastTask.label} ${Math.round(lastTask.ms)} ms` : `drawing code ${Math.round(draw)} ms of it`;
        worst = { ms: gap, label: blamed };
      }
    },
    task(ms, label) {
      lastTask = { ms, label, at: performance.now() };
    },
    problem(text) {
      problems.push(text.slice(0, 160));
      if (problems.length > 3) problems.shift();
      show();
    },
    status(text) {
      statusLine = text;
      show();
    },
    dispose() {
      clearInterval(timer);
      window.removeEventListener('error', onError);
      window.removeEventListener('unhandledrejection', onRejection);
      renderer.domElement.removeEventListener('webglcontextlost', onLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onRestored);
      box.remove();
    },
  };
  box.addEventListener('click', () => {
    api.mode = TEST_MODES[(TEST_MODES.indexOf(api.mode) + 1) % TEST_MODES.length];
    gaps.length = draws.length = 0;
    worst = { ms: 0, label: '' };
    onMode(api.mode);
  });
  const average = (list: number[]) => list.reduce((a, b) => a + b, 0) / Math.max(1, list.length);
  const show = () => {
    const gap = average(gaps);
    const slowest = gaps.length ? Math.max(...gaps) : 0;
    const info = renderer.info.render;
    box.textContent =
      (statusLine ? `${statusLine} · please leave the phone be\n` : '') +
      `${api.mode} · tap to change\n` +
      (gaps.length
        ? `${Math.round(1000 / gap)} fps · frame ${Math.round(gap)} ms (worst ${Math.round(slowest)})\n` +
          `drawing code ${average(draws).toFixed(1)} ms · ${info.calls} draws · ${Math.round(info.triangles / 1000)}k triangles\n` +
          `longest freeze ${Math.round(worst.ms)} ms: ${worst.label}`
        : 'turn the body to measure') +
      problems.map((text) => `\n⚠ ${text}`).join('');
  };
  const timer = setInterval(show, 500);
  return api;
}

interface SceneApi {
  update(look: Look): void;
  move(shot: CameraShot, duration?: number): void;
  setInset(pixels: number): void;
  /** Measures the view again and redraws it at that size. */
  refit(): void;
  dispose(): void;
}

function createScene(
  container: HTMLDivElement,
  onPick: (id: string) => void,
  onLoaded: () => void,
  onSettled: (pose: CameraPose, byUser: boolean) => void,
): SceneApi {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  // Always at full sharpness, moving or not: fewer pixels looks blurry (tried, and taken out).
  // What keeps it smooth on slower devices is drawing less: closed parts on their outside only
  // (applyLook), and fewer layers of fibres (chooseFibreDetail, and keepUp while it's used).
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 0.8;
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:none;';
  container.appendChild(canvas);
  const fullRatio = renderer.getPixelRatio();
  const readout = createReadout(container, renderer, (mode) => {
    renderer.setPixelRatio(mode === '¼ pixels (test)' ? fullRatio / 2 : fullRatio);
    sizedWidth = 0;
    applyLook();
    wake();
  });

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

  // A soft shadow on the floor under the feet, so the body stands on the plate rather than
  // floating: a dark patch fading out to nothing, placed once the model is in.
  const shadowCanvas = document.createElement('canvas');
  shadowCanvas.width = shadowCanvas.height = 128;
  const shadowPaint = shadowCanvas.getContext('2d');
  if (shadowPaint) {
    const fade = shadowPaint.createRadialGradient(64, 64, 0, 64, 64, 64);
    fade.addColorStop(0, 'rgba(0, 0, 0, 1)');
    fade.addColorStop(0.45, 'rgba(0, 0, 0, 0.55)');
    fade.addColorStop(1, 'rgba(0, 0, 0, 0)');
    shadowPaint.fillStyle = fade;
    shadowPaint.fillRect(0, 0, 128, 128);
  }
  const shadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(shadowCanvas), color: 0x000000, transparent: true, opacity: 0.2, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.visible = false;
  shadow.raycast = () => {};
  scene.add(shadow);
  let shadowPlaced = false;

  const camera = new THREE.PerspectiveCamera(30, 1, 0.02, 50);
  camera.position.copy(HOME_POSITION);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(HOME_TARGET);
  controls.enableDamping = true;
  controls.dampingFactor = DAMPING;
  controls.rotateSpeed = 0.9;
  controls.screenSpacePanning = true;
  controls.zoomToCursor = true;
  controls.minDistance = 0.12;
  controls.maxDistance = 5;
  controls.minPolarAngle = 0.25;
  controls.maxPolarAngle = Math.PI - 0.25;
  controls.update();

  const meshes = new Map<ModelNodeName, THREE.Mesh>();
  /** The muscles' fibre pattern, shared by all of them. */
  const fibreMap = createFibreMap();
  // Should a phone's graphics chip refuse to build a shader, the muscles go without their fibres
  // (the only part of the shaders that isn't three.js's own) rather than not being drawn at all.
  let fibresDropped = false;
  renderer.debug.onShaderError = (gl, program, vertexShader, fragmentShader) => {
    console.warn('The 3D body: a shader was not built.', gl.getProgramInfoLog(program));
    readout?.problem(`shader not built: ${gl.getProgramInfoLog(program) || gl.getShaderInfoLog(vertexShader) || '?'}`);
    // The room's light read by level (see tissueShader.ts): back to reading it as three.js does.
    if (usesLevelReads() && isLevelReadShader(gl.getShaderSource(vertexShader), gl.getShaderSource(fragmentShader))) {
      setLevelReads(false);
      for (const mesh of meshes.values()) (mesh.material as THREE.Material).needsUpdate = true;
      for (const material of warmed) material.needsUpdate = true;
      wake();
      return;
    }
    // The faded parts' own shader (see setGhost): they go back to the one every part is drawn with.
    if (isGhostShader(gl.getShaderSource(vertexShader))) {
      stopGhosts();
      for (const mesh of meshes.values()) setGhost(mesh.material as THREE.Material, false);
      for (const material of warmed) setGhost(material, false);
      wake();
      return;
    }
    if (fibresDropped) return;
    fibresDropped = true;
    for (const mesh of meshes.values()) dropFibres(mesh.material as THREE.Material);
    for (const material of warmed) dropFibres(material);
    wake();
  };
  /** What each part is drawn as. */
  const kinds = new Map<THREE.Mesh, TissueKind>();
  /** How far in each solid part lies, to draw from the outside in: the muscle layers 0 to 2, then the bones, then the rest. */
  const depthRanks = new Map<THREE.Object3D, number>();
  // Draws the solid parts from the outside in, and within each layer the nearest first, so the
  // depth test turns away what lies behind them before it's shaded. Left to itself, three.js
  // draws them in the order they loaded (each has a material of its own), and once the body fills
  // the screen most pixels were shaded several times over, layer under layer.
  renderer.setOpaqueSort(
    (a: THREE.RenderItem, b: THREE.RenderItem) =>
      a.groupOrder - b.groupOrder ||
      a.renderOrder - b.renderOrder ||
      (depthRanks.get(a.object) ?? 4) - (depthRanks.get(b.object) ?? 4) ||
      // A part drawn in pieces keeps its own place (see placePieces).
      depthOf(a) - depthOf(b) ||
      a.id - b.id,
  );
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
    // Both sides in one draw (see createTissueMaterial).
    forceSinglePass: true,
  });

  let look: Look | null = null;
  /** The last look as JSON. Props arrive as new objects with every message from the app. */
  let lookKey = '';
  /** The app's own look while the speed lab shows one of its own (development builds only). */
  let appLook: Look | null | undefined;

  // --- Rendering only when something changes, to save battery -----------------
  let frame = 0;
  /** The speed lab is drawing (development builds only): no frames or work at rest of the view's own. */
  let held = false;
  let dirty = true;
  let idleFrames = 0;
  /** When the last frame ran, or 0 once the frames have stopped. */
  let lastTick = 0;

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
  /** When a finger last touched or left the canvas, or the wheel turned. */
  let lastTouch = 0;
  /** The camera has moved, or been sent somewhere, since it last came to rest. */
  let settling = false;
  /** The user turned, zoomed or panned since the camera last came to rest. */
  let byUser = false;
  /** Frames in a row that nothing has moved the camera. */
  let stillFrames = 0;

  // --- Keeping up --------------------------------------------------------------------
  // The check as the body loads (chooseFibreDetail) can't tell everything about a phone: it
  // times a still close-up while the canvas is hidden, and when the view isn't laid out yet it
  // can't time anything. So the frames are also timed while you actually move the body, and if
  // they fall behind, the muscles are drawn with fewer layers of fibres once the body comes to
  // rest (never mid-move, where the switch would show), never with fewer pixels. Kept for next time.
  /** Time between frames drawn one after another while the body moved, in milliseconds. */
  const motionGaps: number[] = [];
  /** The last frame drew the body. */
  let drewLast = false;
  /**
   * The muscles are on show. Only then do slow frames say anything about their fibres: the organs
   * are slower to draw for reasons of their own, and judging by them took the fibres off the
   * muscles for good on phones that draw the muscles well.
   */
  let musclesShown = false;
  /** The whole body's bounds: a camera inside them may see what's hidden from outside. */
  const bodyBounds = new THREE.Box3();
  /** Whether the camera is inside the body's bounds (see trimHidden). */
  let cameraInside = false;
  /** Whether the organ layer is on show as a whole, with nothing picked, hidden, faded or glowing. */
  let wholeOrgans = false;
  /**
   * Leaves out the faces of the organ layer that never show, while it's on show as a whole and the
   * camera is outside the body: the build put those faces at the end of each part and told it how
   * many come before them (`outer`; see scripts/lib/hiddenFaces.ts). Parts on their own, faded
   * see-through, or with their neighbours hidden show all of themselves, as does a camera inside.
   */
  const trimHidden = () => {
    const trim = wholeOrgans && !cameraInside;
    for (const mesh of meshes.values()) {
      const outer = mesh.userData.outer as number | undefined;
      if (outer !== undefined) mesh.geometry.setDrawRange(0, trim ? outer : Infinity);
    }
  };
  /** Fibre layers the muscles are drawn with now; set by chooseFibreDetail. */
  let fibreDetail: FibreDetail = 3;
  const applyFibreDetail = (detail: FibreDetail) => {
    fibreDetail = detail;
    for (const mesh of meshes.values()) setFibreDetail(mesh.material as THREE.Material, detail);
  };
  /** Once the body has come to rest after a move: draws it more simply if the move couldn't keep up. */
  const keepUp = () => {
    const gaps = motionGaps.splice(0);    if (gaps.length < MIN_JUDGED_FRAMES) return;
    const middle = gaps.sort((a, b) => a - b)[gaps.length >> 1];
    if (middle <= SLOW_FRAME_MS) return;
    if (fibreDetail === 0) return;
    // Far behind (under 25 frames a second): two layers at once.
    const detail = Math.max(0, fibreDetail - (middle > 40 ? 2 : 1)) as FibreDetail;
    applyFibreDetail(detail);
    store(DETAIL_KEY, detail);
    store(DETAIL_CAP_KEY, detail);
    wake();
  };

  /** Tells the app where the camera came to rest, rounded so the message stays small. */
  const reportPose = () => {
    const round = (v: THREE.Vector3) => v.toArray().map((n) => Math.round(n * 1e4) / 1e4) as CameraPose['position'];
    onSettled({ position: round(camera.position), target: round(controls.target) }, byUser);
    byUser = false;
  };

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    // Never draw at a stale size: that stretches the body.
    if (container.clientWidth !== sizedWidth || container.clientHeight !== sizedHeight) resize();
    // Damped by the time that has passed rather than by the frame, so the camera feels the same
    // however fast the frames come.
    const gap = lastTick ? now - lastTick : 0;
    const elapsed = lastTick ? Math.min(100, gap) : FRAME_MS;
    lastTick = now;
    // How far apart the frames come while the body moves (after a frame drawn, so a pause in the
    // frames doesn't count).
    if (gap && drewLast && musclesShown && (flight || activePointers > 0 || settling)) {
      motionGaps.push(gap);
      if (motionGaps.length > 240) motionGaps.shift();
    }
    controls.dampingFactor = 1 - (1 - DAMPING) ** (elapsed / FRAME_MS);
    if (insetSlide) {
      const t = Math.min(1, (now - insetSlide.start) / INSET_DURATION);
      inset = THREE.MathUtils.lerp(insetSlide.from, insetSlide.to, easeOut(t));
      applyView();
      if (t === 1) insetSlide = null;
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
    // In and out of the body: what was hidden from outside is drawn again inside.
    const inside = bodyBounds.containsPoint(camera.position);
    if (inside !== cameraInside) {
      cameraInside = inside;
      trimHidden();
      dirty = true;
    }
    stillFrames = flight || turning || activePointers > 0 ? 0 : stillFrames + 1;
    // At rest once nothing has moved the camera for a few frames. The damping after a drag
    // still creeps by fractions of a millimeter, which could count as a step of its own later,
    // so finish it now: without damping, one update applies what's left and stops.
    if (settling && stillFrames >= 12 && meshes.size) {
      controls.enableDamping = false;
      controls.update();
      controls.enableDamping = true;
      settling = false;
      reportPose();
      keepUp();
    }
    const drewBefore = drewLast;
    drewLast = dirty;
    if (dirty) {
      const before = readout ? performance.now() : 0;
      placePieces();
      renderer.render(scene, camera);
      if (readout && gap && drewBefore) readout.frame(gap, performance.now() - before);
      dirty = false;
      idleFrames = 0;
    } else if (++idleFrames > 30) {
      cancelAnimationFrame(frame);
      frame = 0;
      lastTick = 0;
    }
  };
  const wake = () => {
    dirty = true;
    if (!frame && !held) frame = requestAnimationFrame(tick);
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
      lastTouch = performance.now();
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
  // The size the drawing was last made at, so a view resized out of sight is caught on the next frame.
  let sizedWidth = 0;
  let sizedHeight = 0;
  const resize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    sizedWidth = width;
    sizedHeight = height;
    renderer.setSize(width, height, false);
    applyView();
    wake();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(container);
  resize();
  // A page that was hidden or resized while out of view can miss the observer: measure again.
  const onShown = () => {
    if (document.visibilityState === 'visible') resize();
  };
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', onShown);
  let refitTimers: ReturnType<typeof setTimeout>[] = [];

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
    if (musclesShown !== (mode === 'muscles' || glow === 'muscles')) {
      musclesShown = !musclesShown;
      motionGaps.length = 0;
    }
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
      } else if (isSkin(node)) {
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
      // The other sex's parts, and its version of the parts that differ.
      const sex = sexOf(node);
      if (sex !== null && sex !== look.sex) visible = false;
      if (readout?.mode === 'no branches' && detail) visible = false;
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
        // ...with only a hint of its fibres, so it stays a solid block of that colour; and a
        // faded muscle's are fainter, so the ones left bright stand out.
        tissue.fibreStrength.value = painted ? 0.25 : dimmed ? 0.6 : 1;
      }
      material.opacity = opacity;
      material.depthWrite = opacity >= 0.9;
      const transparent = opacity < 1;
      // Only the outside of the see-through skin, so it doesn't look doubled. A closed part that's
      // solid can't show its inside either, so its inside isn't drawn; that halves the triangles
      // drawn for most of the body, and the pixels shaded for them. See-through parts keep both
      // sides, as their far side shows through.
      const side = isSkin(node) || (mesh.userData.closed === true && !transparent) ? THREE.FrontSide : THREE.DoubleSide;
      // Colors and opacity are read on every draw; these two pick the shader, which three.js
      // then has to look up again, so only flag the materials where they change.
      if (material.transparent !== transparent || material.side !== side) {
        material.transparent = transparent;
        material.side = side;
        material.needsUpdate = true;
      }
      // Faded parts are lit at their corners: with a part picked, they're most of what's drawn (see
      // setGhost). The thin branches of the vessels and nerves entirely so.
      const faded = transparent && opacity <= GHOST_OPACITY && kinds.get(mesh) !== 'muscle' && readout?.mode !== 'old faded';
      setGhost(material, faded ? (detail ? 'thin' : 'faded') : false);
      // Draw see-through layers after solid ones, outermost last.
      mesh.renderOrder = isSkin(node) ? 3 : opacity < 1 ? 2 : 0;
      for (const piece of pieces.get(mesh) ?? []) piece.renderOrder = mesh.renderOrder;

      const xray = xrays.get(node);
      if (xray) xray.visible = painted && visible;
    }
    wholeOrgans =
      mode === 'organs' && glow === null && selected.size === 0 && hidden.size === 0 && group === null && isolated === null && bright === null;
    trimHidden();
    placeMarks(look.mode === 'bones' ? look.pain : null, accent);
    // Capture mode's backdrop is for compositing clips: no floor there.
    shadow.visible = shadowPlaced && !look.backdrop;
    if (look.backdrop === 'transparent' || (!look.backdrop && look.page)) renderer.setClearColor(background, 0);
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
  // A part drawn in pieces is on a layer of its own that the camera doesn't draw (its pieces are);
  // taps still go by the whole part.
  raycaster.layers.enableAll();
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
    const solid = [...meshes].filter(([node, mesh]) => drawn(mesh) && !isSkin(node) && node !== 'muscle-sheets');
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
    lastTouch = performance.now();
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
    lastTouch = performance.now();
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
    const visible = [...meshes].filter(([node, mesh]) => drawn(mesh) && !isSkin(node));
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

  // A tap, and the start of every turn, sends a ray through the body. Tested against every
  // triangle of the parts it passes, that took tens of milliseconds on a phone, a hitch before
  // anything moved. An index of each part's triangles (a bounding volume hierarchy) brings it under
  // a millisecond. Indexing takes a while too, so it's done a part at a time while the body is at
  // rest, the parts on show first; until then a part is tested triangle by triangle.
  const unindexed: THREE.Mesh[] = [];
  /** Parts still to split into pieces (see splitIntoPieces), and each split part's pieces. */
  const unsplit: THREE.Mesh[] = [];
  const pieces = new Map<THREE.Mesh, THREE.Mesh[]>();
  // See-through layers are blended back to front, a part at a time, by its middle. A part's pieces
  // keep its place in that order, so the layers blend as they did when it was one (its pieces sorted
  // apart put some branches in front of faded organs they used to be behind, and it looked different).
  /** Where each piece sorts: its whole part's middle, worked out as three.js does, before each frame. */
  const sortDepths = new Map<THREE.Object3D, number>();
  const viewProjection = new THREE.Matrix4();
  const middle = new THREE.Vector4();
  const placePieces = () => {
    if (!pieces.size) return;
    camera.updateMatrixWorld();
    viewProjection.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    for (const [mesh, list] of pieces) {
      if (!mesh.geometry.boundingSphere) mesh.geometry.computeBoundingSphere();
      const depth = middle.set(...mesh.geometry.boundingSphere!.center.toArray(), 1).applyMatrix4(mesh.matrixWorld).applyMatrix4(viewProjection).z;
      for (const piece of list) sortDepths.set(piece, depth);
    }
  };
  const depthOf = (item: THREE.RenderItem) => sortDepths.get(item.object) ?? item.z;
  // three.js's own order for see-through layers (reversePainterSortStable), by depthOf.
  renderer.setTransparentSort(
    (a: THREE.RenderItem, b: THREE.RenderItem) =>
      a.groupOrder - b.groupOrder || a.renderOrder - b.renderOrder || depthOf(b) - depthOf(a) || a.id - b.id,
  );
  /** Splits one more part, the biggest first, and draws it as its pieces from the next frame. */
  const splitNext = (): string => {
    unsplit.sort((a, b) => (b.geometry.index?.count ?? 0) - (a.geometry.index?.count ?? 0));
    const mesh = unsplit.shift()!;
    const made = splitIntoPieces(mesh);
    if (!made) return mesh.name;
    for (const piece of made) {
      piece.renderOrder = mesh.renderOrder;
      depthRanks.set(piece, depthRanks.get(mesh) ?? 4);
      mesh.add(piece);
    }
    // The part itself goes off the camera's layer; its pieces, its children, are still drawn.
    mesh.layers.set(1);
    pieces.set(mesh, made);
    wake();
    return mesh.name;
  };
  let indexTimer: ReturnType<typeof setTimeout> | null = null;

  // A part's shader depends on what it is, whether it's see-through and whether both its sides
  // show, and three.js builds each the first time something is drawn with it. Opening the organs
  // for the first time needed half a dozen new ones at once, and picking a part its highlight's:
  // a long hitch on a phone each time. So they're built ahead, one at a time while the body is at
  // rest, where the phone can build them in the background.
  const unwarmed: { geometry: THREE.BufferGeometry; kind: TissueKind | 'xray'; transparent: boolean; side: THREE.Side; ghost: CornerLook }[] = [];
  /** The materials the shaders were built with, kept so three.js keeps the shaders. */
  const warmed: THREE.Material[] = [];
  const warmNext = () => {
    const { geometry, kind, transparent, side, ghost } = unwarmed.shift()!;
    let material: THREE.Material = xrayMaterial;
    if (kind !== 'xray') {
      material = createTissueMaterial(kind, geometry, fibreMap);
      material.transparent = transparent;
      material.side = side;
      setFibreDetail(material, fibreDetail);
      setGhost(material, ghost);
      warmed.push(material);
    }
    renderer.compile(new THREE.Mesh(geometry, material), camera, scene);
  };

  const indexSoon = (delay = 16) => {
    if (indexTimer === null && (unsplit.length || unwarmed.length || unindexed.length)) indexTimer = setTimeout(indexNext, delay);
  };
  const indexNext = () => {
    indexTimer = null;
    // Never while frames are being drawn, or a finger is down, so it doesn't hold up a frame; nor
    // just after a touch, as a big part takes a good while to index on a phone, and the next touch,
    // often coming right after, would wait for it and the body jump when it moves at last.
    if (
      frame ||
      held ||
      activePointers > 0 ||
      performance.now() - lastTouch < INDEX_AFTER_TOUCH_MS ||
      document.visibilityState !== 'visible'
    )
      return indexSoon(150);
    if (unsplit.length) {
      const started = performance.now();
      const name = splitNext();
      readout?.task(performance.now() - started, `splitting ${name}`);
      return indexSoon(50);
    }
    if (unwarmed.length) {
      const started = performance.now();
      warmNext();
      readout?.task(performance.now() - started, 'building a shader');
      return indexSoon(50);
    }
    if (!unindexed.length) return;
    // The biggest part on show first. A ray that misses a small part skips it by its bounds
    // alone, but the vessels and nerves reach all over the body, so every tap and every turn tests
    // them triangle by triangle until they're indexed, and they used to be last in line.
    let next = 0;
    let most = -1;
    unindexed.forEach((mesh, i) => {
      const size = (mesh.geometry.index?.count ?? 0) + (drawn(mesh) ? 1e9 : 0);
      if (size > most) [next, most] = [i, size];
    });
    const [mesh] = unindexed.splice(next, 1);
    const started = performance.now();
    mesh.geometry.boundsTree = new MeshBVH(mesh.geometry);
    readout?.task(performance.now() - started, `indexing ${mesh.name}`);
    indexSoon();
  };

  // --- Fibre detail -----------------------------------------------------------------
  /**
   * Picks, once as the body loads, how many layers of fibres the muscles are drawn with: the most
   * this device draws within FRAME_BUDGET_MS with the muscles filling the screen close up, which is
   * the hardest view to keep smooth. It's timed on a few frames drawn while the canvas is hidden.
   * Fewer layers lose the finest streaks; the view stays at full resolution and doesn't change
   * while it's used. The result is kept for next time, so the check is usually just one step.
   */
  const chooseFibreDetail = () => {
    const apply = applyFibreDetail;
    // Never more than moving the body has shown this phone keeps up with (see keepUp).
    const cap = THREE.MathUtils.clamp(readStored(DETAIL_CAP_KEY) ?? 3, 0, 3);
    const start = Math.min(cap, THREE.MathUtils.clamp(readStored(DETAIL_KEY) ?? 3, 0, 3)) as FibreDetail;
    // Hidden (no frames to time) or not laid out yet: use what worked last time.
    if (document.visibilityState !== 'visible' || !container.clientWidth || !container.clientHeight) return apply(start);

    const gl = renderer.getContext();
    const position = camera.position.clone();
    const target = controls.target.clone();
    // Close up on the chest and shoulders, so the muscles fill the screen.
    controls.target.set(0, 1.3, 0);
    camera.position.set(0, 1.33, 0.6);
    controls.update();
    canvas.style.visibility = 'hidden';
    /**
     * Milliseconds per frame at a level of detail: the quickest of four, after two to warm up.
     * The first frames after a shader changes wait for it to finish compiling, and the very first
     * ones also upload the body to the graphics chip, so those don't count; the quickest of the rest
     * leaves out a frame held up by something else.
     */
    const time = (detail: FibreDetail) => {
      apply(detail);
      renderer.compile(scene, camera);
      for (let i = 0; i < 2; i++) {
        renderer.render(scene, camera);
        gl.finish();
      }
      let quickest = Infinity;
      for (let i = 0; i < 4; i++) {
        const before = performance.now();
        renderer.render(scene, camera);
        gl.finish();
        quickest = Math.min(quickest, performance.now() - before);
      }
      return quickest;
    };
    let detail = start;
    let ms = time(detail);
    // Each layer of fibres costs about as much as the rest of the shading, so the time says
    // roughly where to land; then step down until it fits.
    if (ms > FRAME_BUDGET_MS && detail > 0) {
      const estimate = Math.floor(((detail + 1) * FRAME_BUDGET_MS) / ms) - 1;
      detail = THREE.MathUtils.clamp(estimate, 0, detail - 1) as FibreDetail;
      ms = time(detail);
      while (ms > FRAME_BUDGET_MS && detail > 0) {
        detail = (detail - 1) as FibreDetail;
        ms = time(detail);
      }
    }
    // With plenty to spare, try one more layer next time.
    store(DETAIL_KEY, ms < FRAME_BUDGET_MS / 2 && detail < cap ? detail + 1 : detail);
    controls.target.copy(target);
    camera.position.copy(position);
    controls.update();
    // Back to the starting view before the canvas shows again, so the close-up never flashes.
    renderer.render(scene, camera);
    canvas.style.visibility = '';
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
      const body = new THREE.Box3();
      for (const mesh of loaded) {
        const node = mesh.name as ModelNodeName;
        const layer = muscleLayer(node);
        const bone = organPart(node)?.kind === 'bone';
        const kind: TissueKind = layer !== null ? 'muscle' : bone ? 'bone' : 'plain';
        const material = createTissueMaterial(kind, mesh.geometry, fibreMap);
        kinds.set(mesh, kind);
        // Where layers touch, the outer one wins the tie, so touching surfaces don't flicker.
        const behind = layer !== null ? layer - 1 : bone ? 3 : 0;
        if (behind > 0) {
          material.polygonOffset = true;
          material.polygonOffsetFactor = behind;
          material.polygonOffsetUnits = behind;
        }
        mesh.material = material;
        mesh.raycast = acceleratedRaycast;
        meshes.set(node, mesh);
        depthRanks.set(mesh, layer !== null ? layer - 1 : bone ? 3 : 4);
        unindexed.push(mesh);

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
        // A part that differs between the sexes is framed by where either version of it is.
        const base = baseNode(node);
        if (base !== node) {
          const both = bounds.get(base);
          const join = (a: THREE.Box3 | undefined, b: THREE.Box3) => (a ? a.clone().union(b) : b.clone());
          bounds.set(base, {
            all: join(both?.all, all),
            right: join(both?.right, right.isEmpty() ? all : right),
            left: join(both?.left, left.isEmpty() ? all : left),
          });
        }
        body.union(all);
        bodyBounds.union(all);

        if (!muscleId(node) && !organPart(node)) {
          // Not picked, so no highlight drawn from its whole shape: free to be drawn in pieces.
          if (mesh.userData.outer === undefined) unsplit.push(mesh);
          continue;
        }
        const xray = new THREE.Mesh(mesh.geometry, xrayMaterial);
        xray.visible = false;
        xray.renderOrder = 10;
        xray.raycast = () => {};
        mesh.add(xray);
        xrays.set(node, xray);
      }
      // The shaders to build ahead (see warmNext): for one part of each kind, each way it can be
      // drawn. Muscles are never see-through; of the rest only the skin is see-through on one side.
      // Faded, the see-through ones are lit at their corners (setGhost), which is a shader of its own.
      const ways: Record<TissueKind, [transparent: boolean, side: THREE.Side, ghost: CornerLook][]> = {
        muscle: [
          [false, THREE.FrontSide, false],
          [false, THREE.DoubleSide, false],
        ],
        bone: [
          [false, THREE.FrontSide, false],
          [false, THREE.DoubleSide, false],
          [true, THREE.DoubleSide, false],
          [true, THREE.DoubleSide, 'faded'],
        ],
        plain: [
          [false, THREE.FrontSide, false],
          [false, THREE.DoubleSide, false],
          [true, THREE.DoubleSide, false],
          [true, THREE.FrontSide, false],
          [true, THREE.DoubleSide, 'faded'],
          [true, THREE.FrontSide, 'faded'],
          [true, THREE.DoubleSide, 'thin'],
        ],
      };
      const lined = new Set<string>();
      for (const mesh of loaded) {
        const kind = kinds.get(mesh)!;
        const { geometry } = mesh;
        const sort = `${kind} ${geometry.hasAttribute('_fibre')} ${geometry.hasAttribute('_shade')}`;
        if (lined.has(sort)) continue;
        if (lined.size === 0) unwarmed.push({ geometry, kind: 'xray', transparent: true, side: THREE.DoubleSide, ghost: false });
        lined.add(sort);
        // The organs' first: they're what the next tap is most likely to open.
        const entries = ways[kind].map(([transparent, side, ghost]) => ({ geometry, kind, transparent, side, ghost }));
        if (kind === 'muscle') unwarmed.push(...entries);
        else unwarmed.unshift(...entries);
      }
      // The floor shadow just under the feet, a little wider than the stance.
      const size = body.getSize(new THREE.Vector3());
      shadow.position.set((body.min.x + body.max.x) / 2, body.min.y + 0.002, (body.min.z + body.max.z) / 2);
      shadow.scale.set(size.x * 0.7, size.z * 1.4, 1);
      shadowPlaced = true;
      applyLook();
      chooseFibreDetail();
      onLoaded();
      // The starting view, as the first step to undo back to.
      settling = true;
      wake();
      indexSoon();
    },
    (error) => {
      console.error('Failed to load body model', error);
      readout?.problem(`model not loaded: ${error.message}`);
    },
  );

  // Development builds: the computer can time the body on the phone (see speedLab.ts).
  const leaveLab = readout
    ? startSpeedLab({
        renderer,
        scene,
        camera,
        target: controls.target,
        meshes,
        pieces,
        setLook(change) {
          if (change === null) {
            if (appLook !== undefined) look = appLook;
            appLook = undefined;
          } else {
            if (appLook === undefined) appLook = look;
            if (appLook) look = { ...appLook, ...change };
          }
          applyLook();
        },
        reapply: applyLook,
        hold(on) {
          held = on;
          if (on) {
            cancelAnimationFrame(frame);
            frame = 0;
            lastTick = 0;
          } else {
            wake();
            indexSoon();
          }
        },
        splitAll() {
          while (unsplit.length) splitNext();
        },
        setLevelReads(on) {
          setLevelReads(on);
          for (const mesh of meshes.values()) (mesh.material as THREE.Material).needsUpdate = true;
        },
        placePieces,
        resize,
        fullRatio,
        areaOf: (id) => partsOf(ORGAN_PART_BY_ID[id as OrganPartId].area, look?.sex).map((part) => part.id),
        setGhost: (material, on) => setGhost(material, on ? 'faded' : false),
        isBranch: (node) => detailKind(node as ModelNodeName) !== null,
        isBone: (node) => organPart(node as ModelNodeName)?.kind === 'bone',
        isSkin: (node) => isSkin(node as ModelNodeName),
        status: (text) => readout.status(text),
      })
    : null;

  return {
    update(next) {
      // A camera move re-sends the selection too; only repaint when the look itself changed.
      const key = JSON.stringify(next);
      if (key === lookKey) return;
      lookKey = key;
      // Kept for when the speed lab is done with its own.
      if (appLook !== undefined) {
        appLook = next;
        return;
      }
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
    refit() {
      resize();
      // Again once the screen has settled after coming back.
      for (const timer of refitTimers) clearTimeout(timer);
      refitTimers = [80, 300].map((ms) => setTimeout(resize, ms));
    },
    dispose() {
      leaveLab?.();
      readout?.dispose();
      cancelAnimationFrame(frame);
      for (const timer of refitTimers) clearTimeout(timer);
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', onShown);
      if (indexTimer !== null) clearTimeout(indexTimer);
      observer.disconnect();
      controls.dispose();
      environment.dispose();
      fibreMap.dispose();
      for (const material of warmed) material.dispose();
      xrayMaterial.dispose();
      placeMarks(null, new THREE.Color());
      dotGeometry.dispose();
      renderer.dispose();
      for (const list of pieces.values()) for (const piece of list) piece.geometry.dispose();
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
  sex,
  isolated,
  isolatedGroup,
  camera,
  inset,
  refit = 0,
  colors,
  backdrop = null,
  page = null,
  onSelect,
  onReady,
  onCameraSettled,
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
  const runCamera = useEffectEvent(() => sceneRef.current?.move(camera, camera.duration));

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let api: SceneApi;
    try {
      api = createScene(container, handlePick, handleLoaded, handleSettled);
    } catch (error) {
      if (!SHOW_READOUT) throw error;
      // In a development build, say why on the phone, where the console can't be seen.
      const note = document.createElement('div');
      note.style.cssText = 'position:absolute;top:6px;left:8px;right:8px;z-index:5;padding:6px;background:#900;color:#fff;font:600 12px monospace;white-space:pre-wrap;';
      note.textContent = `3D body failed to start: ${String((error as Error)?.stack ?? error)}`;
      container.appendChild(note);
      return () => note.remove();
    }
    sceneRef.current = api;
    return () => {
      api.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.update({ mode, selected, bright, glow, pain, peel, hidden, sex, isolated, isolatedGroup, colors, backdrop, page: !!page });
  }, [mode, selected, bright, glow, pain, peel, hidden, sex, isolated, isolatedGroup, colors, backdrop, page, loaded]);

  useEffect(() => {
    sceneRef.current?.setInset(inset);
  }, [inset]);

  useEffect(() => {
    if (refit > 0) sceneRef.current?.refit();
  }, [refit]);

  // Only a new command moves the camera; re-renders with the same key leave it alone.
  useEffect(() => {
    if (loaded && camera.key > 0) runCamera();
  }, [camera.key, loaded]);

  return (
    <>
      {IS_DOM && (
        <style>{'html,body,#root{margin:0;padding:0;height:100%;overflow:hidden;background:transparent;}'}</style>
      )}
      <div ref={containerRef} style={{ position: 'absolute', inset: 0, background: backdrop ?? page ?? colors.background }}>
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
