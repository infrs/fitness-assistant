// Repairs to Z-Anatomy meshes that look broken up close, or that get in the way of keeping the
// organs apart (see overlaps.ts):
//
// - The small intestine is a long tube coiled up in the belly. Where its loops press on each other,
//   and on the inside of its tightest bends, the source has holes (about 180 of them), so it showed
//   grey slivers, the inside of the tube seen through them. They're filled, and the tube is
//   smoothed a little, which rounds off the kinks where its wall crumpled and caught the light.
// - The stomach has a hole about 5 cm across in its front wall, which is filled too.
// - The colon and the gullet are modelled as a wall around a hollow: an outer and an inner surface
//   a millimeter or two apart. The inner one never shows, and to the overlaps it made these tubes
//   walls a millimeter thick that could never give way. Only the outer one is kept, capped at the
//   ends.
// - The liver's segments are modelled one by one, so where they meet their surfaces step and groove,
//   and the liver looked like a pile of pebbles. Each lobe's segments are joined into one surface,
//   which is laid onto the source's whole liver, one smooth surface.
//
// Everything is in Z-Anatomy's units (centimeters).

import * as THREE from 'three';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { MeshBVH } from 'three-mesh-bvh';
import type { Geometry } from './lymphatics.ts';
import { adjacency, vertexNormals } from './mesh.ts';

/**
 * Smooths a surface without shrinking it (Taubin's method: each pass moves every vertex toward the
 * middle of its neighbours, then a little further back out). In place.
 */
export function smoothSurface(positions: Float32Array, indices: Uint32Array, passes: number) {
  const neighbours = adjacency(positions.length / 3, indices);
  const next = positions.slice();
  for (let pass = 0; pass < passes * 2; pass++) {
    const factor = pass % 2 === 0 ? 0.5 : -0.53;
    for (let v = 0; v < neighbours.length; v++) {
      for (let k = 0; k < 3; k++) {
        let sum = 0;
        for (const w of neighbours[v]) sum += positions[w * 3 + k];
        const middle = neighbours[v].length ? sum / neighbours[v].length : positions[v * 3 + k];
        next[v * 3 + k] = positions[v * 3 + k] + (middle - positions[v * 3 + k]) * factor;
      }
    }
    positions.set(next);
  }
}

/**
 * One closed surface for a solid cut into pieces, like a liver lobe from its segments. A face of a
 * piece with another piece just off its outer side is a wall between the two, inside the solid, and
 * goes; what's left is welded, and the cracks where the pieces didn't quite meet are filled.
 */
export function joinPieces(pieces: Geometry[]): Geometry {
  const OFF = 0.03;
  const bvhs = pieces.map(({ positions, indices }) => {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setIndex(new THREE.BufferAttribute(Uint32Array.from(indices), 1));
    return new MeshBVH(geometry);
  });
  const boxes = pieces.map(({ positions }) => new THREE.Box3().setFromArray(positions));
  const ray = new THREE.Ray();
  const probes = [new THREE.Vector3(0.31, 0.83, 0.46), new THREE.Vector3(-0.72, 0.13, 0.68), new THREE.Vector3(0.12, -0.91, -0.39)].map((d) =>
    d.normalize(),
  );
  // Inside a closed piece: most rays from the point cross its surface an odd number of times.
  const inside = (bvh: MeshBVH, point: THREE.Vector3) =>
    probes.filter((direction) => bvh.raycast(ray.set(point, direction), THREE.DoubleSide).length % 2 === 1).length >= 2;
  const positions: number[] = [];
  const indices: number[] = [];
  const triangle = new THREE.Triangle();
  const point = new THREE.Vector3();
  const normal = new THREE.Vector3();
  pieces.forEach((piece, i) => {
    const offset = positions.length / 3;
    positions.push(...piece.positions);
    const corners = new THREE.BufferAttribute(piece.positions, 3);
    for (let t = 0; t < piece.indices.length; t += 3) {
      const [a, b, c] = [piece.indices[t], piece.indices[t + 1], piece.indices[t + 2]];
      triangle.setFromAttributeAndIndices(corners, a, b, c);
      triangle.getMidpoint(point).addScaledVector(triangle.getNormal(normal), OFF);
      if (bvhs.some((bvh, j) => j !== i && boxes[j].containsPoint(point) && inside(bvh, point))) continue;
      indices.push(a + offset, b + offset, c + offset);
    }
  });
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  const welded = mergeVertices(geometry, 0.01);
  const all = welded.index!.array;
  // Welding can fold a sliver of a face onto a line: those go.
  const kept: number[] = [];
  for (let t = 0; t < all.length; t += 3) {
    if (all[t] !== all[t + 1] && all[t + 1] !== all[t + 2] && all[t] !== all[t + 2]) kept.push(all[t], all[t + 1], all[t + 2]);
  }
  const { positions: out, indices: outIndices } = fillHoles(Float32Array.from(welded.attributes.position.array), Uint32Array.from(kept), 0);
  return { positions: out, indices: outIndices };
}

