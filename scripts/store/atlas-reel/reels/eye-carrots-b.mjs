// The eye reel's B hook for an A/B test: "What are your eyes asking for?" instead of "Carrots for your
// eyes? That's half the story."; the rest is the same reel (eye-carrots.mjs).

import { eyeReel } from './eye-carrots.mjs';

export default (kit) => eyeReel(kit, 'asking');
