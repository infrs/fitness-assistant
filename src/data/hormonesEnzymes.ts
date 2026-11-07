// The hormones and enzymes in the Nutrients menu: what each does, in plain words, and the
// nutrients your body needs to make it or for it to work, each leading to its foods.
//
// Like organInfo.ts, the nutrient roles follow well-established science (NIH Office of Dietary
// Supplements, EU-authorised health claims). Keep the wording modest: food can't push healthy
// hormone levels higher, and nutrients *support normal function*; they don't treat or cure
// anything. Nutrients we have no food data for (iodine) are mentioned in the text instead.

import type { GlowLayer } from '../components/anatomy/parts';
import type { GroupCamera } from './muscles';
import type { Need } from './organInfo';
import { hasPart, type BodySex, type OrganPartId } from './organs';

export type HormoneEnzymeKey =
  | 'thyroid'
  | 'insulin'
  | 'stress'
  | 'serotonin'
  | 'calcitriol'
  | 'estrogen'
  | 'testosterone'
  | 'digestive'
  | 'energy'
  | 'antioxidant'
  | 'collagen'
  | 'clotting'
  | 'dna';

export type HormoneEnzymeKind = 'hormone' | 'enzyme';

export interface HormoneEnzyme {
  key: HormoneEnzymeKey;
  kind: HormoneEnzymeKind;
  name: string;
  /** Where it's made or works. */
  subtitle: string;
  /** One line under the name. */
  summary: string;
  about: string;
  /** The nutrients it relies on most, and any worth keeping low. */
  needs: Need[];
  tips: string[];
  facts: string[];
  /** What it means for building muscle and training: what the evidence shows, and the myths. */
  training?: string[];
}

/** Their sections of the Nutrients menu, after the nutrients'. */
export const HORMONE_ENZYME_SECTIONS = [
  {
    id: 'hormone',
    title: 'Hormones',
    note: 'Messengers your glands send through the blood. Food can’t push healthy levels higher, but running short of a nutrient can lower them.',
  },
  {
    id: 'enzyme',
    title: 'Enzymes',
    note: 'Proteins that run your body’s chemistry. Many only work with a vitamin or mineral attached.',
  },
] as const satisfies readonly { id: HormoneEnzymeKind; title: string; note: string }[];

