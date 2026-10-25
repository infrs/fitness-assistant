import type { Food } from './foods';
import type { NutrientKey } from './nutrients';

// How well a food's protein covers the essential amino acids, using the WHO/FAO/UNU (2007)
// adult scoring pattern: mg of each essential amino acid needed per gram of protein.
// Methionine and phenylalanine are scored together with cystine and tyrosine, which the
// body makes from them.

interface Requirement {
  label: string;
  /** Amino acid to suggest when this one is limiting; its foods list opens from the food page. */
  key: NutrientKey;
  parts: NutrientKey[];
  mgPerGram: number;
}

const PATTERN: readonly Requirement[] = [
  { label: 'histidine', key: 'histidine', parts: ['histidine'], mgPerGram: 15 },
  { label: 'isoleucine', key: 'isoleucine', parts: ['isoleucine'], mgPerGram: 30 },
  { label: 'leucine', key: 'leucine', parts: ['leucine'], mgPerGram: 59 },
  { label: 'lysine', key: 'lysine', parts: ['lysine'], mgPerGram: 45 },
  { label: 'methionine', key: 'methionine', parts: ['methionine', 'cystine'], mgPerGram: 22 },
  { label: 'phenylalanine', key: 'phenylalanine', parts: ['phenylalanine', 'tyrosine'], mgPerGram: 38 },
  { label: 'threonine', key: 'threonine', parts: ['threonine'], mgPerGram: 23 },
  { label: 'tryptophan', key: 'tryptophan', parts: ['tryptophan'], mgPerGram: 6 },
  { label: 'valine', key: 'valine', parts: ['valine'], mgPerGram: 39 },
];

/** Below this, the protein is too small a part of the food for a score to mean much. */
const MIN_PROTEIN_G_PER_100G = 2;

export type ProteinQuality =
  | { complete: true }
  | { complete: false; limiting: { label: string; key: NutrientKey; fraction: number } };

/**
 * Undefined when the food has too little protein or USDA lacks the amino acid data to tell.
 * Where USDA left an amino acid out or got it wrong, an estimate from the same food's other
 * cuts stands in.
 */
export function proteinQuality(food: Food): ProteinQuality | undefined {
  const protein = food.per100g.protein;
  if (protein === undefined || protein < MIN_PROTEIN_G_PER_100G) return undefined;

  let lowest: { requirement: Requirement; fraction: number } | undefined;
  for (const requirement of PATTERN) {
    let mg = 0;
    let unknown = false;
    for (const part of requirement.parts) {
      const value = food.aminoEstimates?.[part] ?? food.per100g[part];
      if (value === undefined) unknown = true;
      else mg += value;
    }
    const fraction = mg / protein / requirement.mgPerGram;
    // A part without a figure can only add to the rest, so enough without it is enough.
    if (unknown && fraction < 1) return undefined;
    if (!lowest || fraction < lowest.fraction) lowest = { requirement, fraction };
  }
  if (!lowest || lowest.fraction >= 1) return { complete: true };
  const { label, key } = lowest.requirement;
  return { complete: false, limiting: { label, key, fraction: lowest.fraction } };
}
