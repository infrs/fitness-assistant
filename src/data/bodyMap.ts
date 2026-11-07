// What each tappable part of the 3D body means in food mode. (Muscles for the
// exercise side live in muscles.ts.)
//
// Nutrient links follow well-established roles (NIH Office of Dietary Supplements
// fact sheets and EU-authorised health claims). Keep the wording modest: these
// nutrients *support normal function*; they don't treat or cure anything.

import type { GlowLayer } from '../components/anatomy/parts';
import type { GroupCamera } from './muscles';
import type { NutrientKey } from './nutrients';
import type { BodySex, OrganAreaId, OrganPartId } from './organs';

/** Body areas in food mode: the ones with named parts on the body, plus whole-body systems. */
export type BodyAreaId = OrganAreaId | 'muscles' | 'skin' | 'blood' | 'energy';

/** How the 3D body shows an area when it's open. */
export type AreaView =
  /** Its named parts (organs.ts) can be picked; the camera frames them and everything else fades. */
  | { kind: 'parts'; camera: GroupCamera; /** Parts the camera frames when the area opens. Default: all. */ frame?: OrganPartId[] }
  /** A whole layer lights up on the full body. */
  | { kind: 'glow'; layer: GlowLayer }
  /** Not a place on the body. */
  | { kind: 'none' };

export interface BodyArea {
  id: BodyAreaId;
  label: string;
  view: AreaView;
  summary: string;
  /** With `sex`, only shown for a body of that sex (the reproductive organs'). */
  nutrients: { key: NutrientKey; why: string; sex?: BodySex }[];
  note?: string;
}

