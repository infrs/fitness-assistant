// Plain text for the share sheet (see share.ts for the teasers): a plan's session, and a whole day of the journal, so they can be
// sent in a message or saved in a note. Nothing is sent anywhere by the app; the phone's own share
// sheet does it.

import { Share } from 'react-native';
import { amountText } from './components/eat/Amount';
import { kcalOf, MEALS, totalsOf } from './data/foodBenefits';
import { servingText } from './data/foods';
import { formatNumber } from './data/format';
import type { DayLog, LoggedSet } from './data/journal';
import type { Session } from './data/planner';
import { dateOf, dayTitle } from './dates';
import { t, tn } from './i18n';
import { waterText } from './water';
import { weightText, type WeightUnit } from './weightUnits';

/** Opens the phone's share sheet with the text. */
export function shareText(text: string, title?: string) {
  Share.share({ message: text, title }).catch(() => {});
}

/** A dose as it's written in the plan: "4 sets × 8–12 reps · 20 kg". */
function doseLine(sets: number, reps: string, kg: number | undefined, bodyweight: boolean | undefined, unit: WeightUnit): string {
  const dose = /s$/.test(reps) ? t('{sets} rounds of {reps}', { sets, reps }) : t('{sets} sets × {reps} reps', { sets, reps });
  return dose + (bodyweight ? ` · ${t('Body weight')}` : kg ? ` · ${weightText(kg, unit)}` : '');
}

/** A session of the plan: its name, what it trains and each exercise with its dose, numbered. */
export function sessionText(session: Session, unit: WeightUnit, day?: string): string {
  const lines = [t(session.name)];
  if (day) lines.push(day);
  if (session.trains) lines.push(t(session.trains));
  lines.push('');
  session.exercises.forEach(({ exercise, sets, reps, kg, bodyweight, rest }, i) => {
    lines.push(`${i + 1}. ${tn(exercise.name)}`);
    lines.push(`   ${doseLine(sets, reps, kg, bodyweight, unit)}${rest ? ` · ${t('rest {n} s', { n: rest })}` : ''}`);
  });
  if (!session.exercises.length) lines.push(t('No exercises yet.'));
  return lines.join('\n');
}

/** Every set: "20 kg × 10, 10, 8"; "10 × 20 kg, 8 × 22 kg" when the weight changed; "45 s, 30 s" for holds. */
function setsLine(sets: LoggedSet[], unit: WeightUnit, seconds: boolean | undefined): string {
  const count = (n: number) => (seconds ? t('{n} s', { n }) : String(n));
  const weights = new Set(sets.map((s) => s.kg ?? 0));
  if (weights.size > 1) return sets.map((s) => (s.kg ? `${count(s.reps)} × ${weightText(s.kg, unit)}` : count(s.reps))).join(', ');
  const kg = sets[0]?.kg;
  const all = sets.map((s) => count(s.reps)).join(', ');
  if (kg) return `${weightText(kg, unit)} × ${all}`;
  return seconds ? all : t('{reps} reps', { reps: all });
}

/**
 * The whole of a day: weight, every exercise with every set, cardio, every food by meal with the
 * day's totals, water, and the note.
 */
export function dayText(date: string, log: DayLog | undefined, options: { unit: WeightUnit; foodUnit: 'g' | 'oz'; flOz: boolean }): string {
  const { unit, foodUnit, flOz } = options;
  const lines = [dayTitle(dateOf(date))];
  if (log?.bodyWeight) lines.push(`${t('Weight')}: ${weightText(log.bodyWeight, unit)}`);

  const workout = log?.workout;
  const cardio = log?.cardio ?? [];
  if (workout || cardio.length) {
    lines.push('', `— ${t('Training')} —`);
    if (workout) {
      lines.push(t(workout.name));
      for (const [i, done] of workout.exercises.filter((e) => e.sets.length).entries()) {
        lines.push(`${i + 1}. ${tn(done.exercise.name)}`);
        lines.push(`   ${done.sets.length === 1 ? t('1 set') : t('{n} sets', { n: done.sets.length })}: ${setsLine(done.sets, unit, done.seconds)}`);
      }
    }
    for (const c of cardio) lines.push(`${t(c.activity.name)}: ${t('{n} min', { n: formatNumber(Math.round(c.minutes)) })}`);
  }

  const foods = log?.foods ?? [];
  if (foods.length || log?.water) {
    lines.push('', `— ${t('Food')} —`);
    for (const meal of MEALS) {
      const eaten = foods.filter((f) => f.meal === meal.value);
      if (!eaten.length) continue;
      lines.push(`${t(meal.label)} (${formatNumber(Math.round(eaten.reduce((n, e) => n + kcalOf(e), 0)))} ${t('kcal')})`);
      for (const e of eaten) {
        const amount = amountText({ servings: e.servings, unit: e.unit ?? 'serving' }, e.food, servingText(e.food, foodUnit), foodUnit);
        lines.push(`• ${tn(e.food.name)}, ${amount} · ${formatNumber(Math.round(kcalOf(e)))} ${t('kcal')}`);
      }
    }
    if (foods.length) {
      const totals = totalsOf(foods);
      lines.push(
        [
          t('{kcal} kcal', { kcal: formatNumber(Math.round(totals.kcal)) }),
          t('{g} g protein', { g: Math.round(totals.protein) }),
          t('{g} g carbs', { g: Math.round(totals.carbs) }),
          t('{g} g fat', { g: Math.round(totals.fat) }),
        ].join(' · '),
      );
    }
    if (log?.water) lines.push(t('{amount} water', { amount: waterText(log.water, flOz) }));
  }

  if (log?.note?.trim()) lines.push('', `— ${t('Notes')} —`, log.note.trim());
  if (lines.length === 1) lines.push('', t('Nothing logged this day.'));
  return lines.join('\n');
}
