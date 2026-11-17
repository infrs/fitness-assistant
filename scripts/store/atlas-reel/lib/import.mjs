// Brings a raw recording into the reel library: crops it to the app's 3D area (found by the probe,
// or given), scales it to the plate's 1080 x 1920 frame and re-encodes it with a keyframe every
// half second, so reels can seek in it quickly. A 15 s desktop capture of 165 MB becomes ~15 MB.

import { mkdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { launch } from '../../cdp.mjs';
import { ROOT } from '../../fonts.mjs';
import { probePath, probeRecording, readProbe } from './probe.mjs';
import { startServer } from './server.mjs';

export const MEDIA = join(ROOT, 'assets', 'store', 'motion', 'atlas-reel', 'media');
const FPS = 30;

export async function importRecording(file, name, { crop: cropOverride, from = 0, to } = {}) {
  let probe = readProbe(file);
  if (!probe) probe = (await probeRecording(file)).probe;
  const crop = cropOverride ?? probe.crop ?? { x: 0, y: 0, w: probe.width, h: probe.height };
  const end = Math.min(to ?? probe.duration, probe.duration);
  mkdirSync(MEDIA, { recursive: true });
  const server = await startServer({ reel: {}, files: { '/media/rec': file, '/muxer.js': join(ROOT, 'node_modules', 'mp4-muxer', 'build', 'mp4-muxer.js') }, outDir: MEDIA });
  const { session, close } = await launch({ port: 9394 });
  try {
    await session.goto(`${server.url}/blank`);
    const frames = Math.floor((end - from) * FPS);
    await session.evaluate(`(async () => {
      await new Promise((ok, no) => { const s = document.createElement('script'); s.src = '/muxer.js'; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
      const v = document.createElement('video'); v.src = '/media/rec'; v.muted = true; v.preload = 'auto'; document.body.appendChild(v);
      await new Promise((r) => v.addEventListener('loadeddata', r, { once: true }));
      const c = ${JSON.stringify(crop)};
      const cv = document.createElement('canvas'); cv.width = 1080; cv.height = 1920;
      const g = cv.getContext('2d'); g.imageSmoothingQuality = 'high';
      // cover-fit the crop into 9:16, centred, the same way the reel plate does
      const k = Math.max(1080 / c.w, 1920 / c.h), sw = 1080 / k, sh = 1920 / k;
      const sx = c.x + (c.w - sw) / 2, sy = c.y + (c.h - sh) / 2;
      const muxer = new Mp4Muxer.Muxer({ target: new Mp4Muxer.ArrayBufferTarget(), video: { codec: 'avc', width: 1080, height: 1920 }, fastStart: 'in-memory' });
      let failed;
      const enc = new VideoEncoder({ output: (ch, m) => muxer.addVideoChunk(ch, m), error: (e) => (failed = String(e)) });
      enc.configure({ codec: 'avc1.640028', width: 1080, height: 1920, bitrate: 8000000, framerate: ${FPS}, avc: { format: 'avc' } });
      for (let i = 0; i < ${frames}; i++) {
        v.currentTime = ${from} + (i + 0.5) / ${FPS};
        await new Promise((r) => (v.onseeked = r));
        g.fillStyle = '#fff'; g.fillRect(0, 0, 1080, 1920);
        g.drawImage(v, sx, sy, sw, sh, 0, 0, 1080, 1920);
        const f = new VideoFrame(cv, { timestamp: Math.round(i * 1e6 / ${FPS}), duration: Math.round(1e6 / ${FPS}) });
        enc.encode(f, { keyFrame: i % 15 === 0 }); f.close();
        while (enc.encodeQueueSize > 4) await new Promise((r) => setTimeout(r, 5));
        if (failed) throw new Error(failed);
      }
      await enc.flush(); muxer.finalize();
      await fetch('/upload/${name}.mp4', { method: 'POST', body: new Blob([muxer.target.buffer], { type: 'video/mp4' }) });
      return 1;
    })()`);
  } finally {
    await close();
    await server.close();
  }
  const out = join(MEDIA, `${name}.mp4`);
  const { probe: p2, sheet } = await probeRecording(out, { name });
  // the copy is already cropped to the 3D area: don't let the probe find a smaller "3D area"
  // inside it (it did on phone takes, 2026-11-16), or reels would crop it a second time
  if (p2.crop || p2.kind !== 'clip') { p2.crop = null; p2.kind = 'clip'; writeFileSync(probePath(out), JSON.stringify(p2, null, 1)); }
  return { out, size: statSync(out).size, probe: p2, sheet, crop };
}
