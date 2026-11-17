// Atlas reels: short vertical promo videos in the Body Atlas "atlas plate + live numbers" style.
// How to make one (ideas, style, rules) is in .claude/skills/atlas-reel/SKILL.md.
//
//   node scripts/store/atlas-reel/reel.mjs import <recording.mp4> --name x  crop to the 3D area, light 1080x1920 copy in the library
//   node scripts/store/atlas-reel/reel.mjs probe <recording.mp4>            what is in a recording (picks, cuts, 3D area)
//   node scripts/store/atlas-reel/reel.mjs frames <recording.mp4> 1.2,3.4  gridded frames, to read positions
//   node scripts/store/atlas-reel/reel.mjs voice <audio> --script "…"       time every word (or --alignment <elevenlabs.json>)
//   (splice --before <timed voice> puts that whole line first, e.g. an A/B hook)
//   node scripts/store/atlas-reel/reel.mjs splice <audio> --take "0:0-2,1,4,6,11-14" --name 12s   a shorter voice, by whole phrases
//   node scripts/store/atlas-reel/reel.mjs check <reel>                     timeline + frame checks, contact sheet
//   node scripts/store/atlas-reel/reel.mjs stills <reel> 1.0,4.2            full-size frames
//   node scripts/store/atlas-reel/reel.mjs play <reel>                      live preview with the voice (prints a URL)
//   node scripts/store/atlas-reel/reel.mjs export <reel>                    the MP4 (refuses while a check fails)
//   node scripts/store/atlas-reel/reel.mjs export <reel> --preview          a copy under ~26 MB to send for review (<reel>-preview.mp4, not in history)
//   node scripts/store/atlas-reel/reel.mjs history                          recent reels and the moves they used
//
// <reel> is a file in scripts/store/atlas-reel/reels/ (without .mjs). Output: assets/store/motion/export/.

import { mkdirSync, readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { launch } from '../cdp.mjs';
import { ROOT } from '../fonts.mjs';
import { addHistory, checkSpec, fingerprint, readHistory } from './lib/check.mjs';
import { importRecording } from './lib/import.mjs';
import { WORK, gridFrames, probeRecording } from './lib/probe.mjs';
import { startServer } from './lib/server.mjs';
import { abs, loadReel } from './lib/spec.mjs';
import { analyseVoice, spliceVoice } from './lib/voice.mjs';

const require = createRequire(join(ROOT, 'package.json'));
const sharp = require('sharp');
const EXPORT = join(ROOT, 'assets', 'store', 'motion', 'export');
const FPS = 30;

const args = process.argv.slice(2);
const cmd = args[0];
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i > 0 ? args[i + 1] : fallback;
};
const flag = (name) => args.includes(`--${name}`);

