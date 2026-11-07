// A woman's body for the body model. Z-Anatomy's body (from BodyParts3D) is a man's, so the build
// makes the female organs and the skin of the female genitals, and the app shows them in place of
// the male ones when the sex picked in the settings is female (see SexedNode in
// src/components/anatomy/parts.ts).
//
// They're drawn, not scanned: typical adult sizes, placed from the bladder. As in a real pelvis the
// vagina runs up behind the bladder, in front of the rectum, to the cervix; the uterus leans forward
// from there over the top of the bladder; the tubes reach out from its top corners to the ovaries on
// the side walls. A woman's bladder is flatter from front to back than a man's, which leaves the
// vagina room, so the build makes her one from his (femaleBladder), and the organs around the female
// ones are pushed aside in her body's copies of them, the way organs press into each other (see
// FEMALE_FIRMNESS and scripts/lib/overlaps.ts), so nothing cuts through anything.
//
// Everything is in Z-Anatomy's units (centimeters), with x toward the body's left, y up and z forward.

import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import type { ModelNodeName } from '../../src/components/anatomy/parts.ts';
import { bean, tube, type Geometry } from './lymphatics.ts';

/**
 * The skin of her crotch. The source's skin is made of regions, each a closed shell, and the male
 * genitals' region lies over a gap between the thighs that nothing else covers, from the pubic bone
 * down to the perineum, so without it the crotch is open. The gap is closed from `inside`, a point in
 * the pelvis just above it: rays go out from there in every direction below it; those that meet the
 * skin around the gap (the thighs, the perineum, the pubis) close by give its edge, and over those
 * that escape through it the distance out is filled in smoothly from that edge (a membrane, like a
 * soap film), so the skin carries on across the gap. Below the perineum (`floor`, a height) the
 * thighs meet in a narrow slit; the skin there isn't the crotch's, so the film spans the slit rather
 * than sagging into it. The result faces outward, overlapping the skin around it by a row so no
 * crack shows.
 */
