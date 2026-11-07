// The browser page for scripts/render-pose-3d.ts: gives the 3D body a skeleton, poses it and
// renders each picture. See that file.

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const statusLine = document.getElementById('status');
const say = (text) => {
  statusLine.textContent = text;
};
const setup = await (await fetch('/setup.json')).json();
const log = {};

// ---------------------------------------------------------------------------
// The muscles and bones, in world space (meters, feet on y = 0, facing +z, left side +x)

say('Loading the model…');
const gltf = await new GLTFLoader()
  .setMeshoptDecoder(MeshoptDecoder)
  .parseAsync(await (await fetch('/model.glb')).arrayBuffer(), '');
gltf.scene.updateMatrixWorld(true);
const boneNodes = new Set(setup.bones);
const parts = [];
gltf.scene.traverse((object) => {
  if (!object.isMesh) return;
  const muscle = object.name.startsWith('muscle-');
  if (!muscle && !boneNodes.has(object.name)) return;
  const source = object.geometry.getAttribute('position');
  const rest = new Float32Array(source.count * 3);
  const p = new THREE.Vector3();
  for (let i = 0; i < source.count; i++) {
    p.fromBufferAttribute(source, i).applyMatrix4(object.matrixWorld);
    rest[i * 3] = p.x;
    rest[i * 3 + 1] = p.y;
    rest[i * 3 + 2] = p.z;
  }
  const index = object.geometry.index ? Uint32Array.from(object.geometry.index.array) : null;
  parts.push({ name: object.name, muscle, rest, index, count: source.count });
});
log.parts = parts.length;
log.vertices = parts.reduce((n, part) => n + part.count, 0);

const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const mid = (a, b) => a.clone().add(b).multiplyScalar(0.5);
const smoothstep = (lo, hi, x) => {
  const t = Math.min(1, Math.max(0, (x - lo) / (hi - lo)));
  return t * t * (3 - 2 * t);
};

/** Every vertex of a bone, on one side (1 left, -1 right) or both (0). */
function pointsOf(bone, side) {
  const out = [];
  for (const part of parts) {
    if (part.name !== 'organ-' + bone) continue;
    for (let i = 0; i < part.count; i++) {
      const x = part.rest[i * 3];
      if (side === 0 || Math.sign(x) === side) out.push(new THREE.Vector3(x, part.rest[i * 3 + 1], part.rest[i * 3 + 2]));
    }
  }
  return out;
}
const mean = (points) => points.reduce((sum, p) => sum.add(p), new THREE.Vector3()).divideScalar(Math.max(points.length, 1));
function extent(points, axis) {
  let lo = Infinity;
  let hi = -Infinity;
  for (const p of points) {
    lo = Math.min(lo, p[axis]);
    hi = Math.max(hi, p[axis]);
  }
  return [lo, hi];
}
const topBand = (points, h) => {
  const hi = extent(points, 'y')[1];
  return points.filter((p) => p.y > hi - h);
};
const bottomBand = (points, h) => {
  const lo = extent(points, 'y')[0];
  return points.filter((p) => p.y < lo + h);
};
const most = (points, score) => points.reduce((best, p) => (score(p) > score(best) ? p : best));

/** A mesh's separate pieces (each bone of a merged node), with their middles. */
function islandsOf(part) {
  const parent = new Int32Array(part.count);
  for (let i = 0; i < part.count; i++) parent[i] = i;
  const find = (i) => {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]];
      i = parent[i];
    }
    return i;
  };
  const index = part.index;
  if (index) {
    for (let t = 0; t < index.length; t += 3) {
      const a = find(index[t]);
      const b = find(index[t + 1]);
      if (a !== b) parent[b] = a;
      const c = find(index[t + 2]);
      const root = find(a);
      if (c !== root) parent[c] = root;
    }
  }
  const groups = new Map();
  for (let i = 0; i < part.count; i++) {
    const root = find(i);
    let group = groups.get(root);
    if (!group) groups.set(root, (group = []));
    group.push(i);
  }
  return [...groups.values()].map((verts) => {
    const centroid = new THREE.Vector3();
    for (const i of verts) centroid.add(new THREE.Vector3(part.rest[i * 3], part.rest[i * 3 + 1], part.rest[i * 3 + 2]));
    return { verts, centroid: centroid.divideScalar(verts.length) };
  });
}

// ---------------------------------------------------------------------------
// The joints, from the bones

function sideJoints(side) {
  const femur = pointsOf('femur', side);
  const top = topBand(femur, 0.05).sort((a, b) => Math.abs(a.x) - Math.abs(b.x));
  const hip = mean(top.slice(0, Math.ceil(top.length * 0.45)));
  const tibia = pointsOf('tibia', side);
  const knee = mid(mean(bottomBand(femur, 0.03)), mean(topBand(tibia, 0.03)));
  const ankle = mid(mean(bottomBand(tibia, 0.02)), mean(bottomBand(pointsOf('fibula', side), 0.02)));
  const foot = pointsOf('foot_bones', side);
  const toe = most(foot, (p) => p.z);
  const heel = most(foot, (p) => -p.z);
  const humerus = pointsOf('humerus', side);
  const shoulder = mean(topBand(humerus, 0.04));
  const elbow = mean(bottomBand(humerus, 0.03));
  const wrist = mid(mean(bottomBand(pointsOf('radius', side), 0.015)), mean(bottomBand(pointsOf('ulna', side), 0.015)));
  const hand = pointsOf('hand_bones', side);
  const fingertip = most(hand, (p) => -p.y);
  const palmZ = mean(hand).z;
  return { hip, knee, ankle, toe, heel, shoulder, elbow, wrist, fingertip, palmZ };
}
const JOINTS = { L: sideJoints(1), R: sideJoints(-1) };

const vertebrae = (bone) =>
  parts
    .filter((p) => p.name === 'organ-' + bone)
    .flatMap(islandsOf)
    .filter((island) => island.verts.length > 60 && Math.abs(island.centroid.x) < 0.04)
    .map((island) => island.centroid)
    .sort((a, b) => a.y - b.y);
const lumbar = vertebrae('lumbar_vertebrae');
const thoracic = vertebrae('thoracic_vertebrae');
const cervical = vertebrae('cervical_vertebrae');
const sacrumTop = mean(topBand(pointsOf('sacrum_coccyx', 0), 0.02));
const SPINE = {
  hips: mid(JOINTS.L.hip, JOINTS.R.hip),
  L5S1: mid(lumbar[0], sacrumTop),
  T12L1: mid(lumbar[lumbar.length - 1], thoracic[0]),
  C7T1: mid(thoracic[thoracic.length - 1], cervical[0]),
  skullBase: cervical[cervical.length - 1].clone().add(new THREE.Vector3(0, 0.015, 0)),
};
SPINE.headTop = new THREE.Vector3(SPINE.skullBase.x, extent(pointsOf('skull', 0), 'y')[1], SPINE.skullBase.z);
log.joints = { spine: SPINE, L: JOINTS.L, R: JOINTS.R, vertebrae: { lumbar: lumbar.length, thoracic: thoracic.length, cervical: cervical.length } };

// ---------------------------------------------------------------------------
// The skeleton: parts of the body, each turning about its joint with its parent

