// Body Atlas reel: "two muscles, then the kidneys". Every time is in seconds of the finished video.
// rec1 = muscles recording, rec2 = organs recording (white theme, both 1080x2400). Source points are in
// recording pixels.
// Voice (voice.mp3, 25.0 s), measured from its pauses:
//   0.07 One exercise… | 1.38 for two muscles? | 2.89 Tap your chest… | 4.04 then your triceps.
//   5.52 Show exercises. | 6.98 The top picks train them both. | 9.02 Best first.
//   10.25 Now the organs. | 11.59 Tap your kidneys. | 12.89 What helps them: | 13.88 water | 14.54 potassium
//   15.39 calcium | 16.40 What's hard on them: | 17.67 too much salt | 18.55 and oxalate
//   19.73 Tap one to see the foods. | 21.51 Body Atlas. | 22.67 Free | 23.33 offline | 24.14 no account (ends 24.79)
// Hooks (hooks.mp3, 3.97 s): 0.07–1.68 "Stop guessing your workout." | 2.19–3.81 "What are your kidneys asking for?"

export const W = 1080;
export const H = 1920;
export const FPS = 30;

export const C = {
  paper: '#ffffff', ink: '#1a1a18', hairline: '#e3e1da', muted: '#5e5d57',
  crimson: '#9e1b32', green: '#1f6b45',
};

/** Camera target: show source point (x, y) at output point (ox, oy), zoomed z. */
const at = (t, x, y, z, ox = 540, oy = 960, bottom = 2290) => ({ t, x, y, z, ox, oy, bottom });

