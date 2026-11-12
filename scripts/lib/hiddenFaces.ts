// The faces of the organ layer that can't be seen from anywhere outside the body: the sides of
// organs pressed against one another, the walls inside the tubes, whatever lies buried among the
// solid organs. They're still in the model (a part shown on its own, or with its neighbours hidden,
// needs all of itself), but each part's faces are put in order, the ones that show first, and the
// part is told how many those are (`extras.outer`, an index count). The viewer draws only those
// while the whole organ layer is on show and the camera is outside the body.
//
// A face shows if a ray from it reaches the open air, past nothing solid, in any of many directions.
// What's see-through in the organ layer (the skin, the bones, the lungs) doesn't stop a ray, nor do
// the thin vessels, nerves and lymph nodes; the bulky organs do. Each sex is a body of its own: a face shows if it
// shows in either.

import type { Document, Node } from '@gltf-transform/core';
import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { ORGAN_PART_BY_ID, SEXED_PARTS, type OrganPartId } from '../../src/data/organs.ts';

/** Parts always drawn whole, whatever hides them: asked for by the owner. */
const KEPT_WHOLE = new Set(['organ-kidneys']);

/** Directions tried from a face's middle, spread evenly over the sphere (half of them face out). */
const DIRECTIONS = 48;
/** Directions tried from points toward its corners, should its middle be hidden. */
const CORNER_DIRECTIONS = 12;
/** The directions tried again, from the middle and from each corner, for a hidden face next to one
 * in view: a narrow way out (down a fold of the brain, say) can slip between the first ones, and a
 * face left out there would show as a speck of the background through the part. */
const CLOSE_DIRECTIONS = 320;
const CLOSE_CORNER_DIRECTIONS = 96;
/** How far around the parts that differ between the sexes the other body is tried too (metres). */
const SEXED_REACH = 0.2;
/** How far off its face a ray starts (metres), so it doesn't hit the face it starts on. */
const LIFT = 0.0003;
/** A part is only reordered when at least this share of it is hidden: below that, it isn't worth it. */
const WORTH = 0.03;

type Sex = 'male' | 'female';

interface Part {
  name: string;
  node: Node;
  sex: Sex | null;
  /** Blocks what's behind it in the organ layer. */
  solid: boolean;
  /** Its faces may be left out when hidden. */
  trimmed: boolean;
  /** Drawn on both sides (see-through, or not closed): either side can show. */
  twoSided: boolean;
  positions: Float32Array;
  indices: Uint32Array;
}

/** The body a part is in: a sexed version (`--male`), or a part only one sex has (the uterus). */
function sexOf(name: string): Sex | null {
  const m = /--(male|female)$/.exec(name);
  if (m) return m[1] as Sex;
  if (!name.startsWith('organ-')) return null;
  return (SEXED_PARTS[name.slice('organ-'.length) as OrganPartId] as Sex | undefined) ?? null;
}

/** How a part is drawn in the organ layer, with nothing picked: see AnatomyViewer's look. */
function roleOf(name: string): { shown: boolean; solid: boolean } {
  if (name.startsWith('muscle-')) return { shown: false, solid: false };
  if (name === 'skin' || name.startsWith('skin--')) return { shown: true, solid: false };
  // The branches are thin and spread out: rays in a few hundred directions all catch one, yet the
  // eye sees between them. So they hide nothing (and neither do the vessels, nerves and lymph nodes
  // below); only the bulky organs do.
  if (name.startsWith('detail-')) return { shown: true, solid: false };
  if (name.startsWith('organ-')) {
    const part = ORGAN_PART_BY_ID[name.slice('organ-'.length).replace(/--(male|female)$/, '') as OrganPartId];
    if (!part) return { shown: false, solid: false };
    // Bones are see-through there, and so are the lungs, to show the heart.
    if (part.kind === 'bone' || part.area === 'lungs') return { shown: true, solid: false };
    return { shown: true, solid: part.kind === 'organ' };
  }
  return { shown: false, solid: false };
}

