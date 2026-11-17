---
name: atlas-reel
description: Make Body Atlas promo reels for TikTok, Instagram Reels and YouTube Shorts in the owner's chosen "atlas plate + live numbers" style, with the repo's reel engine (scripts/store/atlas-reel). Use this whenever the owner wants a promo video, ad, reel, short, story video, motion-graphics clip or app trailer, wants to turn a screen recording or 3D recording of the app into a video, has a new ElevenLabs voiceover to cut a video to, wants a shorter cut, a new hook or an A/B variant, or wants to change or re-export an existing reel, even if they don't say "reel" or name the style. Do not use for animations inside the app itself.
---

# Atlas reels

Short vertical videos (1080 × 1920, 30 fps, 10–25 s) that show the app's real 3D body in a tall
9:16 "atlas plate" while live data graphics (counters, bars, rings, chips, exercise reps) rise
inside it, cut to an ElevenLabs voiceover. The owner picked this look on 2026-11-15 (canvas
template E) after rejecting UGC-style phone footage, kinetic captions, and an older pipeline.

The engine draws every frame from a reel file, checks it against everything the owner has
corrected before, and exports a frame-exact MP4 with the voice. You supply the ideas.

## Read first, every time

1. `references/lessons.md`: every mistake the owner has flagged, why it matters, and the check
   that catches it. The owner asked for a system that "doesn't repeat the mistakes I told it to fix".
2. `references/style.md`: the look and the motion rules.
3. `references/parts.md`: the vocabulary (parts, variants, options) and the reel file format.
4. `references/ideas.md`: how to come up with a reel that is new, not a re-skin of the last one.

## The commands

All from the repo root: `node scripts/store/atlas-reel/reel.mjs <command>`.

| Command | What it does |
|---|---|
| `import <recording.mp4> --name x` | Crops a raw recording to the app's 3D area, makes a light 1080×1920 copy in `assets/store/motion/atlas-reel/media/`, and probes it |
| `probe <recording.mp4>` | Finds the 3D area, the picks (a picked part turns solid black), hard cuts and calm stretches; writes an annotated contact sheet |
| `frames <recording.mp4> 3.1,12.9` | Full frames with a 100 px grid in the plate's 1080×1920 frame, to read positions for keys |
| `voice <audio> --script "…"` | Times every word (or `--alignment <elevenlabs.json>` for exact times) and runs the sound check |
| `splice <audio> --take "0:0-2,1,4,6,11-14" --out x.wav` | A shorter voice from whole phrases of a longer one, with its word times; `--before <timed line>` puts another line (an A/B hook) first |
| `check <reel>` | Timeline checks + frame checks every 0.2 s + a contact sheet in `assets/store/motion/atlas-reel/work/` |
| `stills <reel> 2.4,6.1` | Full-size frames, to judge details |
| `play <reel>` | Live preview with the voice at a local URL (open it in the browser pane or send it to the owner) |
| `export <reel>` | Runs the checks, then the MP4 → `assets/store/motion/export/<reel>.mp4`, and records the reel in `history.json`. Don't make `--preview` phone copies: the owner doesn't want them (2026-11-16); give the full file's path |
| `history` | Recent reels and the moves they used |

Rendering runs in headless Edge, so `check` takes about a minute and `export` a few minutes; run
`export` in the background.

## Making a reel

1. **Gather.** The voice (ElevenLabs mp3, plus the exact script; ask for the timestamps JSON if
   they can download it), recordings (`import` each; look at the probe contact sheet), and the
   facts (all numbers come from `kit.data`; see parts.md).
2. **Time the voice.** `voice …` and read the phrase table. Every phrase must pass the sound
   check. If one fails, the script was matched to the wrong stretch of audio: fix the script text
   before anything else (lesson 13).
3. **Come up with ideas.** Follow ideas.md: two or three concepts, a hook for each, then choose.
   Look at `history`, and pick moves that differ from the last reels.
4. **Plan the beats on the voice table.** One beat per phrase, a data moment every ~3 s, picks
   landing on their words (compute shot `from` from the probe's pick times; see parts.md).
5. **Write `scripts/store/atlas-reel/reels/<id>.mjs`.** Put every time on a spoken word with
   `v.word(…)` (use `{ after }` for words said twice). Take every number from `kit`.
6. **Check until clean.** `check <id>`. Fix every error. Read every warning and either fix it
   or be able to say why it is fine. Then look at the contact sheet and a few `stills`
   yourself: the checks cannot judge taste, and the worst bug so far (footage drawn over the
   panels) was found by looking.
7. **Show, then export.** Give the owner `play` or stills when the idea is new to them; `export`
   when it is settled. Tell them what is estimated (word times without ElevenLabs timestamps).

## When the owner gives feedback

Fix it in the reel, then make it permanent: add a numbered entry to `references/lessons.md`
(what happened, why it matters, the rule), and if a machine can see it, add a check, in
`lib/check.mjs` for the timeline or `runtime/lint.js` for drawn frames. Re-run `check` on the
other reels in `reels/` so an old reel doesn't keep the mistake. A preference about taste goes
into style.md or ideas.md instead, with the reason.

## Extending

New moves are welcome: that is how reels stay fresh. Add a part or a variant in
`runtime/parts.js` following the contract in parts.md (pure function of time, text marked for
the checks), use it in a reel, check it, then document it in parts.md. Never copy an old reel
file and only swap the words; start from the ideas.

The older pipeline in `scripts/store/reel/` is not this style and the owner disliked its results;
don't use it for new reels.
