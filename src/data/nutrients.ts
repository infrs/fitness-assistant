// Single source of truth for the nutrients the app knows about.
// Imported by the app *and* by scripts/build-foods.ts, so keep this file free of
// React Native imports and non-erasable TypeScript (enums, namespaces).
//
// The descriptions follow well-established science (NIH Office of Dietary Supplements fact
// sheets, the Dietary Guidelines for Americans, WHO and EFSA). Keep the wording modest:
// nutrients *support normal function*; they don't treat or cure anything.

export type NutrientKey =
  | 'protein'
  | 'carbs'
  | 'fiber'
  | 'sugars'
  | 'fat'
  | 'vitaminA'
  | 'thiamin'
  | 'riboflavin'
  | 'niacin'
  | 'pantothenicAcid'
  | 'vitaminB6'
  | 'folate'
  | 'vitaminB12'
  | 'vitaminC'
  | 'vitaminD'
  | 'vitaminE'
  | 'vitaminK'
  | 'choline'
  | 'calcium'
  | 'phosphorus'
  | 'magnesium'
  | 'potassium'
  | 'sodium'
  | 'chloride'
  | 'bicarbonate'
  | 'iron'
  | 'zinc'
  | 'copper'
  | 'manganese'
  | 'selenium'
  | 'saturatedFat'
  | 'monounsaturatedFat'
  | 'polyunsaturatedFat'
  | 'transFat'
  | 'cholesterol'
  | 'omega3Ala'
  | 'omega3'
  | 'omega6'
  | 'histidine'
  | 'isoleucine'
  | 'leucine'
  | 'lysine'
  | 'methionine'
  | 'phenylalanine'
  | 'threonine'
  | 'tryptophan'
  | 'valine'
  | 'alanine'
  | 'arginine'
  | 'asparticAcid'
  | 'cystine'
  | 'glutamicAcid'
  | 'glycine'
  | 'proline'
  | 'serine'
  | 'tyrosine'
  | 'water'
  | 'biotin'
  | 'retinol'
  | 'chromium'
  | 'fluoride'
  | 'iodine'
  | 'lycopene'
  | 'caffeine'
  | 'oxalate'
  | 'phytate'
  | 'starch'
  | 'solubleFiber'
  | 'insolubleFiber';

/** What a nutrient is. Food pages group their nutrients by this. */
export type NutrientCategory = 'macro' | 'carb' | 'fat' | 'vitamin' | 'mineral' | 'aminoAcid' | 'other';

/** Sections of the Nutrients menu, in order. */
export const NUTRIENT_SECTIONS = [
  { id: 'macro', title: 'Macronutrients', note: 'The nutrients you need in grams: your energy and building blocks.' },
  {
    id: 'carbs',
    title: 'Carbohydrates',
    note: 'What carbohydrates are made of: starch and sugars for energy, and fiber, which your gut feeds on.',
  },
  { id: 'vitamin', title: 'Vitamins', note: 'Needed in small amounts. Your body can’t make most of them.' },
  { id: 'mineral', title: 'Minerals', note: 'Build bones and blood, and keep nerves, muscles and fluids in balance.' },
  {
    id: 'essentialFat',
    title: 'Fats',
    note: 'The kinds of fat in food. Your body can’t make ALA or linoleic acid, and makes only a little EPA and DHA, so those come from food; saturated and trans fats are best kept low.',
  },
  {
    id: 'essentialAmino',
    title: 'Essential amino acids',
    note: 'The 9 protein building blocks your body can’t make, and the 2 it makes from them. Enough protein from varied foods covers them.',
  },
  {
    id: 'general',
    title: 'Water, caffeine & more',
    note: 'Water, and what drinks and plants bring besides nutrients: caffeine, and oxalate and phytate, which hold on to minerals.',
  },
  {
    id: 'keepLow',
    title: 'Keep low',
    note: 'Most people get more than enough of these, and some block other nutrients or harm in large amounts. Use the lists to spot the biggest sources.',
  },
] as const;

export type NutrientSectionId = (typeof NUTRIENT_SECTIONS)[number]['id'];

export type NutrientUnit = 'g' | 'mg' | 'µg';

export interface NutrientDef {
  key: NutrientKey;
  /** Shown everywhere. Vitamins read "Vitamin B1 (Thiamin)": the letter, then the full name. */
  name: string;
  /** A short line under the name, e.g. "The plant omega-3". */
  subtitle?: string;
  category: NutrientCategory;
  /** Where it appears in the Nutrients menu. Absent: only on food pages. */
  listed?: NutrientSectionId;
  /** Other sections it shows in as well, e.g. trans fat with the fats and with what to keep low. */
  alsoIn?: NutrientSectionId[];
  unit: NutrientUnit;
  /** FDA Daily Value for adults and children 4+, in `unit`. Absent when there is no official DV. */
  dv?: number;
  /** The Daily Value is an upper limit (e.g. sodium, saturated fat), not a target. */
  limit?: true;
  /**
   * The adult Tolerable Upper Intake Level, in `unit`: the most a day that's safe, from food and
   * supplements together. Bars mark it, and turn red at it.
   */
  ul?: number;
  /**
   * What the upper limit counts, where it's not all of the nutrient: 'supplements' for one that's
   * only about supplements and fortified foods (niacin, folate, vitamin E, magnesium), which the
   * app takes as the person's own foods, like a multivitamin; or the nutrient it's about (vitamin
   * A's is about retinol, not beta-carotene).
   */
  ulCounts?: 'supplements' | NutrientKey;
  /**
   * USDA's data doesn't have it, so its amounts are estimates from published tables (see
   * scripts/estimated-nutrients.ts), for the foods those tables cover. Says where they come from.
   */
  estimated?: string;
  /**
   * USDA's data doesn't have it, so every food's amount is worked out from what it does have (see
   * derivedNutrients.ts). Says how, for the nutrient's page.
   */
  derived?: string;
  /** Shown in the menu instead of a Daily Value when there is none, e.g. a recommended intake. */
  dailyNote?: string;
  /** FoodData Central nutrient ids; values are summed when there is more than one. */
  fdcIds: number[];
  /** Ids to use instead when a food has none of `fdcIds`, e.g. a less specific measurement. */
  fallbackIds?: number[];
  /** Multiplies the USDA value, e.g. 1000 to show amino acids in mg instead of g. */
  factor?: number;
  /** One line: why it matters. */
  summary: string;
  /** What it does in the body, in a few sentences. */
  about: string;
  /** Practical advice: what helps or blocks absorption, cooking, storage, good pairings. */
  tips: string[];
  /** Facts worth knowing: who needs more, signs of too little, safe upper limits. */
  facts: string[];
  /** Foods, drinks or supplements that lower how much of it you absorb when taken in the same meal. */
  avoidWith?: { what: string; why: string }[];
}

/** Fat-soluble vitamins need some fat in the meal to be absorbed. */
const fatFree = (why: string) => ({ what: 'Meals with no fat at all', why });

