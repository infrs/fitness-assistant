// Renders the start and end pictures of exercises: the app's own 3D body (its muscles and bones,
// the main muscles in crimson, the ones that help in a paler red) posed as in scripts/exercise-poses-3d.ts, with its equipment.
//
// The model has no skeleton, so the page gives it one: it finds the joints from the model's
// bones (the top of each femur for the hip, the ends of the tibia and fibula for the ankle, and
// so on), ties every bone to one part of the skeleton and every muscle vertex to the part it lies
// along, blended with the next one near a joint, then bends it into each pose.
//
// Rendering needs WebGL, which Node doesn't have: run this, open the printed address in a
// browser, and the page renders every picture and sends it back.
//
//   npm run data:exercise-pictures [-- --only Pushups,Pullups] [-- --joints] [-- --compose]
//
// Writes assets/exercise-pictures/<exercise>-<start|end>.webp, cropped alike so the two line up,
// src/components/exercises/exercisePictures.generated.ts, and contact sheets to check them in
// data/raw/exercise-pictures/sheet-<n>.png. --joints renders the body standing, front and side,
// with its joints marked, to check the skeleton; --compose redoes the files from the last
// renders without rendering again. Like the model, the pictures are CC BY-SA 4.0.

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { join, normalize } from 'node:path';
import sharp, { type OverlayOptions } from 'sharp';
import { MUSCLE_GROUP_BY_MUSCLE, subMusclesOf } from '../src/data/muscles.ts';
import { ORGAN_PARTS } from '../src/data/organs.ts';
import type { ExercisesFile, Muscle } from '../src/data/types.ts';
import { ISOLATION } from './exercise-helpers.ts';
import { EXERCISE_POSES_3D } from './exercise-poses-3d.ts';
import { ANATOMY_MODEL_OUT, OUT_DIR, RAW_DIR, ROOT } from './lib/paths.ts';

const PORT = 8791;
const RENDERS = join(RAW_DIR, 'exercise-pictures');
const ASSETS = join(ROOT, 'assets', 'exercise-pictures');
const MAP_OUT = join(ROOT, 'src', 'components', 'exercises', 'exercisePictures.generated.ts');
const THREE_DIR = join(ROOT, 'node_modules', 'three');
const jointsOnly = process.argv.includes('--joints');
const onlyAt = process.argv.indexOf('--only');
const only = onlyAt > 0 ? new Set(process.argv[onlyAt + 1].split(',')) : null;

// --model <file> renders from another copy of the model, e.g. the committed one while the working copy is mid-change.
const modelAt = process.argv.indexOf('--model');
const base64 = readFileSync(modelAt > 0 ? process.argv[modelAt + 1] : ANATOMY_MODEL_OUT, 'utf8').match(/'([A-Za-z0-9+/=]+)'/)?.[1];
if (!base64) throw new Error(`No model found in ${ANATOMY_MODEL_OUT}; run npm run data:anatomy first.`);
const glb = Buffer.from(base64, 'base64');

const { exercises } = JSON.parse(readFileSync(join(OUT_DIR, 'exercises.json'), 'utf8')) as ExercisesFile;
const byId = new Map(exercises.map((e) => [e.id, e]));
for (const id of Object.keys(EXERCISE_POSES_3D)) if (!byId.has(id)) throw new Error(`No exercise ${id} in exercises.json`);
const musclesOf = (id: string, which: 'primary' | 'secondary') =>
  (byId.get(id)?.[which] ?? []).flatMap((m: Muscle) => subMusclesOf(MUSCLE_GROUP_BY_MUSCLE[m].id).map((s) => `muscle-${s.id}`));

const ids = Object.keys(EXERCISE_POSES_3D).filter((id) => !only || only.has(id));
// Every picture shows its helper muscles too, unless the exercise really has none (scripts/exercise-helpers.ts).
const noHelpers = ids.filter((id) => !ISOLATION.has(id) && !(byId.get(id)?.secondary ?? []).some((m) => !byId.get(id)?.primary.includes(m)));
if (noHelpers.length) throw new Error(`No helper muscles for ${noHelpers.join(', ')}: add them to scripts/exercise-helpers.ts and run npm run data:exercises.`);
const setup = {
  jointsOnly,
  bones: ORGAN_PARTS.filter((p) => p.kind === 'bone').map((p) => `organ-${p.id}`),
  poses: Object.fromEntries(ids.map((id) => [id, EXERCISE_POSES_3D[id]])),
  highlight: Object.fromEntries(ids.map((id) => [id, musclesOf(id, 'primary')])),
  // The muscles that help, minus any the exercise also works as a main one.
  secondary: Object.fromEntries(ids.map((id) => [id, musclesOf(id, 'secondary').filter((m) => !musclesOf(id, 'primary').includes(m))])),
  size: 720,
  // As in the muscle-group pictures (scripts/render-group-images.ts), and equipment in dark greys.
  colors: { highlight: '#8f1a2e', secondary: '#c98d8f', muscle: '#b8ae9f', bone: '#e4dccd', metal: '#5a5852', plate: '#34332f', frame: '#6f6c66', pad: '#3a3835', step: '#c9c3b6' },
};

