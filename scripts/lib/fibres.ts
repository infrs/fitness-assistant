// Where each point of a muscle's surface is around the muscle, so the viewer can run fibres along
// it that stay whole on a curved surface (see src/components/anatomy/tissueShader.ts).
//
// The fibres are a pattern laid along the muscle's long axis. Read straight out of space, the
// pattern is cut wherever the surface isn't parallel to that axis, and on a rounded muscle that's
// most of it: the streaks came out as short scales. So the surface gets a coordinate that goes
// once around the muscle, the same all the way along a fibre: the muscle is cut into slabs across
// its axis, and in each slab a point's place is how far around the slab's outline it is, as a
// share of the whole outline. A fixed number of fibres then crosses every outline, so they draw
// together where the muscle narrows toward its tendons and spread where it fans out, as they do.

import * as THREE from 'three';

/** Slabs along a muscle that its outline is measured in. */
const SLABS = 24;
/** Directions around a slab that its outline is measured in. */
const SECTORS = 72;

export interface Around {
  /** For each vertex, its place around the muscle as a point on a circle: the cosine and sine of the angle. */
  ring: Float32Array;
  /** How far it is around the muscle's middle, in the positions' units. */
  girth: number;
}

/** Where each vertex of a muscle is around it (see the top of this file), and the muscle's girth. */
export function aroundMuscle(positions: Float32Array, indices: Uint32Array, axis: THREE.Vector3): Around {
  const count = positions.length / 3;
  const side = new THREE.Vector3(1, 0, 0);
  if (Math.abs(axis.x) > 0.9) side.set(0, 1, 0);
  side.addScaledVector(axis, -side.dot(axis)).normalize();
  const other = new THREE.Vector3().crossVectors(axis, side);

  // Each vertex along the axis and across it, twice.
  const along = new Float32Array(count);
  const acrossA = new Float32Array(count);
  const acrossB = new Float32Array(count);
  let start = Infinity;
  let end = -Infinity;
  for (let v = 0; v < count; v++) {
    const [x, y, z] = [positions[v * 3], positions[v * 3 + 1], positions[v * 3 + 2]];
    along[v] = x * axis.x + y * axis.y + z * axis.z;
    acrossA[v] = x * side.x + y * side.y + z * side.z;
    acrossB[v] = x * other.x + y * other.y + z * other.z;
    start = Math.min(start, along[v]);
    end = Math.max(end, along[v]);
  }
  // A muscle that's a broad, thin sheet seen from its middle is nearly all off to two sides, where
  // a hair's difference in thickness is a big one in direction, and its fibres came out in steps.
  // So it's measured as if it were as thick as it's broad: turned to lie along its broad side,
  // then its thin side stretched to match.
  let [meanA, meanB] = [0, 0];
  for (let v = 0; v < count; v++) [meanA, meanB] = [meanA + acrossA[v] / count, meanB + acrossB[v] / count];
  let [spreadAA, spreadAB, spreadBB] = [0, 0, 0];
  for (let v = 0; v < count; v++) {
    const [a, b] = [acrossA[v] - meanA, acrossB[v] - meanB];
    [spreadAA, spreadAB, spreadBB] = [spreadAA + a * a, spreadAB + a * b, spreadBB + b * b];
  }
  const turn = Math.atan2(2 * spreadAB, spreadAA - spreadBB) / 2;
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const broad = spreadAA * cos * cos + 2 * spreadAB * cos * sin + spreadBB * sin * sin;
  const thin = spreadAA * sin * sin - 2 * spreadAB * cos * sin + spreadBB * cos * cos;
  const stretch = Math.min(40, Math.sqrt(broad / Math.max(thin, 1e-9)));
  for (let v = 0; v < count; v++) {
    const [a, b] = [acrossA[v] - meanA, acrossB[v] - meanB];
    acrossA[v] = a * cos + b * sin;
    acrossB[v] = (b * cos - a * sin) * stretch;
  }

  const thickness = (end - start) / SLABS || 1;
  /** The slab a point along the axis is in, and how far toward the next one's middle it is. */
  const slabAt = (t: number): [slab: number, toNext: number] => {
    const f = Math.min(SLABS - 1, Math.max(0, (t - start) / thickness - 0.5));
    const slab = Math.min(SLABS - 2, Math.floor(f));
    return [slab, f - slab];
  };

  // The triangles, as their area and middle.
  const triangles = indices.length / 3;
  const area = new Float32Array(triangles);
  const midAlong = new Float32Array(triangles);
  const midA = new Float32Array(triangles);
  const midB = new Float32Array(triangles);
  const [ab, ac] = [new THREE.Vector3(), new THREE.Vector3()];
  for (let t = 0; t < triangles; t++) {
    const [a, b, c] = [indices[t * 3], indices[t * 3 + 1], indices[t * 3 + 2]];
    ab.set(positions[b * 3] - positions[a * 3], positions[b * 3 + 1] - positions[a * 3 + 1], positions[b * 3 + 2] - positions[a * 3 + 2]);
    ac.set(positions[c * 3] - positions[a * 3], positions[c * 3 + 1] - positions[a * 3 + 1], positions[c * 3 + 2] - positions[a * 3 + 2]);
    area[t] = ab.cross(ac).length() / 2;
    midAlong[t] = (along[a] + along[b] + along[c]) / 3;
    midA[t] = (acrossA[a] + acrossA[b] + acrossA[c]) / 3;
    midB[t] = (acrossB[a] + acrossB[b] + acrossB[c]) / 3;
  }

  // The middle of each slab's surface, which the angles around it are measured from, so they
  // follow a muscle that bends.
  const slabArea = new Float64Array(SLABS);
  const centreA = new Float64Array(SLABS);
  const centreB = new Float64Array(SLABS);
  for (let t = 0; t < triangles; t++) {
    const [slab, toNext] = slabAt(midAlong[t]);
    for (const [k, share] of [
      [slab, 1 - toNext],
      [slab + 1, toNext],
    ]) {
      slabArea[k] += area[t] * share;
      centreA[k] += midA[t] * area[t] * share;
      centreB[k] += midB[t] * area[t] * share;
    }
  }
  const filled = [...slabArea.keys()].filter((k) => slabArea[k] > 0);
  if (filled.length === 0) return { ring: new Float32Array(count * 2).fill(Math.SQRT1_2), girth: 0 };
  for (const k of filled) {
    centreA[k] /= slabArea[k];
    centreB[k] /= slabArea[k];
  }
  // An empty slab (a gap between a mesh's parts) takes the nearest one's.
  for (let k = 0; k < SLABS; k++) {
    if (slabArea[k] > 0) continue;
    const nearest = filled.reduce((best, f) => (Math.abs(f - k) < Math.abs(best - k) ? f : best));
    centreA[k] = centreA[nearest];
    centreB[k] = centreB[nearest];
  }
  for (const centre of [centreA, centreB]) {
    for (let pass = 0; pass < 2; pass++) {
      const old = centre.slice();
      for (let k = 0; k < SLABS; k++) centre[k] = (old[Math.max(0, k - 1)] + old[k] * 2 + old[Math.min(SLABS - 1, k + 1)]) / 4;
    }
  }
  /** The direction of a point from its slab's middle, in sectors from 0 to SECTORS. */
  const sectorAt = (slab: number, toNext: number, a: number, b: number) => {
    const fromA = a - (centreA[slab] + (centreA[slab + 1] - centreA[slab]) * toNext);
    const fromB = b - (centreB[slab] + (centreB[slab + 1] - centreB[slab]) * toNext);
    return ((Math.atan2(fromB, fromA) + Math.PI) / (Math.PI * 2)) * SECTORS;
  };

  // How much of each slab's surface lies in each direction: its outline, sector by sector.
  const outline = Array.from({ length: SLABS }, () => new Float64Array(SECTORS));
  for (let t = 0; t < triangles; t++) {
    const [slab, toNext] = slabAt(midAlong[t]);
    const at = sectorAt(slab, toNext, midA[t], midB[t]) - 0.5;
    const sector = Math.floor(at);
    const toNextSector = at - sector;
    for (const [k, share] of [
      [slab, 1 - toNext],
      [slab + 1, toNext],
    ]) {
      outline[k][(sector + SECTORS) % SECTORS] += area[t] * share * (1 - toNextSector);
      outline[k][(sector + 1 + SECTORS) % SECTORS] += area[t] * share * toNextSector;
    }
  }
  for (let k = 0; k < SLABS; k++) {
    if (slabArea[k] <= 0) outline[k].set(outline[filled.reduce((best, f) => (Math.abs(f - k) < Math.abs(best - k) ? f : best))]);
  }
  // Each slab's outline as shares of the whole, then evened out: well along the muscle, as a
  // fibre is a smooth line and any difference from one slab to the next shows as a kink in it; a
  // little around it; and never quite empty in any direction, so the place around always moves on
  // with the angle.
  let evened = outline.map((row) => {
    const total = row.reduce((sum, value) => sum + value, 0);
    return row.map((value) => value / total);
  });
  for (let pass = 0; pass < 4; pass++) {
    evened = evened.map((row, k) => {
      const [last, next] = [evened[Math.max(0, k - 1)], evened[Math.min(SLABS - 1, k + 1)]];
      return row.map((value, s) => (last[s] + value * 2 + next[s]) / 4);
    });
  }
  evened = evened.map((row) =>
    row.map((value, s) => (row[(s + SECTORS - 1) % SECTORS] + value * 2 + row[(s + 1) % SECTORS]) / 4 + 0.04 / SECTORS),
  );
  /** In each slab, the share of the outline that comes before each sector. */
  const shareBefore = evened.map((row) => {
    const total = row.reduce((sum, value) => sum + value, 0);
    const shares = new Float64Array(SECTORS + 1);
    for (let s = 0; s < SECTORS; s++) shares[s + 1] = shares[s] + row[s] / total;
    return shares;
  });
  const placeIn = (slab: number, at: number) => {
    const sector = Math.min(SECTORS - 1, Math.floor(at));
    return shareBefore[slab][sector] + (shareBefore[slab][sector + 1] - shareBefore[slab][sector]) * (at - sector);
  };

  const ring = new Float32Array(count * 2);
  for (let v = 0; v < count; v++) {
    const [slab, toNext] = slabAt(along[v]);
    const at = sectorAt(slab, toNext, acrossA[v], acrossB[v]);
    const place = placeIn(slab, at) * (1 - toNext) + placeIn(slab + 1, at) * toNext;
    ring[v * 2] = Math.cos(place * Math.PI * 2);
    ring[v * 2 + 1] = Math.sin(place * Math.PI * 2);
  }

  // The girth: a slab's surface over its thickness is its outline's length; the middle slabs',
  // as the ends are closed over and count too much.
  const middle = filled.filter((k) => k >= SLABS * 0.2 && k < SLABS * 0.8);
  const measured = middle.length ? middle : filled;
  const girth = measured.reduce((sum, k) => sum + slabArea[k] / thickness, 0) / measured.length;
  return { ring, girth };
}
