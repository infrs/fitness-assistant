// Builds the 3D body model used by the anatomy viewer.
// Usage: npm run data:fetch -- --anatomy && npm run data:anatomy
//
// Source: Z-Anatomy's FBX exports (CC BY-SA 4.0, based on BodyParts3D). We keep
// only what the app needs, merge meshes into one node per tappable part,
// simplify them to a phone-friendly level of detail, and write a compressed GLB.
// The GLB is embedded as base64 in a TypeScript module so the WebGL viewer can
// load it without touching the file system or network.
//
// The source has no textures, so the build bakes what the viewer needs to make the muscles
// look like muscle into each vertex: the direction the fibres run and where the vertex is around
// the muscle (so the fibres can be laid along it), how much like tendon the surface is, and how
// much light reaches it (ambient occlusion).

import { readFileSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { Document, NodeIO, type Node } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { baseNode, DETAIL_NODES, MAX_GIRTH, OTHER_MUSCLE_LAYERS, type DetailNode, type ModelNodeName } from '../src/components/anatomy/parts.ts';
import { SUB_MUSCLE_BY_ID, SUB_MUSCLE_IDS, type SubMuscleId } from '../src/data/muscles.ts';
import { ORGAN_PART_BY_ID, ORGAN_PART_IDS, SEXED_PARTS, type OrganPartId } from '../src/data/organs.ts';
import {
  BONE_GROUP_RULES,
  BONE_RULES,
  FIRMNESS,
  JOINED,
  MALE_GENITAL_SKIN,
  LYMPH_VEINS,
  MUSCLE_RULES,
  NESTED_MUSCLES,
  NESTED_NERVE_GROUPS,
  ORGAN_GROUP_RULES,
  ORGAN_RULES,
  SEGMENTED_NODES,
  SKIN_EXCLUDE,
  TENDON_MESHES,
  TRIMS,
  WALLED_TUBES,
  WELDED_NODES,
  type Rule,
  type Target,
} from './anatomy-rules.ts';
import { fallopianTube, femaleBladder, femaleCrotchSkin, FEMALE_FIRMNESS, femaleOrgans, makeRoom, ovary, placeOvary } from './lib/femaleOrgans.ts';
import { aroundMuscle } from './lib/fibres.ts';
import { blobs, centreline, lymphatics, lymphNode, seeded, tonsil, type Geometry, type LymphNodePoint } from './lib/lymphatics.ts';
import { adjacency, vertexNormals } from './lib/mesh.ts';
import { holesIn, indexSolid, pushOut, separate, type Indexed, type Solid } from './lib/overlaps.ts';
import { ANATOMY_MODEL_OUT, Z_ANATOMY } from './lib/paths.ts';
import { fillHoles, joinPieces, outerWall, smoothSurface, wrapOnto } from './lib/repairs.ts';

/**
 * Largest allowed deviation from the source surface after simplifying, in centimeters.
 * Smaller means more detail and more triangles. On a phone showing the whole body one
 * pixel is about 2.5 mm, and about 0.6 mm when zoomed in 4×, so muscles (what people
 * zoom in on) get 0.4 mm, and see-through or half-hidden parts get less detail.
 */
function maxErrorCm(name: ModelNodeName): number {
  const node = baseNode(name);
  if (node.startsWith('muscle-other-')) return 0.08;
  if (node.startsWith('muscle-')) return 0.04;
  if (node === 'skin') return 0.12;
  if (node in DETAIL_NODES) return 0.04; // thin tubes, which flatten into ribbons with any less detail
  if (node === 'organ-small_intestine') return 0.02; // its tightest bends crumple into shards with any less
  const part = ORGAN_PART_BY_ID[node.slice('organ-'.length) as OrganPartId];
  if (part.area === 'brain' && part.kind === 'organ') return 0.15; // folded surface, seen through the skull
  if (part.area === 'eyes') return 0.025; // small, and framed up close
  if (part.id === 'pituitary_gland' || part.id === 'pineal_gland' || part.id === 'parathyroid_glands') return 0.02; // pea-sized
  if (part.kind === 'bone') return 0.07;
  return 0.06; // organs, vessels, nerves, lymph nodes
}

/** Smallest share of a part's triangles that simplifying keeps. */
const MIN_KEPT_SHARE = 0.02;

const OTHER_MUSCLE_NODES = Object.keys(OTHER_MUSCLE_LAYERS) as (keyof typeof OTHER_MUSCLE_LAYERS)[];

/** Output order: muscles first so they're found quickly, then the rest. */
const NODE_ORDER: ModelNodeName[] = [
  ...SUB_MUSCLE_IDS.map((id) => `muscle-${id}` as const),
  ...OTHER_MUSCLE_NODES,
  'skin',
  ...ORGAN_PART_IDS.map((id) => `organ-${id}` as const),
  ...(Object.keys(DETAIL_NODES) as DetailNode[]),
];

/** Meshes this small are labels/markers in Z-Anatomy, not anatomy. */
const MIN_TRIANGLES = 13;

interface Piece {
  source: string;
  positions: Float32Array;
  indices: Uint32Array;
  /** Normals of the full-detail surface, kept through simplifying so the shading follows the original shape. */
  normals: Float32Array;
  /** Muscles only: the direction the fibres run at each vertex (one direction per source mesh). */
  fibres?: Float32Array;
  /** Muscles only: where each vertex is around the muscle, as a point on a circle (see scripts/lib/fibres.ts). */
  ring?: Float32Array;
  /** Muscles only: how far it is around the muscle the vertex belongs to, in centimeters (one value per source mesh). */
  girth?: Float32Array;
  /** Muscles only: how much like tendon the surface is at each vertex, from 0 to 1. */
  tendon?: Float32Array;
  /** Cut out of a larger mesh, so its border must stay put when simplifying. */
  open?: boolean;
  /** Made by the build at the detail it needs, so it isn't simplified. */
  generated?: boolean;
}

const normalize = (name: string) => name.replace(/_/g, ' ').toLowerCase().trim();

function classify(name: string, rules: Rule[]): Target | undefined {
  const normalized = normalize(name);
  for (const [pattern, target] of rules) if (pattern.test(normalized)) return target;
  return undefined;
}

/** Matches a mesh by its own name first, then by the groups it sits in, innermost first. */
function classifyWithGroups(name: string, groups: string[], rules: Rule[], groupRules: Rule[]): Target | undefined {
  const byName = classify(name, rules);
  if (byName !== undefined) return byName;
  for (let i = groups.length - 1; i >= 0; i--) {
    const byGroup = classify(groups[i], groupRules);
    if (byGroup !== undefined) return byGroup;
  }
  return undefined;
}

function loadFbx(path: string): THREE.Group {
  const bytes = readFileSync(path);
  const warn = console.warn;
  console.warn = () => {}; // FBXLoader is chatty about unsupported material features
  try {
    const root = new FBXLoader().parse(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), '');
    root.updateMatrixWorld(true);
    return root;
  } finally {
    console.warn = warn;
  }
}

function triangleCount(mesh: THREE.Mesh): number {
  const g = mesh.geometry;
  return (g.index ? g.index.count : g.attributes.position.count) / 3;
}

/** The direction a mesh is longest in: the main axis of its vertices' spread. */
function principalAxis(positions: Float32Array): THREE.Vector3 {
  const count = positions.length / 3;
  const mean = new THREE.Vector3();
  for (let i = 0; i < positions.length; i += 3) mean.add(new THREE.Vector3(positions[i], positions[i + 1], positions[i + 2]));
  mean.divideScalar(count);
  const c = [0, 0, 0, 0, 0, 0]; // xx, xy, xz, yy, yz, zz
  for (let i = 0; i < positions.length; i += 3) {
    const x = positions[i] - mean.x;
    const y = positions[i + 1] - mean.y;
    const z = positions[i + 2] - mean.z;
    c[0] += x * x;
    c[1] += x * y;
    c[2] += x * z;
    c[3] += y * y;
    c[4] += y * z;
    c[5] += z * z;
  }
  const axis = new THREE.Vector3(0.3, 1, 0.2).normalize();
  for (let k = 0; k < 64; k++) {
    axis
      .set(
        c[0] * axis.x + c[1] * axis.y + c[2] * axis.z,
        c[1] * axis.x + c[3] * axis.y + c[4] * axis.z,
        c[2] * axis.x + c[4] * axis.y + c[5] * axis.z,
      )
      .normalize();
  }
  return axis;
}