// ---------------------------------------------------------------- the 26.5 s cut
export const MAIN = {
  name: 'body-atlas-two-muscles-kidneys',
  duration: 26.5,
  audio: [{ from: 0, to: 25.0, at: 0 }],
  // One row per scene: start, end, recording, source in → out. Nudge a scene by changing its numbers.
  scenes: [
    { id: 'hook', t0: 0.0, t1: 2.7, rec: 'rec1', s0: 5.75, s1: 7.5, cam: [at(0, 540, 760, 1.3, 700, 1000), at(2.7, 540, 760, 1.38, 700, 1000)] },
    { id: 'chest-tap', t0: 2.7, t1: 3.05, rec: 'rec1', s0: 0.45, s1: 0.8, cam: [at(0, 540, 900, 1.3, 540, 1010)] },
    { id: 'chest-pick', t0: 3.05, t1: 3.95, rec: 'rec1', s0: 2.55, s1: 3.45, cam: [at(0, 540, 560, 1.25, 540, 600)] },
    { id: 'triceps-tap', t0: 3.95, t1: 4.3, rec: 'rec1', s0: 7.45, s1: 7.8, cam: [at(0, 560, 640, 1.25, 540, 760)] },
    { id: 'triceps-pick', t0: 4.3, t1: 5.4, rec: 'rec1', s0: 10.75, s1: 11.85, cam: [at(0, 540, 700, 1.25, 540, 760)] },
    { id: 'show-exercises', t0: 5.4, t1: 6.7, rec: 'rec1', s0: 11.25, s1: 12.55,
      cam: [at(0, 540, 1250, 1.0, 540, 960, 2400), at(6.0, 848, 2156, 1.6, 776, 1530, 2400), at(6.62, 540, 1200, 1.0)] },
    { id: 'top-picks', t0: 6.7, t1: 7.3, rec: 'rec1', s0: 12.4, s1: 13.0, cam: [at(0, 540, 1200, 1.0)] },
    { id: 'top-pick-label', t0: 7.3, t1: 9.0, rec: 'rec1', s0: 13.0, s1: 13.36, cam: [at(0, 540, 1200, 1.0), at(7.85, 420, 1452, 1.6, 450, 820)] },
    { id: 'exercise-page', t0: 9.0, t1: 10.1, rec: 'rec1', s0: 15.55, s1: 16.3, cam: [at(0, 540, 640, 1.08, 540, 720), at(10.1, 540, 640, 1.18, 540, 720)] },
    { id: 'organs-tap', t0: 10.1, t1: 10.45, rec: 'rec2', s0: 0.65, s1: 1.0, cam: [at(0, 540, 1060, 1.0)] },
    { id: 'organs-turn', t0: 10.45, t1: 11.55, rec: 'rec2', s0: 1.0, s1: 3.2, cam: [at(0, 540, 1060, 1.0), at(11.55, 540, 1000, 1.12, 540, 1000)] },
    { id: 'kidney-pick', t0: 11.55, t1: 12.85, rec: 'rec2', s0: 3.2, s1: 4.95, cam: [at(0, 540, 1000, 1.12, 540, 1000), at(12.6, 540, 1030, 1.2, 540, 980)] },
    { id: 'helps-panel', t0: 12.85, t1: 13.75, rec: 'rec2', s0: 5.0, s1: 6.8, cam: [at(0, 540, 1230, 1.0, 540, 1000, 2400)] },
    { id: 'helps-lines', t0: 13.75, t1: 16.2, rec: 'rec2', s0: 6.95, s1: 8.7,
      cam: [at(0, 540, 1230, 1.0, 540, 1000, 2400), at(13.95, 300, 1530, 1.45, 470, 900, 2400), at(14.62, 300, 1780, 1.45, 470, 900, 2400), at(15.47, 300, 2020, 1.45, 470, 900, 2400)] },
    { id: 'go-easy-scroll', t0: 16.2, t1: 16.9, rec: 'rec2', s0: 8.7, s1: 9.75, cam: [at(0, 540, 1230, 1.0, 540, 1000, 2400)] },
    { id: 'go-easy-lines', t0: 16.9, t1: 19.5, rec: 'rec2', s0: 9.75, s1: 11.2,
      cam: [at(0, 540, 1230, 1.0, 540, 1000, 2400), at(17.75, 300, 1680, 1.45, 470, 900, 2400), at(18.63, 300, 1910, 1.45, 470, 900, 2400)] },
    { id: 'foods-tap', t0: 19.5, t1: 19.8, rec: 'rec2', s0: 11.2, s1: 11.5, cam: [at(0, 300, 1910, 1.45, 470, 900, 2400)] },
    { id: 'foods-page', t0: 19.8, t1: 20.35, rec: 'rec2', s0: 12.3, s1: 12.85, cam: [at(0, 540, 1060, 1.0)] },
    { id: 'foods-ranked', t0: 20.35, t1: 21.45, rec: 'rec2', s0: 13.2, s1: 15.4, cam: [at(0, 540, 1060, 1.0), at(21.1, 560, 1150, 1.15, 540, 1000)] },
    { id: 'end-card', t0: 21.45, t1: 26.5, endCard: true },
  ],
  taps: [
    { t: 2.87, x: 460, y: 770 },        // chest on the body
    { t: 3.15, x: 740, y: 1444 },       // "Middle pectoralis major" chip
    { t: 4.12, x: 720, y: 800 },        // triceps on the body
    { t: 4.42, x: 300, y: 1444 },       // "Triceps brachii (long head)" chip
    { t: 6.25, x: 848, y: 2156 },       // Show exercises
    { t: 10.25, x: 88, y: 450 },        // Organs layer
    { t: 11.7, x: 480, y: 900 },        // kidney
    { t: 19.72, x: 300, y: 1930 },      // Oxalate
  ],
  leaders: [
    { t0: 3.3, t1: 3.95, text: 'Chest', color: 'crimson', anchor: [{ s: 0, x: 650, y: 700 }], label: { x: 760, y: 980 } },
    { t0: 4.7, t1: 5.4, text: 'Triceps', color: 'crimson', anchor: [{ s: 0, x: 545, y: 760 }], label: { x: 740, y: 900 } },
    { t0: 11.95, t1: 12.85, text: 'Kidneys', color: 'green',
      anchor: [{ s: 3.75, x: 450, y: 924 }, { s: 4.0, x: 390, y: 966 }, { s: 4.25, x: 320, y: 996 }, { s: 4.6, x: 290, y: 1010 }, { s: 5.0, x: 296, y: 1010 }],
      label: { x: 560, y: 1330 } },
  ],
  plates: [
    { t0: 0.0, t1: 2.7, rows: [[{ text: 'One exercise.' }], [{ text: 'Two muscles?' }]] },
    { t0: 2.75, t1: 5.4, rows: [[{ text: 'Tap the chest.' }], [{ text: 'Then the triceps.', at: 4.04 }]] },
    { t0: 6.9, t1: 9.0, rows: [[{ text: 'Top picks train both' }]] },
    { t0: 10.45, t1: 12.85, rows: [[{ text: 'Now tap an organ.' }]] },
    { t0: 12.89, t1: 16.2, rows: [[{ text: 'Helps:', font: 'label' }],
      [{ text: 'water', at: 13.88, color: 'green' }, { text: ' · ', at: 14.54, color: 'muted' }, { text: 'potassium', at: 14.54, color: 'green' }, { text: ' · ', at: 15.39, color: 'muted' }, { text: 'calcium', at: 15.39, color: 'green' }]] },
    { t0: 16.4, t1: 19.5, rows: [[{ text: 'Go easy on:', font: 'label' }],
      [{ text: 'salt', at: 17.67, color: 'crimson' }, { text: ' · ', at: 18.55, color: 'muted' }, { text: 'oxalate', at: 18.55, color: 'crimson' }]] },
    { t0: 19.95, t1: 21.45, rows: [[{ text: 'The foods, ranked' }]] },
  ],
  disclaimer: { t0: 10.1, t1: 21.45 },
  end: { t0: 21.45, name: 21.51, free: 22.67, offline: 23.33, account: 24.14, play: 24.8 },
};