export const HORMONES_ENZYMES: readonly HormoneEnzyme[] = [
  // --- Hormones --------------------------------------------------------------------------
  {
    key: 'thyroid',
    kind: 'hormone',
    name: 'Thyroid hormones',
    subtitle: 'T4 and T3, made by the thyroid gland',
    summary: 'Set how fast your cells use energy.',
    about:
      'Your thyroid gland, at the front of your neck, makes T4, which your cells switch into the more active T3. Together they set how fast your body uses energy, so they affect your heart rate, body temperature, weight and mood. Each one is built from the amino acid tyrosine and iodine, which comes mainly from iodized salt, dairy and seafood.',
    needs: [
      { key: 'selenium', why: 'Needed by the enzymes that switch T4 into its active form, T3.' },
      { key: 'iron', why: 'The enzyme that makes thyroid hormone needs iron to work.' },
      {
        key: 'tyrosine',
        why: 'Each thyroid hormone is built on this amino acid. Your body makes it from phenylalanine, so enough protein covers it.',
      },
    ],
    tips: [
      'If you salt your food, use iodized salt. Sea salt and the salt in most packaged foods have little or none.',
      'Fish, dairy and eggs give iodine too. Seaweed has so much that eating it every day can be too much.',
      'One or two Brazil nuts give a day’s selenium; a handful every day gives too much.',
    ],
    facts: [
      'Worldwide, lack of iodine is the most common cause of an underactive thyroid; where salt is iodized, it’s rare.',
      'Cabbage, kale and soy only slow the thyroid when iodine is already low. In normal amounts they’re fine.',
    ],
  },
  {
    key: 'insulin',
    kind: 'hormone',
    name: 'Insulin',
    subtitle: 'Made by the pancreas',
    summary: 'Moves sugar from your blood into your cells.',
    about:
      'When sugar from a meal reaches your blood, your pancreas releases insulin, which tells your muscles, liver and fat to take the sugar in, so your blood sugar comes back down. If cells stop answering it well, called insulin resistance, the pancreas has to make more and more, and type 2 diabetes can follow.',
    needs: [
      { key: 'fiber', why: 'Slows how fast sugar reaches the blood, so the pancreas has less to answer with insulin.' },
      { key: 'zinc', why: 'Insulin is stored in the pancreas bound to zinc.' },
      { key: 'magnesium', why: 'Helps cells answer insulin. People who get little of it are more likely to develop type 2 diabetes.' },
      { key: 'sugars', why: 'Large amounts of added sugar cause big blood-sugar swings the pancreas has to manage.' },
    ],
    tips: [
      'Pick whole grains, beans and fruit over refined carbs, and eat carbs with protein, fat or fiber, so sugar reaches your blood more slowly.',
      'Fat stored around the waist makes cells answer insulin less well; losing some of it helps.',
    ],
    facts: ['Insulin is a small protein, so it would be digested if swallowed. That’s why people with diabetes inject it.'],
    training: [
      'Protein and training build muscle; insulin mainly slows muscle breakdown, and a little above its fasting level is enough. Adding sugar to about 25 g of protein after lifting builds no extra muscle.',
      'Carbs after training refill your muscles’ glycogen, which matters most if you train again within a day or do long, hard sessions.',
      'Working muscles take in sugar even without insulin, and a session leaves them more sensitive to it for a day or two. More muscle also gives sugar more room to go.',
      '“Insulin makes you fat” is overstated: with calories and protein matched, low-carb diets don’t lose more fat than higher-carb ones. Total calories decide fat gain.',
      'Injecting insulin to build muscle is dangerous: blood sugar can fall low enough to cause seizures, coma or death. It’s also banned in sport.',
    ],
  },
  {
    key: 'stress',
    kind: 'hormone',
    name: 'Cortisol and adrenaline',
    subtitle: 'Made by the adrenal glands',
    summary: 'Your stress hormones: they ready your body for action.',
    about:
      'Your adrenal glands sit on top of your kidneys. In a scare or a hard workout they release adrenaline within seconds, raising your heart rate and freeing stored fuel. Cortisol works more slowly: it peaks soon after you wake, keeps your blood sugar up between meals and calms inflammation. Stress that never lets up keeps it high, which can disturb sleep and appetite.',
    needs: [
      {
        key: 'vitaminC',
        why: 'The adrenal glands hold more vitamin C than almost any other part of the body, and use it to make noradrenaline, which becomes adrenaline.',
      },
      { key: 'tyrosine', why: 'Adrenaline is made from this amino acid. Enough protein covers it.' },
      { key: 'pantothenicAcid', why: 'Needed to make cortisol and the body’s other steroid hormones.' },
    ],
    tips: [
      'Regular sleep keeps cortisol’s daily rhythm on time. Aim for 7 to 9 hours.',
      'Caffeine raises cortisol for a few hours, and late in the day it can cut into your sleep.',
    ],
    facts: ['“Adrenal fatigue” isn’t a recognized medical condition: tests don’t show the adrenal glands wearing out from stress.'],
    training: [
      'The cortisol rise in a hard workout is normal and brief. Studies find it doesn’t slow muscle growth; recovering between sessions is what matters.',
      'In long, hard sessions of over an hour, carbs during the session blunt the cortisol rise and help keep your performance up.',
      'Weeks of hard training with too little sleep, food or rest can leave you run down, with poor sleep, low mood and falling performance. A few easier days usually set it right.',
    ],
  },
  {
    key: 'serotonin',
    kind: 'hormone',
    name: 'Serotonin and melatonin',
    subtitle: 'Made in the gut, the brain and the pineal gland',
    summary: 'Help set your mood, appetite and sleep.',
    about:
      'Serotonin carries signals in the brain that affect mood, appetite and sleep, though most of it is made in the gut, where it helps move food along. At night the brain’s pineal gland turns serotonin into melatonin, the hormone that tells your body it’s time to sleep. Darkness switches melatonin on, and bright light holds it back.',
    needs: [
      { key: 'tryptophan', why: 'Both are made from this amino acid. Enough protein covers it.' },
      { key: 'vitaminB6', why: 'Needed by the enzyme that makes serotonin in its last step.' },
    ],
    tips: [
      'Get daylight in the morning, and dim screens and lights in the hour before bed, to keep melatonin on time.',
      'Protein foods through the day give your body all the tryptophan it needs.',
    ],
    facts: ['Turkey is famous for tryptophan, but it has no more than chicken or cheese. A big meal makes you sleepy for other reasons.'],
  },
  {
    key: 'calcitriol',
    kind: 'hormone',
    name: 'Vitamin D hormone',
    subtitle: 'Calcitriol, made by the skin, liver and kidneys',
    summary: 'Controls how much calcium you absorb.',
    about:
      'Vitamin D from sunlight or food isn’t active yet. Your liver and then your kidneys turn it into calcitriol, a hormone that tells your gut to absorb calcium and phosphorus and keeps the calcium in your blood steady, for your bones, muscles and nerves.',
    needs: [
      { key: 'vitaminD', why: 'The raw material. Your skin makes it in sunlight, and a few foods have it.' },
      {
        key: 'calcium',
        why: 'What the hormone helps you absorb. When too little comes in, your body takes calcium from your bones instead.',
      },
      { key: 'magnesium', why: 'Needed by the enzymes that turn vitamin D into its active form.' },
    ],
    tips: [
      'Far from the equator, your skin makes little vitamin D in winter, so food matters more then. Ask a doctor whether you need a supplement.',
      'Oily fish, egg yolks, UV-exposed mushrooms and fortified milks are among the few foods with vitamin D.',
    ],
    facts: ['It’s called a vitamin, but with enough sun your body makes all it needs, which is what makes it a hormone.'],
  },
  {
    key: 'estrogen',
    kind: 'hormone',
    name: 'Estrogen and progesterone',
    subtitle: 'Made by the ovaries, and a little by the testes',
    summary: 'Run your periods and help keep your bones strong.',
    about:
      'In the first half of each cycle, estrogen rises, building up the lining of the womb, and an egg is released. Progesterone then rises to ready the lining for a pregnancy. When no pregnancy starts, both fall and the lining is shed as your period. Estrogen also helps keep bones strong, which is why bone loss speeds up after menopause.',
    needs: [
      {
        key: 'iron',
        why: 'Periods lose iron with the blood, so women who have them need 18 mg a day, more than twice what men do.',
      },
      { key: 'vitaminC', why: 'Eaten in the same meal, it helps you absorb the iron in plant foods.' },
      {
        key: 'calcium',
        why: 'Estrogen helps keep calcium in your bones. When periods stop, from menopause or from eating too little, bones lose it faster.',
      },
      { key: 'vitaminD', why: 'Lets your gut absorb the calcium bone is made of.' },
      { key: 'omega3', why: 'Some studies find EPA and DHA, from oily fish, make period cramps a little milder.' },
    ],
    tips: [
      'Eat enough for the training you do. Too few calories for hard exercise can make periods irregular or stop them, and that weakens bones.',
      'Heavy periods are a common cause of low iron. If you often feel tired or out of breath, ask a doctor to check it.',
      'Tea and coffee with a meal cut how much plant iron you absorb; have them between meals instead.',
    ],
    facts: ['Missing periods for three months or more, when you’re not pregnant, is worth seeing a doctor about.'],
  },
  {
    key: 'testosterone',
    kind: 'hormone',
    name: 'Testosterone',
    subtitle: 'Made by the testes, and a little by the ovaries',
    summary: 'Helps build muscle and bone, and drives sex drive.',
    about:
      'Men make most of theirs in the testes; women make much smaller amounts in the ovaries and adrenal glands. It helps build muscle and bone, makes red blood cells and drives sex drive. Levels are highest in the morning and slowly fall from about age 30.',
    needs: [
      { key: 'zinc', why: 'Helps keep testosterone at normal levels; running low on zinc lowers it.' },
      { key: 'fat', why: 'Testosterone is made from cholesterol, and very low-fat diets lower it slightly.' },
    ],
    tips: [
      'Sleep well: a week of 5-hour nights lowers it noticeably in young men.',
      'Extra body fat lowers it, and so do long stretches of eating far too little.',
    ],
    facts: ['Most supplements sold as testosterone boosters have no good evidence that they raise it.'],
    training: [
      'Lifting raises testosterone for less than an hour, and studies find that short rise doesn’t predict who gains more muscle. Training that gets harder over time and enough protein do.',
      'Women have far less testosterone, yet in the same programs they gain muscle at a similar rate to men, relative to their starting size.',
      'Anabolic steroids push it far above normal. They can cause infertility, heart damage and mood swings, and can shut down your own production for months or for good.',
    ],
  },

  // --- Enzymes ---------------------------------------------------------------------------
  {
    key: 'digestive',
    kind: 'enzyme',
    name: 'Digestive enzymes',
    subtitle: 'From the mouth, stomach, pancreas and gut',
    summary: 'Break food down into pieces small enough to absorb.',
    about:
      'Amylase in your saliva and from your pancreas breaks starch into sugars, proteases from your stomach and pancreas cut protein into amino acids, and lipase splits fat. Enzymes on the lining of the small intestine finish the job, like lactase, which splits the sugar in milk.',
    needs: [
      { key: 'protein', why: 'Enzymes are proteins, built from the amino acids you eat.' },
      { key: 'zinc', why: 'Several of the pancreas’s protein-cutting enzymes need zinc to work.' },
      { key: 'calcium', why: 'Helps digestive enzymes work normally.' },
    ],
    tips: [
      'Chewing well gives the amylase in your saliva a head start on starch.',
      'If milk upsets your stomach, yogurt and hard cheeses have far less lactose, and lactose-free milk has its lactose already split by added lactase.',
    ],
    facts: ['Most adults in the world make less lactase than they did as children. It’s normal, not an allergy.'],
  },
  {
    key: 'energy',
    kind: 'enzyme',
    name: 'Energy-making enzymes',
    subtitle: 'In every cell',
    summary: 'Turn carbs, fat and protein into energy your cells can use.',
    about:
      'Inside every cell, chains of enzymes break down sugar, fat and amino acids step by step and store their energy as ATP, the fuel for every movement and heartbeat. Many of these enzymes only work with a B vitamin attached, and ATP itself has to be bound to magnesium to be used.',
    needs: [
      { key: 'thiamin', why: 'Part of the enzymes that turn glucose into energy.' },
      { key: 'riboflavin', why: 'Becomes FAD, a helper that passes energy along the chain.' },
      { key: 'niacin', why: 'Becomes NAD, a helper used in hundreds of energy reactions.' },
      { key: 'pantothenicAcid', why: 'Becomes coenzyme A, which feeds carbs, fat and protein into energy-making.' },
      { key: 'magnesium', why: 'ATP has to be bound to magnesium before cells can use it.' },
      { key: 'iron', why: 'Part of the enzymes in the last steps of energy-making.' },
    ],
    tips: ['B vitamins aren’t stored for long, so eat a mix of whole grains, meat, fish, eggs, dairy and legumes through the week.'],
    facts: ['Extra B vitamins don’t give extra energy when you already get enough. They help only when you’re short.'],
  },
  {
    key: 'antioxidant',
    kind: 'enzyme',
    name: 'Antioxidant enzymes',
    subtitle: 'In every cell',
    summary: 'Clear away harmful by-products before they damage cells.',
    about:
      'Making energy creates reactive molecules that can damage cells. Your own enzymes, superoxide dismutase, glutathione peroxidase and catalase, neutralize most of them, and each has a mineral at its core.',
    needs: [
      { key: 'selenium', why: 'The core of glutathione peroxidase.' },
      { key: 'zinc', why: 'Part of superoxide dismutase, together with copper.' },
      { key: 'copper', why: 'Part of superoxide dismutase, together with zinc.' },
      { key: 'manganese', why: 'The core of the superoxide dismutase inside your mitochondria.' },
      { key: 'iron', why: 'The core of catalase, which breaks down hydrogen peroxide.' },
    ],
    tips: [
      'Nuts, seeds, whole grains, shellfish and legumes give zinc, copper and manganese; seafood, eggs and Brazil nuts give selenium.',
    ],
    facts: ['High-dose antioxidant pills haven’t been shown to protect health, and in some trials they raised risks.'],
  },
  {
    key: 'collagen',
    kind: 'enzyme',
    name: 'Collagen-making enzymes',
    subtitle: 'In skin, tendons, bones and blood vessels',
    summary: 'Build the collagen that holds your body together.',
    about:
      'Collagen is the most common protein in your body, the rope that holds skin, tendons, ligaments, bones and blood vessels together. Enzymes twist and link its strands to make them strong, and they need vitamin C, iron and copper to do it.',
    needs: [
      {
        key: 'vitaminC',
        why: 'Needed by the enzymes that strengthen collagen strands. Without it, gums bleed and wounds heal slowly, the signs of scurvy.',
      },
      { key: 'iron', why: 'Works alongside vitamin C in those same enzymes.' },
      { key: 'copper', why: 'Needed by the enzyme that links collagen and elastin fibers together.' },
      { key: 'protein', why: 'Provides the building blocks for collagen and elastin.' },
    ],
    tips: ['Your body doesn’t store vitamin C, so have fruit or vegetables with it every day.'],
    facts: ['Collagen supplements are digested into amino acids like any other protein, and your body decides where to use them.'],
  },
  {
    key: 'clotting',
    kind: 'enzyme',
    name: 'Clotting enzymes',
    subtitle: 'Made in the liver, working in the blood',
    summary: 'Seal a cut by turning blood into a clot.',
    about:
      'When a blood vessel is cut, a chain of clotting enzymes switches on, each one activating the next, until threads of fibrin knit a clot. Several of these enzymes only work once vitamin K has prepared them in the liver, and calcium is needed at several steps.',
    needs: [
      { key: 'vitaminK', why: 'Prepares several clotting enzymes so they can work.' },
      { key: 'calcium', why: 'Needed at several steps of the clotting chain.' },
    ],
    tips: ['Leafy greens like kale, spinach and collards are the richest sources of vitamin K.'],
    facts: [
      'If you take a blood thinner like warfarin, keep the vitamin K you eat steady rather than avoiding it, and follow your doctor’s advice.',
    ],
  },
  {
    key: 'dna',
    kind: 'enzyme',
    name: 'DNA-copying enzymes',
    subtitle: 'In every growing cell',
    summary: 'Copy your DNA so your body can make new cells.',
    about:
      'Your body makes millions of new red blood cells every second and renews the lining of your gut every few days. For each new cell, enzymes copy all of its DNA. They need folate and vitamin B12 to make its building blocks, and zinc holds many of the proteins that read DNA in shape.',
    needs: [
      { key: 'folate', why: 'Needed to make the building blocks of DNA.' },
      { key: 'vitaminB12', why: 'Works with folate. Without it, folate gets stuck in a form cells can’t use.' },
      { key: 'zinc', why: 'Holds many of the proteins that read and copy DNA in shape.' },
    ],
    tips: [
      'If you could become pregnant, folate matters most before you know you are. Leafy greens, beans and fortified grains help, and doctors advise a supplement when planning a pregnancy.',
      'Vegans need vitamin B12 from fortified foods or a supplement, as plants don’t make it.',
    ],
    facts: ['Low folate or B12 makes red blood cells large and few, a kind of anemia that leaves you tired.'],
  },
];