/** Averages a per-vertex value with its neighbours', a few times over, to take out speckle. */
function smoothValues(values: Float32Array, neighbours: number[][], rounds: number): Float32Array {
  let current = values;
  for (let r = 0; r < rounds; r++) {
    const next = new Float32Array(current.length);
    for (let i = 0; i < current.length; i++) {
      let sum = current[i];
      for (const j of neighbours[i]) sum += current[j];
      next[i] = sum / (neighbours[i].length + 1);
    }
    current = next;
  }
  return current;
}

/** Thinner than this (in centimeters), a muscle is all tendon or aponeurosis; thicker than `THICK`, all muscle. */
const THIN = 0.1;
const THICK = 0.35;

/**
 * How much like tendon each vertex of a muscle is, from how thin the muscle is there:
 * tendons and aponeuroses are cords and sheets a millimeter or two thick, while muscle
 * bellies are thick. The thickness at a vertex is the distance to the mesh's other side:
 * the nearest vertex behind it whose surface faces the other way. Muscles that are thin
 * nearly all over, like those of the face and hand, are muscle all over.
 */
function tendonByThickness(positions: Float32Array, normals: Float32Array, indices: Uint32Array): Float32Array {
  const CELL = THICK;
  const count = positions.length / 3;
  const keyOf = (x: number, y: number, z: number) => ((x + 1024) * 2048 + (y + 1024)) * 2048 + (z + 1024);
  const cells = new Map<number, number[]>();
  for (let i = 0; i < count; i++) {
    const key = keyOf(
      Math.floor(positions[i * 3] / CELL),
      Math.floor(positions[i * 3 + 1] / CELL),
      Math.floor(positions[i * 3 + 2] / CELL),
    );
    const list = cells.get(key);
    if (list) list.push(i);
    else cells.set(key, [i]);
  }
  const thicknesses = new Float64Array(count);
  for (let i = 0; i < count; i++) {
    const [px, py, pz] = [positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]];
    const [nx, ny, nz] = [normals[i * 3], normals[i * 3 + 1], normals[i * 3 + 2]];
    const [cx, cy, cz] = [Math.floor(px / CELL), Math.floor(py / CELL), Math.floor(pz / CELL)];
    let thickness = THICK;
    for (let dx = -1; dx <= 1; dx++) {
      for (let dy = -1; dy <= 1; dy++) {
        for (let dz = -1; dz <= 1; dz++) {
          for (const j of cells.get(keyOf(cx + dx, cy + dy, cz + dz)) ?? []) {
            const [qx, qy, qz] = [positions[j * 3] - px, positions[j * 3 + 1] - py, positions[j * 3 + 2] - pz];
            // Behind this vertex's surface, and facing away from it.
            if (qx * nx + qy * ny + qz * nz > -0.01) continue;
            if (normals[j * 3] * nx + normals[j * 3 + 1] * ny + normals[j * 3 + 2] * nz > -0.3) continue;
            thickness = Math.min(thickness, Math.hypot(qx, qy, qz));
          }
        }
      }
    }
    thicknesses[i] = thickness;
  }
  const tendon = new Float32Array(count);
  if (thicknesses.slice().sort()[Math.floor(count * 0.75)] < THICK) return tendon;
  thicknesses.forEach((thickness, i) => {
    const t = THREE.MathUtils.clamp((thickness - THIN) / (THICK - THIN), 0, 1);
    tendon[i] = 1 - t * t * (3 - 2 * t);
  });
  // Smoothed well, so muscle fades into tendon rather than stopping at a line.
  return smoothValues(tendon, adjacency(count, indices), 5);
}

/** World-space, welded copy of a mesh with its normals; muscles also get their fibres and tendons. */
function extract(mesh: THREE.Mesh, muscle?: { allTendon: boolean }): Piece {
  let geometry = mesh.geometry.clone();
  geometry.applyMatrix4(mesh.matrixWorld);
  for (const attribute of Object.keys(geometry.attributes)) {
    if (attribute !== 'position') geometry.deleteAttribute(attribute);
  }
  geometry.morphAttributes = {};
  geometry = mergeVertices(geometry, 1e-3);
  const indices = Uint32Array.from(geometry.index!.array);
  // Mirrored (left-side) meshes have a negative scale, which flips the winding.
  if (mesh.matrixWorld.determinant() < 0) {
    for (let i = 0; i < indices.length; i += 3) [indices[i + 1], indices[i + 2]] = [indices[i + 2], indices[i + 1]];
  }
  const positions = Float32Array.from(geometry.attributes.position.array);
  const normals = vertexNormals(positions, indices);
  const piece: Piece = { source: mesh.name, positions, indices, normals };
  if (muscle) {
    const axis = principalAxis(positions);
    piece.fibres = new Float32Array(positions.length);
    for (let i = 0; i < positions.length; i += 3) piece.fibres.set([axis.x, axis.y, axis.z], i);
    const around = aroundMuscle(positions, indices, axis);
    piece.ring = around.ring;
    piece.girth = new Float32Array(positions.length / 3).fill(around.girth);
    piece.tendon = muscle.allTendon
      ? new Float32Array(positions.length / 3).fill(1)
      : tendonByThickness(positions, normals, indices);
  }
  return piece;
}

/** Splits a piece by triangle height into the parts below and above `fraction` of its height. */
function splitByHeight(piece: Piece, fraction: number): [below: Piece, above: Piece] {
  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 1; i < piece.positions.length; i += 3) {
    minY = Math.min(minY, piece.positions[i]);
    maxY = Math.max(maxY, piece.positions[i]);
  }
  const cut = minY + (maxY - minY) * fraction;
  const below: number[] = [];
  const above: number[] = [];
  const { indices, positions } = piece;
  for (let i = 0; i < indices.length; i += 3) {
    const y = (positions[indices[i] * 3 + 1] + positions[indices[i + 1] * 3 + 1] + positions[indices[i + 2] * 3 + 1]) / 3;
    (y < cut ? below : above).push(indices[i], indices[i + 1], indices[i + 2]);
  }
  const part = (list: number[]): Piece => compact({ ...piece, indices: Uint32Array.from(list), open: true });
  return [part(below), part(above)];
}

/** Drops vertices that no triangle uses, along with their per-vertex values. */
function compact(piece: Piece): Piece {
  const remap = new Int32Array(piece.positions.length / 3).fill(-1);
  const kept: number[] = [];
  const indices = new Uint32Array(piece.indices.length);
  for (let k = 0; k < piece.indices.length; k++) {
    const old = piece.indices[k];
    if (remap[old] === -1) {
      remap[old] = kept.length;
      kept.push(old);
    }
    indices[k] = remap[old];
  }
  const pick = (values: Float32Array, size: number) => {
    const out = new Float32Array(kept.length * size);
    kept.forEach((old, i) => out.set(values.subarray(old * size, old * size + size), i * size));
    return out;
  };
  return {
    ...piece,
    indices,
    positions: pick(piece.positions, 3),
    normals: pick(piece.normals, 3),
    fibres: piece.fibres && pick(piece.fibres, 3),
    ring: piece.ring && pick(piece.ring, 2),
    girth: piece.girth && pick(piece.girth, 1),
    tendon: piece.tendon && pick(piece.tendon, 1),
  };
}

