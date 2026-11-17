// Turns a reel file (reels/<id>.mjs) into the exact timeline the runtime draws. A reel file
// exports `default (kit) => reel`; the kit puts things on spoken words and fills numbers from the
// app's own data, so nothing is typed in by hand.

import { existsSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, extname, isAbsolute, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { ROOT } from '../../fonts.mjs';
import { appData } from './app-data.mjs';
import { probeRecording, readProbe } from './probe.mjs';
import { readVoice, voiceKit } from './voice.mjs';

const require = createRequire(join(ROOT, 'package.json'));
const sharp = require('sharp');
const HERE = dirname(fileURLToPath(import.meta.url));
export const REELS = join(HERE, '..', 'reels');
const ICON = join(ROOT, 'assets', 'store', 'motion', 'brand', 'app-icon-512.png');
// the same icon in the atlas green, for a food/nutrition reel's end card (end.tone: 'green')
const ICON_GREEN = join(ROOT, 'assets', 'store', 'motion', 'brand', 'app-icon-512-green.png');
const IMAGE = new Set(['.jpg', '.jpeg', '.png', '.webp']);

export const abs = (p) => (isAbsolute(p) ? p : join(ROOT, p));

/** "1,200+" style: a round number the app is sure to have (counts that grow over time). */
export function atLeast(n) {
  if (n < 100) return { value: n, suffix: '' };
  const step = n < 1000 ? 100 : n < 10000 ? 100 : 1000;
  return { value: Math.floor(n / step) * step, suffix: '+' };
}

export async function makeKit() {
  const data = await appData();
  return {
    data,
    /** Voice timing helpers for an audio file analysed with `reel.mjs voice`. */
    voice(path) {
      const v = readVoice(abs(path));
      if (!v) throw new Error(`No word timings for ${path}. Run: node scripts/store/atlas-reel/reel.mjs voice "${path}" --script "…"`);
      return voiceKit(v);
    },
    /** What `reel.mjs probe` found in a recording (picks, cuts, calm stretches), or null. */
    probe(path) {
      return readProbe(abs(path));
    },
    /** A count from the app with its provenance: count('exercises') → { value: 1200, suffix: '+', exact: 1251 }. */
    count(name) {
      const exact = data.counts[name];
      if (exact == null) throw new Error(`No count "${name}" (have: ${Object.keys(data.counts).join(', ')})`);
      const exactNames = new Set(['muscles', 'nutrients']);
      const r = exactNames.has(name) ? { value: exact, suffix: '' } : atLeast(exact);
      return { ...r, exact, source: `app data: ${name}` };
    },
  };
}

/** Reel time at which a shot shows a given source time. */
export const reelTimeOf = (shot, src) => shot.start + (src - shot.from) / (shot.rate ?? 1);

export async function loadReel(id) {
  const file = join(REELS, `${id}.mjs`);
  if (!existsSync(file)) throw new Error(`No reel "${id}" (looked for ${file})`);
  const mod = await import(`${pathToFileURL(file).href}?v=${Date.now()}`);
  const kit = await makeKit();
  const raw = typeof mod.default === 'function' ? await mod.default(kit) : mod.default;
  return resolve(id, raw, kit);
}

async function resolve(id, raw, kit) {
  const files = { '/brand/icon.png': ICON, '/brand/icon-green.png': ICON_GREEN };
  const meta = { probes: {}, sources: [], kit, raw, mediaFiles: {} };
  const voice = raw.voice ? kit.voice(raw.voice) : null;
  if (voice) files['/voice'] = abs(raw.voice);
  meta.voice = voice;
  meta.voiceChecks = raw.voice ? readVoice(abs(raw.voice)).checks ?? null : null;

  // media: recordings (probed for crop, picks and cuts) and still images
  const media = {};
  for (const [key, m] of Object.entries(raw.media ?? {})) {
    const path = abs(typeof m === 'string' ? m : m.file);
    if (!existsSync(path)) throw new Error(`media "${key}": no file ${path}`);
    const ext = extname(path).toLowerCase();
    const url = `/media/${key}${ext}`;
    files[url] = path;
    meta.mediaFiles[key] = path;
    if (IMAGE.has(ext)) {
      const im = await sharp(path).metadata();
      media[key] = { url, type: 'image', width: im.width, height: im.height, crop: m.crop ?? null, mtime: statSync(path).mtimeMs };
    } else {
      let probe = readProbe(path);
      if (!probe) {
        console.log(`  probing ${path} (first use)…`);
        probe = (await probeRecording(path)).probe;
      }
      meta.probes[key] = probe;
      const crop = m.crop === false ? null : m.crop ?? probe.crop;
      media[key] = { url, type: 'video', width: probe.width, height: probe.height, duration: probe.duration, crop, kind: m.kind ?? probe.kind };
    }
  }

  const duration = raw.duration ?? (voice ? Math.round((voice.duration + 0.6) * 100) / 100 : 15);
  const shots = (raw.shots ?? []).map((s, i) => ({ id: s.id ?? `shot-${i + 1}`, rate: 1, from: 0, enter: i ? 'dissolve' : 'cut', ...s }));

  const titles = [...(raw.titles ?? [])].sort((a, b) => a.at - b.at).map((tt, i, list) => {
    const until = tt.until ?? list[i + 1]?.at ?? raw.end?.at ?? duration;
    const out = { anim: 'rise', tone: 'crimson', ...tt, until };
    if (out.anim === 'words' && voice) {
      // each word appears as it is said; separators (·, —) arrive with the word after them
      const times = voice.timesFor(out.text, out.at);
      for (let k = times.length - 1, next = null; k >= 0; k--) {
        if (times[k] == null) times[k] = next;
        else next = times[k];
      }
      let last = out.at;
      out.wordTimes = times.map((x) => (x == null ? (last += 0.12) : (last = x)));
    }
    return out;
  });

  const beats = (raw.beats ?? []).map((b, i) => {
    const out = { id: b.id ?? `${b.type}-${i + 1}`, ...b };
    if (b.type === 'counter') {
      const v = typeof b.value === 'object' ? b.value : { value: b.value };
      out.value = v.value;
      out.suffix = b.suffix ?? v.suffix ?? '';
      out.source = v.source ?? b.source ?? null;
    }
    if (b.type === 'panel') {
      const c = { ...b.content };
      out.top = b.top ?? (c.kind === 'bars' ? 430 : 560);
      if (c.kind === 'ladder') c.steps = c.steps.map((it) => ({ ...it, startUrl: `/pictures/${it.start}`, endUrl: `/pictures/${it.end}` }));
      if (c.kind === 'picks') {
        c.items = c.items.map((it) => ({ ...it, startUrl: `/pictures/${it.start}`, endUrl: `/pictures/${it.end}` }));
        if (c.count && typeof c.count.value === 'object') c.count = { ...c.count, ...c.count.value, value: c.count.value.value };
      }
      out.content = c;
    }
    return out;
  });

  let end = null;
  if (raw.end) {
    const e = raw.end;
    const words = (e.words ?? []).map((w) => {
      if (typeof w === 'object') return w;
      const first = w.split(' ')[0];
      let at = e.at + 0.6;
      try { at = voice ? voice.word(first, { after: e.at - 0.3 }) : at; } catch { /* not spoken: placed after the name */ }
      return { text: w, at };
    });
    const tiles = e.tiles === 'counts' ? [
      { ...kit.count('muscles'), label: 'muscles', tone: 'crimson' },
      { ...kit.count('exercises'), label: 'exercises', tone: 'crimson' },
      { ...kit.count('foods'), label: 'foods', tone: 'green' },
      { ...kit.count('nutrients'), label: 'nutrients', tone: 'green' },
    ] : e.tiles ?? null;
    let medallion = null;
    if (e.medallion) {
      const m = media[e.medallion.media];
      if (!m || m.type !== 'image') throw new Error('end.medallion needs an image media (a still of the 3D).');
      medallion = { url: m.url, width: m.width, height: m.height, x: e.medallion.x, y: e.medallion.y, size: e.medallion.size ?? 700 };
    }
    end = { variant: 'tiles', cta: 'Free on Google Play', ...e, words, tiles, medallion, iconUrl: e.tone === 'green' ? '/brand/icon-green.png' : '/brand/icon.png' };
  }

  const reel = {
    id, title: raw.title ?? id, concept: raw.concept ?? '', duration,
    voice: voice ? { url: '/voice', words: voice.words, phrases: voice.phrases, source: readVoice(abs(raw.voice)).source } : null,
    media, shots, titles, beats, end,
    // a web/Reddit cut may widen the text area: { t, b } (no platform buttons over the frame there)
    safe: raw.safe ?? null,
    abOf: raw.abOf ?? null,
  };
  return { reel, files, meta };
}