function partOf(node: Node): Part | null {
  const mesh = node.getMesh();
  const name = node.getName();
  if (!mesh) return null;
  const role = roleOf(name);
  if (!role.shown) return null;
  const primitive = mesh.listPrimitives()[0];
  const position = primitive.getAttribute('POSITION');
  const index = primitive.getIndices();
  if (!position || !index) return null;
  const matrix = new THREE.Matrix4().fromArray(node.getWorldMatrix());
  const positions = new Float32Array(position.getCount() * 3);
  const v = new THREE.Vector3();
  const element: number[] = [];
  for (let i = 0; i < position.getCount(); i++) {
    v.fromArray(position.getElement(i, element)).applyMatrix4(matrix);
    v.toArray(positions, i * 3);
  }
  const indices = new Uint32Array(index.getCount());
  for (let i = 0; i < indices.length; i++) indices[i] = index.getScalar(i);
  const closed = (node.getExtras() as { closed?: boolean }).closed === true;
  return {
    name,
    node,
    sex: sexOf(name),
    solid: role.solid,
    trimmed: !(name === 'skin' || name.startsWith('skin--')) && !KEPT_WHOLE.has(name),
    twoSided: !role.solid || !closed,
    positions,
    indices,
  };
}

/**
 * What's solid in one sex's body, to cast rays against: the closed parts and the open ones apart.
 * A closed part is drawn on its outside only, so it only hides what lies behind its outside: a fold
 * of its surface seen from behind (simplifying leaves a few, as in the liver) is not drawn, and
 * what's past it shows. An open part is drawn on both sides, so either hides what's behind it.
 */
function blockersOf(parts: Part[], sex: Sex): { closed: MeshBVH | null; open: MeshBVH | null } {
  const solid = parts.filter((p) => p.solid && (p.sex === null || p.sex === sex));
  return { closed: bvhOf(solid.filter((p) => !p.twoSided)), open: bvhOf(solid.filter((p) => p.twoSided)) };
}

function bvhOf(solid: Part[]): MeshBVH | null {
  if (!solid.length) return null;
  const triangles = solid.reduce((n, p) => n + p.indices.length, 0);
  const positions = new Float32Array(triangles * 3);
  let at = 0;
  for (const p of solid) {
    for (const i of p.indices) {
      positions[at++] = p.positions[i * 3];
      positions[at++] = p.positions[i * 3 + 1];
      positions[at++] = p.positions[i * 3 + 2];
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  return new MeshBVH(geometry);
}

function sphere(count: number): THREE.Vector3[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    return new THREE.Vector3(Math.cos(golden * i) * r, y, Math.sin(golden * i) * r);
  });
}

/**
 * Puts each part's faces that show first and records how many there are. Returns a line per
 * part trimmed, and the totals.
 */
