// "The whole atlas" (~55 s), for Reddit and websites: a first-person tour of the app told like an
// anatomy atlas, one chapter per part of the app (PL. I–VII) with a chapter strip on top, and a
// subtitle line under the plate because those players start muted (so this cut uses the bottom of
// the frame: no platform buttons there). The 3D comes from a phone take; the app screens from two
// phone clips, each cropped to a 9:16 window at import. Every number comes from the app.

const VOICE = 'assets/store/motion/atlas-reel/media/voice-whole-atlas.mp3';
const M = 'assets/store/motion/atlas-reel/media';
const BODY = `${M}/body-tour-2026-11-16.mp4`; // crop 166,250,748,1330 of the 18:08 phone take (clear of the app's buttons and toolbars)
const UI = `${M}/ui-eat-train-2026-11-16.mp4`; // 19:24 clip, window y 60–1980
const ADD = `${M}/ui-eat-add-2026-11-16.mp4`; // 19:24 clip 23–28 s, window y 280–2200 (keeps the Add button)
const JOURNAL = `${M}/ui-journal-yours-2026-11-16.mp4`; // 19:26 clip, window y 60–1980

// Positions read off full frames of the raw take; the import crop maps them into the plate's frame
const BX = 166, BY = 250, BK = 1080 / 748;
const B = (x, y) => [Math.round((x - BX) * BK), Math.round((y - BY) * BK)];

const fmt = (c) => c.value.toLocaleString('en-US'); // a kit.count: 1,200 (its + is said as "over")

