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

The body is rendered with three.js inside an [Expo DOM component](https://docs.expo.dev/guides/dom-components/) ([src/components/anatomy/AnatomyViewer.tsx](src/components/anatomy/AnatomyViewer.tsx)): a WebView on phones, plain DOM on web. Real builds use Expo's own DOM WebView. Expo Go doesn't include it, so there [BodyViewer.tsx](src/components/anatomy/BodyViewer.tsx) switches to `react-native-webview`, with a small early script that hands the page its starting props, which react-native-webview on Android otherwise provides too late. The native screen passes in the mode (muscles, organs or bones), the selection, which parts stay bright while the rest fades back, and camera commands, and get tap events back. The model is embedded in the bundle as a base64 GLB, so it works offline with no file access.

The model has one node per tappable part: 85 named muscles, 82 named organ parts (organs, bones, blood vessels, nerves and immune organs), the lungs and the skin, plus the muscles that can't be tapped (face, neck straps, feet, the small muscles along the spine; one node per depth), the tendon sheets on top (the IT band, the inguinal ligament, the linea alba), and every other branch of the arteries, veins and nerves as one network each. The networks show in the organs layer; taps pass through them, and they fade with the rest unless the heart and vessels (for the vessels) or the brain and nerves (for the nerves) are open. Node names are defined in [src/components/anatomy/parts.ts](src/components/anatomy/parts.ts).

**Layers.** The 3D Body screen ([src/app/(tabs)/body.tsx](<src/app/(tabs)/body.tsx>)) has three layers, switched with the icons on the left of the 3D view. Each layer's state and panel live in [src/components/body/](src/components/body/), and one viewer stays mounted for all three, so switching never reloads the model and each layer keeps its picks. The panel is a sheet over the bottom of the body ([BodySheet.tsx](src/components/body/BodySheet.tsx)): down, only its header shows; tapping the header slides it up. The viewer centers the body in the space above the sheet with a camera view offset, so nothing resizes while it slides:

- **Muscles** shows the muscles over the skeleton. The picked muscles lead to the exercises for them. Every muscle has a depth (`layer` in [src/data/muscles.ts](src/data/muscles.ts): 1 covers others, 3 lies against the bones), and the *Layers* control under the layer buttons peels the outer layers away (the arrow below its bars) and puts them back (the arrow above). A picked muscle that's peeled away stays as a see-through ghost.
- **Organs** shows the organs inside a see-through skin, with the bones faint and the lungs see-through until their area is open. The picked area leads to the nutrients it relies on. The bones, like the muscles, skin and blood, are a whole-body system there: their chip lights them all up, and they're picked one by one in the Bones layer.
- In the bones layer a picked bone gets a card in the sheet's header ([PartCard.tsx](src/components/body/PartCard.tsx)) with its name and an X; tapping the card slides the sheet up to its description and aches. In the organs layer, as in aches and pains, the open area and its parts stay listed with the picked one outlined. In every layer, *Isolate* (the picked part alone, in its own colours) and *Hide* float above the sheet; hidden parts come back with *Show hidden*, Reset, or undo. With a muscle group or body area open and nothing in it picked, *Isolate group* / *Isolate area* and *Hide group* / *Hide area* do the same for all of it: an isolated group's muscles can still be picked and peeled, and hiding one goes back to the whole body with the camera left where it is, so what lay under it can be tapped. The vessel and nerve networks go with the heart's and the brain's areas. The X in each panel's header clears what's open.
- **Bones** shows the skeleton alone, with two views. *Bones*: picking a bone flies to it and says what it is. *Aches & pains*: pick an area (or tap the skeleton near it), then the spot where it hurts, shown as a dot; the camera turns to that side and the panel lists the common causes there, what they feel like and mean, and when to see a doctor. The content is in [src/data/pains.ts](src/data/pains.ts): 13 areas from the jaw to the foot, each with its spots (the knee has 8). Areas and dots are placed from the bones' shapes: an area like the knee is the joint where two bones meet, and each spot sits on one side of it (`facing`), nudged with `shift`.

**Picking parts.** The muscles and organs layers work in two steps, and the camera follows each pick you tap on the body:

- On the whole body you open a muscle group or a body area (tap it, or pick its chip). Tapped on the body, the camera flies in to frame it; picked from the list, the camera stays where you left it. Either way the rest of the body fades back, and only its parts are listed.
- Tapping a part on the body flies closer to it; tapping it again unpicks it and flies back to the group or area. Parts picked from the list (and *Select all*) leave the camera where it is.
- The group's or area's chip goes back to the whole body; in the muscles layer it keeps your picks. "Clear" resets everything.
- Between moves the camera is free: drag to turn, pinch or scroll to zoom, two fingers to pan. Touching the screen during a flight stops it. A drag turns the body around what's in the middle of the screen: when it starts, the point the camera turns around moves along the line of sight to the middle of the body there (the view doesn't change). Zooming out draws the view back toward the middle of the body, more the farther out, so it never stays stuck at the height you were at; double-tapping empty space flies back to the whole body, from the side you're on.
- Picked parts that lie under others (the rhomboids under the trapezius, the retina inside the eye, the insula inside the brain) show through as a see-through highlight.