const PAGE = /* html */ `<!doctype html>
<html>
<head><title>Posing the body…</title></head>
<body style="margin:0;background:#111;color:#eee;font:14px system-ui">
<p id="status">Loading…</p>
<script type="importmap">{ "imports": { "three": "/three/build/three.module.js", "three/addons/": "/three/examples/jsm/" } }</script>
<script type="module" src="/page.js"></script>
</body>
</html>`;

const SCRIPT = readFileSync(join(import.meta.dirname, 'render-exercise-pictures.page.js'), 'utf8');

mkdirSync(RENDERS, { recursive: true });
mkdirSync(ASSETS, { recursive: true });
const expected = jointsOnly ? ['joints-front', 'joints-side'] : ids.flatMap((id) => [`${id}-start`, `${id}-end`]);
const saved = new Set<string>();
let clipsDone = false;

/**
 * Writes a file, trying again a few times: on Windows a write now and then fails for a moment
 * ("Invalid argument") while something else, like a file watcher, has the file open.
 */
async function writeRetrying(file: string, data: Buffer) {
  for (let attempt = 1; ; attempt++) {
    try {
      return writeFileSync(file, data);
    } catch (error) {
      if (attempt === 5) throw error;
      await new Promise((resolve) => setTimeout(resolve, 200 * attempt));
    }
  }
}

/** Says where the equipment cuts into the body, from the page's count (clips.json). */
function printClips() {
  const clips = JSON.parse(readFileSync(join(RENDERS, 'clips.json'), 'utf8')) as Record<string, string[]>;
  const found = Object.entries(clips).filter(([, list]) => list.length);
  console.log(found.length ? 'Equipment cutting into the body:' : 'No equipment cuts into the body.');
  for (const [shot, list] of found) for (const line of list) console.log(`  ${shot}: ${line}`);
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? '/', `http://localhost:${PORT}`);
  const send = (type: string, body: string | Buffer) => {
    res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' });
    res.end(body);
  };
  if (url.pathname === '/') return send('text/html', PAGE);
  if (url.pathname === '/page.js') return send('text/javascript', SCRIPT);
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
  const save = url.pathname.match(/^\/save\/([A-Za-z0-9_.-]+)$/);
  const report = url.pathname === '/log' || url.pathname === '/clips';
  if (req.method === 'POST' && (report || (save && expected.includes(save[1])))) {
    const chunks: Buffer[] = [];
    req.on('data', (chunk: Buffer) => chunks.push(chunk));
    req.on('end', async () => {
      const name = save ? `${save[1]}.png` : `${url.pathname.slice(1)}.json`;
      writeFileSync(join(RENDERS, name), Buffer.concat(chunks));
      console.log(`  ${name}`);
      res.writeHead(200).end();
      if (save) saved.add(save[1]);
      if (url.pathname === '/clips') {
        clipsDone = true;
        printClips();
      }
      if (saved.size === expected.length && (jointsOnly || clipsDone)) await finish();
    });
    return;
  }
  res.writeHead(404).end();
});

/** Where a picture's body and equipment are (not the faint shadow). */
async function contentBox(file: string) {
  const { data, info } = await sharp(file).raw().toBuffer({ resolveWithObject: true });
  const box = { left: info.width, top: info.height, right: 0, bottom: 0, width: info.width, height: info.height };
  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      if (data[(y * info.width + x) * 4 + 3] < 90) continue;
      box.left = Math.min(box.left, x);
      box.right = Math.max(box.right, x);
      box.top = Math.min(box.top, y);
      box.bottom = Math.max(box.bottom, y);
    }
  }
  return box;
}

/** Shapes the pictures keep to, as the plates on the exercise page: no taller than wide, nor flatter than 9 by 5. */
const NARROWEST = 0.85;
const WIDEST = 1.8;
const OUT_WIDTH = 480;

