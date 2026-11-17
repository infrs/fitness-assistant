// Times every word of a voiceover. With ElevenLabs timestamps (the "with timestamps" download or
// API response) the times are exact. Without them, the script is matched to the pauses in the
// audio and words are spread by syllables inside each spoken stretch (good to about ±0.15 s).
// Writes <audio>.voice.json next to the audio.

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname } from 'node:path';
import { launch } from '../../cdp.mjs';
import { startServer } from './server.mjs';

export const voicePath = (file) => `${file}.voice.json`;
export function readVoice(file) {
  const p = voicePath(file);
  return existsSync(p) ? JSON.parse(readFileSync(p, 'utf8')) : null;
}

const norm = (w) => w.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9'+]/g, '');

export function syllables(word) {
  const w = word.toLowerCase().replace(/[^a-z0-9]/g, '');
  if (!w) return 0;
  if (/\d/.test(w)) return Math.max(1, Math.round(w.replace(/\D/g, '').length * 1.3));
  let n = (w.match(/[aeiouy]+/g) ?? []).length;
  if (w.length > 2 && w.endsWith('e') && !w.endsWith('le') && n > 1) n--;
  if (w.endsWith('ed') && !/[td]ed$/.test(w) && n > 1) n--;
  return Math.max(1, n);
}

/** Phrases of the script: split at punctuation and line breaks (where a speaker pauses). */
export function phrasesOf(script) {
  const out = [];
  let cur = [];
  for (const tok of script.replace(/…/g, '...').split(/(\s+)/)) {
    if (!tok.trim()) { if (tok.includes('\n') && cur.length) { out.push(cur); cur = []; } continue; }
    cur.push(tok);
    if (/[.!?;:,]$|\.\.\.$|—$/.test(tok)) { out.push(cur); cur = []; }
  }
  if (cur.length) out.push(cur);
  return out.map((words) => ({ text: words.join(' '), words: words.map((w) => ({ w, syl: syllables(w) })) }));
}

export async function envelope(file) {
  const server = await startServer({ reel: {}, files: { '/media/voice': file } });
  const { session, close } = await launch({ port: 9393 });
  try {
    await session.goto(`${server.url}/blank`);
    return await session.evaluate(`(async () => {
      const buf = await fetch('/media/voice').then((r) => r.arrayBuffer());
      const a = await new OfflineAudioContext(1, 48000, 48000).decodeAudioData(buf);
      const d = a.getChannelData(0), win = Math.round(a.sampleRate * 0.01), rms = [], hiss = [];
      for (let i = 0; i < d.length; i += win) {
        let s = 0, h = 0;
        for (let j = i + 2; j < Math.min(i + win, d.length); j++) { s += d[j] * d[j]; const hp = d[j] - 2 * d[j - 1] + d[j - 2]; h += hp * hp; }
        rms.push(Math.sqrt(s / win));
        hiss.push(s > 1e-6 ? h / s : 0); // high-frequency share: s, sh, f, th sounds
      }
      return { duration: a.duration, rms, hiss };
    })()`);
  } finally {
    await close();
    await server.close();
  }
}

function speechSegments(rms) {
  const max = Math.max(...rms);
  const sorted = [...rms].sort((a, b) => a - b);
  const floor = sorted[Math.floor(sorted.length * 0.1)];
  const thr = Math.max(floor * 3, max * 0.035);
  const segs = [];
  let s = -1, quiet = 0;
  for (let i = 0; i < rms.length; i++) {
    if (rms[i] > thr) { if (s < 0) s = i; quiet = 0; }
    else if (s >= 0 && ++quiet >= 10) { segs.push([s / 100, (i - quiet + 1) / 100]); s = -1; quiet = 0; }
  }
  if (s >= 0) segs.push([s / 100, rms.length / 100]);
  return segs.filter(([a, b]) => b - a >= 0.08);
}

