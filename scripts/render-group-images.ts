// Renders a picture of the 3D body for each training area and each muscle group, for the
// Exercises menu, in the app's atlas colours: its muscles in muscle crimson, the rest of the body
// the colour of bone, like one system picked out on an anatomy plate.
//
// Rendering needs WebGL, which Node doesn't have, so this serves a small page that does the
// rendering in a browser: run it, open the printed address in any browser, and the page draws
// every picture, sends them back, and the script writes them and exits.
//
//   npm run data:group-images
//
// Writes assets/muscle-regions/<area>.webp and assets/muscle-groups/<group>.webp (transparent
// background) and src/components/exercises/groupImages.generated.ts. Rerun after rebuilding the
// 3D model or changing the areas or groups. Like the model, the pictures are CC BY-SA 4.0.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, join, normalize } from 'node:path';
import { MUSCLE_GROUP_INFO, subMusclesOf, type MuscleGroupId } from '../src/data/muscles.ts';
import { ORGAN_PARTS } from '../src/data/organs.ts';
import { REGIONS } from '../src/data/regions.ts';
import { ANATOMY_MODEL_OUT, ROOT } from './lib/paths.ts';

const PORT = 8790;
const DIRS = { groups: 'muscle-groups', regions: 'muscle-regions' } as const;
const MAP_OUT = join(ROOT, 'src', 'components', 'exercises', 'groupImages.generated.ts');
const THREE_DIR = join(ROOT, 'node_modules', 'three');

const base64 = readFileSync(ANATOMY_MODEL_OUT, 'utf8').match(/'([A-Za-z0-9+/=]+)'/)?.[1];
if (!base64) throw new Error(`No model found in ${ANATOMY_MODEL_OUT}; run npm run data:anatomy first.`);
const glb = Buffer.from(base64, 'base64');

const nodesOf = (groups: readonly MuscleGroupId[]) =>
  groups.flatMap((group) => subMusclesOf(group).map((m) => `muscle-${m.id}`));

const setup = {
  // One picture per shot, saved as assets/<dir>/<name>.webp.
  shots: [
    ...REGIONS.map((r) => ({ dir: DIRS.regions, name: r.id, camera: r.camera, nodes: nodesOf(r.groups) })),
    ...MUSCLE_GROUP_INFO.map((g) => ({ dir: DIRS.groups, name: g.id, camera: g.camera, nodes: nodesOf([g.id]) })),
  ],
  bones: ORGAN_PARTS.filter((p) => p.kind === 'bone').map((p) => `organ-${p.id}`),
  // Wider than tall, like the right part of a card.
  width: 720,
  height: 600,
  // Lit, these come out near the app's crimson (#9e1b32) and a warm bone white.
  colors: { highlight: '#8f1a2e', muscle: '#b8ae9f', bone: '#e4dccd' },
};