export function femaleCrotchSkin(skin: Geometry, inside: Vec, floor: number): Geometry {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(skin.positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(skin.indices, 1));
  const bvh = new MeshBVH(geometry);
  const ray = new THREE.Ray();
  /** Rays that meet skin farther than this didn't meet the crotch: down the slit between the thighs they slip through to the legs. */
  const NEAR = 10;
  /** How far either side of the middle the slit between the thighs reaches. */
  const SLIT = 2.5;
  // Directions around the body's sideways axis: θ from the left (+x) across to the right, φ around
  // the middle plane, from forward (0) down (90°) to the back (180°); 1.5° apart.
  const STEP = THREE.MathUtils.degToRad(1.5);
  const thetas = Array.from({ length: Math.round(Math.PI / STEP) - 1 }, (_, i) => (i + 1) * STEP);
  const phis = Array.from({ length: Math.round((Math.PI * 1.25) / STEP) + 1 }, (_, j) => -Math.PI * 0.25 + j * STEP);
  const direction = (theta: number, phi: number) =>
    new THREE.Vector3(Math.cos(theta), -Math.sin(theta) * Math.sin(phi), Math.sin(theta) * Math.cos(phi));
  // Distance out along each direction to the skin; Infinity where the ray escapes.
  const hits = thetas.map((theta) =>
    phis.map((phi) => {
      ray.set(inside, direction(theta, phi));
      return bvh.raycastFirst(ray, THREE.DoubleSide);
    }),
  );
  const [rows, cols] = [thetas.length, phis.length];
  /** Down in the slit between the thighs, below the perineum. */
  const slit = (hit: THREE.Intersection) => hit.point.y < floor && Math.abs(hit.point.x) < SLIT;
  // The gap: the directions that escape, and those into the slit, which the film closes over.
  const open = hits.map((row) => row.map((hit) => !hit || slit(hit)));
  // Its edge: where the skin around is the crotch's, how far out it is; where it isn't (far, or in
  // the slit below the perineum), how far out the perineum's height is, so the film stays level there.
  const r = hits.map((row, i) =>
    row.map((hit, j) => {
      if (open[i][j]) return 0;
      if (hit!.distance < NEAR) return hit!.distance;
      const down = -direction(thetas[i], phis[j]).y;
      return down > 0.05 ? Math.min(NEAR, (inside.y - floor) / down) : NEAR;
    }),
  );
  // The gap mustn't reach the edge of the directions looked at, or it isn't closed in.
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (open[i][j] && (i === 0 || j === 0 || i === rows - 1 || j === cols - 1)) {
        throw new Error('The gap in the crotch skin reaches past the directions looked at; move the point inside it.');
      }
    }
  }
  // The membrane: each open direction's distance is the average of its neighbours', many times over.
  let start = 0;
  let count = 0;
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) if (!open[i][j]) [start, count] = [start + r[i][j], count + 1];
  for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) if (open[i][j]) r[i][j] = start / count;
  for (let pass = 0; pass < 4000; pass++) {
    for (let i = 1; i < rows - 1; i++) {
      for (let j = 1; j < cols - 1; j++) {
        if (open[i][j]) r[i][j] = (r[i - 1][j] + r[i + 1][j] + r[i][j - 1] + r[i][j + 1]) / 4;
      }
    }
  }
  // The open directions and a row of the skin's around them, as a grid of quads.
  const used = (i: number, j: number) => {
    for (let a = Math.max(0, i - 1); a <= Math.min(rows - 1, i + 1); a++) {
      for (let b = Math.max(0, j - 1); b <= Math.min(cols - 1, j + 1); b++) if (open[a][b]) return true;
    }
    return false;
  };
  const positions: number[] = [];
  const index = new Map<number, number>();
  const vertex = (i: number, j: number) => {
    const key = i * cols + j;
    if (!index.has(key)) {
      index.set(key, positions.length / 3);
      positions.push(...inside.clone().addScaledVector(direction(thetas[i], phis[j]), r[i][j]).toArray());
    }
    return index.get(key)!;
  };
  const indices: number[] = [];
  for (let i = 0; i < rows - 1; i++) {
    for (let j = 0; j < cols - 1; j++) {
      if (![used(i, j), used(i + 1, j), used(i, j + 1), used(i + 1, j + 1)].every(Boolean)) continue;
      const [a, b, c, d] = [vertex(i, j), vertex(i + 1, j), vertex(i + 1, j + 1), vertex(i, j + 1)];
      indices.push(a, b, c, a, c, d);
    }
  }
  // Wound to face away from the inside point, outward.
  const p = (v: number) => new THREE.Vector3(positions[v * 3], positions[v * 3 + 1], positions[v * 3 + 2]);
  const [a, b, c] = [p(indices[0]), p(indices[1]), p(indices[2])];
  const normal = new THREE.Vector3().crossVectors(b.clone().sub(a), c.clone().sub(a));
  if (normal.dot(a.clone().sub(inside)) < 0) {
    for (let t = 0; t < indices.length; t += 3) [indices[t + 1], indices[t + 2]] = [indices[t + 2], indices[t + 1]];
  }
  return { positions: Float32Array.from(positions), indices: Uint32Array.from(indices) };
}

type Vec = THREE.Vector3;

const smoothstep = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** How much flatter from front to back a woman's bladder is: kept against the pubic bone, its back comes forward. */
const BLADDER_DEPTH = 0.78;
/** ...and a little wider. */
const BLADDER_WIDTH = 1.08;

/** Her bladder from his: flatter from front to back, against the pubic bone, and a little wider. */
export function femaleBladder(positions: Float32Array, bladder: THREE.Box3): Float32Array {
  const out = positions.slice();
  const middle = (bladder.min.x + bladder.max.x) / 2;
  for (let i = 0; i < out.length; i += 3) {
    out[i] = middle + (out[i] - middle) * BLADDER_WIDTH;
    out[i + 2] = bladder.max.z - (bladder.max.z - out[i + 2]) * BLADDER_DEPTH;
  }
  return out;
}

