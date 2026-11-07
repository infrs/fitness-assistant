# Body Atlas: short-form motion video (TikTok, Reels, Shorts)

Made for **Claude Design**. The workflow:

1. Make the voice in ElevenLabs (script further down) and download `voiceover.mp3`.
2. In Claude Design, attach `voiceover.mp3`, every image in this folder (`brand/`, `3d/`, `screens/`) and, if you have it, your original screen recording of the 3D body. Then paste the prompt below. If it asks about a design system, answer "none".
3. Play the result with the voice and record or export it. Add quiet music under it inside TikTok, Instagram or YouTube.

---

## Prompt (copy everything between the lines)

---

Make a vertical motion-graphics promo video for my Android app **Body Atlas: train & nutrition**, for TikTok, Instagram Reels and YouTube Shorts.

### Format
- 1080 × 1920 (9:16), 30 fps, **20 seconds**, and it should loop cleanly (the last frame leads back into the first).
- Don't use a design system: use the look described below.
- Build the video as **one 1080 × 1920 artboard that plays the whole animation with the voiceover**; clicking it starts it from 0 s with the audio (browsers only play sound after a click). Nothing else may move or appear in the frame. Put the cover frame on a second artboard.
- **Safe zones:** the platforms cover the edges, so keep all text and key visuals inside the centre area: 90 px from the left, 160 px from the right, 220 px from the top and 420 px from the bottom.
- **The video is cut to the voiceover I attached** (`voiceover.mp3`, script in the storyboard below). Play it in the artboard and time every cut and text change to the moment its words are spoken. The storyboard timings are my estimate; the audio wins. Keep every scene's start and end time in one list, so I can ask you to nudge a scene.
- If I attached a screen recording of the 3D body, use it for the 3D scenes instead of the `3d/` stills, cut to the matching moments (muscles, chest picked, x-ray, organs, vessels, heart).
- Leave room for quiet background music under the voice; don't add music yourself.
- On-screen text follows the voice: show the key words of each line as they're spoken (not the full sentence). Max 6 words per line, held at least 1.2 s, readable with the sound off.

### What the app is
A free Android app that turns a real 3D human body into a guide to training and nutrition. You tap a muscle, organ or bone to see what it does, the best exercises for it and the foods that feed it. It works offline, needs no account, and has no subscriptions or paywalls.
Facts I can use: 85 named muscles · 1,200+ exercises with start/end pictures · 380+ foods ranked by a real serving · weekly training plan · meal, water and workout journal · 150 collectible cards · 13 themes · 7 languages.

### Look (follow this closely, it's the app's own design system)
- The app is styled as a **19th-century anatomical atlas put to work**: white plate paper, near-black ink, and colour used only as a section code.
- Colours: paper `#ffffff`, pressed paper `#f2f1ec`, ink `#1a1a18`, hairline `#e3e1da`, muted text `#5e5d57`. Section colours: **crimson `#9e1b32`** (muscles and exercise, also the brand colour), **atlas green `#1f6b45`** (food and organs), **bone sepia `#6b4e1f`**, with washes crimson `#f6e7ea` and green `#e4f0e9`.
- Type: **Source Serif 4** (SemiBold for headlines, Italic for small captions) and **Jost** (Medium or SemiBold for numbers, labels and the call to action). Both are on Google Fonts.
- Atlas details to animate: hairline rules (1 px ink), **thin leader lines that draw out from a body part to a serif name label** (dot → line → name), Roman-numeral plate numbers (I, II, III, IV), 8–10 px corners, solid colour header bars with white serif titles.
- Avoid: gradients, gloss, glow, drop-shadow-heavy floating cards, pill buttons, emoji, neon "fitness app" energy, stock-photo people. It should feel calm, precise and premium, like a beautiful reference book coming alive, while still moving fast enough for short-form.
- Phone screens: show the app screenshots full-bleed or in a simple flat phone outline with 40 px corners. No realistic device mockups and no tilted 3D phones.

### Assets
- `3d/01-muscles` → `3d/07-heart-picked`: stills from a real recording of the 3D body, in order: whole muscle body, chest highlighted, chest picked (shown black), x-ray, organs, blood vessels, heart picked. Treat them as one continuous camera move: slow push-in (scale 1.00 → 1.08) on each, with quick crossfades or match cuts between them so it reads as one take.
- `screens/01-home` … `screens/15-theme-ocean`: real app screens at 1080 × 1920.
- `brand/app-icon-512.png`: the app icon. `brand/feature-graphic.png`: the store banner, for style reference only.

