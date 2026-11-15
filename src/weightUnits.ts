// Weights on the bar and on the scale in the unit the person chose in the settings: kilograms or
// pounds. The journal always keeps kilograms.

import { formatNumber } from './data/format';
import { KG_PER_POUND } from './data/macros';
import { t } from './i18n';
import { useProfileSelect, type ProfileState } from './profile';

export type WeightUnit = 'kg' | 'lb';

export function useWeightUnit(): WeightUnit {
  return useProfileSelect(weightUnitOf);
}
const weightUnitOf = (profile: ProfileState): WeightUnit => (profile.units === 'us' ? 'lb' : 'kg');

/** Kilograms in the unit shown, rounded to a tenth. */
export function shownWeight(kg: number, unit: WeightUnit): number {
  return Math.round((unit === 'lb' ? kg / KG_PER_POUND : kg) * 10) / 10;
}

/** A weight typed in the unit shown, in kilograms. */
export function kgOf(value: number, unit: WeightUnit): number {
  return unit === 'lb' ? value * KG_PER_POUND : value;
}

/** "kg" or "lb", in the app's language. */
export const unitLabel = (unit: WeightUnit) => (unit === 'lb' ? t('lb') : t('kg'));

/** "62.5 kg" or "137.8 lb". */
export function weightText(kg: number, unit: WeightUnit): string {
  return `${formatNumber(shownWeight(kg, unit))} ${unitLabel(unit)}`;
}
