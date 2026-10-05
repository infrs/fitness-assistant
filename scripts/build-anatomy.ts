// Builds the 3D body model used by the anatomy viewer.
// Usage: npm run data:fetch -- --anatomy && npm run data:anatomy
//
// Source: Z-Anatomy's FBX exports (CC BY-SA 4.0, based on BodyParts3D). We keep
// only what the app needs, merge meshes into one node per tappable part,
// simplify them to a phone-friendly level of detail, and write a compressed GLB.
// The GLB is embedded as base64 in a TypeScript module so the WebGL viewer can
// load it without touching the file system or network.

import { readFileSync } from 'node:fs';
import { writeFile } from 'node:fs/promises';
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { ModelNodeName } from '../src/components/anatomy/parts.ts';
import { SUB_MUSCLE_IDS } from '../src/data/muscles.ts';
import { ORGAN_PART_BY_ID, ORGAN_PART_IDS, type OrganPartId } from '../src/data/organs.ts';
import {
  BONE_GROUP_RULES,
  BONE_RULES,
  MUSCLE_RULES,
  ORGAN_GROUP_RULES,
  ORGAN_RULES,
  SKIN_EXCLUDE,
  TRIMS,
  WELDED_NODES,
  type Rule,
  type Target,
} from './anatomy-rules.ts';
import { ANATOMY_MODEL_OUT, Z_ANATOMY } from './lib/paths.ts';

/**
 * Largest allowed deviation from the source surface after simplifying, in centimeters.
 * Smaller means more detail and more triangles. On a phone showing the whole body one
 * pixel is about 2.5 mm, and about 0.6 mm when zoomed in 4×, so muscles (what people
 * zoom in on) get 0.5 mm, and see-through or half-hidden parts get less detail.
 */
function maxErrorCm(node: ModelNodeName): number {
  if (node === 'muscle-other') return 0.1;
  if (node.startsWith('muscle-')) return 0.05;
  if (node === 'skin') return 0.12;
  if (node === 'organ-lungs') return 0.06;
  const part = ORGAN_PART_BY_ID[node.slice('organ-'.length) as OrganPartId];
  if (part.area === 'brain' && part.kind === 'organ') return 0.15; // folded surface, seen through the skull
  if (part.area === 'eyes') return 0.025; // small, and framed up close
  if (part.kind === 'bone') return 0.08;
  return 0.06; // organs, vessels, nerves, lymph nodes
}

/**
 * Smallest share of a part's triangles that simplifying keeps. Lymph nodes are 4 mm balls,
 * which any error limit would flatten, so they keep enough to stay round.
 */
const minKeptShare = (node: ModelNodeName) =>
  node.startsWith('organ-') && ORGAN_PART_BY_ID[node.slice('organ-'.length) as OrganPartId]?.kind === 'lymph' ? 0.12 : 0.02;

/** Output order: muscles first so they're found quickly, then the rest. */
const NODE_ORDER: ModelNodeName[] = [
  ...SUB_MUSCLE_IDS.map((id) => `muscle-${id}` as const),
  'muscle-other',
  'skin',
  'organ-lungs',
  ...ORGAN_PART_IDS.map((id) => `organ-${id}` as const),
];

/** Meshes this small are labels/markers in Z-Anatomy, not anatomy. */
const MIN_TRIANGLES = 13;

interface Piece {
  source: string;
  positions: Float32Array;
  indices: Uint32Array;
  /** Cut out of a larger mesh, so its border must stay put when simplifying. */
  open?: boolean;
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

/** World-space, position-only, welded copy of a mesh. */
function extract(mesh: THREE.Mesh): Piece {
  let geometry = mesh.geometry.clone();
  geometry.applyMatrix4(mesh.matrixWorld);
  for (const attribute of Object.keys(geometry.attributes)) {
    if (attribute !== 'position') geometry.deleteAttribute(attribute);
  }
  geometry.morphAttributes = {};
  geometry = mergeVertices(geometry, 1e-4);
  const indices = Uint32Array.from(geometry.index!.array);
  // Mirrored (left-side) meshes have a negative scale, which flips the winding.
  if (mesh.matrixWorld.determinant() < 0) {
    for (let i = 0; i < indices.length; i += 3) [indices[i + 1], indices[i + 2]] = [indices[i + 2], indices[i + 1]];
  }
  return { source: mesh.name, positions: Float32Array.from(geometry.attributes.position.array), indices };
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

/** Drops vertices that no triangle uses. */
function compact(piece: Piece): Piece {
  const remap = new Int32Array(piece.positions.length / 3).fill(-1);
  const positions: number[] = [];
  const indices = new Uint32Array(piece.indices.length);
  for (let k = 0; k < piece.indices.length; k++) {
    const old = piece.indices[k];
    if (remap[old] === -1) {
      remap[old] = positions.length / 3;
      positions.push(piece.positions[old * 3], piece.positions[old * 3 + 1], piece.positions[old * 3 + 2]);
    }
    indices[k] = remap[old];
  }
  return { ...piece, positions: Float32Array.from(positions), indices };
}

/**
 * Collects the meshes of one FBX file into node buckets. `pick` gets the mesh and
 * the names of its ancestors, outermost first.
 *
 * In most files, meshes inside another mesh are overlays on it (muscle attachment areas,
 * labels) and are skipped. With `nested`, they are real parts: in the cardiovascular file each
 * branch sits inside the vessel it comes from, and the liver's segments sit inside the liver.
 */
function collect(
  root: THREE.Group,
  pick: (mesh: THREE.Mesh, groups: string[]) => Target | undefined,
  into: Map<ModelNodeName, Piece[]>,
  unmatched: Set<string>,
  { nested = false } = {},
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
    if (insideMesh && !nested) return;
    const target = pick(mesh, groups);
    if (target === undefined) unmatched.add(normalize(mesh.name));
    if (!target) return;
    if (typeof target === 'string') {
      add(target, extract(mesh));
    } else {
      const [below, above] = splitByHeight(extract(mesh), target.splitAt);
      add(target.below, below);
      add(target.above, above);
    }
  });
}

