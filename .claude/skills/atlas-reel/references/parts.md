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

- `ticks`: big number + a row of ticks lighting up (one per unit up to 120, else 100).
- `ring`: a ring filling around the number.
- `roll`: odometer digits rolling into place, suffix last.

## key (a part named on the 3D)

`{ type: 'key', shot, at, until, point, letter: 'a', text, tone, pulse, side, top, word, onPick, needs }`

- `point`: like `focus`; follow a moving part with source-time keys (read them off `frames`).
- `at`: the pick time (see "Lining up picks"). `word`: the word the pick should land on (checked).
- The name chip sits in the plate's top band, left or right of the part, and a line draws from
  the dot up to it.
- `needs: { label: 'It needs', items: [{ key, text }], highlight: { index, at } }` stacks chips
  under the name. The highlighted chip fills with colour, a hand-off to the next scene.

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

## end card (centred on x 540)

`{ at, variant, tiles, medallion, nameAt, nameEnd, words, cta, ctaAt }`

- `tiles`: icon, name, rule, three counting tiles (`tiles: 'counts'` = muscles / exercises / foods).
- `quiet`: icon, a bigger name, more air.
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