export const HORMONE_ENZYME_BY_KEY = Object.fromEntries(HORMONES_ENZYMES.map((h) => [h.key, h])) as Record<
  HormoneEnzymeKey,
  HormoneEnzyme
>;

/**
 * Where each one is made, for the 3D body to point at in the organs layer's Hormones & enzymes
 * view: the parts that make it (lit, the rest faded, the camera flying to them), a whole layer
 * lit up, made in every cell (nothing to point at), or made by glands the model doesn't have
 * (none now, but kept for any added later).
 */
export type HormoneEnzymePlace =
  | { kind: 'parts'; parts: OrganPartId[]; camera: GroupCamera }
  | { kind: 'glow'; layer: GlowLayer }
  | { kind: 'everywhere' }
  | { kind: 'unseen' };

export const HORMONE_ENZYME_PLACES: Record<HormoneEnzymeKey, HormoneEnzymePlace> = {
  thyroid: { kind: 'parts', parts: ['thyroid_gland'], camera: { azimuth: -20, frame: 'both' } },
  insulin: { kind: 'parts', parts: ['pancreas'], camera: { azimuth: 0, frame: 'both' } },
  stress: { kind: 'parts', parts: ['adrenal_glands'], camera: { azimuth: 160, frame: 'both' } },
  // Most serotonin is made in the gut; the brain's own comes from the brainstem.
  serotonin: { kind: 'parts', parts: ['small_intestine', 'brainstem'], camera: { azimuth: -20, frame: 'both' } },
  // The liver makes the first step, the kidneys the active form.
  calcitriol: {
    kind: 'parts',
    parts: ['liver_right_lobe', 'liver_left_lobe', 'caudate_lobe', 'kidneys'],
    camera: { azimuth: -60, frame: 'both' },
  },
  // Both sexes make both, mostly in their own glands; the body points at the ones it has (placeFor).
  estrogen: { kind: 'parts', parts: ['ovaries', 'testes'], camera: { azimuth: -20, frame: 'both' } },
  testosterone: { kind: 'parts', parts: ['testes', 'ovaries'], camera: { azimuth: -20, frame: 'both' } },
  digestive: {
    kind: 'parts',
    parts: ['salivary_glands', 'stomach', 'pancreas', 'duodenum', 'small_intestine'],
    camera: { azimuth: 0, frame: 'both' },
  },
  energy: { kind: 'everywhere' },
  antioxidant: { kind: 'everywhere' },
  collagen: { kind: 'glow', layer: 'skin' },
  clotting: { kind: 'parts', parts: ['liver_right_lobe', 'liver_left_lobe', 'caudate_lobe'], camera: { azimuth: -30, frame: 'both' } },
  dna: { kind: 'everywhere' },
};

/** Where one is made in a body of this sex: its place, with only the parts that body has. */
export function placeFor(key: HormoneEnzymeKey, sex: BodySex): HormoneEnzymePlace {
  const place = HORMONE_ENZYME_PLACES[key];
  return place.kind === 'parts' ? { ...place, parts: place.parts.filter((id) => hasPart(id, sex)) } : place;
}
