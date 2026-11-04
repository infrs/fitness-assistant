// Where the journal is kept on the phone: a small SQLite database, a row per day. It has no size
// limit worth worrying about (a year of daily logs is well under 1 MB), it's private to the app,
// and the phone's own backup (Google or iCloud) carries it to a new phone with the app's data.
// The web has journalDb.web.ts instead.

import { openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';
import type { StoredDay } from './journal';

let opening: Promise<SQLiteDatabase> | null = null;

function database(): Promise<SQLiteDatabase> {
  opening ??= openDatabaseAsync('journal.db').then(async (db) => {
    await db.execAsync(
      'PRAGMA journal_mode = WAL; CREATE TABLE IF NOT EXISTS days (date TEXT PRIMARY KEY NOT NULL, data TEXT NOT NULL, updated INTEGER NOT NULL);',
    );
    return db;
  });
  return opening;
}

/** Every day in the journal, oldest first. */
export async function readDays(): Promise<StoredDay[]> {
  const db = await database();
  const rows = await db.getAllAsync<{ data: string }>('SELECT data FROM days ORDER BY date');
  return rows.flatMap((row) => {
    try {
      return [JSON.parse(row.data) as StoredDay];
    } catch {
      return [];
    }
  });
}

/** Writes days as they are now, replacing what was kept for those dates. */
export async function writeDays(days: StoredDay[]): Promise<void> {
  const db = await database();
  await db.withTransactionAsync(async () => {
    for (const day of days) {
      await db.runAsync('INSERT OR REPLACE INTO days (date, data, updated) VALUES (?, ?, ?)', day.date, JSON.stringify(day), day.updated);
    }
  });
}

export async function deleteDays(dates: string[]): Promise<void> {
  const db = await database();
  for (const date of dates) await db.runAsync('DELETE FROM days WHERE date = ?', date);
}
