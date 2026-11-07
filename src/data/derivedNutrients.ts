// Nutrients USDA doesn't measure but that can be worked out from what it does, for every food,
// USDA's and the person's own alike. Keep this file free of React Native imports: like
// nutrients.ts, it's plain data and arithmetic.

import type { NutrientKey } from './nutrients';

type Per100g = Partial<Record<NutrientKey, number>>;

/** Grams of chlorine for each gram of sodium in salt (sodium chloride): their atomic weights. */
const CHLORIDE_PER_SODIUM = 35.45 / 22.99;

/** Milligrams in a milliequivalent of bicarbonate (HCO₃⁻). */
const MG_PER_MEQ_BICARBONATE = 61.02;

const round = (n: number) => (n === 0 ? 0 : Number(n.toPrecision(3)));

/**
 * A food's potential renal acid load per 100 g, in milliequivalents (Remer and Manz, 1995):
 * the acid its protein and phosphorus leave, less the base its potassium, magnesium and calcium
 * leave. Below zero, the food leaves base. Null when any of the five isn't known.
 */
export function pralOf(per100g: Per100g): number | null {
  const { protein, phosphorus, potassium, magnesium, calcium } = per100g;
  if (protein === undefined || phosphorus === undefined || potassium === undefined || magnesium === undefined || calcium === undefined) return null;
  return 0.49 * protein + 0.037 * phosphorus - 0.021 * potassium - 0.026 * magnesium - 0.013 * calcium;
}

/**
 * The amounts with what can be worked out added, where they aren't already there:
 * - chloride, from the sodium: nearly all the chloride in food comes with sodium, as salt;
 * - bicarbonate, the base the body makes from the food, from its acid load (pralOf); none for a
 *   food that leaves acid instead.
 */
export function withDerived(per100g: Per100g): Per100g {
  const out = { ...per100g };
  if (out.chloride === undefined && out.sodium !== undefined) out.chloride = round(out.sodium * CHLORIDE_PER_SODIUM);
  if (out.bicarbonate === undefined) {
    const pral = pralOf(out);
    if (pral !== null) out.bicarbonate = round(Math.max(0, -pral) * MG_PER_MEQ_BICARBONATE);
  }
  return out;
}