// The page: three.js straight from node_modules, the same lights and materials as the viewer.
const PAGE = /* html */ `<!doctype html>
<html>
<head><title>Rendering muscle pictures…</title></head>
<body style="margin:0;background:#111;color:#eee;font:14px system-ui">
<p id="status">Rendering…</p>
<script type="importmap">{ "imports": { "three": "/three/build/three.module.js", "three/addons/": "/three/examples/jsm/" } }</script>
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const status = document.getElementById('status');
const { shots, bones, width, height, colors } = await (await fetch('/setup.json')).json();
const boneNodes = new Set(bones);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1);
renderer.setSize(width, height);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.toneMappingExposure = 0.85;
renderer.setClearColor(0x000000, 0);
document.body.append(renderer.domElement);

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.add(new THREE.HemisphereLight(0xffffff, 0x445566, 0.8));
const key = new THREE.DirectionalLight(0xffffff, 2.0);
const rim = new THREE.DirectionalLight(0xffffff, 1.0);
scene.add(key, key.target, rim, rim.target);

const camera = new THREE.PerspectiveCamera(30, width / height, 0.02, 50);

const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).parseAsync(await (await fetch('/model.glb')).arrayBuffer(), '');
scene.add(gltf.scene);
scene.updateMatrixWorld(true);

const meshes = [];
const bounds = new Map();
const point = new THREE.Vector3();
gltf.scene.traverse((object) => {
  if (!object.isMesh) return;
  object.material = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0, envMapIntensity: 0.3, side: THREE.DoubleSide });
  meshes.push(object);
  const all = new THREE.Box3();
  const right = new THREE.Box3();
  const position = object.geometry.getAttribute('position');
  for (let i = 0; i < position.count; i++) {
    point.fromBufferAttribute(position, i).applyMatrix4(object.matrixWorld);
    all.expandByPoint(point);
    if (point.x < 0) right.expandByPoint(point); // the body's right side is -x
  }
  bounds.set(object.name, { all, right: right.isEmpty() ? all : right });
});

for (const shot of shots) {
  const highlighted = new Set(shot.nodes);
  for (const mesh of meshes) {
    const isMuscle = mesh.name.startsWith('muscle-');
    mesh.visible = isMuscle || boneNodes.has(mesh.name);
    mesh.material.color.set(highlighted.has(mesh.name) ? colors.highlight : isMuscle ? colors.muscle : colors.bone);
  }

  // Frame the muscles with some of the body around them, from their usual angle.
  const box = new THREE.Box3();
  for (const node of shot.nodes) {
    const b = bounds.get(node);
    if (b) box.union(shot.camera.frame === 'right' ? b.right : b.all);
  }
  const size = box.getSize(new THREE.Vector3());
  box.expandByVector(new THREE.Vector3().setScalar(0.45).sub(size).max(new THREE.Vector3()).multiplyScalar(0.5));
  const center = box.getCenter(new THREE.Vector3());
  const azimuth = THREE.MathUtils.degToRad(shot.camera.azimuth);
  const elevation = 0.12;
  const toCamera = new THREE.Vector3(Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), Math.cos(azimuth) * Math.cos(elevation));
  const forward = toCamera.clone().negate();
  const sideways = forward.clone().cross(new THREE.Vector3(0, 1, 0)).normalize();
  const up = sideways.clone().cross(forward).normalize();
  let halfWidth = 0, halfHeight = 0, nearest = 0;
  for (const x of [box.min.x, box.max.x]) for (const y of [box.min.y, box.max.y]) for (const z of [box.min.z, box.max.z]) {
    const corner = new THREE.Vector3(x, y, z).sub(center);
    halfWidth = Math.max(halfWidth, Math.abs(corner.dot(sideways)));
    halfHeight = Math.max(halfHeight, Math.abs(corner.dot(up)));
    nearest = Math.max(nearest, corner.dot(toCamera));
  }
  const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  const distance = Math.max(halfHeight / tan, halfWidth / (tan * camera.aspect)) * 1.45 + nearest;
  // Don't look below the floor: for the calves, show more leg instead of empty space under the feet.
  center.y = Math.max(center.y, distance * tan * 0.9);
  camera.position.copy(center).addScaledVector(toCamera, distance);
  camera.lookAt(center);

  // Light from the camera's side, whichever way it faces, with a rim light behind.
  key.position.copy(center).addScaledVector(toCamera, 3).addScaledVector(sideways, 1.5).addScaledVector(up, 2.5);
  key.target.position.copy(center);
  rim.position.copy(center).addScaledVector(toCamera, -3).addScaledVector(sideways, -1.5).addScaledVector(up, 1.5);
  rim.target.position.copy(center);

  renderer.render(scene, camera);
  const image = await new Promise((resolve) => renderer.domElement.toBlob(resolve, 'image/webp', 0.9));
  await fetch('/save/' + shot.dir + '/' + shot.name, { method: 'POST', body: image });
  status.textContent = 'Rendered ' + shot.dir + '/' + shot.name;
}
status.textContent = 'Done. You can close this page.';
document.title = 'Done';
</script>
</body>
</html>`;

for (const dir of Object.values(DIRS)) mkdirSync(join(ROOT, 'assets', dir), { recursive: true });
mkdirSync(dirname(MAP_OUT), { recursive: true });
const saved = new Set<string>();

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`);
  const send = (type: string, body: string | Buffer) => {
    res.writeHead(200, { 'Content-Type': type });
    res.end(body);
  };

  if (url.pathname === '/') return send('text/html', PAGE);
  if (url.pathname === '/setup.json') return send('application/json', JSON.stringify(setup));
  if (url.pathname === '/model.glb') return send('model/gltf-binary', glb);
  if (url.pathname.startsWith('/three/')) {
    const file = normalize(join(THREE_DIR, url.pathname.slice('/three/'.length)));
    if (!file.startsWith(THREE_DIR)) return res.writeHead(403).end();
    try {
      return send('text/javascript', readFileSync(file));
    } catch {
      return res.writeHead(404).end();
    }
  }
  const save = url.pathname.match(/^\/save\/([a-z-]+)\/([a-z_]+)$/);
  const shot = save && setup.shots.find((s) => s.dir === save[1] && s.name === save[2]);
  if (req.method === 'POST' && shot) {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      const path = `${shot.dir}/${shot.name}.webp`;
      writeFileSync(join(ROOT, 'assets', path), Buffer.concat(chunks));
      saved.add(path);
      console.log(`  ${path}`);
      res.writeHead(200).end();
      if (saved.size === setup.shots.length) finish();
    });
    return;
  }
  res.writeHead(404).end();
});

function finish() {
  const lines = (dir: string) =>
    setup.shots
      .filter((s) => s.dir === dir)
      .map((s) => `  ${s.name}: require('../../../assets/${s.dir}/${s.name}.webp'),`)
      .join('\n');
  writeFileSync(
    MAP_OUT,
    `// Generated by scripts/render-group-images.ts — do not edit.
// Pictures of the 3D body with each training area and muscle group highlighted. Like the model
// they're rendered from, they're licensed under CC BY-SA 4.0 (adapted from Z-Anatomy, based on
// BodyParts3D).

import type { ImageSourcePropType } from 'react-native';
import type { MuscleGroupId } from '../../data/muscles';
import type { RegionId } from '../../data/regions';

export const REGION_IMAGES: Record<RegionId, ImageSourcePropType> = {
${lines(DIRS.regions)}
};

export const GROUP_IMAGES: Record<MuscleGroupId, ImageSourcePropType> = {
${lines(DIRS.groups)}
};
`,
  );
  console.log(`Wrote ${saved.size} pictures to assets/${DIRS.regions}, assets/${DIRS.groups} and ${MAP_OUT}`);
  server.close();
  process.exit(0);
}

server.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT} in a browser to render the muscle pictures…`);
});
