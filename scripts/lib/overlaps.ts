// Keeps the organs from cutting into each other. BodyParts3D, which Z-Anatomy is based on,
// modelled each part on its own, so neighbours overlap by up to a couple of centimeters: the
// stomach runs into the liver, the heart's chambers into each other and the liver, the lungs into
// the heart and the vessels beside them. Seen together, they looked fused.
//
// Where two parts overlap, the softer one gives way: the vertices of it that are inside the other
// move out of it the shortest way, to `gap` past its surface, so it takes the other's shape where
// they meet, as organs pressed together do. Where the shortest way out would carry them out
// through the far side of something thin (a bone they've cut into), they go back the way they came
// instead, so a part is only ever dented, never wrapped around another. Two parts as firm as each
// other move half of the way each. The vertices around the ones that move are eased into moving with
// them, so the dents have soft edges, and a few rounds catch what each round leaves. Where a part
// opens into another, or ends inside it (a vessel's branch, the gut's ends), the overlap is how they
// join and is left as it is.
//
// Everything is in Z-Anatomy's units (centimeters).

import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { adjacency, vertexNormals } from './mesh.ts';

/** A part the overlaps are resolved for: all its meshes joined. Its positions move in place. */
export interface Solid {
  name: string;
  positions: Float32Array;
  indices: Uint32Array;
  normals: Float32Array;
  /** How firmly it holds its shape: of two parts that overlap, the softer gives way. */
  firmness: number;
  /** Ends that have no hole to find, like the capped ends of a rebuilt tube (see `ends` below). */
  extraEnds?: End[];
}

/** Where a part opens, or ends: a hole in its surface (or a capped end), as its middle and radius. */
export interface End {
  center: THREE.Vector3;
  radius: number;
}

export interface Indexed extends Solid {
  bvh: MeshBVH;
  /** The triangles in the order the index keeps them (it reorders a copy of `indices`). */
  triangles: ArrayLike<number>;
  box: THREE.Box3;
  /** For each vertex, the first vertex at the same place: meshes of one part meet at shared borders. */
  twin: Int32Array;
  /** Neighbouring vertices along the edges, with each vertex standing for its twins (theirs are empty). */
  neighbours: number[][];
  /**
   * An open shell rather than a solid, like the heart's chambers, which are walls open where they
   * meet: there's no telling what's inside one, so it gives way to solids it overlaps, and two
   * shells are left as they are.
   */
  hollow: boolean;
  /** Its openings and ends (none for a shell, whose openings are just where its walls stop). */
  ends: End[];
}

/** Holes narrower than this (in centimeters) are flaws in the source, not openings. */
const MIN_OPENING = 0.2;

/** A part with an opening wider than this share of its size is a shell (see `hollow`). */
const SHELL_OPENING = 1 / 3;

