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
import { SUB_MUSCLES, type MuscleGroupId, type SubMuscleId } from '../../data/muscles';
import { ORGAN_PART_BY_ID, type OrganPart, type OrganPartId } from '../../data/organs';
import { ANATOMY_MODEL_GLB_BASE64 } from './model.generated';
import type { CameraCommand, CameraShot, GlowLayer, ModelNodeName, ViewerMode, ViewSide } from './parts';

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
  /** Runs each time its `key` changes. */
  camera: CameraCommand;
  colors: ViewerColors;
  onSelect: (id: string) => Promise<void>;
  onReady: () => Promise<void>;
  dom?: DOMProps;
}

const KIND_COLORS = {
  organ: '#cc8888',
  artery: '#c3313c',
  vein: '#3d5fb4',
  nerve: '#e8cf6e',
  lymph: '#94c36f',
} as const;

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
};

const LUNG_COLOR = '#e8a3a0';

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

/** Muscle id of a model node, or null for anything that isn't a selectable muscle. */
function muscleId(node: ModelNodeName): SubMuscleId | null {
  if (!node.startsWith('muscle-') || node === 'muscle-other') return null;
  return node.slice('muscle-'.length) as SubMuscleId;
}

/** The organ part a model node shows, or null (muscles, skin, lungs). */
function organPart(node: ModelNodeName): OrganPart | null {
  if (!node.startsWith('organ-')) return null;
  return ORGAN_PART_BY_ID[node.slice('organ-'.length) as OrganPartId] ?? null;
}

/** Part id the app uses for a model node in a given mode, or null if it can't be tapped. */
function partId(node: ModelNodeName, mode: ViewerMode): string | null {
  if (mode === 'muscles') return muscleId(node);
  const part = organPart(node);
  if (mode === 'bones') return part?.kind === 'bone' ? part.id : null;
  return part?.id ?? null;
}

