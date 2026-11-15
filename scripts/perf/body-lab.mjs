// Times the 3D body on a phone running the app in Expo Go, from the computer. The body's view
// (src/components/anatomy/speedLab.ts, development builds only) joins the dev server's message
// socket; this finds it there and asks it to draw the body in set ways and time each, or to say
// what graphics chip it has, or to compare two ways of drawing pixel by pixel. Open the app on the
// body first; the dev server must be running (npx expo start).
//
//   node scripts/perf/body-lab.mjs full    everything below at once, as a table (a few minutes)
//   node scripts/perf/body-lab.mjs info
//   node scripts/perf/body-lab.mjs bench [--scenarios a,b] [--variants a,b] [--frames 6] [--rounds 3] [--live 24]
//   node scripts/perf/body-lab.mjs compare --scenario organs --a "as is" --b "three's reads" [--pictures dir]
//
//   --port 8081      the dev server's port
//   --wait 600       wait up to this many seconds for the body to be open on a phone
//   --device web     use a browser's view of the body instead of a phone's
//   --out file.json  also write the answer to a file
//
// Scenarios: organs, organs close, stomach close, stomach side, lungs chest, muscles.
// Variants: as is, three's reads, shapes only, quarter pixels, no branches, no skin, no bones,
// no faded, flat shading, flat faded, flat solid, flat branches, whole parts, pixel-lit faded,
// no reflections, no lamps; with a part picked, faded no fallback, faded unlit corners, faded raw
// colours (what each piece of the faded parts' lighting costs), fallback above 0.12 / 0.25 / 0.5
// and fallback edge-on 0.3 / 0.5 / 0.7 (fewer of their pixels lit in full; see speedLab.ts).
// "a + b" runs two at once.
//
// In the table, "a frame" is the average gap between frames drawn as the app draws them (what
// someone holding the phone sees; never under one screen refresh), and "waited" the time to draw
// one frame and wait for it, of which "cpu" is the phone's processor handing it over.

import { Buffer } from 'node:buffer';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const op = args[0] ?? 'info';
const option = (name, fallback) => (args.includes(`--${name}`) ? args[args.indexOf(`--${name}`) + 1] : fallback);
const list = (name, fallback) => option(name, fallback).split(',').map((s) => s.trim()).filter(Boolean);

const port = Number(option('port', '8081'));
const waitSeconds = Number(option('wait', '0'));
const device = option('device', 'phone');

let socket;
let nextId = 1;
const pending = new Map();
/** Joins the dev server's socket (again, after the server restarted). */
const connect = async () => {
  socket = new WebSocket(`ws://localhost:${port}/message?bodyLab=computer`);
  await new Promise((resolve, reject) => {
    socket.onopen = resolve;
    socket.onerror = () => reject(new Error(`No dev server on port ${port}.`));
  });
  socket.onmessage = (event) => {
    const message = JSON.parse(String(event.data));
    const done = pending.get(message.id);
    if (!done) return;
    pending.delete(message.id);
    done(message);
  };
};
const ask = (body, timeoutMs = 600000) =>
  new Promise((resolve, reject) => {
    const id = nextId++;
    const timer = setTimeout(() => {
      pending.delete(id);
      reject(new Error('No answer in time.'));
    }, timeoutMs);
    pending.set(id, (message) => {
      clearTimeout(timer);
      resolve(message);
    });
    socket.send(JSON.stringify({ version: 2, id, ...body }));
  });

/** The views of the body on the dev server's socket, by peer id, with what they are. */
const findViews = async () => {
  try {
    if (socket?.readyState !== WebSocket.OPEN) await connect();
    const { result } = await ask({ method: 'getpeers', target: 'server' }, 10000);
    return Object.entries(result ?? {})
      .filter(([, query]) => typeof query === 'string' && query.includes('anatomyLab=1'))
      .map(([id, query]) => ({ id, device: decodeURIComponent(new URLSearchParams(query).get('device') ?? '') }));
  } catch (error) {
    // The server may be restarting: try again while there's time to wait.
    if (!waitSeconds) throw error;
    socket = undefined;
    return [];
  }
};
const pick = (views) => {
  const phones = views.filter((v) => /Android|iPhone|iPad/.test(v.device));
  return device === 'web' ? views.find((v) => !phones.includes(v)) : phones[0];
};