export default (kit) => {
  const v = kit.voice(VOICE);
  const w = (x, o) => v.word(x, o);
  const d = kit.data;

  // ---- facts from the app
  const quadsPicks = d.topPicks('quadriceps', 3);
  const ladder = d.ladder('single-leg-squat');
  const chambers = ['right_atrium', 'left_atrium', 'right_ventricle', 'left_ventricle'].map((p) => d.needsOf(p).map((n) => n.key));
  const said = ['potassium', 'magnesium', 'omega3'];
  for (const k of said) if (chambers.filter((c) => c.includes(k)).length < 3) throw new Error(`${k} is no longer among most heart chambers' needs`);
  const heartNeeds = said.map((k) => ({ key: k, text: k === 'omega3' ? 'Omega-3' : d.nutrient(k).name.replace(/\s*\(.*\)$/, '') }));
  heartNeeds[0].at = w('Potassium'); heartNeeds[1].at = w('magnesium'); heartNeeds[2].at = w('omega-3');
  const mg = d.nutrient('magnesium');
  const pot = d.foodsFor('potassium', { count: 80 });
  const banana = pot.find((r) => r.name === 'Banana');
  if (!banana || banana.rank !== 42) throw new Error(`banana is now #${banana?.rank} for potassium; the voice says forty-two`);

  // ---- chapters (plate numbers) and when each starts
  const ch = [w('Tap'), w('Switch'), w('Then'), w('Train'), w('Eat'), w('Journal'), w('Everything')];
  const endAt = w('Body', { after: 50 });

  // ---- 3D: whole body → quads picked on "muscle" (the take's pick, the rest fading, ~3.6 s)
  const QUADS = 3.6;
  const bodyRate = 0.85;
  const bodyShot = { id: 'body', media: 'body', start: 0, from: QUADS - w('muscle') * bodyRate, rate: bodyRate, hold: 8.6, focus: [[3.5, ...B(540, 1000)], [3.8, ...B(428, 1080)], [5.0, ...B(335, 900)]] };
  const exPage = { id: 'ex-page', media: 'ui', start: w('with') - 0.1, from: 40.3, rate: 1, hold: 43.3, enter: 'wipe' };
  const organs = { id: 'organs', media: 'body', start: w('Switch') - 0.1, from: 9.3, rate: 1, hold: 12.1, enter: 'dissolve', focus: B(540, 1050) };
  const HEART = B(680, 1040);
  // a slight zoom raises the heart above the counters that sit on the plate's lower edge later
  const heartStart = w('heart') - 0.25;
  const heartShot = { id: 'heart', media: 'body', start: heartStart, from: 14.9, rate: 1, hold: 16.4, enter: 'iris', focus: HEART, cam: [[heartStart, 700, 1200, 1.15], [w('Train'), 700, 1200, 1.2]] };

  // ---- phone: Train → Eat → Journal → Yours
  const shots = [
    bodyShot, exPage, organs, heartShot,
    { id: 'plan', media: 'ui', start: w('Train') - 0.1, from: 36.0, rate: 1, hold: 37.9, enter: 'wipe' },
    { id: 'goal', media: 'ui', start: w('goal,') - 0.3, from: 50.4, rate: 1, hold: 51.2, enter: 'scan' },
    { id: 'days', media: 'ui', start: w('days') - 0.1, from: 51.7, rate: 1, hold: 52.6, enter: 'cut' },
    { id: 'kit', media: 'ui', start: w('equipment...') - 0.1, from: 53.2, rate: 1, hold: 54.6, enter: 'cut' },
    { id: 'balance', media: 'ui', start: w('checks') - 0.25, from: 48.3, rate: 1, hold: 49.2, enter: 'wipe' }, // the cropped clip cuts at 47.8 and 48.1
    { id: 'eat-add', media: 'add', start: w('Eat') - 0.1, from: 1.35, rate: 1.2, hold: 4.4, enter: 'wipe' }, // this window cuts at 1.3
    { id: 'fed', media: 'ui', start: w('shows') - 0.2, from: 32.3, rate: 1, hold: 34.0, enter: 'wipe' }, // the clip goes Home at ~34.4
    { id: 'month', media: 'journal', start: w('Journal') - 0.1, from: 1.4, rate: 1, hold: 2.4, enter: 'wipe' },
    { id: 'sets', media: 'journal', start: w('set,') - 0.4, from: 5.0, rate: 1, hold: 6.3, enter: 'cut' },
    { id: 'meal', media: 'journal', start: w('every', { after: 43 }) - 0.05, from: 12.4, rate: 1, hold: 14.5, enter: 'cut' },
    { id: 'cardio', media: 'journal', start: w('cardio...') - 0.15, from: 11.1, rate: 1, hold: 11.6, enter: 'cut' },
    { id: 'charts', media: 'journal', start: w('with', { after: 44 }) - 0.1, from: 8.5, rate: 1, hold: 9.7, enter: 'cut' },
    { id: 'home', media: 'journal', start: w('Everything') - 0.1, from: 14.8, rate: 1, hold: 15.4, enter: 'wipe' },
    { id: 'langs', media: 'journal', start: w('Seven') - 0.1, from: 26.8, rate: 1, hold: 29.2, enter: 'scan' },
    // the app swaps themes instantly; so does the reel, one theme per beat
    { id: 'theme-1', media: 'journal', start: w('over', { after: 49 }) - 0.05, from: 16.3, rate: 1, hold: 17.1, enter: 'cut' },
    { id: 'theme-2', media: 'journal', start: w('a', { after: 49.5 }), from: 17.4, rate: 1, hold: 18.9, enter: 'cut' },
    { id: 'theme-3', media: 'journal', start: w('dozen'), from: 20.5, rate: 1, hold: 22.1, enter: 'cut' },
    { id: 'theme-4', media: 'journal', start: w('themes.'), from: 23.3, rate: 1, hold: 25.2, enter: 'cut' },
  ];

  // ---- subtitles: the voice's phrases, joined into lines of up to ~46 characters
  const lines = [];
  for (const ph of v.phrases) {
    const words = v.words.filter((x) => x.start >= ph.start - 0.01 && x.start <= ph.end).map((x) => ({ w: x.w.replace(/\.\.\.$/, '…'), at: x.start }));
    const last = lines[lines.length - 1];
    const text = words.map((x) => x.w).join(' ');
    if (last && last.text.length + text.length < 46 && ph.start - last.end < 0.6) { last.words.push(...words); last.text += ` ${text}`; last.end = ph.end; }
    else lines.push({ words, text, end: ph.end });
  }
  const subLines = lines.map((l, i) => ({ at: l.words[0].at - 0.08, until: Math.min(lines[i + 1] ? lines[i + 1].words[0].at - 0.08 : endAt, l.end + 0.9), words: l.words }))
    .filter((l) => l.at < endAt).map((l) => ({ ...l, until: Math.min(l.until, endAt - 0.02) }));

  return {
    title: 'The whole atlas',
    concept: 'First-person tour for Reddit/web: chapters PL. I–VII with a sliding chapter strip and muted-friendly subtitles; quads grid of reps + easier→harder ladder, heart needs, magnesium tiles, 800+/59 counters, #42 banana, phone clips for Train/Eat/Journal/themes, count-tiles end card.',
    voice: VOICE,
    safe: { t: 80, b: 1900 }, // web: the strip above the header and subtitles under the plate
    media: { body: BODY, ui: UI, add: ADD, journal: JOURNAL },
    shots,
    titles: [
      { at: 0, chapter: 0, kicker: 'A free app', text: 'Your body, as an atlas.' },
      { at: ch[0], chapter: 1, kicker: 'Muscles', text: 'Tap any muscle.', anim: 'wipe' },
      { at: w('and') , chapter: 1, kicker: 'Muscles', text: 'The best exercises, best first.', anim: 'words' },
      { at: w('Over'), chapter: 1, kicker: 'Exercises', text: `Over ${fmt(kit.count('exercises'))} exercises.`, anim: 'rise' },
      { at: w('with') - 0.1, chapter: 1, kicker: 'Exercises', text: 'Start and end pictures.', anim: 'wipe' },
      { at: w('and', { after: 11 }), chapter: 1, kicker: 'Exercises', text: 'Easier or harder versions.', anim: 'rise' },
      { at: ch[1], chapter: 2, kicker: 'Organs', text: 'Switch to organs.', tone: 'green', anim: 'wipe' },
      { at: w('and', { after: 16 }), chapter: 2, kicker: 'Organs', text: 'See what it needs.', tone: 'green', anim: 'words' },
      { at: ch[2], chapter: 3, kicker: 'Foods', text: 'The foods with the most.', tone: 'green', anim: 'rise' },
      { at: w('per') - 0.1, chapter: 3, kicker: 'Foods', text: 'Per real serving.', tone: 'green', anim: 'wipe' },
      { at: w('Eight'), chapter: 3, kicker: 'Foods', text: `${fmt(kit.count('foods'))}+ foods, ${fmt(kit.count('nutrients'))} nutrients.`, tone: 'green', anim: 'rise' },
      { at: w('Bananas'), chapter: 3, kicker: 'Foods', text: 'Bananas for potassium?', tone: 'green', anim: 'wipe' },
      { at: ch[3], chapter: 4, kicker: 'Train', text: 'A weekly plan, made for you.', anim: 'rise' },
      { at: w('checks') - 0.25, chapter: 4, kicker: 'Train', text: 'Checks it’s balanced.', anim: 'wipe' },
      { at: ch[4], chapter: 5, kicker: 'Eat', text: 'Food and water, tracked.', tone: 'green', anim: 'rise' },
      { at: w('shows') - 0.2, chapter: 5, kicker: 'Eat', text: 'What each meal fed.', tone: 'green', anim: 'wipe' },
      { at: ch[5], chapter: 6, kicker: 'Journal', text: 'Every set, every meal.', tone: 'sepia', anim: 'words' },
      { at: ch[6], chapter: 7, kicker: 'Yours', text: 'Everything stays on your phone.', tone: 'ink', anim: 'words', size: 48 },
      { at: w('Seven'), chapter: 7, kicker: 'Yours', text: `${kit.count('languages').value} languages, ${kit.count('themes').value} themes.`, tone: 'ink', anim: 'rise' },
    ],
    beats: [
      { type: 'chapters', at: ch[0] - 0.1, until: endAt - 0.05, total: 7, items: ch.map((at) => ({ at })) },
      { type: 'subs', lines: subLines },

      // I · Muscles
      { type: 'key', shot: 'body', at: w('muscle') + 0.05, until: w('with') - 0.15, onPick: false, point: [[3.5, ...B(428, 1080)], [3.8, ...B(428, 1080)], [5.0, ...B(335, 900)]], letter: 'a', text: 'Quadriceps', side: 'right' },
      {
        type: 'panel', at: w('and') + 0.05, until: w('with') - 0.15, enter: 'rise', top: 600,
        content: { kind: 'picks', variant: 'grid', kicker: 'Best first for the quads', items: quadsPicks, count: { value: kit.count('exercises'), label: 'exercises', at: w('Over') } },
      },
      {
        type: 'panel', at: w('and', { after: 11 }) - 0.05, until: w('Switch') - 0.15, enter: 'slide', top: 760,
        content: { kind: 'ladder', kicker: `${ladder.title} · the app’s steps`, steps: ladder.steps, walkAt: w('easier') },
      },

      // II · Organs
      {
        type: 'key', shot: 'heart', at: w('heart...') + 0.05, until: w('Train') - 0.15, onPick: false, point: HEART, letter: 'b', text: 'Heart', tone: 'green', pulse: true, side: 'left',
        needs: { label: 'It needs', at: w('needs.'), items: heartNeeds, highlight: [{ index: 1, at: w('Then') }, { index: 0, at: w('Bananas') }] },
      },

      // III · Foods
      {
        type: 'panel', at: w('Then') + 0.05, until: w('Eight') - 0.1, enter: 'unfold', top: 640, roomZoom: 1.2,
        content: { kind: 'bars', variant: 'tiles', kicker: `${mg.name} · per real serving`, rows: d.foodsFor('magnesium', { count: 6 }), daily: mg.daily },
      },
      { type: 'counter', variant: 'ring', at: w('Eight') + 0.4, until: w('Bananas') - 0.2, value: kit.count('foods'), label: 'foods', tone: 'green', place: 'left', countDur: 0.9 },
      { type: 'counter', variant: 'roll', at: w('fifty-nine') - 0.1, until: w('Bananas') - 0.2, value: kit.count('nutrients'), label: 'nutrients', tone: 'green', place: 'right', countDur: 0.7 },
      { type: 'counter', variant: 'roll', at: w('potassium?', { after: 27 }) + 0.2, until: w('Train') - 0.2, prefix: '#', value: { value: banana.rank, source: 'app data: potassium ranking per serving' }, label: 'banana, for\npotassium', tone: 'green', place: 'right', countDur: 0.6 },
    ],
    end: { at: endAt, variant: 'tiles', tiles: 'counts', nameAt: endAt, nameEnd: v.wordEnd('Atlas.'), words: ['Free', 'Offline', 'No account'] },
  };
};