export function indexSolid(solid: Solid): Indexed {
  const geometry = new THREE.BufferGeometry();
  // Shared with the solid, so the index follows its vertices as they move (after a refit).
  geometry.setAttribute('position', new THREE.BufferAttribute(solid.positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(Uint32Array.from(solid.indices), 1));
  const bvh = new MeshBVH(geometry);
  const count = solid.positions.length / 3;
  const twin = new Int32Array(count);
  const first = new Map<string, number>();
  const p = solid.positions;
  for (let v = 0; v < count; v++) {
    const key = `${Math.round(p[v * 3] * 1e3)},${Math.round(p[v * 3 + 1] * 1e3)},${Math.round(p[v * 3 + 2] * 1e3)}`;
    const at = first.get(key);
    if (at === undefined) first.set(key, v);
    twin[v] = at ?? v;
  }
  const box = new THREE.Box3().setFromArray(solid.positions);
  const holes = openings(solid.positions, solid.indices, twin);
  const hollow = holes.some((hole) => hole.radius > (box.getSize(new THREE.Vector3()).length() / 2) * SHELL_OPENING);
  return {
    ...solid,
    bvh,
    triangles: geometry.index!.array,
    box,
    twin,
    neighbours: adjacency(count, solid.indices.map((v) => twin[v])),
    hollow,
    ends: [...(hollow ? [] : holes), ...(solid.extraEnds ?? [])],
  };
}

/**
 * Eases the vertices around the ones that move into moving with them, a ring further each time, so
 * a dent has a soft edge: each vertex takes the average of its own and its neighbours' moves where
 * that's larger than its own. A vertex never moves less than it has to. Twins take their first's.
 */
function softenShifts(shift: Float32Array, neighbours: number[][], twin: Int32Array, rounds: number): Float32Array {
  let current = shift;
  const sum = new THREE.Vector3();
  for (let round = 0; round < rounds; round++) {
    const next = current.slice();
    for (let v = 0; v < neighbours.length; v++) {
      const around = neighbours[v];
      if (around.length === 0) continue;
      sum.fromArray(current, v * 3);
      const own = sum.lengthSq();
      for (const u of around) sum.x += current[u * 3], sum.y += current[u * 3 + 1], sum.z += current[u * 3 + 2];
      sum.divideScalar(around.length + 1);
      if (sum.lengthSq() > own) sum.toArray(next, v * 3);
    }
    current = next;
  }
  for (let v = 0; v < twin.length; v++) current.copyWithin(v * 3, twin[v] * 3, twin[v] * 3 + 3);
  return current;
}

/** The holes in one mesh, as their middle and radius. */
export const holesIn = (positions: Float32Array, indices: Uint32Array): End[] =>
  openings(positions, indices, Int32Array.from({ length: positions.length / 3 }, (_, v) => v));

/** The holes in a mesh (edges with a triangle on one side only), as their middle and radius. */
function openings(positions: Float32Array, indices: Uint32Array, twin: Int32Array): End[] {
  const uses = new Map<string, number>();
  for (let t = 0; t < indices.length; t += 3) {
    for (let e = 0; e < 3; e++) {
      const a = twin[indices[t + e]];
      const b = twin[indices[t + ((e + 1) % 3)]];
      const key = a < b ? `${a},${b}` : `${b},${a}`;
      uses.set(key, (uses.get(key) ?? 0) + 1);
    }
  }
  const rim = new Map<number, number[]>();
  for (const [key, n] of uses) {
    if (n !== 1) continue;
    const [a, b] = key.split(',').map(Number);
    rim.set(a, [...(rim.get(a) ?? []), b]);
    rim.set(b, [...(rim.get(b) ?? []), a]);
  }
  const seen = new Set<number>();
  const ends: End[] = [];
  const at = (v: number) => new THREE.Vector3().fromArray(positions, v * 3);
  for (const start of rim.keys()) {
    if (seen.has(start)) continue;
    const loop: number[] = [];
    const stack = [start];
    while (stack.length) {
      const v = stack.pop()!;
      if (seen.has(v)) continue;
      seen.add(v);
      loop.push(v);
      stack.push(...rim.get(v)!.filter((w) => !seen.has(w)));
    }
    const center = loop.reduce((sum, v) => sum.add(at(v)), new THREE.Vector3()).divideScalar(loop.length);
    const radius = Math.max(...loop.map((v) => at(v).distanceTo(center)));
    if (radius >= MIN_OPENING) ends.push({ center, radius });
  }
  return ends;
}

const closest = { point: new THREE.Vector3(), distance: 0, faceIndex: 0 };
const barycentric = new THREE.Vector3();
const triangle = new THREE.Triangle();
const smooth = new THREE.Vector3();
const ray = new THREE.Ray();
// Directions for counting how often a ray from a point crosses the surface.
const PROBES = [new THREE.Vector3(0.31, 0.83, 0.46), new THREE.Vector3(-0.72, 0.13, 0.68), new THREE.Vector3(0.12, -0.91, -0.39)].map((d) =>
  d.normalize(),
);

/**
 * How far a point is inside a solid (positive) or outside it (negative), if it's within `reach`
 * of its surface; null if farther. Inside means both that the surface at the nearest point faces
 * away from it (the normals there, blended) and that most rays from it cross the surface an odd
 * number of times; holes and the ends of open tubes can fool either test, but rarely both.
 */
export function depthIn(solid: Indexed, point: THREE.Vector3, reach: number): number | null {
  if (!solid.bvh.closestPointToPoint(point, closest, 0, reach)) return null;
  const t = solid.triangles;
  const [a, b, c] = [t[closest.faceIndex * 3], t[closest.faceIndex * 3 + 1], t[closest.faceIndex * 3 + 2]];
  const p = solid.positions;
  const n = solid.normals;
  triangle.a.fromArray(p, a * 3);
  triangle.b.fromArray(p, b * 3);
  triangle.c.fromArray(p, c * 3);
  triangle.getBarycoord(closest.point, barycentric);
  smooth
    .set(0, 0, 0)
    .addScaledVector(new THREE.Vector3().fromArray(n, a * 3), barycentric.x)
    .addScaledVector(new THREE.Vector3().fromArray(n, b * 3), barycentric.y)
    .addScaledVector(new THREE.Vector3().fromArray(n, c * 3), barycentric.z);
  const facing = smooth.dot(new THREE.Vector3().subVectors(point, closest.point));
  if (facing >= 0) return -closest.distance;
  let odd = 0;
  for (const direction of PROBES) {
    ray.set(point, direction);
    if (solid.bvh.raycast(ray, THREE.DoubleSide).length % 2 === 1) odd++;
  }
  return odd >= 2 ? closest.distance : -closest.distance;
}

/** How far along a ray it is to the solid's surface, or null if the ray misses it. */
function distanceTo(solid: Indexed, origin: THREE.Vector3, direction: THREE.Vector3, far = Infinity): number | null {
  ray.set(origin, direction);
  return solid.bvh.raycastFirst(ray, THREE.DoubleSide, 0, far)?.distance ?? null;
}

export interface SeparateOptions {
  /** How far apart parts end up where they meet, in centimeters. */
  gap: number;
  /** Overlaps deeper than this (centimeters) are left alone: they're parts that run inside others. */
  reach: number;
  rounds: number;
  /** Whether two parts are considered at all. */
  meets: (a: Solid, b: Solid) => boolean;
}

interface Pair {
  a: Indexed;
  b: Indexed;
  /** How much of the way each moves. */
  shareA: number;
  shareB: number;
  /** Where they join, which is left as it is: spheres around the openings and ends involved. */
  joins: End[];
}

/**
 * Where `of` joins `into`, with a little room around: its ends that are plugged into `into` (their
 * middle inside it), and its openings that meet one of `into`'s, rim to rim.
 */
function joinsInto(of: Indexed, into: Indexed): End[] {
  const point = new THREE.Vector3();
  return of.ends.flatMap((end) => {
    point.copy(end.center);
    const depth = into.hollow ? null : depthIn(into, point, end.radius);
    const plugged = depth !== null && depth > 0;
    const meeting = into.ends.some((other) => other.center.distanceTo(end.center) < Math.max(end.radius, other.radius));
    return plugged || meeting ? [{ center: end.center, radius: end.radius * 1.25 + 0.3 }] : [];
  });
}

/**
 * Pushes the overlapping parts apart (see the top of this file), in a few rounds, each from where
 * the last left them. Returns a line for each pair of parts that moved.
 */
export function separate(solids: Indexed[], { gap, reach, rounds, meets }: SeparateOptions): string[] {
  const pairs: Pair[] = [];
  const near = new THREE.Box3();
  for (let i = 0; i < solids.length; i++) {
    for (let j = i + 1; j < solids.length; j++) {
      const [a, b] = [solids[i], solids[j]];
      if (a.hollow && b.hollow) continue;
      if (!meets(a, b) || !near.copy(a.box).expandByScalar(gap).intersectsBox(b.box)) continue;
      // Only a shell's vertices can be pushed out of the other part, never the other way round.
      const shareA = a.hollow ? 1 : b.hollow ? 0 : a.firmness < b.firmness ? 1 : a.firmness === b.firmness ? 0.5 : 0;
      pairs.push({ a, b, shareA, shareB: 1 - shareA, joins: [...joinsInto(a, b), ...joinsInto(b, a)] });
    }
  }

  /** The most each pair moved one of its parts' vertices, and how many it moved. */
  const moved = new Map<Pair, { count: number; most: number }>();
  const point = new THREE.Vector3();
  const outward = new THREE.Vector3();
  const inward = new THREE.Vector3();
  const way = new THREE.Vector3();
  for (let round = 0; round < rounds; round++) {
    // Where each part's vertices go this round: three numbers per vertex.
    const shifts = new Map<Indexed, Float32Array>();
    for (const pair of pairs) {
      for (const [mover, other, share] of [
        [pair.a, pair.b, pair.shareA],
        [pair.b, pair.a, pair.shareB],
      ] as const) {
        if (share === 0) continue;
        const box = near.copy(other.box).expandByScalar(gap);
        const shift = shifts.get(mover) ?? new Float32Array(mover.positions.length);
        const p = mover.positions;
        let count = 0;
        let most = 0;
        for (let v = 0; v < p.length / 3; v++) {
          point.fromArray(p, v * 3);
          if (!box.containsPoint(point)) continue;
          if (pair.joins.some((join) => join.center.distanceTo(point) < join.radius)) continue;
          const depth = depthIn(other, point, reach);
          if (depth === null || depth <= -gap) continue;
          // The shortest way out: toward the nearest point of the other's surface, or (just
          // outside it, but nearer than `gap`) straight away from it.
          way.subVectors(closest.point, point);
          if (way.lengthSq() < 1e-12) continue;
          way.normalize();
          if (depth <= 0) way.negate();
          let needed = depth + gap;
          outward.fromArray(mover.normals, v * 3);
          // A shell has no inside to keep: it just takes the shortest way. So does a vertex whose
          // shortest way leads back into its own part, which is dented.
          if (!mover.hollow && way.dot(outward) > -0.25) {
            // The shortest way leads sideways, or out through the other's far side, which would
            // wrap this part around the other.
            if (depth <= 0) continue;
            inward.copy(outward).negate();
            const back = distanceTo(other, point, inward);
            const thickness = distanceTo(mover, point.clone().addScaledVector(inward, 0.01), inward);
            // Back the way it came instead, so it's dented; unless that's much farther, or more than
            // the part is thick there, when the overlap is left as it is.
            if (back === null || back > depth * 3 + 0.5 || (thickness !== null && back + gap > thickness * 0.45)) continue;
            way.copy(inward);
            needed = back + gap;
          }
          // Never through the part's own far side.
          const across = distanceTo(mover, point.clone().addScaledVector(way, 0.01), way);
          const step = Math.min(needed * share, across === null ? Infinity : across * 0.45);
          if (step <= 0) continue;
          const [x, y, z] = [way.x * step, way.y * step, way.z * step];
          if (x * x + y * y + z * z > shift[v * 3] ** 2 + shift[v * 3 + 1] ** 2 + shift[v * 3 + 2] ** 2) shift.set([x, y, z], v * 3);
          count++;
          most = Math.max(most, step);
        }
        if (count) {
          shifts.set(mover, shift);
          const sum = moved.get(pair) ?? { count: 0, most: 0 };
          moved.set(pair, { count: Math.max(sum.count, count), most: Math.max(sum.most, most) });
        }
      }
    }
    if (shifts.size === 0) break;
    for (const [solid, shift] of shifts) {
      const p = solid.positions;
      // Vertices at the same place move as one, so the part's meshes stay joined.
      for (let v = 0; v < shift.length / 3; v++) {
        const root = solid.twin[v];
        if (root === v) continue;
        const [x, y, z] = [shift[v * 3], shift[v * 3 + 1], shift[v * 3 + 2]];
        if (x * x + y * y + z * z > shift[root * 3] ** 2 + shift[root * 3 + 1] ** 2 + shift[root * 3 + 2] ** 2) shift.set([x, y, z], root * 3);
      }
      const smoothed = softenShifts(shift, solid.neighbours, solid.twin, 2);
      for (let i = 0; i < p.length; i++) p[i] += smoothed[i];
      // New normals where the surface moved, and around it; elsewhere they stay as they were.
      const fresh = vertexNormals(p, solid.indices);
      const moved = (v: number) => smoothed[v * 3] !== 0 || smoothed[v * 3 + 1] !== 0 || smoothed[v * 3 + 2] !== 0;
      for (let v = 0; v < smoothed.length / 3; v++) {
        if (moved(v) || solid.neighbours[solid.twin[v]].some(moved)) solid.normals.set(fresh.subarray(v * 3, v * 3 + 3), v * 3);
      }
      solid.bvh.refit();
      solid.box.setFromArray(p);
    }
  }
  return [...moved].map(
    ([{ a, b, shareA }, { count, most }]) =>
      `  ${(shareA === 1 ? a.name : shareA === 0 ? b.name : `${a.name} and ${b.name}`).padEnd(62)} ${shareA === 0.5 ? 'meet' : `give way to ${shareA === 1 ? b.name : a.name}`}: ${count} vertices, up to ${(most * 10).toFixed(1)} mm`,
  );
}

/**
 * Moves small round things (the lymph nodes) out of the solids they're half inside, so they sit
 * against them: a node only partly inside a part is moved out of it, the shortest way. Ones deep
 * inside a part stay, hidden. Returns how many moved.
 */
export function pushOut(beads: { center: THREE.Vector3; radius: number }[], solids: Indexed[], gap: number): number {
  let count = 0;
  const away = new THREE.Vector3();
  for (const bead of beads) {
    const start = bead.center.clone();
    for (let round = 0; round < 3; round++) {
      for (const solid of solids) {
        const reach = bead.radius + gap;
        if (solid.hollow || solid.box.distanceToPoint(bead.center) > reach) continue;
        const depth = depthIn(solid, bead.center, reach);
        if (depth === null || depth > bead.radius) continue;
        // `closest` still holds the nearest point on the surface.
        away.subVectors(bead.center, closest.point);
        const length = away.length();
        if (length < 1e-6) continue;
        away.divideScalar(length);
        if (depth > 0) away.negate();
        bead.center.addScaledVector(away, depth + bead.radius + gap);
      }
    }
    if (bead.center.distanceTo(start) > 1e-4) count++;
  }
  return count;
}
