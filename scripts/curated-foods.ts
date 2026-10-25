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
//
// Foods with added vitamins or minerals (enriched grains, fortified milks, cereals and
// juices) say "fortified" in their name, so their numbers are never mistaken for
// natural amounts.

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
  /**
   * Exact SR Legacy descriptions of the same food in other cuts or ways of cooking (or of what
   * it's made from, like milk for yogurt), for the amino acids USDA left out of this one or got
   * wrong: estimated from them per gram of protein, and used only to judge whether its protein is
   * complete (its page still shows USDA's own figures alone).
   */
  aminoAcidsFrom?: string[];
  /**
   * Amino acids USDA has a wrong figure for here, estimated from `aminoAcidsFrom` like missing
   * ones; 'all' when they all read low together, as when USDA kept the raw food's figures for
   * the cooked one.
   */
  aminoAcidsOff?: NutrientKey[] | 'all';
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
  snacksSweets: 'vegetarian',
  drinks: 'vegan',
  condiments: 'vegan',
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
  snacksSweets: 30,
  drinks: 240,
  condiments: 15,
  other: 30,
};

type Row = [sr: string, name: string, opts?: Omit<CuratedFood, 'sr' | 'name' | 'group'>];

const section = (group: FoodGroup, rows: Row[]): CuratedFood[] =>
  rows.map(([sr, name, opts]) => ({ sr, name, group, ...opts }));