/**
 * Collects the meshes of one FBX file into node buckets. `pick` gets the mesh and
 * the names of its ancestors, outermost first.
 *
 * In most files, meshes inside another mesh are overlays on it (muscle attachment areas,
 * labels) and are skipped, except those `keepNested` names. With `nested`, they are all real
 * parts: in the cardiovascular file each branch sits inside the vessel it comes from, and the
 * liver's segments sit inside the liver. With `nestedIn`, only those in a matching group are, like
 * the nerves' branches. With `muscles`, pieces get their fibres and tendons.
 */
function collect(
  root: THREE.Group,
  pick: (mesh: THREE.Mesh, groups: string[]) => Target | undefined,
  into: Map<ModelNodeName, Piece[]>,
  unmatched: Set<string>,
  {
    nested = false,
    nestedIn,
    keepNested,
    muscles = false,
  }: { nested?: boolean; nestedIn?: RegExp; keepNested?: RegExp; muscles?: boolean } = {},
) {
  const add = (node: ModelNodeName, piece: Piece) => {
    const list = into.get(node) ?? [];
    list.push(piece);
    into.set(node, list);
  };
  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh) return;
    if (triangleCount(mesh) < MIN_TRIANGLES || /j$/.test(mesh.name)) return;
    const groups: string[] = [];
    let insideMesh = false;
    for (let p = mesh.parent; p && p !== root; p = p.parent) {
      groups.unshift(p.name);
      if ((p as THREE.Mesh).isMesh) insideMesh = true;
    }
    const realPart = nested || keepNested?.test(normalize(mesh.name)) || groups.some((g) => nestedIn?.test(normalize(g)));
    if (insideMesh && !realPart) return;
    const target = pick(mesh, groups);
    if (target === undefined) unmatched.add(normalize(mesh.name));
    if (!target) return;
    const piece = extract(mesh, muscles ? { allTendon: TENDON_MESHES.test(normalize(mesh.name)) } : undefined);
    if (typeof target === 'string') {
      add(target, piece);
    } else {
      const [below, above] = splitByHeight(piece, target.splitAt);
      add(target.below, below);
      add(target.above, above);
    }
  });
}

function concat(pieces: Piece[], source: string): Piece {
  const join = (values: (Float32Array | undefined)[]) => {
    if (values.some((v) => !v)) return undefined;
    const out = new Float32Array(values.reduce((sum, v) => sum + v!.length, 0));
    let offset = 0;
    for (const v of values) {
      out.set(v!, offset);
      offset += v!.length;
    }
    return out;
  };
  const indices = new Uint32Array(pieces.reduce((sum, p) => sum + p.indices.length, 0));
  let v = 0;
  let i = 0;
  for (const p of pieces) {
    for (let k = 0; k < p.indices.length; k++) indices[i + k] = p.indices[k] + v;
    v += p.positions.length / 3;
    i += p.indices.length;
  }
  return {
    source,
    indices,
    positions: join(pieces.map((p) => p.positions))!,
    normals: join(pieces.map((p) => p.normals))!,
    fibres: join(pieces.map((p) => p.fibres)),
    ring: join(pieces.map((p) => p.ring)),
    girth: join(pieces.map((p) => p.girth)),
    tendon: join(pieces.map((p) => p.tendon)),
  };
}

function weld(pieces: Piece[], source: string): Piece {
  const joined = concat(pieces, source);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(joined.positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(joined.indices, 1));
  const welded = mergeVertices(geometry, 0.01);
  const positions = Float32Array.from(welded.attributes.position.array);
  const indices = Uint32Array.from(welded.index!.array);
  return { source, positions, indices, normals: vertexNormals(positions, indices) };
}

/**
 * Simplifies a piece as far as possible without moving the surface more than `errorCm`,
 * keeping at least `minShare` of its triangles. Simplifying only removes vertices, so the
 * ones left keep their full-detail normals.
 */
function simplify(piece: Piece, errorCm: number, minShare: number): Piece {
  const floor = Math.max(36, Math.floor((piece.indices.length * minShare) / 3) * 3);
  const [indices] = MeshoptSimplifier.simplify(
    piece.indices,
    piece.positions,
    3,
    floor,
    errorCm,
    piece.open ? ['ErrorAbsolute', 'LockBorder'] : ['ErrorAbsolute'],
  );
  return compact({ ...piece, indices });
}

/**
 * Removes the triangles of `pieces` that lie in front of the `covered` muscles when seen
 * from `side`, or inside them: sheets that run through a muscle would poke out of it in
 * shards. Works on depth maps of the covered muscles' front and back, sampled on a fine grid
 * in the view plane.
 */
function trimCovering(pieces: Piece[], covered: Piece[], side: 'front' | 'back'): Piece[] {
  const CELL = 0.25; // cm
  const MARGIN = 0.02; // cm; a sheet this close behind the covered muscles still counts as running through them
  const depthOf = (z: number) => (side === 'front' ? z : -z); // larger = closer to the viewer
  const keyOf = (cx: number, cy: number) => (cx + 20000) * 40000 + (cy + 20000);
  /** The covered muscles' back in each cell: the depth of their surface farthest from the viewer. */
  const back = new Map<number, number>();
  const mark = (x: number, y: number, d: number) => {
    const key = keyOf(Math.floor(x / CELL), Math.floor(y / CELL));
    if (d < (back.get(key) ?? Infinity)) back.set(key, d);
  };

  for (const { positions: p, indices } of covered) {
    for (let t = 0; t < indices.length; t += 3) {
      const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];
      const [ax, ay, ad] = [p[a], p[a + 1], depthOf(p[a + 2])];
      const [bx, by, bd] = [p[b], p[b + 1], depthOf(p[b + 2])];
      const [cx, cy, cd] = [p[c], p[c + 1], depthOf(p[c + 2])];
      // Vertices and centroid, so tiny triangles still leave a mark.
      mark(ax, ay, ad);
      mark(bx, by, bd);
      mark(cx, cy, cd);
      mark((ax + bx + cx) / 3, (ay + by + cy) / 3, (ad + bd + cd) / 3);
      // Then every grid cell centre inside the triangle.
      const area = (bx - ax) * (cy - ay) - (cx - ax) * (by - ay);
      if (Math.abs(area) < 1e-6) continue;
      for (let gx = Math.floor(Math.min(ax, bx, cx) / CELL); gx <= Math.floor(Math.max(ax, bx, cx) / CELL); gx++) {
        for (let gy = Math.floor(Math.min(ay, by, cy) / CELL); gy <= Math.floor(Math.max(ay, by, cy) / CELL); gy++) {
          const px = (gx + 0.5) * CELL;
          const py = (gy + 0.5) * CELL;
          const w0 = ((bx - px) * (cy - py) - (cx - px) * (by - py)) / area;
          const w1 = ((cx - px) * (ay - py) - (ax - px) * (cy - py)) / area;
          const w2 = 1 - w0 - w1;
          if (w0 < 0 || w1 < 0 || w2 < 0) continue;
          mark(px, py, w0 * ad + w1 * bd + w2 * cd);
        }
      }
    }
  }

  /** Depth of the covered muscles' back around a point (3×3 cells, to bridge sampling gaps). */
  const coverAt = (x: number, y: number): number => {
    const gx = Math.floor(x / CELL);
    const gy = Math.floor(y / CELL);
    let deepest = Infinity;
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) deepest = Math.min(deepest, back.get(keyOf(gx + dx, gy + dy)) ?? Infinity);
    return deepest;
  };

  return pieces.map((piece) => {
    const { positions: p, indices } = piece;
    const kept: number[] = [];
    for (let t = 0; t < indices.length; t += 3) {
      const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];
      const x = (p[a] + p[b] + p[c]) / 3;
      const y = (p[a + 1] + p[b + 1] + p[c + 1]) / 3;
      const d = depthOf((p[a + 2] + p[b + 2] + p[c + 2]) / 3);
      const cover = coverAt(x, y);
      if (cover !== Infinity && d > cover - MARGIN) continue; // in front of the covered muscles, or inside them
      kept.push(indices[t], indices[t + 1], indices[t + 2]);
    }
    if (kept.length === indices.length) return piece;
    return smoothBorder(compact({ ...piece, indices: Uint32Array.from(kept), open: true }));
  });
}