/** Matches script phrases to speech stretches (dynamic programming over the pauses). */
function align(phrases, segs) {
  const P = phrases.length, G = segs.length;
  const syl = phrases.map((p) => p.words.reduce((s, w) => s + w.syl, 0));
  const dur = segs.map(([a, b]) => b - a);
  const rate = dur.reduce((a, b) => a + b, 0) / syl.reduce((a, b) => a + b, 0);
  const fit = (D, S) => ((D - S * rate) / (S * rate + 0.3)) ** 2;
  const INF = 1e9;
  const dp = Array.from({ length: P + 1 }, () => new Array(G + 1).fill(INF));
  const from = Array.from({ length: P + 1 }, () => new Array(G + 1).fill(null));
  dp[0][0] = 0;
  for (let i = 0; i < P; i++) {
    for (let j = 0; j < G; j++) {
      if (dp[i][j] >= INF) continue;
      // one phrase over one or more stretches
      let D = 0;
      for (let k = j + 1; k <= G; k++) {
        D += dur[k - 1];
        const c = dp[i][j] + fit(D, syl[i]) + 0.15 * (k - j - 1);
        if (c < dp[i + 1][k]) { dp[i + 1][k] = c; from[i + 1][k] = [i, j]; }
      }
      // several phrases said in one stretch
      let S = syl[i];
      for (let m = i + 2; m <= P; m++) {
        S += syl[m - 1];
        const c = dp[i][j] + fit(dur[j], S) + 0.35 * (m - i - 1);
        if (c < dp[m][j + 1]) { dp[m][j + 1] = c; from[m][j + 1] = [i, j]; }
      }
    }
  }
  if (dp[P][G] >= INF) throw new Error('Could not match the script to the audio; check the script is exactly what was spoken.');
  const blocks = [];
  for (let i = P, j = G; i > 0;) {
    const [pi, pj] = from[i][j];
    blocks.unshift({ phrases: [pi, i], segs: [pj, j] });
    i = pi; j = pj;
  }
  return blocks;
}

function timeWords(phrases, segs, blocks) {
  const words = [];
  const out = phrases.map((p) => ({ text: p.text, start: 0, end: 0 }));
  for (const b of blocks) {
    const ss = segs.slice(b.segs[0], b.segs[1]);
    const total = ss.reduce((s, [a, c]) => s + (c - a), 0);
    const at = (x) => { // x seconds into the block's speech → audio time
      let rest = x;
      for (const [a, c] of ss) { if (rest <= c - a) return a + rest; rest -= c - a; }
      return ss[ss.length - 1][1];
    };
    const list = [];
    for (let pi = b.phrases[0]; pi < b.phrases[1]; pi++) for (const w of phrases[pi].words) list.push({ ...w, phrase: pi });
    const S = list.reduce((s, w) => s + w.syl, 0);
    let acc = 0;
    for (const w of list) {
      const start = at((acc / S) * total);
      acc += w.syl;
      const end = at((acc / S) * total);
      words.push({ w: w.w, start: Math.round(start * 100) / 100, end: Math.round(end * 100) / 100, phrase: w.phrase });
    }
  }
  for (const w of words) {
    const p = out[w.phrase];
    if (!p.start) p.start = w.start;
    p.end = w.end;
  }
  return { words, phrases: out };
}

function fromAlignment(json) {
  const a = json.alignment ?? json.normalized_alignment ?? json;
  const chars = a.characters, st = a.character_start_times_seconds, en = a.character_end_times_seconds;
  if (!chars || !st) throw new Error('Not an ElevenLabs alignment (needs characters and character_start_times_seconds).');
  const words = [];
  let cur = null;
  chars.forEach((ch, i) => {
    if (/\s/.test(ch)) { if (cur) { words.push(cur); cur = null; } return; }
    if (!cur) cur = { w: '', start: st[i], end: en[i] };
    cur.w += ch;
    cur.end = en[i];
  });
  if (cur) words.push(cur);
  // phrases from punctuation
  const phrases = [];
  let p = null;
  words.forEach((w) => {
    if (!p) p = { text: '', start: w.start, end: w.end };
    p.text += (p.text ? ' ' : '') + w.w;
    p.end = w.end;
    w.phrase = phrases.length;
    if (/[.!?;:,]$|\.\.\.$/.test(w.w)) { phrases.push(p); p = null; }
  });
  if (p) phrases.push(p);
  return { words: words.map((w) => ({ ...w, start: Math.round(w.start * 100) / 100, end: Math.round(w.end * 100) / 100 })), phrases };
}