export const NUTRIENTS: readonly NutrientDef[] = [
  // ---------------------------------------------------------------------------
  // Macronutrients. Fiber and sugars follow carbohydrates, since they are part of them.

  {
    key: 'protein',
    name: 'Protein',
    category: 'macro',
    listed: 'macro',
    unit: 'g',
    dv: 50,
    fdcIds: [1003],
    summary: 'Builds and repairs muscle, skin, enzymes and hormones.',
    about:
      'Protein is made of amino acids, which your body uses to build and repair muscle, skin, hair and organs, and to make enzymes, hormones and antibodies. Your body can’t store extra protein the way it stores fat, so it needs some every day.',
    tips: [
      'Spread it over your meals instead of eating most of it at dinner. Around 20–40 g per meal is a common target for building muscle.',
      'A protein-rich meal or snack after strength training helps your muscles recover and grow.',
      'If you eat mostly plants, mix different sources (beans, lentils, grains, nuts, soy) through the day.',
    ],
    facts: [
      'The Daily Value of 50 g is a minimum. Many experts suggest 1.0–1.2 g per kg of body weight for older adults, and up to about 1.6 g per kg for people building muscle.',
      'Each gram of protein has 4 calories, the same as carbohydrates.',
    ],
  },
  {
    key: 'carbs',
    name: 'Carbohydrates',
    category: 'macro',
    listed: 'macro',
    unit: 'g',
    dv: 275,
    fdcIds: [1005],
    summary: 'Your body’s main fuel, especially for the brain and hard exercise.',
    about:
      'Carbohydrates are broken down into glucose, the fuel your brain and muscles use most readily. What you don’t use right away is stored as glycogen in your liver and muscles, ready for exercise or for the hours between meals.',
    tips: [
      'Choose whole grains, legumes, fruit and vegetables: they bring fiber, vitamins and minerals along with the energy.',
      'Eating carbs with protein, fat or fiber slows how fast they raise your blood sugar.',
      'Before long or hard exercise, a carbohydrate-rich meal helps you perform better.',
    ],
    facts: [
      'The recommended minimum of 130 g a day is based on how much glucose your brain uses.',
      'Each gram of carbohydrate has 4 calories.',
    ],
  },
  {
    key: 'fiber',
    name: 'Fiber',
    category: 'carb',
    listed: 'carbs',
    unit: 'g',
    dv: 28,
    alsoIn: ['macro'],
    fdcIds: [1079],
    summary: 'Feeds your gut bacteria and supports digestion, fullness, cholesterol and blood sugar.',
    about:
      'Fiber is the part of plant foods you can’t digest. Soluble fiber (oats, beans, apples) forms a gel that slows digestion and helps lower LDL cholesterol. Insoluble fiber (whole grains, vegetable skins) adds bulk and keeps you regular. Your gut bacteria ferment fiber into compounds that nourish the lining of your gut.',
    tips: [
      'Increase it gradually over a few weeks and drink plenty of water, to avoid bloating.',
      'Eat fruit and potatoes with the skin, and swap white bread, rice and pasta for whole-grain versions.',
      'Beans and lentils are among the richest sources: half a cup cooked gives about 6–10 g.',
    ],
    facts: [
      'In the US, over 90% of women and 97% of men don’t get the recommended amount.',
      'Diets rich in fiber are linked to a lower risk of heart disease, type 2 diabetes and colon cancer.',
    ],
  },
  {
    key: 'sugars',
    name: 'Sugars',
    category: 'carb',
    listed: 'keepLow',
    unit: 'g',
    dailyNote: 'Added: under 50 g',
    alsoIn: ['carbs'],
    fdcIds: [2000],
    summary: 'Natural and added sugars together.',
    about:
      'Sugars are the simplest carbohydrates. The sugar in whole fruit and milk comes packaged with fiber, water or protein. Added sugars (table sugar, syrups, honey) bring calories without other nutrients, and eating a lot of them is linked to weight gain, type 2 diabetes and tooth decay.',
    tips: [
      'The 50 g daily limit is for added sugars only. These numbers also count the sugar naturally in fruit and milk, which USDA doesn’t separate.',
      'Whole fruit is a better choice than juice: its fiber slows down how fast the sugar is absorbed.',
      'Check labels for added sugars: they hide in sauces, flavored yogurts, cereals and drinks.',
    ],
    facts: [
      'Sugary drinks are the biggest single source of added sugar in American diets.',
      'Honey, maple syrup and agave count as added sugars too.',
    ],
  },
  {
    key: 'fat',
    name: 'Fat',
    subtitle: 'Total fat',
    category: 'macro',
    listed: 'macro',
    unit: 'g',
    dv: 78,
    fdcIds: [1004],
    summary: 'Supplies energy and essential fats, and helps you absorb vitamins A, D, E and K.',
    about:
      'Fat is the most concentrated source of energy, and it builds every cell membrane and many hormones. You need it to absorb the fat-soluble vitamins A, D, E and K, and plant pigments such as beta-carotene. The type of fat matters more for your heart than the total amount.',
    tips: [
      'Favor unsaturated fats from olive oil, nuts, seeds, avocado and fish over saturated fats from butter, fatty meat and coconut oil.',
      'Add a little fat, like olive oil or nuts, to salads and vegetables: it helps you absorb their vitamins.',
    ],
    facts: [
      'Each gram of fat has 9 calories, more than twice as much as protein or carbohydrates.',
      'Very low-fat diets can make it hard to get enough vitamin E and essential fats.',
    ],
  },

  {
    key: 'water',
    name: 'Water',
    category: 'other',
    listed: 'general',
    unit: 'g',
    dailyNote: 'About 2.7 L a day for women and 3.7 L for men, from drinks and food together',
    fdcIds: [1051],
    summary: 'More than half of your body. Food gives about a fifth of the water you need.',
    about:
      'Water carries nutrients to your cells and waste away, cushions your joints, and keeps you cool through sweat. You lose some all day through breath, sweat and urine, so it has to be topped up. Fruit, vegetables, soups and dairy are mostly water and count toward it.',
    tips: [
      'Drink more on hot days and when you exercise: about 0.5 to 1 L for each hour of hard training.',
      'Pale yellow urine is a simple sign you’re drinking enough.',
      'Cucumber, lettuce, watermelon, tomatoes and oranges are over 90% water.',
    ],
    facts: [
      'Food gives about 20% of the water most people take in; drinks give the rest.',
      'Feeling thirsty, tired or having a headache can be early signs of too little water.',
      'Drinking very large amounts quickly can dilute the sodium in your blood, which is dangerous. It mostly happens in long endurance events.',
    ],
  },

  {
    key: 'starch',
    name: 'Starch',
    subtitle: 'Long chains of glucose',
    category: 'carb',
    listed: 'carbs',
    unit: 'g',
    dailyNote: 'No set amount: it’s most of the carbohydrate in grains, potatoes and beans',
    fdcIds: [1009],
    summary: 'The main carbohydrate in grains, potatoes, beans and bananas, and a steady source of energy.',
    about:
      'Starch is how plants store energy: long chains of glucose that your gut breaks back down into glucose. Whole grains, beans and potatoes with their skins bring it with fiber, so it’s absorbed more slowly than sugar. Some starch, called resistant starch, escapes digestion and feeds your gut bacteria like fiber does.',
    tips: [
      'Cooked and cooled rice, potatoes and pasta have more resistant starch, which raises blood sugar less.',
      'Before and after training, starchy foods refill the glycogen your muscles burn.',
    ],
    facts: [
      'USDA measures starch for only some foods; for the others the app works it out as the carbohydrates minus the sugars and fiber.',
    ],
  },
  {
    key: 'solubleFiber',
    name: 'Soluble fiber',
    subtitle: 'The kind that forms a gel',
    category: 'carb',
    listed: 'carbs',
    unit: 'g',
    dailyNote: 'No set amount. About 5–10 g a day helps lower LDL cholesterol',
    fdcIds: [],
    estimated: 'published fiber tables (Marlett and others), as a share of each food’s total fiber',
    summary: 'Fiber that dissolves into a gel, slowing digestion and lowering cholesterol.',
    about:
      'Soluble fiber soaks up water in your gut and turns into a gel. It slows how fast sugar reaches your blood, keeps you full longer, and carries cholesterol-rich bile out, which lowers LDL cholesterol. Your gut bacteria ferment it into compounds that feed the cells of your colon.',
    tips: ['Oats, barley, beans, lentils, apples, citrus and flaxseed are rich in it.'],
    facts: ['The beta-glucan in oats and barley is the soluble fiber behind their heart-health claims: about 3 g a day lowers cholesterol.'],
  },
  {
    key: 'insolubleFiber',
    name: 'Insoluble fiber',
    subtitle: 'The kind that adds bulk',
    category: 'carb',
    listed: 'carbs',
    unit: 'g',
    dailyNote: 'No set amount: most fiber is this kind',
    fdcIds: [],
    estimated: 'published fiber tables (Marlett and others), as a share of each food’s total fiber',
    summary: 'Fiber that doesn’t dissolve. It adds bulk and keeps things moving through your gut.',
    about:
      'Insoluble fiber passes through your gut mostly whole, holding water and adding bulk, so food moves along and you stay regular. It’s in wheat bran, whole grains, nuts, seeds and the skins of fruit and vegetables.',
    tips: ['Drink enough water as you eat more fiber, or it can make you constipated.'],
    facts: ['Most foods have both kinds; about two thirds to three quarters of the fiber in a typical diet is insoluble.'],
  },

  // ---------------------------------------------------------------------------
  // Vitamins

  {
    key: 'vitaminA',
    name: 'Vitamin A (All forms)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'µg',
    dv: 900,
    ul: 3000,
    ulCounts: 'retinol',
    fdcIds: [1106],
    summary: 'Needed for seeing in dim light, a strong immune system and healthy skin.',
    about:
      'Vitamin A forms the light-sensitive pigment in your eyes that lets you see in dim light. It also keeps the surfaces of your eyes, airways and gut healthy, so they can keep germs out. Animal foods contain ready-made vitamin A (retinol); orange and dark-green plants contain beta-carotene, which your body turns into vitamin A as needed.',
    tips: [
      'It’s fat-soluble: eat it with a little fat for better absorption.',
      'Cooking and chopping carrots, sweet potatoes and greens releases more of their beta-carotene.',
      'Liver is extremely high in vitamin A. Keep portions small, especially during pregnancy, when too much can harm the baby.',
    ],
    facts: [
      'Trouble seeing at night is an early sign of too little. Worldwide, vitamin A deficiency is a leading cause of preventable blindness in children.',
      'Beta-carotene from food can’t cause a vitamin A overdose, because your body converts only what it needs. Eating lots of it can tint your skin slightly orange, which is harmless.',
    ],
    avoidWith: [
      fatFree(
        'Vitamin A and beta-carotene dissolve in fat. A little oil, nuts or avocado in the meal helps you absorb much more of them.',
      ),
    ],
  },
  {
    key: 'retinol',
    name: 'Retinol (Preformed vitamin A)',
    subtitle: 'The ready-made vitamin A in animal foods',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'µg',
    dv: 3000,
    limit: true,
    ul: 3000,
    dailyNote: 'Stay under 3,000 µg a day (the adult upper limit)',
    alsoIn: ['keepLow'],
    fdcIds: [1105],
    summary: 'The form of vitamin A that can build up to harmful levels. Liver is by far the richest source.',
    about:
      'Retinol is vitamin A as animal foods and supplements carry it, ready for your body to use. Unlike beta-carotene from plants, your body can’t slow down how much it takes in, so too much builds up in the liver. It counts toward your vitamin A, and it’s the part the upper limit is about.',
    tips: [
      'A single serving of beef or chicken liver can pass the daily upper limit. Once a week is plenty.',
      'If you take a multivitamin, check how much of its vitamin A is retinol (or retinyl) and how much is beta-carotene.',
    ],
    facts: [
      'The adult upper limit is 3,000 µg a day. Too much over time can harm the liver and bones and cause headaches and blurred vision.',
      'During pregnancy, too much retinol can harm the baby, so liver and high-dose supplements are best avoided.',
      'Beta-carotene from plants has no upper limit from food.',
    ],
  },
  {
    key: 'thiamin',
    name: 'Vitamin B1 (Thiamin)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'mg',
    dv: 1.2,
    fdcIds: [1165],
    summary: 'Helps turn carbohydrates into energy and keeps nerves working.',
    about:
      'Thiamin helps the enzymes that turn carbohydrates into energy. That matters most for your brain and nerves, which run mainly on glucose, and for your heart and muscles.',
    tips: [
      'Whole grains, pork, legumes, seeds and enriched bread or pasta are good sources.',
      'It dissolves in water and is damaged by long cooking, so steaming keeps more than boiling.',
      'Heavy drinking blocks thiamin absorption, so people who drink a lot often run low.',
    ],
    facts: [
      'Your body stores only a few weeks’ worth, so you need it regularly.',
      'Beriberi, the thiamin deficiency disease, spread in parts of Asia when polished white rice replaced brown rice.',
    ],
    avoidWith: [
      { what: 'Tea and coffee', why: 'Compounds in them change thiamin into a form your body can’t use.' },
      {
        what: 'Raw fish and shellfish',
        why: 'They contain thiaminase, an enzyme that breaks thiamin down. Cooking destroys the enzyme.',
      },
      { what: 'Alcohol', why: 'It blocks thiamin from being absorbed and stored.' },
    ],
  },
  {
    key: 'riboflavin',
    name: 'Vitamin B2 (Riboflavin)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'mg',
    dv: 1.3,
    fdcIds: [1166],
    summary: 'Helps produce energy and keeps skin, eyes and cells healthy.',
    about:
      'Riboflavin is part of two coenzymes that help turn food into energy. It also helps your body use other B vitamins, such as vitamin B6 and folate, and protects cells from damage.',
    tips: [
      'Milk, yogurt, eggs, meat, mushrooms and almonds are good sources.',
      'Light breaks it down, which is why milk is best stored in opaque containers.',
    ],
    facts: ['Extra riboflavin turns urine bright yellow. It’s harmless.'],
  },
  {
    key: 'niacin',
    name: 'Vitamin B3 (Niacin)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'mg',
    dv: 16,
    ul: 35,
    ulCounts: 'supplements',
    fdcIds: [1167],
    summary: 'Supports energy use, skin, digestion and the nervous system.',
    about:
      'Niacin is part of NAD, a coenzyme used by more than 400 enzymes: for turning food into energy, making fats and cholesterol, and repairing DNA.',
    tips: [
      'Meat, fish, poultry, peanuts and enriched grains are rich sources.',
      'Your body can also make niacin from tryptophan, an amino acid in protein-rich foods.',
    ],
    facts: [
      'Pellagra, a deficiency that causes rashes, diarrhea and confusion, was common where corn was the staple, because the niacin in corn is hard to absorb. Soaking corn in lime water, as in making tortillas, releases it.',
      'High-dose niacin supplements can cause skin flushing and liver problems. Don’t take them without medical advice.',
    ],
  },
  {
    key: 'pantothenicAcid',
    name: 'Vitamin B5 (Pantothenic acid)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'mg',
    dv: 5,
    fdcIds: [1170],
    summary: 'Helps your body make and break down fats and produce energy.',
    about:
      'Pantothenic acid is part of coenzyme A, which your body needs to make and burn fats, build cholesterol and hormones, and get energy from food.',
    tips: [
      'Found in almost every food; liver, mushrooms, fish, eggs, avocado and whole grains are richest.',
      'Processing, canning and freezing reduce it, so fresh, whole foods keep more.',
    ],
    facts: [
      'Its name comes from the Greek "pantothen", meaning "from everywhere".',
      'Because it’s in so many foods, a real shortage is very rare.',
    ],
  },
  {
    key: 'biotin',
    name: 'Vitamin B7 (Biotin)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'µg',
    dv: 30,
    fdcIds: [],
    estimated: 'NIH Office of Dietary Supplements tables and published food analyses',
    summary: 'Helps turn fat, carbs and protein into energy, and supports hair, skin and nails.',
    about:
      'Biotin helps the enzymes that break down fat, carbohydrates and protein for energy, and the ones that build fatty acids. Your gut bacteria make some too, so a true shortage is rare.',
    tips: [
      'Eggs, liver, salmon, seeds and nuts are good sources.',
      'Raw egg white holds a protein (avidin) that locks biotin away; cooking the egg breaks it down.',
    ],
    facts: [
      'High-dose biotin supplements can throw off some blood tests, including thyroid and heart tests. Tell your doctor if you take them.',
      'There’s no upper limit: extra biotin leaves in urine.',
    ],
  },
  {
    key: 'vitaminB6',
    name: 'Vitamin B6 (Pyridoxine)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'mg',
    dv: 1.7,
    ul: 100,
    fdcIds: [1175],
    summary: 'Needed to use protein, make brain messengers and keep immunity strong.',
    about:
      'Vitamin B6 helps more than 100 enzymes, most of them involved in using protein. It’s needed to make brain messengers such as serotonin and dopamine, to form hemoglobin for your red blood cells, and to keep your immune system working.',
    tips: [
      'Fish, poultry, potatoes, chickpeas and bananas are good sources.',
      'It’s water-soluble and partly lost in cooking water, so steam or roast when you can.',
    ],
    facts: [
      'Older adults, and people with kidney disease or who drink heavily, are more likely to run low.',
      'Taking more than 100 mg a day from supplements for a long time can damage nerves. Amounts in food are safe.',
    ],
  },
  {
    key: 'folate',
    name: 'Vitamin B9 (Folate)',
    subtitle: 'Folic acid in supplements and fortified foods',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'µg',
    dv: 400,
    ul: 1000,
    ulCounts: 'supplements',
    fdcIds: [1190],
    summary: 'Needed to make DNA and red blood cells; especially important before and during pregnancy.',
    about:
      'Folate helps make and repair DNA, so it’s vital for cells that divide quickly, such as red blood cells and a growing baby’s cells. Getting enough before and in early pregnancy greatly lowers the risk of neural tube defects such as spina bifida.',
    tips: [
      'Leafy greens, legumes, asparagus and avocado are rich natural sources.',
      'Boiling in lots of water washes folate out, so steaming or microwaving keeps more.',
      'Anyone who could become pregnant is advised to take 400 µg of folic acid a day, on top of folate from food.',
    ],
    facts: [
      'Its name comes from the Latin "folium", leaf, because it was first found in spinach leaves.',
      'Folic acid, the form in supplements and fortified foods, is absorbed better than the folate in food. Amounts here are adjusted for that.',
    ],
    avoidWith: [{ what: 'Alcohol', why: 'It lowers how much folate you absorb and makes your body lose more of it.' }],
  },
  {
    key: 'vitaminB12',
    name: 'Vitamin B12 (Cobalamin)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'µg',
    dv: 2.4,
    fdcIds: [1178],
    summary: 'Keeps nerves and red blood cells healthy and helps make DNA.',
    about:
      'Vitamin B12 keeps nerve cells and their protective coating healthy, and works with folate to make red blood cells and DNA. A shortage causes tiredness and anemia, and tingling or numbness that can become permanent if it isn’t treated.',
    tips: [
      'It’s found naturally only in animal foods: meat, fish, eggs and dairy. Vegans need fortified foods or a supplement.',
      'Absorption drops with age and with some medicines, such as metformin and stomach acid reducers. Adults over 50 are advised to get most of it from fortified foods or supplements.',
    ],
    facts: [
      'Your liver stores several years’ worth, so a shortage can take years to show.',
      'Only bacteria can make B12. Animals get it from bacteria in their gut or their food.',
    ],
  },
  {
    key: 'vitaminC',
    name: 'Vitamin C (Ascorbic acid)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'mg',
    dv: 90,
    fdcIds: [1162],
    summary: 'Needed for collagen, wound healing and immunity, and boosts iron absorption.',
    about:
      'Vitamin C is needed to make collagen, the protein that holds together skin, blood vessels, bones and gums, so it’s essential for healing wounds. It’s also an antioxidant, supports your immune system, and greatly increases how much iron you absorb from plant foods.',
    tips: [
      'Heat, air and long storage destroy it, so raw or lightly cooked fruit and vegetables keep the most.',
      'Eat it in the same meal as plant sources of iron (beans, lentils, spinach, fortified cereal) to absorb more of their iron.',
      'Bell peppers, kiwi, citrus, strawberries and broccoli are rich everyday sources.',
    ],
    facts: [
      'Humans are one of the few animals that can’t make vitamin C, along with guinea pigs and some primates, bats and birds.',
      'Scurvy, the deficiency disease, killed many sailors until citrus was found to prevent it in the 1700s.',
      'Smokers need about 35 mg more a day, because smoking uses it up.',
    ],
  },
  {
    key: 'vitaminD',
    name: 'Vitamin D (Calciferol)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'µg',
    dv: 20,
    ul: 100,
    fdcIds: [1114],
    summary: 'Helps you absorb calcium and keeps bones and muscles strong.',
    about:
      'Vitamin D lets your gut absorb calcium and phosphorus, so it’s essential for strong bones and teeth. It also supports your muscles and immune system. Your skin makes it from sunlight, which is why it’s called the sunshine vitamin.',
    tips: [
      'Few foods contain it naturally: mainly fatty fish, egg yolks and mushrooms exposed to UV light.',
      'It’s fat-soluble, so take supplements with a meal that has some fat.',
      'If you get little sun, have darker skin, or live far from the equator, ask a doctor whether you need a supplement.',
    ],
    facts: [
      'Far from the equator, the winter sun is too low for your skin to make much vitamin D.',
      'Mushrooms make vitamin D in UV light, much like your skin does.',
      'Too much from supplements can raise calcium to harmful levels. The upper limit for adults is 100 µg (4,000 IU) a day.',
    ],
    avoidWith: [
      fatFree('Vitamin D is absorbed along with fat, so foods and supplements work best in a meal that has some.'),
    ],
  },
  {
    key: 'vitaminE',
    name: 'Vitamin E (Tocopherol)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'mg',
    dv: 15,
    ul: 1000,
    ulCounts: 'supplements',
    fdcIds: [1109],
    summary: 'An antioxidant that protects your cells from damage.',
    about:
      'Vitamin E is a fat-soluble antioxidant that protects cell membranes from damage by free radicals. It also supports your immune system and helps blood vessels widen.',
    tips: [
      'Nuts, seeds and plant oils are the richest sources. A handful of sunflower seeds or almonds covers a large part of your day.',
      'Eat it with meals that contain some fat so you absorb it.',
      'Store oils, nuts and seeds away from heat and light, which break vitamin E down.',
    ],
    facts: [
      'A real shortage is rare and usually comes from conditions that block fat absorption.',
      'High-dose supplements can raise the risk of bleeding, especially with blood thinners.',
    ],
    avoidWith: [fatFree('Vitamin E dissolves in fat, and without any in the meal very little of it is absorbed.')],
  },
  {
    key: 'vitaminK',
    name: 'Vitamin K (Phylloquinone)',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'µg',
    dv: 120,
    fdcIds: [1185],
    summary: 'Needed for blood clotting and healthy bones.',
    about:
      'Vitamin K switches on the proteins that make your blood clot when you’re cut, and others that help bind calcium into your bones.',
    tips: [
      'Leafy greens are the top source. Eat them with some fat to absorb it.',
      'If you take a blood thinner such as warfarin, keep your vitamin K intake steady from day to day and talk to your doctor before changing your diet.',
    ],
    facts: [
      'Newborns get a vitamin K shot at birth, because they’re born with very little.',
      'The "K" comes from "Koagulation", German for clotting.',
      'Bacteria in fermented foods such as natto and cheese make another form, vitamin K2.',
    ],
    avoidWith: [
      fatFree('The vitamin K in leafy greens is absorbed far better with a little oil or other fat.'),
      {
        what: 'High-dose vitamin E supplements',
        why: 'Large doses work against vitamin K and can raise the risk of bleeding.',
      },
    ],
  },
  {
    key: 'choline',
    name: 'Choline',
    subtitle: 'Grouped with the B vitamins',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'mg',
    dv: 550,
    ul: 3500,
    fdcIds: [1180],
    summary: 'Supports the brain, liver and muscles.',
    about:
      'Choline is used to build cell membranes and to make acetylcholine, a messenger for memory, mood and muscle control. It also helps your liver move fat out, which keeps fat from building up there.',
    tips: [
      'Eggs, liver, fish, chicken and soybeans are top sources. One egg gives about a quarter of the Daily Value.',
      'Needs rise during pregnancy and breastfeeding, and many prenatal vitamins contain little or none.',
    ],
    facts: [
      'Your body makes some choline, but not enough, so you need it from food too.',
      'It was only recognized as an essential nutrient in 1998.',
    ],
  },

  // ---------------------------------------------------------------------------
  // Minerals: the ones you need more of first, then the trace minerals

  {
    key: 'calcium',
    name: 'Calcium',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dv: 1300,
    ul: 2500,
    fdcIds: [1087],
    summary: 'Builds bones and teeth and helps muscles, nerves and the heart work.',
    about:
      'About 99% of your body’s calcium is in your bones and teeth. The rest helps muscles contract, nerves send signals, blood clot and your heart beat. If you don’t eat enough, your body takes calcium from your bones.',
    tips: [
      'Vitamin D helps you absorb it.',
      'You absorb calcium best in amounts of 500 mg or less at a time, so spread it over the day.',
      'Spinach contains calcium, but oxalates block most of it. Kale, bok choy, broccoli and dairy are absorbed much better.',
      'Calcium blocks some iron absorption, so take calcium supplements away from iron-rich meals.',
    ],
    facts: [
      'Bone mass peaks around age 30. Calcium and exercise when you’re young help protect against osteoporosis later.',
      'Calcium-set tofu and canned sardines with their bones are rich non-dairy sources.',
    ],
    avoidWith: [
      {
        what: 'Wheat bran',
        why: 'Pure wheat bran is the only food known to lower the calcium you absorb from other foods eaten with it. Bran in bread matters much less.',
      },
      {
        what: 'Spinach, rhubarb and beet greens',
        why: 'Their oxalates lock up calcium, mostly their own, so don’t count on them for calcium.',
      },
      {
        what: 'Lots of coffee',
        why: 'Caffeine slightly lowers how much calcium you absorb. A cup or two a day makes little difference.',
      },
    ],
  },
  {
    key: 'phosphorus',
    name: 'Phosphorus',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dv: 1250,
    ul: 4000,
    fdcIds: [1091],
    summary: 'Builds bones and teeth and helps store and use energy.',
    about:
      'Phosphorus pairs with calcium to form bone mineral. It’s also part of ATP, the molecule your cells use to store and spend energy, and of DNA and every cell membrane.',
    tips: [
      'Most diets get plenty from protein-rich foods such as meat, fish, dairy, nuts and legumes.',
      'In seeds, grains and beans much of it is locked in phytate, which you absorb less of. Soaking, sprouting and leavening release more.',
    ],
    facts: [
      'Phosphate additives in processed foods and colas are absorbed almost completely.',
      'People with kidney disease may need to limit phosphorus. Follow your doctor’s advice.',
    ],
  },
  {
    key: 'magnesium',
    name: 'Magnesium',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dv: 420,
    ul: 350,
    ulCounts: 'supplements',
    fdcIds: [1090],
    summary: 'Involved in muscles, nerves, blood sugar, blood pressure and energy.',
    about:
      'Magnesium helps more than 300 enzymes, including ones that make energy, build protein, and control blood sugar and blood pressure. It keeps your heart rhythm steady and helps muscles relax after they contract.',
    tips: [
      'Nuts, seeds, legumes, whole grains and leafy greens are top sources. Pumpkin and hemp seeds are among the richest.',
      'Refining grains removes most of their magnesium, so choose whole grains.',
    ],
    facts: [
      'Many people get less than recommended from food.',
      'High-dose supplements can cause diarrhea. The upper limit from supplements is 350 mg a day; food doesn’t count toward it.',
    ],
    avoidWith: [
      {
        what: 'High-dose zinc supplements',
        why: 'Very large doses of zinc, well above 100 mg a day, get in the way of magnesium absorption.',
      },
    ],
  },
  {
    key: 'potassium',
    name: 'Potassium',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dv: 4700,
    fdcIds: [1092],
    summary: 'Balances fluids and supports healthy blood pressure and heart rhythm.',
    about:
      'Potassium works with sodium to balance the fluids in your body and keep nerves and muscles, including your heart, working. Getting more potassium helps lower blood pressure, especially if you eat a lot of salt.',
    tips: [
      'Potatoes, beans, lentils, leafy greens, bananas and dried apricots are good sources.',
      'Boiling vegetables leaches potassium into the water; steaming, baking or using the cooking water keeps it.',
      'People with kidney disease, or on some blood pressure medicines, may need to limit potassium. Follow your doctor’s advice.',
    ],
    facts: [
      'A baked potato with its skin has about twice the potassium of a banana.',
      'Most adults get far less than the 4,700 mg Daily Value.',
    ],
  },
  {
    key: 'sodium',
    name: 'Sodium',
  
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dv: 2300,
    limit: true,
    alsoIn: ['keepLow'],
    fdcIds: [1093],
    summary: 'Balances fluids and helps nerves and muscles work. Most people eat far more than they need.',
    about:
      'Sodium helps control the balance of fluids in your body and lets nerves and muscles work. Your body needs only a little, but most people eat far more, which raises blood pressure and with it the risk of heart disease and stroke.',
    tips: [
      'One teaspoon of salt has about 2,300 mg of sodium, the whole daily limit.',
      'Season with herbs, spices, garlic, lemon or vinegar instead of salt. Your taste buds get used to less salt within a few weeks.',
      'Rinsing canned beans and vegetables washes away some of their sodium.',
    ],
    facts: [
      'More than 70% of the sodium Americans eat comes from packaged and restaurant food, not the salt shaker: bread, cured meats, cheese, soups, sauces and snacks.',
      'Sea salt and kosher salt have about the same sodium as table salt, gram for gram.',
    ],
  },
  {
    key: 'chloride',
    name: 'Chloride',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dv: 2300,
    fdcIds: [],
    derived:
      'USDA doesn’t measure it, so each food’s amount is worked out from its sodium: nearly all the chloride in food comes with sodium, as salt. Foods with chloride of their own, such as tomatoes, celery and olives, may have a little more.',
    summary: 'Balances fluids with sodium and potassium, and makes stomach acid.',
    about:
      'Chloride is the other half of salt (sodium chloride). It works with sodium and potassium to keep the right amount of fluid in and around your cells and to carry nerve signals, and your stomach uses it to make the acid that digests food and kills germs.',
    tips: [
      'Nearly all of it comes from salt, so getting enough sodium means getting enough chloride.',
      'Tomatoes, celery, lettuce, olives, rye and seaweed have some of their own.',
    ],
    facts: [
      'A shortage is very rare. It can follow a lot of vomiting, diarrhea or heavy sweating.',
      'The adult upper limit is 3,600 mg a day. Too much comes with too much salt, so keeping sodium down keeps chloride down too.',
    ],
  },
  {
    key: 'bicarbonate',
    name: 'Bicarbonate',
    subtitle: 'The base your body makes from food',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dailyNote: 'No set amount: your kidneys and lungs keep it in balance',
    fdcIds: [],
    derived:
      'Food holds almost no bicarbonate as such, so each food’s amount is the bicarbonate your body makes from it, worked out from its protein, phosphorus, potassium, magnesium and calcium (the PRAL method of Remer and Manz, 1995). Foods that leave acid instead show none.',
    summary: 'Keeps your blood from turning too acidic. Fruit and vegetables give your body the most.',
    about:
      'Bicarbonate is the base that holds your blood’s acidity in a narrow, healthy range. Your kidneys make most of it, but food adds to it: the potassium, magnesium and calcium in fruit and vegetables come with acids your body turns into bicarbonate, while the protein and phosphorus in meat, cheese and grains leave acid for it to neutralize.',
    tips: [
      'Fruit, vegetables, potatoes and beans give the most. Raisins, spinach and bananas are among the richest.',
      'Meat, fish, eggs, cheese and grains show none: they leave acid instead. Plenty of vegetables alongside them balances it.',
      'Baking soda is sodium bicarbonate, so food baked with it, and some mineral waters, have some of their own.',
    ],
    facts: [
      'There’s no daily need from food, so there’s no target here, only how much base each food leaves.',
      'A day of mostly meat and grains leaves acid for your kidneys to clear; a day with plenty of plants leaves base instead.',
    ],
  },
  {
    key: 'iron',
    name: 'Iron',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dv: 18,
    ul: 45,
    fdcIds: [1089],
    summary: 'Carries oxygen in your blood and muscles.',
    about:
      'Iron is the core of hemoglobin, which carries oxygen in your blood, and of myoglobin, which holds it in your muscles. Too little causes anemia, with tiredness, weakness, feeling cold and trouble concentrating. It’s the most common nutrient deficiency in the world.',
    tips: [
      'Iron from meat, fish and poultry (heme iron) is absorbed much better than iron from plants.',
      'Eat vitamin C (citrus, bell peppers, tomatoes, strawberries) or a little meat or fish in the same meal to absorb much more of the iron in plant foods.',
      'Acidic foods help too: lemon juice or tomato sauce with beans and greens. Cooking acidic food in a cast-iron pan even adds iron to it.',
      'Tea, coffee and calcium block iron absorption, so have them between meals rather than with them.',
      'Soaking, sprouting and fermenting beans and grains lowers the phytates that block iron.',
    ],
    facts: [
      'Women who have periods need more than twice as much as men: 18 mg a day versus 8 mg.',
      'Too much iron is harmful. Don’t take iron supplements unless a blood test shows you need them.',
      'Iron supplements are a common cause of poisoning in young children. Keep them out of reach.',
    ],
    avoidWith: [
      {
        what: 'Tea and coffee',
        why: 'Their polyphenols can cut the iron you absorb from a meal by half or more. Have them at least an hour before or after.',
      },
      {
        what: 'Milk, cheese and calcium supplements',
        why: 'Calcium blocks both plant and animal iron when eaten at the same time.',
      },
      {
        what: 'Bran and unsoaked beans or grains',
        why: 'Their phytates bind iron. Soaking, sprouting and fermenting free more of it.',
      },
    ],
  },
  {
    key: 'zinc',
    name: 'Zinc',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dv: 11,
    ul: 40,
    fdcIds: [1095],
    summary: 'Supports immunity, wound healing, growth, taste and smell.',
    about:
      'Zinc is needed by hundreds of enzymes. It helps your immune system fight infections, heals wounds, supports growth during childhood and pregnancy, and is needed for normal taste and smell.',
    tips: [
      'Oysters are by far the richest source; red meat, crab, beans, seeds and nuts also help.',
      'Zinc from animal foods is absorbed better. Soaking, sprouting or fermenting beans and grains (as in sourdough bread) helps with plant sources.',
    ],
    facts: [
      'Your body has no special zinc store, so you need some every day.',
      'Getting more than 40 mg a day for a long time, usually from supplements, can cause copper deficiency.',
    ],
    avoidWith: [
      {
        what: 'Bran and unsoaked beans or grains',
        why: 'Their phytates bind zinc. Soaking, sprouting and sourdough fermenting free more of it.',
      },
      { what: 'Iron supplements', why: 'Large doses of iron taken at the same time compete with zinc to be absorbed.' },
    ],
  },
  {
    key: 'copper',
    name: 'Copper',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dv: 0.9,
    ul: 10,
    fdcIds: [1098],
    summary: 'Helps make red blood cells and supports nerves, immunity and energy.',
    about:
      'Copper helps your body use iron to make red blood cells. It’s also needed to produce energy, build connective tissue and blood vessels, and keep your nervous and immune systems working.',
    tips: [
      'Shellfish, nuts, seeds, organ meats, whole grains and dark chocolate are rich sources.',
      'High-dose zinc supplements block copper absorption.',
    ],
    facts: ['Liver is so rich in copper that one serving covers several days’ needs.'],
    avoidWith: [
      {
        what: 'High-dose zinc supplements',
        why: 'Zinc makes your gut hold on to copper, so less of it reaches your blood.',
      },
    ],
  },
  {
    key: 'manganese',
    name: 'Manganese',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dv: 2.3,
    ul: 11,
    fdcIds: [1101],
    summary: 'Helps with bone formation, metabolism and antioxidant defenses.',
    about:
      'Manganese is part of enzymes that build bone and cartilage, process carbohydrates, amino acids and cholesterol, and protect your cells from damage.',
    tips: ['Whole grains, nuts, legumes, tea and mussels are rich sources.'],
    facts: ['A shortage from food is very rare.', 'For many people, tea is one of the main sources.'],
    avoidWith: [
      {
        what: 'Iron supplements',
        why: 'Iron and manganese use the same way into your body, so a lot of iron means less manganese.',
      },
    ],
  },
  {
    key: 'selenium',
    name: 'Selenium',
    category: 'mineral',
    listed: 'mineral',
    unit: 'µg',
    dv: 55,
    ul: 400,
    fdcIds: [1103],
    summary: 'Supports antioxidant enzymes, the thyroid and immunity.',
    about:
      'Selenium is part of enzymes that protect cells from damage and that make and activate thyroid hormones. It also supports your immune system.',
    tips: [
      'Brazil nuts are so rich that one or two a day is plenty. Don’t overdo them.',
      'Seafood, meat, eggs and whole grains are reliable everyday sources.',
    ],
    facts: [
      'How much selenium plant foods contain depends on the soil they grew in, which varies a lot between regions.',
      'Getting more than the 400 µg upper limit for a long time can make hair and nails brittle and give your breath a garlic smell.',
    ],
  },

  {
    key: 'iodine',
    name: 'Iodine',
    category: 'mineral',
    listed: 'mineral',
    unit: 'µg',
    dv: 150,
    ul: 1100,
    fdcIds: [],
    estimated: 'the USDA, FDA and NIH iodine database (2020) and published food analyses',
    summary: 'Needed to make thyroid hormones, which set how fast your body uses energy.',
    about:
      'Your thyroid gland uses iodine to make the hormones that control your metabolism, and that a baby’s brain and bones need to grow. How much a food has depends a lot on the soil, the sea and the animal feed it came from.',
    tips: [
      'Fish, seaweed, dairy and eggs are the main sources, and iodized salt if you use it.',
      'Sea salt, kosher salt and most salt in packaged food aren’t iodized.',
      'Seaweed, kelp especially, can have very large amounts: a little goes a long way.',
    ],
    facts: [
      'The adult upper limit is 1,100 µg a day. Too much, like too little, can upset the thyroid.',
      'Pregnancy and breastfeeding raise the need to 220–290 µg a day.',
    ],
  },
  {
    key: 'fluoride',
    name: 'Fluoride',
    category: 'mineral',
    listed: 'mineral',
    unit: 'mg',
    dailyNote: 'About 3 mg a day for women and 4 mg for men',
    ul: 10,
    fdcIds: [1099],
    factor: 0.001,
    summary: 'Hardens tooth enamel and helps protect teeth from decay.',
    about:
      'Fluoride becomes part of your teeth and bones and makes tooth enamel harder for acids to wear away. Most comes from fluoridated tap water, tea and toothpaste rather than food.',
    tips: [
      'Tea is one of the richest food sources.',
      'Fluoride toothpaste works best spat out, not rinsed away, so some stays on your teeth.',
    ],
    facts: [
      'The adult upper limit is 10 mg a day. In children, too much while teeth are forming can leave white marks on them.',
      'USDA has fluoride for only some foods, mostly drinks, so a day’s total here is a minimum.',
    ],
  },
  {
    key: 'chromium',
    name: 'Chromium',
    category: 'mineral',
    listed: 'mineral',
    unit: 'µg',
    dv: 35,
    fdcIds: [],
    estimated: 'NIH Office of Dietary Supplements tables; few foods have been measured',
    summary: 'Helps insulin move sugar from your blood into your cells.',
    about:
      'Chromium helps insulin do its work, moving sugar from your blood into your cells. It’s needed in tiny amounts, and how much a food has varies a lot with where it was grown and how it was made.',
    tips: ['Broccoli, whole grains, meat and grape juice are among the better sources.'],
    facts: [
      'A shortage is very rare in people who eat a varied diet.',
      'Few foods have been measured for chromium, so these amounts are rough estimates for the ones that have.',
    ],
  },

  // ---------------------------------------------------------------------------
  // Other compounds and things to keep low

  {
    key: 'lycopene',
    name: 'Lycopene',
    subtitle: 'The red in tomatoes',
    category: 'vitamin',
    listed: 'vitamin',
    unit: 'mg',
    dailyNote: 'No set amount. Studies link around 10 mg a day or more with health benefits',
    fdcIds: [1122],
    factor: 0.001,
    summary: 'A red plant pigment and antioxidant, richest in cooked tomatoes.',
    about:
      'Lycopene is the carotenoid that colours tomatoes, watermelon, pink grapefruit and guava red. It’s an antioxidant, and diets rich in it are linked with healthier hearts and a lower risk of some cancers. Unlike beta-carotene, your body doesn’t turn it into vitamin A.',
    tips: [
      'Cooking tomatoes and eating them with a little oil makes far more of their lycopene available: tomato paste and sauce beat raw tomatoes.',
    ],
    facts: ['Tomato paste has many times the lycopene of fresh tomatoes, gram for gram.'],
    avoidWith: [fatFree('Lycopene dissolves in fat. A little olive oil with tomatoes helps you absorb much more of it.')],
  },
  {
    key: 'caffeine',
    name: 'Caffeine',
    category: 'other',
    listed: 'keepLow',
    unit: 'mg',
    dv: 400,
    limit: true,
    dailyNote: 'Up to 400 mg a day is safe for most healthy adults (FDA); 200 mg in pregnancy',
    alsoIn: ['general'],
    fdcIds: [1057],
    summary: 'A stimulant in coffee, tea, cola and chocolate that wakes you up and can help training.',
    about:
      'Caffeine blocks the brain signal that builds tiredness through the day, so you feel more alert. Before exercise it can help you go a little harder and longer. Too much brings jitters, a racing heart, an upset stomach and poor sleep.',
    tips: [
      'Its effect lasts hours: stopping 8 hours before bed protects your sleep.',
      'About 3 mg per kg of body weight an hour before training is the amount studies use to improve performance.',
    ],
    facts: [
      'A cup of brewed coffee has about 95 mg; black tea about 47 mg; a can of cola about 34 mg.',
      'Over 400 mg a day raises the risk of side effects; very large doses (over 1,200 mg at once) can be dangerous.',
    ],
  },
  {
    key: 'oxalate',
    name: 'Oxalate',
    subtitle: 'Oxalic acid',
    category: 'other',
    listed: 'keepLow',
    unit: 'mg',
    dv: 200,
    limit: true,
    dailyNote: 'Keep under about 200 mg a day, and 100 mg if you’ve had kidney stones (a guide, not an official limit)',
    alsoIn: ['general'],
    fdcIds: [],
    estimated: 'the Harvard T.H. Chan School of Public Health oxalate table and published food analyses',
    summary: 'A natural compound in some plants that blocks calcium and can form kidney stones.',
    about:
      'Oxalate binds calcium (and some iron and magnesium) in your gut, so less of them is absorbed. What gets into your blood leaves through the kidneys, where in some people it joins calcium to form the most common kind of kidney stone. Spinach, rhubarb, beet greens, almonds and cocoa are the biggest sources.',
    tips: [
      'Boiling high-oxalate greens and throwing the water away removes a large part of it.',
      'Eating calcium-rich food in the same meal binds oxalate in the gut, so less reaches the kidneys.',
      'Drinking plenty of water dilutes it in your urine.',
    ],
    facts: [
      'Most people eat 100–250 mg a day without trouble. People who form kidney stones are often advised to stay under 100 mg, or even 50 mg.',
      'Very large amounts, such as big daily servings of spinach juice or rhubarb leaves, can harm the kidneys.',
      'Amounts here are estimates: oxalate varies a lot with the plant’s variety and how it’s cooked.',
    ],
  },
  {
    key: 'phytate',
    name: 'Phytate',
    subtitle: 'Phytic acid',
    category: 'other',
    listed: 'keepLow',
    unit: 'mg',
    dv: 1500,
    limit: true,
    dailyNote: 'Keep under about 1,500 mg a day if you rely on plants for iron and zinc (a guide, not an official limit)',
    alsoIn: ['general'],
    fdcIds: [],
    estimated: 'published food analyses (Schlemmer et al., 2009, and others)',
    summary: 'The phosphorus store of seeds, grains and beans. It holds on to iron, zinc and calcium.',
    about:
      'Phytate is how seeds, nuts, grains and beans store phosphorus. In your gut it binds iron, zinc and calcium so you absorb less of them from the same meal. It’s also an antioxidant, and foods rich in it are generally healthy, so it’s about balance rather than avoiding them.',
    tips: [
      'Soaking, sprouting, fermenting and sourdough baking break much of it down.',
      'Vitamin C in the same meal (citrus, peppers, tomatoes) helps you absorb iron despite phytate.',
      'Eat meat, fish or eggs with grains and beans if you can: they help iron and zinc get absorbed.',
    ],
    facts: [
      'Western diets have about 250–800 mg a day; vegetarian and vegan diets often 1,000–2,000 mg.',
      'Large amounts every day, with little meat, can lead to low iron and zinc over time.',
      'Amounts here are estimates: phytate varies with the crop and drops a lot with soaking and cooking.',
    ],
  },

  // ---------------------------------------------------------------------------
  // Types of fat

  {
    key: 'saturatedFat',
    name: 'Saturated fat',
    category: 'fat',
    listed: 'keepLow',
    unit: 'g',
    dv: 20,
    limit: true,
    alsoIn: ['essentialFat'],
    fdcIds: [1258],
    summary: 'Mostly from animal fats and tropical oils. Too much raises LDL (“bad”) cholesterol.',
    about:
      'Saturated fats are solid at room temperature. They come mostly from fatty meat, butter, cheese, and coconut and palm oil. Eating a lot of them raises LDL cholesterol, which builds up in artery walls.',
    tips: [
      'Keep it under about 10% of your calories: 20 g on a 2,000-calorie diet.',
      'Replacing it with unsaturated fats (olive oil, nuts, fish) helps your heart more than replacing it with refined carbs.',
      'Choose lean cuts, trim visible fat, and cook with oil instead of butter.',
    ],
    facts: [
      'Coconut oil is over 80% saturated fat, more than butter.',
      'For people with high cholesterol, the American Heart Association suggests keeping it to about 6% of calories.',
    ],
  },
  {
    key: 'monounsaturatedFat',
    name: 'Monounsaturated fat',
    category: 'fat',
    listed: 'essentialFat',
    unit: 'g',
    fdcIds: [1292],
    summary: 'A heart-friendly fat found in olive oil, avocados and most nuts.',
    about:
      'Monounsaturated fats are liquid at room temperature. When they replace saturated fat, they help lower LDL cholesterol. They’re the main fat in olive oil, avocados, almonds, hazelnuts and macadamias.',
    tips: ['Use olive or canola oil instead of butter for cooking and dressings.'],
    facts: ['Olive oil, the base of the Mediterranean diet, is about three-quarters monounsaturated fat.'],
  },
  {
    key: 'polyunsaturatedFat',
    name: 'Polyunsaturated fat',
    category: 'fat',
    listed: 'essentialFat',
    unit: 'g',
    fdcIds: [1293],
    summary: 'Includes the essential omega-3 and omega-6 fats. Found in seeds, nuts, fish and vegetable oils.',
    about:
      'Polyunsaturated fats include the omega-3 and omega-6 fats your body can’t make. Eating them instead of saturated fat lowers LDL cholesterol and is linked to fewer heart attacks.',
    tips: ['Keep nut oils, nuts and seeds cool and dark: polyunsaturated fats go rancid faster than other fats.'],
    facts: ['Walnuts are unusual among nuts: most of their fat is polyunsaturated.'],
  },
  {
    key: 'transFat',
    name: 'Trans fat',
    category: 'fat',
    listed: 'keepLow',
    unit: 'g',
    limit: true,
    alsoIn: ['essentialFat'],
    fdcIds: [1257],
    summary: 'Raises LDL and lowers HDL cholesterol. Keep it as low as possible.',
    about:
      'Trans fats raise LDL (“bad”) cholesterol and lower HDL (“good”) cholesterol at the same time, a double hit on your heart. Most used to come from partially hydrogenated oils in margarine, shortening, and fried and baked goods.',
    tips: [
      'On ingredient lists, "partially hydrogenated oil" means trans fat.',
      'Artificial trans fats are no longer allowed in US foods, but check imported and older products.',
    ],
    facts: [
      'There is no safe amount of artificial trans fat. The World Health Organization is working to remove it from food worldwide.',
      'Small natural amounts in beef, lamb and dairy are made by bacteria in the animals’ stomachs.',
    ],
  },
  {
    key: 'cholesterol',
    name: 'Cholesterol',
    category: 'fat',
    listed: 'keepLow',
    unit: 'mg',
    dv: 300,
    limit: true,
    alsoIn: ['essentialFat'],
    fdcIds: [1253],
    summary: 'Your body makes all it needs. In food it comes only from animal products.',
    about:
      'Cholesterol is a waxy substance your body uses to build cell membranes, vitamin D and hormones such as estrogen and testosterone. Your liver makes all you need, so you don’t need any from food.',
    tips: [
      'For most people, saturated and trans fat raise blood cholesterol more than cholesterol in food does.',
      'Eggs are high in cholesterol but low in saturated fat. For most healthy people, an egg a day is fine.',
    ],
    facts: [
      'Most of the cholesterol in your blood is made by your liver, not taken from food.',
      'Plant foods contain no cholesterol at all.',
    ],
  },
  {
    key: 'omega3Ala',
    name: 'Omega-3 ALA (Alpha-linolenic acid)',
    subtitle: 'The plant omega-3',
    category: 'fat',
    listed: 'essentialFat',
    unit: 'g',
    dailyNote: 'About 1.1–1.6 g',
    fdcIds: [1404],
    // Many foods only have the 18:3 total, which in food is almost all ALA.
    fallbackIds: [1270],
    summary: 'An essential fat from plants, used for energy and to make other omega-3s.',
    about:
      'Alpha-linolenic acid is the omega-3 fat found in plants. It’s essential: your body can’t make it. It uses it for energy, for cell membranes, and to make small amounts of the longer omega-3s, EPA and DHA.',
    tips: [
      'Grind flaxseeds before eating them: whole seeds often pass through undigested.',
      'Stir a spoonful of ground flax or chia into oatmeal, yogurt or smoothies, or snack on walnuts.',
    ],
    facts: [
      'Adults need about 1.1 g (women) to 1.6 g (men) a day.',
      'Only a small share of ALA is turned into EPA, and even less into DHA, so it doesn’t fully replace fish omega-3s.',
    ],
  },
  {
    key: 'omega3',
    name: 'Omega-3 EPA + DHA',
    subtitle: 'The fish omega-3s',
    category: 'fat',
    listed: 'essentialFat',
    unit: 'g',
    dailyNote: 'About 250–500 mg',
    fdcIds: [1278, 1272],
    summary: 'Healthy fats for the heart, brain and eyes.',
    about:
      'EPA and DHA are the long omega-3 fats found mainly in fish and seafood. DHA is a building block of your brain and retina, and both help keep your heart rhythm steady and your blood fats (triglycerides) low.',
    tips: [
      'Eating fatty fish such as salmon, sardines, mackerel or herring twice a week covers most people’s needs.',
      'Bake, grill or steam fish rather than deep-frying it.',
      'Vegans can get EPA and DHA from algae oil. Fish get theirs from algae in the first place.',
    ],
    facts: [
      'There’s no official Daily Value, but many health groups suggest 250–500 mg of EPA and DHA a day.',
      'Small fish such as sardines and anchovies have far less mercury than big ones such as swordfish and king mackerel.',
    ],
  },
  {
    key: 'omega6',
    name: 'Omega-6 (Linoleic acid)',
    category: 'fat',
    listed: 'essentialFat',
    unit: 'g',
    dailyNote: 'About 12–17 g',
    fdcIds: [1316],
    // Many foods only have the 18:2 total, which in food is almost all linoleic acid.
    fallbackIds: [1269],
    summary: 'An essential fat for healthy skin and cell membranes.',
    about:
      'Linoleic acid is the main omega-6 fat. Your body needs it for healthy skin and cell membranes and can’t make it. When it replaces saturated fat, it helps lower LDL cholesterol.',
    tips: [
      'Most diets get plenty from vegetable oils, nuts and seeds.',
      'You don’t need to avoid omega-6. Just make sure you also get enough omega-3.',
    ],
    facts: [
      'Adults need about 12 g (women) to 17 g (men) a day.',
      'Sunflower, corn and soybean oils, walnuts and pine nuts are among the richest sources.',
    ],
  },

  // ---------------------------------------------------------------------------
  // Amino acids, the building blocks of protein

  aminoAcid({
    key: 'histidine',
    name: 'Histidine',
    fdcId: 1221,
    essential: true,
    summary: 'Builds proteins such as hemoglobin, and is used to make histamine.',
    about:
      'Your body uses histidine to build proteins, including hemoglobin in red blood cells, and to make histamine, a messenger involved in immunity, digestion and wakefulness.',
    facts: ['It was long thought that only children needed it from food. Adults turned out to need it too.'],
  }),
  aminoAcid({
    key: 'isoleucine',
    name: 'Isoleucine',
    subtitle: 'Branched-chain amino acid (BCAA)',
    fdcId: 1212,
    essential: true,
    summary: 'A branched-chain amino acid that muscles use for repair and energy.',
    about:
      'Isoleucine is one of the three branched-chain amino acids (BCAAs). Your muscles can burn it for energy during long exercise, and it helps control blood sugar and make hemoglobin.',
    facts: ['Leucine, isoleucine and valine, the BCAAs, make up about a third of the essential amino acids in muscle.'],
  }),
  aminoAcid({
    key: 'leucine',
    name: 'Leucine',
    subtitle: 'Branched-chain amino acid (BCAA)',
    fdcId: 1213,
    essential: true,
    summary: 'The amino acid that does most to switch on muscle building after a meal.',
    about:
      'Leucine is a branched-chain amino acid (BCAA). After a meal, it acts as a signal that tells your muscle cells to start building new protein, which is why it matters for gaining and keeping muscle.',
    tips: [
      'For building muscle, about 2–3 g of leucine per meal is often suggested. Around 25–30 g of protein from meat, fish, dairy or soy usually provides it.',
    ],
    facts: ['Plant proteins usually have less leucine, so you need a somewhat bigger serving to get the same amount.'],
  }),
  aminoAcid({
    key: 'lysine',
    name: 'Lysine',
    fdcId: 1214,
    essential: true,
    summary: 'Needed for collagen and calcium absorption; often the shortest supply in grains.',
    about:
      'Lysine goes into every protein your body builds, including collagen in your skin, tendons and bones. It also helps you absorb calcium and is used to make carnitine, which helps turn fat into energy.',
    tips: ['Legumes, soy, meat, fish and dairy are rich in it.'],
    facts: ['Grains are low in lysine and beans are rich in it, which is one reason rice and beans go so well together.'],
  }),
  aminoAcid({
    key: 'methionine',
    name: 'Methionine',
    fdcId: 1215,
    essential: true,
    summary: 'A sulfur-containing amino acid that starts every new protein.',
    about:
      'Methionine is the amino acid that starts every new protein your body makes. It contains sulfur and is used to make cysteine, taurine and glutathione, one of your body’s main antioxidants.',
    tips: ['Fish, meat, eggs, Brazil nuts, sesame and grains are good sources.'],
    facts: ['Beans are low in methionine while grains, nuts and seeds have more, so they balance each other out.'],
  }),
  aminoAcid({
    key: 'phenylalanine',
    name: 'Phenylalanine',
    fdcId: 1217,
    essential: true,
    summary: 'Used to make tyrosine and messengers such as dopamine.',
    about:
      'Your body turns phenylalanine into tyrosine, which in turn becomes dopamine, adrenaline and thyroid hormones.',
    tips: ['People with phenylketonuria (PKU) can’t break it down and must limit it. Follow your care team’s advice.'],
    facts: ['The sweetener aspartame contains phenylalanine, which is why diet drinks carry a warning for people with PKU.'],
  }),
  aminoAcid({
    key: 'threonine',
    name: 'Threonine',
    fdcId: 1211,
    essential: true,
    summary: 'Part of collagen, elastin and the protective lining of the gut.',
    about:
      'Threonine is part of collagen and elastin, which keep your skin and connective tissue strong and stretchy, and of the mucus that protects the lining of your gut.',
  }),
  aminoAcid({
    key: 'tryptophan',
    name: 'Tryptophan',
    fdcId: 1210,
    essential: true,
    summary: 'Used to make serotonin, melatonin and vitamin B3.',
    about:
      'Your body turns tryptophan into serotonin (for mood and appetite), melatonin (for sleep), and even niacin (vitamin B3).',
    facts: [
      'About 60 mg of tryptophan can be turned into 1 mg of niacin.',
      'Turkey isn’t unusually high in tryptophan. The sleepiness after a big holiday meal comes from the size of the meal.',
    ],
  }),
  aminoAcid({
    key: 'valine',
    name: 'Valine',
    subtitle: 'Branched-chain amino acid (BCAA)',
    fdcId: 1219,
    essential: true,
    summary: 'A branched-chain amino acid used for muscle growth and energy.',
    about:
      'Valine is one of the three branched-chain amino acids (BCAAs). It helps build and repair muscle and can be burned by your muscles for energy during exercise.',
  }),
  aminoAcid({
    key: 'alanine',
    name: 'Alanine',
    fdcId: 1222,
    essential: false,
    summary: 'Helps your body make and use glucose for energy.',
    about:
      'Alanine carries nitrogen from your muscles to your liver, where it is turned into glucose. This helps keep your blood sugar steady between meals and during exercise.',
  }),
  aminoAcid({
    key: 'arginine',
    name: 'Arginine',
    fdcId: 1220,
    essential: false,
    summary: 'Used to make nitric oxide, which helps blood vessels relax.',
    about:
      'Arginine is used to make nitric oxide, which helps your blood vessels relax, and to clear ammonia, a waste product of protein, from your body.',
    facts: ['Your body usually makes enough, but needs can rise during growth, illness or injury.'],
  }),
  aminoAcid({
    key: 'asparticAcid',
    name: 'Aspartic acid',
    fdcId: 1223,
    essential: false,
    summary: 'Used in energy production and to make other amino acids.',
    about: 'Aspartic acid helps make other amino acids and the building blocks of DNA, and takes part in producing energy and clearing ammonia.',
  }),
  aminoAcid({
    key: 'cystine',
    name: 'Cystine',
    subtitle: 'Made from methionine',
    fdcId: 1216,
    essential: false,
    listed: true,
    summary: 'A sulfur-containing amino acid that strengthens hair, skin and nails.',
    about:
      'Cystine is made of two linked cysteines, which your body makes from methionine. Its sulfur bonds strengthen keratin in your hair, skin and nails, and it’s needed to make the antioxidant glutathione.',
  }),
  aminoAcid({
    key: 'glutamicAcid',
    name: 'Glutamic acid',
    fdcId: 1224,
    essential: false,
    summary: 'The most common amino acid in food. USDA’s figure includes glutamine.',
    about:
      'Glutamic acid is the most common amino acid in food. It fuels the cells lining your gut and is a key messenger in your brain. On its own, it gives food its savory (umami) taste.',
    facts: ['MSG is the sodium salt of glutamic acid, the same compound that makes tomatoes, cheese and mushrooms taste savory.'],
  }),
  aminoAcid({
    key: 'glycine',
    name: 'Glycine',
    fdcId: 1225,
    essential: false,
    summary: 'A main building block of collagen.',
    about: 'Glycine is a main building block of collagen and part of the antioxidant glutathione. It also acts as a calming messenger in your brain and spinal cord.',
    facts: ['About a third of the amino acids in collagen are glycine.'],
  }),
  aminoAcid({
    key: 'proline',
    name: 'Proline',
    fdcId: 1226,
    essential: false,
    summary: 'Another main building block of collagen.',
    about:
      'Proline is one of the main building blocks of collagen. Your body needs vitamin C to turn it into hydroxyproline, which keeps collagen stable and strong.',
  }),
  aminoAcid({
    key: 'serine',
    name: 'Serine',
    fdcId: 1227,
    essential: false,
    summary: 'Used to build cell membranes and other amino acids.',
    about: 'Serine is used to build cell membranes, other amino acids such as glycine and cysteine, and the building blocks of DNA.',
  }),
  aminoAcid({
    key: 'tyrosine',
    name: 'Tyrosine',
    subtitle: 'Made from phenylalanine',
    fdcId: 1218,
    essential: false,
    listed: true,
    summary: 'Made from phenylalanine. Used to make thyroid hormones and dopamine.',
    about: 'Your body makes tyrosine from phenylalanine and uses it to make dopamine, adrenaline, thyroid hormones and melanin, the pigment in your skin and hair.',
  }),
];

