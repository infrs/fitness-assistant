// Single source of truth for the nutrients the app knows about.
// Imported by the app *and* by scripts/build-foods.ts, so keep this file free of
// React Native imports and non-erasable TypeScript (enums, namespaces).

export type NutrientKey =
  | 'vitaminA'
  | 'vitaminC'
  | 'vitaminD'
  | 'vitaminE'
  | 'vitaminK'
  | 'thiamin'
  | 'riboflavin'
  | 'niacin'
  | 'pantothenicAcid'
  | 'vitaminB6'
  | 'folate'
  | 'vitaminB12'
  | 'choline'
  | 'calcium'
  | 'iron'
  | 'magnesium'
  | 'phosphorus'
  | 'potassium'
  | 'zinc'
  | 'copper'
  | 'manganese'
  | 'selenium'
  | 'fiber'
  | 'protein'
  | 'omega3';

export type NutrientKind = 'vitamin' | 'mineral' | 'other';

export type NutrientUnit = 'g' | 'mg' | 'µg';

export interface NutrientDef {
  key: NutrientKey;
  name: string;
  /** Alternative name people search for, e.g. "B1" for thiamin. */
  aka?: string;
  kind: NutrientKind;
  unit: NutrientUnit;
  /** FDA Daily Value for adults and children 4+, in `unit`. Absent when there is no official DV. */
  dv?: number;
  /** FoodData Central nutrient ids; values are summed when there is more than one. */
  fdcIds: number[];
  summary: string;
  tips: string[];
}