/**
 * How firmly each part holds its shape in the woman's body, where the female organs meet the ones
 * around them: of two that overlap, the softer gives way (scripts/lib/overlaps.ts). The uterus and
 * vagina are muscular and push the bowel and bladder aside, the bladder resting on the vagina as it
 * does; the ovaries and tubes are soft and give way to the vessels on the pelvic wall.
 */
export const FEMALE_FIRMNESS: Partial<Record<ModelNodeName, number>> = {
  'organ-uterus': 6,
  'organ-vagina': 6,
  'organ-ovaries': 2.5,
  'organ-fallopian_tubes': 2.5,
  'organ-iliac_arteries': 4,
  'organ-iliac_veins': 3,
  'organ-ureters': 2,
  'organ-urinary_bladder': 2,
  'organ-sigmoid_colon': 1,
  'organ-descending_colon': 1,
  'organ-ascending_colon': 1,
  'organ-small_intestine': 1,
  'organ-appendix': 1,
};

/**
 * A closed surface around a smooth curve through `points`, with an oval cross-section: `width(u)`
 * across the body (along x) and `depth(u)` the other way, where u runs from 0 at the first point to
 * 1 at the last. Both should reach 0 at the ends, which become poles. The curve never runs sideways.
 */
function lathe(points: Vec[], width: (u: number) => number, depth: (u: number) => number, rings: number, sides: number): Geometry {
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  const across = new THREE.Vector3(1, 0, 0);
  const positions: number[] = [...curve.getPointAt(0).toArray()];
  for (let k = 1; k < rings; k++) {
    const u = k / rings;
    const center = curve.getPointAt(u);
    const tangent = curve.getTangentAt(u);
    const normal = across.clone().sub(tangent.clone().multiplyScalar(tangent.x)).normalize();
    const binormal = new THREE.Vector3().crossVectors(tangent, normal);
    const [w, d] = [width(u), depth(u)];
    for (let s = 0; s < sides; s++) {
      const angle = (s / sides) * Math.PI * 2;
      const p = center
        .clone()
        .addScaledVector(normal, w * Math.cos(angle))
        .addScaledVector(binormal, d * Math.sin(angle));
      positions.push(p.x, p.y, p.z);
    }
  }
  positions.push(...curve.getPointAt(1).toArray());
  const last = positions.length / 3 - 1;
  const at = (k: number, s: number) => 1 + (k - 1) * sides + (s % sides);
  const indices: number[] = [];
  for (let s = 0; s < sides; s++) {
    indices.push(0, at(1, s + 1), at(1, s));
    indices.push(last, at(rings - 1, s), at(rings - 1, s + 1));
    for (let k = 1; k < rings - 1; k++) {
      indices.push(at(k, s), at(k + 1, s + 1), at(k + 1, s));
      indices.push(at(k, s), at(k, s + 1), at(k + 1, s + 1));
    }
  }
  return { positions: Float32Array.from(positions), indices: Uint32Array.from(indices) };
}

/** Rounds a profile off to a pole over the first `bottom` and the last `top` of its length. */
const rounded = (u: number, bottom: number, top: number) =>
  u < bottom ? Math.sqrt(1 - ((bottom - u) / bottom) ** 2) : u > 1 - top ? Math.sqrt(Math.max(0, 1 - ((u - (1 - top)) / top) ** 2)) : 1;

/**
 * The uterus: a pear about 7 cm long, 4.5 wide and 2.5 thick, tipped forward over the bladder
 * (anteverted), with the narrow cervix at the bottom and the broad, domed fundus at the top.
 */
function uterus(cervix: Vec, fundus: Vec): Geometry {
  const body = (u: number) => smoothstep(0.28, 0.62, u);
  return lathe(
    [cervix, fundus],
    (u) => (1.1 + 1.15 * body(u)) * rounded(u, 0.05, 0.3),
    (u) => (0.95 + 0.3 * body(u)) * rounded(u, 0.05, 0.3),
    32,
    24,
  );
}

