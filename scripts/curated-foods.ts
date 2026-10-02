// The foods shown in the app, picked by hand from USDA SR Legacy.
//
// SR Legacy has ~7,800 foods, most of them brand products, restaurant dishes or
// dozens of near-identical cuts of meat. Listing everything buries the useful
// answers, so we keep a curated set of everyday foods with friendly names.
//
// To add a food: find its exact description in data/raw/.../food.csv and add a
// row to the right section (leave off the "(Includes foods for USDA's Food
// Distribution Program)" suffix). `npm run data:foods` fails with suggestions
// if a description doesn't match.

import type { NutrientKey } from '../src/data/nutrients.ts';
import type { Diet, FoodGroup } from '../src/data/types.ts';

export interface CuratedFood {
  /** Exact SR Legacy description. */
  sr: string;
  /** Name shown in the app. */
  name: string;
  group: FoodGroup;
  /** Defaults to DEFAULT_DIET[group]. */
  diet?: Diet;
  /** Grams to aim for when picking the household serving. Defaults to SERVING_TARGET_G[group]. */
  target?: number;
  /** Explicit [label, grams] for the rare foods where USDA's portions read badly. */
  serving?: [string, number];
  /** Nutrients added by fortification/enrichment. */
  fortified?: NutrientKey[];
}

export const DEFAULT_DIET: Record<FoodGroup, Diet> = {
  vegetables: 'vegan',
  fruits: 'vegan',
  legumes: 'vegan',
  nutsSeeds: 'vegan',
  grains: 'vegan',
  dairyEggs: 'vegetarian',
  meat: 'omnivore',
  poultry: 'omnivore',
  seafood: 'pescatarian',
  herbsSpices: 'vegan',
  fatsOils: 'vegan',
  other: 'vegan',
};

// Roughly the FDA "reference amounts customarily consumed" (RACC) per group.
export const SERVING_TARGET_G: Record<FoodGroup, number> = {
  vegetables: 85,
  fruits: 140,
  legumes: 90,
  nutsSeeds: 30,
  grains: 140,
  dairyEggs: 240,
  meat: 85,
  poultry: 85,
  seafood: 85,
  herbsSpices: 2,
  fatsOils: 14,
  other: 30,
};

const ENRICHED: NutrientKey[] = ['thiamin', 'riboflavin', 'niacin', 'folate', 'iron'];

type Row = [sr: string, name: string, opts?: Omit<CuratedFood, 'sr' | 'name' | 'group'>];

const section = (group: FoodGroup, rows: Row[]): CuratedFood[] =>
  rows.map(([sr, name, opts]) => ({ sr, name, group, ...opts }));

