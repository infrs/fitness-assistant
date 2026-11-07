# Google Play listing: Body Atlas: train & nutrition

App name (all languages): **Body Atlas: train & nutrition** (29 of 30 characters).

## Short descriptions (80 characters max)

| Language | Short description | Characters |
| --- | --- | --- |
| English (en-US) | Tap a muscle or organ in 3D: get its best exercises and the foods that feed it. | 79 |
| Arabic (ar) | المس عضلة أو عضوًا في الجسم ثلاثي الأبعاد لترى أفضل تمارينه والأطعمة التي تغذيه. | 80 |
| Spanish (es-ES / es-419) | Toca un músculo u órgano en 3D y descubre sus mejores ejercicios y alimentos. | 77 |
| Portuguese (pt-BR) | Toque em um músculo ou órgão em 3D e veja os melhores exercícios e alimentos. | 77 |
| French (fr-FR) | Touchez un muscle ou un organe en 3D : ses meilleurs exercices et aliments. | 75 |
| German (de-DE) | Tippe einen Muskel oder ein Organ in 3D an: die besten Übungen und Lebensmittel. | 80 |
| Japanese (ja-JP) | 3Dの体で筋肉や臓器をタップ。最適なエクササイズと、その部位に必要な栄養を含む食品がわかる。 | 46 |

Other English options:

- Train and eat for every muscle and organ. 3D body, free, offline, no account. (77)
- 3D anatomy to exercises and nutrient-rich foods. Plan, log and track. Free. (75)

## Pictures

- **Phone screenshots:** `screenshots/<language>/01-…08-….png`, 1080×1920, eight per language, in upload order.
- **Feature graphic:** `feature-graphic/<language>.png`, 1024×500 (made earlier by `npm run feature-graphic`).
- **App icon:** `play-icon-512.png`.
- The 3D body pictures come from the Z-Anatomy model (CC BY-SA 4.0). Keep "3D anatomy from Z-Anatomy" in the full description's credits.

## Promo video

`video/body-atlas-<language>.mp4`, 1920×1080, about 39 s, no sound. Play only takes a YouTube link:

1. Upload each language's file to YouTube as **Public** or **Unlisted**. Don't make it private or "made for kids", and leave ads off (monetisation off).
2. In Play Console → Grow → Store presence → Main store listing, paste the link under *Video*. Do the same in each translation's listing with that language's video.
3. YouTube's free Audio Library has royalty-free music you can add in YouTube Studio's editor if you want sound.

## Rebuilding everything

Run the development web build on port 8097 in one terminal (the screenshots use its test tools to fill the journal):

```bash
npx expo start --web --port 8097
```

Then, in another terminal:

```bash
node scripts/store/capture-screens.mjs
node scripts/store/compose-screenshots.mjs
node scripts/store/record-clip.mjs
node scripts/store/build-video.mjs
```

The words are in `scripts/store/copy.mjs`. All four scripts take `--lang en,ar` to do just some languages.