/**
 * Lays a surface onto a smooth one it was cut from, like a liver lobe onto the whole liver, so the
 * steps and grooves where its pieces met are gone. A vertex with a face around it that's near the
 * smooth surface and faces the way it does moves onto it: all the way within half of `reach`
 * (centimeters), then less the farther off it is. Faces facing elsewhere, like the cut faces between
 * lobes, inside the liver, stay where they are. Moves the vertices in place, and returns their
 * normals: the smooth surface's where they're on it, as the slivers left where the pieces met would
 * shade unevenly.
 */
export function wrapOnto(geometry: Geometry, onto: Geometry, reach: number): Float32Array {
  const target = new THREE.BufferGeometry();
  target.setAttribute('position', new THREE.BufferAttribute(onto.positions, 3));
  target.setIndex(new THREE.BufferAttribute(Uint32Array.from(onto.indices), 1));
  const bvh = new MeshBVH(target);
  // The index reorders its own copy of the triangles; the nearest point's face is one of those.
  const faces = target.index!.array;
  const ontoNormals = vertexNormals(onto.positions, onto.indices);
  const nearest = { point: new THREE.Vector3(), distance: 0, faceIndex: 0 };
  const triangle = new THREE.Triangle();
  const ontoCorners = new THREE.BufferAttribute(onto.positions, 3);
  const weights = new THREE.Vector3();
  /** The smooth surface's normal at the nearest point found last. */
  const facing = new THREE.Vector3();
  const nearestFacing = () => {
    const [a, b, c] = [faces[nearest.faceIndex * 3], faces[nearest.faceIndex * 3 + 1], faces[nearest.faceIndex * 3 + 2]];
    triangle.setFromAttributeAndIndices(ontoCorners, a, b, c).getBarycoord(nearest.point, weights);
    facing.set(0, 0, 0);
    for (const [v, w] of [
      [a, weights.x],
      [b, weights.y],
      [c, weights.z],
    ]) {
      facing.addScaledVector(new THREE.Vector3().fromArray(ontoNormals, v * 3), w);
    }
    return facing.normalize();
  };
  const { positions, indices } = geometry;
  // How much each vertex goes onto the smooth surface: as much as the most outward-facing face around it.
  const outer = new Float32Array(positions.length / 3);
  const corners = new THREE.BufferAttribute(positions, 3);
  const middle = new THREE.Vector3();
  const normal = new THREE.Vector3();
  for (let t = 0; t < indices.length; t += 3) {
    triangle.setFromAttributeAndIndices(corners, indices[t], indices[t + 1], indices[t + 2]);
    if (!bvh.closestPointToPoint(triangle.getMidpoint(middle), nearest, 0, reach)) continue;
    const agreement = nearestFacing().dot(triangle.getNormal(normal));
    const weight = THREE.MathUtils.smoothstep(agreement, 0.3, 0.7);
    for (let k = 0; k < 3; k++) outer[indices[t + k]] = Math.max(outer[indices[t + k]], weight);
  }
  const p = new THREE.Vector3();
  const onSurface = new Float32Array(outer.length);
  const surfaceNormals = new Float32Array(positions.length);
  for (let v = 0; v < outer.length; v++) {
    if (outer[v] === 0) continue;
    p.fromArray(positions, v * 3);
    if (!bvh.closestPointToPoint(p, nearest, 0, reach)) continue;
    onSurface[v] = outer[v] * (1 - THREE.MathUtils.smoothstep(nearest.distance, reach / 2, reach));
    p.lerp(nearest.point, onSurface[v]).toArray(positions, v * 3);
    nearestFacing().toArray(surfaceNormals, v * 3);
  }
  const normals = vertexNormals(positions, indices);
  const n = new THREE.Vector3();
  for (let v = 0; v < outer.length; v++) {
    if (onSurface[v] === 0) continue;
    n.fromArray(normals, v * 3).lerp(new THREE.Vector3().fromArray(surfaceNormals, v * 3), onSurface[v]).normalize().toArray(normals, v * 3);
  }
  return normals;
}

