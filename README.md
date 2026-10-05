# Fitness Assistant

A free Android app that answers three questions without googling:

- **Which exercise should I do?** Pick a muscle group on a 3D body, then the exact muscles you want to train, by their anatomical names (upper pectoralis major, lateral deltoid, biceps brachii long head, …), then filter by equipment, type and level. The best exercises for those muscles come first, and each exercise shows how to make it harder.
- **What should I eat for this part of my body?** Tap an organ on a 3D body, then its named parts (left ventricle, insula, caudate lobe, femur, spleen, …), or pick a system like blood or skin, to see the nutrients it relies on, then the foods richest in each one, ranked by a realistic serving.
- **Which foods have this nutrient?** Pick from a list of every nutrient the body needs (macronutrients including fiber, vitamins, minerals, essential fats, the 9 essential amino acids, plus the ones to keep low) to see what it does, practical tips, and the foods richest in it.

Everything works offline. There are no accounts and no server. The app is funded only by ads that people choose to watch.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** on an Android phone. `npx expo start --web` runs it in a browser too.

Checks: `npm run typecheck` and `npm run lint`.

## How the 3D body works

The body is rendered with three.js inside an [Expo DOM component](https://docs.expo.dev/guides/dom-components/) ([src/components/anatomy/AnatomyViewer.tsx](src/components/anatomy/AnatomyViewer.tsx)): a WebView on phones, plain DOM on web. The native screen passes in the mode (muscles, organs or bones), the selection, which parts stay bright while the rest fades back, and camera commands, and get tap events back. The model is embedded in the bundle as a base64 GLB, so it works offline with no file access.

The model has one node per tappable part: 72 named muscles, 82 named organ parts (organs, bones, blood vessels, nerves and immune organs), the lungs and the skin. Node names are defined in [src/components/anatomy/parts.ts](src/components/anatomy/parts.ts).

**Layers.** The 3D Body screen ([src/app/body.tsx](src/app/body.tsx)) has three layers, switched with the icons on the left of the 3D view. Each layer's state and panel live in [src/components/body/](src/components/body/), and one viewer stays mounted for all three, so switching never reloads the model and each layer keeps its picks:

- **Muscles** shows the muscles over the skeleton. The picked muscles lead to the exercises for them.
- **Organs** shows the organs inside a see-through skin, with the bones faint. The picked area leads to the nutrients it relies on.
- **Bones** shows the skeleton alone. Picking a bone flies to it and says what it is.

**Picking parts.** The muscles and organs layers work in two steps, and the camera follows each pick:

- On the whole body you open a muscle group or a body area (tap it, or pick its chip). The camera flies in to frame it, the rest of the body fades back, and only its parts are listed.
- Picking a part flies closer to it. Tapping it again unpicks it and flies back to the group or area.
- The group's or area's chip goes back to the whole body; in the muscles layer it keeps your picks. "Clear" resets everything.
- Between moves the camera is free: drag to turn, pinch or scroll to zoom, two fingers to pan. Touching the screen during a flight stops it.
- Picked parts that lie under others (the rhomboids under the trapezius, the retina inside the eye, the insula inside the brain) show through as a see-through highlight.

Camera angles live with the data: per muscle group (`MUSCLE_GROUP_INFO`) and per muscle (`MUSCLE_CAMERAS`) in [src/data/muscles.ts](src/data/muscles.ts), per body area in [src/data/bodyMap.ts](src/data/bodyMap.ts), and per organ part (`ORGAN_PART_CAMERAS`) in [src/data/organs.ts](src/data/organs.ts). [src/components/anatomy/cameraCommands.ts](src/components/anatomy/cameraCommands.ts) turns them into camera commands, so every layer flies the same way.

**Body areas and organ parts.** [src/data/organs.ts](src/data/organs.ts) lists the named parts of each area by their anatomical names: the bones and teeth, the brain's lobes plus the cerebellum, brainstem, spinal cord and two major nerves, the parts of the eye, the heart's chambers and the main arteries and veins, the liver's lobes and the gallbladder, the sections of the gut, and the immune organs (thymus, spleen, tonsils, and lymph nodes by region). Area → nutrient links live in [src/data/bodyMap.ts](src/data/bodyMap.ts). What each part does, and the nutrients it relies on most (plus any to keep low), are in [src/data/organInfo.ts](src/data/organInfo.ts); parts without their own list use their area's. Skin, muscles and blood are whole-body systems: opening one lights up that layer (every blood vessel, for blood) instead of flying somewhere.

**Muscle groups and muscles.** [src/data/muscles.ts](src/data/muscles.ts) defines the 17 groups used by the exercise data (chest, shoulders, …) and the named muscles inside each: the three parts of the pectoralis major, the anterior / lateral / posterior deltoid and rotator cuff, the heads of the biceps and triceps, the individual forearm muscles, the three trapezius parts, the erector spinae columns, the hamstring and calf muscles, and so on. Each muscle can have a *focus rule*: a pattern on exercise names that especially train it, such as incline presses for the upper pectoralis major or seated calf raises for the soleus. The exercise build stores the matches per exercise. Run `npm run data:exercises -- --report` to see every match.

**Exercise order.** [src/data/exerciseRanking.ts](src/data/exerciseRanking.ts) lists the best exercises per muscle group and per muscle, best first (bench press for the chest, incline presses for the upper pectoralis major, seated calf raises for the soleus, …). `findExercises` in [src/data/exercises.ts](src/data/exercises.ts) shows these *top picks* first, then strength exercises with a focus rule match, then the rest of the group's strength exercises, then Olympic lifts, cardio and stretches.

**Variations instead of duplicates.** There is no "EZ bar" or "exercise ball" equipment and no "plyometrics" type. A move that has a plain version is folded into it as a variation: the EZ-bar curl shows up on the barbell curl's page, the ball crunch on the crunch's, the jump squat on the bodyweight squat's. [scripts/exercise-variations.ts](scripts/exercise-variations.ts) lists the folds for free-exercise-db; wger moves are folded when their name says EZ/SZ bar, Swiss/stability ball or jump. Moves with no plain version stay: jump and sprint drills become Cardio, and ball-only moves get a tip that they need a ball.

**Progress tab.** [src/data/progressions.ts](src/data/progressions.ts) has step-by-step ladders for the classic bodyweight progressions (wall push-up → one-arm push-up, dead hang → one-arm chin-up, squat → pistol squat, plank → rollout, side plank → Copenhagen plank, …) and general ways to make any exercise harder by its type and equipment.

## Data

The app ships with generated files: `src/data/foods.json`, `src/data/exercises.json`, `src/components/anatomy/model.generated.ts`, and the training area and muscle group pictures in `assets/muscle-regions/` and `assets/muscle-groups/` (rendered from the 3D model, so CC BY-SA 4.0 like it). To rebuild them:

```bash
npm run data                       # fetch + build foods and exercises
npm run data:foods -- --report     # rebuild foods and print servings + top foods per nutrient
npm run data:fetch -- --force      # re-download the raw sources in data/raw
npm run data:fetch -- --update-wger  # replace the pinned wger snapshot with today's data (review the diff, then commit)
npm run data:fetch -- --anatomy    # download the 3D anatomy sources (~200 MB)
npm run data:anatomy               # rebuild the 3D body model
npm run data:group-images          # re-render the Exercises menu's area and group pictures (open the printed address in a browser)
```

| Dataset | Used for | License |
| --- | --- | --- |
| [USDA FoodData Central](https://fdc.nal.usda.gov/), SR Legacy (April 2018) | Nutrient amounts and household portions | Public domain (CC0 1.0). USDA asks that it be credited. |
| [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (pinned commit) | Exercise names, muscles, equipment, steps | Unlicense (public domain) |
| [wger](https://wger.de/) exercise API, pinned as a trimmed snapshot in [data/wger-exercises.json](data/wger-exercises.json) | More exercises (English texts) | CC BY-SA 3.0 / CC BY-SA 4.0 / CC0. Each exercise's author and license are shown on its page. |
| Exercises written for this project ([scripts/authored-exercises.ts](scripts/authored-exercises.ts)) | Missing staples and the ladder steps between existing exercises | Same as this project |
| [Z-Anatomy](https://github.com/LluisV/Z-Anatomy) FBX exports (pinned commit) | The 3D body | CC BY-SA 4.0 |
| [BodyParts3D](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/), © The Database Center for Life Science | Basis of Z-Anatomy | CC BY 4.0 |

**3D model license.** The adapted model in `model.generated.ts` is shared under CC BY-SA 4.0, like Z-Anatomy, and both projects are credited in the app's About screen. Z-Anatomy contains two non-commercial pieces (a kidney model and the inner ear); the build never uses them.

**wger is pinned.** wger's API has no versions, so the build never reads it directly. It reads [data/wger-exercises.json](data/wger-exercises.json), a trimmed copy (one exercise per line, English text only) that is committed to the repo; the download date is in the file and in `exercises.json`. `npm run data:fetch -- --update-wger` replaces it on purpose, and the diff shows exactly what changed.

**wger license.** The wger exercises in `exercises.json` (ids starting with `wger-`) are adapted from wger and stay under their own license (CC BY-SA 3.0, CC BY-SA 4.0 or CC0); each shows its author and license on its page, and wger is credited on the About screen. The build drops wger entries that duplicate an existing exercise, have no English text, no main muscle (when wger's category doesn't name one either) or a description too short to follow, or are swimming and breathing drills.

**Nutrients.** [src/data/nutrients.ts](src/data/nutrients.ts) defines every nutrient: its name (vitamins read "Vitamin B1 (Thiamin)"), FDA Daily Value, where it appears in the Nutrients menu, and what each nutrient page explains: what it does, practical tips (what helps or blocks absorption, cooking and storage) and facts worth knowing (who needs more, safe upper limits). The menu lists macronutrients (protein, carbohydrates, fiber, fat), vitamins, minerals, essential fats, essential amino acids, and then the ones to keep low. Amino acids are stored in mg. When USDA lacks the specific omega-3 ALA or omega-6 linoleic acid value, the less specific 18:3 or 18:2 total is used, which in food is almost all ALA or linoleic acid. Food pages also rate protein quality with the WHO/FAO/UNU (2007) amino acid scoring pattern ([src/data/proteinQuality.ts](src/data/proteinQuality.ts)).

**How the foods are chosen.** SR Legacy has about 7,800 foods, mostly brand products and near-duplicate cuts of meat. We use a hand-picked list of about 380 everyday foods with friendly names instead: [scripts/curated-foods.ts](scripts/curated-foods.ts). It includes common processed foods too (bacon, chips, soy sauce, cola, …), in the Snacks & sweets, Drinks, and Sauces & condiments groups, so the "Keep low" lists show where sodium, saturated fat and sugar really come from. Foods with added vitamins or minerals (enriched grains, fortified milks, cereals and juices) say "fortified" in their name. To add a food, add one row there and rerun `npm run data:foods`.

**How servings are picked.** Foods are ranked per serving by default, not per 100 g, because per-100 g lists are topped by things nobody eats 100 g of, like dried spices. For each food the build picks the USDA household portion ("1 medium", "1/2 cup", "3 oz") closest to a typical serving size for its group (roughly the FDA reference amounts). A few foods override this by hand.

**How the 3D model is built.** [scripts/build-anatomy.ts](scripts/build-anatomy.ts) loads the FBX files and sorts meshes into model nodes using the rules in [scripts/anatomy-rules.ts](scripts/anatomy-rules.ts): muscles by name, everything else by name first and then by the groups a mesh sits in (the brain's lobes and the lymph-node regions are groups in Z-Anatomy). Deep muscles nobody can see are dropped, and so are the thousands of small vessel branches, ducts and deep brain structures. The build fails if any part ends up with no meshes. Source quirks handled there:

- The rectus abdominis is one mesh, so it's cut at the navel into upper and lower abs.
- Z-Anatomy's external oblique and lats include thin tendon sheets that lie over the six-pack and the lower-back muscles. Those sheets are trimmed away so the muscles underneath can be seen and tapped.
- Z-Anatomy has the upper and lower trapezius names swapped. The rules map them by position, and the build fails if "upper" ever ends up below "lower".
- In most files a mesh inside another mesh is an overlay (an attachment area or a label) and is skipped. In the cardiovascular, visceral and lymphoid files nested meshes are real parts: each vessel branch sits inside the vessel it comes from, and the liver's segments sit inside the whole liver (which is dropped so it isn't drawn twice). The liver's eight segments become the right lobe (V–VIII), left lobe (II–IV) and caudate lobe (I).
- The brain's surface comes as one patch per fold. Each lobe's patches are welded into one surface, and the lobe borders are kept in place while simplifying, so no cracks open between lobes.

Every mesh is then simplified as far as possible without moving its surface more than 0.5 mm (finer for the eyes; more for see-through or hidden parts). Lymph nodes are 4 mm beads, so they keep enough triangles to stay round. That comes to about 360k triangles, written as a meshopt-compressed GLB (~2.5 MB).

## Project layout

```
scripts/                  data pipeline (run with Node's built-in TypeScript support)
src/app/                  screens (Expo Router)
src/components/anatomy/   3D body viewer and model
src/data/                 nutrients, body map, generated data, and data access helpers
data/raw/                 downloaded source datasets (git-ignored)
```