const SEGMENTS = [];
const SEGMENT = {};
function segment(name, parent, pivot, from, to, size) {
  const forward = new THREE.Vector3(0, 0, size.forward ?? 0);
  const a = from.clone().add(forward);
  const b = to.clone().add(forward);
  const s = { name, parent, pivot, a, b, ab: b.clone().sub(a), ...size, i: SEGMENTS.length };
  s.len = s.ab.length();
  SEGMENTS.push(s);
  SEGMENT[name] = s;
}
// The torso's parts are measured from a line through the middle of the body, in front of the spine they turn on.
segment('pelvis', null, SPINE.hips, SPINE.hips, SPINE.L5S1, { torso: true, rx: 0.17, rz: 0.12, forward: 0.03 });
segment('lumbar', 'pelvis', SPINE.L5S1, SPINE.L5S1, SPINE.T12L1, { torso: true, rx: 0.15, rz: 0.11, forward: 0.07 });
segment('chest', 'lumbar', SPINE.T12L1, SPINE.T12L1, SPINE.C7T1, { torso: true, rx: 0.17, rz: 0.12, forward: 0.09 });
segment('neck', 'chest', SPINE.C7T1, SPINE.C7T1, SPINE.skullBase, { r: 0.06, forward: 0.02 });
segment('head', 'neck', SPINE.skullBase, SPINE.skullBase, SPINE.headTop, { r: 0.11, forward: 0.03 });
for (const side of ['L', 'R']) {
  const J = JOINTS[side];
  segment('upperArm' + side, 'chest', J.shoulder, J.shoulder, J.elbow, { r: 0.055 });
  segment('forearm' + side, 'upperArm' + side, J.elbow, J.elbow, J.wrist, { r: 0.045 });
  segment('hand' + side, 'forearm' + side, J.wrist, J.wrist, J.fingertip, { r: 0.045 });
  segment('thigh' + side, 'pelvis', J.hip, J.hip, J.knee, { r: 0.085 });
  segment('shin' + side, 'thigh' + side, J.knee, J.knee, J.ankle, { r: 0.06 });
  // Along the sole, so the ankle's muscles stay with the shin.
  const up = (y) => new THREE.Vector3(0, y, 0);
  segment('foot' + side, 'shin' + side, J.ankle, J.heel.clone().add(up(0.03)), J.toe.clone().add(up(0.015)), { r: 0.055 });
}
for (const s of SEGMENTS) {
  s.neighbours = SEGMENTS.filter((o) => o.name === s.parent || o.parent === s.name).map((o) => o.i);
}

/** How far a point is from a part of the body, in multiples of its thickness. */
function distanceTo(s, x, y, z) {
  let t = ((x - s.a.x) * s.ab.x + (y - s.a.y) * s.ab.y + (z - s.a.z) * s.ab.z) / (s.len * s.len);
  let over = 0;
  if (t < 0) {
    over = -t * s.len;
    t = 0;
  } else if (t > 1) {
    over = (t - 1) * s.len;
    t = 1;
  }
  const rx = x - (s.a.x + s.ab.x * t);
  const ry = y - (s.a.y + s.ab.y * t);
  const rz = z - (s.a.z + s.ab.z * t);
  if (s.torso) return Math.hypot(rx / s.rx, Math.hypot(ry, rz) / s.rz, over / s.rz);
  return Math.hypot(Math.hypot(rx, ry, rz) / s.r, over / s.r);
}

// Every vertex goes with its nearest part, blended with the part next to it near a joint;
// each bone goes with its part as a whole.
const BAND = 0.6;
const SHOULDER_BAND = 0.2;
const shoulderPair = (a, b) => {
  const names = [SEGMENTS[a].name, SEGMENTS[b].name];
  return names.includes('chest') && names.some((n) => n.startsWith('upperArm'));
};
const TORSO = new Set(['pelvis', 'lumbar', 'chest', 'neck']);
/** Muscles from the shoulder blade or the ribs to the arm, which stay with the torso. */
const SHOULDER_BLADE = /latissimus|teres_major|teres_minor|spinatus|subscapularis|serratus|rhomboid|levator_scapulae|pectoralis_minor/;
const FAMILY = {
  skull: 'head', mandible: 'head', teeth: 'head', cervical_vertebrae: 'neck', thoracic_vertebrae: 'chest',
  lumbar_vertebrae: 'lumbar', sacrum_coccyx: 'pelvis', ribs: 'chest', sternum: 'chest', clavicle: 'chest',
  scapula: 'chest', humerus: 'upperArm', radius: 'forearm', ulna: 'forearm', hand_bones: 'hand',
  hip_bone: 'pelvis', femur: 'thigh', patella: 'shin', tibia: 'shin', fibula: 'shin', foot_bones: 'foot',
};
const LIMBS = new Set(['upperArm', 'forearm', 'hand', 'thigh', 'shin', 'foot']);
say('Weighing ' + log.vertices + ' vertices…');
const distances = new Float32Array(SEGMENTS.length);
for (const part of parts) {
  part.segA = new Uint8Array(part.count);
  part.segB = new Uint8Array(part.count);
  part.weightB = new Float32Array(part.count);
  if (!part.muscle) {
    const family = FAMILY[part.name.slice('organ-'.length)];
    for (const island of islandsOf(part)) {
      const name = LIMBS.has(family) ? family + (island.centroid.x > 0 ? 'L' : 'R') : family;
      for (const i of island.verts) {
        part.segA[i] = SEGMENT[name].i;
        part.segB[i] = SEGMENT[name].i;
      }
    }
    continue;
  }
  // Each muscle (each piece of a node, so each side) goes only with the part it mostly lies along
  // and the parts next to it: the thigh beside a hanging hand stays with the thigh.
  for (const island of islandsOf(part)) {
    const nearest = (i, allowed) => {
      let best = -1;
      for (const s of SEGMENTS) {
        if (allowed && !allowed.has(s.i)) continue;
        distances[s.i] = distanceTo(s, part.rest[i * 3], part.rest[i * 3 + 1], part.rest[i * 3 + 2]);
        if (best < 0 || distances[s.i] < distances[best]) best = s.i;
      }
      return best;
    };
    // The part its middle lies along: by where most of its vertices lie, the lats and the muscles
    // on the shoulder blade would count as the arm's, as most of their surface is nearer the arm
    // than the middle of the torso.
    let main = 0;
    for (const s of SEGMENTS) {
      if (distanceTo(s, island.centroid.x, island.centroid.y, island.centroid.z) < distanceTo(SEGMENTS[main], island.centroid.x, island.centroid.y, island.centroid.z)) main = s.i;
    }
    // The muscles on the shoulder blade, which lies in the torso's part.
    if (SHOULDER_BLADE.test(part.name)) main = SEGMENT.chest.i;
    const allowed = new Set([main, ...SEGMENTS[main].neighbours]);
    // A muscle of the torso (the lats, the chest, the back of the shoulder) stays on the torso even
    // where it meets the arm's bone: a raised arm would draw it out into straps from the armpit to
    // the waist. The arm's own muscles cover the armpit.
    const here = TORSO.has(SEGMENTS[main].name) ? new Set([...allowed].filter((s) => !SEGMENTS[s].name.startsWith('upperArm'))) : allowed;
    for (const i of island.verts) {
      const best = nearest(i, here);
      let partner = best;
      for (const n of SEGMENTS[best].neighbours) {
        if (here.has(n) && (partner === best || distances[n] < distances[partner])) partner = n;
      }
      part.segA[i] = best;
      part.segB[i] = partner;
      // Narrower at the shoulder, so the lats and chest keep to the ribs as the arm rises.
      const band = shoulderPair(best, partner) ? SHOULDER_BAND : BAND;
      part.weightB[i] = partner === best ? 0 : 0.5 * (1 - smoothstep(0, band, distances[partner] - distances[best]));
    }
  }
}

// ---------------------------------------------------------------------------
// Poses

