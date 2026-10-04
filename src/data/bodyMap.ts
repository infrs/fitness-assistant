// What each tappable part of the 3D body means in the app.
//
// Nutrient links follow well-established roles (NIH Office of Dietary Supplements
// fact sheets and EU-authorised health claims). Keep the wording modest: these
// nutrients *support normal function*; they don't treat or cure anything.

import type { ModelOrganId, MuscleGroupId, ViewSide } from '../components/anatomy/parts';
import type { NutrientKey } from './nutrients';
import type { Muscle } from './types';

export interface MuscleGroupInfo {
  id: MuscleGroupId;
  label: string;
  /** Muscle name in the exercise data. */
  muscle: Muscle;
  /** Side of the body where it's easiest to see. */
  side: ViewSide;
}

export const MUSCLE_GROUP_INFO: readonly MuscleGroupInfo[] = [
  { id: 'chest', label: 'Chest', muscle: 'chest', side: 'front' },
  { id: 'shoulders', label: 'Shoulders', muscle: 'shoulders', side: 'front' },
  { id: 'biceps', label: 'Biceps', muscle: 'biceps', side: 'front' },
  { id: 'forearms', label: 'Forearms', muscle: 'forearms', side: 'front' },
  { id: 'abdominals', label: 'Abs', muscle: 'abdominals', side: 'front' },
  { id: 'quadriceps', label: 'Quads', muscle: 'quadriceps', side: 'front' },
  { id: 'adductors', label: 'Inner thighs', muscle: 'adductors', side: 'front' },
  { id: 'neck', label: 'Neck', muscle: 'neck', side: 'front' },
  { id: 'traps', label: 'Traps', muscle: 'traps', side: 'back' },
  { id: 'middle_back', label: 'Middle back', muscle: 'middle back', side: 'back' },
  { id: 'lats', label: 'Lats', muscle: 'lats', side: 'back' },
  { id: 'lower_back', label: 'Lower back', muscle: 'lower back', side: 'back' },
  { id: 'triceps', label: 'Triceps', muscle: 'triceps', side: 'back' },
  { id: 'glutes', label: 'Glutes', muscle: 'glutes', side: 'back' },
  { id: 'abductors', label: 'Outer hips', muscle: 'abductors', side: 'back' },
  { id: 'hamstrings', label: 'Hamstrings', muscle: 'hamstrings', side: 'back' },
  { id: 'calves', label: 'Calves', muscle: 'calves', side: 'back' },
];

export const MUSCLE_GROUP_BY_ID = Object.fromEntries(MUSCLE_GROUP_INFO.map((g) => [g.id, g])) as Record<
  MuscleGroupId,
  MuscleGroupInfo
>;

export const MUSCLE_GROUP_BY_MUSCLE = Object.fromEntries(MUSCLE_GROUP_INFO.map((g) => [g.muscle, g])) as Record<
  Muscle,
  MuscleGroupInfo
>;

// ---------------------------------------------------------------------------

/** Body areas in food mode: organs you can tap, plus whole-body systems shown as buttons. */
export type BodyAreaId =
  | Exclude<ModelOrganId, 'lungs'>
  | 'bones'
  | 'muscles'
  | 'skin'
  | 'blood'
  | 'immunity'
  | 'energy';

export interface BodyArea {
  id: BodyAreaId;
  label: string;
  /** True when the area can be tapped on the 3D body. */
  onBody: boolean;
  summary: string;
  nutrients: { key: NutrientKey; why: string }[];
  note?: string;
}

export const BODY_AREAS: readonly BodyArea[] = [
  {
    id: 'bones',
    label: 'Bones & teeth',
    onBody: true,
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
    onBody: true,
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
    onBody: true,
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
    onBody: true,
    summary: 'This small gland in your neck makes hormones that set how fast your body uses energy.',
    nutrients: [{ key: 'selenium', why: 'Needed by the enzymes that activate thyroid hormone.' }],
    note: 'Iodine matters most for the thyroid. It comes mainly from iodized salt, dairy and seafood. We don’t have food-by-food iodine data yet.',
  },
  {
    id: 'heart',
    label: 'Heart & blood vessels',
    onBody: true,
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
    id: 'liver',
    label: 'Liver',
    onBody: true,
    summary: 'Your liver processes nutrients, stores energy and filters your blood.',
    nutrients: [{ key: 'choline', why: 'Helps the liver process fat and move it out.' }],
    note: 'Limiting alcohol and added sugar matters more for your liver than any single nutrient.',
  },
  {
    id: 'digestion',
    label: 'Stomach & gut',
    onBody: true,
    summary: 'Your gut breaks down food and is home to trillions of helpful bacteria.',
    nutrients: [{ key: 'fiber', why: 'Feeds healthy gut bacteria and keeps digestion regular.' }],
    note: 'Add fiber gradually and drink enough water.',
  },
  {
    id: 'muscles',
    label: 'Muscles',
    onBody: false,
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
    onBody: false,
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
    onBody: false,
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
    id: 'immunity',
    label: 'Immune system',
    onBody: false,
    summary: 'Your immune cells need a range of vitamins and minerals to do their job.',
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
    id: 'energy',
    label: 'Energy & tiredness',
    onBody: false,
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
