# Fitness Assistant

A free Android app that answers two questions without googling:

- **Which foods are richest in a nutrient?** Iron, magnesium, vitamin D and more, ranked by a realistic serving.
- **Which exercise should I do?** Filter by muscle, equipment and level.

Everything works offline. There are no accounts and no server. The app is funded only by ads that people choose to watch.

## Run it

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go** on an Android phone.

Checks: `npm run typecheck` and `npm run lint`.

## Data

The app ships with two generated files: `src/data/foods.json` and `src/data/exercises.json`. To rebuild them:

```bash
npm run data            # fetch + build everything
npm run data:foods -- --report   # rebuild foods and print servings + top foods per nutrient
```

| Dataset | Used for | License |
| --- | --- | --- |
| [USDA FoodData Central](https://fdc.nal.usda.gov/), SR Legacy (April 2018) | Nutrient amounts and household portions | Public domain (CC0 1.0). USDA asks that it be credited. |
| [free-exercise-db](https://github.com/yuhonas/free-exercise-db) (pinned commit) | Exercise names, muscles, equipment, steps | Unlicense (public domain) |

**How the foods are chosen.** SR Legacy has about 7,800 foods, mostly brand products and near-duplicate cuts of meat. We use a hand-picked list of everyday foods with friendly names instead: [scripts/curated-foods.ts](scripts/curated-foods.ts). To add a food, add one row there and rerun `npm run data:foods`.

**How servings are picked.** Foods are ranked per serving by default, not per 100 g, because per-100 g lists are topped by things nobody eats 100 g of, like dried spices. For each food the build picks the USDA household portion ("1 medium", "1/2 cup", "3 oz") closest to a typical serving size for its group (roughly the FDA reference amounts). A few foods override this by hand.

## Project layout

```
scripts/          data pipeline (run with Node's built-in TypeScript support)
src/app/          screens (Expo Router)
src/data/         nutrient definitions, generated data, and data access helpers
data/raw/         downloaded source datasets (git-ignored)
```
