// Checks a training plan against well-established guidelines and works out how much each muscle
// is trained in a week. The numbers follow the research most coaches use:
// - Weekly sets: about 10 to 20 hard sets a muscle a week grow it best; fewer still keep it
//   (Schoenfeld, Ogborn & Krieger 2017, dose-response meta-analysis).
// - Frequency: training a muscle twice a week does better than once (Schoenfeld et al. 2016).
// - Recovery: a muscle trained hard needs about 48 hours before it's trained hard again (ACSM).
// - Balance: as much pulling as pushing, and hamstrings not far behind quads, for healthy joints.
// A secondary muscle counts as half a set. It's guidance for a healthy adult, not a prescription.

import { listSeparator, t } from '../i18n';
import type { PlanGoal, Session, TrainingStyle } from './planner';
import type { Muscle } from './types';

export interface MuscleLoad {
  id: string;
  label: string;
  /** Hard sets a week, secondary work counted as half. */
  sets: number;
  /** Sessions a week that train it. */
  times: number;
  zone: 'none' | 'low' | 'keeps' | 'grows' | 'high';
}

/** The muscles shown, each from one or more of the exercise data's muscles. */
const GROUPS: { id: string; label: string; muscles: Muscle[] }[] = [
  { id: 'chest', label: 'Chest', muscles: ['chest'] },
  { id: 'back', label: 'Back', muscles: ['lats', 'middle back'] },
  { id: 'shoulders', label: 'Shoulders', muscles: ['shoulders'] },
  { id: 'traps', label: 'Traps', muscles: ['traps'] },
  { id: 'biceps', label: 'Biceps', muscles: ['biceps'] },
  { id: 'triceps', label: 'Triceps', muscles: ['triceps'] },
  { id: 'forearms', label: 'Forearms', muscles: ['forearms'] },
  { id: 'abs', label: 'Abs', muscles: ['abdominals'] },
  { id: 'lowerBack', label: 'Lower back', muscles: ['lower back'] },
  { id: 'glutes', label: 'Glutes', muscles: ['glutes', 'abductors'] },
  { id: 'quads', label: 'Quads', muscles: ['quadriceps'] },
  { id: 'hamstrings', label: 'Hamstrings', muscles: ['hamstrings'] },
  { id: 'calves', label: 'Calves', muscles: ['calves'] },
];

/** Muscles the checks hold to the full weekly target; the small ones get plenty from big lifts. */
const MAJOR = new Set(['chest', 'back', 'shoulders', 'quads', 'hamstrings', 'glutes']);

const zoneOf = (sets: number): MuscleLoad['zone'] =>
  sets === 0 ? 'none' : sets < 4 ? 'low' : sets < 10 ? 'keeps' : sets <= 20 ? 'grows' : 'high';

/**
 * How much each muscle is trained in a week, most first. A plan that repeats every `cycle` days is
 * counted as the share of it that falls in a week.
 */
export function muscleLoads(plan: Session[], cycle?: number): MuscleLoad[] {
  const week = plan.filter((s) => s.weekday !== null);
  const perWeek = cycle ? 7 / cycle : 1;
  return GROUPS.map((group) => {
    let sets = 0;
    let times = 0;
    for (const session of week) {
      let here = 0;
      for (const { exercise, sets: n } of session.exercises) {
        if (exercise.primary.some((m) => group.muscles.includes(m))) here += n;
        else if (exercise.secondary.some((m) => group.muscles.includes(m))) here += n / 2;
      }
      sets += here;
      if (here >= 2) times++;
    }
    sets = Math.round(sets * perWeek * 2) / 2;
    times = Math.floor(times * perWeek + 0.01);
    return { id: group.id, label: group.label, sets, times, zone: zoneOf(sets) };
  }).sort((a, b) => b.sets - a.sets);
}

export interface Finding {
  ok: boolean;
  title: string;
  text: string;
  vars?: Record<string, string | number>;
}

/** About how long a session takes: each set's work and rest, plus 5 minutes to warm up. */
export function minutesOf(session: Session): number {
  const seconds = session.exercises.reduce((sum, e) => sum + e.sets * (40 + e.rest), 0);
  return Math.round(seconds / 60) + (session.exercises.length ? 5 : 0);
}

