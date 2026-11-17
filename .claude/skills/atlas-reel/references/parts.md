# Parts, variants and the reel file

Contents: the reel file · kit (voice, data, probes) · shots · titles · counter · key · panel
(picks, bars) · end card · lining up picks with words · adding a part or a variant.

A working example to read before writing a new reel: `scripts/store/atlas-reel/reels/whole-app-20s.mjs`.
Don't copy it and swap words; use it to see the syntax.

## The reel file

`scripts/store/atlas-reel/reels/<id>.mjs` exports a function of the kit:

```js
const VOICE = 'assets/store/motion/atlas-reel/media/voice-20s.mp3';
const BODY = 'assets/store/motion/atlas-reel/media/chest-to-heart-2026-11-07.mp4';

export default (kit) => {
  const v = kit.voice(VOICE);          // word times (run `reel.mjs voice` on the audio first)
  const w = (x, o) => v.word(x, o);    // w('heart'), w('and', { after: 10 }), w('free', { n: 2 })
  const [chestPick, heartPick] = kit.probe(BODY).picks;
  return {
    title: 'Short name', concept: 'One line: the idea and the moves',
    voice: VOICE,                      // duration defaults to the voice + 0.6 s
    media: { body: BODY, train: 'assets/store/motion/screens/11-train.jpg' },
    shots: [ … ], titles: [ … ], beats: [ … ], end: { … },
  };
};
```

Paths are relative to the repo root. Media: videos (probed automatically on first use; give
`{ file, crop: {x,y,w,h} }` to override the 3D area) and still images (screenshots, 3D stills).

## kit

- `kit.voice(path)` returns:
  - `word(text, { after, n })`: when a word is said. Words said twice ("body", "and", "it")
    need `after`; lesson 14.
  - `wordEnd(text)`: when that word ends.
  - `phrase(i | word)`: `{ text, start, end }`.
  - `words`, `phrases`, `duration`.
- `kit.probe(path)` returns `{ picks, jumps, calm, crop, duration }`. Picks are source times
  where a part turns black.
- `kit.count(name)` returns `{ value, suffix, exact, source }` for `muscles`, `exercises`,
  `foods`, `organParts`. Growing counts come rounded ("1,200+").
- `kit.data` is the app's own data and functions (`src/data/*.ts`):
  - `foodsFor(nutrient, { basis: 'serving', count })`: rows ranked the way the app ranks them.
  - `nutrient(key)`: `{ name, unit, daily }`, where `daily` is the app's standard target
    (magnesium 420 mg).
  - `needsOf(organPartId)`: `[{ key, name, why }]`, e.g. `left_ventricle`.
  - `organPart(id)`, `muscle(id)` (gives `label` and `group`).
  - `topPicks(subMuscleOrGroup, n)`: the app's best-first exercises, with picture file names.
  - `exerciseCount([subMuscleIds])`.
  - `counts`.
  - `raw`: every data module, for anything else.

Ids live in `src/data/muscles.ts` (e.g. `pec_major_sternocostal` = Middle pectoralis major,
group `chest`) and `src/data/organs.ts` (e.g. `left_ventricle`, `kidneys`…).

## Shots (the footage in the plate)

`{ id, media, start, from, rate, hold, enter, cam, focus }`

- `start`: reel time it appears. It ends where the next shot starts.
- `from` / `rate`: source second it starts at, and speed (≤ 1.25).
- `hold`: freeze at this source second (instead of running into whatever comes next in the recording).
- `enter`: `cut` | `dissolve` (0.4 s) | `wipe` (0.6 s, hairline) | `iris` (0.65 s, from `focus`) | `scan` (0.7 s, hairline).
- `cam`: `[[t, x, y, zoom], …]` in the media's 1080 × 1920 frame. Leave it out for a slow drift. Keep moves slow (the check enforces it).
- `focus`: `[x, y]` or `[[sourceTime, x, y], …]`, the subject. While a panel covers the lower
  plate, the camera lifts the focus into the free space above it, starting a little before the
  panel. This is why a key's part never ends up under a panel.

## Titles

`{ at, until, kicker, text, tone, anim, size }`. `until` defaults to the next title.
`anim`: `rise` | `wipe` | `words` (each word appears as it is said; separators like `·` arrive
with the next word). The first title at 0 is fully visible on frame 1.

## counter (overlaps the plate's lower edge, left or right)

`{ type: 'counter', variant, at, until, value: kit.count('muscles'), label: 'muscles\nyou can tap', tone, place: 'left' | 'right', countAt, countDur }`

- `ticks`: big number + a row of ticks lighting up (one per unit up to 120, else 100). Up to 12
  units draw as wide segments (6 parts of the eye).
