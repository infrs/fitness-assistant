'use dom';

// Interactive 3D body, rendered with three.js. On Android/iOS this runs inside a
// WebView (an Expo DOM component); on web it renders inline.
//
// Drag to rotate, pinch or scroll to zoom, two-finger drag to pan, tap to select.

import { IS_DOM, type DOMProps } from 'expo/dom';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { ANATOMY_MODEL_GLB_BASE64 } from './model.generated';
import { PICKABLE_ORGANS, type ModelNodeName, type ViewerMode, type ViewSide } from './parts';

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
  /** Ids of selected parts: muscle groups in muscle mode, organ ids or "bones" in organ mode. */
  selected: string[];
  /** Turns the body to face a side. Bump `key` to repeat the same side. */
  view: { side: ViewSide; key: number };
  colors: ViewerColors;
  onSelect: (id: string) => Promise<void>;
  onReady: () => Promise<void>;
  dom?: DOMProps;
}

const ORGAN_COLORS: Record<string, string> = {
  brain: '#e7b3b0',
  eyes: '#f2efe8',
  thyroid: '#c8565f',
  heart: '#b52f3a',
  lungs: '#e8a3a0',
  liver: '#8e3b2f',
  digestion: '#dfa27f',
};

/** Small lightness shifts so neighbouring muscle groups read as separate areas. */
const MUSCLE_SHADES: Partial<Record<ModelNodeName, number>> = {
  'muscle-shoulders': 0.06,
  'muscle-biceps': -0.04,
  'muscle-triceps': 0.03,
  'muscle-forearms': 0.05,
  'muscle-abdominals': 0.05,
  'muscle-neck': -0.03,
  'muscle-traps': 0.05,
  'muscle-middle_back': -0.04,
  'muscle-lats': 0.02,
  'muscle-lower_back': -0.05,
  'muscle-glutes': 0.04,
  'muscle-abductors': -0.04,
  'muscle-adductors': -0.04,
  'muscle-quadriceps': 0.04,
  'muscle-hamstrings': -0.02,
  'muscle-calves': 0.05,
};

/** Part id the app uses for a model node in a given mode, or null if it can't be tapped. */
function partId(node: ModelNodeName, mode: ViewerMode): string | null {
  if (mode === 'muscles') {
    return node.startsWith('muscle-') && node !== 'muscle-other' ? node.slice('muscle-'.length) : null;
  }
  if (node === 'bones') return 'bones';
  if (node.startsWith('organ-')) {
    const organ = node.slice('organ-'.length);
    return (PICKABLE_ORGANS as readonly string[]).includes(organ) ? organ : null;
  }
  return null;
}