/**
 * Evens out the saw-toothed edge that cutting along triangles leaves: each vertex on an open
 * edge moves toward the middle of its two neighbours along that edge, a few times over.
 */
function smoothBorder(piece: Piece, rounds = 8): Piece {
  const edgeUses = new Map<number, number>();
  const count = piece.positions.length / 3;
  const edgeKey = (a: number, b: number) => Math.min(a, b) * count + Math.max(a, b);
  const { indices } = piece;
  for (let t = 0; t < indices.length; t += 3) {
    for (let e = 0; e < 3; e++) {
      const key = edgeKey(indices[t + e], indices[t + ((e + 1) % 3)]);
      edgeUses.set(key, (edgeUses.get(key) ?? 0) + 1);
    }
  }
  const along = new Map<number, number[]>();
  for (const [key, uses] of edgeUses) {
    if (uses !== 1) continue;
    const a = Math.floor(key / count);
    const b = key % count;
    along.set(a, [...(along.get(a) ?? []), b]);
    along.set(b, [...(along.get(b) ?? []), a]);
  }
  const positions = piece.positions.slice();
  for (let r = 0; r < rounds; r++) {
    const next = positions.slice();
    for (const [v, [a, b, ...more]] of along) {
      if (b === undefined || more.length) continue; // only plain stretches of edge, not where edges meet
      for (let k = 0; k < 3; k++) {
        next[v * 3 + k] = positions[v * 3 + k] * 0.5 + (positions[a * 3 + k] + positions[b * 3 + k]) * 0.25;
      }
    }
    positions.set(next);
  }
  return { ...piece, positions };
}

function meanHeight(piece: Piece): number {
  let sum = 0;
  for (let i = 1; i < piece.positions.length; i += 3) sum += piece.positions[i];
  return sum / (piece.positions.length / 3);
}

/** How deep a node lies for the ambient occlusion: muscle layers 1 to 3, bones under them all. */
function layerDepth(node: ModelNodeName): number | null {
  if (node in OTHER_MUSCLE_LAYERS) return OTHER_MUSCLE_LAYERS[node as keyof typeof OTHER_MUSCLE_LAYERS];
  if (node.startsWith('muscle-')) return SUB_MUSCLE_BY_ID[node.slice('muscle-'.length) as SubMuscleId].layer;
  if (node.startsWith('organ-') && ORGAN_PART_BY_ID[node.slice('organ-'.length) as OrganPartId]?.kind === 'bone') return 4;
  return null;
}

interface BuiltNode {
  name: ModelNodeName;
  piece: Piece;
  depth: number | null;
  /** Baked ambient occlusion per vertex, 1 = fully open to the sky. */
  occlusion?: Float32Array;
}

/**
 * Bakes ambient occlusion into the muscles and bones: how much of the surrounding sky each
 * vertex sees past the parts around it, so the creases between muscles and around joints are
 * darker. A muscle only counts the muscles of its own layer and deeper, plus the bones, so a
 * deep muscle still looks right once the layers above it are peeled away; bones only count
 * bones, as they're seen on their own.
 *
 * The parts' surfaces are drawn into a grid of small cubes, each remembering the deepest part
 * in it, and from each vertex a few dozen rays walk out through the grid.
 */
function bakeOcclusion(nodes: BuiltNode[]) {
  const CELL = 0.004; // m
  const REACH = 0.05; // m; parts farther away than this don't shade
  const OFFSET = CELL * 1.6; // rays start this far off the surface, so it doesn't shade itself
  const RAYS = 28;

  const solid = nodes.filter((n) => n.depth !== null);
  const box = new THREE.Box3();
  for (const { piece } of solid) box.union(new THREE.Box3().setFromArray(piece.positions));
  box.expandByScalar(REACH + OFFSET);
  const size = box.getSize(new THREE.Vector3());
  const [nx, ny, nz] = [Math.ceil(size.x / CELL), Math.ceil(size.y / CELL), Math.ceil(size.z / CELL)];
  const grid = new Uint8Array(nx * ny * nz);
  const cellOf = (x: number, y: number, z: number) => {
    const ix = Math.floor((x - box.min.x) / CELL);
    const iy = Math.floor((y - box.min.y) / CELL);
    const iz = Math.floor((z - box.min.z) / CELL);
    if (ix < 0 || iy < 0 || iz < 0 || ix >= nx || iy >= ny || iz >= nz) return -1;
    return (iy * nz + iz) * nx + ix;
  };

  for (const { piece, depth } of solid) {
    const { positions: p, indices } = piece;
    for (let t = 0; t < indices.length; t += 3) {
      const [a, b, c] = [indices[t] * 3, indices[t + 1] * 3, indices[t + 2] * 3];
      const longest = Math.max(
        Math.hypot(p[b] - p[a], p[b + 1] - p[a + 1], p[b + 2] - p[a + 2]),
        Math.hypot(p[c] - p[a], p[c + 1] - p[a + 1], p[c + 2] - p[a + 2]),
        Math.hypot(p[c] - p[b], p[c + 1] - p[b + 1], p[c + 2] - p[b + 2]),
      );
      const steps = Math.max(1, Math.ceil(longest / (CELL * 0.5)));
      for (let i = 0; i <= steps; i++) {
        for (let j = 0; i + j <= steps; j++) {
          const u = i / steps;
          const v = j / steps;
          const cell = cellOf(
            p[a] + (p[b] - p[a]) * u + (p[c] - p[a]) * v,
            p[a + 1] + (p[b + 1] - p[a + 1]) * u + (p[c + 1] - p[a + 1]) * v,
            p[a + 2] + (p[b + 2] - p[a + 2]) * u + (p[c + 2] - p[a + 2]) * v,
          );
          if (cell >= 0 && grid[cell] < depth!) grid[cell] = depth!;
        }
      }
    }
  }

  // Ray directions around +z, spread evenly and denser toward the top (cosine-weighted), so a
  // plain average of what they hit is the occlusion.
  const golden = Math.PI * (3 - Math.sqrt(5));
  const directions = Array.from({ length: RAYS }, (_, k) => {
    const r = Math.sqrt((k + 0.5) / RAYS) * 0.94; // stay off the horizon, where rays graze the surface
    const angle = k * golden;
    return new THREE.Vector3(r * Math.cos(angle), r * Math.sin(angle), Math.sqrt(1 - r * r));
  });

  const normal = new THREE.Vector3();
  const tangent = new THREE.Vector3();
  const bitangent = new THREE.Vector3();
  for (const node of solid) {
    const { positions: p, normals: n, indices } = node.piece;
    const count = p.length / 3;
    const open = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      normal.set(n[i * 3], n[i * 3 + 1], n[i * 3 + 2]);
      tangent.set(Math.abs(normal.x) < 0.9 ? 1 : 0, Math.abs(normal.x) < 0.9 ? 0 : 1, 0).cross(normal).normalize();
      bitangent.crossVectors(normal, tangent);
      const ox = p[i * 3] + normal.x * OFFSET;
      const oy = p[i * 3 + 1] + normal.y * OFFSET;
      const oz = p[i * 3 + 2] + normal.z * OFFSET;
      let blocked = 0;
      for (const d of directions) {
        const dx = tangent.x * d.x + bitangent.x * d.y + normal.x * d.z;
        const dy = tangent.y * d.x + bitangent.y * d.y + normal.y * d.z;
        const dz = tangent.z * d.x + bitangent.z * d.y + normal.z * d.z;
        for (let t = 0; t < REACH; t += CELL * 0.75) {
          const cell = cellOf(ox + dx * t, oy + dy * t, oz + dz * t);
          if (cell >= 0 && grid[cell] >= node.depth!) {
            blocked += 1 - (t / REACH) * 0.5; // near parts shade more than far ones
            break;
          }
        }
      }
      open[i] = 1 - blocked / RAYS;
    }
    node.occlusion = smoothValues(open, adjacency(count, indices), 2);
  }
}

