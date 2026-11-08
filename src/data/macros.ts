// Daily calories and macronutrients for one person, estimated from their body, how active they
// are and what they're aiming for. Calories use the Mifflin–St Jeor equation, the one dietitians
// use most for healthy adults, and for teenagers the Institute of Medicine's estimated energy
// requirement for ages 9 to 18, which allows for growing. Protein follows body weight, fat takes a
// share of the calories, carbohydrates fill the rest, and fiber follows the calories.

export type Sex = 'male' | 'female';

/**
 * `factor` multiplies an adult's resting calories; `teen` is the matching physical activity
 * coefficient in the teenage equation (boys, girls), whose top category covers athletes too.
 */
export const ACTIVITY_LEVELS = [
  { value: 'sedentary', label: 'Mostly sitting', detail: 'Desk job, little or no exercise', factor: 1.2, teen: { male: 1.0, female: 1.0 }, proteinPerKg: 1.0 },
  { value: 'light', label: 'Lightly active', detail: 'Exercise 1–3 days a week, or on your feet a lot', factor: 1.375, teen: { male: 1.13, female: 1.16 }, proteinPerKg: 1.2 },
  { value: 'moderate', label: 'Active', detail: 'Exercise 3–5 days a week', factor: 1.55, teen: { male: 1.26, female: 1.31 }, proteinPerKg: 1.4 },
  { value: 'active', label: 'Very active', detail: 'Hard exercise 6–7 days a week', factor: 1.725, teen: { male: 1.42, female: 1.56 }, proteinPerKg: 1.6 },
  { value: 'athlete', label: 'Athlete', detail: 'Training twice a day, or a physical job plus exercise', factor: 1.9, teen: { male: 1.42, female: 1.56 }, proteinPerKg: 1.8 },
] as const;

export type Activity = (typeof ACTIVITY_LEVELS)[number]['value'];

export const GOALS = [
  { value: 'lose', label: 'Lose fat' },
  { value: 'maintain', label: 'Maintain' },
  { value: 'gain', label: 'Build muscle' },
] as const;

export type Goal = (typeof GOALS)[number]['value'];

/** Kilocalories in a kilogram of body fat: what a kilogram lost or gained a week takes, over 7 days. */
export const KCAL_PER_KG = 7700;

/**
 * How fast to lose or gain, a week, in kilograms or pounds as the person weighs themselves, and
 * the pace taken until one is picked. Muscle is built slowly, so gaining goes no faster than about
 * a pound a week.
 */
export const PACES = {
  lose: { kg: [0.25, 0.5, 0.75, 1], lb: [0.5, 1, 1.5, 2], startKg: 0.5 },
  gain: { kg: [0.25, 0.5], lb: [0.5, 1], startKg: 0.25 },
} as const;

/** The kilograms a week for a goal: the one picked, held to what the goal offers, or its starting pace. */
export function paceKgOf(goal: Goal, picked: number | undefined): number {
  if (goal === 'maintain') return 0;
  const paces = PACES[goal];
  if (picked === undefined || !(picked > 0)) return paces.startKg;
  return Math.min(picked, paces.kg[paces.kg.length - 1]);
}

/** What the calculator accepts: teenagers from 13, on their own equation, and adults. */
export const BODY_LIMITS = {
  age: { min: 13, max: 100 },
  heightCm: { min: 120, max: 230 },
  weightKg: { min: 30, max: 300 },
} as const;

export interface Body {
  sex: Sex;
  age: number;
  heightCm: number;
  weightKg: number;
  activity: Activity;
  goal: Goal;
  /** Kilograms a week to lose or gain; unset takes the goal's starting pace. */
  paceKg?: number;
}

export const MACRO_KEYS = ['protein', 'carbs', 'fat', 'fiber'] as const;

export type MacroKey = (typeof MACRO_KEYS)[number];

export function isMacroKey(key: string): key is MacroKey {
  return (MACRO_KEYS as readonly string[]).includes(key);
}