export const NUTRIENTS: readonly NutrientDef[] = [
  {
    key: 'vitaminA',
    name: 'Vitamin A',
    aka: 'Retinol, beta-carotene',
    kind: 'vitamin',
    unit: 'µg',
    dv: 900,
    fdcIds: [1106],
    summary: 'Supports vision, immune function and healthy skin.',
    tips: [
      'Fat-soluble: eat it with a little fat for better absorption.',
      'Orange and dark-green plants (carrots, sweet potato, leafy greens) give beta-carotene, which your body converts as needed.',
      'Liver is extremely high in vitamin A. Keep portions small, especially during pregnancy.',
    ],
  },
  {
    key: 'vitaminC',
    name: 'Vitamin C',
    aka: 'Ascorbic acid',
    kind: 'vitamin',
    unit: 'mg',
    dv: 90,
    fdcIds: [1162],
    summary: 'Antioxidant needed for collagen, wound healing and immunity.',
    tips: [
      'Heat and long storage destroy it, so raw or lightly cooked produce keeps more.',
      'Eating it with plant foods helps you absorb their iron.',
    ],
  },
  {
    key: 'vitaminD',
    name: 'Vitamin D',
    kind: 'vitamin',
    unit: 'µg',
    dv: 20,
    fdcIds: [1114],
    summary: 'Helps you absorb calcium and keeps bones and muscles strong.',
    tips: [
      'Few foods contain it naturally: mainly fatty fish, egg yolks and UV-exposed mushrooms.',
      'Sunlight on skin is a major source. If you get little sun, ask a doctor whether you need a supplement.',
    ],
  },
  {
    key: 'vitaminE',
    name: 'Vitamin E',
    kind: 'vitamin',
    unit: 'mg',
    dv: 15,
    fdcIds: [1109],
    summary: 'Antioxidant that helps protect your cells.',
    tips: ['Nuts, seeds and plant oils are the richest sources.'],
  },
  {
    key: 'vitaminK',
    name: 'Vitamin K',
    kind: 'vitamin',
    unit: 'µg',
    dv: 120,
    fdcIds: [1185],
    summary: 'Needed for blood clotting and healthy bones.',
    tips: [
      'Leafy greens are the top source; eat them with some fat.',
      'If you take a blood thinner such as warfarin, keep your vitamin K intake steady and talk to your doctor.',
    ],
  },
  {
    key: 'thiamin',
    name: 'Thiamin',
    aka: 'Vitamin B1',
    kind: 'vitamin',
    unit: 'mg',
    dv: 1.2,
    fdcIds: [1165],
    summary: 'Helps turn food into energy and supports your nerves.',
    tips: ['Whole grains, pork, legumes and seeds are good sources.'],
  },
  {
    key: 'riboflavin',
    name: 'Riboflavin',
    aka: 'Vitamin B2',
    kind: 'vitamin',
    unit: 'mg',
    dv: 1.3,
    fdcIds: [1166],
    summary: 'Helps produce energy and keeps cells healthy.',
    tips: ['Light breaks it down, which is why milk is best stored in opaque containers.'],
  },
  {
    key: 'niacin',
    name: 'Niacin',
    aka: 'Vitamin B3',
    kind: 'vitamin',
    unit: 'mg',
    dv: 16,
    fdcIds: [1167],
    summary: 'Supports energy use, skin and the nervous system.',
    tips: ['Meat, fish, poultry and peanuts are rich sources.'],
  },
  {
    key: 'pantothenicAcid',
    name: 'Pantothenic acid',
    aka: 'Vitamin B5',
    kind: 'vitamin',
    unit: 'mg',
    dv: 5,
    fdcIds: [1170],
    summary: 'Helps your body make and break down fats.',
    tips: ['Found in small amounts in almost every food, so a shortage is rare.'],
  },
  {
    key: 'vitaminB6',
    name: 'Vitamin B6',
    kind: 'vitamin',
    unit: 'mg',
    dv: 1.7,
    fdcIds: [1175],
    summary: 'Needed for protein metabolism, brain health and immunity.',
    tips: ['Fish, poultry, potatoes, chickpeas and bananas are good sources.'],
  },
  {
    key: 'folate',
    name: 'Folate',
    aka: 'Vitamin B9, folic acid',
    kind: 'vitamin',
    unit: 'µg',
    dv: 400,
    fdcIds: [1190],
    summary: 'Needed to make DNA and red blood cells; especially important before and during pregnancy.',
    tips: [
      'Leafy greens, legumes and asparagus are rich natural sources.',
      'Boiling in lots of water washes folate out, so steaming keeps more.',
    ],
  },
  {
    key: 'vitaminB12',
    name: 'Vitamin B12',
    aka: 'Cobalamin',
    kind: 'vitamin',
    unit: 'µg',
    dv: 2.4,
    fdcIds: [1178],
    summary: 'Keeps nerves and blood cells healthy.',
    tips: [
      'Found naturally only in animal foods.',
      'Vegans need fortified foods or a supplement.',
    ],
  },
  {
    key: 'choline',
    name: 'Choline',
    kind: 'vitamin',
    unit: 'mg',
    dv: 550,
    fdcIds: [1180],
    summary: 'Supports the brain, liver and muscles.',
    tips: ['Eggs, liver and fish are top sources.'],
  },
  {
    key: 'calcium',
    name: 'Calcium',
    kind: 'mineral',
    unit: 'mg',
    dv: 1300,
    fdcIds: [1087],
    summary: 'Builds bones and teeth and helps muscles and nerves work.',
    tips: [
      'Vitamin D helps you absorb it.',
      'Spinach contains calcium, but oxalates block most of it. Kale, bok choy and dairy are absorbed much better.',
    ],
  },
  {
    key: 'iron',
    name: 'Iron',
    kind: 'mineral',
    unit: 'mg',
    dv: 18,
    fdcIds: [1089],
    summary: 'Carries oxygen in your blood.',
    tips: [
      'Iron from meat and fish (heme iron) is absorbed much better than iron from plants.',
      'Vitamin C in the same meal boosts absorption of plant iron.',
      'Tea and coffee with meals reduce iron absorption; have them between meals instead.',
    ],
  },
  {
    key: 'magnesium',
    name: 'Magnesium',
    kind: 'mineral',
    unit: 'mg',
    dv: 420,
    fdcIds: [1090],
    summary: 'Involved in muscle and nerve function, blood sugar control and energy.',
    tips: ['Nuts, seeds, legumes, whole grains and leafy greens are top sources.'],
  },
  {
    key: 'phosphorus',
    name: 'Phosphorus',
    kind: 'mineral',
    unit: 'mg',
    dv: 1250,
    fdcIds: [1091],
    summary: 'Builds bones and teeth and helps store energy.',
    tips: ['Most diets get plenty from protein-rich foods.'],
  },
  {
    key: 'potassium',
    name: 'Potassium',
    kind: 'mineral',
    unit: 'mg',
    dv: 4700,
    fdcIds: [1092],
    summary: 'Balances fluids and supports healthy blood pressure and heart rhythm.',
    tips: [
      'Potatoes, beans, bananas and leafy greens are good sources.',
      'People with kidney disease may need to limit potassium. Follow your doctor’s advice.',
    ],
  },
  {
    key: 'zinc',
    name: 'Zinc',
    kind: 'mineral',
    unit: 'mg',
    dv: 11,
    fdcIds: [1095],
    summary: 'Supports immunity, wound healing, taste and smell.',
    tips: [
      'Oysters are by far the richest source.',
      'Zinc from animal foods is absorbed better. Soaking or sprouting beans and grains helps with plant sources.',
    ],
  },
  {
    key: 'copper',
    name: 'Copper',
    kind: 'mineral',
    unit: 'mg',
    dv: 0.9,
    fdcIds: [1098],
    summary: 'Helps make red blood cells and supports nerves and immunity.',
    tips: ['Shellfish, nuts, seeds and organ meats are rich sources.'],
  },
  {
    key: 'manganese',
    name: 'Manganese',
    kind: 'mineral',
    unit: 'mg',
    dv: 2.3,
    fdcIds: [1101],
    summary: 'Helps with bone formation and metabolism.',
    tips: ['Whole grains, nuts, legumes and tea are rich sources.'],
  },
  {
    key: 'selenium',
    name: 'Selenium',
    kind: 'mineral',
    unit: 'µg',
    dv: 55,
    fdcIds: [1103],
    summary: 'Supports antioxidant enzymes and thyroid function.',
    tips: ['Brazil nuts are so rich that one or two a day is plenty. Don’t overdo them.'],
  },
  {
    key: 'fiber',
    name: 'Fiber',
    kind: 'other',
    unit: 'g',
    dv: 28,
    fdcIds: [1079],
    summary: 'Supports digestion, fullness, and healthy cholesterol and blood sugar.',
    tips: [
      'Increase it gradually and drink plenty of water.',
      'Legumes, whole grains, vegetables and fruit eaten with the skin are the best sources.',
    ],
  },
  {
    key: 'protein',
    name: 'Protein',
    kind: 'other',
    unit: 'g',
    dv: 50,
    fdcIds: [1003],
    summary: 'Builds and repairs muscle and other tissues.',
    tips: ['If you eat mostly plants, mix different sources (beans, grains, nuts, soy) through the day.'],
  },
  {
    key: 'omega3',
    name: 'Omega-3 (EPA + DHA)',
    aka: 'Fish oil',
    kind: 'other',
    unit: 'g',
    fdcIds: [1278, 1272],
    summary: 'Healthy fats for the heart, brain and eyes.',
    tips: [
      'Fatty fish like salmon, sardines and mackerel are the best sources.',
      'Flax, chia and walnuts contain ALA, a plant omega-3 the body converts to EPA and DHA only in small amounts.',
    ],
  },
];

export const NUTRIENT_KEYS: readonly NutrientKey[] = NUTRIENTS.map((n) => n.key);

export const NUTRIENTS_BY_KEY = Object.fromEntries(NUTRIENTS.map((n) => [n.key, n])) as Record<
  NutrientKey,
  NutrientDef
>;
