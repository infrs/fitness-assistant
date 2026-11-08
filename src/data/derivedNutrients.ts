// Nutrients USDA doesn't measure but that can be worked out from what it does, for every food,
// USDA's and the person's own alike. Keep this file free of React Native imports: like
// nutrients.ts, it's plain data and arithmetic.

import type { NutrientKey } from './nutrients';

type Per100g = Partial<Record<NutrientKey, number>>;

/** Grams of chlorine for each gram of sodium in salt (sodium chloride): their atomic weights. */
const CHLORIDE_PER_SODIUM = 35.45 / 22.99;

const round = (n: number) => (n === 0 ? 0 : Number(n.toPrecision(3)));

/**
 * The amounts with what can be worked out added, where they aren't already there: chloride, from
 * the sodium, since nearly all the chloride in food comes with sodium, as salt.
 */
export function withDerived(per100g: Per100g): Per100g {
  const out = { ...per100g };
  if (out.chloride === undefined && out.sodium !== undefined) out.chloride = round(out.sodium * CHLORIDE_PER_SODIUM);
  return out;
}