export const BODY_AREAS: readonly BodyArea[] = [
  {
    id: 'bones',
    label: 'Bones & teeth',
    // A whole-body system, like the muscles; the Bones layer is where they're named one by one.
    view: { kind: 'glow', layer: 'bones' },
    summary: 'Bone is living tissue that is rebuilt all the time, so it needs a steady supply of minerals.',
    nutrients: [
      { key: 'calcium', why: 'The main mineral that makes bones and teeth hard.' },
      { key: 'vitaminD', why: 'Lets your gut absorb calcium.' },
      { key: 'vitaminK', why: 'Activates proteins that bind calcium into bone.' },
      { key: 'magnesium', why: 'Part of bone structure, and needed to use vitamin D.' },
      { key: 'phosphorus', why: 'Pairs with calcium to form bone mineral.' },
      { key: 'protein', why: 'Builds the framework that minerals attach to.' },
    ],
  },
  {
    id: 'brain',
    label: 'Brain & nerves',
    view: {
      kind: 'parts',
      camera: { azimuth: -60, frame: 'both' },
      frame: ['frontal_lobe', 'parietal_lobe', 'temporal_lobe', 'occipital_lobe', 'cerebellum', 'brainstem'],
    },
    summary: 'Your brain uses about a fifth of your energy and relies on several nutrients to send signals.',
    nutrients: [
      { key: 'omega3', why: 'DHA is a building block of brain cell membranes.' },
      { key: 'vitaminB12', why: 'Keeps nerve cells and their protective coating healthy.' },
      { key: 'choline', why: 'Used to make acetylcholine, a messenger for memory and muscle control.' },
      { key: 'vitaminB6', why: 'Helps make messengers such as serotonin and dopamine.' },
      { key: 'thiamin', why: 'Helps nerve cells turn glucose into energy.' },
      { key: 'iron', why: 'Supports normal thinking and concentration.' },
    ],
  },
  {
    id: 'eyes',
    label: 'Eyes',
    view: { kind: 'parts', camera: { azimuth: -20, frame: 'both' } },
    summary: 'Seeing depends on light-sensing pigments that your body builds from nutrients.',
    nutrients: [
      { key: 'vitaminA', why: 'Forms the pigment that lets you see in dim light.' },
      { key: 'zinc', why: 'Helps your eyes use vitamin A.' },
      { key: 'omega3', why: 'DHA is concentrated in the retina.' },
      { key: 'riboflavin', why: 'Helps keep vision normal.' },
    ],
  },
  {
    id: 'glands',
    label: 'Hormone glands',
    view: { kind: 'parts', camera: { azimuth: -25, frame: 'both' } },
    summary:
      'Small glands in your head, neck and belly release hormones into your blood: messengers that steer your energy, stress response, sleep, growth and blood calcium.',
    nutrients: [
      { key: 'selenium', why: 'Needed by the enzymes that activate thyroid hormone.' },
      {
        key: 'vitaminC',
        why: 'The adrenal glands hold more vitamin C than almost any other part of the body, and use it to make noradrenaline, which becomes adrenaline.',
      },
      { key: 'vitaminD', why: 'Works with parathyroid hormone to keep your blood calcium steady.' },
      { key: 'magnesium', why: 'Needed to release parathyroid hormone, and for it to work.' },
    ],
    note: 'Iodine matters most for the thyroid. It comes mainly from iodized salt, dairy and seafood. We don’t have food-by-food iodine data yet.',
  },
  {
    id: 'heart',
    label: 'Heart & blood vessels',
    view: {
      kind: 'parts',
      camera: { azimuth: 15, frame: 'both' },
      frame: ['right_atrium', 'right_ventricle', 'left_atrium', 'left_ventricle', 'coronary_arteries', 'pulmonary_arteries'],
    },
    summary: 'Your heart beats about 100,000 times a day. Some nutrients help keep it and your blood pressure in good shape.',
    nutrients: [
      { key: 'potassium', why: 'Helps keep blood pressure in a healthy range.' },
      { key: 'omega3', why: 'EPA and DHA support normal heart function.' },
      { key: 'fiber', why: 'Soluble fiber helps lower LDL cholesterol.' },
      { key: 'magnesium', why: 'Helps keep a steady heart rhythm.' },
      { key: 'thiamin', why: 'Needed for normal heart function.' },
    ],
  },
  {
    id: 'lungs',
    label: 'Lungs',
    view: { kind: 'parts', camera: { azimuth: -20, frame: 'both' } },
    summary: 'Your lungs take in about 10,000 liters of air a day, passing oxygen into your blood and carrying carbon dioxide out.',
    nutrients: [
      { key: 'vitaminC', why: 'An antioxidant in the thin fluid that lines the lungs.' },
      { key: 'vitaminA', why: 'Keeps the lining of the airways healthy.' },
      { key: 'vitaminE', why: 'Helps protect lung cells from damage.' },
    ],
    note: 'Not smoking and staying active matter far more for your lungs than any nutrient.',
  },
  {
    id: 'liver',
    label: 'Liver',
    view: { kind: 'parts', camera: { azimuth: -30, frame: 'both' } },
    summary: 'Your liver processes nutrients, stores energy and filters your blood.',
    nutrients: [{ key: 'choline', why: 'Helps the liver process fat and move it out.' }],
    note: 'Limiting alcohol and added sugar matters more for your liver than any single nutrient.',
  },
  {
    id: 'digestion',
    label: 'Stomach & gut',
    view: {
      kind: 'parts',
      camera: { azimuth: 0, frame: 'both' },
      // The gut; the tongue and salivary glands up in the head can be picked from the list.
      frame: [
        'esophagus',
        'stomach',
        'duodenum',
        'small_intestine',
        'appendix',
        'ascending_colon',
        'transverse_colon',
        'descending_colon',
        'sigmoid_colon',
        'pancreas',
      ],
    },
    summary: 'Your gut breaks down food and is home to trillions of helpful bacteria.',
    nutrients: [{ key: 'fiber', why: 'Feeds healthy gut bacteria and keeps digestion regular.' }],
    note: 'Add fiber gradually and drink enough water.',
  },
  {
    id: 'kidneys',
    label: 'Kidneys & bladder',
    view: { kind: 'parts', camera: { azimuth: -30, frame: 'both' } },
    summary:
      'Your two kidneys filter all of your blood dozens of times a day, keeping what you need and sending waste, extra water and salt out as urine.',
    nutrients: [
      { key: 'water', why: 'Keeps urine dilute, so minerals are less likely to form stones.' },
      { key: 'potassium', why: 'Fruit and vegetables rich in it help keep blood pressure down, which protects the kidneys’ tiny filters.' },
      { key: 'calcium', why: 'Calcium in a meal binds oxalate in the gut, so less of it reaches the kidneys to form stones.' },
      { key: 'sodium', why: 'Too much raises blood pressure and puts more calcium into the urine, both hard on the kidneys.' },
      {
        key: 'oxalate',
        why: 'Most kidney stones are calcium oxalate. If you’ve had them, go easy on high-oxalate foods like spinach, rhubarb and nuts.',
      },
    ],
    note: 'If you have kidney disease, your doctor may ask you to limit protein, potassium or phosphorus. Follow their advice over these general tips.',
  },
  {
    id: 'reproductive',
    label: 'Reproductive organs',
    view: { kind: 'parts', camera: { azimuth: -30, frame: 'both' } },
    summary:
      'The ovaries or testes make eggs or sperm, and the sex hormones that shape the body from puberty on. The body shows the organs of the sex picked in the settings.',
    nutrients: [
      { key: 'zinc', why: 'Supports normal fertility and reproduction.' },
      { key: 'selenium', why: 'Needed to make healthy sperm.', sex: 'male' },
      { key: 'folate', why: 'Getting enough before and early in pregnancy helps the baby’s spine and brain form normally.', sex: 'female' },
      { key: 'iron', why: 'Replaces the iron lost in monthly periods.', sex: 'female' },
    ],
  },
  {
    id: 'immunity',
    label: 'Immune system',
    view: {
      kind: 'parts',
      camera: { azimuth: 0, frame: 'both' },
      frame: ['thymus', 'spleen', 'palatine_tonsils', 'head_neck_lymph_nodes', 'thoracic_lymph_nodes', 'abdominal_pelvic_lymph_nodes'],
    },
    summary: 'Your thymus, spleen, tonsils and hundreds of lymph nodes make and train immune cells, which need a range of vitamins and minerals to do their job.',
    nutrients: [
      { key: 'vitaminC', why: 'Supports immune cells and protects them from damage.' },
      { key: 'vitaminD', why: 'Helps immune cells respond to germs.' },
      { key: 'zinc', why: 'Needed for immune cells to develop and work.' },
      { key: 'vitaminA', why: 'Keeps the protective linings of your gut and airways healthy.' },
      { key: 'selenium', why: 'Supports antioxidant defenses in immune cells.' },
      { key: 'vitaminB6', why: 'Helps your body make immune cells.' },
    ],
  },
  {
    id: 'muscles',
    label: 'Muscles',
    view: { kind: 'glow', layer: 'muscles' },
    summary: 'Muscles need building material to grow and minerals to contract and relax.',
    nutrients: [
      { key: 'protein', why: 'Provides the amino acids to build and repair muscle.' },
      { key: 'potassium', why: 'Needed for every muscle contraction.' },
      { key: 'magnesium', why: 'Helps muscles relax after contracting.' },
      { key: 'calcium', why: 'Triggers muscle contraction.' },
      { key: 'vitaminD', why: 'Supports normal muscle strength.' },
    ],
  },
  {
    id: 'skin',
    label: 'Skin',
    view: { kind: 'glow', layer: 'skin' },
    summary: 'Your skin renews itself every few weeks and needs nutrients to stay strong and heal.',
    nutrients: [
      { key: 'vitaminC', why: 'Needed to make collagen, which keeps skin firm.' },
      { key: 'vitaminA', why: 'Helps skin cells renew.' },
      { key: 'zinc', why: 'Supports wound healing.' },
      { key: 'vitaminE', why: 'Helps protect skin cells from damage.' },
      { key: 'niacin', why: 'Helps keep skin healthy.' },
    ],
  },
  {
    id: 'blood',
    label: 'Blood',
    view: { kind: 'glow', layer: 'vessels' },
    summary: 'Red blood cells carry oxygen everywhere, and your body makes millions of new ones every second.',
    nutrients: [
      { key: 'iron', why: 'Builds hemoglobin, which carries oxygen.' },
      { key: 'vitaminB12', why: 'Needed to make healthy red blood cells.' },
      { key: 'folate', why: 'Needed to make new red blood cells.' },
      { key: 'vitaminB6', why: 'Helps make hemoglobin.' },
      { key: 'copper', why: 'Helps your body use iron.' },
      { key: 'vitaminK', why: 'Makes blood clot when you get a cut.' },
    ],
  },
  {
    id: 'energy',
    label: 'Energy & tiredness',
    view: { kind: 'none' },
    summary: 'Several vitamins and minerals help turn food into energy. Running low on them can leave you tired.',
    nutrients: [
      { key: 'iron', why: 'Low iron is a common cause of tiredness.' },
      { key: 'vitaminB12', why: 'Low levels can cause fatigue.' },
      { key: 'magnesium', why: 'Helps turn food into usable energy.' },
      { key: 'folate', why: 'Low levels can cause tiredness.' },
      { key: 'riboflavin', why: 'Helps release energy from food.' },
      { key: 'niacin', why: 'Helps release energy from food.' },
    ],
    note: 'If you feel tired all the time, see a doctor. A blood test can show whether you’re low on something.',
  },
];

export const BODY_AREA_BY_ID = Object.fromEntries(BODY_AREAS.map((a) => [a.id, a])) as Record<BodyAreaId, BodyArea>;
