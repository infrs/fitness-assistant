# Lessons: mistakes the owner has corrected

Read this before every reel. Each entry: what happened, why it matters, the rule, and how it is
enforced. `check:` = a timeline rule in `lib/check.mjs`; `lint:` = a frame rule in
`runtime/lint.js`; `engine:` = the engine makes the mistake impossible; `eyes:` = only looking
catches it (contact sheet, stills). Add new entries at the end with the date.

1. **White text stickers vanished** on white-theme footage (template A, 2026-11-15). Text needs
   contrast with whatever is behind it. Rule: text never sits straight on footage; it goes on
   paper, a card or a chip, with contrast ≥ 4.5:1 (3:1 at 30 px+). lint: `text-on-footage`, `contrast`.
2. **An orphan word**: "The exercises that train / it" (12 s cut, 2026-11-10). It looks broken
   and is harder to read. Rule: titles are one line, 6 words at most. lint: `wraps`, `overflow`;
   check: `title-words`.
3. **A plate number switched before its scene finished leaving** (12 s cut, 2026-11-10). Things
   belong to their scene. Rule: anything tied to a scene changes with that scene's title. engine:
   titles carry their own plate numbers.
4. **Two captions cross-faded over each other** (template C, 2026-11-15): two half-visible texts
   read as mud. Rule: never two texts in the same place at once; the old one leaves, then the new
   one arrives. lint: `overlap`.
5. **End card and logos off-centre** (all templates, 2026-11-15). I centred them in the lopsided
   safe area (x 505), 35 px left of the frame's centre. Rule: centre on the frame, x = 540, with
   160 px margins on both sides. lint: `centre`.
6. **Quick full-screen moves of phone recordings** (punch-ins, whip cuts, templates A/B,
   2026-11-15). The owner says they ruin retention. Rule: footage stays inside the plate; the
   camera only drifts (≤ 650 px/s, ≤ 0.35 zoom/s); 3D at ≤ 1.25×; no punch-ins on phone UI.
   check: `speed`, `camera`, `phone-punch-in`.
7. **The 3D in a square window with lots of empty paper** (template C, 2026-11-15). Rule: the 3D
   sits in the tall 9:16 plate; panels fill the plate rather than leaving bands of empty white.
   engine: the plate; eyes: empty bands.
8. **Numbers from screenshots went stale.** Ranks 3–8 were shown as the top foods. 400 mg was
   used where the app's standard is 420 mg. A screenshot said 128 exercises where the app now has
   129 (2026-11-15). Viewers who install would see different numbers. Rule: every number comes from
   `kit` (the app's own data and ranking). check: `hand-typed`, `stale-screenshot`.
9. **Picks landed late**: the heart turned black after "heart" was said (2026-11-10). The
   picture and the word should arrive together. Rule: compute the shot from the probe's pick
   times so the pick lands on its word. check: `key-on-pick`, `pick-on-word`.
10. **A rising panel covered the picked part** (template E draft, 2026-11-15). Rule: the subject
    stays visible. engine: shots with `focus` lift the subject above panels before they arrive;
    lint: `subject-covered`.
11. **Small grey text unreadable on the busy 3D** ("It needs", 2026-11-15). Rule: small text gets
    a white backing. lint: `text-on-footage`, `contrast`.
12. **Hollow outline captions** on light footage (template B, 2026-11-15). Rule: no outlined text;
    ink on paper/white, or white on a solid colour. lint: `contrast`.
13. **The voice was matched to the wrong audio.** I counted pauses by hand, so the 12 s cut said
    "best first" where it should say "Now tap an organ", and dropped that line (made 2026-11-10,
    found 2026-11-15). A video whose words don't match its pictures. Rule: always time voices with
    `voice` (it matches punctuation to pauses) and require the sound check to pass; make shorter
    cuts only with `splice`, by whole phrases. check: `voice-sound-check`.
14. **A word said twice**: `word('Body')` found "…this 3D body", so the end card came at 1.76 s
    (2026-11-15). Rule: words that repeat ("body", "and", "it", "the") need `{ after }`.
    check: `end-early`, `title-hold`.
15. **The footage was drawn over the panels**, an engine stacking bug (2026-11-15). Every check
    passed and only the contact sheet showed it. Rule: always look at the contact sheet and a few
    stills before showing anyone. lint: `hidden` (text covered by anything).
16. **Text a few pixels past the safe line** (a count ending at x 922; names under y 1500,
    2026-11-15). Rule: panel content is 756 px wide; keep text inside x 90–920, y 140–1500 (the top was 220 until 2026-11-16, lesson 24).
    lint: `safe-area`.
17. **Charts still growing when their panel left**; the ring never finished (2026-11-15). People
    need time to read. Rule: content finishes at least 0.7 s before its panel leaves; panels with
    charts stay up about 2 s. engine: timing adapts; check: `too-fast`.
18. **Long food names collided in columns**, and two columns both said "Pumpkin seeds"
    (2026-11-15). Rule: names stay distinct ("Pumpkin seeds, roasted") and never touch.
    engine: `shortName`; lint: `overlap`.
19. **Repetition.** The owner wants new ideas, not re-skins (2026-11-15). Rule: change at least half
    the moves against recent reels; build new parts when an idea needs them. check: `repeats`.
20. **The old canvas-drawn pipeline** (`scripts/store/reel/`) looked worse; the owner chose the
    atlas-plate look (2026-11-15). Rule: new reels use this engine and style.md.
21. **A take played past its end** into the next take (an x-ray flash in the first 3D cut,
    2026-11-07). Rule: hold a shot (`hold`) instead of letting it run on; never play across a hard
    cut in a recording. check: `crosses-cut`, `runs-out`.
23. **The end card showed a chest still instead of the logo** (medallion variant, whole-app-20s,
    2026-11-15). The end card is where people learn the brand. Rule: the end card always shows
    the app icon; the medallion variant is retired. check: `end-logo`.
22. **3D sped up to 1.4–1.5×** to fit a short voice: its camera moves felt rushed (2026-11-10).
    Rule: ≤ 1.25×; for a short cut, show fewer moments instead. check: `speed`.
24. **Too much empty paper above the video** (eye reel, 2026-11-16). The header started at y 224
    and the plate at 356, leaving ~220 px of bare paper on top. The owner asked for the video
    higher, "for every future reel". Rule: the header starts at y 150 and the plate 132 px under it
    (plate y 282), so the paper above and below the plate is about even; text may go up to y 140.
    engine: `HEADER_TOP` and `PLATE` in `runtime/engine.js` (every reel uses them); lint:
    `safe-area` with the new top.
25. **The end card had no numbers** (eye reel, 2026-11-16). I used the logo-only `quiet` card;
    the owner had already said to always have the numbers. The count tiles (muscles, exercises,
    foods, nutrients, all from the app) are the proof of what the app holds. Rule: every end card
    is `variant: 'tiles', tiles: 'counts'`. check: `end-numbers`.
