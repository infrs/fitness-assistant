// Builds the 3D body model used by the anatomy viewer.
// Usage: npm run data:fetch -- --anatomy && npm run data:anatomy
//
// Source: Z-Anatomy's FBX exports (CC BY-SA 4.0, based on BodyParts3D). We keep
// only what the app needs, merge meshes into one node per selectable part,
// simplify them to a phone-friendly triangle budget, and write a compressed GLB.
// The GLB is embedded as base64 in a TypeScript module so the WebGL viewer can
// load it without touching the file system or network.

import { writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { Document, NodeIO } from '@gltf-transform/core';
import { EXTMeshoptCompression, KHRMeshQuantization } from '@gltf-transform/extensions';
import { meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptSimplifier } from 'meshoptimizer';
import * as THREE from 'three';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { ModelNodeName } from '../src/components/anatomy/parts.ts';
import {
  BONE_GROUPS,
  BRAIN_SURFACE_GROUPS,
  MUSCLE_RULES,
  ORGAN_RULES,
  SKIN_EXCLUDE,
  WELDED_NODES,
  type Rule,
} from './anatomy-rules.ts';
import { ANATOMY_MODEL_OUT, Z_ANATOMY } from './lib/paths.ts';

/** Triangle budget per node after simplification. */
const BUDGET: Record<ModelNodeName, number> = {
  'muscle-chest': 6000,
  'muscle-shoulders': 5000,
  'muscle-biceps': 3000,
  'muscle-triceps': 3500,
  'muscle-forearms': 7000,
  'muscle-abdominals': 6000,
  'muscle-neck': 4000,
  'muscle-traps': 3000,
  'muscle-middle_back': 3500,
  'muscle-lats': 4500,
  'muscle-lower_back': 4000,
  'muscle-glutes': 3000,
  'muscle-abductors': 2500,
  'muscle-adductors': 4000,
  'muscle-quadriceps': 6000,
  'muscle-hamstrings': 4500,
  'muscle-calves': 5000,
  'muscle-other': 9000,
  bones: 30000,
  skin: 16000,
  'organ-brain': 8000,
  'organ-eyes': 1500,
  'organ-thyroid': 600,
  'organ-heart': 4000,
  'organ-lungs': 6000,
  'organ-liver': 3000,
  'organ-digestion': 7000,
};

/** Meshes this small are labels/markers in Z-Anatomy, not anatomy. */
const MIN_TRIANGLES = 13;

interface Piece {
  source: string;
  positions: Float32Array;
  indices: Uint32Array;
}

const normalize = (name: string) => name.replace(/_/g, ' ').toLowerCase().trim();

function classify(name: string, rules: Rule[]): ModelNodeName | null | undefined {
  const normalized = normalize(name);
  for (const [pattern, node] of rules) if (pattern.test(normalized)) return node;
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
  return { source: mesh.name, positions: geometry.attributes.position.array as Float32Array, indices };
}

/**
 * Collects the meshes of one FBX file into node buckets. `pick` gets the mesh and
 * the names of its ancestor groups, outermost first.
 */
function collect(
  root: THREE.Group,
  pick: (mesh: THREE.Mesh, groups: string[]) => ModelNodeName | null | undefined,
  into: Map<ModelNodeName, Piece[]>,
  unmatched: Set<string>,
) {
  root.traverse((object) => {
    const mesh = object as THREE.Mesh;
    if (!mesh.isMesh) return;
    // Children of a mesh are overlays on it (muscle attachment areas, labels), not separate anatomy.
    if ((mesh.parent as THREE.Mesh | null)?.isMesh) return;
    if (triangleCount(mesh) < MIN_TRIANGLES || /j$/.test(mesh.name)) return;
    const groups: string[] = [];
    for (let p = mesh.parent; p && p !== root; p = p.parent) groups.unshift(p.name);
    const node = pick(mesh, groups);
    if (node === undefined) unmatched.add(normalize(mesh.name));
    if (!node) return;
    const list = into.get(node) ?? [];
    list.push(extract(mesh));
    into.set(node, list);
  });
}

function weld(pieces: Piece[], source: string): Piece {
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
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  const welded = mergeVertices(geometry, 0.01);
  return {
    source,
    positions: welded.attributes.position.array as Float32Array,
    indices: Uint32Array.from(welded.index!.array),
  };
}

function simplify(piece: Piece, targetTriangles: number): Piece {
  const triangles = piece.indices.length / 3;
  if (triangles <= targetTriangles) return piece;
  const [indices] = MeshoptSimplifier.simplify(piece.indices, piece.positions, 3, targetTriangles * 3, 0.05);
  // Drop vertices that are no longer referenced.
  const remap = new Int32Array(piece.positions.length / 3).fill(-1);
  const positions: number[] = [];
  const out = new Uint32Array(indices.length);
  for (let k = 0; k < indices.length; k++) {
    const old = indices[k];
    if (remap[old] === -1) {
      remap[old] = positions.length / 3;
      positions.push(piece.positions[old * 3], piece.positions[old * 3 + 1], piece.positions[old * 3 + 2]);
    }
    out[k] = remap[old];
  }
  return { source: piece.source, positions: Float32Array.from(positions), indices: out };
}

/** Simplifies each piece in proportion to its size so the node fits its budget, then merges them. */
function buildNode(pieces: Piece[], budget: number): Piece {
  const total = pieces.reduce((sum, p) => sum + p.indices.length / 3, 0);
  const ratio = Math.min(1, budget / total);
  const simplified = pieces.map((p) => simplify(p, Math.max(24, Math.round((p.indices.length / 3) * ratio))));
  let vertexCount = 0;
  let indexCount = 0;
  for (const p of simplified) {
    vertexCount += p.positions.length / 3;
    indexCount += p.indices.length;
  }
  const positions = new Float32Array(vertexCount * 3);
  const indices = new Uint32Array(indexCount);
  let v = 0;
  let i = 0;
  for (const p of simplified) {
    positions.set(p.positions, v * 3);
    for (let k = 0; k < p.indices.length; k++) indices[i + k] = p.indices[k] + v;
    v += p.positions.length / 3;
    i += p.indices.length;
  }
  return { source: '', positions, indices };
}

// ---------------------------------------------------------------------------

await MeshoptSimplifier.ready;
await MeshoptEncoder.ready;

const buckets = new Map<ModelNodeName, Piece[]>();
const unmatchedMuscles = new Set<string>();
const ignored = new Set<string>();

console.log('Loading muscles…');
collect(loadFbx(Z_ANATOMY.muscles.file), (mesh) => classify(mesh.name, MUSCLE_RULES), buckets, unmatchedMuscles);

console.log('Loading skeleton…');
collect(
  loadFbx(Z_ANATOMY.skeleton.file),
  (_mesh, groups) => (BONE_GROUPS.has(groups[0]) ? 'bones' : null),
  buckets,
  ignored,
);

console.log('Loading skin…');
collect(
  loadFbx(Z_ANATOMY.skin.file),
  (mesh) => (SKIN_EXCLUDE.test(normalize(mesh.name)) ? null : 'skin'),
  buckets,
  ignored,
);

for (const source of [Z_ANATOMY.organs, Z_ANATOMY.heart, Z_ANATOMY.nervous]) {
  console.log(`Loading ${source.file.split(/[\\/]/).pop()}…`);
  collect(
    loadFbx(source.file),
    (mesh, groups) =>
      groups.includes('Braing') && groups.some((g) => BRAIN_SURFACE_GROUPS.has(g))
        ? 'organ-brain'
        : (classify(mesh.name, ORGAN_RULES) ?? null),
    buckets,
    ignored,
  );
}

if (unmatchedMuscles.size > 0) {
  console.warn(`\nMuscle meshes matched by no rule (dropped):\n  ${[...unmatchedMuscles].sort().join('\n  ')}\n`);
}

// Patchwork surfaces are welded into one before simplifying, so no cracks open between patches.
for (const name of WELDED_NODES as Set<ModelNodeName>) {
  const pieces = buckets.get(name);
  if (pieces) buckets.set(name, [weld(pieces, name)]);
}

// Place the body with feet at y = 0, centered on x/z, in meters (the source is in centimeters).
const skinBox = new THREE.Box3();
for (const p of buckets.get('skin') ?? []) {
  skinBox.union(new THREE.Box3().setFromArray(p.positions));
}
const center = skinBox.getCenter(new THREE.Vector3());
const toMeters = new THREE.Matrix4().makeScale(0.01, 0.01, 0.01).multiply(
  new THREE.Matrix4().makeTranslation(-center.x, -skinBox.min.y, -center.z),
);

const doc = new Document();
const buffer = doc.createBuffer();
const scene = doc.createScene('body');
const report: string[] = [];
let totalTriangles = 0;

for (const name of Object.keys(BUDGET) as ModelNodeName[]) {
  const pieces = buckets.get(name);
  if (!pieces?.length) {
    report.push(`  ${name.padEnd(20)} MISSING`);
    continue;
  }
  const before = pieces.reduce((sum, p) => sum + p.indices.length / 3, 0);
  const built = buildNode(pieces, BUDGET[name]);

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
  report.push(`  ${name.padEnd(20)} ${String(pieces.length).padStart(4)} meshes  ${String(before).padStart(8)} → ${String(after).padStart(6)} triangles`);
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
console.log(`\nTotal ${totalTriangles} triangles, GLB ${(glb.byteLength / 1024).toFixed(0)} KB → ${ANATOMY_MODEL_OUT}`);