/**
 * A check that needs no speech recognition: phrases with s / sh / f / th / z sounds must show
 * bursts of hiss in the audio where they were placed, and phrases without them must not. A
 * mismatch means the script was matched to the wrong stretch of audio.
 */
export function fricativeCheck(phrases, env) {
  const count = (text) => {
    const w = text.toLowerCase().replace(/[^a-z ]/g, '');
    return (w.match(/sh|ch|th|s|z|f|x/g) ?? []).length;
  };
  // Hiss level that counts as an s/f/th burst. Fixed 1.2 suits a full-band file; an mp3 with its
  // top end cut (ElevenLabs, 2026-11-16 eye voice) never reaches it, so every phrase "heard 0"
  // although the alignment was right. To ask "is the hiss missing?" use the file's own top 15 % of
  // voiced frames when lower; to ask "is there hiss where none belongs?" keep the strict 1.2, or a
  // full-band file hears s-sounds in "no account" (tried on voice-20s).
  const voiced = env.hiss.filter((_, i) => env.rms[i] > 0.003).sort((a, b) => a - b);
  const low = Math.min(1.2, voiced[Math.floor(voiced.length * 0.85)] ?? 1.2);
  const bursts = (a, b, thr) => {
    let n = 0, run = 0;
    for (let i = Math.floor(a * 100); i < Math.ceil(b * 100) && i < env.hiss.length; i++) {
      if (env.hiss[i] > thr && env.rms[i] > 0.003) run++;
      else { if (run >= 2) n++; run = 0; }
    }
    return n + (run >= 2 ? 1 : 0);
  };
  return phrases.map((p, i) => {
    const expected = count(p.text);
    const heard = bursts(p.start - 0.02, p.end + 0.02, low);
    const strict = bursts(p.start - 0.02, p.end + 0.02, 1.2);
    const ok = !((expected >= 2 && heard === 0) || (expected === 0 && strict >= 2));
    return { phrase: i, text: p.text, expected, heard, ok };
  });
}

/** Times the words of `file`; `script` is exactly what was spoken. Writes and returns the result. */
export async function analyseVoice(file, { script, alignment } = {}) {
  const env = await envelope(file);
  let result;
  if (alignment) {
    result = { ...fromAlignment(JSON.parse(readFileSync(alignment, 'utf8'))), source: 'elevenlabs' };
  } else {
    if (!script) throw new Error('Give the script (--script "…" or --script-file) or an ElevenLabs alignment (--alignment).');
    const segs = speechSegments(env.rms);
    const phrases = phrasesOf(script);
    result = { ...timeWords(phrases, segs, align(phrases, segs)), source: 'estimate', segments: segs };
  }
  const voice = { file, duration: Math.round(env.duration * 1000) / 1000, ...result, checks: fricativeCheck(result.phrases, env) };
  writeFileSync(voicePath(file), JSON.stringify(voice, null, 1));
  return voice;
}

/**
 * Cuts a shorter voice out of a longer take, by whole phrases (never mid-word guesses):
 * take = "0:0-2,1,4,6,11-14" → phrase 0 words 0-2, phrases 1, 4 and 6, then 11 to 14 as one
 * stretch (keeping its own pauses). Writes <out>.wav and its word timings.
 */
