// --- The speed lab (development builds only) ----------------------------------------------------
// The phone draws the body in its web view, where nothing can be timed from the computer. In a
// development build (Expo Go) the view joins the dev server's message socket, and
// scripts/perf/body-lab.mjs on the computer asks it to draw the body in set ways and time each:
// as it is, without the vessel and nerve branches, with plain shading, at a quarter of the pixels,
// with only the shapes and none of the pixels... What each saves says where the phone's time goes,
// and the numbers come straight back to the computer. Release builds leave all of this out.

import * as THREE from 'three';

/** What the lab needs of the 3D view. */
export interface LabView {
  renderer: THREE.WebGLRenderer;
  scene: THREE.Scene;
  camera: THREE.PerspectiveCamera;
  /** The point the camera turns around. */
  target: THREE.Vector3;
  /** Every part, by node name. */
  meshes: Map<string, THREE.Mesh>;
  /** The parts drawn in pieces, and their pieces. */
  pieces: Map<THREE.Mesh, THREE.Mesh[]>;
  /** The look the app last sent with these changes made to it; null puts the app's own back. */
  setLook(change: Record<string, unknown> | null): void;
  /** Sets every part's materials again from the look shown now (after a test changed them). */
  reapply(): void;
  /** Stops the view's own frames and its work at rest, so only the lab draws. */
  hold(on: boolean): void;
  /** Splits whatever is still waiting to be split, so every run draws the same pieces. */
  splitAll(): void;
  placePieces(): void;
  /** Sizes the drawing again, after the pixel ratio changed. */
  resize(): void;
  fullRatio: number;
  /** The parts kept bright when this part is picked: the ones in its area. */
  areaOf(partId: string): string[];
  setGhost(material: THREE.Material, on: boolean): void;
  isBranch(node: string): boolean;
  isBone(node: string): boolean;
  isSkin(node: string): boolean;
  /** Reads the room's light by level (true) or as three.js does (false); see tissueShader.ts. */
  setLevelReads?(on: boolean): void;
  /** A line on the view while the lab works, so whoever holds the phone leaves it be. */
  status(text: string | null): void;
}

interface Shot {
  position: THREE.Vector3;
  target: THREE.Vector3;
}

interface Scenario {
  look: Record<string, unknown>;
  shot: (view: LabView) => Shot;
}

const ORGANS = { mode: 'organs', selected: [], bright: null, glow: null, hidden: [], isolated: null, isolatedGroup: null, peel: 0 };

const centerOf = (view: LabView, node: string) => {
  const mesh = view.meshes.get(node);
  return mesh ? new THREE.Box3().setFromObject(mesh).getCenter(new THREE.Vector3()) : new THREE.Vector3(0, 1.1, 0);
};
const home = (): Shot => ({ position: new THREE.Vector3(0, 0.95, 3.7), target: new THREE.Vector3(0, 0.9, 0) });
const nearStomach = (view: LabView): Shot => {
  const center = centerOf(view, 'organ-stomach');
  return { position: center.clone().add(new THREE.Vector3(0.05, 0.03, 0.55)), target: center };
};
const besideStomach = (view: LabView): Shot => {
  const center = centerOf(view, 'organ-stomach');
  return { position: center.clone().add(new THREE.Vector3(0.6, 0.1, 0.25)), target: center };
};
const chest = (): Shot => ({ position: new THREE.Vector3(0.15, 1.35, 0.9), target: new THREE.Vector3(0, 1.3, 0) });
const picked = (view: LabView, id: string) => ({ ...ORGANS, selected: [id], bright: view.areaOf(id) });

const SCENARIOS: Record<string, (view: LabView) => Scenario> = {
  organs: () => ({ look: ORGANS, shot: home }),
  'organs close': () => ({ look: ORGANS, shot: nearStomach }),
  'stomach close': (view) => ({ look: picked(view, 'stomach'), shot: nearStomach }),
  'stomach side': (view) => ({ look: picked(view, 'stomach'), shot: besideStomach }),
  'lungs chest': (view) => ({ look: picked(view, 'left_lung'), shot: chest }),
  muscles: () => ({ look: { ...ORGANS, mode: 'muscles' }, shot: home }),
};

/** Each way of drawing the body to time: it changes the view and gives back how to undo it. */
type Variant = (view: LabView) => () => void;

/** Whether a part is faded now (see setGhost in tissueShader.ts). */
const isFaded = (view: LabView, node: string) => (view.meshes.get(node)?.material as THREE.MeshStandardMaterial | undefined)?.defines?.GHOST !== undefined;

