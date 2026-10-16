// What each tappable part of the 3D body means in food mode. (Muscles for the
// exercise side live in muscles.ts.)
//
// Nutrient links follow well-established roles (NIH Office of Dietary Supplements
// fact sheets and EU-authorised health claims). Keep the wording modest: these
// nutrients *support normal function*; they don't treat or cure anything.

import type { GlowLayer } from '../components/anatomy/parts';
import type { GroupCamera } from './muscles';
import type { NutrientKey } from './nutrients';
import type { OrganAreaId, OrganPartId } from './organs';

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
  nutrients: { key: NutrientKey; why: string }[];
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
    id: 'thyroid',
    label: 'Thyroid',
    view: { kind: 'parts', camera: { azimuth: -25, frame: 'both' } },
    summary: 'This small gland in your neck makes hormones that set how fast your body uses energy.',
    nutrients: [{ key: 'selenium', why: 'Needed by the enzymes that activate thyroid hormone.' }],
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
    view: { kind: 'parts', camera: { azimuth: 0, frame: 'both' } },
    summary: 'Your gut breaks down food and is home to trillions of helpful bacteria.',
    nutrients: [{ key: 'fiber', why: 'Feeds healthy gut bacteria and keeps digestion regular.' }],
    note: 'Add fiber gradually and drink enough water.',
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