function concat(pieces: Piece[], source: string): Piece {
  let vertexCount = 0;
  let indexCount = 0;
  for (const p of pieces) {
    vertexCount += p.positions.length / 3;
    indexCount += p.indices.length;
  }
  const positions = new Float32Array(vertexCount * 3);
  const indices = new Uint32Array(indexCount);
  let v = 0;
  let i = 0;
  for (const p of pieces) {
    positions.set(p.positions, v * 3);
    for (let k = 0; k < p.indices.length; k++) indices[i + k] = p.indices[k] + v;
    v += p.positions.length / 3;
    i += p.indices.length;
  }
  return { source, positions, indices };
}

function weld(pieces: Piece[], source: string): Piece {
  const joined = concat(pieces, source);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(joined.positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(joined.indices, 1));
  const welded = mergeVertices(geometry, 0.01);
  return {
    source,
    positions: Float32Array.from(welded.attributes.position.array),
    indices: Uint32Array.from(welded.index!.array),
  };
}

/**
 * Simplifies a piece as far as possible without moving the surface more than `errorCm`,
 * keeping at least `minShare` of its triangles.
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
 * Removes the triangles of `pieces` that lie in front of the `covered` surface when seen
 * from `side`. Works on a depth map of the covered surface, sampled on a fine grid in the
 * view plane.
 */
function trimCovering(pieces: Piece[], covered: Piece[], side: 'front' | 'back'): Piece[] {
  const CELL = 0.25; // cm
  const MARGIN = 0.15; // cm; anything this close to the covered surface still counts as "in front"
  const depthOf = (z: number) => (side === 'front' ? z : -z); // larger = closer to the viewer
  const keyOf = (cx: number, cy: number) => (cx + 20000) * 40000 + (cy + 20000);
  const depth = new Map<number, number>();
  const mark = (x: number, y: number, d: number) => {
    const key = keyOf(Math.floor(x / CELL), Math.floor(y / CELL));
    if (d > (depth.get(key) ?? -Infinity)) depth.set(key, d);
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

  /** Depth of the covered surface around a point (3×3 cells, to bridge sampling gaps). */
  const coverAt = (x: number, y: number): number => {
    const gx = Math.floor(x / CELL);
    const gy = Math.floor(y / CELL);
    let best = -Infinity;
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) best = Math.max(best, depth.get(keyOf(gx + dx, gy + dy)) ?? -Infinity);
    return best;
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
      if (cover !== -Infinity && d > cover - MARGIN) continue; // in front of the covered muscle
      kept.push(indices[t], indices[t + 1], indices[t + 2]);
    }
    if (kept.length === indices.length) return piece;
    return compact({ ...piece, indices: Uint32Array.from(kept), open: true });
  });
}

function meanHeight(piece: Piece): number {
  let sum = 0;
  for (let i = 1; i < piece.positions.length; i += 3) sum += piece.positions[i];
  return sum / (piece.positions.length / 3);
}

// ---------------------------------------------------------------------------

await MeshoptSimplifier.ready;
await MeshoptEncoder.ready;

const buckets = new Map<ModelNodeName, Piece[]>();
const unmatchedMuscles = new Set<string>();
const unmatchedBones = new Set<string>();
const ignored = new Set<string>();

console.log('Loading muscles…');
collect(loadFbx(Z_ANATOMY.muscles.file), (mesh) => classify(mesh.name, MUSCLE_RULES), buckets, unmatchedMuscles);