/** Every part and its pieces, as drawn. */
const drawnMeshes = (view: LabView, which: (node: string) => boolean) => {
  const list: THREE.Mesh[] = [];
  for (const [node, mesh] of view.meshes) {
    if (!which(node)) continue;
    list.push(mesh, ...(view.pieces.get(mesh) ?? []));
  }
  return list;
};

const hide =
  (which: (view: LabView, node: string) => boolean): Variant =>
  (view) => {
    const was = new Map<THREE.Mesh, boolean>();
    for (const [node, mesh] of view.meshes) {
      if (!which(view, node)) continue;
      was.set(mesh, mesh.visible);
      mesh.visible = false;
    }
    return () => was.forEach((visible, mesh) => (mesh.visible = visible));
  };

/** The same parts in the same colours and see-through, but shaded flat: no lighting at all. */
const plain =
  (which: (view: LabView, node: string) => boolean): Variant =>
  (view) => {
    const was = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    const made = new Map<THREE.Material, THREE.MeshBasicMaterial>();
    for (const mesh of drawnMeshes(view, (node) => which(view, node))) {
      const material = mesh.material as THREE.MeshStandardMaterial;
      let basic = made.get(material);
      if (!basic) {
        basic = new THREE.MeshBasicMaterial({
          color: material.color,
          opacity: material.opacity,
          transparent: material.transparent,
          side: material.side,
          depthWrite: material.depthWrite,
          depthTest: material.depthTest,
          polygonOffset: material.polygonOffset,
          polygonOffsetFactor: material.polygonOffsetFactor,
          polygonOffsetUnits: material.polygonOffsetUnits,
          visible: material.visible,
          forceSinglePass: true,
        });
        made.set(material, basic);
      }
      was.set(mesh, mesh.material);
      mesh.material = basic;
    }
    return () => {
      was.forEach((material, mesh) => (mesh.material = material));
      made.forEach((basic) => basic.dispose());
    };
  };

/** Code a test's swap no longer found, by test: listed with its timings, which are then the unchanged shader's. */
const missed = new Map<string, Set<string>>();

/** A piece of shader code to find and what to put in its place; an optional one may be missing. */
type Swap = [find: string | RegExp, replace: string, optional?: boolean];
type Swaps = { vertex?: Swap[]; fragment?: Swap[] };

/**
 * The shaders of some parts with some of their code swapped (see tissueShader.ts for the code), a
 * test only: to time what that code costs, or what another way of doing it would.
 */
const shaderSwaps =
  (name: string, which: (view: LabView, node: string, material: THREE.MeshStandardMaterial) => boolean, swaps: (material: THREE.MeshStandardMaterial) => Swaps): Variant =>
  (view) => {
    const own = new Map<THREE.Material, Pick<THREE.Material, 'onBeforeCompile' | 'customProgramCacheKey'>>();
    for (const [node, mesh] of view.meshes) {
      const material = mesh.material as THREE.MeshStandardMaterial;
      if (own.has(material) || !which(view, node, material)) continue;
      const { onBeforeCompile, customProgramCacheKey } = material;
      own.set(material, { onBeforeCompile, customProgramCacheKey });
      const { vertex, fragment } = swaps(material);
      const swap = (source: string, list: Swap[] = []) =>
        list.reduce((text, [find, replace, optional]) => {
          const next = text.replace(find, replace);
          if (next === text && !optional) missed.set(name, (missed.get(name) ?? new Set()).add(String(find)));
          return next;
        }, source);
      material.onBeforeCompile = (shader, renderer) => {
        onBeforeCompile.call(material, shader, renderer);
        shader.vertexShader = swap(shader.vertexShader, vertex);
        shader.fragmentShader = swap(shader.fragmentShader, fragment);
      };
      material.customProgramCacheKey = () => `${customProgramCacheKey.call(material)}-${name}`;
      material.needsUpdate = true;
    }
    return () =>
      own.forEach((functions, material) => {
        Object.assign(material, functions);
        material.needsUpdate = true;
      });
  };

/** The faded parts' shaders with some code swapped; the faded branches ('thin', lit at their corners only) too if `thin`. */
const fadedShaders = (name: string, swaps: Swaps, thin = false): Variant =>
  shaderSwaps(name, (view, node, material) => isFaded(view, node) && (thin || material.defines?.GHOST_THIN === undefined), () => swaps);