const X = new THREE.Vector3(1, 0, 0);
const Y = new THREE.Vector3(0, 1, 0);
const Z = new THREE.Vector3(0, 0, 1);
const turn = (axis, degrees) => new THREE.Quaternion().setFromAxisAngle(axis, THREE.MathUtils.degToRad(degrees));

/** The turn taking direction a0 to a1, with h0 (across it) going to h1. */
function frameTurn(a0, h0, a1, h1) {
  const basis = (a, h) => {
    const x = a.clone().normalize();
    const y = h.clone().sub(x.clone().multiplyScalar(h.dot(x))).normalize();
    return new THREE.Matrix4().makeBasis(x, y, x.clone().cross(y));
  };
  const m = new THREE.Matrix4().multiplyMatrices(basis(a1, h1), basis(a0, h0).transpose());
  return new THREE.Quaternion().setFromRotationMatrix(m);
}

// The knees bend about +x, the elbows about -x (each toward its pole).
const KNEE_HINGE = X;
const ELBOW_HINGE = X.clone().negate();
/** The middle of the fist, where a bar or handle goes, and the palm, where a flat hand meets the floor. */
const gripOf = (J) => J.wrist.clone().lerp(J.fingertip, 0.42).add(new THREE.Vector3(0, 0, 0.024));
const palmOf = (J) => J.wrist.clone().lerp(J.fingertip, 0.3).add(new THREE.Vector3(0, 0, 0.014));
/** The middle of the head, which hands can go beside. */
const HEAD = mid(SPINE.skullBase, SPINE.headTop).add(new THREE.Vector3(0, 0, 0.02));

function solve(spec, override = {}) {
  const R = [];
  const P = [];
  const twist = {};
  const curl = {};
  const at = (s, v) => v.clone().sub(s.pivot).applyQuaternion(R[s.i]).add(P[s.i]);
  const set = (name, q) => {
    const s = SEGMENT[name];
    const parent = s.parent && SEGMENT[s.parent];
    R[s.i] = parent ? R[parent.i].clone().multiply(q) : q.clone();
    P[s.i] = parent ? at(parent, s.pivot) : s.pivot.clone();
  };
  const setWorld = (name, q, pivot) => {
    const s = SEGMENT[name];
    R[s.i] = q;
    P[s.i] = pivot ?? at(SEGMENT[s.parent], s.pivot);
  };
  const limbTurn = (limb, side) =>
    turn(Z, side * (limb.abduct ?? 0))
      .multiply(turn(X, -(limb.flex ?? 0)))
      .multiply(turn(Y, side * (limb.twist ?? 0)));
  function ik(upper, lower, root, restRoot, restJoint, restEnd, target, pole, hinge0) {
    const l1 = restJoint.distanceTo(restRoot);
    const l2 = restEnd.distanceTo(restJoint);
    const reach = target.clone().sub(root);
    const d = THREE.MathUtils.clamp(reach.length(), Math.abs(l1 - l2) + 1e-4, l1 + l2 - 1e-4);
    const dir = reach.normalize();
    const towards = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
    const cos = (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d);
    const sin = Math.sqrt(Math.max(0, 1 - cos * cos));
    const joint = root.clone().addScaledVector(dir, l1 * cos).addScaledVector(towards, l1 * sin);
    const end = root.clone().addScaledVector(dir, d);
    const hinge = towards.clone().cross(dir).normalize();
    setWorld(upper, frameTurn(restJoint.clone().sub(restRoot), hinge0, joint.clone().sub(root), hinge), root);
    setWorld(lower, frameTurn(restEnd.clone().sub(restJoint), hinge0, end.clone().sub(joint), hinge), joint);
  }

  const root = { ...(spec.root ?? {}), ...(override.root ?? {}) };
  set('pelvis', turn(Z, root.roll ?? 0).multiply(turn(X, root.pitch ?? 0)));
  P[SEGMENT.pelvis.i].add(v3(root.offset ?? [0, 0, 0]));
  const spine = spec.spine ?? {};
  // Turning (twist, toward the left) and bending sideways (side, toward the right) are shared by the lower back and the chest.
  // The head turns (toward the left) and tilts (toward the right shoulder) at the neck.
  const across = (name) =>
    name === 'lumbar' || name === 'chest'
      ? turn(Y, (spine.twist ?? 0) / 2).multiply(turn(Z, (spine.side ?? 0) / 2))
      : name === 'neck'
        ? turn(Y, spine.headTurn ?? 0).multiply(turn(Z, spine.headTilt ?? 0))
        : new THREE.Quaternion();
  for (const name of ['lumbar', 'chest', 'neck', 'head']) set(name, across(name).multiply(turn(X, spine[name] ?? 0)));

  for (const [S, side] of [['L', 1], ['R', -1]]) {
    const J = JOINTS[S];
    const mirror = (a) => new THREE.Vector3(a[0] * side, a[1], a[2]);
    /** A pose's point, for this side. */
    const point = (target) => {
      if (Array.isArray(target)) return mirror(target);
      if (target.onBack) return at(SEGMENT.chest, SPINE.C7T1.clone().add(mirror(target.onBack)));
      if (target.onHips) return at(SEGMENT.pelvis, SPINE.hips.clone().add(mirror(target.onHips)));
      const from =
        target.from === 'shoulder' ? at(SEGMENT.chest, J.shoulder) : target.from === 'hip' ? at(SEGMENT.pelvis, J.hip) : at(SEGMENT.head, HEAD);
      return from.add(mirror(target.offset));
    };

    const leg = (side > 0 ? spec.leg : (spec.legR ?? spec.leg)) ?? {};
    if (leg.ik) {
      const target = leg.ik === 'stand' ? J.ankle.clone() : point(leg.ik);
      ik('thigh' + S, 'shin' + S, at(SEGMENT.pelvis, J.hip), J.hip, J.knee, J.ankle, target, mirror(leg.pole ?? [0, 0, 1]), KNEE_HINGE);
      // The toes turned out by the twist, and over with the body lying on its side.
      setWorld('foot' + S, turn(Z, root.roll ?? 0).multiply(turn(Y, side * (leg.twist ?? 0))).multiply(turn(X, -(leg.foot ?? 0))));
    } else {
      set('thigh' + S, limbTurn(leg, side));
      set('shin' + S, turn(X, leg.bend ?? 0));
      set('foot' + S, turn(X, -(leg.foot ?? 0)));
    }

    const arm = (side > 0 ? spec.arm : (spec.armR ?? spec.arm)) ?? {};
    const hand = (side > 0 ? spec.hand : (spec.handR ?? spec.hand)) ?? {};
    curl[S] = hand.curl ?? 0;
    // Shrugging lifts the shoulder joints along the chest's up direction; reaching takes them forward (back when negative).
    const lift = Y.clone().multiplyScalar(spine.shrug ?? 0).addScaledVector(Z, spine.reach ?? 0).applyQuaternion(R[SEGMENT.chest.i]);
    const shoulder = at(SEGMENT.chest, J.shoulder).add(lift);
    const forearmAxis = J.wrist.clone().sub(J.elbow).normalize();
    const flat = hand.flat || override.hands?.[S];
    const handTurn = flat ? frameTurn(J.fingertip.clone().sub(J.wrist), Z, Z, Y.clone().negate()) : null;
    // From the forearm: turned palm in (pronation), then bent toward the palm.
    const handLocal = new THREE.Quaternion().setFromAxisAngle(forearmAxis, THREE.MathUtils.degToRad(side * (hand.pronate ?? 0))).multiply(turn(X, -(hand.flex ?? 0)));
    const placeHand = () => (handTurn ? setWorld('hand' + S, handTurn) : set('hand' + S, handLocal));
    // Where the wrist goes for the fist (or palm) to land on `target`: found by trying, as the hand turns with the forearm.
    const reachFor = (target, pole, keyPoint) => {
      const wrist = target.clone();
      for (let n = 0; n < 5; n++) {
        ik('upperArm' + S, 'forearm' + S, shoulder, J.shoulder, J.elbow, J.wrist, wrist, pole, ELBOW_HINGE);
        placeHand();
        wrist.add(target.clone().sub(at(SEGMENT['hand' + S], keyPoint)));
      }
    };
    const armPole = mirror(arm.pole ?? [0, -1, -1]);
    const keyPoint = flat ? palmOf(J) : gripOf(J);
    if (override.hands?.[S]) reachFor(override.hands[S], armPole, keyPoint);
    else if (arm.ik) reachFor(point(arm.ik), armPole, keyPoint);
    else {
      set('upperArm' + S, limbTurn(arm, side));
      P[SEGMENT['upperArm' + S].i].add(lift);
      set('forearm' + S, turn(X, -(arm.bend ?? 0)));
      placeHand();
    }
    // However the hand turns about the forearm's length, the forearm turns with it, more toward the wrist.
    const relative = R[SEGMENT['forearm' + S].i].clone().invert().multiply(R[SEGMENT['hand' + S].i]);
    twist[S] = 2 * Math.atan2(relative.x * forearmAxis.x + relative.y * forearmAxis.y + relative.z * forearmAxis.z, relative.w);
  }
  return { R, P, twist, curl, at };
}