async function openRender(id, { port = 9395 } = {}) {
  const { reel, files, meta } = await loadReel(id);
  const server = await startServer({ reel, files, outDir: EXPORT });
  const { session, close } = await launch({ port });
  await session.send('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1920, deviceScaleFactor: 1, mobile: false });
  await session.goto(`${server.url}/?mode=render`);
  const ok = await session.waitFor('document.body.dataset.ready === "1" || !!document.body.dataset.error', 60000);
  const error = await session.evaluate('document.body.dataset.error || ""');
  if (!ok || error) {
    await close(); await server.close();
    throw new Error(`The reel page did not start: ${error || 'timed out'}`);
  }
  return {
    reel, meta, server, session,
    renderAt: (t) => session.evaluate(`window.reel.renderAt(${t})`),
    lint: () => session.evaluate('window.reel.lint()'),
    shot: async (scale = 1, quality = 90) => Buffer.from((await session.send('Page.captureScreenshot', { format: 'jpeg', quality, clip: { x: 0, y: 0, width: 1080, height: 1920, scale } })).data, 'base64'),
    async close() { await close(); await server.close(); },
  };
}

const label = (t, bad) => Buffer.from(`<svg width="270" height="480"><rect x="0" y="0" width="${bad ? 270 : 66}" height="${bad ? 480 : 24}" fill="none" stroke="${bad ? '#d00' : 'none'}" stroke-width="8"/><rect width="66" height="24" fill="#ff0"/><text x="4" y="18" font-size="17" font-family="Arial" font-weight="bold">${t.toFixed(1)}</text></svg>`);

async function check(id, { every = 0.2, sheetEvery = 0.5 } = {}) {
  const r = await openRender(id);
  try {
    const problems = checkSpec({ reel: r.reel, meta: r.meta }).map((p) => ({ ...p, at: null }));
    const seen = new Map();
    const tiles = [];
    const badTimes = new Set();
    const d = r.reel.duration;
    for (let i = 0; i * every < d; i++) {
      const t = Math.round(i * every * 100) / 100;
      await r.renderAt(t);
      for (const p of await r.lint()) {
        const k = `${p.rule}|${p.text ?? p.msg}`;
        if (!seen.has(k)) { seen.set(k, { ...p, at: t, count: 0 }); }
        seen.get(k).count++;
        if (p.level === 'error') badTimes.add(t);
      }
      if (Math.abs(t / sheetEvery - Math.round(t / sheetEvery)) < 1e-6) {
        const img = await sharp(await r.shot(0.25, 80)).resize(270, 480).toBuffer();
        const bad = [...badTimes].some((x) => Math.abs(x - t) < every / 2);
        tiles.push(await sharp(img).composite([{ input: label(t, bad), left: 0, top: 0 }]).png().toBuffer());
      }
    }
    problems.push(...seen.values());
    mkdirSync(WORK, { recursive: true });
    const sheet = join(WORK, `${id}-sheet.jpg`);
    const cols = 8;
    await sharp({ create: { width: cols * 270, height: Math.ceil(tiles.length / cols) * 480, channels: 3, background: '#000' } })
      .composite(tiles.map((b, i) => ({ input: b, left: (i % cols) * 270, top: Math.floor(i / cols) * 480 }))).jpeg({ quality: 78 }).toFile(sheet);
    const order = { error: 0, warn: 1, info: 2 };
    problems.sort((a, b) => order[a.level] - order[b.level]);
    console.log(`\n${r.reel.id}: ${r.reel.duration} s, voice ${r.reel.voice?.source ?? 'none'}`);
    console.log(`moves: ${fingerprint(r.reel).join(', ')}`);
    for (const p of problems) {
      const where = p.at != null ? ` @${p.at.toFixed(2)}s${p.count > 1 ? ` (+${p.count - 1} more frames)` : ''}` : '';
      console.log(`  ${p.level.toUpperCase().padEnd(5)} ${p.rule}${where}: ${p.msg}${p.text ? ` [${p.text}]` : ''}`);
    }
    const errors = problems.filter((p) => p.level === 'error').length;
    console.log(`${errors ? `${errors} error(s)` : 'no errors'}; contact sheet: ${sheet}`);
    return { errors, problems, sheet };
  } finally {
    await r.close();
  }
}

async function stills(id, times) {
  const r = await openRender(id);
  try {
    mkdirSync(WORK, { recursive: true });
    for (const t of times) {
      await r.renderAt(t);
      const out = join(WORK, `${id}-${t}.jpg`);
      await sharp(await r.shot(1, 92)).toFile(out);
      const lint = await r.lint();
      console.log(out, lint.length ? lint.map((p) => `${p.level}:${p.rule}`).join(' ') : '');
    }
  } finally {
    await r.close();
  }
}

async function exportReel(id) {
  if (!flag('force')) {
    const { errors } = await check(id, { every: 0.25 });
    if (errors) throw new Error('Fix the errors above first (or pass --force to export anyway).');
  }
  // --preview: a smaller copy to send (Remote Control takes files up to 30 MB); not the final export
  const preview = flag('preview');
  const name = preview ? `${id}-preview` : id;
  const r = await openRender(id, { port: 9396 });
  try {
    const n = Math.round(r.reel.duration * FPS);
    await r.session.evaluate(`(async () => {
      await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/muxer.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
      const audio = ${r.reel.voice ? 'true' : 'false'};
      window.muxer = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: 'avc', width: 1080, height: 1920 },
        ...(audio ? { audio: { codec: 'aac', sampleRate: 48000, numberOfChannels: 1 } } : {}), fastStart: 'in-memory', firstTimestampBehavior: 'offset' });
      window.venc = new VideoEncoder({ output: (c, m) => muxer.addVideoChunk(c, m), error: (e) => (window.failed = String(e)) });
      venc.configure({ codec: 'avc1.640028', width: 1080, height: 1920, bitrate: ${preview ? Math.min(5000000, Math.floor((26e6 * 8) / r.reel.duration)) : 12000000}, framerate: ${FPS}, avc: { format: 'avc' } });
      window.addFrame = async (b64, i) => {
        const bmp = await createImageBitmap(await (await fetch('data:image/jpeg;base64,' + b64)).blob());
        const f = new VideoFrame(bmp, { timestamp: Math.round(i * 1e6 / ${FPS}), duration: Math.round(1e6 / ${FPS}) });
        venc.encode(f, { keyFrame: i % ${FPS} === 0 }); f.close(); bmp.close();
        while (venc.encodeQueueSize > 4) await new Promise((r) => setTimeout(r, 5));
        if (window.failed) throw new Error(window.failed);
        return 1;
      };
      return 1;
    })()`);
    const started = Date.now();
    for (let i = 0; i < n; i++) {
      await r.renderAt(i / FPS);
      const jpg = await r.shot(1, 92);
      await r.session.evaluate(`addFrame(${JSON.stringify(jpg.toString('base64'))}, ${i})`);
      if (i % 90 === 0) console.log(`  frame ${i}/${n} (${Math.round((Date.now() - started) / 1000)} s)`);
    }
    await r.session.evaluate(`(async () => {
      await venc.flush();
      if (${r.reel.voice ? 'true' : 'false'}) {
        const a = await new OfflineAudioContext(1, 48000, 48000).decodeAudioData(await fetch('/voice').then((x) => x.arrayBuffer()));
        const total = Math.round(${r.reel.duration} * 48000);
        const d = new Float32Array(total); d.set(a.getChannelData(0).subarray(0, total));
        const aenc = new AudioEncoder({ output: (c, m) => muxer.addAudioChunk(c, m), error: (e) => (window.failed = String(e)) });
        aenc.configure({ codec: 'mp4a.40.2', sampleRate: 48000, numberOfChannels: 1, bitrate: 160000 });
        for (let i = 0; i < d.length; i += 4800) {
          const p = d.slice(i, Math.min(i + 4800, d.length));
          aenc.encode(new AudioData({ format: 'f32-planar', sampleRate: 48000, numberOfFrames: p.length, numberOfChannels: 1, timestamp: Math.round(i / 48000 * 1e6), data: p }));
        }
        await aenc.flush();
      }
      muxer.finalize();
      if (window.failed) throw new Error(window.failed);
      await fetch('/upload/${name}.mp4', { method: 'POST', body: new Blob([muxer.target.buffer], { type: 'video/mp4' }) });
      return 1;
    })()`);
    const out = join(EXPORT, `${name}.mp4`);
    if (!preview) addHistory({ id: r.reel.id, date: new Date().toISOString().slice(0, 10), concept: r.reel.concept, duration: r.reel.duration, fingerprint: fingerprint(r.reel), file: `assets/store/motion/export/${r.reel.id}.mp4` });
    console.log(`${out} (${(statSync(out).size / 1e6).toFixed(1)} MB, ${n} frames, ${Math.round((Date.now() - started) / 1000)} s)`);
  } finally {
    await r.close();
  }
}

function printVoice(v) {
  console.log(`${v.duration} s, timing: ${v.source}${v.estimatedCuts ? ' (some cuts inside phrases are estimated: listen to them)' : ''}`);
  v.phrases.forEach((p, i) => {
    const c = v.checks?.[i];
    const flagText = c && !c.ok ? `   <-- CHECK: expects ${c.expected} s/f/th sounds, heard ${c.heard}; the script may be on the wrong stretch` : '';
    console.log(`  ${String(i).padStart(2)}  ${p.start.toFixed(2)}–${p.end.toFixed(2)}  ${p.text}${flagText}`);
  });
  console.log(`  words: ${v.words.map((w) => `${w.w}@${w.start.toFixed(2)}`).join(' ')}`);
  const bad = (v.checks ?? []).filter((c) => !c.ok).length;
  console.log(bad ? `  ${bad} phrase(s) failed the sound check` : '  sound check: every phrase matches its audio');
}

async function play(id) {
  const { reel, files } = await loadReel(id);
  const server = await startServer({ reel, files, port: 8790 });
  console.log(`Live preview of "${id}" (click the frame or Play): ${server.url}/?mode=play`);
  console.log('Leave this running while you look; stop it with Ctrl+C.');
}

try {
  if (cmd === 'probe') {
    const { probe, sheet } = await probeRecording(abs(args[1]), { step: Number(opt('step', 0.1)) });
    console.log(JSON.stringify({ duration: probe.duration, size: [probe.width, probe.height], kind: probe.kind, crop: probe.crop, picks: probe.picks, jumps: probe.jumps, calm: probe.calm }, null, 1));
    console.log(`contact sheet: ${sheet}`);
  } else if (cmd === 'import') {
    const name = opt('name');
    if (!name) throw new Error('Give the clip a name: import <recording> --name chest-to-heart');
    const crop = opt('crop') ? Object.fromEntries(['x', 'y', 'w', 'h'].map((k, i) => [k, Number(opt('crop').split(',')[i])])) : undefined;
    const r = await importRecording(abs(args[1]), name, { crop, from: Number(opt('from', 0)), to: opt('to') ? Number(opt('to')) : undefined });
    console.log(`${r.out} (${(r.size / 1e6).toFixed(1)} MB) from crop ${JSON.stringify(r.crop)}`);
    console.log(JSON.stringify({ duration: r.probe.duration, picks: r.probe.picks, jumps: r.probe.jumps, calm: r.probe.calm }));
    console.log(`contact sheet: ${r.sheet}`);
  } else if (cmd === 'frames') {
    for (const f of await gridFrames(abs(args[1]), args[2].split(',').map(Number))) console.log(f);
  } else if (cmd === 'voice') {
    const scriptFile = opt('script-file');
    const script = scriptFile ? readFileSync(abs(scriptFile), 'utf8') : opt('script');
    const v = await analyseVoice(abs(args[1]), { script, alignment: opt('alignment') && abs(opt('alignment')) });
    printVoice(v);
  } else if (cmd === 'splice') {
    const out = abs(opt('out') ?? args[1].replace(/\.[^.]+$/, `-${opt('name', 'cut')}.wav`));
    const v = await spliceVoice(abs(args[1]), opt('take'), out, { gap: Number(opt('gap', 0.45)), before: opt('before') ? abs(opt('before')) : null });
    console.log(`${out}`);
    printVoice(v);
  } else if (cmd === 'check') {
    const { errors } = await check(args[1], { every: Number(opt('every', 0.2)) });
    process.exitCode = errors ? 1 : 0;
  } else if (cmd === 'stills') {
    await stills(args[1], args[2].split(',').map(Number));
  } else if (cmd === 'export') {
    await exportReel(args[1]);
  } else if (cmd === 'play') {
    await play(args[1]);
  } else if (cmd === 'history') {
    for (const h of readHistory()) console.log(`${h.date} ${h.id} (${h.duration} s): ${h.concept}\n    ${h.fingerprint.join(', ')}`);
  } else {
    console.log(readFileSync(new URL(import.meta.url), 'utf8').split('\n').filter((l) => l.startsWith('//')).map((l) => l.slice(3)).join('\n'));
  }
} catch (error) {
  console.error(error.message ?? error);
  process.exitCode = 1;
}
