// Daily calories and macronutrients for one person, estimated from their body, how active they
// are and what they're aiming for. Calories use the Mifflin–St Jeor equation, the one dietitians
// use most for healthy adults. Protein follows body weight, fat takes a share of the calories,
// carbohydrates fill the rest, and fiber follows the calories.

export type Sex = 'male' | 'female';

export const ACTIVITY_LEVELS = [
  { value: 'sedentary', label: 'Mostly sitting', detail: 'Desk job, little or no exercise', factor: 1.2, proteinPerKg: 1.0 },
  { value: 'light', label: 'Lightly active', detail: 'Exercise 1–3 days a week, or on your feet a lot', factor: 1.375, proteinPerKg: 1.2 },
  { value: 'moderate', label: 'Active', detail: 'Exercise 3–5 days a week', factor: 1.55, proteinPerKg: 1.4 },
  { value: 'active', label: 'Very active', detail: 'Hard exercise 6–7 days a week', factor: 1.725, proteinPerKg: 1.6 },
  { value: 'athlete', label: 'Athlete', detail: 'Training twice a day, or a physical job plus exercise', factor: 1.9, proteinPerKg: 1.8 },
] as const;

export type Activity = (typeof ACTIVITY_LEVELS)[number]['value'];

export const GOALS = [
  { value: 'lose', label: 'Lose fat', calories: 0.8 },
  { value: 'maintain', label: 'Maintain', calories: 1 },
  { value: 'gain', label: 'Build muscle', calories: 1.1 },
] as const;

export type Goal = (typeof GOALS)[number]['value'];

/** What the calculator accepts: Mifflin–St Jeor was made for adults. */
export const BODY_LIMITS = {
  age: { min: 18, max: 100 },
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
}

export const MACRO_KEYS = ['protein', 'carbs', 'fat', 'fiber'] as const;

export type MacroKey = (typeof MACRO_KEYS)[number];

export function isMacroKey(key: string): key is MacroKey {
  return (MACRO_KEYS as readonly string[]).includes(key);
}

export interface MacroTargets {
  /** Calories a day that keep the weight steady. */
  maintenance: number;
  /** Calories a day for the goal. */
  kcal: number;
  /** Grams a day. */
  grams: Record<MacroKey, number>;
  /** Grams of protein per kg of body weight. */
  proteinPerKg: number;
  bmi: number;
}

/** Below this, eating less needs a doctor's supervision (unless the body needs less even to stay the same). */
const MIN_KCAL: Record<Sex, number> = { male: 1500, female: 1200 };

/** The brain's daily glucose needs, the recommended minimum of carbohydrates. */
const MIN_CARBS_G = 130;

export function macroTargets({ sex, age, heightCm, weightKg, activity, goal }: Body): MacroTargets {
  const level = ACTIVITY_LEVELS.find((a) => a.value === activity) ?? ACTIVITY_LEVELS[0];
  const aim = GOALS.find((g) => g.value === goal) ?? GOALS[1];

  const resting = 10 * weightKg + 6.25 * heightCm - 5 * age + (sex === 'male' ? 5 : -161);
  const maintenance = resting * level.factor;
  const kcal = Math.max(maintenance * aim.calories, Math.min(MIN_KCAL[sex], maintenance));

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
    maintenance: Math.round(maintenance / 10) * 10,
    kcal: Math.round(kcal / 10) * 10,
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