// ---------------------------------------------------------------------------

await MeshoptSimplifier.ready;
await MeshoptEncoder.ready;

const buckets = new Map<ModelNodeName, Piece[]>();
const unmatchedMuscles = new Set<string>();
const unmatchedBones = new Set<string>();
const ignored = new Set<string>();

console.log('Loading muscles…');
collect(loadFbx(Z_ANATOMY.muscles.file), (mesh) => classify(mesh.name, MUSCLE_RULES), buckets, unmatchedMuscles, {
  keepNested: NESTED_MUSCLES,
  muscles: true,
});

console.log('Loading skeleton…');
collect(
  loadFbx(Z_ANATOMY.skeleton.file),
  (mesh, groups) => classifyWithGroups(mesh.name, groups, BONE_RULES, BONE_GROUP_RULES),
  buckets,
  unmatchedBones,
);

console.log('Loading skin…');
// Some regions sit inside others in the source's tree, like the groin's femoral triangles and the
// folds under the buttocks, but they're patches of their own that fill holes in the regions around
// them, so they're kept too.
collect(
  loadFbx(Z_ANATOMY.skin.file),
  (mesh) => (SKIN_EXCLUDE.test(normalize(mesh.name)) ? null : MALE_GENITAL_SKIN.test(normalize(mesh.name)) ? 'skin--male' : 'skin'),
  buckets,
  ignored,
  { nested: true },
);

/** The whole liver, which the source has besides its segments: the smooth surface its lobes are wrapped onto. */
let wholeLiver: Piece | undefined;
for (const [source, nested, nestedIn] of [
  [Z_ANATOMY.organs, true, undefined],
  [Z_ANATOMY.heart, true, undefined],
  [Z_ANATOMY.lymphoid, true, undefined],
  [Z_ANATOMY.nervous, false, NESTED_NERVE_GROUPS],
] as const) {
  console.log(`Loading ${source.file.split(/[\\/]/).pop()}…`);
  const root = loadFbx(source.file);
  if (source === Z_ANATOMY.organs) {
    const liver = root.getObjectByName('Liver') as THREE.Mesh | undefined;
    if (!liver?.isMesh) throw new Error('Cannot find the whole liver in the visceral file.');
    wholeLiver = extract(liver);
  }
  collect(
    root,
    (mesh, groups) => classifyWithGroups(mesh.name, groups, ORGAN_RULES, ORGAN_GROUP_RULES) ?? null,
    buckets,
    ignored,
    { nested, nestedIn },
  );
}

// The holes in the small intestine, and the one in the stomach's front wall, are filled, and the
// tubes modelled as a wall around a hollow keep only their outer surface (see
// scripts/lib/repairs.ts). The intestine's two ends, where it joins the duodenum and the colon, are
// its widest holes; they're capped, and kept as where it joins.
for (const node of WALLED_TUBES) {
  const pieces = buckets.get(node)!;
  if (pieces.length !== 1) throw new Error(`Expected one mesh for ${node}, found ${pieces.length}.`);
  const wall = outerWall(pieces[0].positions, pieces[0].indices);
  const { positions, indices } = fillHoles(wall.positions, wall.indices, 0);
  buckets.set(node, [{ ...pieces[0], positions, indices, normals: vertexNormals(positions, indices) }]);
}
const [jejunum] = buckets.get('organ-small_intestine')!;
const intestineEnds = holesIn(jejunum.positions, jejunum.indices)
  .sort((a, b) => b.radius - a.radius)
  .slice(0, 2);
for (const [node, minRadius, expected] of [
  ['organ-small_intestine', 0, 150],
  ['organ-stomach', 2, 1],
] as const) {
  const [piece] = buckets.get(node)!;
  const { positions, indices, holes } = fillHoles(piece.positions, piece.indices, minRadius);
  if (holes.length < expected) throw new Error(`Expected at least ${expected} holes in ${node} to fill, found ${holes.length}.`);
  if (node === 'organ-small_intestine') smoothSurface(positions, indices, 5);
  buckets.set(node, [{ ...piece, positions, indices, normals: vertexNormals(positions, indices) }]);
}
// The liver's lobes are joined from its segments and wrapped onto the whole liver, so each is one
// smooth closed surface, with no lines where the segments met.
for (const name of SEGMENTED_NODES) {
  const { positions, indices } = joinPieces(buckets.get(name)!);
  const normals = wrapOnto({ positions, indices }, wholeLiver!, 0.8);
  buckets.set(name, [{ source: name, positions, indices, normals }]);
}

// Organs that cut into each other are pushed apart (see scripts/lib/overlaps.ts).
const solidKind = (solid: Solid) => ORGAN_PART_BY_ID[solid.name.slice('organ-'.length) as OrganPartId].kind;
const joinedPairs = new Set(JOINED.map((pair) => [...pair].sort().join(' ')));
const solids = (Object.keys(FIRMNESS) as ModelNodeName[]).map((node) => {
  const pieces = buckets.get(node)!;
  const { positions, indices, normals } = concat(pieces, node);
  const extraEnds = node === 'organ-small_intestine' ? intestineEnds : [];
  return { pieces, solid: indexSolid({ name: node, positions, indices, normals, firmness: FIRMNESS[node]!, extraEnds }) };
});
console.log('Pushing apart organs that overlap…');
const separation = separate(
  solids.map((s) => s.solid),
  {
    gap: 0.1,
    reach: 2.5,
    rounds: 8,
    meets: (a, b) => {
      if (joinedPairs.has([a.name, b.name].sort().join(' '))) return false;
      const bones = [a, b].filter((s) => solidKind(s) === 'bone').length;
      // Bones only push organs: not each other, nor the vessels passing through them.
      return bones === 0 || (bones === 1 && [a, b].some((s) => solidKind(s) === 'organ'));
    },
  },
);
console.log(separation.join('\n'));
// Back into the meshes they came from.
for (const { pieces, solid } of solids) {
  let offset = 0;
  buckets.set(
    solid.name as ModelNodeName,
    pieces.map((piece) => {
      const [start, end] = [offset, offset + piece.positions.length];
      offset = end;
      return { ...piece, positions: solid.positions.slice(start, end), normals: solid.normals.slice(start, end) };
    }),
  );
}

