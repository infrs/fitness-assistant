// The journal on the web, kept in the browser's storage under one key: the web is only a preview
// of the app, and the SQLite database the phone uses (journalDb.ts) needs extra server setup there.
// Same API as journalDb.ts.

import AsyncStorage from '@react-native-async-storage/async-storage';
import type { StoredDay } from './journal';

const KEY = 'journal-v1';

async function readAll(): Promise<Record<string, StoredDay>> {
  try {
    return JSON.parse((await AsyncStorage.getItem(KEY)) ?? '{}') as Record<string, StoredDay>;
  } catch {
    return {};
  }
}

export async function readDays(): Promise<StoredDay[]> {
  return Object.values(await readAll()).sort((a, b) => (a.date < b.date ? -1 : 1));
}

export async function writeDays(days: StoredDay[]): Promise<void> {
  const all = await readAll();
  for (const day of days) all[day.date] = day;
  await AsyncStorage.setItem(KEY, JSON.stringify(all));
}

export async function deleteDays(dates: string[]): Promise<void> {
  const all = await readAll();
  for (const date of dates) delete all[date];
  await AsyncStorage.setItem(KEY, JSON.stringify(all));
}