/**
 * The outer surface of a tube modelled as a wall around a hollow, whose outer and inner surfaces
 * are joined by narrow rims at its ends. Cut along the sharp creases at the rims, the surface falls
 * apart into the two sheets and the rims; the outer sheet is the one facing outward, whose volume,
 * taken about its own middle, is positive. It's left open where the rims were.
 */
export function outerWall(positions: Float32Array, indices: Uint32Array): Geometry {
  const CREASE = Math.cos(THREE.MathUtils.degToRad(60));
  const count = indices.length / 3;
  const normals = new Float32Array(count * 3);
  const [a, b, c] = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
  const corner = (t: number, k: number, into: THREE.Vector3) => into.fromArray(positions, indices[t * 3 + k] * 3);
  for (let t = 0; t < count; t++) {
    new THREE.Triangle(corner(t, 0, a), corner(t, 1, b), corner(t, 2, c)).getNormal(new THREE.Vector3()).toArray(normals, t * 3);
  }
  const facesOf = new Map<string, number[]>();
  for (let t = 0; t < count; t++) {
    for (let e = 0; e < 3; e++) {
      const [u, v] = [indices[t * 3 + e], indices[t * 3 + ((e + 1) % 3)]];
      const key = u < v ? `${u},${v}` : `${v},${u}`;
      facesOf.set(key, [...(facesOf.get(key) ?? []), t]);
    }
  }
  const parent = Int32Array.from({ length: count }, (_, t) => t);
  const find = (t: number): number => (parent[t] === t ? t : (parent[t] = find(parent[t])));
  for (const faces of facesOf.values()) {
    if (faces.length !== 2) continue;
    const [f, g] = faces;
    const dot = normals[f * 3] * normals[g * 3] + normals[f * 3 + 1] * normals[g * 3 + 1] + normals[f * 3 + 2] * normals[g * 3 + 2];
    if (dot >= CREASE) parent[find(g)] = find(f);
  }
  const sheets = new Map<number, number[]>();
  for (let t = 0; t < count; t++) sheets.set(find(t), [...(sheets.get(find(t)) ?? []), t]);
  let outer: number[] | null = null;
  let outerVolume = 0;
  for (const faces of sheets.values()) {
    const middle = new THREE.Vector3();
    for (const t of faces) for (let k = 0; k < 3; k++) middle.add(corner(t, k, a));
    middle.divideScalar(faces.length * 3);
    let volume = 0;
    for (const t of faces) {
      corner(t, 0, a).sub(middle);
      corner(t, 1, b).sub(middle);
      corner(t, 2, c).sub(middle);
      volume += a.dot(b.cross(c)) / 6;
    }
    if (volume > outerVolume) [outer, outerVolume] = [faces, volume];
  }
  if (!outer) throw new Error('Found no outer wall.');
  // Only the vertices the outer sheet uses.
  const remap = new Map<number, number>();
  const kept: number[] = [];
  const outIndices = new Uint32Array(outer.length * 3);
  outer.forEach((t, i) => {
    for (let k = 0; k < 3; k++) {
      const v = indices[t * 3 + k];
      if (!remap.has(v)) {
        remap.set(v, kept.length);
        kept.push(v);
      }
      outIndices[i * 3 + k] = remap.get(v)!;
    }
  });
  const outPositions = new Float32Array(kept.length * 3);
  kept.forEach((v, i) => outPositions.set(positions.subarray(v * 3, v * 3 + 3), i * 3));
  return { positions: outPositions, indices: outIndices };
}

/**
 * Fills the holes in a mesh wider than `minRadius` centimeters (measured from the hole's middle
 * to its edge) with patches that carry on the curve of the surface around them. Each patch is a
 * set of rings shrinking toward the middle of the hole, then smoothed so its curvature blends
 * with the edge of the hole (bi-Laplacian fairing, with the surface around the hole held still).
 */