// The lymphatic system: Z-Anatomy's beads become bean-shaped nodes and almond-shaped tonsils, and
// the lymphatic vessels are drawn between them (see scripts/lib/lymphatics.ts). Nodes half inside
// an organ are moved out of it first.
const generatedPiece = (source: string, { positions, indices }: Geometry): Piece => ({
  source,
  positions,
  indices,
  normals: vertexNormals(positions, indices),
  generated: true,
});
const lymphNodes: LymphNodePoint[] = [];
let movedNodes = 0;
for (const id of ORGAN_PART_IDS.filter((id) => ORGAN_PART_BY_ID[id].kind === 'lymph')) {
  const node = `organ-${id}` as const;
  const beads = (buckets.get(node) ?? []).flatMap((piece) => blobs(piece.positions, piece.indices).map((blob) => ({ ...blob, source: piece.source })));
  movedNodes += pushOut(beads, solids.map((s) => s.solid), 0.1);
  lymphNodes.push(...beads);
  buckets.set(
    node,
    beads.map((bead, i) => generatedPiece(bead.source, lymphNode(bead.center, bead.radius, seeded(`${bead.source} ${i}`)))),
  );
}
buckets.set(
  'organ-palatine_tonsils',
  (buckets.get('organ-palatine_tonsils') ?? []).flatMap((piece) =>
    blobs(piece.positions, piece.indices).map((blob) => generatedPiece(piece.source, tonsil(blob.center, blob.radius))),
  ),
);
{
  const allPieces = [...buckets.values()].flat();
  const piecesNamed = (pattern: RegExp) => allPieces.filter((p) => pattern.test(normalize(p.source)));
  const positionsOf = (node: ModelNodeName) => concat(buckets.get(node) ?? [], node).positions;
  // Where each internal jugular vein meets the subclavian: the bottom of its centreline.
  const angles = piecesNamed(/^internal jugular vein[lr]$/).map((p) => centreline(p.positions)[0]);
  const left = angles.find((p) => p.x > 0);
  const right = angles.find((p) => p.x < 0);
  if (!left || !right) throw new Error('Cannot find the venous angles for the lymphatic ducts; check the jugular veins.');
  const { tubes, report } = lymphatics({
    nodes: lymphNodes,
    veins: LYMPH_VEINS.flatMap(([pattern, vessels]) =>
      piecesNamed(pattern).map((p) => ({ line: centreline(p.positions), vessels, name: p.source })),
    ),
    spine: {
      cervical: positionsOf('organ-cervical_vertebrae'),
      thoracic: positionsOf('organ-thoracic_vertebrae'),
      lumbar: positionsOf('organ-lumbar_vertebrae'),
    },
    venousAngles: { left, right },
  });
  buckets.set('detail-lymph', tubes.map((tube) => generatedPiece('lymphatics', tube)));
  console.log(`Lymphatics: ${report}; ${movedNodes} nodes moved out of the organs they were half inside`);
}

/**
 * A woman's body (see scripts/lib/femaleOrgans.ts): the skin of her crotch, in place of his
 * genitals' (`skin--male`), which cover a gap between the thighs; her bladder; the female organs;
 * and her copies of the organs around them, pushed aside where the female organs press into them.
 * A part with a copy of its own is written as two nodes, `--male` and `--female`. The vessels of
 * the penis and testes are his alone (see anatomy-rules.ts).
 */
function buildWomansBody() {
  // The anal region: the top of the skin between the buttocks, in the middle of the body.
  const [skin] = buckets.get('skin')!;
  let anus: THREE.Vector3 | null = null;
  for (let v = 0; v < skin.positions.length / 3; v++) {
    const [x, y, z] = skin.positions.subarray(v * 3, v * 3 + 3);
    if (Math.abs(x) < 0.6 && z < -1 && z > -6 && y > 70 && y < 82 && (!anus || y > anus.y)) anus = new THREE.Vector3(0, y, z);
  }
  if (!anus) throw new Error('Cannot find the skin of the perineum.');
  // Her crotch, closed over from a point in the pelvis just above it, level with the perineum.
  const crotch = femaleCrotchSkin(skin, anus.clone().add(new THREE.Vector3(0, 2.8, 5.6)), anus.y - 1.5);
  buckets.set('skin--female', [generatedPiece('female genitals', crotch)]);
  // The opening of the vagina: in the middle of her crotch, about 5 cm in front of the anal region.
  let opening: THREE.Vector3 | null = null;
  for (let v = 0; v < crotch.positions.length / 3; v++) {
    const [x, y, z] = crotch.positions.subarray(v * 3, v * 3 + 3);
    const at = anus.z + 4.9;
    if (Math.abs(x) < 0.3 && (!opening || Math.abs(z - at) < Math.abs(opening.z - at))) opening = new THREE.Vector3(0, y + 0.4, z);
  }
  if (!opening) throw new Error('Cannot find the middle of her crotch.');
  console.log(`Her crotch: ${crotch.indices.length / 3} triangles; the vagina opens at height ${opening.y.toFixed(1)} cm, ${opening.z.toFixed(1)} cm forward`);

  const hisBladder = buckets.get('organ-urinary_bladder')!;
  const bladderBox = new THREE.Box3();
  for (const piece of hisBladder) bladderBox.union(new THREE.Box3().setFromArray(piece.positions));
  const { uterus, vagina, adnexa } = femaleOrgans(bladderBox, opening);
  buckets.set('organ-uterus', [generatedPiece('female organs', uterus)]);
  buckets.set('organ-vagina', [generatedPiece('female organs', vagina)]);

  // Her copies of the parts around the uterus and vagina, which make way for them.
  const herBladder = hisBladder.map((piece) => {
    const positions = femaleBladder(piece.positions, bladderBox);
    return { ...piece, positions, normals: vertexNormals(positions, piece.indices) };
  });
  const female = (node: ModelNodeName) => SEXED_PARTS[node.slice('organ-'.length) as OrganPartId] === 'female';
  const solids = (Object.keys(FEMALE_FIRMNESS) as ModelNodeName[]).map((node) => {
    const pieces = node === 'organ-urinary_bladder' ? herBladder : buckets.get(node)!;
    const { positions, indices, normals } = concat(pieces, node);
    const extraEnds = node === 'organ-small_intestine' ? intestineEnds : [];
    return { node, pieces, before: positions.slice(), solid: indexSolid({ name: node, positions, indices, normals, firmness: FEMALE_FIRMNESS[node]!, extraEnds }) };
  });
  console.log('Pushing the organs around the female ones aside…');
  // The bones of the pelvis, which the bowel is kept out of as it moves; they stay as they are.
  const pelvis = (['organ-hip_bone', 'organ-sacrum_coccyx'] as const).map((node) => {
    const { positions, indices, normals } = concat(buckets.get(node)!, node);
    return indexSolid({ name: node, positions, indices, normals, firmness: 10 });
  });
  // First the bowel out of the places the ovaries belong (see makeRoom).
  const shifted = new Set<Solid>();
  const bowel = solids.filter((s) => !female(s.node) && s.solid.firmness <= 1).map((s) => s.solid);
  const rest = [...solids.map((s) => s.solid).filter((solid) => !bowel.includes(solid)), ...pelvis];
  for (const { side, ovary: home } of adnexa) {
    const made = makeRoom(bowel, home, side, rest);
    if (made === null) continue;
    for (const solid of made.moved) shifted.add(solid);
    console.log(`  ${made.report}`);
  }
  // Then the usual pressing apart, where a female organ meets another part (the rest already met in
  // the man's body), and where the bowel that moved meets anything, the bones too.
  const report = separate([...solids.map((s) => s.solid), ...pelvis], {
    gap: 0.1,
    reach: 4,
    rounds: 8,
    meets: (a, b) => {
      // Parts that run into each other, like one stretch of the bowel into the next, stay joined.
      if (joinedPairs.has([a.name, b.name].sort().join(' '))) return false;
      if (pelvis.includes(a as Indexed) || pelvis.includes(b as Indexed)) return shifted.has(a) || shifted.has(b);
      return shifted.has(a) || shifted.has(b) || female(a.name as ModelNodeName) !== female(b.name as ModelNodeName);
    },
  });
  console.log(report.join('\n'));
  for (const { node, pieces, before, solid } of solids) {
    let offset = 0;
    const moved = pieces.map((piece) => {
      const [start, end] = [offset, offset + piece.positions.length];
      offset = end;
      return { ...piece, positions: solid.positions.slice(start, end), normals: solid.normals.slice(start, end) };
    });
    if (female(node)) {
      buckets.set(node, moved);
      continue;
    }
    let most = 0;
    for (let i = 0; i < before.length; i += 3) {
      most = Math.max(most, Math.hypot(before[i] - solid.positions[i], before[i + 1] - solid.positions[i + 1], before[i + 2] - solid.positions[i + 2]));
    }
    // Her bladder is her own shape even where nothing presses on it.
    if (node !== 'organ-urinary_bladder' && most < 0.1) continue;
    buckets.set(`${node}--male` as ModelNodeName, buckets.get(node)!);
    buckets.set(`${node}--female` as ModelNodeName, moved);
    buckets.delete(node);
    console.log(`  ${node}: her own copy, moved up to ${(most * 10).toFixed(1)} mm`);
  }

  // The ovaries and tubes, fitted into her pelvis as it now is. Everything of hers near them is in
  // their way: the organs, bones and large vessels are solid to an ovary, which is put clear of
  // them; the nerves and small vessels it misses if it can.
  const region = new THREE.Box3();
  for (const { ovary: home, corner } of adnexa) region.expandByPoint(home).expandByPoint(corner);
  region.expandByScalar(6);
  const inTheWay: { solid: Indexed; fine: boolean }[] = [];
  for (const [node, pieces] of buckets) {
    const name = baseNode(node);
    if (name.startsWith('muscle-') || name === 'skin' || node.endsWith('--male')) continue;
    const part = name.startsWith('organ-') ? ORGAN_PART_BY_ID[name.slice('organ-'.length) as OrganPartId] : null;
    if (part && SEXED_PARTS[part.id] === 'male') continue;
    const near = pieces.filter((piece) => region.intersectsBox(new THREE.Box3().setFromArray(piece.positions)));
    if (near.length === 0) continue;
    const { positions, indices, normals } = concat(near, node);
    // Firmer than the tubes, which are the ones to give way.
    const firmness = FEMALE_FIRMNESS[name] ?? 5;
    const fine = !(part?.kind === 'organ' || part?.kind === 'bone' || name in FEMALE_FIRMNESS);
    inTheWay.push({ solid: indexSolid({ name: node, positions, indices, normals, firmness }), fine });
  }
  const firm = inTheWay.filter((p) => !p.fine).map((p) => p.solid);
  const thin = inTheWay.filter((p) => p.fine).map((p) => p.solid);
  const placed = adnexa.map(({ side, ovary: home, corner }) => {
    const { center, meets } = placeOvary(home, side, firm, thin);
    const moved = `${(center.distanceTo(home) * 10).toFixed(0)} mm from its place`;
    console.log(
      `  ${side > 0 ? 'left' : 'right'} ovary: ${meets === null ? 'no clear spot found, left in its place' : `${moved}, meeting ${meets} of the nerves and small vessels`}`,
    );
    return { side, center, corner };
  });
  const ovaries = concat(
    placed.map(({ side, center }) => generatedPiece('female organs', ovary(center, side))),
    'organ-ovaries',
  );
  const tubePieces = placed.map(({ side, center, corner }) => generatedPiece('female organs', fallopianTube(corner, center, side)));
  const tubes = concat(tubePieces, 'organ-fallopian_tubes');
  // The tubes are soft, and bend around whatever they meet, the ovaries too; where they leave the
  // uterus they stay in it.
  const tubeSolid = indexSolid({
    name: 'organ-fallopian_tubes',
    positions: tubes.positions,
    indices: tubes.indices,
    normals: tubes.normals,
    firmness: 0.5,
    extraEnds: placed.map(({ corner }) => ({ center: corner, radius: 0.5 })),
  });
  const ovarySolid = indexSolid({ name: 'organ-ovaries', positions: ovaries.positions, indices: ovaries.indices, normals: ovaries.normals, firmness: 3 });
  const tubeReport = separate([tubeSolid, ovarySolid, ...firm, ...thin], {
    gap: 0.1,
    reach: 4,
    rounds: 10,
    meets: (a, b) => a === tubeSolid || b === tubeSolid,
  });
  console.log(tubeReport.join('\n'));
  buckets.set('organ-ovaries', [{ ...ovaries, generated: true }]);
  buckets.set('organ-fallopian_tubes', [{ ...tubes, positions: tubeSolid.positions, normals: tubeSolid.normals, generated: true }]);
  // What still cuts into them, triangle against triangle, for the record.
  const same = new THREE.Matrix4();
  for (const [organ, piece] of [
    ['ovaries', ovaries],
    ['fallopian tubes', { ...tubes, positions: tubeSolid.positions }],
  ] as const) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(piece.positions, 3));
    geometry.setIndex(new THREE.BufferAttribute(piece.indices, 1));
    const cutting = inTheWay.filter(({ solid }) => solid.bvh.intersectsGeometry(geometry, same)).map(({ solid }) => solid.name);
    console.log(`  the ${organ} still cut into: ${cutting.join(', ') || 'nothing'}`);
  }
}