/** Where a faded part's pixel takes its corners' light, or is lit in full where the surface turns sharply. */
const CORNERS_OR_FULL = /bool ghostCorners = ghostTurn < ([\d.]+);/;

const VARIANTS: Record<string, Variant> = {
  'as is': () => () => {},
  // Every shape goes through the graphics chip, but only one pixel is drawn: what the shapes cost.
  'shapes only': (view) => {
    const { renderer } = view;
    renderer.setScissorTest(true);
    renderer.setScissor(0, 0, 1, 1);
    return () => renderer.setScissorTest(false);
  },
  'quarter pixels': (view) => {
    view.renderer.setPixelRatio(view.fullRatio / 2);
    view.resize();
    return () => {
      view.renderer.setPixelRatio(view.fullRatio);
      view.resize();
    };
  },
  'no branches': hide((view, node) => view.isBranch(node)),
  'no skin': hide((view, node) => view.isSkin(node)),
  'no bones': hide((view, node) => view.isBone(node)),
  // With a part picked: what the faded parts cost in all, and what their lighting does, and the rest's.
  'no faded': hide(isFaded),
  'flat shading': plain(() => true),
  'flat faded': plain(isFaded),
  'flat solid': plain((view, node) => !isFaded(view, node)),
  'flat branches': plain((view, node) => view.isBranch(node)),
  // The parts that are drawn in pieces, drawn whole again.
  'whole parts': (view) => {
    for (const [mesh, list] of view.pieces) {
      mesh.layers.set(0);
      for (const piece of list) piece.visible = false;
    }
    return () => {
      for (const [mesh, list] of view.pieces) {
        mesh.layers.set(1);
        for (const piece of list) piece.visible = true;
      }
    };
  },
  // Faded parts lit at every pixel, as before they were lit at their corners.
  'pixel-lit faded': (view) => {
    for (const mesh of view.meshes.values()) view.setGhost(mesh.material as THREE.Material, false);
    return () => view.reapply();
  },
  // With a part picked, what each piece of the faded parts' lighting costs (tests only, each changes
  // the look): the full lighting at pixels where the surface turns sharply; the lighting at the
  // corners; and every pixel's last step, its tone mapping and the screen's colour curve.
  'faded no fallback': fadedShaders('faded no fallback', { fragment: [[CORNERS_OR_FULL, 'bool ghostCorners = true;']] }),
  'faded unlit corners': fadedShaders(
    'faded unlit corners',
    {
      vertex: [
        ['vGhost = ghostLight( ghostNormal, ghostShade );', 'vGhost = vec3( 0.5 );'],
        ['vGhostBack = ghostLight( - ghostNormal, ghostShade );', 'vGhostBack = vec3( 0.5 );'],
      ],
    },
    true,
  ),
  'faded raw colours': fadedShaders(
    'faded raw colours',
    {
      fragment: [
        ['#include <tonemapping_fragment>', ''],
        ['#include <colorspace_fragment>', ''],
      ],
    },
    true,
  ),
  // A faded part's pixel lit in full only where its surface turns more sharply than this (0.06 now).
  'fallback above 0.12': fadedShaders('fallback above 0.12', { fragment: [[CORNERS_OR_FULL, 'bool ghostCorners = ghostTurn < 0.12;']] }),
  'fallback above 0.25': fadedShaders('fallback above 0.25', { fragment: [[CORNERS_OR_FULL, 'bool ghostCorners = ghostTurn < 0.25;']] }),
  'fallback above 0.5': fadedShaders('fallback above 0.5', { fragment: [[CORNERS_OR_FULL, 'bool ghostCorners = ghostTurn < 0.5;']] }),
  // Lit in full only where the surface also faces away from the eye more than this (the cosine of
  // the angle): the fine dark lines are where it's seen edge on, and facing the eye the roughness
  // a sharp turn adds changes little.
  'fallback edge-on 0.3': fadedShaders('fallback edge-on 0.3', {
    fragment: [[CORNERS_OR_FULL, 'bool ghostCorners = ghostTurn < $1 || dot( nonPerturbedNormal, normalize( vViewPosition ) ) > 0.3;']],
  }),
  'fallback edge-on 0.5': fadedShaders('fallback edge-on 0.5', {
    fragment: [[CORNERS_OR_FULL, 'bool ghostCorners = ghostTurn < $1 || dot( nonPerturbedNormal, normalize( vViewPosition ) ) > 0.5;']],
  }),
  'fallback edge-on 0.7': fadedShaders('fallback edge-on 0.7', {
    fragment: [[CORNERS_OR_FULL, 'bool ghostCorners = ghostTurn < $1 || dot( nonPerturbedNormal, normalize( vViewPosition ) ) > 0.7;']],
  }),
  // The room's light read as three.js reads it (textureGrad), not by level: the same pixels, timed.
  "three's reads": (view) => {
    view.setLevelReads?.(false);
    return () => view.setLevelReads?.(true);
  },
  // What the room's reflections cost, and the lamps: tests only, as the body looks flatter without.
  'no reflections': (view) => {
    const environment = view.scene.environment;
    view.scene.environment = null;
    return () => (view.scene.environment = environment);
  },
  'no lamps': (view) => {
    const lamps = view.scene.children.filter((object) => (object as THREE.Light).isLight && object.visible);
    for (const lamp of lamps) lamp.visible = false;
    return () => lamps.forEach((lamp) => (lamp.visible = true));
  },
};