/** `before`: another timed voice file (e.g. an A/B hook line) placed whole in front of the take. */
export async function spliceVoice(file, take, out, { gap = 0.45, lead = 0.1, tail = 0.5, before = null } = {}) {
  const voice = readVoice(file);
  if (!voice) throw new Error(`Time the words of ${file} first (reel.mjs voice).`);
  const words = voice.words;
  const srcEnv = await envelope(file);
  // inside a phrase, cut at the quietest 10 ms near the estimated word boundary
  const quietest = (t, before, after) => {
    let best = t, low = Infinity;
    for (let i = Math.floor((t - before) * 100); i <= Math.ceil((t + after) * 100); i++) {
      if (i >= 0 && i < srcEnv.rms.length && srcEnv.rms[i] < low) { low = srcEnv.rms[i]; best = i / 100; }
    }
    return best;
  };
  const pieces = take.split(',').map((part) => {
    const [ph, range] = part.split(':');
    const [p0, p1] = ph.split('-').map(Number);
    let ws = words.filter((w) => w.phrase >= p0 && w.phrase <= (p1 ?? p0));
    if (range) { const [w0, w1] = range.split('-').map(Number); ws = ws.slice(w0, (w1 ?? w0) + 1); }
    if (!ws.length) throw new Error(`Nothing in "${part}"`);
    const first = words.indexOf(ws[0]), last = words.indexOf(ws[ws.length - 1]);
    const prevEnd = words[first - 1]?.end ?? 0, nextStart = words[last + 1]?.start ?? voice.duration;
    // cut in the silence around the words: never closer than half way to a neighbouring word
    let from = Math.max(ws[0].start - 0.05, (prevEnd + ws[0].start) / 2);
    let to = Math.min(ws[ws.length - 1].end + 0.08, (ws[ws.length - 1].end + nextStart) / 2);
    const estimated = !!range && voice.source !== 'elevenlabs';
    if (estimated) {
      if (words[first - 1] && words[first - 1].phrase === ws[0].phrase) from = quietest(from, 0.08, 0.08);
      if (words[last + 1] && words[last + 1].phrase === ws[ws.length - 1].phrase) to = quietest(to, 0.12, 0.06);
    }
    return { src: 0, from, to, words: ws, estimated };
  });
  if (before) {
    const bv = readVoice(before);
    if (!bv) throw new Error(`Time the words of ${before} first (reel.mjs voice).`);
    const last = bv.words[bv.words.length - 1];
    pieces.unshift({ src: 1, from: Math.max(0, bv.words[0].start - 0.05), to: Math.min(bv.duration, last.end + 0.08), words: bv.words, estimated: false });
  }
  const server = await startServer({ reel: {}, files: { '/media/voice': file, ...(before ? { '/media/before': before } : {}) }, outDir: dirname(out) });
  const { session, close } = await launch({ port: 9397 });
  let placed;
  try {
    await session.goto(`${server.url}/blank`);
    placed = await session.evaluate(`(async () => {
      const pieces = ${JSON.stringify(pieces.map(({ src, from, to }) => ({ src, from, to })))};
      const dec = async (u) => (await new OfflineAudioContext(1, 48000, 48000).decodeAudioData(await fetch(u).then((r) => r.arrayBuffer()))).getChannelData(0);
      const srcs = [await dec('/media/voice'), ${before ? "await dec('/media/before')" : 'null'}];
      const rate = 48000;
      const total = pieces.reduce((s, p, i) => s + (i ? ${gap} : ${lead}) + (p.to - p.from), 0) + ${tail};
      const dst = new Float32Array(Math.round(total * rate));
      let pos = 0; const at = [];
      pieces.forEach((p, i) => {
        pos += Math.round((i ? ${gap} : ${lead}) * rate);
        at.push(pos / rate);
        const s0 = Math.round(p.from * rate), n = Math.round((p.to - p.from) * rate), f = Math.round(0.012 * rate);
        const src = srcs[p.src];
        for (let k = 0; k < n; k++) dst[pos + k] = (src[s0 + k] ?? 0) * Math.min(1, k / f, (n - k) / f);
        pos += n;
      });
      const wb = new DataView(new ArrayBuffer(44 + dst.length * 2));
      const w = (o, s) => { for (let i = 0; i < s.length; i++) wb.setUint8(o + i, s.charCodeAt(i)); };
      w(0, 'RIFF'); wb.setUint32(4, 36 + dst.length * 2, true); w(8, 'WAVEfmt '); wb.setUint32(16, 16, true); wb.setUint16(20, 1, true); wb.setUint16(22, 1, true);
      wb.setUint32(24, rate, true); wb.setUint32(28, rate * 2, true); wb.setUint16(32, 2, true); wb.setUint16(34, 16, true); w(36, 'data'); wb.setUint32(40, dst.length * 2, true);
      for (let i = 0; i < dst.length; i++) wb.setInt16(44 + i * 2, Math.max(-1, Math.min(1, dst[i])) * 32767, true);
      await fetch('/upload/${basename(out)}', { method: 'POST', body: new Blob([wb.buffer], { type: 'audio/wav' }) });
      return { at, total };
    })()`);
  } finally {
    await close();
    await server.close();
  }
  // word timings of the new file, shifted from the old ones
  const newWords = [], newPhrases = [];
  pieces.forEach((p, i) => {
    const shift = placed.at[i] - p.from;
    let cur = null, curPhrase = null;
    for (const w of p.words) {
      if (w.phrase !== curPhrase) {
        cur = { text: '', start: Math.round((w.start + shift) * 100) / 100, end: 0 };
        newPhrases.push(cur);
        curPhrase = w.phrase;
      }
      cur.text += (cur.text ? ' ' : '') + w.w;
      cur.end = Math.round((w.end + shift) * 100) / 100;
      newWords.push({ w: w.w, start: Math.round((w.start + shift) * 100) / 100, end: Math.round((w.end + shift) * 100) / 100, phrase: newPhrases.length - 1 });
    }
  });
  const env = await envelope(out);
  const result = {
    file: out, duration: Math.round(placed.total * 1000) / 1000, source: voice.source, splicedFrom: file, take, before,
    words: newWords, phrases: newPhrases, checks: fricativeCheck(newPhrases, env),
    estimatedCuts: pieces.some((p) => p.estimated),
  };
  writeFileSync(voicePath(out), JSON.stringify(result, null, 1));
  return result;
}

