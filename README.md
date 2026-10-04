# Fitness Assistant

A free Android app that answers two questions without googling:

- **Which exercise should I do?** Tap the muscles you want to train on a 3D body, then filter by equipment, type and level.
- **What should I eat for this part of my body?** Tap an organ (or pick a system like blood or immunity) to see the nutrients it relies on, then the foods richest in each one, ranked by a realistic serving.

Everything works offline. There are no accounts and no server. The app is funded only by ads that people choose to watch.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** on an Android phone. `npx expo start --web` runs it in a browser too.

Checks: `npm run typecheck` and `npm run lint`.

## How the 3D body works

The body is rendered with three.js inside an [Expo DOM component](https://docs.expo.dev/guides/dom-components/) ([src/components/anatomy/AnatomyViewer.tsx](src/components/anatomy/AnatomyViewer.tsx)): a WebView on phones, plain DOM on web. The native screens pass in the mode (muscles or organs) and the current selection, and get tap events back. The model is embedded in the bundle as a base64 GLB, so it works offline with no file access.

The model has one node per tappable part: 17 muscle groups matching the exercise data, the skeleton, the skin, and organs. Names and groupings live in [src/components/anatomy/parts.ts](src/components/anatomy/parts.ts) and [src/data/bodyMap.ts](src/data/bodyMap.ts), which also holds the organ → nutrient links.

## Data

The app ships with generated files: `src/data/foods.json`, `src/data/exercises.json` and `src/components/anatomy/model.generated.ts`. To rebuild them:

```bash
npm run data                       # fetch + build foods and exercises
npm run data:foods -- --report     # rebuild foods and print servings + top foods per nutrient
npm run data:fetch -- --anatomy    # download the 3D anatomy sources (~200 MB)
npm run data:anatomy               # rebuild the 3D body model
```

| Dataset | Used for | License |
| --- | --- | --- |
| [USDA FoodData Central](https://fdc.nal.usda.gov/), SR Legacy (April 2018) | Nutrient amounts and household portions | Public domain (CC0 1.0). USDA asks that it be credited. |
| [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (pinned commit) | Exercise names, muscles, equipment, steps | Unlicense (public domain) |
| [Z-Anatomy](https://github.com/LluisV/Z-Anatomy) FBX exports (pinned commit) | The 3D body | CC BY-SA 4.0 |
| [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/), © The Database Center for Life Science | Basis of Z-Anatomy | CC BY 4.0 |

**3D model license.** The adapted model in `model.generated.ts` is shared under CC BY-SA 4.0, like Z-Anatomy, and both projects are credited in the app's About screen. Z-Anatomy contains two non-commercial pieces (a kidney model and the inner ear); the build never uses them.

**How the foods are chosen.** SR Legacy has about 7,800 foods, mostly brand products and near-duplicate cuts of meat. We use a hand-picked list of everyday foods with friendly names instead: [scripts/curated-foods.ts](scripts/curated-foods.ts). To add a food, add one row there and rerun `npm run data:foods`.

**How servings are picked.** Foods are ranked per serving by default, not per 100 g, because per-100 g lists are topped by things nobody eats 100 g of, like dried spices. For each food the build picks the USDA household portion ("1 medium", "1/2 cup", "3 oz") closest to a typical serving size for its group (roughly the FDA reference amounts). A few foods override this by hand.

**How the 3D model is built.** [scripts/build-anatomy.ts](scripts/build-anatomy.ts) loads the FBX files, sorts meshes into model nodes using the rules in [scripts/anatomy-rules.ts](scripts/anatomy-rules.ts) (deep muscles nobody can see are dropped), simplifies everything to about 160k triangles, and writes a meshopt-compressed GLB (~1 MB).

## Project layout

```
scripts/                  data pipeline (run with Node's built-in TypeScript support)
src/app/                  screens (Expo Router)
src/components/anatomy/   3D body viewer and model
src/data/                 nutrients, body map, generated data, and data access helpers
data/raw/                 downloaded source datasets (git-ignored)
```