// Note: GLTFLoader strips "." and ":" from node names, which is why model nodes use "-".
function decodeModel(): ArrayBuffer {
  const binary = atob(ANATOMY_MODEL_GLB_BASE64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
  return bytes.buffer;
}

interface SceneApi {
  update(mode: ViewerMode, selected: string[], colors: ViewerColors): void;
  turnTo(side: ViewSide): void;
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
  const canvas = renderer.domElement;
  canvas.style.cssText = 'display:block;width:100%;height:100%;touch-action:none;outline:none;';
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 1.6));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(1.5, 2.5, 3);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffffff, 1.1);
  rim.position.set(-1.5, 1.5, -3);
  scene.add(rim);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.05, 50);
  const target = new THREE.Vector3(0, 0.9, 0);
  const homeDistance = 3.7;
  camera.position.set(0, 0.95, homeDistance);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(target);
  controls.enableDamping = true;
  controls.dampingFactor = 0.12;
  controls.rotateSpeed = 0.9;
  controls.screenSpacePanning = true;
  controls.zoomToCursor = true;
  controls.minDistance = 0.5;
  controls.maxDistance = 5;
  controls.minPolarAngle = 0.25;
  controls.maxPolarAngle = Math.PI - 0.25;
  controls.update();

  const meshes = new Map<ModelNodeName, THREE.Mesh>();
  let mode: ViewerMode = 'muscles';
  let selected = new Set<string>();
  let colors: ViewerColors | null = null;

  // --- Rendering only when something changes, to save battery -----------------
  let frame = 0;
  let dirty = true;
  let idleFrames = 0;
  let turn: { from: number; to: number; start: number } | null = null;

  const tick = (now: number) => {
    frame = requestAnimationFrame(tick);
    if (turn) {
      const t = Math.min(1, (now - turn.start) / 450);
      const eased = t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      const offset = camera.position.clone().sub(controls.target);
      const spherical = new THREE.Spherical().setFromVector3(offset);
      spherical.theta = turn.from + (turn.to - turn.from) * eased;
      camera.position.copy(controls.target).add(new THREE.Vector3().setFromSpherical(spherical));
      camera.lookAt(controls.target);
      if (t === 1) turn = null;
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
  canvas.addEventListener('wheel', wake, { passive: true });

  // Keep panning from losing the body off-screen.
  const bounds = new THREE.Box3(new THREE.Vector3(-0.5, 0, -0.3), new THREE.Vector3(0.5, 1.8, 0.3));
  controls.addEventListener('change', () => {
    const clamped = controls.target.clone().clamp(bounds.min, bounds.max);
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

  // --- Materials ------------------------------------------------------------------
  const applyLook = () => {
    if (!colors) return;
    const accent = new THREE.Color(colors.accent);
    for (const [node, mesh] of meshes) {
      const material = mesh.material as THREE.MeshStandardMaterial;
      const id = partId(node, mode);
      const isSelected = id !== null && selected.has(id);
      let color: string;
      let opacity = 1;
      let visible = true;

      let lightness = 0;
      if (node.startsWith('muscle-')) {
        visible = mode === 'muscles';
        color = node === 'muscle-other' ? colors.muscleMuted : colors.muscle;
        lightness = MUSCLE_SHADES[node] ?? 0;
      } else if (node === 'bones') {
        color = colors.bone;
        if (mode === 'organs') opacity = isSelected ? 0.95 : 0.4;
      } else if (node === 'skin') {
        visible = mode === 'organs';
        color = colors.skin;
        opacity = 0.14;
      } else {
        visible = mode === 'organs';
        const organ = node.slice('organ-'.length);
        color = ORGAN_COLORS[organ] ?? '#cc8888';
        if (organ === 'lungs') opacity = 0.35;
      }

      mesh.visible = visible;
      material.color.set(isSelected ? accent : new THREE.Color(color).offsetHSL(0, 0, lightness));
      material.emissive.copy(isSelected ? accent : new THREE.Color(0x000000));
      material.emissiveIntensity = isSelected ? 0.35 : 0;
      material.transparent = opacity < 1;
      material.opacity = opacity;
      material.depthWrite = opacity >= 0.9;
      // Only the outside of the see-through skin, so it doesn't look doubled.
      material.side = node === 'skin' ? THREE.FrontSide : THREE.DoubleSide;
      material.needsUpdate = true;
      // Draw see-through layers after solid ones, outermost last.
      mesh.renderOrder = node === 'skin' ? 3 : opacity < 1 ? 2 : 0;
    }
    if (colors) renderer.setClearColor(new THREE.Color(colors.background), 1);
    wake();
  };

  // --- Picking -------------------------------------------------------------------
  const raycaster = new THREE.Raycaster();
  let down: { x: number; y: number; time: number; id: number } | null = null;
  let activePointers = 0;

  canvas.addEventListener('pointerdown', (e) => {
    activePointers++;
    down = activePointers === 1 ? { x: e.clientX, y: e.clientY, time: performance.now(), id: e.pointerId } : null;
    turn = null;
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
    const rect = canvas.getBoundingClientRect();
    const pointer = new THREE.Vector2(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    const candidates = [...meshes].filter(([node, mesh]) => mesh.visible && partId(node, mode) !== null);
    const hits = raycaster.intersectObjects(
      candidates.map(([, mesh]) => mesh),
      false,
    );
    if (hits.length === 0) return;
    // Organs sit inside the see-through skeleton, so a tap that passes through bone onto an organ means the organ.
    const hit = mode === 'organs' ? (hits.find((h) => h.object.name !== 'bones') ?? hits[0]) : hits[0];
    const id = partId(hit.object.name as ModelNodeName, mode);
    if (id) onPick(id);
  };

  // --- Model ---------------------------------------------------------------------
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  loader.parse(
    decodeModel(),
    '',
    (gltf) => {
      gltf.scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        if (!mesh.isMesh) return;
        mesh.material = new THREE.MeshStandardMaterial({ roughness: 0.62, metalness: 0, side: THREE.DoubleSide });
        meshes.set(mesh.name as ModelNodeName, mesh);
      });
      scene.add(gltf.scene);
      applyLook();
      onLoaded();
    },
    (error) => console.error('Failed to load body model', error),
  );

  return {
    update(nextMode, nextSelected, nextColors) {
      mode = nextMode;
      selected = new Set(nextSelected);
      colors = nextColors;
      applyLook();
    },
    turnTo(side) {
      const offset = camera.position.clone().sub(controls.target);
      const from = new THREE.Spherical().setFromVector3(offset).theta;
      let to = side === 'front' ? 0 : Math.PI;
      // Take the short way round.
      while (to - from > Math.PI) to -= 2 * Math.PI;
      while (to - from < -Math.PI) to += 2 * Math.PI;
      turn = { from, to, start: performance.now() };
      wake();
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      renderer.dispose();
      for (const mesh of meshes.values()) {
        mesh.geometry.dispose();
        (mesh.material as THREE.Material).dispose();
      }
      canvas.remove();
    },
  };
}

export default function AnatomyViewer({ mode, selected, view, colors, onSelect, onReady }: AnatomyViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SceneApi | null>(null);
  const [loaded, setLoaded] = useState(false);

  // Always call the latest callbacks without re-creating the scene.
  const handlePick = useEffectEvent((id: string) => void onSelect(id));
  const handleLoaded = useEffectEvent(() => {
    setLoaded(true);
    void onReady();
  });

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
    sceneRef.current?.update(mode, selected, colors);
  }, [mode, selected, colors, loaded]);

  useEffect(() => {
    if (view.key > 0) sceneRef.current?.turnTo(view.side);
  }, [view.key, view.side]);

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