Camera angles live with the data: per muscle group (`MUSCLE_GROUP_INFO`) and per muscle (`MUSCLE_CAMERAS`) in [src/data/muscles.ts](src/data/muscles.ts), per body area in [src/data/bodyMap.ts](src/data/bodyMap.ts), and per organ part (`ORGAN_PART_CAMERAS`) in [src/data/organs.ts](src/data/organs.ts). [src/components/anatomy/cameraCommands.ts](src/components/anatomy/cameraCommands.ts) turns them into camera commands, so every layer flies the same way.

**Body areas and organ parts.** [src/data/organs.ts](src/data/organs.ts) lists the named parts of each area by their anatomical names: the bones and teeth, the brain's lobes plus the cerebellum, brainstem, spinal cord and two major nerves, the parts of the eye, the heart's chambers and the main arteries and veins, the liver's lobes and the gallbladder, the sections of the gut, and the immune organs (thymus, spleen, tonsils, and lymph nodes by region). Area → nutrient links live in [src/data/bodyMap.ts](src/data/bodyMap.ts). What each part does, and the nutrients it relies on most (plus any to keep low), are in [src/data/organInfo.ts](src/data/organInfo.ts); parts without their own list use their area's. Skin, muscles and blood are whole-body systems: opening one lights up that layer (every blood vessel, for blood) instead of flying somewhere.

**Muscle groups and muscles.** [src/data/muscles.ts](src/data/muscles.ts) defines the 17 groups used by the exercise data (chest, shoulders, …) and the named muscles inside each: the three parts of the pectoralis major, the anterior / lateral / posterior deltoid and rotator cuff, the heads of the biceps and triceps, the individual forearm muscles, the three trapezius parts, the erector spinae columns, the hamstring and calf muscles, and so on. Each muscle can have a *focus rule*: a pattern on exercise names that especially train it, such as incline presses for the upper pectoralis major or seated calf raises for the soleus. The exercise build stores the matches per exercise. Run `npm run data:exercises -- --report` to see every match.

**Exercise order.** [src/data/exerciseRanking.ts](src/data/exerciseRanking.ts) lists the best exercises per muscle group and per muscle, best first (bench press for the chest, incline presses for the upper pectoralis major, seated calf raises for the soleus, …). `findExercises` in [src/data/exercises.ts](src/data/exercises.ts) shows these *top picks* first, then strength exercises with a focus rule match, then the rest of the group's strength exercises, then Olympic lifts, cardio and stretches.

**Variations instead of duplicates.** There is no "EZ bar" or "exercise ball" equipment and no "plyometrics" type. A move that has a plain version is folded into it as a variation: the EZ-bar curl shows up on the barbell curl's page, the ball crunch on the crunch's, the jump squat on the bodyweight squat's. [scripts/exercise-variations.ts](scripts/exercise-variations.ts) lists the folds for free-exercise-db; wger moves are folded when their name says EZ/SZ bar, Swiss/stability ball or jump. Moves with no plain version stay: jump and sprint drills become Cardio, and ball-only moves get a tip that they need a ball.

**Progress tab.** [src/data/progressions.ts](src/data/progressions.ts) has step-by-step ladders for the classic bodyweight progressions (wall push-up → one-arm push-up, dead hang → one-arm chin-up, squat → pistol squat, plank → rollout, side plank → Copenhagen plank, …) and general ways to make any exercise harder by its type and equipment.