if (unmatchedMuscles.size > 0) {
  console.warn(`\nMuscle meshes matched by no rule (dropped):\n  ${[...unmatchedMuscles].sort().join('\n  ')}\n`);
}
if (unmatchedBones.size > 0) {
  console.warn(`\nSkeleton meshes matched by no rule (dropped):\n  ${[...unmatchedBones].sort().join('\n  ')}\n`);
}

// Guard against label mix-ups in the source (see the trapezius note in anatomy-rules.ts).
const upperTraps = buckets.get('muscle-trapezius_upper');
const lowerTraps = buckets.get('muscle-trapezius_lower');
if (!upperTraps || !lowerTraps || meanHeight(concat(upperTraps, '')) <= meanHeight(concat(lowerTraps, ''))) {
  throw new Error('Upper trapezius is not above lower trapezius; check the trapezius rules.');
}

const triangles = (pieces: Piece[]) => pieces.reduce((sum, p) => sum + p.indices.length / 3, 0);
for (const { node, uncover, side } of TRIMS) {
  const pieces = buckets.get(node);
  const covered = uncover.flatMap((n) => buckets.get(n) ?? []);
  if (!pieces || covered.length === 0) throw new Error(`Cannot trim ${node}: missing meshes.`);
  const trimmed = trimCovering(pieces, covered, side);
  console.log(`Trimmed ${node} where it covers ${uncover.join(', ')}: ${triangles(pieces)} → ${triangles(trimmed)} triangles`);
  buckets.set(node, trimmed);
}

// Patchwork surfaces are welded into one before simplifying, so no cracks open between patches.
// The brain parts meet each other along their open borders, and the skin meets the skin of either
// sex's genitals, so those borders stay put.
for (const name of WELDED_NODES) {
  const pieces = buckets.get(name);
  if (pieces) buckets.set(name, [{ ...weld(pieces, name), open: true }]);
}

buildWomansBody();

const missing = NODE_ORDER.filter((name) => !buckets.get(name)?.length && !buckets.get(`${name}--male` as ModelNodeName)?.length);
if (missing.length > 0) throw new Error(`No meshes found for: ${missing.join(', ')}. Check anatomy-rules.ts.`);
/** The nodes written out: each part that differs between the sexes as its two versions. */
const OUTPUT_ORDER = NODE_ORDER.flatMap((name) =>
  ([name, `${name}--male`, `${name}--female`] as ModelNodeName[]).filter((node) => buckets.get(node)?.length),
);

// Place the body with feet at y = 0, centered on x/z, in meters (the source is in centimeters).
const skinBox = new THREE.Box3();
for (const p of [...(buckets.get('skin') ?? []), ...(buckets.get('skin--male') ?? [])]) skinBox.union(new THREE.Box3().setFromArray(p.positions));
const center = skinBox.getCenter(new THREE.Vector3());
const toMeters = (positions: Float32Array) => {
  const out = new Float32Array(positions.length);
  for (let i = 0; i < positions.length; i += 3) {
    out[i] = (positions[i] - center.x) * 0.01;
    out[i + 1] = (positions[i + 1] - skinBox.min.y) * 0.01;
    out[i + 2] = (positions[i + 2] - center.z) * 0.01;
  }
  return out;
};

const report: string[] = [];
const built: BuiltNode[] = [];
for (const name of OUTPUT_ORDER) {
  const pieces = buckets.get(name)!;
  const before = triangles(pieces);
  const piece = concat(
    pieces.map((p) => (p.generated ? p : simplify(p, maxErrorCm(name), MIN_KEPT_SHARE))),
    name,
  );
  built.push({ name, piece: { ...piece, positions: toMeters(piece.positions) }, depth: layerDepth(name) });
  const tendonShare = piece.tendon ? ` tendon ${Math.round((piece.tendon.reduce((a, b) => a + b, 0) / piece.tendon.length) * 100)}%` : '';
  report.push(
    `  ${name.padEnd(40)} ${String(pieces.length).padStart(4)} meshes  ${String(before).padStart(8)} → ${String(piece.indices.length / 3).padStart(6)} triangles${tendonShare}`,
  );
}