/** A variant by name; "a + b" is both at once (each made after the one before, undone the other way round). */
const variantNamed = (name: string): Variant | undefined => {
  if (VARIANTS[name]) return VARIANTS[name];
  const parts = name.split(' + ').map((part) => VARIANTS[part]);
  if (parts.length < 2 || parts.some((part) => !part)) return undefined;
  return (view) => {
    const undos = parts.map((part) => part!(view));
    return () => undos.reverse().forEach((undo) => undo());
  };
};

const median = (list: number[]) => [...list].sort((a, b) => a - b)[list.length >> 1] ?? NaN;
const p90 = (list: number[]) => [...list].sort((a, b) => a - b)[Math.min(list.length - 1, Math.floor(list.length * 0.9))] ?? NaN;
const mean = (list: number[]) => (list.length ? list.reduce((sum, n) => sum + n, 0) / list.length : NaN);
const round = (n: number) => Math.round(n * 10) / 10;
const pause = () => new Promise((resolve) => setTimeout(resolve, 0));
const UP = new THREE.Vector3(0, 1, 0);

function createLab(view: LabView) {
  const { renderer, camera } = view;
  const gl = renderer.getContext() as WebGL2RenderingContext;
  const pixel = new Uint8Array(4);

  /** The camera turned `angle` around the shot's target. */
  const aim = (shot: Shot, angle: number) => {
    const offset = shot.position.clone().sub(shot.target).applyAxisAngle(UP, angle);
    camera.position.copy(shot.target).add(offset);
    view.target.copy(shot.target);
    camera.lookAt(shot.target);
    camera.updateMatrixWorld();
  };

  /**
   * Draws a frame and waits for the graphics chip to finish it: the time it took, start to end, and
   * how much of that the phone's processor spent handing the frame over (the rest is the wait).
   */
  const drawTimed = () => {
    const started = performance.now();
    view.placePieces();
    renderer.render(view.scene, camera);
    const handedOver = performance.now();
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
    return { ms: performance.now() - started, cpu: handedOver - started };
  };

  /**
   * Frames drawn as the app draws them, one per screen refresh while the camera turns: the gaps
   * between them, after the first few (while the drawing gets going).
   */
  const liveGaps = (shot: Shot, frames: number) =>
    new Promise<number[]>((resolve) => {
      const gaps: number[] = [];
      let last = 0;
      let i = 0;
      const step = (now: number) => {
        if (last && i > 3) gaps.push(now - last);
        last = now;
        aim(shot, ((i / frames) - 0.5) * 0.5);
        view.placePieces();
        renderer.render(view.scene, camera);
        if (++i <= frames) requestAnimationFrame(step);
        else resolve(gaps);
      };
      requestAnimationFrame(step);
    });

  const info = () => {
    const debug = gl.getExtension('WEBGL_debug_renderer_info');
    let triangles = 0;
    let vertices = 0;
    for (const mesh of view.meshes.values()) {
      triangles += (mesh.geometry.index?.count ?? 0) / 3;
      vertices += mesh.geometry.getAttribute('position').count;
    }
    return {
      gpu: debug ? gl.getParameter(debug.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER),
      vendor: debug ? gl.getParameter(debug.UNMASKED_VENDOR_WEBGL) : gl.getParameter(gl.VENDOR),
      browser: navigator.userAgent,
      devicePixelRatio: window.devicePixelRatio,
      pixelRatio: renderer.getPixelRatio(),
      drawingBuffer: [gl.drawingBufferWidth, gl.drawingBufferHeight],
      samples: gl.getParameter(gl.SAMPLES),
      context: gl.getContextAttributes(),
      maxVertexUniforms: gl.getParameter(gl.MAX_VERTEX_UNIFORM_VECTORS),
      maxFragmentUniforms: gl.getParameter(gl.MAX_FRAGMENT_UNIFORM_VECTORS),
      maxVaryings: gl.getParameter(gl.MAX_VARYING_VECTORS),
      gpuTimer: !!gl.getExtension('EXT_disjoint_timer_query_webgl2'),
      extensions: gl.getSupportedExtensions(),
      parts: view.meshes.size,
      pieces: [...view.pieces.values()].reduce((n, list) => n + list.length, 0),
      triangles,
      vertices,
    };
  };

  /** Puts the view in a scenario: its look, and the camera at its shot. */
  const enter = (name: string) => {
    const make = SCENARIOS[name];
    if (!make) throw new Error(`No scenario "${name}"; there are: ${Object.keys(SCENARIOS).join(', ')}`);
    const scenario = make(view);
    view.setLook(scenario.look);
    const shot = scenario.shot(view);
    aim(shot, 0);
    return shot;
  };

  /**
   * Times each way of drawing (variant) in each scenario. The ways take turns, round after round
   * and each round in the other order, so whatever drifts while the test runs (the phone warming up,
   * its graphics chip's clock) falls on all of them alike: run one after another, a way timed late
   * came out up to a third slower than the same way timed first. Each turn times `frames` frames
   * drawn and waited for one at a time, and then, unless `live` is 0, that many frames drawn as the
   * app draws them, one per screen refresh: their average gap is what someone holding the phone sees.
   */
  const bench = async ({
    scenarios,
    variants,
    frames = 6,
    rounds = 3,
    live = 24,
  }: {
    scenarios: string[];
    variants: string[];
    frames?: number;
    rounds?: number;
    live?: number;
  }) => {
    for (const name of variants) {
      if (!variantNamed(name)) throw new Error(`No variant "${name}"; there are: ${Object.keys(VARIANTS).join(', ')}`);
    }
    missed.clear();
    const results: Record<string, Record<string, unknown>> = {};
    for (const name of scenarios) {
      const shot = enter(name);
      /** Draws a few frames to settle (shaders built, the drawing going) before anything is timed. */
      const settle = async () => {
        for (let i = 0; i < 2; i++) {
          aim(shot, 0);
          drawTimed();
          await pause();
        }
      };
      // Every way's shaders built once before the first round.
      for (const variantName of variants) {
        const undo = variantNamed(variantName)!(view);
        try {
          await settle();
        } finally {
          undo();
        }
      }
      const samples = new Map<string, { waited: number[]; cpu: number[]; gaps: number[]; calls: number; triangles: number }>();
      for (let turn = 0; turn < rounds; turn++) {
        for (const variantName of turn % 2 ? [...variants].reverse() : variants) {
          view.status(`speed test: ${name}, ${variantName} (${turn + 1} of ${rounds})`);
          const undo = variantNamed(variantName)!(view);
          try {
            await settle();
            const sample = samples.get(variantName) ?? { waited: [], cpu: [], gaps: [], calls: 0, triangles: 0 };
            samples.set(variantName, sample);
            for (let i = 0; i < frames; i++) {
              aim(shot, ((i / Math.max(1, frames - 1)) - 0.5) * 0.5);
              const { ms, cpu } = drawTimed();
              sample.waited.push(ms);
              sample.cpu.push(cpu);
              await pause();
            }
            ({ calls: sample.calls, triangles: sample.triangles } = renderer.info.render);
            if (live > 0) sample.gaps.push(...(await liveGaps(shot, live)));
          } finally {
            undo();
          }
        }
      }
      const row: Record<string, unknown> = {};
      for (const variantName of variants) {
        const { waited, cpu, gaps, calls, triangles } = samples.get(variantName)!;
        row[variantName] = {
          ms: round(median(waited)),
          p90: round(p90(waited)),
          cpu: round(median(cpu)),
          ...(gaps.length ? { live: round(mean(gaps)), liveMedian: round(median(gaps)) } : {}),
          calls,
          ktris: Math.round(triangles / 1000),
          ...(missed.get(variantName)?.size ? { missed: [...missed.get(variantName)!] } : {}),
        };
      }
      results[name] = row;
    }
    return results;
  };

  /** How far two ways of drawing a scenario differ, pixel by pixel; with the pictures if asked. */
  const compare = async ({ scenario, a, b, pictures = false }: { scenario: string; a: string; b: string; pictures?: boolean }) => {
    const shot = enter(scenario);
    const width = gl.drawingBufferWidth;
    const height = gl.drawingBufferHeight;
    const grab = async (variantName: string) => {
      const variant = variantNamed(variantName);
      if (!variant) throw new Error(`No variant "${variantName}"; there are: ${Object.keys(VARIANTS).join(', ')}`);
      const undo = variant(view);
      try {
        aim(shot, 0);
        for (let i = 0; i < 3; i++) {
          drawTimed();
          await pause();
        }
        aim(shot, 0);
        view.placePieces();
        renderer.render(view.scene, camera);
        const pixels = new Uint8Array(width * height * 4);
        gl.readPixels(0, 0, width, height, gl.RGBA, gl.UNSIGNED_BYTE, pixels);
        return pixels;
      } finally {
        undo();
      }
    };
    const first = await grab(a);
    const second = await grab(b);
    let over2 = 0;
    let over8 = 0;
    let most = 0;
    for (let i = 0; i < first.length; i += 4) {
      const d = Math.max(Math.abs(first[i] - second[i]), Math.abs(first[i + 1] - second[i + 1]), Math.abs(first[i + 2] - second[i + 2]));
      if (d > 2) over2++;
      if (d > 8) over8++;
      if (d > most) most = d;
    }
    const count = width * height;
    const picture = (pixels: Uint8Array) => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const image = new ImageData(width, height);
      // The drawing's rows run bottom to top.
      for (let y = 0; y < height; y++) image.data.set(pixels.subarray((height - 1 - y) * width * 4, (height - y) * width * 4), y * width * 4);
      canvas.getContext('2d')!.putImageData(image, 0, 0);
      return canvas.toDataURL('image/png');
    };
    return {
      size: [width, height],
      percentOver2: Math.round((10000 * over2) / count) / 100,
      percentOver8: Math.round((100000 * over8) / count) / 1000,
      most,
      ...(pictures ? { a: picture(first), b: picture(second) } : {}),
    };
  };

  /** Runs a request with the view held, and puts the camera, the look and the drawing back after. */
  const run = async (request: Record<string, unknown>) => {
    const position = camera.position.clone();
    const target = view.target.clone();
    view.hold(true);
    view.splitAll();
    try {
      switch (request.op) {
        case 'info':
          return info();
        case 'bench':
          return await bench(request as Parameters<typeof bench>[0]);
        case 'compare':
          return await compare(request as Parameters<typeof compare>[0]);
        default:
          throw new Error(`No op "${String(request.op)}"`);
      }
    } finally {
      camera.position.copy(position);
      view.target.copy(target);
      camera.lookAt(target);
      view.setLook(null);
      view.status(null);
      view.hold(false);
    }
  };
  return { run };
}