/** Helpers a reel spec uses to put things on words. */
export function voiceKit(voice) {
  const words = voice.words.map((w) => ({ ...w, n: norm(w.w) }));
  return {
    file: voice.file,
    duration: voice.duration,
    words: voice.words,
    phrases: voice.phrases,
    /** Start of a word: word('heart'), word('it', { after: 3 }), word('free', { n: 2 }). */
    word(text, { after = -1, n = 1 } = {}) {
      const want = norm(text);
      const hits = words.filter((w) => w.n === want && w.start > after);
      if (hits.length < n) throw new Error(`"${text}" is not spoken${after >= 0 ? ` after ${after}s` : ''} (words: ${words.map((w) => w.w).join(' ')})`);
      return hits[n - 1].start;
    },
    wordEnd(text, opts) {
      const s = this.word(text, opts);
      return words.find((w) => w.start === s).end;
    },
    /** A phrase by index or by a word in it: { text, start, end }. */
    phrase(which) {
      if (typeof which === 'number') return voice.phrases[which];
      const s = this.word(which);
      return voice.phrases[words.find((w) => w.start === s).phrase];
    },
    /** Word starts for a title's words, matched in order from `after`. */
    timesFor(textToSay, after) {
      let t = after - 0.3;
      return textToSay.split(' ').map((w) => {
        const want = norm(w);
        const hit = words.find((x) => x.n === want && x.start > t);
        if (hit) { t = hit.start; return hit.start; }
        return null;
      });
    },
  };
}