/**
 * The vagina: a muscular canal about 8 cm long, flat from front to back as it is at rest, from its
 * opening up and back to the vault around the cervix, which bulges into its top.
 */
function vagina(opening: Vec, vault: Vec): Geometry {
  // Bowed a little toward the back, like the curve of the sacrum behind it.
  const middle = opening.clone().lerp(vault, 0.5).add(new THREE.Vector3(0, 0, -0.35));
  return lathe(
    [opening, middle, vault],
    (u) => (0.9 + 0.45 * smoothstep(0, 0.5, u)) * rounded(u, 0.04, 0.12),
    (u) => (0.5 + 0.15 * smoothstep(0.5, 1, u)) * rounded(u, 0.04, 0.12),
    30,
    20,
  );
}

/** An ovary: an almond about 3 cm long, upright and flat from side to side, its top leaning out. */
function ovary(center: Vec, side: 1 | -1): Geometry {
  // The bean's long axis to up, its middle one to forward, its short one across the body.
  const upright = new THREE.Quaternion().setFromRotationMatrix(
    new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0)),
  );
  const lean = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), -0.35 * side);
  return bean(center, { size: [1.5, 0.95, 0.7], dent: 0, bend: 0.05, rotation: lean.multiply(upright) }, 18, 12);
}

/**
 * A fallopian tube, about 10 cm, from the top corner of the uterus out over the ovary and down
 * behind it, widening from its narrow isthmus to the funnel whose fringes take up the egg.
 */
function fallopianTube(corner: Vec, ovaryCenter: Vec, side: 1 | -1): Geometry {
  const at = (x: number, y: number, z: number) => new THREE.Vector3(ovaryCenter.x + x * side, ovaryCenter.y + y, ovaryCenter.z + z);
  const points = [corner, at(-1.6, 0.9, 1.6), at(-0.2, 1.7, 1.1), at(1.3, 1.5, 0.2), at(1.6, 0.3, -0.6), at(1.0, -0.6, -0.9)];
  const radius = (u: number) => 0.2 + 0.18 * smoothstep(0.15, 0.6, u) + 0.3 * smoothstep(0.8, 1, u);
  return tube(points, radius, 12, 0.25)!;
}

/**
 * The uterus, vagina, ovaries and fallopian tubes, placed from his bladder's bounds and the
 * opening of the vagina on her skin.
 */
export function femaleOrgans(
  bladder: THREE.Box3,
  opening: Vec,
): Record<'organ-uterus' | 'organ-vagina' | 'organ-ovaries' | 'organ-fallopian_tubes', Geometry[]> {
  // Her bladder's back (see femaleBladder); the cervix sits just behind its upper part.
  const back = bladder.max.z - (bladder.max.z - bladder.min.z) * BLADDER_DEPTH;
  const cervix = new THREE.Vector3(0, bladder.max.y - 1.5, back - 0.5);
  // The uterus leans forward from there over the top of the bladder.
  const fundus = cervix.clone().add(new THREE.Vector3(0, 0.7, 0.72).normalize().multiplyScalar(7));
  // The vault of the vagina wraps the bottom of the cervix.
  const vault = cervix.clone().add(cervix.clone().sub(opening).normalize().multiplyScalar(0.7));
  const ovaries = ([1, -1] as const).map((side) => ({ side, center: new THREE.Vector3(4.5 * side, bladder.max.y + 2.4, cervix.z + 2) }));
  // Where each tube leaves the uterus: the top corners, below the dome of the fundus.
  const corner = (side: 1 | -1) => cervix.clone().lerp(fundus, 0.8).add(new THREE.Vector3(1.9 * side, 0, 0));
  return {
    'organ-uterus': [uterus(cervix, fundus)],
    'organ-vagina': [vagina(opening, vault)],
    'organ-ovaries': ovaries.map(({ side, center }) => ovary(center, side)),
    'organ-fallopian_tubes': ovaries.map(({ side, center }) => fallopianTube(corner(side), center, side)),
  };
}