export function orderHiddenFaces(doc: Document): string[] {
  const parts = doc
    .getRoot()
    .listNodes()
    .map(partOf)
    .filter((p): p is Part => p !== null);
  const bodies: Record<Sex, ReturnType<typeof blockersOf>> = { male: blockersOf(parts, 'male'), female: blockersOf(parts, 'female') };
  const directions = sphere(DIRECTIONS);
  const ray = new THREE.Ray();
  const [a, b, c, centre, normal, point, edge] = Array.from({ length: 7 }, () => new THREE.Vector3());
  const report: string[] = [];
  let kept = 0;
  let left = 0;

  /** Whether a ray from `from`, on the side `side` of the face, gets out in any direction. */
  const corner = sphere(CORNER_DIRECTIONS);
  const close = sphere(CLOSE_DIRECTIONS);
  const closeCorner = sphere(CLOSE_CORNER_DIRECTIONS);
  // A ray is stopped by the outside of a closed part, as the camera at its far end would see it
  // (three.js counts that as the triangle's back, the ray running the same way as its normal), or
  // by either side of an open one.
  const stopped = (bvh: ReturnType<typeof blockersOf>) =>
    !!bvh.closed?.raycastFirst(ray, THREE.BackSide) || !!bvh.open?.raycastFirst(ray, THREE.DoubleSide);
  const getsOut = (bvh: ReturnType<typeof blockersOf>, from: THREE.Vector3, side: number, ways = directions): boolean => {
    // Straight out from the face first: the likeliest way out.
    ray.origin.copy(from).addScaledVector(normal, side * LIFT);
    ray.direction.copy(normal).multiplyScalar(side);
    if (!stopped(bvh)) return true;
    for (const d of ways) {
      if (d.dot(normal) * side <= 0.02) continue;
      ray.origin.copy(from).addScaledVector(normal, side * LIFT).addScaledVector(d, LIFT);
      ray.direction.copy(d);
      if (!stopped(bvh)) return true;
    }
    return false;
  };

  // Where the two bodies differ: elsewhere, a face hidden in one is hidden in the other.
  const sexed = new THREE.Box3();
  for (const p of parts) if (p.sex) for (let i = 0; i < p.positions.length; i += 3) sexed.expandByPoint(a.fromArray(p.positions, i));
  sexed.expandByScalar(SEXED_REACH);
  const stride = Number(process.env.HIDDEN_FACES_STRIDE ?? 1);

  for (const part of parts) {
    if (!part.trimmed) continue;
    // A count from an earlier run no longer holds.
    const { outer: _old, ...extras } = part.node.getExtras() as Record<string, unknown>;
    part.node.setExtras(extras);
    const started = Date.now();
    const count = part.indices.length / 3;
    const shows = new Uint8Array(count);
    /** Whether face `t` shows, trying `ways` from its middle and `cornerWays` toward its corners. */
    const showsFrom = (t: number, ways: THREE.Vector3[], cornerWays: THREE.Vector3[]): boolean => {
      a.fromArray(part.positions, part.indices[t * 3] * 3);
      b.fromArray(part.positions, part.indices[t * 3 + 1] * 3);
      c.fromArray(part.positions, part.indices[t * 3 + 2] * 3);
      normal.subVectors(c, b).cross(edge.subVectors(a, b));
      if (normal.lengthSq() === 0) return false; // a sliver: never seen anyway
      normal.normalize();
      centre.copy(a).add(b).add(c).divideScalar(3);
      // The middle, then (should it be hidden) a point toward each corner: a face partly in view
      // counts as in view.
      const sexes: Sex[] = part.sex ? [part.sex] : sexed.containsPoint(centre) ? ['male', 'female'] : ['male'];
      const sides = part.twoSided ? [1, -1] : [1];
      for (const sex of sexes) {
        for (const side of sides) {
          if (getsOut(bodies[sex], centre, side, ways)) return true;
          for (const p of [a, b, c]) {
            point.copy(p).lerp(centre, 0.2);
            if (getsOut(bodies[sex], point, side, cornerWays)) return true;
          }
        }
      }
      return false;
    };
    for (let t = 0; t < count; t += stride) if (showsFrom(t, directions, corner)) shows[t] = 1;
    if (stride > 1) {
      // A sample, to see what a full run would leave out and how long it would take.
      const tried = Math.ceil(count / stride);
      const seen = shows.reduce((n, s) => n + s, 0);
      kept += seen * stride;
      left += (tried - seen) * stride;
      report.push(`  ${part.name}: ~${Math.round(((tried - seen) / tried) * 100)}% of ${count} hidden (${Date.now() - started} ms)`);
      continue;
    }
    // A hidden face next to one in view is tried again in many more directions; one found in view
    // then has its own hidden neighbours tried, and so on, out along any narrow way into view.
    const near = new Map<string, number[]>();
    const keyOf = (i: number) => `${part.positions[i * 3].toFixed(5)},${part.positions[i * 3 + 1].toFixed(5)},${part.positions[i * 3 + 2].toFixed(5)}`;
    for (let t = 0; t < count; t++) {
      for (let k = 0; k < 3; k++) {
        const key = keyOf(part.indices[t * 3 + k]);
        const list = near.get(key);
        if (list) list.push(t);
        else near.set(key, [t]);
      }
    }
    const tried = new Uint8Array(count);
    const queue: number[] = [];
    for (let t = 0; t < count; t++) if (shows[t]) queue.push(t);
    while (queue.length) {
      const t = queue.pop()!;
      for (let k = 0; k < 3; k++) {
        for (const n of near.get(keyOf(part.indices[t * 3 + k]))!) {
          if (shows[n] || tried[n]) continue;
          tried[n] = 1;
          if (showsFrom(n, close, closeCorner)) {
            shows[n] = 1;
            queue.push(n);
          }
        }
      }
    }
    const shown = shows.reduce((n, s) => n + s, 0);
    kept += shown;
    left += count - shown;
    if (count - shown < count * WORTH) continue;
    // The faces that show first, then the rest, each in their old order.
    const order = [...Array(count).keys()].sort((x, y) => shows[y] - shows[x] || x - y);
    const index = part.node.getMesh()!.listPrimitives()[0].getIndices()!;
    const reordered = new Uint32Array(part.indices.length);
    order.forEach((t, i) => reordered.set(part.indices.subarray(t * 3, t * 3 + 3), i * 3));
    index.setArray(index.getArray()!.constructor === Uint16Array ? new Uint16Array(reordered) : reordered);
    part.node.setExtras({ ...part.node.getExtras(), outer: shown * 3 });
    report.push(`  ${part.name}: ${count - shown} of ${count} faces hidden`);
  }
  report.push(`Hidden faces in the organ layer: ${left} of ${kept + left} left out while it's all on show`);
  return report;
}