function isGlowing(node: ModelNodeName, glow: GlowLayer | null): boolean {
  if (glow === 'skin') return node === 'skin';
  if (glow === 'muscles') return node.startsWith('muscle-');
  if (glow === 'vessels') {
    const part = organPart(node);
    return part !== null && (part.kind === 'artery' || part.kind === 'vein' || part.area === 'heart');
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

interface Look {
  mode: ViewerMode;
  selected: string[];
  bright: string[] | null;
  glow: GlowLayer | null;
  colors: ViewerColors;
}

interface SceneApi {
  update(look: Look): void;
  move(shot: CameraShot): void;
  dispose(): void;
}

function createScene(
  container: HTMLDivElement,
  onPick: (id: string) => void,
  onLoaded: () => void,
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
  /** Each part's bounds in world space: all of it, and just the body's right side. */
  const bounds = new Map<ModelNodeName, { all: THREE.Box3; right: THREE.Box3 }>();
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

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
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
    if (controls.update()) dirty = true;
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
  controls.addEventListener('change', wake);
  // Any touch or scroll hands the camera back to the user, even mid-flight.
  canvas.addEventListener(
    'wheel',
    () => {
      flight = null;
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
    flight = { fromTarget: controls.target.clone(), toTarget: toTarget.clone(), from, to, start: performance.now(), duration };
    wake();
  };

  // Keep panning from losing the body off-screen.
  const panBounds = new THREE.Box3(new THREE.Vector3(-0.5, 0, -0.3), new THREE.Vector3(0.5, 1.8, 0.3));
  controls.addEventListener('change', () => {
    const clamped = controls.target.clone().clamp(panBounds.min, panBounds.max);
    if (!clamped.equals(controls.target)) {
      camera.position.add(clamped.clone().sub(controls.target));
      controls.target.copy(clamped);
    }
  });

  // --- Size --------------------------------------------------------------------
  const resize = () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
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

  const turnTo = (side: ViewSide) => {
    const radius = camera.position.distanceTo(controls.target);
    const offset = new THREE.Vector3().setFromSpherical(
      new THREE.Spherical(radius, Math.PI / 2 - 0.12, side === 'front' ? 0 : Math.PI),
    );
    flyTo(controls.target.clone().add(offset), controls.target.clone(), 500);
  };

  const move = (shot: CameraShot) => {
    if (shot.to === 'home') return flyTo(HOME_POSITION, HOME_TARGET);
    if (shot.to === 'side') return turnTo(shot.side);
    const box = new THREE.Box3();
    for (const id of shot.ids) {
      const b = bounds.get(`muscle-${id}` as ModelNodeName) ?? bounds.get(`organ-${id}` as ModelNodeName);
      if (b) box.union(shot.frame === 'right' ? b.right : b.all);
    }
    if (box.isEmpty()) return;
    if (shot.minSize) {
      // Grow small parts' boxes around their center, so they're seen in context.
      const missing = new THREE.Vector3().setScalar(shot.minSize).sub(box.getSize(new THREE.Vector3()));
      box.expandByVector(missing.max(new THREE.Vector3()).multiplyScalar(0.5));
    }
    const { position, target } = frameBox(box, shot.azimuth);
    flyTo(position, target);
  };

  // --- Materials ------------------------------------------------------------------
  const applyLook = () => {
    if (!look) return;
    const { mode, colors, glow } = look;
    const selected = new Set(look.selected);
    const bright = look.bright ? new Set(look.bright) : null;
    const accent = new THREE.Color(colors.accent);
    const background = new THREE.Color(colors.background);
    const black = new THREE.Color(0x000000);
    xrayMaterial.color.copy(accent);

    for (const [node, mesh] of meshes) {
      const material = mesh.material as THREE.MeshStandardMaterial;
      const part = organPart(node);
      const id = partId(node, mode);
      const isSelected = id !== null && selected.has(id);
      const glowing = mode === 'organs' && isGlowing(node, glow);
      // Faded back: outside the open group or area, or not part of a glowing system.
      const dimmed =
        (bright !== null && (id === null || !bright.has(id)) && !(mode === 'muscles' && part?.kind === 'bone')) ||
        (mode === 'organs' && glow === 'vessels' && part !== null && !glowing);
      let color = new THREE.Color();
      let emissive = black;
      let emissiveIntensity = 0;
      let opacity = 1;
      let visible = true;

      if (node.startsWith('muscle-')) {
        visible = mode === 'muscles' || glowing;
        color.set(node === 'muscle-other' ? colors.muscleMuted : colors.muscle).offsetHSL(0, 0, MUSCLE_SHADES.get(node) ?? 0);
        if (mode === 'muscles' && dimmed) color = color.offsetHSL(0, -0.35, 0).lerp(background, 0.55);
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
      } else if (node === 'organ-lungs') {
        visible = mode === 'organs';
        color.set(LUNG_COLOR);
        opacity = bright || glow === 'vessels' ? 0.12 : 0.35;
      } else if (part?.kind === 'bone') {
        color.set(colors.bone);
        if (mode === 'muscles') {
          if (bright) color.lerp(background, 0.35); // the skeleton fades with the muscles around an open group
        } else if (mode === 'organs') {
          opacity = isSelected ? 0.95 : dimmed ? 0.12 : bright ? 0.95 : 0.4;
        }
        // Bone mode: the skeleton alone, solid.
      } else if (part) {
        visible = mode === 'organs';
        color.set(PART_COLORS[part.id] ?? KIND_COLORS[part.kind as keyof typeof KIND_COLORS]);
        if (dimmed) {
          color = color.offsetHSL(0, -0.3, 0).lerp(background, 0.45);
          opacity = 0.22;
        } else if (glowing || part.kind === 'lymph') {
          // Lymph nodes are 4 mm beads; a little glow keeps them findable.
          emissive = color.clone();
          emissiveIntensity = glowing ? 0.45 : 0.3;
        }
      }

      mesh.visible = visible;
      material.color.copy(isSelected ? accent : color);
      material.emissive.copy(isSelected ? accent : emissive);
      material.emissiveIntensity = isSelected ? 0.35 : emissiveIntensity;
      material.transparent = opacity < 1;
      material.opacity = opacity;
      material.depthWrite = opacity >= 0.9;
      // Only the outside of the see-through skin, so it doesn't look doubled.
      material.side = node === 'skin' ? THREE.FrontSide : THREE.DoubleSide;
      material.needsUpdate = true;
      // Draw see-through layers after solid ones, outermost last.
      mesh.renderOrder = node === 'skin' ? 3 : opacity < 1 ? 2 : 0;

      const xray = xrays.get(node);
      if (xray) xray.visible = isSelected && visible;
    }
    renderer.setClearColor(background, 1);
    wake();
  };

  // --- Picking -------------------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  let down: { x: number; y: number; time: number; id: number } | null = null;
  let activePointers = 0;

  canvas.addEventListener('pointerdown', (e) => {
    activePointers++;
    down = activePointers === 1 ? { x: e.clientX, y: e.clientY, time: performance.now(), id: e.pointerId } : null;
    flight = null;
    wake();
  });
  const release = (e: PointerEvent) => {
    activePointers = Math.max(0, activePointers - 1);
    const start = down;
    down = null;
    if (!start || start.id !== e.pointerId || e.type === 'pointercancel') return;
    const moved = Math.hypot(e.clientX - start.x, e.clientY - start.y);
    if (moved > 8 || performance.now() - start.time > 400) return;
    pick(e.clientX, e.clientY);
  };
  canvas.addEventListener('pointerup', release);
  canvas.addEventListener('pointercancel', release);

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
    const aspect = rect.width / rect.height;
    if (Math.abs(camera.aspect - aspect) > 1e-3) {
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    }
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    raycaster.setFromCamera(pointer, camera);

    if (mode === 'muscles' || mode === 'bones') {
      // Everything solid blocks the tap, so tapping a bone or a gap between muscles
      // never selects a muscle on the far side of the body. In bone mode only bones are shown.
      const solid = [...meshes.values()].filter((mesh) => mesh.visible);
      const first = raycaster.intersectObjects(solid, false)[0];
      const id = first ? partId(first.object.name as ModelNodeName, mode) : null;
      if (id) onPick(id);
      return;
    }

    // Organ mode: the skin and lungs are see-through to taps. A tap that passes through faded
    // parts (or bone) onto a part of the open area means that part. The muscle layer, when lit
    // up, covers everything inside.
    const visible = [...meshes].filter(([node, mesh]) => mesh.visible && node !== 'skin' && node !== 'organ-lungs');
    const hits = raycaster.intersectObjects(
      visible.map(([, mesh]) => mesh),
      false,
    );
    if (hits.length === 0 || hits[0].object.name.startsWith('muscle-')) return;
    const parts = hits.flatMap((h) => organPart(h.object.name as ModelNodeName) ?? []);
    const bright = look.bright ? new Set(look.bright) : null;
    const part =
      (bright && parts.find((p) => bright.has(p.id))) ?? parts.find((p) => p.kind !== 'bone') ?? parts[0];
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
        mesh.material = new THREE.MeshStandardMaterial({
          roughness: 0.5,
          metalness: 0,
          envMapIntensity: 0.3,
          side: THREE.DoubleSide,
        });
        meshes.set(node, mesh);

        const all = new THREE.Box3();
        const right = new THREE.Box3();
        const position = mesh.geometry.getAttribute('position');
        for (let i = 0; i < position.count; i++) {
          point.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld);
          all.expandByPoint(point);
          if (point.x < 0) right.expandByPoint(point); // the body's right side is -x
        }
        bounds.set(node, { all, right: right.isEmpty() ? all : right });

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
    },
    (error) => console.error('Failed to load body model', error),
  );

  return {
    update(next) {
      look = next;
      applyLook();
    },
    move(shot) {
      if (meshes.size) move(shot);
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      environment.dispose();
      xrayMaterial.dispose();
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
  camera,
  colors,
  onSelect,
  onReady,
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
  const runCamera = useEffectEvent(() => sceneRef.current?.move(camera));

  useEffect(() => {
    if (!containerRef.current) return;
    const api = createScene(containerRef.current, handlePick, handleLoaded);
    sceneRef.current = api;
    return () => {
      api.dispose();
      sceneRef.current = null;
    };
  }, []);

  useEffect(() => {
    sceneRef.current?.update({ mode, selected, bright, glow, colors });
  }, [mode, selected, bright, glow, colors, loaded]);

  // Only a new command moves the camera; re-renders with the same key leave it alone.
  useEffect(() => {
    if (loaded && camera.key > 0) runCamera();
  }, [camera.key, loaded]);

  return (
    <>
      {IS_DOM && (
        <style>{'html,body,#root{margin:0;padding:0;height:100%;overflow:hidden;background:transparent;}'}</style>
      )}
      <div ref={containerRef} style={{ position: 'absolute', inset: 0, background: colors.background }}>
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