/**
 * For push-ups: tipped forward from the toes until the shoulders are high enough, hands flat under them.
 * `width` sets the hands out from (or, negative, in from) under the shoulders, `raise` puts them that much
 * above the toes (on a bench), or below them when negative (the feet up on a bench).
 */
function solvePlank(spec) {
  const straight = (pitch) => {
    const state = solve({ root: { pitch } });
    const toes = Math.min(...['L', 'R'].map((S) => state.at(SEGMENT['foot' + S], JOINTS[S].toe).y));
    return { state, toes, shoulder: (S) => state.at(SEGMENT.chest, JOINTS[S].shoulder).sub(new THREE.Vector3(0, toes, 0)) };
  };
  const heightAt = (pitch) => straight(pitch).shoulder('L').y;
  const find = (height) => {
    let lo = 10;
    let hi = 130;
    for (let n = 0; n < 40; n++) {
      const m = (lo + hi) / 2;
      if (heightAt(m) > height) lo = m;
      else hi = m;
    }
    return (lo + hi) / 2;
  };
  const J = JOINTS.L;
  const armLength = J.shoulder.distanceTo(J.elbow) + J.elbow.distanceTo(J.wrist);
  const width = spec.plank.width ?? 0.05;
  const raise = spec.plank.raise ?? 0;
  const reach = Math.sqrt((armLength * 0.995) ** 2 - Math.max(0, Math.abs(width) - 0.05) ** 2);
  const topPitch = find(reach + 0.035 + raise);
  const top = straight(topPitch);
  const hands = {};
  for (const [S, side] of [['L', 1], ['R', -1]]) {
    const s = top.shoulder(S);
    const w = S === 'R' && spec.plank.widthR !== undefined ? spec.plank.widthR : width;
    hands[S] = new THREE.Vector3(s.x + side * w, 0.004 + raise, s.z + 0.03 + (spec.plank.forward ?? 0));
  }
  if (spec.plank.raiseR) hands.R.y += spec.plank.raiseR;
  // A free right hand leaves the floor and follows armR.
  if (spec.plank.free === 'R') delete hands.R;
  const pitch = spec.plank.shoulders === 'straight' ? topPitch : find(spec.plank.shoulders + raise);
  const toes = straight(pitch).toes;
  const lift = Math.max(0, -raise);
  for (const S of Object.keys(hands)) hands[S].y += lift;
  return solve(spec, { root: { pitch, offset: [0, lift - toes, 0] }, hands });
}

// ---------------------------------------------------------------------------
// Bending the body into a pose

const temp = new THREE.Vector3();
const bent = new THREE.Vector3();

/** The fingers curled toward the palm at each knuckle, in the hand's own place before it moves. */
function curlFingers(S, amount, p) {
  const J = JOINTS[S];
  const axis = J.fingertip.clone().sub(J.wrist);
  const length = axis.length();
  axis.divideScalar(length);
  const s = p.clone().sub(J.wrist).dot(axis) / length;
  if (s < 0.45) return p;
  const out = p.clone();
  for (const [knuckle, degrees] of [[0.88, 55], [0.75, 95], [0.52, 75]]) {
    const k = smoothstep(knuckle - 0.03, knuckle + 0.03, s);
    if (k === 0) continue;
    const pivot = J.wrist.clone().addScaledVector(axis, knuckle * length);
    out.sub(pivot).applyQuaternion(turn(X, -degrees * amount * k)).add(pivot);
  }
  return out;
}

const sideOf = (s) => (s.name.endsWith('L') ? 'L' : 'R');

/** A segment's turn at a point: the forearm's grows toward the wrist as it twists. */
function turnAt(state, si, p) {
  const s = SEGMENTS[si];
  const side = sideOf(s);
  if (!s.name.startsWith('forearm') || !state.twist[side]) return state.R[si];
  const J = JOINTS[side];
  const axis = J.wrist.clone().sub(J.elbow);
  const t = Math.min(1, Math.max(0, p.clone().sub(J.elbow).dot(axis) / axis.lengthSq()));
  return state.R[si].clone().multiply(new THREE.Quaternion().setFromAxisAngle(axis.normalize(), state.twist[side] * t));
}

function place(state, si, x, y, z, out) {
  const s = SEGMENTS[si];
  temp.set(x, y, z);
  const side = sideOf(s);
  if (s.name.startsWith('hand') && state.curl[side]) temp.copy(curlFingers(side, state.curl[side], temp));
  return out.copy(temp).sub(s.pivot).applyQuaternion(turnAt(state, si, temp)).add(state.P[si]);
}

/**
 * Near a joint: turned about the joint by a turn between the two parts' turns, rather than
 * halfway between where each part would put it, which pinches the inside of a bent joint.
 */
const blendTurn = new THREE.Quaternion();
const fromA = new THREE.Vector3();
function placeBetween(state, a, b, w, x, y, z, out) {
  const child = SEGMENTS[b].parent === SEGMENTS[a].name ? SEGMENTS[b] : SEGMENTS[a];
  // Except at the shoulder: turned with a raised arm, the lats and chest fan out from the ribs
  // like wings. Halfway between keeps them along the body, stretched as they are.
  if (child.name.startsWith('upperArm')) {
    place(state, a, x, y, z, fromA);
    place(state, b, x, y, z, out);
    return out.lerpVectors(fromA, out, w);
  }
  temp.set(x, y, z);
  blendTurn.slerpQuaternions(turnAt(state, a, temp), turnAt(state, b, temp), w);
  return out.copy(temp).sub(child.pivot).applyQuaternion(blendTurn).add(state.P[child.i]);
}

function bend(state) {
  let lowest = Infinity;
  const posed = parts.map((part) => {
    const out = new Float32Array(part.count * 3);
    for (let i = 0; i < part.count; i++) {
      const x = part.rest[i * 3];
      const y = part.rest[i * 3 + 1];
      const z = part.rest[i * 3 + 2];
      const w = part.weightB[i];
      if (w > 0) placeBetween(state, part.segA[i], part.segB[i], w, x, y, z, bent);
      else place(state, part.segA[i], x, y, z, bent);
      out[i * 3] = bent.x;
      out[i * 3 + 1] = bent.y;
      out[i * 3 + 2] = bent.z;
      lowest = Math.min(lowest, bent.y);
    }
    return out;
  });
  return { posed, lowest };
}

