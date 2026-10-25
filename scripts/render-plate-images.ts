// Renders the three pictures on the home screen's Body Anatomy plate: the upper body as its
// muscles, its organs, and its bones, from one camera, so the plate can sweep from one layer to
// the next like the layers of the 3D body. Muscles are in the muscle crimson of the atlas, organs
// in the colours the 3D body gives them, bones the colour of bone.
//
// Rendering needs WebGL, which Node doesn't have, so like render-group-images.ts this serves a
// small page that does the rendering in a browser: run it, open the printed address in any
// browser, and the page draws the pictures, sends them back, and the script writes them and exits.
//
//   npm run data:plate-images
//
// Writes assets/home-plates/<layer>.webp (transparent background), each with a .json note of
// where it came from. Rerun after rebuilding the 3D model. Like the model, they're CC BY-SA 4.0.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, normalize } from 'node:path';
import { ORGAN_PARTS } from '../src/data/organs.ts';
import { ANATOMY_MODEL_OUT, ROOT } from './lib/paths.ts';

const PORT = 8791;
const OUT = join(ROOT, 'assets', 'home-plates');
const THREE_DIR = join(ROOT, 'node_modules', 'three');
const VIEWER = join(ROOT, 'src', 'components', 'anatomy', 'AnatomyViewer.tsx');

const base64 = readFileSync(ANATOMY_MODEL_OUT, 'utf8').match(/'([A-Za-z0-9+/=]+)'/)?.[1];
if (!base64) throw new Error(`No model found in ${ANATOMY_MODEL_OUT}; run npm run data:anatomy first.`);
const glb = Buffer.from(base64, 'base64');

/** A `name: '#rrggbb'` table from the 3D viewer's source, so the organs keep the viewer's colours. */
function colorTable(name: string): Record<string, string> {
  const block = readFileSync(VIEWER, 'utf8').match(new RegExp(`const ${name}[^=]*= \\{([^}]*)\\}`))?.[1];
  if (!block) throw new Error(`No ${name} table in ${VIEWER}`);
  return Object.fromEntries([...block.matchAll(/(\w+): '(#[0-9a-f]{6})'/g)].map((m) => [m[1], m[2]]));
}
const KIND_COLORS = colorTable('KIND_COLORS');
const PART_COLORS = colorTable('PART_COLORS');

const organColors = Object.fromEntries(
  ORGAN_PARTS.filter((p) => p.kind !== 'bone' && p.kind !== 'lymph').map((p) => [
    `organ-${p.id}`,
    PART_COLORS[p.id] ?? KIND_COLORS[p.kind],
  ]),
);

const setup = {
  layers: ['muscles', 'organs', 'bones'],
  bones: ORGAN_PARTS.filter((p) => p.kind === 'bone').map((p) => `organ-${p.id}`),
  organColors,
  // The upper body, head to hips and shoulder to shoulder, framed the same way for every layer.
  frame: ['skull', 'ribs', 'hip_bone', 'clavicle', 'humerus'].map((id) => `organ-${id}`),
  // A little wider than tall, like the plate's window.
  width: 600,
  height: 660,
  // Lit, the muscles come out near the app's crimson (#9e1b32), and bones a warm bone white.
  colors: { muscle: '#8f1a2e', bone: '#e4dccd', boneAlone: '#d9ccb4' },
};

const PAGE = /* html */ `<!doctype html>
<html>
<head><title>Rendering plate pictures…</title></head>
<body style="margin:0;background:#111;color:#eee;font:14px system-ui">
<p id="status">Rendering…</p>
<script type="importmap">{ "imports": { "three": "/three/build/three.module.js", "three/addons/": "/three/examples/jsm/" } }</script>
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const status = document.getElementById('status');
const { layers, bones, organColors, frame, width, height, colors } = await (await fetch('/setup.json')).json();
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
const box = new THREE.Box3();
gltf.scene.traverse((object) => {
  if (!object.isMesh) return;
  object.material = new THREE.MeshStandardMaterial({ roughness: 0.5, metalness: 0, envMapIntensity: 0.3, side: THREE.DoubleSide });
  meshes.push(object);
  if (frame.includes(object.name)) box.expandByObject(object);
});

// One camera for every layer, a little to the body's left, so the pictures line up.
const center = box.getCenter(new THREE.Vector3());
const size = box.getSize(new THREE.Vector3());
const azimuth = THREE.MathUtils.degToRad(18);
const elevation = 0.08;
const toCamera = new THREE.Vector3(Math.sin(azimuth) * Math.cos(elevation), Math.sin(elevation), Math.cos(azimuth) * Math.cos(elevation));
const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
const distance = Math.max(size.y / 2 / tan, size.x / 2 / (tan * camera.aspect)) * 1.12 + size.z / 2;
camera.position.copy(center).addScaledVector(toCamera, distance);
camera.lookAt(center);
const sideways = toCamera.clone().negate().cross(new THREE.Vector3(0, 1, 0)).normalize();
const up = sideways.clone().cross(toCamera.clone().negate()).normalize();
key.position.copy(center).addScaledVector(toCamera, 3).addScaledVector(sideways, 1.5).addScaledVector(up, 2.5);
key.target.position.copy(center);
rim.position.copy(center).addScaledVector(toCamera, -3).addScaledVector(sideways, -1.5).addScaledVector(up, 1.5);
rim.target.position.copy(center);

for (const layer of layers) {
  for (const mesh of meshes) {
    const isMuscle = mesh.name.startsWith('muscle-');
    const isBone = boneNodes.has(mesh.name);
    const organ = organColors[mesh.name];
    mesh.visible = layer === 'muscles' ? isMuscle || isBone : layer === 'organs' ? Boolean(organ) : isBone;
    mesh.material.color.set(isMuscle ? colors.muscle : organ ?? (layer === 'bones' ? colors.boneAlone : colors.bone));
  }
  renderer.render(scene, camera);
  const image = await new Promise((resolve) => renderer.domElement.toBlob(resolve, 'image/webp', 0.9));
  await fetch('/save/' + layer, { method: 'POST', body: image });
  status.textContent = 'Rendered ' + layer;
}
status.textContent = 'Done. You can close this page.';
document.title = 'Done';
</script>
</body>
</html>`;

mkdirSync(OUT, { recursive: true });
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
  const layer = url.pathname.match(/^\/save\/([a-z]+)$/)?.[1];
  if (req.method === 'POST' && layer && setup.layers.includes(layer)) {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', () => {
      const file = join(OUT, `${layer}.webp`);
      writeFileSync(file, Buffer.concat(chunks));
      writeFileSync(
        `${file}.json`,
        `${JSON.stringify(
          {
            prompt: `Origin: rendered by scripts/render-plate-images.ts (npm run data:plate-images) from the app's 3D body model (adapted from Z-Anatomy, based on BodyParts3D; CC BY-SA 4.0). The upper body's ${layer} from the front and a little to the side, for the home screen's Body Anatomy plate, transparent background, ${setup.width}x${setup.height}.`,
            createdAt: new Date().toISOString(),
          },
          null,
          2,
        )}\n`,
      );
      saved.add(layer);
      console.log(`  assets/home-plates/${layer}.webp`);
      res.writeHead(200).end();
      if (saved.size === setup.layers.length) {
        console.log(`Wrote ${saved.size} pictures to assets/home-plates`);
        server.close();
        process.exit(0);
      }
    });
    return;
  }
  res.writeHead(404).end();
});

server.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT} in a browser to render the plate pictures…`);
});