/** The plan's checks, the ones to look at first. */
export function checkPlan(plan: Session[], options: { goal: PlanGoal | null; style: TrainingStyle; minutes: number; cycle?: number }): Finding[] {
  const findings: Finding[] = [];
  const week = plan.filter((s) => s.weekday !== null);
  const strength = options.style === 'weights' || options.style === 'calisthenics' || options.style === 'powerlifting';
  const loads = muscleLoads(plan, options.cycle);
  const load = (id: string) => loads.find((l) => l.id === id)!;
  const length = options.cycle ?? 7;

  // Rest days.
  const days = new Set(week.map((s) => s.weekday)).size;
  findings.push(
    days === 0
      ? { ok: false, title: 'No sessions on a day', text: 'Put at least one session on a day of the week to start.' }
      : days >= length
        ? { ok: false, title: 'No rest day', text: 'Every day has a session. Muscles are rebuilt on rest days; keep at least one.' }
        : options.cycle
          ? { ok: true, title: 'Rest days', text: '{n} rest days every {d} days give your muscles time to rebuild.', vars: { n: length - days, d: length } }
          : { ok: true, title: 'Rest days', text: '{n} rest days a week give your muscles time to rebuild.', vars: { n: 7 - days } },
  );

  // Session length against the time the person has.
  const long = week.filter((s) => minutesOf(s) > options.minutes * 1.25);
  findings.push(
    long.length
      ? { ok: false, title: 'Sessions run long', text: '{sessions} take about {min} minutes, more than your {max}. Drop a set or an exercise.', vars: { sessions: long.map((s) => t(s.name)).join(listSeparator()), min: Math.max(...long.map(minutesOf)), max: options.minutes } }
      : { ok: true, title: 'Fits your time', text: 'Each session takes about {max} minutes or less, warm-up included.', vars: { max: Math.max(0, ...week.map(minutesOf)) } },
  );

  if (strength) {
    // Weekly sets for the big muscles.
    const target = options.goal === 'muscle' ? 10 : 6;
    const few = loads.filter((l) => MAJOR.has(l.id) && l.sets < target);
    findings.push(
      few.length
        ? { ok: false, title: 'Some muscles get little work', text: '{muscles} get under {n} sets a week. About 10 to 20 hard sets a week grow a muscle best.', vars: { muscles: few.map((l) => t(l.label)).join(listSeparator()), n: target } }
        : { ok: true, title: 'Enough sets', text: 'Every big muscle gets at least {n} hard sets a week.', vars: { n: target } },
    );

    // Too much.
    const lots = loads.filter((l) => l.sets > 25);
    if (lots.length) findings.push({ ok: false, title: 'A lot for some muscles', text: '{muscles} get over 25 sets a week, more than most people recover from.', vars: { muscles: lots.map((l) => t(l.label)).join(listSeparator()) } });

    // Twice a week.
    const once = loads.filter((l) => MAJOR.has(l.id) && l.sets > 0 && l.times < 2);
    findings.push(
      once.length
        ? { ok: false, title: 'Once a week', text: '{muscles} are trained on one day only. Splitting their sets over two days a week tends to work better.', vars: { muscles: once.map((l) => t(l.label)).join(listSeparator()) } }
        : { ok: true, title: 'Twice a week', text: 'Every big muscle is trained on at least two days.' },
    );

    // Pushing against pulling.
    const push = load('chest').sets + load('shoulders').sets / 2 + load('triceps').sets / 2;
    const pull = load('back').sets + load('biceps').sets / 2;
    findings.push(
      push > pull * 1.5 && push - pull > 4
        ? { ok: false, title: 'More pushing than pulling', text: 'Add rows or pull-ups: a back that keeps up with the chest is easier on the shoulders.' }
        : pull > push * 1.5 && pull - push > 4
          ? { ok: false, title: 'More pulling than pushing', text: 'Add a press or push-ups to keep chest and back in balance.' }
          : { ok: true, title: 'Push and pull balanced', text: 'Chest and back work are close, which is easy on the shoulders.' },
    );

    // Quads against hamstrings.
    const quads = load('quads').sets;
    const hams = load('hamstrings').sets;
    if (quads + hams > 0)
      findings.push(
        quads > hams * 2 && quads - hams > 4
          ? { ok: false, title: 'Quads outwork hamstrings', text: 'Add a hinge or a curl (Romanian deadlifts, leg curls): strong hamstrings help protect the knees.' }
          : { ok: true, title: 'Legs balanced', text: 'Front and back of the thighs get comparable work.' },
      );

    // The same muscles on back-to-back days.
    const clashes: string[] = [];
    for (const a of week) {
      const b = week.find((s) => s.weekday === ((a.weekday! + 1) % length));
      if (!b) continue;
      const hard = (s: Session) => {
        const sets = new Map<string, number>();
        for (const e of s.exercises) for (const m of e.exercise.primary) sets.set(m, (sets.get(m) ?? 0) + e.sets);
        return sets;
      };
      const ha = hard(a);
      const hb = hard(b);
      const both = [...ha.keys()].filter((m) => (ha.get(m) ?? 0) >= 4 && (hb.get(m) ?? 0) >= 4 && !['abdominals', 'calves', 'forearms'].includes(m));
      if (both.length) clashes.push(`${t(a.name)} → ${t(b.name)}`);
    }
    findings.push(
      clashes.length
        ? { ok: false, title: 'Little recovery', text: '{pairs}: the same muscles are trained hard two days running. Give them about 48 hours.', vars: { pairs: clashes.join(listSeparator()) } }
        : { ok: true, title: 'Time to recover', text: 'No muscle is trained hard two days in a row.' },
    );
  }

  return findings.sort((a, b) => Number(a.ok) - Number(b.ok));
}
