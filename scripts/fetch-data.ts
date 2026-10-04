// Downloads the raw source datasets into data/raw (git-ignored).
// Usage: npm run data:fetch [-- --force] [-- --anatomy]

import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { unzipSync } from 'fflate';
import { EXERCISE_DB, RAW_DIR, SR_LEGACY, Z_ANATOMY } from './lib/paths.ts';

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

async function fetchSrLegacy() {
  if (existsSync(SR_LEGACY.dir) && !force) {
    console.log('SR Legacy already present, skipping (use --force to refresh).');
    return;
  }
  const zip = await download(SR_LEGACY.url, SR_LEGACY.zip);
  const files = unzipSync(zip);
  const outRoot = dirname(SR_LEGACY.dir);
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
await fetchSrLegacy();
await fetchExercises();
if (process.argv.includes('--anatomy')) await fetchZAnatomy();
