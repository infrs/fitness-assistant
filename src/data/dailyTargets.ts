// A day's target for the nutrients the app measures against a day: what a person of their age and
// sex needs, from the US Dietary Reference Intakes (National Academies; the RDA, or the Adequate
// Intake where there's no RDA, and the 2019 figures for potassium and sodium), for the age groups
// the calculator covers: 9–13 (for 13), 14–18, 19–30, 31–50, 51–70 and 71 and over.
// Until sex or age is set it falls back on the FDA Daily Value; with only one of them set, it
// takes the larger need of the two sexes, or an adult's of 31–50.
// - EPA + DHA: 250 mg, the amount EFSA and most heart guidelines give for adults.
// - Essential amino acids: the WHO/FAO/UNU 2007 requirements in mg per kg of body weight a day,
//   for the person's weight from the macro calculator, or 70 kg.
// - Sugars and the other fats to keep low: the Daily Value's limits, which don't change.

import type { Sex } from './macros';
import type { NutrientDef, NutrientKey } from './nutrients';

export interface Target {
  amount: number;
  /** An upper limit to stay under, not a target to reach. */
  limit: boolean;
}

/** What the needs depend on; null for what isn't set. */
export interface Person {
  sex: Sex | null;
  age: number | null;
  weightKg: number | null;
  /** The person's own daily needs, set by hand, which replace the worked-out ones. */
  custom?: Partial<Record<NutrientKey, number>>;
}

/** The age groups of the reference intakes, by their youngest age. */
const AGE_GROUPS = [9, 14, 19, 31, 51, 71] as const;

/** [male, female] for each age group in AGE_GROUPS. */
type ByAge = readonly [number, number][];

const same = (...amounts: number[]): ByAge => amounts.map((a) => [a, a] as [number, number]);

const NEEDS: Partial<Record<NutrientKey, ByAge>> = {
  vitaminA: [[600, 600], [900, 700], [900, 700], [900, 700], [900, 700], [900, 700]],
  thiamin: [[0.9, 0.9], [1.2, 1.0], [1.2, 1.1], [1.2, 1.1], [1.2, 1.1], [1.2, 1.1]],
  riboflavin: [[0.9, 0.9], [1.3, 1.0], [1.3, 1.1], [1.3, 1.1], [1.3, 1.1], [1.3, 1.1]],
  niacin: [[12, 12], [16, 14], [16, 14], [16, 14], [16, 14], [16, 14]],
  pantothenicAcid: same(4, 5, 5, 5, 5, 5),
  vitaminB6: [[1.0, 1.0], [1.3, 1.2], [1.3, 1.3], [1.3, 1.3], [1.7, 1.5], [1.7, 1.5]],
  folate: same(300, 400, 400, 400, 400, 400),
  vitaminB12: same(1.8, 2.4, 2.4, 2.4, 2.4, 2.4),
  vitaminC: [[45, 45], [75, 65], [90, 75], [90, 75], [90, 75], [90, 75]],
  vitaminD: same(15, 15, 15, 15, 15, 20),
  vitaminE: same(11, 15, 15, 15, 15, 15),
  vitaminK: [[60, 60], [75, 75], [120, 90], [120, 90], [120, 90], [120, 90]],
  choline: [[375, 375], [550, 400], [550, 425], [550, 425], [550, 425], [550, 425]],
  calcium: [[1300, 1300], [1300, 1300], [1000, 1000], [1000, 1000], [1000, 1200], [1200, 1200]],
  phosphorus: same(1250, 1250, 700, 700, 700, 700),
  magnesium: [[240, 240], [410, 360], [400, 310], [420, 320], [420, 320], [420, 320]],
  potassium: [[2500, 2300], [3000, 2300], [3400, 2600], [3400, 2600], [3400, 2600], [3400, 2600]],
  sodium: same(1800, 2300, 2300, 2300, 2300, 2300),
  // The 2005 Adequate Intake, set to match sodium's of the time, as nearly all chloride comes with it.
  chloride: same(2300, 2300, 2300, 2300, 2000, 1800),
  iron: [[8, 8], [11, 15], [8, 18], [8, 18], [8, 8], [8, 8]],
  zinc: [[8, 8], [11, 9], [11, 8], [11, 8], [11, 8], [11, 8]],
  copper: same(0.7, 0.89, 0.9, 0.9, 0.9, 0.9),
  manganese: [[1.9, 1.6], [2.2, 1.6], [2.3, 1.8], [2.3, 1.8], [2.3, 1.8], [2.3, 1.8]],
  selenium: same(40, 55, 55, 55, 55, 55),
  omega3Ala: [[1.2, 1.0], [1.6, 1.1], [1.6, 1.1], [1.6, 1.1], [1.6, 1.1], [1.6, 1.1]],
  omega6: [[12, 10], [16, 11], [17, 12], [17, 12], [14, 11], [14, 11]],
  biotin: same(20, 25, 30, 30, 30, 30),
  chromium: [[25, 21], [35, 24], [35, 25], [35, 25], [30, 20], [30, 20]],
  fluoride: [[2, 2], [3, 3], [4, 3], [4, 3], [4, 3], [4, 3]],
  iodine: same(120, 150, 150, 150, 150, 150),
  // Total water from drinks and food, in grams (a gram is a millilitre).
  water: [[2400, 2100], [3300, 2300], [3700, 2700], [3700, 2700], [3700, 2700], [3700, 2700]],
};