// ---------------------------------------------------------------------------
// The scene

const SIZE = setup.size;
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(SIZE, SIZE);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 0.85;
renderer.setClearColor(0x000000, 0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.append(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 0.8));
const key = new THREE.DirectionalLight(0xffffff, 2.0);
key.castShadow = true;
key.shadow.mapSize.set(2048, 2048);
Object.assign(key.shadow.camera, { left: -1.5, right: 1.5, top: 1.5, bottom: -1.5, near: 0.1, far: 10 });
key.shadow.radius = 6;
const rim = new THREE.DirectionalLight(0xffffff, 1.0);
scene.add(key, key.target, rim, rim.target);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ opacity: 0.16 }));
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);
const camera = new THREE.PerspectiveCamera(30, 1, 0.02, 50);

const material = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0, envMapIntensity: 0.3, side: THREE.DoubleSide });
const meshes = parts.map((part) => {
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(part.rest.slice(), 3));
  if (part.index) geometry.setIndex(new THREE.BufferAttribute(part.index, 1));
  const mesh = new THREE.Mesh(geometry, material(setup.colors.bone));
  mesh.castShadow = true;
  scene.add(mesh);
  return mesh;
});
const props = new THREE.Group();
scene.add(props);

function show(posed, highlighted, secondary = new Set()) {
  parts.forEach((part, k) => {
    const geometry = meshes[k].geometry;
    geometry.getAttribute('position').array.set(posed[k]);
    geometry.getAttribute('position').needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
    const { highlight, secondary: helper, muscle, bone } = setup.colors;
    meshes[k].material.color.set(highlighted.has(part.name) ? highlight : secondary.has(part.name) ? helper : part.muscle ? muscle : bone);
  });
}

// ---------------------------------------------------------------------------
// Equipment

const looks = {
  metal: Object.assign(material(setup.colors.metal), { metalness: 0.4 }),
  plate: material(setup.colors.plate),
  frame: Object.assign(material(setup.colors.frame), { metalness: 0.3 }),
  pad: material(setup.colors.pad),
  step: material(setup.colors.step),
};
/** The equipment being put in place, to say which one cuts into the body and to fit it to the body. */
let propLabel = '';
let propIndex = -1;
function add(mesh, held = false, contact = false) {
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  // What the hands hold may pass through them; a seat's or bench's pad is where it meets the body.
  mesh.userData = { label: propLabel, held, index: propIndex, contact };
  props.add(mesh);
  return mesh;
}
function cylinder(radius, length, sides, look, center, axis, held = false) {
  const mesh = add(new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, length, sides), look), held);
  mesh.quaternion.setFromUnitVectors(Y, axis.clone().normalize());
  mesh.position.copy(center);
}
function tube(from, to, radius, look, held = false) {
  const axis = to.clone().sub(from);
  cylinder(radius, axis.length(), 16, look, mid(from, to), axis, held);
}
function box(min, max, look, tilt = 0, contact = false) {
  const size = max.clone().sub(min);
  const mesh = add(new THREE.Mesh(new THREE.BoxGeometry(size.x, size.y, size.z), look), false, contact);
  mesh.position.copy(mid(min, max));
  mesh.rotation.x = THREE.MathUtils.degToRad(-tilt);
}
/** A loaded barbell across the fists: full-size plates, or smaller ones for curls and presses lying down. */
function barbell(left, right, small = false) {
  const radius = small ? 0.14 : 0.225;
  const center = mid(left, right);
  const axis = left.clone().sub(right).normalize();
  const along = (d) => center.clone().addScaledVector(axis, d);
  cylinder(0.0125, 2.1, 16, looks.metal, center, axis, true);
  for (const sign of [1, -1]) {
    cylinder(0.025, 0.42, 16, looks.metal, along(sign * 0.84), axis);
    cylinder(radius, small ? 0.035 : 0.05, 48, looks.plate, along(sign * 0.68), axis);
    cylinder(0.035, 0.03, 16, looks.metal, along(sign * 0.72), axis);
  }
}
function dumbbell(center, axis) {
  cylinder(0.016, 0.15, 12, looks.metal, center, axis, true);
  for (const sign of [1, -1]) cylinder(0.058, 0.05, 6, looks.plate, center.clone().addScaledVector(axis, sign * 0.1), axis);
}