### Storyboard (20 s, timed to the voiceover)
| Time | Voice (narrator) | Visual | On-screen text |
|---|---|---|---|
| 0.0–1.6 | "Tap any muscle on this 3D body…" | `3d/01-muscles` fills the frame, already pushing in. A leader line draws to the chest. | **Tap any muscle.** (on frame 1) |
| 1.6–3.6 | "…and it shows you the exercises that train it." | `3d/02` → `3d/03`: the chest lights crimson, then turns black as it's picked. Label "Pectoralis major" draws in on a leader line. Cut to `screens/04-exercises` on "exercises". | **The exercises that train it** |
| 3.6–6.2 | "Over twelve hundred, best first." | `screens/05-exercise` slides up; animate its start → end pictures. | **1,200+ exercises. Best first.** |
| 6.2–9.6 | "Now tap an organ. Like your heart…" | Back to 3D: `3d/04-xray` → `3d/05-organs` → `3d/06-vessels` (skin peeling away), landing on `3d/07-heart-picked` exactly on "heart", with the label "Heart" in **green**. | **Now tap an organ.** |
| 9.6–12.4 | "…and see the foods that feed it." | `screens/07-nutrient` → `screens/08-foods`: the ranked food list scrolls in. | **The foods that feed it** |
| 12.4–15.4 | "Plan your week. Log your meals. Track it all." | One cut per sentence: `screens/11-train`, `screens/09-eat`, `screens/10-journal`. | **Plan · Log · Track** (each word appears on its sentence) |
| 15.4–17.0 | "Make it yours." | Fast flip through the themed home screens: `screens/13-theme-neon`, `14-theme-sakura`, `15-theme-ocean`, `01-home`. | **Make it yours** |
| 17.0–20.0 | "Body Atlas. Free, offline, no account." | End card on white paper: icon, the name in Source Serif, a hairline rule, then the line in Jost. Hold the last second still. | **Body Atlas** / *train & nutrition* / **Free · Offline · No account** / **Free on Google Play** |

### Also give me
1. Two other **hooks** for the first 1.6 s, so I can A/B test, with their own voice line and text: "Your body, explained." and "Which exercise hits this muscle?"
2. A **12-second cut** for this shorter voiceover: "Tap any muscle… and see the exercises that train it. Tap an organ… and the foods that feed it. Body Atlas. Free, and offline." (3D muscles → chest → exercises → heart → foods → end card).
3. A **cover frame**: 3D chest picked, with "Tap any muscle." large.

---

## ElevenLabs voiceover

Make the voice first and attach `voiceover.mp3` to Claude Design along with the images, so the cuts follow it. If a scene still lands off, tell it, e.g. "the heart appears too late, start scene 4 at 6.8 s".

**Script for the 20 s video** (paste as is; the dots and line breaks are pauses):

```text
Tap any muscle on this 3D body...
and it shows you the exercises that train it.
Over twelve hundred, best first.

Now tap an organ. Like your heart...
and see the foods that feed it.

Plan your week. Log your meals. Track it all.
Make it yours.

Body Atlas. Free, offline, no account.
```

**Script for the 12 s cut:**

```text
Tap any muscle...
and see the exercises that train it.
Tap an organ...
and the foods that feed it.
Body Atlas. Free, and offline.
```

**Settings:**
- **Voice:** a warm, clear narrator. Calm and confident, not a hype "gym bro" voice, so it fits the atlas look. Try a few voices from the Voice Library ("narration" or "conversational" category), and generate each line 2–3 times to pick the best take.
- **Model:** Multilingual v2 (most natural). It also reads the same script in Arabic, Spanish, Portuguese, French, German and Japanese if you make versions for other countries.
- **Stability** about 45%, **Similarity** about 75%, **Style** about 15%, speaker boost on.
- **Speed:** aim for 18–19 s for the long script. If it comes out longer, raise the speed slightly rather than cutting words.
- **Export:** MP3 at 44.1 kHz.

## Files to upload

| Folder | Files |
|---|---|
| `brand/` | `app-icon-512.png`, `feature-graphic.png` |
| `3d/` | `01-muscles`, `02-chest-highlight`, `03-chest-picked`, `04-xray`, `05-organs`, `06-vessels`, `07-heart-picked` |
| `screens/` | `01-home`, `02-body`, `03-chest-panel`, `04-exercises`, `05-exercise`, `06-heart`, `07-nutrient`, `08-foods`, `09-eat`, `10-journal`, `11-train`, `12-cards`, `13-theme-neon`, `14-theme-sakura`, `15-theme-ocean` |

The 3D stills come from your own recording of the app (only its frames are saved here, in `assets/store/video/clips/phone`). If you still have the original video file, attach that too: real motion looks much better than animated stills, and the prompt tells it to prefer the recording.

| Also attach | File |
|---|---|
| Voice | `voiceover.mp3` from ElevenLabs |
| 3D footage (optional) | your original screen recording of the 3D body |

## Post text

**Caption:**
Tap any muscle on a 3D body and see the exercises that train it and the foods that feed it. Free, offline, no account. 🔗 Body Atlas on Google Play

**Hashtags:** #anatomy #fitness #gymtok #workout #nutrition #musclebuilding #fitnessapp #studytok #physiology #healthylifestyle

**Notes:**
- Post the same video on all three platforms, but export it without any platform's watermark.
- The voice is already in the video. Add a trending sound inside each app at about 10–20% volume, so it stays under the voice.
- TikTok and Reels: put "Free on Google Play" in the first comment and pin it.
- Shorts: link the store page in the description.
- Don't say "App Store" anywhere until the iOS version exists.