/** Where there's no need set until sex or age is: an adult's, the larger of the two sexes. */
const ADULT_DEFAULTS: Partial<Record<NutrientKey, number>> = { fluoride: 4, water: 3700 };

/** WHO/FAO/UNU (2007) adult requirements, mg per kg a day. */
const AMINO_MG_PER_KG: Partial<Record<NutrientKey, number>> = {
  histidine: 10,
  isoleucine: 20,
  leucine: 39,
  lysine: 30,
  methionine: 10.4,
  phenylalanine: 25,
  threonine: 15,
  tryptophan: 4,
  valine: 26,
};

/** Added sugar's limit; the food data has only total sugars, so it shows against this as a guide. */
const SUGARS_GUIDE_G = 50;

/** The age an adult's needs are taken for when the age isn't set. */
const UNSET_AGE = 31;

/** The need (or, for sodium, the limit) for this person, or undefined until sex or age is set. */
function needOf(key: NutrientKey, person: Person): number | undefined {
  const table = NEEDS[key];
  if (!table || (person.sex === null && person.age === null)) return undefined;
  const age = person.age ?? UNSET_AGE;
  let group = 0;
  AGE_GROUPS.forEach((from, i) => {
    if (age >= from) group = i;
  });
  const [male, female] = table[group];
  if (person.sex === 'male') return male;
  if (person.sex === 'female') return female;
  return key === 'sodium' ? Math.min(male, female) : Math.max(male, female);
}

/** The person's need of a nutrient: their own where they've set one, otherwise the worked-out one. */
export function targetOf(def: NutrientDef, person: Person): Target | null {
  const base = standardTargetOf(def, person);
  const own = person.custom?.[def.key];
  if (own !== undefined && own > 0) return { amount: own, limit: base?.limit ?? !!def.limit };
  return base;
}

/** The need for this person's age, sex and weight, leaving out anything they've set by hand. */
export function standardTargetOf(def: NutrientDef, person: Person): Target | null {
  const need = needOf(def.key, person);
  switch (def.key) {
    case 'omega3Ala':
      return { amount: need ?? 1.6, limit: false };
    case 'omega6':
      return { amount: need ?? 17, limit: false };
    case 'omega3':
      return { amount: 0.25, limit: false };
    case 'sugars':
      return { amount: SUGARS_GUIDE_G, limit: true };
    case 'transFat':
      return null;
  }
  const perKg = AMINO_MG_PER_KG[def.key];
  if (perKg) return { amount: perKg * (person.weightKg && person.weightKg > 20 ? person.weightKg : 70), limit: false };
  if (need !== undefined) return { amount: need, limit: !!def.limit };
  if (def.dv) return { amount: def.dv, limit: !!def.limit };
  const adult = ADULT_DEFAULTS[def.key];
  return adult ? { amount: adult, limit: false } : null;
}

/** Whether the needs are the person's own (sex or age set), not the standard Daily Values. */
export const isPersonal = (person: Person) => person.sex !== null || person.age !== null;