async function finish() {
  if (jointsOnly) return done();
  const aspects: Record<string, number> = {};
  for (const id of Object.keys(EXERCISE_POSES_3D)) {
    const files = ['start', 'end'].map((which) => join(RENDERS, `${id}-${which}.png`));
    if (!files.every(existsSync)) continue;
    // Both cropped to the same box, so the body stays put between them.
    const boxes = await Promise.all(files.map(contentBox));
    let left = Math.min(...boxes.map((b) => b.left));
    let right = Math.max(...boxes.map((b) => b.right));
    let top = Math.min(...boxes.map((b) => b.top));
    const bottom = Math.max(...boxes.map((b) => b.bottom));
    const pad = Math.round(Math.max(right - left, bottom - top) * 0.05);
    left -= pad;
    right += pad;
    top -= pad;
    let width = right - left;
    let height = bottom + pad - top;
    if (width / height < NARROWEST) {
      const grow = Math.round((height * NARROWEST - width) / 2);
      left -= grow;
      width += 2 * grow;
    } else if (width / height > WIDEST) {
      const grow = Math.round(width / WIDEST - height);
      top -= grow;
      height += grow;
    }
    aspects[id] = width / height;
    for (const [i, file] of files.entries()) {
      const which = i === 0 ? 'start' : 'end';
      // Room beyond the render's edge stays clear.
      const extended = await sharp(file)
        .extend({ top: 400, bottom: 400, left: 400, right: 400, background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer();
      await sharp(extended)
        .extract({ left: left + 400, top: top + 400, width, height })
        .resize(OUT_WIDTH)
        // The body at full quality; the transparency (background and floor shadow) needs far less,
        // and 50 keeps the shadow's soft edge while making the files about 30% smaller.
        .webp({ quality: 82, alphaQuality: 50, effort: 6 })
        .toBuffer()
        .then((webp) => writeRetrying(join(ASSETS, `${id}-${which}.webp`), webp));
    }
  }
  const lines = Object.keys(aspects)
    .map(
      (id) =>
        `  '${id}': {\n    start: require('../../../assets/exercise-pictures/${id}-start.webp'),\n    end: require('../../../assets/exercise-pictures/${id}-end.webp'),\n    aspect: ${aspects[id].toFixed(3)},\n  },`,
    )
    .join('\n');
  writeFileSync(
    MAP_OUT,
    `// Generated by scripts/render-exercise-pictures.ts — do not edit.
// The start and end of exercises, on the 3D body. Like the model they're rendered from, they're
// licensed under CC BY-SA 4.0 (adapted from Z-Anatomy, based on BodyParts3D).

import type { ImageSourcePropType } from 'react-native';

export interface ExercisePictures {
  start: ImageSourcePropType;
  end: ImageSourcePropType;
  /** Width over height, the same for both. */
  aspect: number;
}

export const EXERCISE_PICTURES: Record<string, ExercisePictures> = {
${lines}
};
`,
  );
  console.log(`Wrote ${Object.keys(aspects).length * 2} pictures to ${ASSETS} and ${MAP_OUT}`);
  await sheets(Object.keys(aspects), aspects);
  done();
}

/** Every exercise's two pictures on paper, six exercises to a sheet, to check them. */
async function sheets(list: string[], aspects: Record<string, number>) {
  const CELL = 260;
  const GAP = 14;
  const TITLE = 30;
  for (let page = 0; page * 6 < list.length; page++) {
    const pageIds = list.slice(page * 6, page * 6 + 6);
    const width = GAP + 4 * (CELL + GAP);
    const rowHeight = (id: string) => Math.round(CELL / aspects[id]);
    const rows = [pageIds.slice(0, 2), pageIds.slice(2, 4), pageIds.slice(4, 6)].filter((r) => r.length);
    const heights = rows.map((r) => Math.max(...r.map(rowHeight)));
    const height = GAP + heights.reduce((sum, h) => sum + TITLE + h + GAP, 0);
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#f7f6f2"/>`;
    const layers: OverlayOptions[] = [];
    let y = GAP;
    for (const [r, row] of rows.entries()) {
      for (const [k, id] of row.entries()) {
        const x = GAP + k * 2 * (CELL + GAP);
        svg += `<text x="${x}" y="${y + 20}" font-family="Georgia" font-size="16" fill="#1a1a18">${(byId.get(id)?.name ?? id).replace(/&/g, '&amp;').replace(/</g, '&lt;')}</text>`;
        for (const [i, which] of ['start', 'end'].entries()) {
          const cx = x + i * (CELL + GAP);
          const h = rowHeight(id);
          svg += `<rect x="${cx}" y="${y + TITLE}" width="${CELL}" height="${h}" rx="10" fill="#ffffff" stroke="#d6d4cc"/>`;
          layers.push({ input: await sharp(join(ASSETS, `${id}-${which}.webp`)).resize(CELL, h).png().toBuffer(), left: cx, top: y + TITLE });
        }
      }
      y += TITLE + heights[r] + GAP;
    }
    svg += '</svg>';
    const out = join(RENDERS, `sheet-${page + 1}.png`);
    await sharp(Buffer.from(svg)).composite(layers).png().toFile(out);
    console.log(`  ${out}`);
  }
}

function done() {
  console.log(`Rendered ${saved.size} pictures in ${RENDERS}`);
  if (server.listening) server.close();
  process.exit(0);
}

if (process.argv.includes('--compose')) {
  await finish();
} else {
  server.listen(PORT, () => {
    console.log(`Open http://localhost:${PORT} in a browser to pose and render the body…`);
  });
}
