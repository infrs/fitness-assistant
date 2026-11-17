// Checks on the timeline itself, before anything is drawn. Each rule is a mistake the owner
// flagged once (references/lessons.md in the atlas-reel skill). Frame checks are in runtime/lint.js.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { reelTimeOf } from './spec.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const HISTORY = join(HERE, '..', 'history.json');
const PLATE_SCALE = 820 / 1080;

export function readHistory() {
  return existsSync(HISTORY) ? JSON.parse(readFileSync(HISTORY, 'utf8')) : [];
}
export function addHistory(entry) {
  const list = readHistory().filter((h) => h.id !== entry.id);
  list.push(entry);
  writeFileSync(HISTORY, `${JSON.stringify(list, null, 2)}\n`);
}

/** The moves a reel uses, to keep reels from repeating each other. */
export function fingerprint(reel) {
  const f = new Set();
  for (const tt of reel.titles) f.add(`title:${tt.anim}`);
  reel.shots.forEach((s, i) => { if (i) f.add(`enter:${s.enter}`); });
  for (const b of reel.beats) {
    if (b.type === 'panel') f.add(`panel:${b.content.kind}:${b.content.variant ?? 'default'}:${b.enter ?? 'rise'}`);
    else f.add(`${b.type}:${b.variant ?? 'default'}`);
  }
  if (reel.end) f.add(`end:${reel.end.variant}`);
  return [...f].sort();
}
const jaccard = (a, b) => {
  const A = new Set(a), B = new Set(b);
  const inter = [...A].filter((x) => B.has(x)).length;
  return inter / (A.size + B.size - inter || 1);
};

