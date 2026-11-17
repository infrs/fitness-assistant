// "Carrots for your eyes?" — only half true. A three-stop tour of the eye (retina → lens → optic
// nerve), each part opened with an iris from the part itself, each with what it needs and the
// food that answers it. New moves: need chips that pop in on their spoken words, a ring that laps
// past 100 % (one lap = one day), and a card quoting the app's own "why" note.
// Every number comes from the app's data; every time sits on a spoken word.

// Two hooks for an A/B test, everything after them the same (eye-carrots-b.mjs is B)
export const HOOKS = {
  // A: the 35.6 s take minus "Vitamin A makes the pigment…" (owner's rule: over ~31 s, drop that line)
  carrots: { voice: 'assets/store/motion/atlas-reel/media/voice-eye-31s.wav', title: 'Carrots for your eyes?' },
  // B: "What are your eyes asking for?" (its own ElevenLabs line) + the same take from "Tap the retina…"
  asking: { voice: 'assets/store/motion/atlas-reel/media/voice-eye-b.wav', title: 'What are your eyes asking for?' },
};
const BODY = 'assets/store/motion/atlas-reel/media/eye-tour-2026-11-16.mp4';
// the import left ~50 px of the app's toolbar at the bottom: trim it here (9:16, centred)
const CROP = { x: 17, y: 0, w: 1046, h: 1860 };
const K = 1920 / CROP.h;
/** A position read off `frames` (uncropped 1080 x 1920) in the cropped frame the reel uses. */
const P = (x, y) => [Math.round((x - CROP.x) * K), Math.round((y - CROP.y) * K)];
const PT = (keys) => keys.map(([s, x, y]) => [s, ...P(x, y)]);

// Picks in the recording (source s), read off `frames`: the probe only sees the retina, because
// the lens turns dark behind the clear cornea and the nerve is thin.
const RETINA = 5.95; // the tap isolates the eyes with the retina black (5.85); first clean frame after it
const RETINA_SETTLED = 6.9; // the app's fly-in to the eye ends
const LENS = 12.45; // the pupil turns dark: the lens, seen through the cornea
const NERVE = 19.3; // the optic nerve turns black; the app then turns to a side view (19.6–20.4)

export default (kit) => eyeReel(kit, 'carrots');