/** Puts a pose's equipment in place, lowered with the body by `drop`, each piece moved by its `shifts` to fit the body. */
function equip(list, state, drop, shifts = [], fixedDrop = drop) {
  props.clear();
  // What the body holds goes down with it; the rest too, unless the body was set down on it.
  const down = new THREE.Vector3(0, -drop, 0);
  const fixedDown = new THREE.Vector3(0, -fixedDrop, 0);
  let shift = new THREE.Vector3();
  const fixed = (a) => v3(a).add(fixedDown).add(shift);
  const grip = (S) => state.at(SEGMENT['hand' + S], gripOf(JOINTS[S])).add(down);
  const handAxis = (S) => X.clone().applyQuaternion(state.R[SEGMENT['hand' + S].i]);
  const forearmDirection = (S) =>
    state.at(SEGMENT['hand' + S], JOINTS[S].wrist).sub(state.at(SEGMENT['forearm' + S], JOINTS[S].elbow)).normalize();
  const between = () => mid(grip('L'), grip('R'));
  // In the crook of an elbow: inside the bend, where it touches both the upper arm and the forearm.
  const crook = (S) => {
    const J = JOINTS[S];
    const elbow = state.at(SEGMENT['upperArm' + S], J.elbow);
    const along = state.at(SEGMENT['forearm' + S], J.wrist).sub(elbow).normalize();
    const back = state.at(SEGMENT['upperArm' + S], J.shoulder).sub(elbow).normalize();
    const inside = along.clone().add(back).normalize();
    const half = along.angleTo(back) / 2;
    return elbow.addScaledVector(inside, 0.065 / Math.sin(half)).add(down);
  };
  const ballOfFoot = (S) => state.at(SEGMENT['foot' + S], JOINTS[S].ankle.clone().lerp(JOINTS[S].toe, 0.7)).add(down);
  /**
   * Two points along a barbell: in the fists; in the crooks of the elbows; across the front of the
   * shoulders; under the balls of the feet; or in one fist (side), running across the body (x,
   * centred on it) or front to back (z, as a briefcase).
   */
  const barEnds = (prop) => {
    if (prop.on === 'elbows') return [crook('L'), crook('R')];
    if (prop.on === 'feet') return [ballOfFoot('L'), ballOfFoot('R')];
    if (prop.on === 'shoulders') {
      const chest = state.R[SEGMENT.chest.i];
      return ['L', 'R'].map((S) =>
        state.at(SEGMENT.chest, JOINTS[S].shoulder).addScaledVector(Z.clone().applyQuaternion(chest), 0.1).addScaledVector(Y.clone().applyQuaternion(chest), 0.02).add(down),
      );
    }
    if (prop.side) {
      const c = grip(prop.side);
      if ((prop.along ?? 'x') === 'x') {
        c.x = 0;
        return [c.clone().add(new THREE.Vector3(0.2, 0, 0)), c.clone().add(new THREE.Vector3(-0.2, 0, 0))];
      }
      const forward = Z.clone().applyQuaternion(state.R[SEGMENT.pelvis.i]).setY(0).normalize();
      return [c.clone().addScaledVector(forward, 0.2), c.clone().addScaledVector(forward, -0.2)];
    }
    return [grip('L'), grip('R')];
  };
  for (const [index, prop] of list.entries()) {
    propLabel = prop.kind + (prop.look ? ' ' + prop.look : '');
    propIndex = index;
    shift = shifts[index] ?? new THREE.Vector3();
    switch (prop.kind) {
      case 'barbell': {
        const ends = barEnds(prop);
        barbell(ends[0], ends[1], prop.plates === 'small');
        break;
      }
      case 'dumbbell': {
        // One dumbbell hanging from its top end, which both hands hold underneath.
        const top = between();
        for (const depth of [0, 0.22]) cylinder(0.058, 0.05, 6, looks.plate, top.clone().add(new THREE.Vector3(0, -depth, 0)), Y, depth === 0);
        cylinder(0.016, 0.2, 12, looks.metal, top.clone().add(new THREE.Vector3(0, -0.11, 0)), Y, true);
        break;
      }
      case 'dumbbells':
        for (const S of prop.side ? [prop.side] : ['L', 'R']) dumbbell(grip(S), handAxis(S));
        break;
      case 'kettlebell': {
        const along = prop.hang ? Y.clone().negate() : forearmDirection('L').add(forearmDirection('R')).normalize();
        const center = prop.side ? grip(prop.side) : between();
        const across = prop.side ? handAxis(prop.side) : grip('L').sub(grip('R')).normalize();
        cylinder(0.014, 0.17, 12, looks.metal, center, across, true);
        const bell = add(new THREE.Mesh(new THREE.SphereGeometry(0.1, 32, 20), looks.plate));
        bell.position.copy(center).addScaledVector(along, 0.15);
        for (const sign of [1, -1]) tube(center.clone().addScaledVector(across, sign * 0.075), bell.position.clone(), 0.012, looks.plate, true);
        break;
      }
      case 'handle':
        cylinder(0.014, prop.length, 12, looks.metal, between(), grip('L').sub(grip('R')), true);
        break;
      case 'rails': {
        // A Smith machine: upright rails just outside the bar's collars, at the bar, joined at the top.
        const ends = barEnds(prop);
        const center = prop.at ? fixed(prop.at) : mid(ends[0], ends[1]);
        const across = prop.at ? X.clone() : ends[0].clone().sub(ends[1]).setY(0).normalize();
        const tops = [1, -1].map((sign) => {
          const p = center.clone().addScaledVector(across, sign * 0.62);
          tube(new THREE.Vector3(p.x, 0, p.z), new THREE.Vector3(p.x, 2.15, p.z), 0.03, looks.frame);
          box(new THREE.Vector3(p.x - 0.12, 0, p.z - 0.25), new THREE.Vector3(p.x + 0.12, 0.03, p.z + 0.25), looks.frame);
          return new THREE.Vector3(p.x, 2.15, p.z);
        });
        tube(tops[0], tops[1], 0.03, looks.frame);
        break;
      }
      case 'ball': {
        // A ball held between the hands (pushed out along the palms' facing so it rests in them), or at a fixed point.
        const radius = prop.radius ?? 0.12;
        const center = prop.at
          ? fixed(prop.at)
          : prop.on === 'feet'
            ? mid(ballOfFoot('L'), ballOfFoot('R')).add(new THREE.Vector3(0, -radius + 0.02, 0))
            : (prop.side ? grip(prop.side) : between()).addScaledVector(Y, prop.lift ?? 0);
        const ball = add(new THREE.Mesh(new THREE.SphereGeometry(radius, 40, 24), looks[prop.look ?? 'plate']), !prop.at, !!prop.at);
        ball.position.copy(center);
        break;
      }
      case 'band': {
        // An elastic band or strap between two ends: a fist, the ball of a foot, or a fixed point.
        const barEnd = (left) => between().addScaledVector(grip('L').sub(grip('R')).normalize(), left ? 0.78 : -0.78);
        const end = (e) =>
          e === 'mid'
            ? between()
            : e === 'floorL' || e === 'floorR' || e === 'topL' || e === 'topR'
            ? barEnd(e.endsWith('L')).setY(e.startsWith('floor') ? 0 : 2.3)
            : e === 'barL' || e === 'barR'
            ? between().addScaledVector(grip('L').sub(grip('R')).normalize(), e === 'barL' ? 0.78 : -0.78)
            : e === 'L' || e === 'R'
            ? grip(e)
            : e === 'footL' || e === 'footR'
              ? ballOfFoot(e.slice(4))
              : e === 'kneeL' || e === 'kneeR'
                ? state.at(SEGMENT['shin' + e.slice(4)], JOINTS[e.slice(4)].knee).add(down)
                : e === 'hipL' || e === 'hipR'
                  ? state.at(SEGMENT.pelvis, JOINTS[e.slice(3)].hip).addScaledVector(Z.clone().applyQuaternion(state.R[SEGMENT.pelvis.i]), 0.1).add(down)
                  : e === 'head'
                    ? state.at(SEGMENT.head, HEAD).add(down)
                    : e === 'belowL' || e === 'belowR'
                      ? grip(e.slice(5)).setY(0)
                      : fixed(e);
        tube(end(prop.from), end(prop.to), prop.radius ?? 0.009, looks.plate, true);
        break;
      }
      case 'thighPads':
        // A pad on each thigh by the knee, outside or inside it, turning with the thigh, on an arm from a pivot.
        for (const [S, side] of [['L', 1], ['R', -1]]) {
          const J = JOINTS[S];
          const thigh = SEGMENT['thigh' + S];
          const turned = state.R[thigh.i];
          const away = X.clone().applyQuaternion(turned).multiplyScalar(prop.side === 'outside' ? side : -side);
          const center = state.at(thigh, J.hip.clone().lerp(J.knee, 0.8)).addScaledVector(away, 0.105).add(down);
          const pad = add(new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.2, 0.16), looks.pad));
          pad.quaternion.copy(turned);
          pad.position.copy(center);
          if (prop.pivot) tube(center.clone().addScaledVector(away, 0.025), fixed([side * prop.pivot[0], prop.pivot[1], prop.pivot[2]]), 0.018, looks.frame);
        }
        break;
      case 'wheel': {
        const across = grip('L').sub(grip('R'));
        cylinder(0.09, 0.07, 32, looks.plate, between(), across);
        cylinder(0.012, 0.3, 12, looks.metal, between(), across, true);
        break;
      }
      case 'plate': {
        // Flat on the face, its rim in the fists; or pinched in one hand (side), hanging edge-on beside it.
        const face = prop.side ? X.clone() : Z.clone().applyQuaternion(state.R[SEGMENT.head.i]);
        const at = prop.side ? grip(prop.side).add(new THREE.Vector3(0, -0.09, 0)) : between();
        cylinder(0.12, 0.025, 48, looks.plate, at, face, true);
        cylinder(0.03, 0.03, 16, looks.metal, at, face, true);
        break;
      }
      case 'cable': {
        const from = fixed(prop.from);
        cylinder(0.045, 0.03, 24, looks.frame, from, X);
        if (!prop.rope) {
          tube(from, prop.side ? grip(prop.side) : between(), 0.004, looks.metal, true);
          break;
        }
        // A rope: the cable to its middle, then an end to each fist.
        const toPulley = from.clone().sub(between());
        const knot = between().addScaledVector(toPulley.normalize(), Math.min(0.28, toPulley.length() / 2));
        tube(from, knot, 0.004, looks.metal, true);
        for (const S of ['L', 'R']) tube(knot, grip(S), 0.011, looks.plate, true);
        break;
      }
      case 'bar': {
        const at = fixed(prop.at);
        cylinder(0.016, prop.length, 16, looks.metal, at, X, true);
        for (const sign of [1, -1]) {
          const end = at.clone().add(new THREE.Vector3((sign * prop.length) / 2, 0, 0));
          tube(end, end.clone().add(new THREE.Vector3(0, 0.45, 0)), 0.025, looks.frame);
        }
        break;
      }
      case 'bench': {
        const z0 = Math.min(prop.from, prop.to);
        const z1 = Math.max(prop.from, prop.to);
        const half = (prop.width ?? 0.3) / 2;
        const x = prop.x ?? 0;
        box(fixed([x - half, prop.top - 0.06, z0]), fixed([x + half, prop.top, z1]), looks.pad, 0, true);
        for (const z of [z0 + 0.08, z1 - 0.08]) {
          box(fixed([x - 0.04, 0, z - 0.03]), fixed([x + 0.04, prop.top - 0.06, z + 0.03]), looks.frame);
          box(fixed([x - half, 0, z - 0.03]), fixed([x + half, 0.03, z + 0.03]), looks.frame);
        }
        break;
      }
      case 'box':
        box(fixed(prop.min), fixed(prop.max), looks[prop.look], prop.tilt, true);
        break;
      case 'bars':
        for (const sign of [1, -1]) {
          const x = (sign * prop.apart) / 2;
          tube(fixed([x, prop.top, prop.from]), fixed([x, prop.top, prop.to]), 0.02, looks.metal, true);
          for (const z of [prop.from, prop.to]) tube(fixed([x, 0, z]), fixed([x, prop.top, z]), 0.025, looks.frame);
        }
        break;
      case 'post':
        tube(fixed(prop.from), fixed(prop.to), prop.radius ?? 0.02, looks.frame, prop.held);
        break;
      case 'roller': {
        const J = JOINTS.L;
        const shin = prop.at !== 'thighTop';
        const back = prop.at === 'shinBack';
        const on = shin ? SEGMENT.shinL : SEGMENT.thighL;
        const along = back ? J.knee.clone().lerp(J.ankle, 0.86) : shin ? J.knee.clone().lerp(J.ankle, 0.82) : J.hip.clone().lerp(J.knee, 0.78);
        const front = Z.clone().applyQuaternion(state.R[on.i]);
        const center = state.at(on, along).addScaledVector(front, back ? -0.11 : (shin ? 0.045 : 0.07) + 0.05).add(down);
        center.x = 0;
        cylinder(0.05, 0.36, 24, looks.pad, center, X);
        if (shin) {
          // Its lever turns about the knee, outside the leg.
          const knee = state.at(SEGMENT.shinL, J.knee).add(down);
          tube(new THREE.Vector3(0.21, knee.y, knee.z), new THREE.Vector3(0.21, center.y, center.z), 0.016, looks.frame);
          cylinder(0.03, 0.04, 16, looks.frame, new THREE.Vector3(0.21, knee.y, knee.z), X);
        }
        if (prop.lever) {
          // An axle through it, and an arm from each end of the axle down to the pivot.
          const pivot = fixed(prop.lever);
          cylinder(0.012, 0.5, 12, looks.frame, center, X);
          for (const sign of [1, -1]) {
            tube(new THREE.Vector3(sign * 0.25, center.y, center.z), new THREE.Vector3(sign * 0.25, pivot.y, pivot.z), 0.02, looks.frame);
            cylinder(0.035, 0.04, 16, looks.frame, new THREE.Vector3(sign * 0.25, pivot.y, pivot.z), X);
          }
        }
        break;
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Framing and rendering

function frame(bounds, azimuth, elevation) {
  const center = bounds.getCenter(new THREE.Vector3());
  const a = THREE.MathUtils.degToRad(azimuth);
  const e = THREE.MathUtils.degToRad(elevation);
  const toCamera = new THREE.Vector3(Math.sin(a) * Math.cos(e), Math.sin(e), Math.cos(a) * Math.cos(e));
  const forward = toCamera.clone().negate();
  const sideways = forward.clone().cross(Y).normalize();
  const up = sideways.clone().cross(forward).normalize();
  let halfWidth = 0;
  let halfHeight = 0;
  let nearest = 0;
  for (const x of [bounds.min.x, bounds.max.x])
    for (const y of [bounds.min.y, bounds.max.y])
      for (const z of [bounds.min.z, bounds.max.z]) {
        const corner = new THREE.Vector3(x, y, z).sub(center);
        halfWidth = Math.max(halfWidth, Math.abs(corner.dot(sideways)));
        halfHeight = Math.max(halfHeight, Math.abs(corner.dot(up)));
        nearest = Math.max(nearest, corner.dot(toCamera));
      }
  const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const distance = (Math.max(halfHeight, halfWidth) / tan) * 1.04 + nearest * 0.5;
  camera.position.copy(center).addScaledVector(toCamera, distance);
  camera.lookAt(center);
  key.position.copy(center).addScaledVector(toCamera, 3).addScaledVector(sideways, 1.5).addScaledVector(up, 3);
  key.target.position.copy(center);
  rim.position.copy(center).addScaledVector(toCamera, -3).addScaledVector(sideways, -1.5).addScaledVector(up, 1.5);
  rim.target.position.copy(center);
}

async function save(name) {
  renderer.render(scene, camera);
  const image = await new Promise((resolve) => renderer.domElement.toBlob(resolve, 'image/png'));
  await fetch('/save/' + name, { method: 'POST', body: image });
}

function boxOf(posed) {
  const bounds = new THREE.Box3();
  const p = new THREE.Vector3();
  for (const positions of posed) {
    for (let i = 0; i < positions.length; i += 3) bounds.expandByPoint(p.set(positions[i], positions[i + 1], positions[i + 2]));
  }
  return bounds;
}

/** Where the equipment cuts into the body: how many vertices are inside each piece, how deep, and of which parts. */
function clipsOf(posed) {
  const report = [];
  const local = new THREE.Vector3();
  const inverse = new THREE.Matrix4();
  props.updateMatrixWorld(true);
  for (const mesh of props.children) {
    const { type, parameters: p } = mesh.geometry;
    inverse.copy(mesh.matrixWorld).invert();
    let count = 0;
    let deepest = 0;
    const where = {};
    parts.forEach((part, k) => {
      const positions = posed[k];
      for (let i = 0; i < part.count; i++) {
        local.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]).applyMatrix4(inverse);
        let depth;
        if (type === 'BoxGeometry') depth = Math.min(p.width / 2 - Math.abs(local.x), p.height / 2 - Math.abs(local.y), p.depth / 2 - Math.abs(local.z));
        else if (type === 'CylinderGeometry') depth = Math.min(p.radiusTop - Math.hypot(local.x, local.z), p.height / 2 - Math.abs(local.y));
        else if (type === 'SphereGeometry') depth = p.radius - local.length();
        else continue;
        if (depth < 0.004) continue;
        const segment = SEGMENTS[part.segA[i]].name;
        if (mesh.userData.held && segment.startsWith('hand')) continue;
        count++;
        deepest = Math.max(deepest, depth);
        where[segment] = (where[segment] ?? 0) + 1;
      }
    });
    if (count) {
      const parts = Object.entries(where).sort((a, b) => b[1] - a[1]).slice(0, 3);
      report.push(mesh.userData.label + ': ' + count + ' deep ' + (deepest * 100).toFixed(1) + 'cm (' + parts.map(([n, c]) => n + ' ' + c).join(', ') + ')');
    }
  }
  return report;
}
const clips = {};