export function checkSpec({ reel, meta }) {
  const out = [];
  const add = (level, rule, msg) => out.push({ level, rule, msg });
  const voice = meta.voice;

  // titles: short, on their words, held long enough to read
  reel.titles.forEach((tt) => {
    const n = tt.text.split(/\s+/).filter(Boolean).length;
    if (n > 6) add('error', 'title-words', `"${tt.text}" has ${n} words; keep titles to 6 or fewer`);
    if (tt.until - tt.at < 1.2) add('error', 'title-hold', `"${tt.text}" shows for ${(tt.until - tt.at).toFixed(2)} s; hold text at least 1.2 s`);
    if (voice) {
      // some word of the title is said while it is up (or just before it appears)
      const said = tt.text.toLowerCase().replace(/[^a-z0-9' ]/g, ' ').split(/\s+/).filter((w) => w.length > 2);
      const near = said.some((w) => voice.words.some((x) => x.w.toLowerCase().replace(/[^a-z0-9']/g, '') === w && x.start >= tt.at - 0.6 && x.start <= Math.min(tt.until, tt.at + 3)));
      if (said.length && !near) add('warn', 'title-sync', `none of the words of "${tt.text}" is said while it is up (${tt.at.toFixed(2)}–${tt.until.toFixed(2)} s)`);
    }
  });
  if (reel.titles[0] && reel.titles[0].at > 0.02) add('warn', 'hook', 'the first title is not on frame 1; the hook should be readable from the first frame');

  // shots: calm camera, no fast 3D, no punch-ins on phone footage, never across a hard cut
  for (const s of reel.shots) {
    const m = reel.media[s.media];
    const probe = meta.probes[s.media];
    const rate = s.rate ?? 1;
    if (m.type === 'video' && rate > 1.35) add('error', 'speed', `${s.id} plays at ${rate}×; above 1.35× the 3D camera moves feel rushed`);
    else if (m.type === 'video' && rate > 1.25) add('warn', 'speed', `${s.id} plays at ${rate}×; keep under 1.25× where you can`);
    if (s.cam) {
      for (let i = 1; i < s.cam.length; i++) {
        const [t0, x0, y0, z0] = s.cam[i - 1], [t1, x1, y1, z1] = s.cam[i];
        const dt = Math.max(0.01, t1 - t0);
        const pan = (Math.hypot(x1 - x0, y1 - y0) * PLATE_SCALE * Math.max(z0, z1)) / dt;
        if (pan > 650) add('error', 'camera', `${s.id} camera pans ${Math.round(pan)} px/s (${t0}–${t1} s); keep under 650 px/s, no quick moves`);
        if (Math.abs(z1 - z0) / dt > 0.35) add('error', 'camera', `${s.id} zooms ${(Math.abs(z1 - z0) / dt).toFixed(2)}/s (${t0}–${t1} s); keep under 0.35/s`);
      }
      if (m.kind === 'phone' && Math.max(...s.cam.map((k) => k[3])) > 1.12) add('error', 'phone-punch-in', `${s.id} zooms into a phone recording; show phone footage calm, no punch-ins`);
    }
    if (m.type === 'video') {
      const srcEnd = Math.min(s.hold ?? 1e9, s.from + ((s.end ?? reel.duration) - s.start) * rate);
      if (srcEnd > m.duration + 0.05 && s.hold == null) add('warn', 'runs-out', `${s.id} runs past the end of its recording (${srcEnd.toFixed(2)} > ${m.duration} s); it will freeze on the last frame`);
      for (const j of probe?.jumps ?? []) {
        if (j > s.from + 0.08 && j < srcEnd - 0.02) add('error', 'crosses-cut', `${s.id} plays across a hard cut in the recording at ${j} s (source); end the shot before it or start after it`);
      }
    }
  }

  // keys: appear when the part is picked, and the pick lands on its word
  for (const b of reel.beats.filter((x) => x.type === 'key')) {
    const shot = b.shot ? reel.shots.find((s) => s.id === b.shot) : [...reel.shots].reverse().find((s) => b.at + 0.01 >= s.start);
    const probe = shot && meta.probes[shot.media];
    if (probe?.picks?.length && b.onPick !== false) {
      const src = shot.from + (b.at - shot.start) * (shot.rate ?? 1);
      const pick = probe.picks.reduce((best, p) => (Math.abs(p - src) < Math.abs(best - src) ? p : best), probe.picks[0]);
      const pickAt = reelTimeOf(shot, pick);
      if (Math.abs(pick - src) < 2.5) {
        if (b.at < pickAt - 0.1 || b.at > pickAt + 0.5) add('warn', 'key-on-pick', `${b.id} ("${b.text}") appears at ${b.at.toFixed(2)} s, the pick is at ${pickAt.toFixed(2)} s`);
        if (b.word && voice) {
          const wt = voice.word(b.word, { after: shot.start - 1 });
          if (Math.abs(pickAt - wt) > 0.35) add('warn', 'pick-on-word', `the pick for "${b.text}" lands ${(pickAt - wt).toFixed(2)} s from "${b.word}" (said at ${wt.toFixed(2)} s)`);
        }
      }
    }
  }

  // numbers come from the app, not from memory or screenshots
  for (const b of reel.beats) {
    if (b.type === 'counter' && !b.source) add('warn', 'hand-typed', `${b.id} shows ${b.value} typed by hand; use kit.count(…) or kit.data so it tracks the app`);
    if (b.type === 'panel' && b.content.kind === 'picks' && b.content.items.length > 4) add('error', 'too-many', `${b.id} lists ${b.content.items.length} picks; 4 at most fit`);
    if (b.type === 'panel' && b.content.kind === 'picks' && (b.until - b.at - 0.35) / b.content.items.length < 0.8) add('error', 'too-fast', `${b.id} gives each pick ${((b.until - b.at - 0.35) / b.content.items.length).toFixed(2)} s; a rep needs at least 0.8 s (fewer picks or a longer panel)`);
    if (b.type === 'panel' && b.content.kind === 'bars' && b.until - b.at < 1.9) add('warn', 'too-fast', `${b.id} is up for ${(b.until - b.at).toFixed(2)} s; the chart needs about 2 s to grow and be read`);
    if (b.type === 'counter' && b.until - (b.countAt ?? b.at) < 1.6) add('warn', 'too-fast', `${b.id} counts and leaves in ${(b.until - (b.countAt ?? b.at)).toFixed(2)} s; leave time to read the number`);
    if (b.type === 'panel' && b.content.kind === 'bars' && b.content.rows.length > 6) add('error', 'too-many', `${b.id} has ${b.content.rows.length} rows; 6 at most fit`);
  }
  for (const [key, m] of Object.entries(reel.media)) {
    if (m.type === 'image' && m.mtime && Date.now() - m.mtime > 14 * 864e5) add('warn', 'stale-screenshot', `media "${key}" is a screenshot over two weeks old; the app may show different numbers now`);
  }

  // the voice and the end
  if (voice) {
    if (reel.duration < voice.duration + 0.2) add('error', 'cuts-voice', `the reel (${reel.duration} s) ends before the voice (${voice.duration} s)`);
    if (reel.duration > voice.duration + 1.6) add('warn', 'long-tail', `${(reel.duration - voice.duration).toFixed(1)} s of silence at the end`);
    if (reel.voice.source === 'estimate') add('info', 'voice-estimate', 'word times are estimated from pauses (±0.15 s); ElevenLabs timestamps make them exact');
    if (!meta.voiceChecks) add('warn', 'voice-sound-check', 'the voice has no sound check; run `reel.mjs voice` on it again');
    for (const c of meta.voiceChecks ?? []) {
      if (!c.ok) add('error', 'voice-sound-check', `"${c.text}" expects ${c.expected} s/f/th sounds but the audio there has ${c.heard}: the script is matched to the wrong stretch (fix the script text and re-run voice)`);
    }
  }
  if (!reel.end) add('error', 'no-end', 'no end card');
  else {
    if (reel.end.variant === 'medallion') add('error', 'end-logo', 'the end card must show the app icon (the owner rejected a 3D still in its place); use tiles');
    // the owner: "always have the numbers" (2026-11-16, lesson 25)
    if (reel.end.variant !== 'tiles' || !reel.end.tiles?.length) add('error', 'end-numbers', `the end card must show the app's numbers: use end: { variant: 'tiles', tiles: 'counts' } (this one is "${reel.end.variant}" with ${reel.end.tiles?.length ?? 0} tiles)`);
    const lastScene = Math.max(...reel.shots.map((s) => s.start), ...reel.titles.map((tt) => tt.at));
    if (reel.end.at <= lastScene) add('error', 'end-early', `the end card comes at ${reel.end.at.toFixed(2)} s, before the scene at ${lastScene.toFixed(2)} s (a word said twice? use word(x, { after }))`);
  }

  // variety against the last reels
  const fp = fingerprint(reel);
  const recent = readHistory().filter((h) => h.id !== reel.id && h.id !== reel.abOf).slice(-3);
  for (const h of recent) {
    const sim = jaccard(fp, h.fingerprint);
    if (sim >= 0.75) add('error', 'repeats', `uses nearly the same moves as "${h.id}" (${Math.round(sim * 100)}% alike); pick other variants`);
    else if (sim >= 0.55) add('warn', 'repeats', `${Math.round(sim * 100)}% alike with "${h.id}"; vary a few moves`);
  }
  return out;
}