export const CURATED_FOODS: CuratedFood[] = [
  ...section('vegetables', [
    ['Spinach, raw', 'Spinach (raw)', { target: 60 }],
    ['Spinach, cooked, boiled, drained, without salt', 'Spinach (cooked)'],
    ['Kale, raw', 'Kale (raw)', { target: 60 }],
    ['Kale, cooked, boiled, drained, without salt', 'Kale (cooked)'],
    ['Broccoli, raw', 'Broccoli (raw)'],
    ['Broccoli, cooked, boiled, drained, without salt', 'Broccoli (cooked)'],
    ['Brussels sprouts, cooked, boiled, drained, without salt', 'Brussels sprouts (cooked)'],
    ['Cabbage, raw', 'Cabbage'],
    ['Cabbage, red, raw', 'Red cabbage'],
    ['Cabbage, chinese (pak-choi), cooked, boiled, drained, without salt', 'Bok choy (cooked)'],
    ['Cauliflower, raw', 'Cauliflower'],
    ['Carrots, raw', 'Carrots (raw)'],
    ['Carrots, cooked, boiled, drained, without salt', 'Carrots (cooked)'],
    ['Sweet potato, cooked, baked in skin, flesh, without salt', 'Sweet potato (baked)'],
    ['Potatoes, baked, flesh and skin, without salt', 'Potato (baked, with skin)', { serving: ['1 medium', 173] }],
    ['Tomatoes, red, ripe, raw, year round average', 'Tomato'],
    ['Tomato products, canned, paste, without salt added', 'Tomato paste', { serving: ['2 tbsp', 32] }],
    ['Peppers, sweet, red, raw', 'Red bell pepper'],
    ['Peppers, sweet, green, raw', 'Green bell pepper'],
    ['Peppers, sweet, yellow, raw', 'Yellow bell pepper'],
    ['Onions, raw', 'Onion'],
    ['Garlic, raw', 'Garlic', { target: 9 }],
    ['Ginger root, raw', 'Ginger (fresh)', { serving: ['1 tbsp, grated', 6] }],
    ['Cucumber, with peel, raw', 'Cucumber'],
    ['Lettuce, cos or romaine, raw', 'Romaine lettuce', { serving: ['2 cups, shredded', 94] }],
    ['Lettuce, iceberg (includes crisphead types), raw', 'Iceberg lettuce'],
    ['Arugula, raw', 'Arugula', { target: 40 }],
    ['Watercress, raw', 'Watercress'],
    ['Chard, swiss, cooked, boiled, drained, without salt', 'Swiss chard (cooked)'],
    ['Collards, cooked, boiled, drained, without salt', 'Collard greens (cooked)'],
    ['Turnip greens, cooked, boiled, drained, without salt', 'Turnip greens (cooked)'],
    ['Mustard greens, cooked, boiled, drained, without salt', 'Mustard greens (cooked)'],
    ['Beet greens, cooked, boiled, drained, without salt', 'Beet greens (cooked)'],
    ['Beets, cooked, boiled, drained', 'Beets (cooked)'],
    ['Asparagus, cooked, boiled, drained', 'Asparagus (cooked)'],
    ['Peas, green, cooked, boiled, drained, without salt', 'Green peas (cooked)'],
    ['Beans, snap, green, cooked, boiled, drained, without salt', 'Green beans (cooked)'],
    ['Corn, sweet, yellow, cooked, boiled, drained, without salt', 'Sweet corn (cooked)'],
    ['Squash, winter, butternut, cooked, baked, without salt', 'Butternut squash (baked)'],
    ['Squash, summer, zucchini, includes skin, raw', 'Zucchini'],
    ['Pumpkin, cooked, boiled, drained, without salt', 'Pumpkin (cooked)'],
    ['Eggplant, cooked, boiled, drained, without salt', 'Eggplant (cooked)'],
    ['Okra, cooked, boiled, drained, without salt', 'Okra (cooked)'],
    ['Artichokes, (globe or french), cooked, boiled, drained, without salt', 'Artichoke (cooked)'],
    ['Celery, raw', 'Celery'],
    ['Radishes, raw', 'Radishes'],
    ['Leeks, (bulb and lower leaf-portion), raw', 'Leeks'],
    ['Fennel, bulb, raw', 'Fennel'],
    ['Parsnips, cooked, boiled, drained, without salt', 'Parsnips (cooked)'],
    ['Mushrooms, white, raw', 'White mushrooms'],
    ['Mushrooms, shiitake, cooked, without salt', 'Shiitake mushrooms (cooked)'],
    ['Mushrooms, portabella, exposed to ultraviolet light, grilled', 'Portobello mushrooms (UV-exposed, grilled)'],
    ['Seaweed, kelp, raw', 'Kelp'],
    ['Seaweed, wakame, raw', 'Wakame'],
    ['Seaweed, spirulina, dried', 'Spirulina (dried)', { target: 7 }],
  ]),

  ...section('fruits', [
    ['Apples, raw, with skin', 'Apple'],
    ['Bananas, raw', 'Banana'],
    ['Oranges, raw, all commercial varieties', 'Orange'],
    ['Orange juice, raw', 'Orange juice (fresh)', { target: 240 }],
    ['Tangerines, (mandarin oranges), raw', 'Mandarin'],
    ['Grapefruit, raw, pink and red, all areas', 'Grapefruit'],
    ['Lemon juice, raw', 'Lemon juice', { target: 30 }],
    ['Strawberries, raw', 'Strawberries'],
    ['Blueberries, raw', 'Blueberries'],
    ['Raspberries, raw', 'Raspberries'],
    ['Blackberries, raw', 'Blackberries'],
    ['Currants, european black, raw', 'Blackcurrants'],
    ['Cranberries, raw', 'Cranberries'],
    ['Cherries, sweet, raw', 'Cherries'],
    ['Grapes, red or green (European type, such as Thompson seedless), raw', 'Grapes'],
    ['Kiwifruit, green, raw', 'Kiwi'],
    ['Mangos, raw', 'Mango'],
    ['Papayas, raw', 'Papaya'],
    ['Pineapple, raw, all varieties', 'Pineapple'],
    ['Guavas, common, raw', 'Guava'],
    ['Acerola, (west indian cherry), raw', 'Acerola cherries'],
    ['Watermelon, raw', 'Watermelon'],
    ['Melons, cantaloupe, raw', 'Cantaloupe'],
    ['Peaches, yellow, raw', 'Peach'],
    ['Pears, raw', 'Pear'],
    ['Plums, raw', 'Plum'],
    ['Apricots, raw', 'Apricot'],
    ['Pomegranates, raw', 'Pomegranate'],
    ['Avocados, raw, all commercial varieties', 'Avocado', { target: 75 }],
    ['Olives, ripe, canned (small-extra large)', 'Black olives', { target: 15 }],
    ['Apricots, dried, sulfured, uncooked', 'Dried apricots', { target: 40 }],
    ['Dates, medjool', 'Medjool dates', { target: 40 }],
    ['Figs, dried, uncooked', 'Dried figs', { target: 40 }],
    ['Plums, dried (prunes), uncooked', 'Prunes', { target: 40 }],
    ['Raisins, dark, seedless', 'Raisins', { target: 40 }],
  ]),

  ...section('legumes', [
    ['Lentils, mature seeds, cooked, boiled, without salt', 'Lentils (cooked)'],
    ['Chickpeas (garbanzo beans, bengal gram), mature seeds, cooked, boiled, without salt', 'Chickpeas (cooked)'],
    ['Beans, kidney, all types, mature seeds, cooked, boiled, without salt', 'Kidney beans (cooked)'],
    ['Beans, black, mature seeds, cooked, boiled, without salt', 'Black beans (cooked)'],
    ['Beans, pinto, mature seeds, cooked, boiled, without salt', 'Pinto beans (cooked)'],
    ['Beans, navy, mature seeds, cooked, boiled, without salt', 'Navy beans (cooked)'],
    ['Beans, white, mature seeds, cooked, boiled, without salt', 'White beans (cooked)'],
    ['Lima beans, large, mature seeds, cooked, boiled, without salt', 'Lima beans (cooked)'],
    ['Soybeans, mature cooked, boiled, without salt', 'Soybeans (cooked)'],
    ['Peas, split, mature seeds, cooked, boiled, without salt', 'Split peas (cooked)'],
    ['Broadbeans (fava beans), mature seeds, cooked, boiled, without salt', 'Fava beans (cooked)'],
    ['Mung beans, mature seeds, cooked, boiled, without salt', 'Mung beans (cooked)'],
    ['Cowpeas, common (blackeyes, crowder, southern), mature seeds, cooked, boiled, without salt', 'Black-eyed peas (cooked)'],
    ['Edamame, frozen, prepared', 'Edamame'],
    ['Tofu, raw, firm, prepared with calcium sulfate', 'Tofu (firm, calcium-set)', { target: 85 }],
    ['Tempeh', 'Tempeh', { target: 85 }],
    ['Miso', 'Miso', { target: 17 }],
    ['Hummus, commercial', 'Hummus', { target: 30 }],
    ['Soymilk, original and vanilla, unfortified', 'Soy milk (unfortified)', { target: 240 }],
    [
      'Soymilk, original and vanilla, with added calcium, vitamins A and D',
      'Soy milk (fortified)',
      { target: 240, fortified: ['calcium', 'vitaminA', 'vitaminD'] },
    ],
  ]),

  ...section('nutsSeeds', [
    ['Nuts, almonds', 'Almonds'],
    ['Nuts, walnuts, english', 'Walnuts'],
    ['Nuts, cashew nuts, raw', 'Cashews'],
    ['Nuts, brazilnuts, dried, unblanched', 'Brazil nuts', { target: 10 }],
    ['Nuts, pistachio nuts, dry roasted, without salt added', 'Pistachios'],
    ['Nuts, hazelnuts or filberts', 'Hazelnuts'],
    ['Nuts, macadamia nuts, raw', 'Macadamia nuts'],
    ['Nuts, pecans', 'Pecans'],
    ['Nuts, pine nuts, dried', 'Pine nuts'],
    ['Peanuts, all types, dry-roasted, without salt', 'Peanuts (dry-roasted)'],
    ['Peanut butter, smooth style, without salt', 'Peanut butter', { target: 32 }],
    ['Nuts, almond butter, plain, without salt added', 'Almond butter', { target: 32 }],
    ['Seeds, pumpkin and squash seed kernels, dried', 'Pumpkin seeds'],
    ['Seeds, sunflower seed kernels, dried', 'Sunflower seeds'],
    ['Seeds, sesame seeds, whole, dried', 'Sesame seeds', { target: 9 }],
    ['Seeds, sesame butter, tahini, from roasted and toasted kernels (most common type)', 'Tahini', { target: 15 }],
    ['Seeds, flaxseed', 'Flaxseed', { target: 10 }],
    ['Seeds, chia seeds, dried', 'Chia seeds', { target: 12 }],
    ['Seeds, hemp seed, hulled', 'Hemp seeds'],
  ]),

  ...section('grains', [
    ['Cereals, oats, regular and quick, not fortified, dry', 'Oats (dry)', { target: 40 }],
    ['Rice, brown, long-grain, cooked', 'Brown rice (cooked)'],
    ['Rice, white, long-grain, regular, enriched, cooked', 'White rice (enriched, cooked)', { fortified: ENRICHED }],
    ['Wild rice, cooked', 'Wild rice (cooked)'],
    ['Quinoa, cooked', 'Quinoa (cooked)'],
    ['Bulgur, cooked', 'Bulgur (cooked)'],
    ['Buckwheat groats, roasted, cooked', 'Buckwheat (cooked)'],
    ['Barley, pearled, cooked', 'Barley (cooked)'],
    ['Millet, cooked', 'Millet (cooked)'],
    ['Amaranth grain, cooked', 'Amaranth (cooked)'],
    ['Teff, cooked', 'Teff (cooked)'],
    ['Couscous, cooked', 'Couscous (cooked)'],
    ['Pasta, whole-wheat, cooked', 'Whole-wheat pasta (cooked)'],
    ['Pasta, cooked, enriched, without added salt', 'Pasta (enriched, cooked)', { fortified: ENRICHED }],
    ['Bread, whole-wheat, commercially prepared', 'Whole-wheat bread', { target: 32 }],
    ['Bread, white, commercially prepared (includes soft bread crumbs)', 'White bread', { target: 27, fortified: ENRICHED }],
    ['Tortillas, ready-to-bake or -fry, corn', 'Corn tortilla', { target: 26 }],
    ['Wheat germ, crude', 'Wheat germ', { target: 14 }],
    ['Wheat bran, crude', 'Wheat bran', { target: 14 }],
    ['Snacks, popcorn, air-popped', 'Popcorn (air-popped)', { target: 24 }],
  ]),

  ...section('dairyEggs', [
    ['Milk, whole, 3.25% milkfat, with added vitamin D', 'Whole milk', { fortified: ['vitaminD'] }],
    [
      'Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitamin D',
      'Milk (2%)',
      { fortified: ['vitaminA', 'vitaminD'] },
    ],
    [
      'Milk, nonfat, fluid, with added vitamin A and vitamin D (fat free or skim)',
      'Skim milk',
      { fortified: ['vitaminA', 'vitaminD'] },
    ],
    ['Yogurt, plain, whole milk', 'Plain yogurt (whole milk)', { target: 170 }],
    ['Yogurt, plain, low fat', 'Plain yogurt (low fat)', { target: 170 }],
    ['Yogurt, Greek, plain, nonfat', 'Greek yogurt (nonfat)', { target: 170 }],
    ['Cheese, cheddar', 'Cheddar cheese', { target: 30 }],
    ['Cheese, mozzarella, whole milk', 'Mozzarella', { target: 30 }],
    ['Cheese, parmesan, grated', 'Parmesan (grated)', { target: 5 }],
    ['Cheese, swiss', 'Swiss cheese', { target: 30 }],
    ['Cheese, feta', 'Feta', { target: 30 }],
    ['Cheese, cottage, lowfat, 2% milkfat', 'Cottage cheese (2%)', { target: 113 }],
    ['Cheese, ricotta, whole milk', 'Ricotta', { target: 62 }],
    ['Egg, whole, cooked, hard-boiled', 'Egg (hard-boiled)', { target: 50 }],
    ['Egg, yolk, raw, fresh', 'Egg yolk', { target: 17 }],
    ['Egg, white, raw, fresh', 'Egg white', { target: 33 }],
  ]),

  ...section('meat', [
    ['Beef, ground, 85% lean meat / 15% fat, patty, cooked, broiled', 'Ground beef (85% lean, cooked)'],
    [
      'Beef, top sirloin, steak, separable lean only, trimmed to 1/8" fat, choice, cooked, broiled',
      'Sirloin steak (cooked)',
    ],
    ['Beef, variety meats and by-products, liver, cooked, braised', 'Beef liver (cooked)'],
    ['Lamb, ground, cooked, broiled', 'Ground lamb (cooked)'],
    ['Pork, fresh, loin, tenderloin, separable lean only, cooked, roasted', 'Pork tenderloin (cooked)'],
    [
      'Pork, fresh, loin, center loin (chops), bone-in, separable lean only, cooked, broiled',
      'Pork chop (cooked)',
    ],
  ]),

  ...section('poultry', [
    ['Chicken, broilers or fryers, breast, meat only, cooked, roasted', 'Chicken breast (roasted)'],
    ['Chicken, broilers or fryers, thigh, meat only, cooked, roasted', 'Chicken thigh (roasted)'],
    ['Chicken, broilers or fryers, dark meat, drumstick, meat only, cooked, roasted', 'Chicken drumstick (roasted)'],
    ['Chicken, liver, all classes, cooked, simmered', 'Chicken liver (cooked)'],
    ['Turkey, whole, breast, meat only, cooked, roasted', 'Turkey breast (roasted)'],
    ['Duck, domesticated, meat only, cooked, roasted', 'Duck (roasted)'],
  ]),

  ...section('seafood', [
    ['Fish, salmon, Atlantic, farmed, cooked, dry heat', 'Salmon, farmed (cooked)'],
    ['Fish, salmon, Atlantic, wild, cooked, dry heat', 'Salmon, wild (cooked)'],
    ['Fish, salmon, sockeye, cooked, dry heat', 'Sockeye salmon (cooked)'],
    ['Fish, sardine, Atlantic, canned in oil, drained solids with bone', 'Sardines (canned in oil)'],
    ['Fish, mackerel, Atlantic, cooked, dry heat', 'Mackerel (cooked)'],
    ['Fish, herring, Atlantic, cooked, dry heat', 'Herring (cooked)'],
    ['Fish, trout, rainbow, farmed, cooked, dry heat', 'Rainbow trout (cooked)'],
    ['Fish, tuna, light, canned in water, drained solids', 'Canned light tuna'],
    ['Fish, tuna, yellowfin, fresh, cooked, dry heat', 'Yellowfin tuna (cooked)'],
    ['Fish, cod, Atlantic, cooked, dry heat', 'Cod (cooked)'],
    ['Fish, tilapia, cooked, dry heat', 'Tilapia (cooked)'],
    ['Fish, halibut, Atlantic and Pacific, cooked, dry heat', 'Halibut (cooked)'],
    ['Fish, catfish, channel, farmed, cooked, dry heat', 'Catfish (cooked)'],
    ['Fish, anchovy, european, canned in oil, drained solids', 'Anchovies (canned)', { target: 20 }],
    ['Crustaceans, shrimp, cooked', 'Shrimp (cooked)'],
    ['Crustaceans, crab, alaska king, cooked, moist heat', 'King crab (cooked)'],
    ['Crustaceans, lobster, northern, cooked, moist heat', 'Lobster (cooked)'],
    ['Mollusks, oyster, eastern, wild, cooked, moist heat', 'Oysters (cooked)'],
    ['Mollusks, oyster, eastern, wild, raw', 'Oysters (raw)'],
    ['Mollusks, mussel, blue, cooked, moist heat', 'Mussels (cooked)'],
    ['Mollusks, clam, mixed species, cooked, moist heat', 'Clams (cooked)'],
  ]),

  ...section('herbsSpices', [
    ['Spices, turmeric, ground', 'Turmeric (ground)'],
    ['Spices, cinnamon, ground', 'Cinnamon (ground)'],
    ['Spices, cumin seed', 'Cumin'],
    ['Spices, paprika', 'Paprika'],
    ['Spices, pepper, black', 'Black pepper'],
    ['Spices, cloves, ground', 'Cloves (ground)'],
    ['Spices, thyme, dried', 'Thyme (dried)'],
    ['Spices, oregano, dried', 'Oregano (dried)'],
    ['Spices, basil, dried', 'Basil (dried)'],
    ['Basil, fresh', 'Basil (fresh)', { target: 5 }],
    ['Parsley, fresh', 'Parsley (fresh)', { target: 15 }],
    ['Coriander (cilantro) leaves, raw', 'Cilantro (fresh)', { target: 4 }],
  ]),

  ...section('fatsOils', [
    ['Oil, olive, salad or cooking', 'Olive oil'],
    ['Oil, canola', 'Canola oil'],
    ['Oil, wheat germ', 'Wheat germ oil'],
    ['Butter, without salt', 'Butter', { diet: 'vegetarian' }],
    ['Fish oil, cod liver', 'Cod liver oil', { diet: 'pescatarian', target: 4.5 }],
  ]),

  ...section('other', [
    ['Chocolate, dark, 70-85% cacao solids', 'Dark chocolate (70–85%)', { diet: 'vegetarian', target: 28 }],
    ['Cocoa, dry powder, unsweetened', 'Cocoa powder', { target: 5 }],
    ['Molasses', 'Molasses', { target: 20 }],
  ]),
];
