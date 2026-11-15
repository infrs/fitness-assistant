// Cover frame: the whole muscle layer in the plate, the hook, and the muscle count.
// Render with: reel.mjs stills cover-muscles 2.5
const BODY = 'assets/store/motion/atlas-reel/media/chest-to-heart-2026-11-07.mp4';

export default (kit) => ({
  title: 'Cover: muscles layer',
  concept: 'Still cover: full muscle body, "Tap any muscle.", 85 muscles counter.',
  duration: 3,
  media: { body: BODY },
  shots: [{ id: 'muscles', media: 'body', start: 0, from: 0.3, rate: 1, hold: 0.3, cam: [[0, 540, 1000, 1.0]] }],
  titles: [{ at: 0, kicker: 'Muscles', text: 'Tap any muscle.' }],
  beats: [
    { type: 'counter', variant: 'ticks', at: 0, until: 2.9, countAt: 0, countDur: 1.0, value: kit.count('muscles'), label: 'muscles\nyou can tap', place: 'left' },
  ],
});
