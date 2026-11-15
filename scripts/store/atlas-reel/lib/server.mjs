// A small static server for the runtime, the resolved reel and its media (with range requests,
// which <video> needs), plus an upload route the exporter saves the MP4 through.

import { createReadStream, createWriteStream, existsSync, mkdirSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { basename, dirname, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ROOT } from '../../fonts.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
export const RUNTIME = join(HERE, '..', 'runtime');
const FONTS = join(ROOT, 'node_modules', '@expo-google-fonts');
const FONT_FILES = {
  'serif-600.ttf': join(FONTS, 'source-serif-4', '600SemiBold', 'SourceSerif4_600SemiBold.ttf'),
  'serif-400-italic.ttf': join(FONTS, 'source-serif-4', '400Regular_Italic', 'SourceSerif4_400Regular_Italic.ttf'),
  'jost-500.ttf': join(FONTS, 'jost', '500Medium', 'Jost_500Medium.ttf'),
  'jost-600.ttf': join(FONTS, 'jost', '600SemiBold', 'Jost_600SemiBold.ttf'),
  'jost-700.ttf': join(FONTS, 'jost', '700Bold', 'Jost_700Bold.ttf'),
};
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.mp4': 'video/mp4', '.m4a': 'audio/mp4', '.mp3': 'audio/mpeg', '.wav': 'audio/wav',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ttf': 'font/ttf',
};

function sendFile(req, res, file) {
  if (!file || !existsSync(file)) { res.writeHead(404); res.end('not found'); return; }
  const size = statSync(file).size;
  const type = TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream';
  const m = req.headers.range?.match(/bytes=(\d+)-(\d*)/);
  const s = m ? Number(m[1]) : 0;
  const e = m && m[2] ? Number(m[2]) : size - 1;
  res.writeHead(m ? 206 : 200, {
    'content-type': type, 'accept-ranges': 'bytes', 'content-length': e - s + 1, 'cache-control': 'no-store',
    ...(m ? { 'content-range': `bytes ${s}-${e}/${size}` } : {}),
  });
  createReadStream(file, { start: s, end: e }).pipe(res);
}

/**
 * Serves one resolved reel. `files` maps the URLs the spec uses (/media/<id>, /voice, …) to disk.
 * Returns { url, close, setReel }.
 */
export async function startServer({ reel, files, outDir, port = 8775 }) {
  let current = { reel, files };
  const server = createServer((req, res) => {
    const url = decodeURIComponent(req.url.split('?')[0]);
    if (req.method === 'POST' && url.startsWith('/upload/') && outDir) {
      mkdirSync(outDir, { recursive: true });
      const out = createWriteStream(join(outDir, basename(url.slice(8)).replace(/[^\w.-]/g, '_')));
      req.pipe(out);
      out.on('finish', () => { res.writeHead(200); res.end('ok'); });
      return;
    }
    if (url === '/' || url === '/index.html') return sendFile(req, res, join(RUNTIME, 'index.html'));
    if (url === '/spec.json') {
      res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' });
      res.end(JSON.stringify(current.reel));
      return;
    }
    if (url.startsWith('/runtime/')) return sendFile(req, res, join(RUNTIME, basename(url)));
    if (url.startsWith('/fonts/')) return sendFile(req, res, FONT_FILES[basename(url)]);
    if (url === '/muxer.js') return sendFile(req, res, join(ROOT, 'node_modules', 'mp4-muxer', 'build', 'mp4-muxer.js'));
    if (url.startsWith('/pictures/')) return sendFile(req, res, join(ROOT, 'assets', 'exercise-pictures', basename(url)));
    return sendFile(req, res, current.files[url]);
  });
  let p = port;
  for (;;) {
    const ok = await new Promise((resolve) => {
      server.once('error', () => resolve(false));
      server.listen(p, '127.0.0.1', () => resolve(true));
    });
    if (ok) break;
    p += 1;
    if (p > port + 30) throw new Error('No free port for the reel server.');
  }
  return {
    url: `http://127.0.0.1:${p}`,
    setReel(reel2, files2) { current = { reel: reel2, files: files2 }; },
    close: () => new Promise((r) => server.close(r)),
  };
}