/** The muscles stretched most out of shape: how many times longer their longest-stretched edge is than at rest. */
function stretchesOf(posed) {
  const found = [];
  parts.forEach((part, k) => {
    if (!part.muscle || !part.index) return;
    const rest = part.rest;
    const now = posed[k];
    let most = 0;
    let where = '';
    for (let t = 0; t < part.index.length; t += 3) {
      for (const [a, b] of [[part.index[t], part.index[t + 1]], [part.index[t + 1], part.index[t + 2]], [part.index[t + 2], part.index[t]]]) {
        const before = Math.hypot(rest[a * 3] - rest[b * 3], rest[a * 3 + 1] - rest[b * 3 + 1], rest[a * 3 + 2] - rest[b * 3 + 2]);
        if (before < 1e-4) continue;
        const after = Math.hypot(now[a * 3] - now[b * 3], now[a * 3 + 1] - now[b * 3 + 1], now[a * 3 + 2] - now[b * 3 + 2]);
        if (after / before > most) {
          most = after / before;
          where = SEGMENTS[part.segA[a]].name + '/' + SEGMENTS[part.segA[b]].name;
        }
      }
    }
    if (most > 2.5) found.push([part.name, most, where]);
  });
  return found.sort((x, y) => y[1] - x[1]).slice(0, 8).map(([name, most, where]) => name + ' x' + most.toFixed(1) + ' (' + where + ')');
}