export function eyeReel(kit, hookId) {
  const hook = HOOKS[hookId];
  const VOICE = hook.voice;
  const v = kit.voice(VOICE);
  const w = (x, o) => v.word(x, o);
  const d = kit.data;

  // ---- facts from the app
  const needs = (part, spoken = {}) => d.needsOf(part).map((n) => ({ key: n.key, text: chip(n.name), why: n.why, at: spoken[n.key] }));
  const vitA = d.nutrient('vitaminA'), vitC = d.nutrient('vitaminC'), omega = d.nutrient('omega3');
  const vitArows = d.foodsFor('vitaminA', { count: 8 });
  const carrot = vitArows.findIndex((r) => r.name === 'Carrot juice');
  if (carrot < 0 || carrot > 2) throw new Error(`carrot juice is no longer in the top 3 for vitamin A (rank ${carrot + 1}); rethink the hook`);
  const guava = d.foodsFor('vitaminC', { count: 6 }).find((r) => r.name === 'Guava');
  const salmon = d.foodsFor('omega3', { count: 1 })[0];
  if (!/salmon/i.test(salmon.name)) throw new Error(`the top omega-3 food is now ${salmon.name}; the voice says salmon`);
  const eyeParts = d.raw.organs.ORGAN_PARTS.filter((p) => p.area === 'eyes').length;

  // ---- voice times
  const retinaW = w('retina'), lensW = w('lens'), opticW = w('optic');
  const omegaSaid = w('Omega-3', { after: 10 });
  const one2 = w('One', { after: w('C') });
  const nerveEnd = w('Six') - 0.1;

  // ---- shots: whole body → (iris) retina → (iris) lens → (iris) optic nerve → pull back
  const bodyShot = { id: 'body', media: 'body', start: 0, from: 0.5, rate: 1.15, hold: 5.8, focus: P(540, 760) };
  // the camera aims left of the eye, so when panels lift it into the band above them the eye sits
  // right of the four need chips (the band is ~470 px tall: chips and eye can't stack); the slow
  // zoom is the drift. Before the panels the frame's edge holds the eye centred anyway.
  const retinaStart = retinaW - 0.06;
  const retinaShot = { id: 'retina', media: 'body', start: retinaStart, from: RETINA, rate: 1, hold: 9.3, enter: 'iris', focus: PT([[5.95, 470, 340], [6.4, 486, 594], [6.9, 520, 1080]]), cam: [[retinaStart, 300, 960, 1], [lensW, 300, 960, 1.06]] };
  const lensStart = lensW - 0.3;
  const lensShot = { id: 'lens', media: 'body', start: lensStart, from: LENS - (lensW - lensStart), rate: 1, hold: 19.0, enter: 'iris', focus: P(510, 1080) };
  const nerveStart = opticW - 0.2;
  const nervePoint = PT([[NERVE, 640, 860], [19.6, 640, 860], [20.4, 470, 960]]);
  const nerveShot = { id: 'nerve', media: 'body', start: nerveStart, from: NERVE - (opticW + 0.08 - nerveStart), rate: 1, hold: 21.2, enter: 'iris', focus: nervePoint };
  const backShot = { id: 'back', media: 'body', start: w('Six'), from: 25.5, rate: 1, hold: 25.9, enter: 'dissolve', focus: P(560, 1100) };

  return {
    title: hook.title,
    abOf: hookId === 'asking' ? 'eye-carrots' : null, // an A/B pair is meant to match: skip it in the variety check
    concept: 'Myth vs the app: carrot juice is only #3 for vitamin A. Iris tour retina → lens → optic nerve, need chips on their words, lapping day-rings, a quote card from the app\'s own note, wide-tick count of eye parts, count-tiles end card.',
    voice: VOICE,
    media: { body: { file: BODY, crop: CROP } },
    shots: [bodyShot, retinaShot, lensShot, nerveShot, backShot],
    titles: [
      { at: 0, kicker: 'The eye', text: hook.title, tone: 'green', size: hook.title.length > 26 ? 48 : 54 },
      { at: w('Tap'), kicker: 'The retina', text: 'Tap the retina.', tone: 'green', anim: 'wipe' },
      { at: w('Carrot'), kicker: 'Vitamin A', text: `Carrot juice is No. ${carrot + 1}.`, tone: 'green', anim: 'rise' },
      { at: omegaSaid, kicker: 'Omega-3', text: 'Builds the cells that catch light.', tone: 'green', anim: 'words', size: 48 },
      { at: w('Now'), kicker: 'The lens', text: 'Now the lens.', tone: 'green', anim: 'wipe' },
      { at: w('And', { after: w('four') }), kicker: 'The optic nerve', text: 'The optic nerve runs on B12.', tone: 'green', anim: 'words' },
      { at: w('Six'), kicker: 'The eye', text: 'Each with its own needs.', tone: 'green', anim: 'rise' },
    ],
    beats: [
      // A's hook answer, before the voice gives it: carrot juice is only #3 (B asks instead)
      ...(hookId !== 'carrots' ? [] : [{ type: 'counter', variant: 'roll', at: w('half') - 0.15, until: w('Tap') + 0.6, prefix: '#', value: { value: carrot + 1, source: 'app data: vitamin A ranking' }, label: 'carrot juice\nfor vitamin A', tone: 'green', place: 'right', countDur: 0.7 }]),
      {
        // the key waits for the app's fly-in to settle (the retina is black from the first frame)
        type: 'key', shot: 'retina', at: retinaShot.start + (RETINA_SETTLED - RETINA) - 0.05, until: w('Now') - 0.15, onPick: false,
        point: P(520, 1080), letter: 'a', text: 'Retina', tone: 'green', side: 'left', // the camera puts the lifted eye right of these chips
        needs: {
          label: 'It needs', at: w('needs'),
          items: needs('retina', { vitaminA: w('A'), omega3: w('Omega-3'), zinc: w('zinc'), riboflavin: w('B2') }),
          highlight: [{ index: 0, at: w('Carrot') }, { index: 1, at: omegaSaid }],
        },
      },
      {
        type: 'panel', at: w('Carrot') + 0.1, until: omegaSaid - 0.15, enter: 'rise', top: 590, roomZoom: 1.35,
        content: { kind: 'laps', kicker: `${short(vitA.name)} · per real serving`, rows: vitArows.slice(0, 3), focus: carrot, daily: vitA.daily, ringAt: w('One') },
      },
      {
        type: 'panel', at: omegaSaid - 0.05, until: w('Now') - 0.15, enter: 'unfold', top: 640, roomZoom: 1.35,
        content: {
          kind: 'fact', kicker: 'The app’s note · Retina',
          quote: d.needsOf('retina').find((n) => n.key === 'omega3').why,
          cite: `Body Atlas, ${short(omega.name)}`,
          quoteAt: omegaSaid + 0.25,
          stat: { food: salmon, daily: omega.daily, label: 'omega-3', at: w('Salmon') - 0.1, daysAt: w('week\'s') },
        },
      },
      {
        type: 'key', shot: 'lens', at: lensW, until: w('And', { after: w('four') }) - 0.15,
        point: P(510, 1080), letter: 'b', text: 'Lens', tone: 'green', side: 'left',
        needs: { label: 'It needs', at: lensW + 0.35, items: needs('lens', { vitaminC: w('C') - 0.05, vitaminE: w('C') + 0.12, riboflavin: w('C') + 0.24 }), highlight: { index: 0, at: one2 - 0.1 } },
      },
      {
        type: 'panel', at: one2 - 0.25, until: opticW - 0.25, enter: 'slide', top: 620,
        content: { kind: 'laps', kicker: `${short(vitC.name)} · per real serving`, food: guava, daily: vitC.daily, ringAt: one2 + 0.05 },
      },
      {
        type: 'key', shot: 'nerve', at: opticW + 0.1, until: nerveEnd, onPick: false,
        point: nervePoint, letter: 'c', text: 'Optic nerve', tone: 'green',
        needs: { label: 'It needs', at: w('runs'), items: needs('optic_nerve', { vitaminB12: w('B12'), thiamin: w('B12') + 0.15 }) },
      },
      { type: 'counter', variant: 'ticks', at: w('Six') + 0.05, until: w('Body') - 0.25, value: { value: eyeParts, source: 'app data: organ parts in the eye area' }, label: 'parts of the eye,\neach with its needs', tone: 'green', place: 'left', countDur: 0.9 },
    ],
    end: {
      at: w('Body'), variant: 'tiles', tiles: 'counts', // always the numbers (lesson 25)
      tone: 'green', // a food reel: green icon, dots and button like the Eat tab; the count tiles keep their colours
      nameAt: w('Body'), nameEnd: v.wordEnd('Atlas'),
      words: ['Free', 'Offline', 'No account'],
    },
  };
}

/** 'Vitamin A (All forms)' → 'Vitamin A', 'Omega-3 EPA + DHA' stays. */
function short(name) {
  return name.replace(/\s*\([^)]*\)\s*$/, '');
}

/** A need chip names the nutrient as the voice says it ("Omega-3"); the panels keep the full name. */
function chip(name) {
  return short(name).replace(/^Omega-3 EPA \+ DHA$/, 'Omega-3');
}