console.log('Loading skeleton…');
collect(
  loadFbx(Z_ANATOMY.skeleton.file),
  (mesh, groups) => classifyWithGroups(mesh.name, groups, BONE_RULES, BONE_GROUP_RULES),
  buckets,
  unmatchedBones,
);

console.log('Loading skin…');
collect(
  loadFbx(Z_ANATOMY.skin.file),
  (mesh) => (SKIN_EXCLUDE.test(normalize(mesh.name)) ? null : 'skin'),
  buckets,
  ignored,
);

for (const [source, nested] of [
  [Z_ANATOMY.organs, true],
  [Z_ANATOMY.heart, true],
  [Z_ANATOMY.lymphoid, true],
  [Z_ANATOMY.nervous, false],
] as const) {
  console.log(`Loading ${source.file.split(/[\\/]/).pop()}…`);
  collect(
    loadFbx(source.file),
    (mesh, groups) => classifyWithGroups(mesh.name, groups, ORGAN_RULES, ORGAN_GROUP_RULES) ?? null,
    buckets,
    ignored,
    { nested },
  );
}

if (unmatchedMuscles.size > 0) {
  console.warn(`\nMuscle meshes matched by no rule (dropped):\n  ${[...unmatchedMuscles].sort().join('\n  ')}\n`);
}
if (unmatchedBones.size > 0) {
  console.warn(`\nSkeleton meshes matched by no rule (dropped):\n  ${[...unmatchedBones].sort().join('\n  ')}\n`);
}
const missing = NODE_ORDER.filter((name) => !buckets.get(name)?.length);
if (missing.length > 0) throw new Error(`No meshes found for: ${missing.join(', ')}. Check anatomy-rules.ts.`);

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
// The brain parts meet each other along their open borders, so those borders stay put.
for (const name of WELDED_NODES) {
  const pieces = buckets.get(name);
  if (pieces) buckets.set(name, [{ ...weld(pieces, name), open: name !== 'skin' }]);
}

// Place the body with feet at y = 0, centered on x/z, in meters (the source is in centimeters).
const skinBox = new THREE.Box3();
for (const p of buckets.get('skin') ?? []) skinBox.union(new THREE.Box3().setFromArray(p.positions));
const center = skinBox.getCenter(new THREE.Vector3());
const toMeters = new THREE.Matrix4()
  .makeScale(0.01, 0.01, 0.01)
  .multiply(new THREE.Matrix4().makeTranslation(-center.x, -skinBox.min.y, -center.z));

const doc = new Document();
const buffer = doc.createBuffer();
const scene = doc.createScene('body');
const report: string[] = [];
let totalTriangles = 0;
/** Triangles per kind of part, for the summary line. */
const byKind = new Map<string, number>();
const kindOf = (name: ModelNodeName) =>
  name.startsWith('muscle-') || name === 'skin' || name === 'organ-lungs'
    ? name.split('-')[0]
    : ORGAN_PART_BY_ID[name.slice('organ-'.length) as OrganPartId].kind;

for (const name of NODE_ORDER) {
  const pieces = buckets.get(name)!;
  const before = pieces.reduce((sum, p) => sum + p.indices.length / 3, 0);
  const built = concat(
    pieces.map((p) => simplify(p, maxErrorCm(name), minKeptShare(name))),
    name,
  );

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(built.positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(built.indices, 1));
  geometry.applyMatrix4(toMeters);
  geometry.computeVertexNormals();

  const vertexCount = built.positions.length / 3;
  const indexArray = vertexCount < 65536 ? Uint16Array.from(built.indices) : Uint32Array.from(built.indices);
  const positions = Float32Array.from(geometry.attributes.position.array);
  const normals = Float32Array.from(geometry.attributes.normal.array);
  const primitive = doc
    .createPrimitive()
    .setAttribute('POSITION', doc.createAccessor().setType('VEC3').setArray(positions).setBuffer(buffer))
    .setAttribute('NORMAL', doc.createAccessor().setType('VEC3').setArray(normals).setBuffer(buffer))
    .setIndices(doc.createAccessor().setType('SCALAR').setArray(indexArray).setBuffer(buffer));
  scene.addChild(doc.createNode(name).setMesh(doc.createMesh(name).addPrimitive(primitive)));

  const after = built.indices.length / 3;
  totalTriangles += after;
  byKind.set(kindOf(name), (byKind.get(kindOf(name)) ?? 0) + after);
  report.push(
    `  ${name.padEnd(40)} ${String(pieces.length).padStart(4)} meshes  ${String(before).padStart(8)} → ${String(after).padStart(6)} triangles`,
  );
}

await doc.transform(meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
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
  `\nTotal ${totalTriangles} triangles (${[...byKind].map(([kind, n]) => `${kind} ${n}`).join(', ')}), GLB ${(glb.byteLength / 1024).toFixed(0)} KB → ${ANATOMY_MODEL_OUT}`,
);