- `ring`: a ring filling around the number.
- `roll`: odometer digits rolling into place, suffix last.
- `prefix: '#'` puts a sign before the number: a rank ("#3"). A rank is not a `kit.count`, so give
  `value: { value, source: 'app data: …' }` to say where it comes from.

## key (a part named on the 3D)

`{ type: 'key', shot, at, until, point, letter: 'a', text, tone, pulse, side, top, word, onPick, needs }`

- `point`: like `focus`; follow a moving part with source-time keys (read them off `frames`).
- `at`: the pick time (see "Lining up picks"). `word`: the word the pick should land on (checked).
- The name chip sits in the plate's top band, left or right of the part, and a line draws from
  the dot up to it.
- `needs: { label: 'It needs', items: [{ key, text }], highlight: { index, at } }` stacks chips
  under the name. The highlighted chip fills with colour, a hand-off to the next scene.
  - `items[i].at`: the chip pops in on its own spoken word (else they stagger in after `at`).
  - `highlight` may be a list, `[{ index: 0, at }, { index: 1, at }]`: each chip lights in turn.
  - Name chips the way the voice says them ("Omega-3", not "Omega-3 EPA + DHA"); a short stack
    leaves room for the part beside it.
- **Room for the part.** While a panel is up, the strip above it is only ~450–600 px tall, too
  short to stack four chips over the part. Put the chips on one side and push the part to the
  other: give the shot a `cam` whose x is off to the chips' side (the frame's edge keeps it
  centred until a panel arrives), and give the panel `roomZoom` (~1.35) and a lower `top`. Check
  it in `stills`: the lint can't see footage under a chip (eye reel, 2026-11-16).

## panel (rises inside the plate; the camera makes room)

`{ type: 'panel', at, until, top, enter: 'rise' | 'slide' | 'unfold', roomZoom, content }`.
`top` defaults: picks 560, bars 430.

- **picks**: `{ kind: 'picks', variant, kicker, items: kit.data.topPicks(id, 3), count: { value: kit.count('exercises'), label: 'exercises', at } }`
  - `list`: a picture box beside a ranked list; the highlight walks down and each pick does its rep.
  - `carousel`: one big card at a time, sliding the full width.
  - `grid`: all picks side by side, the named one framed and doing its rep.
  - Each pick needs at least 0.8 s (checked).
- **bars**: `{ kind: 'bars', variant, kicker, rows: kit.data.foodsFor('magnesium', { count: 6 }), daily: kit.data.nutrient('magnesium').daily, ringAt }`
  - `bars`: ranked rows with growing bars.
  - `columns`: columns rising.
  - `tiles`: a 3 × 2 grid of counting tiles.
  - With `daily`, the header names the top food and a ring fills to its share of a day.
  - Timing adapts to the panel's length; give it about 2 s or more (checked).