export interface MacroTargets {
  /** Calories a day the body burns at rest (Mifflin–St Jeor), part of `maintenance`. */
  bmr: number;
  /** Calories a day that keep the weight steady. */
  maintenance: number;
  /** Calories a day for the goal. */
  kcal: number;
  /**
   * Kilograms a week the calories lose (below zero) or gain, as they come out: less than picked
   * when the least that's advised without a doctor holds them up, or while still growing.
   */
  paceKg: number;
  /** The calories were held up from the pace picked: at the least advised, or because the body is growing. */
  paceHeld: boolean;
  /** Grams a day. */
  grams: Record<MacroKey, number>;
  /** Grams of protein per kg of body weight. */
  proteinPerKg: number;
  bmi: number;
}

/** Under this age the body is still growing: the teenage equation, and no eating less to lose weight. */
export const ADULT_AGE = 18;

/** Below this, eating less needs a doctor's supervision (unless the body needs less even to stay the same). */
const MIN_KCAL: Record<Sex, number> = { male: 1500, female: 1200 };

/** The brain's daily glucose needs, the recommended minimum of carbohydrates. */
const MIN_CARBS_G = 130;

export function macroTargets({ sex, age, heightCm, weightKg, activity, goal, paceKg }: Body): MacroTargets {
  const level = ACTIVITY_LEVELS.find((a) => a.value === activity) ?? ACTIVITY_LEVELS[0];

  const growing = age < ADULT_AGE;
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161);
  const maintenance = growing
    ? // Estimated energy requirement, ages 9 to 18 (Institute of Medicine, 2005), height in metres,
      // with 25 kcal for growth.
      sex === 'male'
      ? 88.5 - 61.9 * age + level.teen.male * (26.7 * weightKg + 903 * (heightCm / 100)) + 25
      : 135.3 - 30.8 * age + level.teen.female * (10 * weightKg + 934 * (heightCm / 100)) + 25
    : bmr * level.factor;
  // A kilogram a week lost or gained is 7,700 kcal over the week, so 1,100 a day. A growing body
  // isn't put on less than it needs: losing fat holds at what keeps the weight steady.
  const wanted = (goal === 'lose' ? -1 : 1) * paceKgOf(goal, paceKg);
  const change = growing && wanted < 0 ? 0 : (wanted * KCAL_PER_KG) / 7;
  const kcal = Math.max(maintenance + change, Math.min(MIN_KCAL[sex], maintenance));
  const paceOut = ((kcal - maintenance) * 7) / KCAL_PER_KG;

  // Losing fat or building muscle takes more protein, and so does keeping muscle after 65.
  let perKg: number = level.proteinPerKg;
  if (goal !== 'maintain') perKg = Math.max(perKg, 1.6);
  if (age >= 65) perKg = Math.max(perKg, 1.2);
  // Above a BMI of 25, protein follows the weight at a BMI of 25: extra fat doesn't need it.
  const heightM = heightCm / 100;
  const bmi = weightKg / (heightM * heightM);
  const proteinWeight = Math.min(weightKg, 25 * heightM * heightM);
  // At most 35% of the calories, the top of the healthy range.
  const protein = Math.min(proteinWeight * perKg, (kcal * 0.35) / 4);

  // Fat at 30% of the calories, eased toward 20% when that leaves too few carbohydrates.
  const fatKcal = Math.max(kcal * 0.2, Math.min(kcal * 0.3, kcal - protein * 4 - MIN_CARBS_G * 4));
  const carbs = (kcal - protein * 4 - fatKcal) / 4;

  return {
    bmr: Math.round(Math.min(bmr, maintenance) / 10) * 10,
    maintenance: Math.round(maintenance / 10) * 10,
    kcal: Math.round(kcal / 10) * 10,
    paceKg: paceOut,
    paceHeld: Math.abs(paceOut - wanted) > 0.01,
    grams: {
      protein: Math.round(protein),
      carbs: Math.round(carbs),
      fat: Math.round(fatKcal / 9),
      // 14 g per 1,000 kcal, as the US Dietary Guidelines advise.
      fiber: Math.round((kcal / 1000) * 14),
    },
    proteinPerKg: Math.round((protein / weightKg) * 10) / 10,
    bmi,
  };
}

/** Calories per gram. Fiber is left out: most of it isn't digested. */
export const KCAL_PER_GRAM: Record<Exclude<MacroKey, 'fiber'>, number> = { protein: 4, carbs: 4, fat: 9 };

export const CM_PER_INCH = 2.54;
export const KG_PER_POUND = 0.45359237;