## Recording clips (capture mode)

For short-form videos, the 3D body screen has a capture mode: just the body, in a 9:16 frame, playing a scripted shot list of camera flights and layer changes. It only exists in development builds on the web (`__DEV__`), so it never reaches users.

```bash
npx expo start --web --port 8099
```

Then open `http://localhost:8099/body?capture=chest-to-heart` (port 8099 keeps 8081 free for the phone). The URL takes:

| Parameter | Values | Default |
| --- | --- | --- |
| `capture` | A shot list's name, or empty (`?capture`) for a still body to turn and zoom by hand | — (off) |
| `bg` | `transparent`, a hex colour without the `#` (`00ff00` for a green screen), or a CSS colour name | the theme's background |
| `ui` | `none` (just the body), `sheet` (plus the layer's panel), `all` (plus the buttons over the body) | `none` |
| `delay` | Milliseconds between the body loading and the shot list starting | `2000` |

The list plays once the body has loaded. **Space** or **Enter** plays it again from the start, **Escape** stops it, and in the browser console `capture.play('peel-abs')` plays any list (`capture.lists` names them). Taps don't pick anything, and the cursor is hidden; dragging still turns the body. Each step is logged to the console with its time from the start, for lining captions up in After Effects. The theme and language are the app's own settings in that browser: pick them on the home screen first (the default theme's selections are black; others are coloured).

**Shot lists** live in [src/capture/shots.ts](src/capture/shots.ts): `chest-to-heart` (whole body → chest → a muscle → peel to the deepest layer → organs → heart → left ventricle → orbit), `peel-abs`, `turntable` and `brain`. Each step does what a tap in the app would (`home`, `layer`, `group`, `muscle`, `peel`, `area`, `part`, `face`, `orbit`, `sheet`, `wait`), and has two timings: `fly`, how long its camera flight takes, and `hold`, how long until the next step starts (counted from the start of this one, so keep it longer than `fly`). Both default to the list's own. To add a clip, copy a list, rename it and change its steps; the ids are the ones in [src/data/muscles.ts](src/data/muscles.ts), [src/data/organs.ts](src/data/organs.ts) and [src/data/bodyMap.ts](src/data/bodyMap.ts), and TypeScript checks them.

**Recording at 1080×1920.** The simplest exact way is [OBS Studio](https://obsproject.com/) (free):

1. *Settings → Video*: base and output resolution `1080x1920`, 60 fps.
2. Add a *Browser* source with the capture URL, width `1080`, height `1920`, and *Use custom frame rate* at 60. It renders the page off-screen at exactly that size, whatever your monitor.
3. Use a `delay` long enough to start recording first (say `delay=5000`), or press *Refresh cache of current page* in the source's properties to play it from the top. The source's *Interact* window takes the keyboard shortcuts.
4. Record to MP4 or MOV and import it into After Effects.

For compositing over other footage, `bg=00ff00` gives a flat green to key out with Keylight (the lymph nodes are a muted green, so check organ shots). `bg=transparent` makes the page itself see-through, which OBS keeps when the browser source sits over other sources in a scene. Note that OBS's browser has its own storage, so set the theme and language in the *Interact* window once.

Recording a browser window directly works too: the body is framed 9:16 in the middle of the window, so crop the recording to that frame. It comes out at the size it is on screen, so OBS is the way to get a full 1080×1920.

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

**Nutrients.** [src/data/nutrients.ts](src/data/nutrients.ts) defines every nutrient: its name (vitamins read "Vitamin B1 (Thiamin)"), FDA Daily Value, where it appears in the Nutrients menu, and what each nutrient page explains: what it does, practical tips (what helps or blocks absorption, cooking and storage) and facts worth knowing (who needs more, safe upper limits). The menu lists macronutrients (protein, carbohydrates, fiber, fat), vitamins, minerals, essential fats, essential amino acids, and then the ones to keep low. Each section starts shut and slides open when tapped. After them come hormones and enzymes ([src/data/hormonesEnzymes.ts](src/data/hormonesEnzymes.ts)): what each does, tips and facts, and the nutrients it needs, each opening that nutrient's foods with the reason shown. Amino acids are stored in mg. When USDA lacks the specific omega-3 ALA or omega-6 linoleic acid value, the less specific 18:3 or 18:2 total is used, which in food is almost all ALA or linoleic acid. Food pages also rate protein quality with the WHO/FAO/UNU (2007) amino acid scoring pattern ([src/data/proteinQuality.ts](src/data/proteinQuality.ts)). Where USDA left out a food's amino acids or got them wrong (lab tests often read tryptophan, cystine, isoleucine and valine low), its other analyses of the same food stand in for that rating only; each case is listed with its reason in [scripts/curated-foods.ts](scripts/curated-foods.ts).

**Macro calculator.** A card at the top of the Macronutrients section opens [src/app/foods/macros.tsx](src/app/foods/macros.tsx), which works out daily calories, protein, carbs, fat and fiber from sex, age, height, weight, activity and goal ([src/data/macros.ts](src/data/macros.ts)): Mifflin–St Jeor resting energy times an activity factor, 20% less to lose fat or 10% more to build muscle (never below 1,200/1,500 kcal unless the body needs less to stay the same); protein 1.0–1.8 g/kg by activity, at least 1.6 g/kg when losing or gaining and 1.2 g/kg from 65, using the weight at a BMI of 25 above that, capped at 35% of calories; fat 30% (eased toward 20% to keep 130 g of carbs); carbs the rest; fiber 14 g per 1,000 kcal. The details are saved on the device as typed ([src/profile.ts](src/profile.ts)), and once filled in, the Nutrients menu shows the personal amounts on the macro rows.

**How the foods are chosen.** SR Legacy has about 7,800 foods, mostly brand products and near-duplicate cuts of meat. We use a hand-picked list of about 380 everyday foods with friendly names instead: [scripts/curated-foods.ts](scripts/curated-foods.ts). It includes common processed foods too (bacon, chips, soy sauce, cola, …), in the Snacks & sweets, Drinks, and Sauces & condiments groups, so the "Keep low" lists show where sodium, saturated fat and sugar really come from. Foods with added vitamins or minerals (enriched grains, fortified milks, cereals and juices) say "fortified" in their name. To add a food, add one row there and rerun `npm run data:foods`.

**How servings are picked.** Foods are ranked per serving by default, not per 100 g, because per-100 g lists are topped by things nobody eats 100 g of, like dried spices. For each food the build picks the USDA household portion ("1 medium", "1/2 cup", "3 oz") closest to a typical serving size for its group (roughly the FDA reference amounts). A few foods override this by hand.

**How the 3D model is built.** [scripts/build-anatomy.ts](scripts/build-anatomy.ts) loads the FBX files and sorts meshes into model nodes using the rules in [scripts/anatomy-rules.ts](scripts/anatomy-rules.ts): muscles by name, everything else by name first and then by the groups a mesh sits in (the brain's lobes and the lymph-node regions are groups in Z-Anatomy). Muscles that are never seen (around the eyes, in the throat, the pelvic floor, inside the rib cage) are dropped, and so are the ducts, heart valves and deep brain structures. The roughly 800 vessel and nerve branches that aren't named parts (out to the fingers, the face and the lungs, plus the cranial nerves and the sympathetic trunk) become three networks, `detail-arteries`, `detail-veins` and `detail-nerves`. The build fails if any part ends up with no meshes. Source quirks handled there:

- The rectus abdominis is one mesh, so it's cut at the navel into upper and lower abs.
- Z-Anatomy's external and internal obliques, transversus abdominis and lats include thin tendon sheets that lie over (or run through) the six-pack and the lower-back muscles. Those sheets are trimmed away so the muscles underneath can be seen and tapped, and the cut edge is smoothed.
- Z-Anatomy has the upper and lower trapezius names swapped. The rules map them by position, and the build fails if "upper" ever ends up below "lower".
- In most files a mesh inside another mesh is an overlay (an attachment area or a label) and is skipped. In the cardiovascular, visceral and lymphoid files nested meshes are real parts: each vessel branch sits inside the vessel it comes from, and the liver's segments sit inside the whole liver (which isn't drawn itself; the lobes are laid onto it). The liver's eight segments become the right lobe (V–VIII), left lobe (II–IV) and caudate lobe (I).
- The brain's surface comes as one patch per fold. Each lobe's patches are welded into one surface, and the lobe borders are kept in place while simplifying, so no cracks open between lobes.
- The liver's segments are modelled one by one, so their surfaces step and groove where they meet. Each lobe's segments are joined into one closed surface (`SEGMENTED_NODES`) and laid onto the whole liver, one smooth surface, so no lines show where they met.
- The small intestine has about 180 holes where its loops press together (seen as grey slivers), and the stomach one about 5 cm across in its front wall. [scripts/lib/repairs.ts](scripts/lib/repairs.ts) fills them with patches that carry on the curve of the surface around them, and smooths the intestine a little, which rounds off the kinks where its wall crumpled.
- The colon and the gullet are modelled as a wall around a hollow, an outer and an inner surface a millimeter or two apart. Only the outer surface is kept (`WALLED_TUBES`), capped at the ends.

**Organs don't cut into each other.** BodyParts3D modelled each part on its own, so neighbours overlapped by up to two centimeters: the stomach ran into the liver, the colon into the hip bones, the femoral vein into its artery, the lungs into the heart and the aorta. [scripts/lib/overlaps.ts](scripts/lib/overlaps.ts) pushes them apart before simplifying. Of two overlapping parts the softer gives way (`FIRMNESS` in [scripts/anatomy-rules.ts](scripts/anatomy-rules.ts): bones, then arteries, veins, the heart, solid organs, the lungs, the gut), taking the other's shape where they meet; equally firm ones meet halfway. A vertex leaves the other part the shortest way when that leads back into its own part, and otherwise goes back the way it came, so a part is dented, never wrapped around another; the vertices around it ease in, so the dents have soft edges. The heart's chambers are open shells that wrap each other by design, so they only give way to the solids around them. Parts that join (a vessel's branch, the gut's ends) overlap where they join, which is left as it is: openings plugged into another part are found on their own, and the rest are listed in `JOINED`. Lymph nodes half inside an organ are moved out of it, before the lymphatic vessels are drawn between them. The build prints what moved, and by how much.

Every mesh is then simplified as far as possible without moving its surface more than 0.4 mm (finer for the eyes, and for the small intestine, whose tightest bends crumple into shards otherwise; more for see-through or hidden parts). Simplifying only removes vertices, so the ones left keep the normals of the full-detail surface, which keeps the shading smooth. The vessel and nerve networks keep 0.4 mm too, or their thin tubes flatten into ribbons. That comes to about 770k triangles (185k of them the networks), written as a meshopt-compressed GLB (~5.6 MB).

**The lymphatic system is drawn by the build.** Z-Anatomy draws each lymph node, and each tonsil, as a 4 mm bead, and has no lymphatic vessels. [scripts/lib/lymphatics.ts](scripts/lib/lymphatics.ts) turns each bead into a bean-shaped node with a dent where its vessels leave (each its own size and way round) and the tonsils into almonds, and draws the vessels as the `detail-lymph` network: fine vessels joining each node to its nearest neighbours (on its own side, never across gaps over 7 cm), vessels up the arms and legs beside the veins listed in `LYMPH_VEINS` in [scripts/anatomy-rules.ts](scripts/anatomy-rules.ts), the thoracic duct from the cisterna chyli up the front of the spine (right of the aorta low down, crossing left at the fifth thoracic vertebra) into the left venous angle, and the short ducts into each venous angle. The routes follow this body's vertebrae and veins, so they sit where they should, but they're drawn, not scanned. These are made at the detail they need and aren't simplified.

**How the model looks like muscle.** The source has no textures, so the build bakes three things into each vertex, and [src/components/anatomy/tissueShader.ts](src/components/anatomy/tissueShader.ts) draws them: the direction each muscle's fibres run (the main axis of its mesh), drawn as fine streaks and bumps that fade out before they get thinner than a pixel; how much like tendon the surface is (from how thin the muscle is there), drawn as a pearly film over the muscle; and ambient occlusion, which darkens the creases between parts. A muscle's occlusion only counts its own layer and deeper ones, so it still looks right once the layers above are peeled away. Light also wraps a little way round the shadowed side, as it does in skin and muscle.

## Project layout

```
scripts/                  data pipeline (run with Node's built-in TypeScript support)
src/app/                  screens (Expo Router)
src/components/anatomy/   3D body viewer and model
src/capture/              capture mode and its shot lists (development only)
src/data/                 nutrients, body map, generated data, and data access helpers
data/raw/                 downloaded source datasets (git-ignored)
```
