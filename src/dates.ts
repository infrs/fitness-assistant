// Dates in the app's language, for the plan and the journal. The formatters are made once per
// language and kind, since making one is slow on Android.

import { getLanguage, t } from './i18n';

const formatters = new Map<string, Intl.DateTimeFormat>();

function format(date: Date, options: Intl.DateTimeFormatOptions): string {
  const language = getLanguage();
  const key = `${language}|${JSON.stringify(options)}`;
  let formatter = formatters.get(key);
  if (!formatter) {
    // Latin digits in every language, like the rest of the app's numbers.
    formatter = new Intl.DateTimeFormat(`${language}-u-nu-latn`, options);
    formatters.set(key, formatter);
  }
  return formatter.format(date);
}

/** A weekday's name, Monday being 0 (5 January 2026 was a Monday). */
export function weekdayName(weekday: number, width: 'narrow' | 'short' | 'long'): string {
  return format(new Date(2026, 0, 5 + weekday), { weekday: width });
}

/** A day of the plan: a weekday's name, or "Day 3" in a plan that repeats every few days. */
export function planDayName(day: number, cycle: number | undefined, width: 'narrow' | 'short' | 'long'): string {
  if (!cycle) return weekdayName(day, width);
  return width === 'long' ? t('Day {n}', { n: day + 1 }) : String(day + 1);
}

/** "November 2026". */
export const monthTitle = (date: Date) => format(date, { month: 'long', year: 'numeric' });

/** "Tuesday, 3 November". */
export const dayTitle = (date: Date) => format(date, { weekday: 'long', day: 'numeric', month: 'long' });

/** "Tuesday". */
export const weekdayTitle = (date: Date) => format(date, { weekday: 'long' });

/** "3 November", with the year when it isn't this year's. */
export const dayMonth = (date: Date) =>
  format(date, date.getFullYear() === new Date().getFullYear() ? { day: 'numeric', month: 'long' } : { day: 'numeric', month: 'long', year: 'numeric' });

/** "3 Nov". */
export const shortDay = (date: Date) => format(date, { day: 'numeric', month: 'short' });

/** A journal key ("2026-11-03") as the phone's own date. */
export function dateOf(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** "6:00 PM" or "18:00", as the language writes a time of day. */
export const timeText = (hour: number, minute: number) => format(new Date(2026, 0, 5, hour, minute), { hour: 'numeric', minute: '2-digit' });