/** The face of a pad that meets the body, in its own axes: a seat's top, a backrest's front, a foot plate's back, a shoulder pad's underside. */
const FACES = { under: new THREE.Vector3(0, 1, 0), behind: new THREE.Vector3(0, 0, 1), front: new THREE.Vector3(0, 0, -1), over: new THREE.Vector3(0, -1, 0) };

/**
 * How far the body is from a pad's face: a gap when positive, cutting in when negative. Only
 * what's over the face counts, up to 15 cm from it.
 */
function clearance(mesh, face, posed) {
  const { width, height, depth } = mesh.geometry.parameters;
  const half = new THREE.Vector3(width / 2, height / 2, depth / 2);
  const reach = Math.abs(face.dot(half));
  const inverse = mesh.matrixWorld.clone().invert();
  const local = new THREE.Vector3();
  let least = Infinity;
  parts.forEach((part, k) => {
    const positions = posed[k];
    for (let i = 0; i < part.count; i++) {
      local.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2]).applyMatrix4(inverse);
      if ((face.x === 0 && Math.abs(local.x) > half.x) || (face.y === 0 && Math.abs(local.y) > half.y) || (face.z === 0 && Math.abs(local.z) > half.z)) continue;
      const gap = local.dot(face) - reach;
      if (gap < -2 * reach || gap > 0.15) continue;
      least = Math.min(least, gap);
    }
  });
  return least;
}

await fetch('/log', { method: 'POST', body: JSON.stringify(log) });

if (setup.jointsOnly) {
  const rest = { R: SEGMENTS.map(() => new THREE.Quaternion()), P: SEGMENTS.map((s) => s.pivot.clone()), twist: {}, curl: {} };
  const { posed } = bend(rest);
  show(posed, new Set());
  for (const mesh of meshes) {
    mesh.material.transparent = true;
    mesh.material.opacity = 0.35;
  }
  const dot = new THREE.MeshBasicMaterial({ color: 0xff2020, depthTest: false });
  const marks = [...Object.values(SPINE), ...Object.values(JOINTS.L), ...Object.values(JOINTS.R)].filter((p) => p.isVector3);
  for (const p of marks) {
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.012), dot);
    sphere.position.copy(p);
    sphere.renderOrder = 10;
    props.add(sphere);
  }
  const bounds = boxOf(posed);
  frame(bounds, 0, 0);
  await save('joints-front');
  frame(bounds, -90, 0);
  await save('joints-side');
} else {
  for (const [id, poses] of Object.entries(setup.poses)) {
    const highlighted = new Set(setup.highlight[id]);
    const secondary = new Set(setup.secondary[id]);
    const shots = {};
    let bounds = new THREE.Box3();
    for (const which of ['start', 'end']) {
      say('Posing ' + id + ' (' + which + ')…');
      const spec = poses[which];
      const state = spec.plank ? solvePlank(spec) : solve(spec);
      const result = bend(state);
      const list = [...(poses.props ?? []), ...(spec.props ?? [])];
      // Standing poses stand on the floor; a plank was put there already, and hanging ones stay
      // put. One on a step or a seat is set down on it.
      let drop = spec.plank || spec.ground === false || spec.ground === 'support' ? 0 : result.lowest;
      if (spec.ground === 'support') {
        equip(list, state, 0);
        props.updateMatrixWorld(true);
        let least = Infinity;
        for (const mesh of props.children) {
          if (mesh.userData.contact && list[mesh.userData.index].support) least = Math.min(least, clearance(mesh, FACES.under, result.posed));
        }
        if (least !== Infinity) drop = least;
      }
      if (drop) for (const positions of result.posed) for (let i = 1; i < positions.length; i += 3) positions[i] -= drop;
      shots[which] = { state, posed: result.posed, drop, list, fixedDrop: spec.ground === 'support' ? 0 : drop };
    }
    // Seats, benches, backrests and foot plates moved up to the body, the same in both pictures:
    // touching it where it comes closest, and cutting into it nowhere. What's in a pose's own
    // list (a leg press's plate, moving with the feet) is moved for that picture alone.
    const shared = (poses.props ?? []).length;
    const shifts = { start: [], end: [] };
    for (let round = 0; round < 6; round++) {
      const least = {};
      for (const which of ['start', 'end']) {
        const { state, posed, drop, list, fixedDrop } = shots[which];
        equip(list, state, drop, shifts[which], fixedDrop);
        props.updateMatrixWorld(true);
        for (const mesh of props.children) {
          const fit = mesh.userData.contact && list[mesh.userData.index].fit;
          if (!fit) continue;
          const gap = clearance(mesh, FACES[fit], posed);
          const k = mesh.userData.index;
          const key = k < shared ? k : which + k;
          if (!least[key] || gap < least[key].gap) least[key] = { gap, face: FACES[fit].clone().applyQuaternion(mesh.quaternion), k, only: k < shared ? null : which };
        }
      }
      let moved = false;
      for (const { gap, face, k, only } of Object.values(least)) {
        if (gap === Infinity || Math.abs(gap - 0.002) < 0.001) continue;
        for (const which of only ? [only] : ['start', 'end']) {
          shifts[which][k] = (shifts[which][k] ?? new THREE.Vector3()).addScaledVector(face, gap - 0.002);
        }
        moved = true;
      }
      if (!moved) break;
    }
    for (const which of ['start', 'end']) {
      const { state, posed, drop, list, fixedDrop } = shots[which];
      equip(list, state, drop, shifts[which], fixedDrop);
      bounds = bounds.union(boxOf(posed)).union(new THREE.Box3().setFromObject(props));
    }
    // Both framed alike, so the body stays put from one to the other.
    for (const which of ['start', 'end']) {
      const { state, posed, drop, list, fixedDrop } = shots[which];
      show(posed, highlighted, secondary);
      equip(list, state, drop, shifts[which], fixedDrop);
      frame(bounds, poses.camera.azimuth, poses.camera.elevation);
      clips[id + '-' + which] = [...clipsOf(posed), ...stretchesOf(posed).map((line) => 'stretched: ' + line)];
      say('Rendering ' + id + ' (' + which + ')…');
      await save(id + '-' + which);
    }
  }
  await fetch('/clips', { method: 'POST', body: JSON.stringify(clips, null, 1) });
}
say('Done. You can close this page.');
document.title = 'Done';