/**
 * Joins the dev server's message socket, where the computer's script finds the view and sends it
 * requests. Only when the page came from a dev server; gives back how to leave.
 */
export function startSpeedLab(view: LabView): () => void {
  if (location.protocol !== 'http:' && location.protocol !== 'https:') return () => {};
  const lab = createLab(view);
  let socket: WebSocket | null = null;
  let left = false;
  let retry: ReturnType<typeof setTimeout> | null = null;
  let busy = false;
  const connect = () => {
    const device = encodeURIComponent(navigator.userAgent.slice(0, 160));
    const ws = new WebSocket(`${location.protocol === 'https:' ? 'wss' : 'ws'}://${location.host}/message?anatomyLab=1&device=${device}`);
    socket = ws;
    ws.onmessage = async (event) => {
      let message: { method?: string; params?: Record<string, unknown>; id?: unknown };
      try {
        message = JSON.parse(String(event.data));
      } catch {
        return;
      }
      if (message.method !== 'anatomyLab' || !message.id) return;
      const reply = (body: { result?: unknown; error?: string }) => ws.send(JSON.stringify({ version: 2, id: message.id, ...body }));
      if (busy) return reply({ error: 'The lab is busy with another request.' });
      busy = true;
      try {
        reply({ result: { ok: true, value: await lab.run(message.params ?? {}) } });
      } catch (error) {
        reply({ error: String((error as Error)?.stack ?? error) });
      } finally {
        busy = false;
      }
    };
    ws.onclose = () => {
      socket = null;
      if (!left) retry = setTimeout(connect, 10000);
    };
  };
  connect();
  return () => {
    left = true;
    if (retry) clearTimeout(retry);
    socket?.close();
  };
}