// Other analyses several foods' amino acids are estimated from (see CuratedFood.aminoAcidsFrom).
// Lab tests often read amino acids low: tryptophan and cystine break down in the standard test,
// and isoleucine and valine are slow to come free.
const MILK = [
  'Milk, whole, 3.25% milkfat, with added vitamin D',
  'Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitamin D',
  'Milk, lowfat, fluid, 1% milkfat, with added vitamin A and vitamin D',
  'Milk, nonfat, fluid, with added vitamin A and vitamin D (fat free or skim)',
];
const GREEK_YOGURT = ['Yogurt, Greek, nonfat, plain, CHOBANI', 'Yogurt, Greek, whole, plain, CHOBANI'];
const SOYBEANS = ['Soybeans, mature cooked, boiled, without salt', 'Soybeans, mature seeds, raw'];
const LEAN_BEEF = [
  'Beef, ground, unspecified fat content, cooked',
  'Beef, composite of trimmed retail cuts, separable lean only, trimmed to 0" fat, all grades, cooked',
  'Beef, composite of trimmed retail cuts, separable lean only, trimmed to 1/8" fat, all grades, cooked',
];
const TURKEY_BREAST = [
  'Turkey, all classes, breast, meat and skin, cooked, roasted',
  'Turkey, retail parts, breast, meat only, cooked, roasted',
  'Turkey, retail parts, breast, meat only, with added solution, cooked, roasted',
  'Turkey breast, low salt, prepackaged or deli, luncheon meat',
];
const EASTERN_OYSTERS = [
  'Mollusks, oyster, eastern, farmed, raw',
  'Mollusks, oyster, eastern, farmed, cooked, dry heat',
  'Mollusks, oyster, eastern, canned',
];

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
    ['Potatoes, boiled, cooked in skin, flesh, without salt', 'Potato (boiled)'],
    ['Squash, winter, spaghetti, cooked, boiled, drained, or baked, without salt', 'Spaghetti squash (cooked)'],
    ['Lettuce, green leaf, raw', 'Green leaf lettuce', { target: 60 }],
    ['Dandelion greens, raw', 'Dandelion greens', { target: 55 }],
    ['Mung beans, mature seeds, sprouted, raw', 'Bean sprouts'],
    ['Alfalfa seeds, sprouted, raw', 'Alfalfa sprouts', { target: 33 }],
    ['Peas, edible-podded, raw', 'Snow peas'],
    ['Onions, spring or scallions (includes tops and bulb), raw', 'Green onions', { target: 25 }],
    ['Peppers, jalapeno, raw', 'Jalapeño', { target: 14 }],
    ['Tomatoes, sun-dried', 'Sun-dried tomatoes', { target: 14 }],
    ['Turnips, cooked, boiled, drained, without salt', 'Turnips (cooked)'],
    ['Rutabagas, cooked, boiled, drained, without salt', 'Rutabaga (cooked)'],
    ['Kohlrabi, raw', 'Kohlrabi'],
    ['Taro, cooked, without salt', 'Taro (cooked)'],
    ['Yam, cooked, boiled, drained, or baked, without salt', 'Yam (cooked)'],
    ['Sauerkraut, canned, solids and liquids', 'Sauerkraut'],
    ['Cabbage, kimchi', 'Kimchi'],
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
    ['Lime juice, raw', 'Lime juice', { target: 30 }],
    ['Nectarines, raw', 'Nectarine'],
    ['Melons, honeydew, raw', 'Honeydew melon'],
    ['Figs, raw', 'Figs (fresh)', { target: 100 }],
    ['Persimmons, japanese, raw', 'Persimmon'],
    ['Litchis, raw', 'Lychees'],
    ['Passion-fruit, (granadilla), purple, raw', 'Passion fruit', { target: 40 }],
    ['Jackfruit, raw', 'Jackfruit'],
    ['Plantains, yellow, baked', 'Plantain (baked)'],
    ['Applesauce, canned, unsweetened, without added ascorbic acid', 'Applesauce (unsweetened)', { target: 122 }],
    ['Goji berries, dried', 'Goji berries (dried)', { target: 28 }],
    ['Cranberries, dried, sweetened', 'Dried cranberries (sweetened)', { target: 40 }],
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
    // Edamame are green soybeans, which USDA reads with far more isoleucine and valine.
    [
      'Edamame, frozen, prepared',
      'Edamame',
      {
        aminoAcidsFrom: ['Soybeans, green, cooked, boiled, drained, without salt', 'Soybeans, green, raw'],
        aminoAcidsOff: ['isoleucine', 'valine'],
      },
    ],
    // USDA's firm tofu has a quarter of the cystine of its soft tofu and of soybeans.
    [
      'Tofu, raw, firm, prepared with calcium sulfate',
      'Tofu (firm, calcium-set)',
      {
        target: 85,
        aminoAcidsFrom: ['Tofu, soft, prepared with calcium sulfate and magnesium chloride (nigari)', ...SOYBEANS],
        aminoAcidsOff: ['cystine'],
      },
    ],
    ['Tempeh', 'Tempeh', { target: 85 }],
    // USDA puts miso's cystine at zero; the soybeans it's made from have plenty.
    ['Miso', 'Miso', { target: 17, aminoAcidsFrom: SOYBEANS, aminoAcidsOff: ['cystine'] }],
    ['Hummus, commercial', 'Hummus', { target: 30 }],
    // USDA's soy milks have no cystine, and their other amino acids don't add up to their protein.
    [
      'Soymilk, original and vanilla, unfortified',
      'Soy milk (unfortified)',
      { target: 240, aminoAcidsFrom: SOYBEANS, aminoAcidsOff: 'all' },
    ],
    [
      'Soymilk, original and vanilla, with added calcium, vitamins A and D',
      'Soy milk (fortified)',
      { target: 240, aminoAcidsFrom: SOYBEANS, aminoAcidsOff: 'all' },
    ],
    ['Beans, adzuki, mature seeds, cooked, boiled, without salt', 'Adzuki beans (cooked)'],
    ['Natto', 'Natto', { target: 50 }],
    ['Refried beans, canned, vegetarian', 'Refried beans (canned)'],
    ['Beans, baked, canned, plain or vegetarian', 'Baked beans (canned)', { target: 130 }],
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
    ['Nuts, mixed nuts, dry roasted, with peanuts, with salt added', 'Mixed nuts (salted)'],
    ['Nuts, chestnuts, european, roasted', 'Roasted chestnuts'],
    ['Nuts, coconut meat, dried (desiccated), not sweetened', 'Dried coconut (unsweetened)', { target: 15 }],
    ['Nuts, cashew butter, plain, without salt added', 'Cashew butter', { target: 32 }],
    ['Seeds, sunflower seed butter, without salt', 'Sunflower seed butter', { target: 32 }],
  ]),

  ...section('grains', [
    ['Cereals, oats, regular and quick, not fortified, dry', 'Oats (dry)', { target: 40 }],
    ['Rice, brown, long-grain, cooked', 'Brown rice (cooked)'],
    ['Rice, white, long-grain, regular, enriched, cooked', 'White rice (cooked, fortified)'],
    ['Wild rice, cooked', 'Wild rice (cooked)'],
    ['Quinoa, cooked', 'Quinoa (cooked)'],
    ['Bulgur, cooked', 'Bulgur (cooked)'],
    ['Buckwheat groats, roasted, cooked', 'Buckwheat (cooked)'],
    ['Barley, pearled, cooked', 'Barley (cooked)'],
    ['Millet, cooked', 'Millet (cooked)'],
    // USDA has no histidine for cooked amaranth.
    ['Amaranth grain, cooked', 'Amaranth (cooked)', { aminoAcidsFrom: ['Amaranth grain, uncooked'] }],
    ['Teff, cooked', 'Teff (cooked)'],
    ['Couscous, cooked', 'Couscous (cooked)'],
    ['Pasta, whole-wheat, cooked', 'Whole-wheat pasta (cooked)'],
    ['Pasta, cooked, enriched, without added salt', 'Pasta (cooked, fortified)'],
    ['Bread, whole-wheat, commercially prepared', 'Whole-wheat bread', { target: 32 }],
    ['Bread, white, commercially prepared (includes soft bread crumbs)', 'White bread (fortified)', { target: 27 }],
    ['Tortillas, ready-to-bake or -fry, corn', 'Corn tortilla', { target: 26 }],
    ['Wheat germ, crude', 'Wheat germ', { target: 14 }],
    ['Wheat bran, crude', 'Wheat bran', { target: 14 }],
    ['Snacks, popcorn, air-popped', 'Popcorn (air-popped)', { target: 24 }],
    [
      'Cereals, oats, regular and quick, unenriched, cooked with water (includes boiling and microwaving), without salt',
      'Oatmeal (cooked)',
      { target: 234 },
    ],
    ['Oat bran, cooked', 'Oat bran (cooked)', { target: 219 }],
    [
      'Cereals ready-to-eat, GENERAL MILLS, CHEERIOS',
      'Toasted oat cereal (Cheerios, fortified)',
      { target: 28 },
    ],
    ['Cereals ready-to-eat, granola, homemade', 'Granola', { target: 50 }],
    [
      'Cereals, corn grits, white, regular and quick, enriched, cooked with water, without salt',
      'Grits (cooked, fortified)',
      { target: 240 },
    ],
    ['Spelt, cooked', 'Spelt (cooked)'],
    ['Rice, white, short-grain, enriched, cooked', 'Short-grain rice (cooked, fortified)'],
    ['Noodles, egg, cooked, enriched, with added salt', 'Egg noodles (cooked, fortified)', { diet: 'vegetarian' }],
    ['Noodles, japanese, soba, cooked', 'Soba noodles (cooked)'],
    ['Rice noodles, cooked', 'Rice noodles (cooked)'],
    ['Bread, rye', 'Rye bread', { target: 32 }],
    ['Bread, french or vienna (includes sourdough)', 'Sourdough or French bread', { target: 50 }],
    ['Bread, pita, whole-wheat', 'Whole-wheat pita', { target: 64 }],
    [
      'Bagels, plain, enriched, with calcium propionate (includes onion, poppy, sesame)',
      'Bagel (fortified)',
      { target: 105 },
    ],
    ['English muffins, plain, enriched, without calcium propionate(includes sourdough)', 'English muffin (fortified)', { target: 57 }],
    ['Tortillas, ready-to-bake or -fry, flour, refrigerated', 'Flour tortilla', { target: 49 }],
    ['Crackers, whole-wheat', 'Whole-wheat crackers', { target: 30 }],
    ['Snacks, rice cakes, brown rice, plain, unsalted', 'Rice cakes', { target: 18 }],
  ]),

  ...section('dairyEggs', [
    ['Milk, whole, 3.25% milkfat, with added vitamin D', 'Whole milk (fortified)'],
    [
      'Milk, reduced fat, fluid, 2% milkfat, with added vitamin A and vitamin D',
      'Milk (2%, fortified)',
    ],
    [
      'Milk, nonfat, fluid, with added vitamin A and vitamin D (fat free or skim)',
      'Skim milk (fortified)',
    ],
    // USDA reads half of milk's tryptophan in plain yogurt, though its protein is milk's.
    [
      'Yogurt, plain, whole milk',
      'Plain yogurt (whole milk)',
      { target: 170, aminoAcidsFrom: MILK, aminoAcidsOff: ['tryptophan'] },
    ],
    [
      'Yogurt, plain, low fat',
      'Plain yogurt (low fat)',
      { target: 170, aminoAcidsFrom: MILK, aminoAcidsOff: ['tryptophan'] },
    ],
    // USDA has no amino acids for its plain Greek yogurts, nor for kefir or whole-milk ricotta.
    ['Yogurt, Greek, plain, nonfat', 'Greek yogurt (nonfat)', { target: 170, aminoAcidsFrom: GREEK_YOGURT }],
    // USDA's cheddar, whole-milk mozzarella and heavy cream share one set of figures with half
    // the lysine of its other cheeses, cream and milk.
    [
      'Cheese, cheddar',
      'Cheddar cheese',
      {
        target: 30,
        aminoAcidsFrom: ['Cheese, cheddar, sharp, sliced', 'Cheese, colby', 'Cheese, monterey'],
        aminoAcidsOff: ['lysine'],
      },
    ],
    [
      'Cheese, mozzarella, whole milk',
      'Mozzarella',
      {
        target: 30,
        aminoAcidsFrom: [
          'Cheese, mozzarella, whole milk, low moisture',
          'Cheese, mozzarella, part skim milk',
          'Cheese, mozzarella, low moisture, part-skim, shredded',
        ],
        aminoAcidsOff: ['lysine'],
      },
    ],
    ['Cheese, parmesan, grated', 'Parmesan (grated)', { target: 5 }],
    ['Cheese, swiss', 'Swiss cheese', { target: 30 }],
    ['Cheese, feta', 'Feta', { target: 30 }],
    ['Cheese, cottage, lowfat, 2% milkfat', 'Cottage cheese (2%)', { target: 113 }],
    ['Cheese, ricotta, whole milk', 'Ricotta', { target: 62, aminoAcidsFrom: ['Cheese, ricotta, part skim milk'] }],
    ['Egg, whole, cooked, hard-boiled', 'Egg (hard-boiled)', { target: 50 }],
    ['Egg, yolk, raw, fresh', 'Egg yolk', { target: 17 }],
    ['Egg, white, raw, fresh', 'Egg white', { target: 33 }],
    ['Egg, whole, cooked, fried', 'Egg (fried)', { target: 46 }],
    ['Egg, whole, cooked, scrambled', 'Scrambled eggs', { target: 61 }],
    [
      'Yogurt, Greek, plain, whole milk',
      'Greek yogurt (whole milk)',
      { serving: ['6 oz container', 170], aminoAcidsFrom: GREEK_YOGURT },
    ],
    ['Kefir, lowfat, plain, LIFEWAY', 'Kefir (low fat)', { aminoAcidsFrom: MILK }],
    ['Milk, buttermilk, fluid, cultured, lowfat', 'Buttermilk (low fat)'],
    [
      'Milk, chocolate, fluid, commercial, reduced fat, with added vitamin A and vitamin D',
      'Chocolate milk (2%, fortified)',
    ],
    ['Cheese, gouda', 'Gouda', { target: 30 }],
    ['Cheese, brie', 'Brie', { target: 30 }],
    ['Cheese, blue', 'Blue cheese', { target: 30 }],
    ['Cheese, provolone', 'Provolone', { target: 30 }],
    ['Cheese, goat, soft type', 'Goat cheese (soft)', { target: 30 }],
    ['Cheese, pasteurized process, American, fortified with vitamin D', 'American cheese (fortified)', { target: 21 }],
    ['Cheese, cream', 'Cream cheese', { target: 30 }],
    ['Cream, sour, cultured', 'Sour cream', { target: 30 }],
    [
      'Cream, fluid, heavy whipping',
      'Heavy cream',
      { target: 15, aminoAcidsFrom: ['Cream, fluid, light whipping', ...MILK], aminoAcidsOff: ['lysine'] },
    ],
  ]),

  ...section('meat', [
    // USDA reads every ground beef at half the tryptophan of its other beef, and kept the raw
    // meat's figures for this one.
    [
      'Beef, ground, 85% lean meat / 15% fat, patty, cooked, broiled',
      'Ground beef (85% lean, cooked)',
      { aminoAcidsFrom: LEAN_BEEF, aminoAcidsOff: 'all' },
    ],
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
    [
      'Beef, ground, 95% lean meat / 5% fat, patty, cooked, broiled',
      'Ground beef (95% lean, cooked)',
      { aminoAcidsFrom: LEAN_BEEF, aminoAcidsOff: ['tryptophan'] },
    ],
    [
      'Beef, rib eye steak, boneless, lip-on, separable lean only, trimmed to 1/8" fat, all grades, cooked, grilled',
      'Ribeye steak (grilled)',
    ],
    [
      'Beef, brisket, whole, separable lean and fat, trimmed to 1/8" fat, all grades, cooked, braised',
      'Beef brisket (braised)',
    ],
    ['Beef, cured, corned beef, brisket, cooked', 'Corned beef'],
    // USDA has no amino acids for beef jerky.
    [
      'Snacks, beef jerky, chopped and formed',
      'Beef jerky',
      { target: 28, aminoAcidsFrom: ['Beef, cured, dried', ...LEAN_BEEF] },
    ],
    // USDA has no tryptophan or cystine for roasted bison, nor tryptophan for roasted venison;
    // their other cooked lean cuts have them.
    [
      'Game meat, bison, separable lean only, cooked, roasted',
      'Bison (roasted)',
      {
        aminoAcidsFrom: [
          'Game meat, bison, ribeye, separable lean only, 1" steak, cooked, broiled',
          'Game meat, bison, top round, separable lean only, 1" steak, cooked, broiled',
          'Game meat , bison, top sirloin, separable lean only, 1" steak, cooked, broiled',
          'Game meat, bison, chuck, shoulder clod, separable lean only, cooked, braised',
        ],
      },
    ],
    [
      'Game meat, deer, cooked, roasted',
      'Venison (roasted)',
      {
        aminoAcidsFrom: [
          'Game meat, deer, loin, separable lean only, 1" steak, cooked, broiled',
          'Game meat, deer, shoulder clod, separable lean only, cooked, braised',
          'Game meat, deer, tenderloin, separable lean only, cooked, broiled',
          'Game meat, deer, top round, separable lean only, 1" steak, cooked, broiled',
        ],
      },
    ],
    ['Lamb, loin, separable lean only, trimmed to 1/4" fat, choice, cooked, roasted', 'Lamb loin (roasted)'],
    ['Pork, fresh, spareribs, separable lean and fat, cooked, braised', 'Pork spareribs (braised)'],
    // USDA's amino acids for this ham are all about a tenth under its other roasted hams'.
    [
      'Pork, cured, ham, boneless, regular (approximately 11% fat), roasted',
      'Ham (roasted)',
      {
        aminoAcidsFrom: [
          'Pork, cured, ham, boneless, extra lean (approximately 5% fat), roasted',
          'Pork, cured, ham, boneless, extra lean and regular, roasted',
          'Pork, cured, ham, whole, separable lean only, roasted',
        ],
        aminoAcidsOff: 'all',
      },
    ],
    ['Pork, cured, bacon, pre-sliced, cooked, pan-fried', 'Bacon (cooked)', { target: 24 }],
    ['Sausage, pork and beef, fresh, cooked', 'Pork and beef sausage (cooked)', { target: 55 }],
    ['Frankfurter, beef, heated', 'Hot dog (beef)', { target: 50 }],
    ['Salami, dry or hard, pork, beef', 'Salami', { target: 28 }],
    ['Pepperoni, beef and pork, sliced', 'Pepperoni', { target: 28 }],
  ]),

  ...section('poultry', [
    ['Chicken, broilers or fryers, breast, meat only, cooked, roasted', 'Chicken breast (roasted)'],
    ['Chicken, broilers or fryers, thigh, meat only, cooked, roasted', 'Chicken thigh (roasted)'],
    ['Chicken, broilers or fryers, dark meat, drumstick, meat only, cooked, roasted', 'Chicken drumstick (roasted)'],
    ['Chicken, liver, all classes, cooked, simmered', 'Chicken liver (cooked)'],
    // USDA's whole-bird turkey reads low in isoleucine and valine, and this breast lower still
    // across the board; its other turkey breast analyses don't.
    [
      'Turkey, whole, breast, meat only, cooked, roasted',
      'Turkey breast (roasted)',
      { aminoAcidsFrom: TURKEY_BREAST, aminoAcidsOff: 'all' },
    ],
    ['Duck, domesticated, meat only, cooked, roasted', 'Duck (roasted)'],
    ['Chicken, broilers or fryers, wing, meat and skin, cooked, roasted', 'Chicken wings (roasted)'],
    ['Chicken, heart, all classes, cooked, simmered', 'Chicken hearts (cooked)'],
    ['Turkey, ground, 93% lean, 7% fat, pan-broiled crumbles', 'Ground turkey (93% lean, cooked)'],
    // USDA has no amino acids for this deli turkey.
    ['Turkey breast, sliced, prepackaged', 'Deli turkey breast', { target: 56, aminoAcidsFrom: TURKEY_BREAST }],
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
    // USDA has no amino acids for this shrimp or pollock; its other analyses of them have.
    [
      'Crustaceans, shrimp, cooked',
      'Shrimp (cooked)',
      {
        aminoAcidsFrom: [
          'Crustaceans, shrimp, mixed species, cooked, moist heat (may contain additives to retain moisture)',
          'Crustaceans, shrimp, mixed species, raw (may contain additives to retain moisture)',
          'Crustaceans, shrimp, mixed species, canned',
        ],
      },
    ],
    ['Crustaceans, crab, alaska king, cooked, moist heat', 'King crab (cooked)'],
    ['Crustaceans, lobster, northern, cooked, moist heat', 'Lobster (cooked)'],
    // USDA's wild oysters have a tenth of the threonine of its farmed and canned ones.
    [
      'Mollusks, oyster, eastern, wild, cooked, moist heat',
      'Oysters (cooked)',
      { aminoAcidsFrom: EASTERN_OYSTERS, aminoAcidsOff: ['threonine'] },
    ],
    [
      'Mollusks, oyster, eastern, wild, raw',
      'Oysters (raw)',
      { aminoAcidsFrom: EASTERN_OYSTERS, aminoAcidsOff: ['threonine'] },
    ],
    ['Mollusks, mussel, blue, cooked, moist heat', 'Mussels (cooked)'],
    ['Mollusks, clam, mixed species, cooked, moist heat', 'Clams (cooked)'],
    ['Fish, salmon, pink, canned, total can contents', 'Canned pink salmon (with bones)'],
    ['Fish, salmon, chinook, smoked, (lox), regular', 'Smoked salmon (lox)', { target: 56 }],
    ['Fish, tuna, white, canned in water, drained solids', 'Canned albacore tuna'],
    ['Fish, swordfish, cooked, dry heat', 'Swordfish (cooked)'],
    [
      'Fish, pollock, Alaska, cooked',
      'Pollock (cooked)',
      {
        aminoAcidsFrom: [
          'Fish, pollock, Alaska, cooked, dry heat (may contain additives to retain moisture)',
          'Fish, pollock, Alaska, raw (may contain additives to retain moisture)',
          'Fish, pollock, Atlantic, cooked, dry heat',
          'Fish, pollock, Atlantic, raw',
        ],
      },
    ],
    ['Fish, haddock, cooked, dry heat', 'Haddock (cooked)'],
    ['Fish, mahimahi, cooked, dry heat', 'Mahi-mahi (cooked)'],
    ['Fish, sea bass, mixed species, cooked, dry heat', 'Sea bass (cooked)'],
    ['Fish, caviar, black and red, granular', 'Caviar', { target: 16 }],
    ['Crustaceans, crab, blue, cooked, moist heat', 'Blue crab (cooked)'],
    // USDA's steamed scallops read low in valine; its other scallop analysis doesn't.
    [
      'Mollusks, scallop, (bay and sea), cooked, steamed',
      'Scallops (steamed)',
      {
        aminoAcidsFrom: ['Mollusks, scallop, mixed species, cooked, breaded and fried'],
        aminoAcidsOff: ['valine'],
      },
    ],
    ['Mollusks, octopus, common, cooked, moist heat', 'Octopus (cooked)'],
    ['Mollusks, squid, mixed species, cooked, fried', 'Calamari (fried)'],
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
    ['Dill weed, fresh', 'Dill (fresh)', { target: 5 }],
    ['Spearmint, fresh', 'Mint (fresh)', { target: 5 }],
    ['Spices, ginger, ground', 'Ginger (ground)'],
    ['Spices, garlic powder', 'Garlic powder'],
    ['Spices, chili powder', 'Chili powder'],
    ['Spices, pepper, red or cayenne', 'Cayenne pepper'],
    ['Spices, curry powder', 'Curry powder'],
    ['Spices, nutmeg, ground', 'Nutmeg (ground)'],
    ['Spices, rosemary, dried', 'Rosemary (dried)'],
    ['Spices, sage, ground', 'Sage (ground)'],
    ['Spices, cardamom', 'Cardamom'],
  ]),

  ...section('fatsOils', [
    ['Oil, olive, salad or cooking', 'Olive oil'],
    ['Oil, canola', 'Canola oil'],
    ['Oil, wheat germ', 'Wheat germ oil'],
    ['Oil, sunflower, linoleic, (approx. 65%)', 'Sunflower oil'],
    ['Oil, soybean, salad or cooking', 'Soybean oil'],
    ['Oil, corn, industrial and retail, all purpose salad or cooking', 'Corn oil'],
    ['Oil, peanut, salad or cooking', 'Peanut oil'],
    ['Oil, sesame, salad or cooking', 'Sesame oil'],
    ['Oil, flaxseed, cold pressed', 'Flaxseed oil'],
    ['Oil, avocado', 'Avocado oil'],
    ['Oil, coconut', 'Coconut oil'],
    ['Oil, palm', 'Palm oil'],
    ['Butter, without salt', 'Butter', { diet: 'vegetarian' }],
    ['Butter oil, anhydrous', 'Ghee (clarified butter)', { diet: 'vegetarian' }],
    [
      'Margarine, regular, 80% fat, composite, stick, without salt, with added vitamin D',
      'Margarine (stick, fortified)',
    ],
    ['Lard', 'Lard', { diet: 'omnivore' }],
    ['Fish oil, cod liver', 'Cod liver oil', { diet: 'pescatarian', target: 4.5 }],
  ]),

  ...section('snacksSweets', [
    ['Chocolate, dark, 70-85% cacao solids', 'Dark chocolate (70–85%)', { target: 28 }],
    ['Candies, milk chocolate', 'Milk chocolate', { target: 28 }],
    ['Ice creams, vanilla', 'Vanilla ice cream', { target: 66 }],
    ['Cookies, chocolate chip, commercially prepared, regular, higher fat, unenriched', 'Chocolate chip cookies'],
    ['Doughnuts, yeast-leavened, glazed, unenriched (includes honey buns)', 'Glazed doughnut', { target: 60 }],
    ['Snacks, granola bars, hard, plain', 'Granola bar', { target: 25 }],
    ['Snacks, potato chips, plain, salted', 'Potato chips', { diet: 'vegan', target: 28 }],
    ['Snacks, tortilla chips, plain, white corn, salted', 'Tortilla chips', { diet: 'vegan', target: 28 }],
    ['Snacks, pretzels, hard, plain, salted', 'Pretzels', { diet: 'vegan', target: 28 }],
    ['Crackers, saltines (includes oyster, soda, soup)', 'Saltine crackers', { diet: 'vegan', target: 15 }],
    ['Snacks, popcorn, oil-popped, microwave, regular flavor, no trans fat', 'Microwave popcorn', { diet: 'vegan', target: 28 }],
    [
      'Potatoes, french fried, all types, salt added in processing, frozen, home-prepared, oven heated',
      'French fries (oven-baked)',
      { diet: 'vegan', target: 85 },
    ],
    ['Honey', 'Honey', { target: 21 }],
    ['Syrups, maple', 'Maple syrup', { diet: 'vegan', target: 20 }],
    ['Molasses', 'Molasses', { diet: 'vegan', target: 20 }],
    ['Jams and preserves', 'Jam', { diet: 'vegan', target: 20 }],
    ['Sugars, granulated', 'Sugar', { diet: 'vegan', serving: ['1 tsp', 4.2] }],
  ]),

  ...section('drinks', [
    ['Beverages, coffee, brewed, prepared with tap water', 'Coffee (brewed)'],
    ['Beverages, tea, black, brewed, prepared with tap water', 'Black tea (brewed)'],
    ['Beverages, tea, green, brewed, regular', 'Green tea (brewed)'],
    [
      'Orange juice, chilled, includes from concentrate, with added calcium and vitamin D',
      'Orange juice (fortified)',
    ],
    ['Apple juice, canned or bottled, unsweetened, without added ascorbic acid', 'Apple juice'],
    ['Tomato juice, canned, with salt added', 'Tomato juice (canned)'],
    ['Beverages, Coconut water, ready-to-drink, unsweetened', 'Coconut water'],
    [
      'Beverages, almond milk, unsweetened, shelf stable',
      'Almond milk (unsweetened, fortified)',
    ],
    [
      'Beverages, rice milk, unsweetened',
      'Rice milk (unsweetened, fortified)',
    ],
    ['Beverages, carbonated, cola, regular', 'Cola', { target: 370 }],
  ]),

  ...section('condiments', [
    ['Soy sauce made from soy and wheat (shoyu)', 'Soy sauce', { target: 16 }],
    ['Catsup', 'Ketchup', { target: 17 }],
    ['Mustard, prepared, yellow', 'Yellow mustard', { target: 5 }],
    ['Salad dressing, mayonnaise, regular', 'Mayonnaise', { diet: 'vegetarian', target: 14 }],
    ['Sauce, salsa, ready-to-serve', 'Salsa', { target: 32 }],
    ['Sauce, barbecue', 'Barbecue sauce', { target: 34 }],
    ['Sauce, pasta, spaghetti/marinara, ready-to-serve', 'Marinara sauce', { target: 125 }],
    ['Sauce, pesto, ready-to-serve, refrigerated', 'Pesto', { diet: 'vegetarian', serving: ['1 tbsp', 16] }],
    ['Pickles, cucumber, dill or kosher dill', 'Dill pickles', { target: 35 }],
    ['Vinegar, balsamic', 'Balsamic vinegar', { target: 16 }],
  ]),

  ...section('other', [
    ['Cocoa, dry powder, unsweetened', 'Cocoa powder', { target: 5 }],
    // USDA has no amino acids for whey protein powder; dried whey is the same protein.
    [
      'Beverages, Protein powder whey based',
      'Whey protein powder',
      { diet: 'vegetarian', target: 30, aminoAcidsFrom: ['Whey, sweet, dried', 'Whey, acid, dried'] },
    ],
    ['Beverages, Protein powder soy based', 'Soy protein powder', { serving: ['1 oz', 28.4] }],
    ['Vital wheat gluten', 'Vital wheat gluten (for seitan)', { serving: ['1/4 cup', 30] }],
    ['Soup, stock, chicken, home-prepared', 'Chicken stock (homemade)', { diet: 'omnivore', target: 240 }],
  ]),
];