interface AminoAcidInfo {
  key: NutrientKey;
  name: string;
  subtitle?: string;
  fdcId: number;
  /** Essential ones are listed in the Nutrients menu; the rest only show on food pages. */
  essential: boolean;
  /** Listed with the essential ones though the body makes it, from one of them (cystine, tyrosine). */
  listed?: boolean;
  summary: string;
  about: string;
  tips?: string[];
  facts?: string[];
}

/** Amino acids come in grams from USDA; they are stored in mg, which reads better per serving. */
function aminoAcid({ key, name, subtitle, fdcId, essential, listed, summary, about, tips = [], facts = [] }: AminoAcidInfo): NutrientDef {
  return {
    key,
    name,
    subtitle,
    category: 'aminoAcid',
    listed: essential || listed ? 'essentialAmino' : undefined,
    unit: 'mg',
    fdcIds: [fdcId],
    factor: 1000,
    summary,
    about,
    tips: essential
      ? [
          ...tips,
          'Meat, fish, eggs, dairy and soy have all the essential amino acids in good proportions. If you eat plants, mixing grains and legumes through the day works too.',
        ]
      : tips,
    facts: essential
      ? ['Essential: your body can’t make it, so it has to come from food.', ...facts]
      : ['Your body can make it, so you don’t strictly need it from food.', ...facts],
  };
}

export const NUTRIENT_KEYS: readonly NutrientKey[] = NUTRIENTS.map((n) => n.key);

/** Whether a nutrient shows in a section of the lists: its own, or one it's also in. */
export const inSection = (def: NutrientDef, section: NutrientSectionId) => def.listed === section || !!def.alsoIn?.includes(section);

/** The carbohydrates in the order they make up a food: starch, sugars, then fiber and its two kinds. */
export const CARB_ORDER: readonly NutrientKey[] = ['starch', 'sugars', 'fiber', 'solubleFiber', 'insolubleFiber'];
const carbRank = (def: NutrientDef) => CARB_ORDER.indexOf(def.key);

/** A section's nutrients, in order. */
export function sectionNutrients(section: NutrientSectionId): NutrientDef[] {
  const list = NUTRIENTS.filter((n) => inSection(n, section));
  return section === 'carbs' ? list.sort((a, b) => carbRank(a) - carbRank(b)) : list;
}

export const NUTRIENTS_BY_KEY = Object.fromEntries(NUTRIENTS.map((n) => [n.key, n])) as Record<
  NutrientKey,
  NutrientDef
>;