- **laps**: one food's share of a day as a ring that keeps lapping past 100 % (each lap one day,
  laps alternate green and ink, "≈ 2½ days" under it). `daily` is required.
  - With rows, `{ kind: 'laps', kicker, rows: foodsFor(key, { count: 3 }), focus: <index>, daily, ringAt }`:
    the ranked list on the left with the food framed in its place, the ring on the right. Good for
    "not the #1, but…" (carrot juice is #3).
  - Without rows, `{ kind: 'laps', kicker, food: <a foodsFor row>, daily, ringAt }`: a bigger ring
    beside the food's name, serving and amount.
  - The ring takes 0.5 s + 0.3 s per lap, at most 1.3 s; start it on the food's words and leave
    0.7 s after it before the panel goes.
- **fact**: `{ kind: 'fact', kicker, quote: kit.data.needsOf(part)[i].why, cite, quoteAt, wordGap, stat: { food, daily, label, at, daysAt } }`.
  Quotes the app's own "why" note word by word, then one food answers it with a big counting
  share of a day and "≈ N days". Use it when the voice paraphrases the note; the quote must be the
  app's text, never a rewrite.

## end card (centred on x 540)

`{ at, variant, tiles, medallion, nameAt, nameEnd, words, cta, ctaAt }`

- `tiles`: icon, name, rule, three counting tiles (`tiles: 'counts'` = muscles / exercises / foods).
- `quiet`: retired. It had no numbers, and the owner wants the numbers on every end card (lesson 25; the check refuses it).
- `medallion`: retired. It replaced the app icon with a 3D still, and the owner wants the logo
  on every end card (lesson 23; the check refuses it).

`words: ['Free', 'Offline', 'No account']` appear as they are said; the CTA follows the last word.

## Lining up picks with words

The probe gives the source time of each pick. To land a pick at reel time `T` (for example on the
word "heart") with a shot starting at `start` and playing at `rate`:
`from = pick - (T - start) * rate`, or fix `from` and `rate` and solve
`start = T - (pick - from) / rate`. The check warns when a key appears more than 0.1 s before
or 0.5 s after its pick, or a pick lands more than 0.35 s from its `word`.

## Adding a part or a variant

A part is `(ctx, b) => ({ update(t) { … } })` in `runtime/parts.js`, registered in `PARTS`.
Variants are branches inside a part.

- **Build once, update by time.** Build the DOM once; `update(t)` only sets styles and text
  for time t (use `set(node, prop, value)`), so any frame can be drawn in any order.
- **Easing.** Use `E` (ease out), `IO` (in-out) and `BACK` (small overshoot) on `seg(t, a, b)`.
- **Marks for the checks:**
  - every text element gets `data-text`, plus `data-oneline` if it must not wrap;
  - the part's root gets `data-comp`;
  - anything that can cover footage gets `data-cover`;
  - call `settling(node, moving)` while it animates in or out.
- **The plate.** For things inside the plate, use `ctx.plate.over` and `ctx.map(shot, x, y, t)`
  for positions on the footage.

Then use it in a reel, run `check`, look at stills, and add it to this file. The fingerprint
(`type:variant`) is automatic, so the variety check knows about it.

## Long tours and web cuts (whole-atlas-web, 2026-11-16)

- **Chapters.** A title may carry `chapter: n`: its plate number is the chapter's ("PL. IV"), so
  several titles share one; `chapter: 0` is the hook (kicker only, no number).
- **chapters** beat: `{ type: 'chapters', at, until, total: 7, items: [{ at }, …] }`, a small
  I … VII index above the header with a marker sliding to the current chapter. It sits above
  y 140, so it needs a web cut's `safe` (below). End it before the end card.
- **subs** beat: `{ type: 'subs', lines: [{ at, until, words: [{ w, at }] }] }`, the spoken line
  under the plate, each word turning ink as it is said, for players that start muted (Reddit,
  websites). Build lines from `v.phrases` / `v.words` (whole-atlas-web.mjs joins short phrases
  into lines of ≤ 46 characters). End it before the end card.
- **`safe: { t, b }`** on the reel widens the text area for a web cut (no platform buttons
  there), e.g. `{ t: 80, b: 1900 }`. TikTok/Reels/Shorts cuts keep the default.
- **ladder** panel: `{ kind: 'ladder', kicker, steps: kit.data.ladder('single-leg-squat').steps, walkAt }`:
  the app's easier → harder steps (Progress tab) in a row, a marker walking along, each step doing
  one rep. Ladders: push-up, pull-up, dip, single-leg-squat, lunge, plank, … (`src/data/progressions.ts`).
- **kit.count** also has `languages` (7) and `themes` (13 colour themes; Automatic not counted).

## Phone screen clips

Phone screens are 1080 × 2400, taller than the plate. Import each clip with a 9:16 window:
`--crop 0,60,1080,1920` keeps the app's header and drops the status bar and the tab bar; a lower
window (`--crop 0,280,1080,1920 --from 23 --to 28`) keeps a bottom button in view. Several
windows of one recording are fine: import each as its own media. A phone take of the 3D needs a
tight window clear of the side buttons and bottom toolbars (`166,250,748,1330` on 2026-11-16);
check the corners in `stills`, the lint can't see app buttons in the footage.
`import` now clears the probe's crop on the copy (it used to find a smaller "3D area" inside an
already-cropped phone clip and the reel cropped it twice).

## End card colour and A/B hooks (eye reel, 2026-11-16)

- `end.tone: 'green'`: the icon (assets/store/motion/brand/app-icon-512-green.png), the dots
  and the Google Play button turn atlas green, like the Eat tab, for a food/nutrition reel (the
  owner asked for it on the eye reel). The count tiles keep their own colours: muscles and
  exercises crimson, foods and nutrients green. Default is crimson.
- **A/B hooks.** Record the B line on its own in ElevenLabs, time it with `voice`, then
  `splice <A take> --take "2-6,8-24" --before <B line> --out voice-x-b.wav` puts it in front of
  the rest of the take. Make the reel a builder with both hooks (`eyeReel(kit, 'carrots' | 'asking')`
  in reels/eye-carrots.mjs) and a thin `<id>-b.mjs`; set `abOf: '<A id>'` on B so the variety
  check doesn't refuse it for matching A. Word lookups with a fixed `{ after: 22 }` break when the
  hook's length changes: tie them to another word (`{ after: w('four') }`).