export function fillHoles(
  positions: Float32Array,
  indices: Uint32Array,
  minRadius: number,
): Geometry & { holes: { center: THREE.Vector3; radius: number }[] } {
  const directed = new Set<string>();
  for (let t = 0; t < indices.length; t += 3) {
    for (let e = 0; e < 3; e++) directed.add(`${indices[t + e]},${indices[t + ((e + 1) % 3)]}`);
  }
  // Each edge on a hole's rim, in the direction the triangle beside it runs.
  const outgoing = new Map<number, number[]>();
  for (let t = 0; t < indices.length; t += 3) {
    for (let e = 0; e < 3; e++) {
      const a = indices[t + e];
      const b = indices[t + ((e + 1) % 3)];
      if (!directed.has(`${b},${a}`)) outgoing.set(a, [...(outgoing.get(a) ?? []), b]);
    }
  }
  // Walk the rims. Where two holes share a corner, the walk comes back to a vertex it has passed:
  // what it walked since then is one hole.
  const loops: number[][] = [];
  for (const start of outgoing.keys()) {
    const path = [start];
    const onPath = new Map([[start, 0]]);
    for (let v = start; ; ) {
      const next = outgoing.get(v)?.pop();
      if (next === undefined) break;
      const at = onPath.get(next);
      if (at === undefined) {
        onPath.set(next, path.length);
        path.push(next);
      } else {
        const loop = [next, ...path.splice(at + 1)];
        for (const w of loop.slice(1)) onPath.delete(w);
        loops.push(loop);
      }
      v = next;
    }
  }

  const newPositions = Array.from(positions);
  const newIndices = Array.from(indices);
  const patch = new Set<number>();
  const holes: { center: THREE.Vector3; radius: number }[] = [];
  const at = (v: number) => new THREE.Vector3(newPositions[v * 3], newPositions[v * 3 + 1], newPositions[v * 3 + 2]);
  for (const loop of loops) {
    const middle = loop.reduce((sum, v) => sum.add(at(v)), new THREE.Vector3()).divideScalar(loop.length);
    const radius = Math.max(...loop.map((v) => at(v).distanceTo(middle)));
    if (loop.length < 3 || radius < minRadius) continue;
    holes.push({ center: middle, radius });
    const n = loop.length;
    const edge = loop.reduce((sum, v, i) => sum + at(v).distanceTo(at(loop[(i + 1) % n])), 0) / n;
    // About as many rings as it takes to keep the patch's triangles the size of the mesh's.
    const ringCount = THREE.MathUtils.clamp(Math.round(radius / edge), 1, 6);
    const rings: number[][] = [loop];
    for (let k = 1; k < ringCount; k++) {
      rings.push(
        loop.map((v) => {
          const id = newPositions.length / 3;
          newPositions.push(...at(v).lerp(middle, k / ringCount).toArray());
          patch.add(id);
          return id;
        }),
      );
    }
    const centre = newPositions.length / 3;
    newPositions.push(middle.x, middle.y, middle.z);
    patch.add(centre);
    // Wound against the rim's own edges, so the patch faces the same way as the surface.
    for (let k = 0; k < ringCount - 1; k++) {
      for (let i = 0; i < n; i++) {
        const [a, b] = [rings[k][i], rings[k][(i + 1) % n]];
        const [c, d] = [rings[k + 1][i], rings[k + 1][(i + 1) % n]];
        newIndices.push(b, a, c, b, c, d);
      }
    }
    for (let i = 0; i < n; i++) newIndices.push(rings[ringCount - 1][(i + 1) % n], rings[ringCount - 1][i], centre);
  }
  const out = Float32Array.from(newPositions);
  const outIndices = Uint32Array.from(newIndices);
  if (holes.length) {
    const neighbours = adjacency(out.length / 3, outIndices);
    const ids = [...patch];
    // The umbrella operator, the vertices' offset from the middle of their neighbours.
    const umbrella = new Map<number, THREE.Vector3>();
    const needed = new Set(ids.flatMap((v) => [v, ...neighbours[v]]));
    const p = new THREE.Vector3();
    for (let round = 0; round < 600; round++) {
      for (const v of needed) {
        const u = umbrella.get(v) ?? new THREE.Vector3();
        u.set(0, 0, 0);
        for (const w of neighbours[v]) u.add(p.fromArray(out, w * 3));
        u.divideScalar(neighbours[v].length).sub(p.fromArray(out, v * 3));
        umbrella.set(v, u);
      }
      for (const v of ids) {
        const u2 = new THREE.Vector3();
        for (const w of neighbours[v]) u2.add(umbrella.get(w)!);
        u2.divideScalar(neighbours[v].length).sub(umbrella.get(v)!);
        p.fromArray(out, v * 3).addScaledVector(u2, -0.4).toArray(out, v * 3);
      }
    }
  }
  return { positions: out, indices: outIndices, holes };
}