let view;
const until = Date.now() + waitSeconds * 1000;
for (;;) {
  view = pick(await findViews());
  if (view || Date.now() > until) break;
  await new Promise((r) => setTimeout(r, 3000));
}
if (!view) {
  console.error(`No ${device === 'web' ? 'browser' : 'phone'} has the body open (in a development build) on port ${port}.`);
  process.exit(1);
}
console.error(`Found: ${view.device}`);
/** For the full run: what the phone draws with, asked first. */
let info;
if (op === 'full') {
  const answer = await ask({ method: 'anatomyLab', target: view.id, params: { op: 'info' } }, 60000);
  info = answer.result?.value;
  if (info) {
    delete info.extensions;
    console.log(`${info.gpu} · ${info.drawingBuffer.join('x')} pixels at ${info.pixelRatio}x · ${info.samples}x antialiasing · gpu timer: ${info.gpuTimer}`);
  }
}

/** Everything at once: where the time goes in each scenario, and what each of the body's speed-ups gives. */
const FULL = {
  scenarios: 'organs,organs close,stomach close,lungs chest,muscles',
  variants: "as is,three's reads,shapes only,flat shading,flat faded,flat solid,no faded,no reflections,no lamps,pixel-lit faded,whole parts",
};
const params =
  op === 'bench' || op === 'full'
    ? {
        op: 'bench',
        scenarios: list('scenarios', op === 'full' ? FULL.scenarios : 'organs,stomach close'),
        variants: list('variants', op === 'full' ? FULL.variants : "as is,three's reads"),
        frames: Number(option('frames', '6')),
        rounds: Number(option('rounds', '3')),
        live: Number(option('live', '24')),
      }
    : op === 'compare'
      ? { op, scenario: option('scenario', 'organs'), a: option('a', 'as is'), b: option('b', "three's reads"), pictures: !!option('pictures', '') }
      : { op };
const answer = await ask({ method: 'anatomyLab', target: view.id, params }, 1800000);
socket.close();
if (answer.error) {
  console.error(answer.error);
  process.exit(1);
}
const value = answer.result.value;
const pictures = option('pictures', '');
if (pictures && value.a) {
  mkdirSync(pictures, { recursive: true });
  for (const key of ['a', 'b']) {
    writeFileSync(join(pictures, `${params.scenario} - ${params[key]}.png`), Buffer.from(value[key].split(',')[1], 'base64'));
    delete value[key];
  }
}
const text = JSON.stringify(op === 'full' ? { info, bench: value } : value, null, 1);
if (params.op === 'bench') {
  // A table: each scenario's time per frame for each variant, and what it saves against "as is".
  const change = (x, base) => (base ? `${x <= base ? '-' : '+'}${Math.abs(Math.round((100 * (x - base)) / base))}%` : '');
  for (const [scenario, row] of Object.entries(value)) {
    const base = row['as is'];
    console.log(`\n${scenario}`);
    for (const [variant, x] of Object.entries(row)) {
      const live = x.live ? `${String(x.live).padStart(6)} ms a frame (${Math.round(1000 / x.live)} fps) ${(variant === 'as is' ? '' : change(x.live, base?.live)).padStart(5)}` : '';
      const waited = `waited ${String(x.ms).padStart(5)} ms ${(variant === 'as is' ? '' : change(x.ms, base?.ms)).padStart(5)} (cpu ${x.cpu})`;
      console.log(`  ${variant.padEnd(19)}${live}   ${waited}   ${x.ktris}k triangles, ${x.calls} draws`);
      if (x.missed) console.log(`    (test not applied, code not found: ${x.missed.join(' | ')})`);
    }
  }
} else {
  console.log(text);
}
const out = option('out', '');
if (out) writeFileSync(out, text);
