# Coming up with a reel

The owner wants reels that "understand the style and how to use my recordings and create from it
with ideas and creativity, not just repetition". The style is fixed; the story, the order, the
data moment and the moves are yours to invent each time.

## 1. Start from one question a viewer has

Good reels answer one question with the app, in the app's own data. Some patterns (invent more):

| Pattern | Example | Data |
|---|---|---|
| What trains this? | "Which exercise hits this muscle?" | `topPicks`, `exerciseCount` |
| One exercise, two muscles | bench press → chest and triceps | `topPicks` of both, the shared pick |
| What does this organ need? | "What are your kidneys asking for?" | `needsOf(part)` |
| The surprising #1 | "Not bananas: the #1 potassium food per serving" | `foodsFor(key)` |
| Half a day in one serving | "3 tbsp of hemp seeds = half a day of magnesium" | `foodsFor` + `nutrient().daily` ring |
| Myth vs the app | "Spinach for iron?" | ranking vs the belief |
| From a tap to a plan | muscle → exercises → the Train tab | picks + a Train screenshot or recording |
| Count the body | "85 muscles, all tappable" | `counts` + a tour of picks |

Check the claim against the data before building it; if the data doesn't support the punchline,
pick another punchline.

## 2. Hooks (the first 1.5 s, readable on frame 1)

The hook decides whether anyone sees the rest. Use a question, a bold number, a surprising fact
from the data, or a direct instruction ("Tap any muscle."). Write two alternatives for an A/B
test; each needs its own voice line.

## 3. Plan the beats on the voice

Write the phrase table from `voice` next to your plan:
- **One beat per phrase.** A title on each line, a data moment every 2–4 s.
- **Picks land on their words.** The part turns black as its name or "this" is said; see
  parts.md for the arithmetic.
- **Rest after big moves.** About 0.6–1 s, while something small still moves.
- **The end card arrives on "Body Atlas"**, and each word on its word.
- **10–25 s.** A 12 s cut is a different reel, not a squeezed one. Choose fewer beats.

## 4. Vary on purpose

Run `history` first. A new reel should change at least half of its moves compared with the last
ones: title animations, shot transitions, counter variant and placement, panel variants and
entries, end-card variant, where keys sit, and the order of the story. The check warns at 55%
similarity and refuses at 75%. When a reel needs a move that doesn't exist (a two-food
comparison, a body-map heat strip, a "versus" ring…), build it (parts.md) rather than bending
an old one.

## 5. Using the owner's recordings

- **3D recordings** of the web app in a desktop browser (white theme): `import` crops them to the
  3D area and probes them. These are the footage for the plate. The probe's crimson PICK tiles
  are the moments a part turns black.
- **Phone recordings of the 3D** (eye reel, 2026-11-16): `import` keeps the app's side buttons,
  toolbar and bottom sheet. Re-import with `--crop x,y,w,h` (source pixels, 9:16) around the 3D
  only, then trim what's left with the media's `crop` in the reel. Picks the probe misses (a lens
  darkening behind the cornea, a thin nerve) need `frames` around each tap; write them down as
  constants in the reel file with how you found them.
- **Phone recordings** of the app's UI: good for a calm Train / Eat / Journal moment inside the
  plate. Never full-screen with punch-ins or quick cuts (lesson 6).
- **Screenshots** (`assets/store/motion/screens`): fine for UI moments, but numbers in them go
  stale (lesson 8); the check flags screenshots older than two weeks.
- **Stills of the 3D** (for a medallion end card): take one with `stills` from a reel, or use a
  frame from `frames`.

When footage is missing, ask the owner for a specific shot list rather than making do. For example:

> White theme, cursor hidden, 1080p or more. One recording per idea. Start on the whole body,
> wait 1 s, tap the chest, wait 2 s after it turns black, then switch to Organs, wait 1 s, tap
> the heart, wait 2 s. Move slowly; the reel speeds things up, never slows them down.

## 6. Voices (ElevenLabs)

- **Script.** Short lines. "…" for a short pause, a blank line for a longer one. Numbers written
  as spoken ("twelve hundred"). Give the exact script to `voice`.
- **Timestamps.** Ask for the "with timestamps" download if they can get it: word times become
  exact.
- **Sound check.** It must pass for every phrase. If many phrases "hear 0" s-sounds in a row
  while the speech stretches match the phrases one to one, the file may just be dull up top: the
  check now scales its threshold to the file (2026-11-16). Prove the timing before trusting it:
  per-phrase hiss should track the script better than a script shifted by one phrase.
- **Shorter cuts.** Use `splice` with whole phrases. A cut inside a phrase (like "Tap any muscle"
  out of "…on this 3D body") snaps to the quietest moment; tell the owner to listen to it.
