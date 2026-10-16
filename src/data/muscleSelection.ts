import { listSeparator, tn } from '../i18n';
import { MUSCLE_GROUP_INFO, SUB_MUSCLE_IDS, subMusclesOf, type SubMuscleId } from './muscles';

/** Parses a comma-separated list of detailed muscle ids, ignoring unknown ones. */
export function parseMuscles(param: string | undefined): SubMuscleId[] {
  return (param ?? '').split(',').filter((id): id is SubMuscleId => (SUB_MUSCLE_IDS as readonly string[]).includes(id));
}

/**
 * Short description of a selection: a group's name when all of its muscles are picked,
 * otherwise the individual muscles, e.g. "Chest, Front delts, Side delts".
 */
export function describeMuscles(selected: readonly SubMuscleId[]): string {
  const parts: string[] = [];
  for (const group of MUSCLE_GROUP_INFO) {
    const subs = subMusclesOf(group.id);
    const chosen = subs.filter((s) => selected.includes(s.id));
    if (chosen.length === 0) continue;
    if (chosen.length === subs.length) parts.push(tn(group.label));
    else parts.push(...chosen.map((s) => tn(s.label)));
  }
  return parts.join(listSeparator());
}
