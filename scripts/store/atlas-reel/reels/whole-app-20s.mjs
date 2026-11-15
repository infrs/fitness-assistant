// One body, the whole app, on the full 20 s voiceover: tap a muscle → its best exercises (a
// carousel of reps) → tap an organ → what it needs → the foods that feed it (columns) → plan, log,
// track → make it yours → a medallion end card. Every time sits on a spoken word; every number
// comes from the app.

const VOICE = 'assets/store/motion/atlas-reel/media/voice-20s.mp3';
const BODY = 'assets/store/motion/atlas-reel/media/chest-to-heart-2026-11-07.mp4';
const SCREENS = 'assets/store/motion/screens';

export default (kit) => {
  const v = kit.voice(VOICE);
  const w = (x, o) => v.word(x, o);
  const d = kit.data;
  const [chestPick, heartPick] = kit.probe(BODY).picks; // where the recording turns each part black

  // the chest is picked in the pause after "…this 3D body"; the heart on the word "heart"
  const chest = { from: 0.3, rate: 1.15 };
  const chestAt = (chestPick - chest.from) / chest.rate;
  const heart = { from: 10.1, rate: 1.19 };
  const heartAt = w('heart') + 0.05;
  const heartStart = heartAt - (heartPick - heart.from) / heart.rate;
  // the heart moves while the camera settles (source time, x, y in the 1080 x 1920 frame)
  const heartPoint = [[heartPick, 655, 1100], [heartPick + 0.4, 640, 1060], [heartPick + 1.3, 565, 965]];

  // what every heart chamber needs, by the app's own organ notes
  const chambers = ['right_atrium', 'left_atrium', 'left_ventricle'].map((p) => d.needsOf(p).map((n) => n.key));
  const needs = chambers[0].filter((k) => chambers.every((list) => list.includes(k))).map((k) => ({ key: k, text: d.nutrient(k).name }));
  const mg = d.nutrient('magnesium');
  const muscle = d.muscle('pec_major_sternocostal');

  return {
    title: 'The whole app in 20 seconds',
    concept: 'Muscle → best-first exercises (carousel of reps) → organ → its needs → foods (columns) → plan/log/track → themes → medallion end card.',
    voice: VOICE,
    media: {
      body: BODY,
      train: `${SCREENS}/11-train.jpg`,
      eat: `${SCREENS}/09-eat.jpg`,
      journal: `${SCREENS}/10-journal.jpg`,
      neon: `${SCREENS}/13-theme-neon.jpg`,
      sakura: `${SCREENS}/14-theme-sakura.jpg`,
      ocean: `${SCREENS}/15-theme-ocean.jpg`,
    },
    shots: [
      { id: 'chest', media: 'body', start: 0, ...chest, hold: 5.2, focus: [540, 950] },
      { id: 'heart', media: 'body', start: heartStart, ...heart, hold: 14.9, enter: 'scan', focus: heartPoint },
      { id: 'train', media: 'train', start: w('Plan') - 0.12, enter: 'wipe' },
      { id: 'eat', media: 'eat', start: w('Log') - 0.12, enter: 'wipe' },
      { id: 'journal', media: 'journal', start: w('Track') - 0.12, enter: 'wipe' },
      { id: 'neon', media: 'neon', start: w('Make') - 0.1, enter: 'iris' },
      { id: 'sakura', media: 'sakura', start: w('Make') + 0.32, enter: 'dissolve' },
      { id: 'ocean', media: 'ocean', start: w('Make') + 0.74, enter: 'dissolve' },
    ],
    titles: [
      { at: 0, kicker: 'Muscles', text: 'Tap any muscle.', anim: 'wipe' },
      { at: w('and'), kicker: 'Exercises', text: 'The exercises that train it.', anim: 'words' },
      { at: w('Over'), kicker: 'Exercises', text: '1,200+ exercises. Best first.', anim: 'rise' },
      { at: w('Now'), kicker: 'Organs', text: 'Now tap an organ.', tone: 'green', anim: 'wipe' },
      { at: w('and', { after: 10 }), kicker: 'Nutrition', text: 'The foods that feed it.', tone: 'green', anim: 'rise' },
      { at: w('Plan'), kicker: 'Your week', text: 'Plan · Log · Track', tone: 'ink', anim: 'words' },
      { at: w('Make'), kicker: 'Themes', text: 'Make it yours.', anim: 'wipe' },
    ],
    beats: [
      { type: 'counter', variant: 'ring', at: 0.35, until: w('and') - 0.2, value: kit.count('muscles'), label: 'muscles\nyou can tap', place: 'right' },
      { type: 'key', shot: 'chest', at: chestAt + 0.02, until: 7.5, point: [330, 950], letter: 'a', text: muscle.label },
      {
        type: 'panel', at: w('and') + 0.1, until: 7.5, enter: 'rise',
        content: {
          kind: 'picks', variant: 'carousel', kicker: 'Best first for the chest',
          items: d.topPicks('pec_major_sternocostal', 3),
          count: { value: kit.count('exercises'), label: 'exercises', at: w('Over') },
        },
      },
      {
        type: 'key', shot: 'heart', at: heartAt + 0.02, until: w('Plan') - 0.15, point: heartPoint, letter: 'a', text: 'Heart', tone: 'green', pulse: true, word: 'heart',
        needs: { label: 'It needs', items: needs, highlight: { index: needs.findIndex((n) => n.key === 'magnesium'), at: w('foods') - 0.1 } },
      },
      {
        // rises in the pause after "…heart", so the chart has ~2 s to grow and be read
        type: 'panel', at: w('heart') + 0.35, until: w('Plan') - 0.15, enter: 'slide',
        content: { kind: 'bars', variant: 'columns', kicker: `${mg.name} · per real serving`, rows: d.foodsFor('magnesium', { count: 6 }), daily: mg.daily },
      },
    ],
    end: {
      // "Body" is also said in "…this 3D body", so look for it after "Make it yours"
      at: w('Body', { after: w('Make') }), variant: 'tiles', tiles: 'counts',
      nameAt: w('Body', { after: w('Make') }), nameEnd: v.wordEnd('Atlas'),
      words: ['Free', 'Offline', 'No account'],
    },
  };
};
