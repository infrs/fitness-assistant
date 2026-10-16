// The lymphatic system for the body model. Z-Anatomy draws each lymph node as a 4 mm bead, the
// tonsils too, and has no lymphatic vessels at all, so the build makes them:
//
// - Each bead becomes a bean-shaped node with a dent where its vessels leave (the hilum), in a
//   size and direction of its own; the tonsils become almonds.
// - Fine vessels join the nodes of each cluster and chain, to their nearest neighbours.
// - Vessels run up the arms and legs beside the large veins, as the real ones do, into the nodes
//   of the elbow, armpit, knee and groin.
// - The thoracic duct runs from the cisterna chyli, in front of the upper lumbar spine, up in front
//   of the spine and over to the left venous angle in the neck, where lymph drains into the blood;
//   a short right lymphatic duct ends at the right venous angle.
//
// The routes follow the body's own vertebrae and veins, so they sit where they should, but they're
// drawn, not scanned: close to the real anatomy, not a copy of one body's.
//
// Everything is in Z-Anatomy's units (centimeters), with x toward the body's left, y up and z forward.

import * as THREE from 'three';

type Vec = THREE.Vector3;

export interface Geometry {
  positions: Float32Array;
  indices: Uint32Array;
}

/** Random numbers that are the same on every build, from a text. */
export function seeded(text: string): () => number {
  let h = 1779033703 ^ text.length;
  for (let i = 0; i < text.length; i++) {
    h = Math.imul(h ^ text.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let state = h >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** The separate blobs in a mesh (Z-Anatomy puts several nodes in one mesh), as center and radius. */
export function blobs(positions: Float32Array, indices: Uint32Array): { center: Vec; radius: number }[] {
  const count = positions.length / 3;
  const parent = Int32Array.from({ length: count }, (_, i) => i);
  const find = (i: number): number => {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  };
  for (let t = 0; t < indices.length; t += 3) {
    const a = find(indices[t]);
    for (const k of [1, 2]) {
      const b = find(indices[t + k]);
      if (b !== a) parent[b] = a;
    }
  }
  const groups = new Map<number, number[]>();
  for (let t = 0; t < indices.length; t++) {
    const root = find(indices[t]);
    const list = groups.get(root) ?? [];
    list.push(indices[t]);
    groups.set(root, list);
  }
  return [...groups.values()].map((list) => {
    const unique = [...new Set(list)];
    const center = new THREE.Vector3();
    for (const v of unique) center.add(new THREE.Vector3(positions[v * 3], positions[v * 3 + 1], positions[v * 3 + 2]));
    center.divideScalar(unique.length);
    let radius = 0;
    for (const v of unique) radius += center.distanceTo(new THREE.Vector3(positions[v * 3], positions[v * 3 + 1], positions[v * 3 + 2]));
    return { center, radius: radius / unique.length };
  });
}

interface BeanShape {
  /** Half-lengths along the long, middle and short axes. */
  size: [number, number, number];
  /** How deep the dent on one long side is, 0 to 1. */
  dent: number;
  /** How far the ends curve toward the dent, as a share of the middle half-length. */
  bend: number;
  rotation: THREE.Quaternion;
}

/** A closed, smooth bean (or, with no dent or bend, an almond) around a center. */
export function bean(center: Vec, shape: BeanShape, segments = 8, rings = 6): Geometry {
  const [a, b, c] = shape.size;
  const positions: number[] = [];
  const point = new THREE.Vector3();
  const add = (theta: number, phi: number) => {
    const sin = Math.sin(theta);
    const cos = Math.cos(theta);
    let y = b * sin * Math.cos(phi);
    // The hilum: a dent in the middle of the +y side.
    const dent = shape.dent * Math.exp(-(((theta - Math.PI / 2) / 0.55) ** 2)) * Math.max(0, Math.cos(phi)) ** 3;
    y *= 1 - dent;
    // The ends curve toward the dent, which makes that side hollow.
    y += shape.bend * b * cos * cos;
    point.set(a * cos, y, c * sin * Math.sin(phi)).applyQuaternion(shape.rotation).add(center);
    positions.push(point.x, point.y, point.z);
  };
  add(0, 0);
  for (let j = 1; j < rings; j++) for (let i = 0; i < segments; i++) add((j / rings) * Math.PI, (i / segments) * Math.PI * 2);
  add(Math.PI, 0);
  const last = positions.length / 3 - 1;
  const ring = (j: number, i: number) => 1 + (j - 1) * segments + (i % segments);
  const indices: number[] = [];
  for (let i = 0; i < segments; i++) {
    indices.push(0, ring(1, i + 1), ring(1, i));
    indices.push(last, ring(rings - 1, i), ring(rings - 1, i + 1));
    for (let j = 1; j < rings - 1; j++) {
      indices.push(ring(j, i), ring(j, i + 1), ring(j + 1, i + 1));
      indices.push(ring(j, i), ring(j + 1, i + 1), ring(j + 1, i));
    }
  }
  return { positions: Float32Array.from(positions), indices: Uint32Array.from(indices) };
}

/** A lymph node in place of one of Z-Anatomy's beads: a bean of its own size, turned its own way. */
export function lymphNode(center: Vec, radius: number, random: () => number): Geometry {
  // A little larger than the beads: most nodes are half a centimetre to a centimetre long.
  const scale = radius * (1.15 + random() * 0.6);
  const rotation = new THREE.Quaternion().setFromEuler(
    new THREE.Euler(random() * Math.PI * 2, random() * Math.PI * 2, random() * Math.PI * 2),
  );
  return bean(center, { size: [scale * 1.45, scale * 0.95, scale * 0.7], dent: 0.4, bend: 0.22, rotation });
}

/** A palatine tonsil in place of Z-Anatomy's bead: an almond, upright, flat from side to side. */
export function tonsil(center: Vec, radius: number): Geometry {
  const rotation = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 0, 1), Math.PI / 2);
  return bean(center, { size: [radius * 1.55, radius * 0.6, radius * 1.0], dent: 0, bend: 0, rotation }, 12, 8);
}

/**
 * A tube along a smooth curve through `points`, `step` long between rings of `sides` vertices,
 * with closed ends. `radius` gets how far along the tube a ring is, from 0 to 1.
 */
export function tube(points: Vec[], radius: (along: number) => number, sides: number, step: number): Geometry | null {
  if (points.length < 2) return null;
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  const length = curve.getLength();
  if (length < 0.05) return null;
  const count = Math.max(2, Math.ceil(length / step)) + 1;
  const positions: number[] = [];
  const indices: number[] = [];
  // Rings keep their orientation from one to the next (parallel transport), so the tube never twists.
  let tangent = curve.getTangentAt(0);
  let normal = new THREE.Vector3(1, 0, 0);
  if (Math.abs(normal.dot(tangent)) > 0.9) normal.set(0, 1, 0);
  normal.sub(tangent.clone().multiplyScalar(normal.dot(tangent))).normalize();
  const turn = new THREE.Quaternion();
  for (let k = 0; k < count; k++) {
    const u = k / (count - 1);
    const center = curve.getPointAt(u);
    const next = curve.getTangentAt(u);
    turn.setFromUnitVectors(tangent, next);
    normal.applyQuaternion(turn);
    tangent = next;
    const binormal = new THREE.Vector3().crossVectors(tangent, normal);
    const r = radius(u);
    for (let s = 0; s < sides; s++) {
      const angle = (s / sides) * Math.PI * 2;
      positions.push(
        center.x + r * (Math.cos(angle) * normal.x + Math.sin(angle) * binormal.x),
        center.y + r * (Math.cos(angle) * normal.y + Math.sin(angle) * binormal.y),
        center.z + r * (Math.cos(angle) * normal.z + Math.sin(angle) * binormal.z),
      );
    }
  }
  const at = (k: number, s: number) => k * sides + (s % sides);
  for (let k = 0; k < count - 1; k++) {
    for (let s = 0; s < sides; s++) {
      indices.push(at(k, s), at(k + 1, s + 1), at(k + 1, s));
      indices.push(at(k, s), at(k, s + 1), at(k + 1, s + 1));
    }
  }
  // Closed ends, so nothing looks hollow up close.
  for (const [k, outward] of [
    [0, false],
    [count - 1, true],
  ] as const) {
    const end = curve.getPointAt(k === 0 ? 0 : 1);
    const middle = positions.length / 3;
    positions.push(end.x, end.y, end.z);
    for (let s = 0; s < sides; s++) {
      if (outward) indices.push(middle, at(k, s), at(k, s + 1));
      else indices.push(middle, at(k, s + 1), at(k, s));
    }
  }
  return { positions: Float32Array.from(positions), indices: Uint32Array.from(indices) };
}

/**
 * The line along the middle of a long, mostly upright tube like a vein of the leg, bottom to top:
 * the middle of its vertices in each slice of height. Slices where it runs sideways (wider than
 * `maxSpread`) are left out.
 */
export function centreline(positions: Float32Array, slice = 2, maxSpread = 2.5): Vec[] {
  const slices = new Map<number, Vec[]>();
  for (let i = 0; i < positions.length; i += 3) {
    const key = Math.floor(positions[i + 1] / slice);
    const list = slices.get(key) ?? [];
    list.push(new THREE.Vector3(positions[i], positions[i + 1], positions[i + 2]));
    slices.set(key, list);
  }
  const points: Vec[] = [];
  for (const key of [...slices.keys()].sort((p, q) => p - q)) {
    const list = slices.get(key)!;
    if (list.length < 6) continue;
    const middle = list.reduce((sum, p) => sum.add(p), new THREE.Vector3()).divideScalar(list.length);
    const spread = Math.max(...list.map((p) => Math.hypot(p.x - middle.x, p.z - middle.z)));
    if (spread <= maxSpread) points.push(middle);
  }
  // Smooth out the slicing.
  return points.map((p, i) => {
    const around = points.slice(Math.max(0, i - 1), i + 2);
    return around.reduce((sum, q) => sum.add(q), new THREE.Vector3()).divideScalar(around.length);
  });
}

export interface LymphNodePoint {
  center: Vec;
  radius: number;
}

export interface LymphaticsInput {
  nodes: LymphNodePoint[];
  /** Centrelines of the veins the limbs' lymphatics run beside, bottom to top, with how many to run beside each. */
  veins: { line: Vec[]; vessels: number; name: string }[];
  /** Vertices of the vertebrae, by part of the spine. */
  spine: { cervical: Float32Array; thoracic: Float32Array; lumbar: Float32Array };
  /** Where each internal jugular vein meets the subclavian vein. */
  venousAngles: { left: Vec; right: Vec };
}

/** Radius of the fine lymphatic vessels, in cm. Real ones are about a millimetre across. */
const FINE = 0.065;
/** Nodes farther apart than this aren't joined directly. */
const LONGEST_LINK = 7;

/** The lymphatic vessels: one tube per vessel. */
export function lymphatics({ nodes, veins, spine, venousAngles }: LymphaticsInput): { tubes: Geometry[]; report: string } {
  const tubes: Geometry[] = [];
  const random = seeded('lymphatics');
  let length = 0;
  const addTube = (points: Vec[], radius: (u: number) => number, sides: number, step: number) => {
    const geometry = tube(points, radius, sides, step);
    if (!geometry) return;
    tubes.push(geometry);
    for (let i = 1; i < points.length; i++) length += points[i].distanceTo(points[i - 1]);
  };

  // --- Between the nodes: each to its nearest neighbours (a minimum spanning tree), on one side
  // of the body, and not across long gaps.
  const n = nodes.length;
  const inTree = new Uint8Array(n);
  const best = new Float64Array(n).fill(Infinity);
  const from = new Int32Array(n).fill(-1);
  best[0] = 0;
  let links = 0;
  for (let round = 0; round < n; round++) {
    let next = -1;
    for (let i = 0; i < n; i++) if (!inTree[i] && (next === -1 || best[i] < best[next])) next = i;
    inTree[next] = 1;
    const p = nodes[next].center;
    if (from[next] !== -1) {
      const q = nodes[from[next]].center;
      const across = p.x * q.x < 0 && Math.min(Math.abs(p.x), Math.abs(q.x)) > 1.5;
      if (!across && p.distanceTo(q) <= LONGEST_LINK) {
        // A gentle bow, so the links don't look ruled.
        const middle = p.clone().lerp(q, 0.5);
        const side = new THREE.Vector3(random() - 0.5, random() - 0.5, random() - 0.5).normalize();
        middle.addScaledVector(side, p.distanceTo(q) * 0.12);
        addTube([p, middle, q], () => FINE, 5, 0.45);
        links++;
      }
    }
    for (let i = 0; i < n; i++) {
      if (inTree[i]) continue;
      const d = nodes[i].center.distanceTo(p);
      if (d < best[i]) {
        best[i] = d;
        from[i] = next;
      }
    }
  }

  // --- Up the limbs, beside the veins, winding a little, into the nearest node at the top.
  const nearestNode = (point: Vec, within: number) => {
    let found: Vec | null = null;
    let distance = within;
    for (const node of nodes) {
      const d = node.center.distanceTo(point);
      if (d < distance) {
        distance = d;
        found = node.center;
      }
    }
    return found;
  };
  const sideways = new THREE.Vector3();
  let limbVessels = 0;
  for (const { line, vessels } of veins) {
    if (line.length < 4) continue;
    for (let v = 0; v < vessels; v++) {
      const offset = (v - (vessels - 1) / 2) * 1.1 + (vessels === 1 ? 0.6 : 0);
      const phase = random() * Math.PI * 2;
      const points = line.map((p, i) => {
        const before = line[Math.max(0, i - 1)];
        const after = line[Math.min(line.length - 1, i + 1)];
        const along = after.clone().sub(before).normalize();
        sideways.crossVectors(along, new THREE.Vector3(0, 0, 1)).normalize();
        const wander = Math.sin(p.y / 4.5 + phase) * 0.35;
        return p.clone().addScaledVector(sideways, offset + wander).add(new THREE.Vector3(0, 0, 0.25));
      });
      const top = nearestNode(points[points.length - 1], 12);
      if (top) points.push(top.clone());
      addTube(points, () => FINE * 1.1, 5, 0.6);
      limbVessels++;
    }
  }

  // --- The thoracic duct, in front of the spine.
  const range = (positions: Float32Array) => {
    let min = Infinity;
    let max = -Infinity;
    for (let i = 1; i < positions.length; i += 3) {
      min = Math.min(min, positions[i]);
      max = Math.max(max, positions[i]);
    }
    return { min, max, height: max - min };
  };
  const all = new Float32Array([...spine.cervical, ...spine.thoracic, ...spine.lumbar]);
  /** The front of the vertebral bodies at a height: the most forward bone near the midline. */
  const front = (y: number): number => {
    let z = -Infinity;
    for (let reach = 0.8; z === -Infinity && reach < 6; reach *= 2) {
      for (let i = 0; i < all.length; i += 3) {
        if (Math.abs(all[i]) < 1.2 && Math.abs(all[i + 1] - y) < reach) z = Math.max(z, all[i + 2]);
      }
    }
    return z;
  };
  const lumbar = range(spine.lumbar);
  const thoracic = range(spine.thoracic);
  const cervical = range(spine.cervical);
  const levelOf = (part: { max: number; height: number }, count: number, level: number) => part.max - ((level - 0.5) / count) * part.height;
  const cisternaBottom = levelOf(lumbar, 5, 2.3);
  const cisternaTop = levelOf(lumbar, 5, 0.8);
  const crossing = levelOf(thoracic, 12, 5);
  const c7 = levelOf(cervical, 7, 7);
  const ductPoints: Vec[] = [];
  for (let y = cisternaBottom; y <= c7; y += 1.5) {
    // Right of the aorta low down; it crosses to the left at about the fifth thoracic vertebra.
    const t = THREE.MathUtils.smoothstep(y, crossing - 3, crossing + 3);
    const x = THREE.MathUtils.lerp(-0.5, 1.2, t);
    ductPoints.push(new THREE.Vector3(x, y, front(y) + (y > thoracic.max ? 0.9 : 0.6)));
  }
  // Up and over the top of the lung, then down into the left venous angle.
  const angle = venousAngles.left;
  const lastPoint = ductPoints[ductPoints.length - 1];
  ductPoints.push(
    new THREE.Vector3(lastPoint.x + 1, Math.max(lastPoint.y, angle.y) + 2.5, (lastPoint.z + angle.z) / 2 + 0.5),
    angle.clone().add(new THREE.Vector3(0.6, 1.2, 0)),
    angle.clone(),
  );
  const ductLength = new THREE.CatmullRomCurve3(ductPoints).getLength();
  const cisternaShare = (cisternaTop - cisternaBottom) / ductLength;
  addTube(
    ductPoints,
    (u) => {
      // The cisterna chyli: a sac at the bottom, narrowing into the duct.
      const sac = 1 - THREE.MathUtils.smoothstep(u, cisternaShare * 0.6, cisternaShare * 1.4);
      // Valves every couple of centimetres make it beaded.
      const bead = Math.max(0, Math.cos(u * ductLength * Math.PI)) ** 8;
      return 0.2 + sac * 0.35 + bead * 0.06;
    },
    7,
    0.25,
  );

  // --- The right lymphatic duct, and the left neck's own trunk: from the nearest node into each venous angle.
  for (const [angleSide, sign] of [
    [venousAngles.right, -1],
    [venousAngles.left, 1],
  ] as const) {
    const sideNodes = nodes.filter((node) => Math.sign(node.center.x) === sign);
    let nearest: Vec | null = null;
    for (const node of sideNodes) {
      if (!nearest || node.center.distanceTo(angleSide) < nearest.distanceTo(angleSide)) nearest = node.center;
    }
    if (nearest && nearest.distanceTo(angleSide) < 8) {
      const middle = nearest.clone().lerp(angleSide, 0.5).add(new THREE.Vector3(0, 0.8, 0));
      addTube([nearest.clone(), middle, angleSide.clone()], () => 0.11, 6, 0.3);
    }
  }

  return {
    tubes,
    report: `${links} links between ${n} nodes, ${limbVessels} vessels up the limbs, the thoracic duct (${ductLength.toFixed(0)} cm); ${(length / 100).toFixed(1)} m of vessels`,
  };
}
