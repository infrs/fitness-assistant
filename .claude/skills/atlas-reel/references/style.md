# The atlas reel look

The app is a 19th-century anatomical atlas put to work: white plate paper, near-black ink, colour
used only as a section code. A reel is a plate from that atlas coming alive: calm, precise and
premium, but with something moving every moment so viewers stay.

## Frame

- 1080 × 1920, 30 fps. Background: pressed paper `#f2f1ec`.
- **The plate**: a 9:16 card, 820 × 1458 at (130, 282), white, 2 px ink outline, 10 px corners,
  with registration marks just outside its corners. The footage lives here at its own 9:16
  shape. The owner chose this over a square window with paper around it ("so much empty space").
- **The header** above the plate: a kicker `PL. II · EXERCISES` (Jost 600, 24 px, uppercase,
  letter-spaced, section colour) and a title (Source Serif 4 SemiBold, 54 px, one line), centred
  on x = 540. Plate numbers count up per title automatically. The header starts at y 150
  (`HEADER_TOP` in `runtime/engine.js`) and the plate 132 px under it. Move both together by
  changing that one number; never leave a tall band of bare paper above the header (lesson 24).
- **Safe area for text**: x 90–920, y 140–1500. The platforms cover the rest (top bar, right-hand
  buttons, caption and music bar at the bottom). Pictures and footage may run past it; text may not.
- **Centring**: the safe area is lopsided (90 px left, 160 px right), so centre things on the
  frame, x = 540, with 160 px on both sides. Never centre in the safe area (lesson 5).

## Colour and type

| Use | Colour |
|---|---|
| Muscles, exercises, the brand, the call to action | crimson `#9e1b32` (wash `#f6e7ea`) |
| Food, nutrients, organs | atlas green `#1f6b45` (wash `#e4f0e9`) |
| Bones | sepia `#6b4e1f` |
| Neutral (plan, log, track) | ink `#1a1a18` |
| Paper / card / hairline / quiet text | `#f2f1ec` / `#ffffff` / `#e3e1da` / `#5e5d57` |

Source Serif 4 SemiBold for titles, names and labels; Source Serif 4 Italic for small captions
("start → end", "train & nutrition"); Jost Medium/SemiBold for numbers, kickers, chips and the CTA.

## Motion grammar

What moves:
- **Numbers** count up (counters, values on bars, the % in a ring), and odometers roll.
- **Data grows**: bars, columns, tiles, rings, tick rows lighting up one by one.
- **Leader lines draw** from a dot on the body part to its name; a ripple marks the tap; an
  organ can pulse.
- **Chips pop in** with a small overshoot, and one can light up to lead into the next scene.
- **Exercise reps**: the app's start picture gives way to its end picture.
- **Panels rise, slide or unfold inside the plate**, and the camera lifts the subject into the space above them.
- **Shot changes stay inside the plate**: dissolve, wipe (with a hairline), iris (from the part), scan (top to bottom with a hairline).
- **Titles** rise, wipe or build word by word on the voice.

What stays calm:
- **The camera only drifts.** Pans stay under 650 px/s and zooms under 0.35/s. The 3D plays at
  1.25× at most; the app's own camera moves are already fast.
- **Phone screen recordings** never fill the frame with punch-ins or whip cuts (lesson 6). If
  they appear, they appear calm, inside the plate.
- **Pacing:** one idea at a time. After a big move, about 0.6–1 s of rest. Something should still
  be moving (a count, a pulse, a slow drift), so the frame never freezes dead.

Never: gradients, glows, heavy drop shadows, pill buttons, emoji, neon "fitness" energy, stock
people, flashes, shakes, hollow outline text, text straight on footage.

## Words

- On-screen text follows the voice: the key words of each line, as they are spoken.
- Titles: 6 words at most, on one line, held at least 1.2 s.
- The hook is readable on frame 1.
- Text always sits on paper, a white card or a chip, never on the footage. Contrast is at least
  4.5:1 (3:1 for 30 px and up).
- Numbers come from the app (`kit`), never from screenshots or memory. Growing counts are rounded
  down with a plus (1,251 → "1,200+"; 866 → "800+"). Fixed facts are exact (85 muscles).
- The end card: Body Atlas, "train & nutrition", the count tiles (always the numbers, lesson 25), Free · Offline · No account (each word as it is
  said), and "Free on Google Play". Never "App Store" until the iOS app exists.