// ---------------------------------------------------------------- the short cut (about 16 s)
// The voice pieces are lifted from the same voiceover; `shift` moves a main scene to the short timeline.
function shifted(ids, shift, extra = {}) {
  return MAIN.scenes.filter((s) => ids.includes(s.id)).map((s) => ({
    ...s, t0: +(s.t0 + shift).toFixed(3), t1: +(s.t1 + shift).toFixed(3),
    cam: s.cam?.map((k) => ({ ...k, t: k.t === 0 ? 0 : +(k.t + shift).toFixed(3) })), ...extra[s.id],
  }));
}
const pick = (list, t0, t1, shift) => list.filter((x) => (x.t ?? x.t0) >= t0 && (x.t ?? x.t0) < t1).map((x) => {
  const y = structuredClone(x);
  for (const k of ['t', 't0', 't1', 'at']) if (typeof y[k] === 'number') y[k] = +(y[k] + shift).toFixed(3);
  y.rows?.forEach((r) => r.forEach((p) => { if (p.at) p.at = +(p.at + shift).toFixed(3); }));
  return y;
});
// Main 2.70–5.40 (chest, triceps) → short 0.00; top picks → short 2.70–4.85; kidneys 11.55–19.50 → short 4.85
const A = -2.7, K = -6.7;
export const SHORT = {
  name: 'body-atlas-two-muscles-kidneys-short',
  duration: 16.3,
  audio: [{ from: 2.8, to: 5.12, at: 0.1 }, { from: 6.92, to: 8.55, at: 2.8 }, { from: 11.5, to: 19.3, at: 4.8 }, { from: 21.4, to: 24.95, at: 12.7 }],
  scenes: [
    ...shifted(['chest-tap', 'chest-pick', 'triceps-tap', 'triceps-pick'], A),
    { id: 'top-pick-label', t0: 2.7, t1: 4.85, rec: 'rec1', s0: 12.5, s1: 13.36, cam: [at(0, 540, 1200, 1.0), at(3.3, 420, 1452, 1.6, 450, 820)] },
    ...shifted(['kidney-pick', 'helps-panel', 'helps-lines', 'go-easy-scroll', 'go-easy-lines'], K),
    { id: 'end-card', t0: 12.8, t1: 16.3, endCard: true },
  ],
  taps: [...pick(MAIN.taps, 2.7, 5.4, A), ...pick(MAIN.taps, 11.55, 19.5, K)],
  leaders: [...pick(MAIN.leaders, 2.7, 5.4, A).map((l) => ({ ...l, t1: Math.min(l.t1, 2.7) })), ...pick(MAIN.leaders, 11.55, 13, K)],
  plates: [
    { t0: 0.05, t1: 2.65, rows: [[{ text: 'Tap the chest.' }], [{ text: 'Then the triceps.', at: 1.34 }]] },
    { t0: 2.75, t1: 4.85, rows: [[{ text: 'Top picks train both' }]] },
    { t0: 4.85, t1: 6.15, rows: [[{ text: 'Now tap an organ.' }]] },
    ...pick(MAIN.plates, 12, 19.5, K),
  ],
  disclaimer: { t0: 4.85, t1: 12.8 },
  end: { t0: 12.8, name: 12.81, free: 13.97, offline: 14.63, account: 15.44, play: 15.8 },
};

// ---------------------------------------------------------------- the cover frame
export const COVER = {
  name: 'body-atlas-cover',
  duration: 1 / FPS,
  audio: [],
  scenes: [{ id: 'cover', t0: 0, t1: 1, rec: 'rec1', s0: 11.6, s1: 11.6, cam: [at(0, 520, 720, 1.5, 540, 1150)] }],
  taps: [], leaders: [
    { t0: -1, t1: 1, text: 'Chest', color: 'crimson', anchor: [{ s: 0, x: 380, y: 520 }], label: { x: 120, y: 1120 } },
    { t0: -1, t1: 1, text: 'Triceps', color: 'crimson', anchor: [{ s: 0, x: 545, y: 760 }], label: { x: 700, y: 1120 } },
  ],
  plates: [{ t0: -1, t1: 1, big: true, rows: [[{ text: 'One exercise.' }], [{ text: 'Two muscles.' }]] }],
};

// Alternative openings (first 2.7 s) for A/B tests: their own voice line, words and, for B, picture.
// The main voice carries on from 2.75 s ("Tap your chest…"), so everything after the hook is unchanged.
export const HOOKS = {
  guessing: {
    t0: 0.0, t1: 2.7, rows: [[{ text: 'Stop guessing' }], [{ text: 'your workout.' }]],
    audio: [{ file: 'hooks', from: 0.0, to: 1.8, at: 0.35 }, { from: 2.75, to: 25.0, at: 2.75 }],
  },
  kidneys: {
    t0: 0.0, t1: 2.7, rows: [[{ text: 'What are your kidneys' }], [{ text: 'asking for?' }]],
    audio: [{ file: 'hooks', from: 2.1, to: 3.95, at: 0.3 }, { from: 2.75, to: 25.0, at: 2.75 }],
    scene: { id: 'hook', t0: 0.0, t1: 2.7, rec: 'rec2', s0: 3.6, s1: 4.95, cam: [at(0, 540, 1030, 1.1, 540, 1080), at(2.7, 540, 1030, 1.25, 540, 1080)] },
  },
};