console.log('Baking ambient occlusion…');
bakeOcclusion(built);

const doc = new Document();
const buffer = doc.createBuffer();
const scene = doc.createScene('body');
let totalTriangles = 0;
/** Triangles per kind of part, for the summary line. */
const byKind = new Map<string, number>();
const kindOf = (node: ModelNodeName) => {
  const name = baseNode(node);
  return name.startsWith('muscle-') || name === 'skin' || name in DETAIL_NODES
    ? name.split('-')[0]
    : ORGAN_PART_BY_ID[name.slice('organ-'.length) as OrganPartId].kind;
};

/** Values as bytes, four per vertex (glTF wants vertex data in 4-byte steps): -1 to 1 signed, or 0 to 1. */
const toBytes = (count: number, values: (i: number) => [number, number, number, number], signed: boolean) => {
  const out = signed ? new Int8Array(count * 4) : new Uint8Array(count * 4);
  const scale = signed ? 127 : 255;
  for (let i = 0; i < count; i++) {
    values(i).forEach((v, k) => (out[i * 4 + k] = Math.round(THREE.MathUtils.clamp(v, signed ? -1 : 0, 1) * scale)));
  }
  return out;
};

for (const { name, piece, occlusion } of built) {
  const vertexCount = piece.positions.length / 3;
  const indexArray = vertexCount < 65536 ? Uint16Array.from(piece.indices) : Uint32Array.from(piece.indices);
  const normals = piece.normals.slice();
  for (let i = 0; i < normals.length; i += 3) {
    const length = Math.hypot(normals[i], normals[i + 1], normals[i + 2]) || 1;
    normals[i] /= length;
    normals[i + 1] /= length;
    normals[i + 2] /= length;
  }
  const accessor = (
    type: 'VEC2' | 'VEC3' | 'VEC4',
    array: Float32Array<ArrayBuffer> | Int8Array<ArrayBuffer> | Uint8Array<ArrayBuffer> | Int16Array<ArrayBuffer>,
    normalized = false,
  ) =>
    doc.createAccessor().setType(type).setArray(array).setNormalized(normalized).setBuffer(buffer);
  const primitive = doc
    .createPrimitive()
    .setAttribute('POSITION', accessor('VEC3', piece.positions.slice()))
    .setAttribute('NORMAL', accessor('VEC3', normals))
    .setIndices(doc.createAccessor().setType('SCALAR').setArray(indexArray).setBuffer(buffer));
  // Muscles: which way the fibres run. Read in the viewer as `_fibre`.
  const { fibres, ring, girth, tendon } = piece;
  if (fibres) {
    primitive.setAttribute('_FIBRE', accessor('VEC4', toBytes(vertexCount, (i) => [fibres[i * 3], fibres[i * 3 + 1], fibres[i * 3 + 2], 0], true), true));
  }
  // Muscles: where each vertex is around its muscle, finer than a byte so the thinnest fibres stay straight. Read as `_ring`.
  if (ring) {
    primitive.setAttribute('_RING', accessor('VEC2', Int16Array.from(ring, (v) => Math.round(THREE.MathUtils.clamp(v, -1, 1) * 32767)), true));
  }
  // Muscles and bones: light reaching the surface, and (muscles) how much like tendon it is and
  // the girth of its muscle (in meters, see MAX_GIRTH). Read as `_shade`.
  if (occlusion) {
    const girthShare = (i: number) => (girth ? Math.sqrt((girth[i] * 0.01) / MAX_GIRTH) : 0);
    primitive.setAttribute('_SHADE', accessor('VEC4', toBytes(vertexCount, (i) => [occlusion[i], tendon?.[i] ?? 0, girthShare(i), 0], false), true));
  }
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(primitive)));

  const after = piece.indices.length / 3;
  totalTriangles += after;
  byKind.set(kindOf(name), (byKind.get(kindOf(name)) ?? 0) + after);
}

// "medium" quantizes positions to 14 bits per part and normals to 10 bits (about 0.1° off),
// which is finer than a phone screen can show.
await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium' }));

/**
 * Whether a part is a closed surface facing outward: as many triangles run each way round every
 * edge (usually one each way; two each way where two sheets meet), so there are no holes and no
 * triangle is turned over, and its volume is positive, so they wind outward. The
 * viewer draws only the outside of these parts, as nothing can see their inside; open ones, or
 * ones wound the other way, are drawn on both sides. Checked on the quantized positions the
 * viewer gets, where the vertices either side of a seam land on the same place.
 */
function isClosed(node: Node): boolean {
  const primitive = node.getMesh()!.listPrimitives()[0];
  const positions = primitive.getAttribute('POSITION')!;
  const indices = primitive.getIndices()!;
  // Vertices at the same place count as one, so seams don't read as holes.
  const ids = new Map<string, number>();
  const point: number[] = [];
  const at = (v: number) => {
    positions.getElement(v, point);
    const key = point.map((x) => Math.round(x * 1e5)).join(',');
    let id = ids.get(key);
    if (id === undefined) ids.set(key, (id = ids.size));
    return id;
  };
  /** Each edge, with how many more triangles run along it one way than the other. */
  const edges = new Map<string, number>();
  let volume = 0;
  const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  for (let t = 0; t < indices.getCount(); t += 3) {
    const corners = [indices.getScalar(t), indices.getScalar(t + 1), indices.getScalar(t + 2)];
    a.fromArray(positions.getElement(corners[0], []));
    b.fromArray(positions.getElement(corners[1], []));
    c.fromArray(positions.getElement(corners[2], []));
    volume += a.dot(b.cross(c)) / 6;
    const welded = corners.map(at);
    for (let k = 0; k < 3; k++) {
      const u = welded[k];
      const v = welded[(k + 1) % 3];
      const key = u < v ? `${u}_${v}` : `${v}_${u}`;
      edges.set(key, (edges.get(key) ?? 0) + (u < v ? 1 : -1));
    }
  }
  // Quantizing puts a scale in the node, which could in principle mirror the part.
  if (volume * new THREE.Matrix4().fromArray(node.getMatrix()).determinant() <= 0) return false;
  for (const balance of edges.values()) if (balance !== 0) return false;
  return true;
}

// Read by the viewer as userData.closed: drawn on the outside only.
let closedParts = 0;
for (const node of scene.listChildren()) {
  if (node.getMesh() && isClosed(node)) {
    node.setExtras({ closed: true });
    closedParts++;
  }
}
const io = new NodeIO()
  .registerExtensions([EXTMeshoptCompression, KHRMeshQuantization])
  .registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const glb = await io.writeBinary(doc);

const base64 = Buffer.from(glb).toString('base64');
await writeFile(
  ANATOMY_MODEL_OUT,
  `// Generated by scripts/build-anatomy.ts — do not edit.\n` +
    `// The 3D body model in this file is licensed under CC BY-SA 4.0. It is adapted (selected,\n` +
    `// merged and simplified) from Z-Anatomy (CC BY-SA 4.0, https://github.com/LluisV/Z-Anatomy),\n` +
    `// which is based on BodyParts3D, © The Database Center for Life Science (CC BY 4.0).\n` +
    `export const ANATOMY_MODEL_GLB_BASE64 =\n  '${base64}';\n`,
);

console.log(`\n${report.join('\n')}`);
console.log(
  `\nTotal ${totalTriangles} triangles in ${built.length} parts, ${closedParts} of them closed (${[...byKind].map(([kind, n]) => `${kind} ${n}`).join(', ')}), GLB ${(glb.byteLength / 1024).toFixed(0)} KB → ${ANATOMY_MODEL_OUT}`,
);
