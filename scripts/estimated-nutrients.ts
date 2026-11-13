// Amounts, per 100 g, for the nutrients USDA's SR Legacy doesn't measure: biotin, chromium,
// iodine, oxalate and phytate. They're estimates, rounded, from published tables, for foods as the
// app lists them (cooked where it says so):
// - Oxalate: the Harvard T.H. Chan School of Public Health oxalate table (2023 revision), and
//   Noonan & Savage 1999 and Siener et al. 2006 for foods it leaves out.
// - Phytate: Schlemmer et al. 2009 (Mol Nutr Food Res 53:S330) and the FAO/INFOODS phytate
//   database, scaled to cooked weight for cooked grains and legumes.
// - Iodine: the USDA, FDA and NIH Database for the Iodine Content of Common Foods (2020).
// - Biotin: NIH Office of Dietary Supplements fact sheet and Staggs et al. 2004.
// - Chromium: NIH Office of Dietary Supplements fact sheet (few foods measured).
// The first rule that matches a food's name gives each nutrient; a food no rule covers stays
// unknown for it. Animal foods, oils and sugar have no oxalate or phytate, so they get 0.

import type { FoodGroup } from '../src/data/types.ts';

export type EstimatedKey = 'oxalate' | 'phytate' | 'iodine' | 'biotin' | 'chromium';
type Amounts = Partial<Record<EstimatedKey, number>>;

