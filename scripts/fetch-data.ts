// Downloads the raw source datasets into data/raw (git-ignored).
// Usage: npm run data:fetch [-- --force] [-- --anatomy] [-- --update-wger]
//
// wger is the exception: it is pinned as a trimmed copy in the repo (data/wger-exercises.json),
// so it is only downloaded with --update-wger. Commit the new copy after reviewing the diff.

import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { unzipSync } from 'fflate';
import { EXERCISE_DB, FNDDS, RAW_DIR, SR_LEGACY, WGER, Z_ANATOMY } from './lib/paths.ts';
import { formatSnapshot, trimWger, type WgerApiExercise, type WgerSnapshot } from './lib/wger.ts';

const force = process.argv.includes('--force');

async function download(url: string, dest: string): Promise<Uint8Array> {
  console.log(`Downloading ${url}`);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url} failed: ${res.status} ${res.statusText}`);
  const bytes = new Uint8Array(await res.arrayBuffer());
  await mkdir(dirname(dest), { recursive: true });
  await writeFile(dest, bytes);
  return bytes;
}

/** A USDA FoodData Central download, unzipped next to its folder. */
async function fetchUsda(name: string, source: { url: string; zip: string; dir: string }) {
  if (existsSync(source.dir) && !force) {
    console.log(`${name} already present, skipping (use --force to refresh).`);
    return;
  }
  const zip = await download(source.url, source.zip);
  const files = unzipSync(zip);
  const outRoot = dirname(source.dir);
  for (const [name, data] of Object.entries(files)) {
    if (name.endsWith('/')) continue;
    const dest = join(outRoot, name);
    await mkdir(dirname(dest), { recursive: true });
    await writeFile(dest, data);
  }
  console.log(`Extracted ${Object.keys(files).length} files to ${outRoot}`);
}

async function fetchExercises() {
  if (existsSync(EXERCISE_DB.file) && !force) {
    console.log('Exercise DB already present, skipping (use --force to refresh).');
    return;
  }
  await download(EXERCISE_DB.url, EXERCISE_DB.file);
}

/** Every page of wger's exercise list, trimmed and written over the pinned snapshot. */
async function updateWger() {
  const results: WgerApiExercise[] = [];
  let url: string | null = WGER.url;
  while (url) {
    console.log(`Downloading ${url}`);
    const res = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`GET ${url} failed: ${res.status} ${res.statusText}`);
    const page = (await res.json()) as { next: string | null; results: WgerApiExercise[] };
    results.push(...page.results);
    url = page.next;
  }
  const snapshot: WgerSnapshot = {
    fetchedAt: new Date().toISOString().slice(0, 10),
    source: WGER.url,
    exercises: trimWger(results),
  };
  await writeFile(WGER.snapshot, formatSnapshot(snapshot));
  console.log(`Saved ${results.length} wger exercises to ${WGER.snapshot}. Review the diff and commit it.`);
}

async function reportWger() {
  if (!existsSync(WGER.snapshot)) {
    console.log('The wger snapshot is missing. Run with --update-wger to download it.');
    return;
  }
  const { fetchedAt } = JSON.parse(await readFile(WGER.snapshot, 'utf8')) as WgerSnapshot;
  console.log(`wger is pinned to the copy downloaded on ${fetchedAt} (use --update-wger to replace it).`);
}

// ~200 MB in total, so only needed when rebuilding the 3D body model.
async function fetchZAnatomy() {
  const { commit, ...files } = Z_ANATOMY;
  for (const { url, file } of Object.values(files)) {
    if (existsSync(file) && !force) continue;
    await download(url, file);
  }
  console.log(`Z-Anatomy models present (commit ${commit.slice(0, 7)}).`);
}

await mkdir(RAW_DIR, { recursive: true });
await fetchUsda('SR Legacy', SR_LEGACY);
await fetchUsda('FNDDS', FNDDS);
await fetchExercises();
if (process.argv.includes('--update-wger')) await updateWger();
else await reportWger();
if (process.argv.includes('--anatomy')) await fetchZAnatomy();