/** By food name: mg of oxalate and phytate, µg of iodine, biotin and chromium, per 100 g. */
const BY_NAME: [RegExp, Amounts][] = [
  // Vegetables
  [/^Spinach \(raw\)/, { oxalate: 970, phytate: 20, iodine: 2, biotin: 0.5 }],
  [/^Spinach \(cooked\)/, { oxalate: 750, phytate: 20, iodine: 2, biotin: 0.5 }],
  [/^Swiss chard/, { oxalate: 650, phytate: 10 }],
  [/^Beet greens/, { oxalate: 610, phytate: 10 }],
  [/^Beets/, { oxalate: 90, phytate: 5 }],
  [/^Kale/, { oxalate: 5, phytate: 10 }],
  [/^Collard|^Turnip greens|^Mustard greens/, { oxalate: 10, phytate: 10 }],
  [/^Broccoli/, { oxalate: 2, phytate: 20, biotin: 0.5, chromium: 14 }],
  [/^Brussels sprouts/, { oxalate: 6, phytate: 20 }],
  [/^Cabbage|^Red cabbage|^Bok choy|^Cauliflower|^Kohlrabi/, { oxalate: 1, phytate: 10, biotin: 1.5 }],
  [/^Carrots/, { oxalate: 10, phytate: 5 }],
  [/^Sweet potato/, { oxalate: 25, phytate: 10, biotin: 2.4 }],
  [/^Potato \(baked, with skin\)/, { oxalate: 55, phytate: 30, iodine: 2, chromium: 1.3 }],
  [/^Potato \(boiled\)/, { oxalate: 20, phytate: 20, iodine: 1, chromium: 1.3 }],
  [/^French fries/, { oxalate: 45, phytate: 20 }],
  [/^Sun-dried tomatoes/, { oxalate: 40, phytate: 20 }],
  [/^Tomato paste/, { oxalate: 15, phytate: 10 }],
  [/^Tomato/, { oxalate: 5, phytate: 5 }],
  [/bell pepper|^Jalapeño/, { oxalate: 5, phytate: 5 }],
  [/^Onion|^Green onions|^Garlic \(|^Leeks/, { oxalate: 5, phytate: 5 }],
  [/^Ginger \(fresh\)/, { oxalate: 50 }],
  [/^Cucumber|lettuce|^Arugula|^Watercress|^Celery|^Radishes|^Fennel|sprouts|^Zucchini|^Spaghetti squash/, { oxalate: 3, phytate: 5 }],
  [/^Asparagus/, { oxalate: 6, phytate: 10 }],
  [/^Green peas|^Snow peas/, { oxalate: 2, phytate: 100 }],
  [/^Green beans/, { oxalate: 15, phytate: 30, chromium: 1.6 }],
  [/^Sweet corn/, { oxalate: 2, phytate: 100 }],
  [/^Butternut squash|^Pumpkin \(/, { oxalate: 5, phytate: 10 }],
  [/^Eggplant/, { oxalate: 10, phytate: 10 }],
  [/^Okra/, { oxalate: 70, phytate: 30 }],
  [/^Artichoke/, { oxalate: 6, phytate: 20 }],
  [/^Parsnips|^Turnips|^Rutabaga/, { oxalate: 10, phytate: 20 }],
  [/mushrooms/, { oxalate: 1, phytate: 5, biotin: 5 }],
  [/^Kelp/, { iodine: 1500 }],
  [/^Wakame/, { iodine: 400 }],
  [/^Spirulina/, { iodine: 30 }],
  [/^Dandelion greens/, { oxalate: 25 }],
  [/^Taro/, { oxalate: 140 }],
  [/^Yam/, { oxalate: 50 }],
  [/^Sauerkraut|^Kimchi/, { oxalate: 3, phytate: 5 }],

  // Fruit
  [/^Raspberries/, { oxalate: 40, phytate: 20 }],
  [/^Blackberries/, { oxalate: 12, phytate: 20 }],
  [/^Kiwi|^Guava/, { oxalate: 15, phytate: 10 }],
  [/^Orange|^Mandarin|^Grapefruit/, { oxalate: 10, phytate: 10, chromium: 0.9 }],
  [/^Avocado$/,{ oxalate: 10, phytate: 50, biotin: 3.6 }],
  [/^Medjool dates/, { oxalate: 30, phytate: 50 }],
  [/^Dried figs/, { oxalate: 20, phytate: 100 }],
  [/^Banana/, { oxalate: 3, phytate: 5, biotin: 0.2, chromium: 0.2 }],
  [/^Apple$/, { oxalate: 2, phytate: 5, chromium: 0.3 }],
  [/^Prunes/, { oxalate: 5, phytate: 20, iodine: 25 }],
  [/^Black olives/, { oxalate: 5, phytate: 10 }],
  [/^Plantain/, { oxalate: 10, phytate: 10 }],

  // Legumes (cooked unless named otherwise)
  [/^Navy beans|^White beans/, { oxalate: 40, phytate: 400 }],
  [/^Black beans/, { oxalate: 40, phytate: 400 }],
  [/^Kidney beans|^Pinto beans|^Refried beans|^Baked beans/, { oxalate: 15, phytate: 350 }],
  [/^Lima beans/, { oxalate: 10, phytate: 300, iodine: 8 }],
  [/^Lentils/, { oxalate: 10, phytate: 300 }],
  [/^Chickpeas/, { oxalate: 5, phytate: 300 }],
  [/^Hummus/, { oxalate: 10, phytate: 250 }],
  [/^Soybeans/, { oxalate: 28, phytate: 500, biotin: 20 }],
  [/^Edamame/, { oxalate: 25, phytate: 300 }],
  [/^Tofu/, { oxalate: 10, phytate: 500 }],
  [/^Tempeh/, { oxalate: 15, phytate: 400 }],
  [/^Natto/, { oxalate: 15, phytate: 600 }],
  [/^Miso/, { oxalate: 25, phytate: 300 }],
  [/^Soy milk/, { oxalate: 5, phytate: 60 }],
  [/^Split peas|^Black-eyed peas/, { oxalate: 3, phytate: 250 }],
  [/^Fava beans/, { oxalate: 20, phytate: 300 }],
  [/^Mung beans|^Adzuki beans/, { oxalate: 15, phytate: 250 }],

  // Nuts and seeds
  [/^Almond butter/, { oxalate: 260, phytate: 1100, biotin: 4.4 }],
  [/^Almonds/, { oxalate: 430, phytate: 1200, biotin: 4.4 }],
  [/^Cashew/, { oxalate: 175, phytate: 600 }],
  [/^Walnuts/, { oxalate: 75, phytate: 900, biotin: 19 }],
  [/^Brazil nuts/, { oxalate: 40, phytate: 1700 }],
  [/^Pistachios/, { oxalate: 50, phytate: 1000 }],
  [/^Hazelnuts/, { oxalate: 165, phytate: 700 }],
  [/^Macadamia nuts/, { oxalate: 40, phytate: 400 }],
  [/^Pecans/, { oxalate: 65, phytate: 700, biotin: 28 }],
  [/^Pine nuts/, { oxalate: 140, phytate: 900 }],
  [/^Peanut butter/, { oxalate: 40, phytate: 600, biotin: 15 }],
  [/^Peanuts/, { oxalate: 95, phytate: 900, biotin: 17 }],
  [/^Mixed nuts/, { oxalate: 140, phytate: 900 }],
  [/^Pumpkin seeds/, { oxalate: 20, phytate: 3000 }],
  [/^Sunflower seed butter/, { oxalate: 10, phytate: 1300, biotin: 7.8 }],
  [/^Sunflower seeds/, { oxalate: 10, phytate: 1500, biotin: 7.8 }],
  [/^Tahini/, { oxalate: 120, phytate: 2000 }],
  [/^Sesame seeds/, { oxalate: 150, phytate: 2500 }],
  [/^Flaxseed \(|^Flaxseed$/, { oxalate: 3, phytate: 1500 }],
  [/^Chia seeds/, { oxalate: 30, phytate: 1100 }],
  [/^Hemp seeds/, { oxalate: 5, phytate: 2000 }],
  [/^Roasted chestnuts/, { oxalate: 10, phytate: 50 }],
  [/^Dried coconut/, { oxalate: 2, phytate: 300 }],

  // Grains (cooked unless named otherwise)
  [/^Wheat bran/, { oxalate: 300, phytate: 4000 }],
  [/^Wheat germ \(|^Wheat germ$/, { oxalate: 150, phytate: 1800 }],
  [/^Oats \(dry\)/, { oxalate: 30, phytate: 900 }],
  [/^Oatmeal/, { oxalate: 5, phytate: 150, biotin: 0.1 }],
  [/^Oat bran/, { oxalate: 10, phytate: 300 }],
  [/^Toasted oat cereal/, { oxalate: 30, phytate: 700 }],
  [/^Granola bar/, { oxalate: 30, phytate: 400 }],
  [/^Granola/, { oxalate: 50, phytate: 700 }],
  [/^Brown rice/, { oxalate: 12, phytate: 300 }],
  [/^Wild rice/, { oxalate: 13, phytate: 300 }],
  [/rice \(cooked/, { oxalate: 4, phytate: 60, iodine: 1 }],
  [/^Quinoa/, { oxalate: 40, phytate: 400 }],
  [/^Bulgur/, { oxalate: 45, phytate: 300 }],
  [/^Buckwheat/, { oxalate: 80, phytate: 300 }],
  [/^Barley/, { oxalate: 8, phytate: 200 }],
  [/^Millet/, { oxalate: 17, phytate: 200 }],
  [/^Amaranth/, { oxalate: 100, phytate: 500 }],
  [/^Teff/, { oxalate: 30, phytate: 400 }],
  [/^Spelt/, { oxalate: 15, phytate: 300 }],
  [/^Couscous/, { oxalate: 10, phytate: 100 }],
  [/^Whole-wheat pasta/, { oxalate: 15, phytate: 250 }],
  [/^Pasta|^Egg noodles/, { oxalate: 8, phytate: 60 }],
  [/^Soba noodles/, { oxalate: 30, phytate: 200 }],
  [/^Rice noodles/, { oxalate: 3, phytate: 20 }],
  [/^Whole-wheat bread/, { oxalate: 20, phytate: 350, iodine: 10, chromium: 1.6 }],
  [/^Whole-wheat pita/, { oxalate: 15, phytate: 250 }],
  [/^Whole-wheat crackers/, { oxalate: 30, phytate: 500 }],
  [/^Rye bread/, { oxalate: 20, phytate: 150 }],
  [/^Sourdough/, { oxalate: 10, phytate: 30 }],
  [/^White bread|^Bagel|^Flour tortilla/, { oxalate: 10, phytate: 50, iodine: 10 }],
  [/^English muffin/, { oxalate: 10, phytate: 50, chromium: 6 }],
  [/^Corn tortilla/, { oxalate: 5, phytate: 300 }],
  [/^Grits/, { oxalate: 5, phytate: 50 }],
  [/popcorn/i, { oxalate: 10, phytate: 450 }],
  [/^Rice cakes/, { oxalate: 15, phytate: 600 }],
  [/^Saltine crackers|^Pretzels/, { oxalate: 8, phytate: 40 }],
  [/^Vital wheat gluten/, { oxalate: 20, phytate: 300 }],

  // Dairy and eggs
  [/^Chocolate milk/, { oxalate: 30, phytate: 50, iodine: 35 }],
  [/^(Whole|Skim) milk|^Milk \(2%|^Kefir|^Buttermilk/,{ oxalate: 0, phytate: 0, iodine: 35, biotin: 0.13 }],
  [/yogurt \(low fat\)|^Plain yogurt/, { oxalate: 0, phytate: 0, iodine: 65, biotin: 0.1 }],
  [/^Greek yogurt/, { oxalate: 0, phytate: 0, iodine: 50, biotin: 0.1 }],
  [/^Cheddar|^American cheese/, { oxalate: 0, phytate: 0, iodine: 50, biotin: 1.4 }],
  [/^Cottage cheese|^Ricotta|^Parmesan|^Provolone|^Gouda/, { oxalate: 0, phytate: 0, iodine: 30 }],
  [/^Mozzarella|^Feta|^Blue cheese|^Brie|^Goat cheese|^Swiss cheese|^Cream cheese/, { oxalate: 0, phytate: 0, iodine: 20 }],
  [/^Sour cream|^Heavy cream/, { oxalate: 0, phytate: 0, iodine: 15 }],
  [/^Vanilla ice cream/, { oxalate: 0, phytate: 0, iodine: 60 }],
  [/^Egg yolk/, { oxalate: 0, phytate: 0, iodine: 120, biotin: 55 }],
  [/^Egg white/, { oxalate: 0, phytate: 0, iodine: 3, biotin: 7 }],
  [/^Egg \(|^Scrambled eggs/, { oxalate: 0, phytate: 0, iodine: 55, biotin: 20 }],

  // Meat and poultry
  [/^Beef liver/, { oxalate: 0, phytate: 0, iodine: 3, biotin: 36 }],
  [/^Chicken liver/, { oxalate: 0, phytate: 0, iodine: 3, biotin: 170 }],
  [/^Deli turkey/, { oxalate: 0, phytate: 0, iodine: 40 }],
  [/^Turkey breast/, { oxalate: 0, phytate: 0, iodine: 3, chromium: 2 }],
  [/^Ground beef/, { oxalate: 0, phytate: 0, iodine: 3, biotin: 4.5, chromium: 2.4 }],
  [/^Pork chop|^Pork tenderloin/, { oxalate: 0, phytate: 0, iodine: 3, biotin: 4.5 }],
  [/^Ham|^Bacon|^Salami|^Pepperoni|^Hot dog|sausage|^Corned beef|^Beef jerky/, { oxalate: 0, phytate: 0, iodine: 10 }],

  // Seafood
  [/^Cod \(|^Haddock/, { oxalate: 0, phytate: 0, iodine: 170 }],
  [/^Pollock/, { oxalate: 0, phytate: 0, iodine: 100 }],
  [/^Oysters/, { oxalate: 0, phytate: 0, iodine: 110 }],
  [/^Mussels/, { oxalate: 0, phytate: 0, iodine: 140 }],
  [/^Lobster|^Scallops|^Caviar/, { oxalate: 0, phytate: 0, iodine: 100 }],
  [/^Clams|^Mackerel|^Anchovies|^Octopus|^Calamari/, { oxalate: 0, phytate: 0, iodine: 50 }],
  [/crab/, { oxalate: 0, phytate: 0, iodine: 30 }],
  [/^Sardines|^Herring|^Sea bass/, { oxalate: 0, phytate: 0, iodine: 30 }],
  [/^Shrimp/, { oxalate: 0, phytate: 0, iodine: 15 }],
  [/[Ss]almon/, { oxalate: 0, phytate: 0, iodine: 10, biotin: 6 }],
  [/tuna/, { oxalate: 0, phytate: 0, iodine: 8, biotin: 0.7 }],
  [/^Swordfish|^Mahi-mahi|^Halibut/, { oxalate: 0, phytate: 0, iodine: 18 }],
  [/^Rainbow trout|^Tilapia|^Catfish/, { oxalate: 0, phytate: 0, iodine: 7 }],

  // Herbs and spices: high per 100 g, but eaten by the pinch.
  [/^Turmeric/, { oxalate: 2000 }],
  [/^Cinnamon/, { oxalate: 1500 }],
  [/^Black pepper/, { oxalate: 400 }],
  [/^Cloves|^Ginger \(ground\)/, { oxalate: 700 }],
  [/^Thyme|^Oregano|^Basil \(dried\)/, { oxalate: 450 }],
  [/^Cumin|^Paprika|^Chili powder|^Cayenne|^Nutmeg|^Curry powder|^Rosemary|^Sage/, { oxalate: 250 }],
  [/^Parsley/, { oxalate: 60 }],
  [/^Basil \(fresh\)|^Cilantro|^Dill|^Mint/, { oxalate: 10 }],

  // Sweets, snacks and drinks
  [/^Cocoa powder/, { oxalate: 650, phytate: 1500 }],
  [/^Dark chocolate/, { oxalate: 150, phytate: 300 }],
  [/^Milk chocolate|^Chocolate milk/, { oxalate: 30, phytate: 50 }],
  [/^Potato chips/, { oxalate: 75, phytate: 50 }],
  [/^Tortilla chips/, { oxalate: 25, phytate: 300 }],
  [/^Chocolate chip cookies|^Glazed doughnut/, { oxalate: 10, phytate: 50 }],
  [/^Black tea/, { oxalate: 6, phytate: 0 }],
  [/^Green tea|^Coffee/, { oxalate: 1, phytate: 0 }],
  [/^Almond milk/, { oxalate: 10, phytate: 30 }],
  [/^Soy protein powder/, { oxalate: 50, phytate: 1500 }],
  [/^Whey protein powder/, { oxalate: 0, phytate: 0, iodine: 40 }],
  [/juice|^Cola|^Coconut water|^Rice milk/, { oxalate: 2, phytate: 0 }],
  [/^Marinara|^Salsa|^Ketchup|^Barbecue sauce/, { oxalate: 8, phytate: 5 }],
];

/** Groups with no oxalate or phytate at all, for the foods in them no rule names. */
const NONE_IN: FoodGroup[] = ['meat', 'poultry', 'seafood', 'dairyEggs', 'fatsOils'];
const NONE_BY_NAME = /^Honey|^Maple syrup|^Sugar|^Jam|^Mayonnaise|^Chicken stock|^Balsamic vinegar/;

/** The estimate for a food, or null where no table gives one. */
export function estimateOf(name: string, group: FoodGroup, key: EstimatedKey): number | null {
  // The tables are of single foods; a dish named after one ("Salmon sushi roll") is mostly other things.
  if (group === 'meals') return null;
  for (const [pattern, amounts] of BY_NAME) {
    if (pattern.test(name) && amounts[key] !== undefined) return amounts[key]!;
  }
  if ((key === 'oxalate' || key === 'phytate') && (NONE_IN.includes(group) || NONE_BY_NAME.test(name))) return 0;
  return null;
}

/**
 * The share of a food's fiber that's soluble, from published fiber tables (Marlett 1992 and
 * Anderson et al. 1994, and the review in Dhingra et al. 2012): about half in oats and barley,
 * a quarter to a third in beans, fruit and vegetables, a sixth in wheat and rice. The rest is
 * insoluble. Foods with no fiber get none of either.
 */
const SOLUBLE_BY_NAME: [RegExp, number][] = [
  [/^Oat|^Oats|^Oatmeal|^Toasted oat cereal|^Barley/, 0.5],
  [/^Flaxseed|^Chia seeds/, 0.3],
  [/^Wheat bran|^Wheat germ|^Whole-wheat|^Bulgur|^Couscous|^Spelt|^Popcorn|^Brown rice|^Wild rice|rice \(|^Rice/, 0.15],
  [/^Avocado$|^Orange|^Mandarin|^Grapefruit|^Apple|^Pear|^Plum|^Prunes|^Apricot|^Dried apricots|^Peach|^Nectarine|^Mango|^Banana/, 0.35],
  [/^Carrots|^Sweet potato|^Brussels sprouts|^Broccoli|^Okra|^Turnips|^Parsnips|^Psyllium/, 0.4],
];
const SOLUBLE_BY_GROUP: Partial<Record<FoodGroup, number>> = {
  legumes: 0.25,
  vegetables: 0.3,
  fruits: 0.3,
  nutsSeeds: 0.15,
  grains: 0.2,
  herbsSpices: 0.2,
  snacksSweets: 0.2,
  condiments: 0.25,
  drinks: 0.4,
  meals: 0.25,
  other: 0.25,
};

/** How much of a food's fiber is soluble, 0 to 1, or null where it isn't known. */
export function solubleShareOf(name: string, group: FoodGroup): number | null {
  if (group !== 'meals') for (const [pattern, share] of SOLUBLE_BY_NAME) if (pattern.test(name)) return share;
  return SOLUBLE_BY_GROUP[group] ?? null;
}
