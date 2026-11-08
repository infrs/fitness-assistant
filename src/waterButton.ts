// The "Add" button on a water reminder. It counts the water without opening the app: with the app
// open, from the response it hears (reminders.ts); with the app in the background or closed, from
// the background task in notificationTasks.ts, which Android runs when the button is tapped.

import * as Notifications from 'expo-notifications';
import { dayKey } from './data/journal';
import { loadJournal, saveJournalNow } from './journal';
import { addWater, getWater, loadWater, updateWater } from './water';

/** The reminders' category and its one button. No ":" or "-" in a category's name. */
export const WATER_CATEGORY = 'water';
export const ADD_WATER = 'add_water';
/** The background task that counts the button while the app isn't open. */
export const WATER_TASK = 'water_button';

/**
 * A notification's data. The app's listeners get it as `data`, but Android hands the background
 * task the raw response, where it's a JSON string, `dataString` (it was read as nothing, so the
 * button counted no water).
 */
function dataOf(content: Notifications.NotificationContent): Record<string, unknown> | undefined {
  if (content.data) return content.data;
  const raw = (content as { dataString?: unknown }).dataString;
  if (typeof raw !== 'string') return undefined;
  try {
    return JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return undefined;
  }
}

/**
 * Counts a reminder's water once, whoever hears the tap first (the app, or the background
 * task), and takes the reminder away. True when it was the button.
 */
export async function countWaterButton(response: Notifications.NotificationResponse): Promise<boolean> {
  if (response.actionIdentifier !== ADD_WATER) return false;
  // Water goes into the journal only once it's read, so the day's food isn't written over.
  await Promise.all([loadWater(), loadJournal()]);
  const { request, date } = response.notification;
  const id = `${request.identifier}@${date}`;
  if (getWater().handled !== id) {
    const saved = updateWater(() => ({ handled: id }));
    const amount = Number(dataOf(request.content)?.ml);
    if (amount > 0) addWater(dayKey(new Date(date)), amount);
    // Written now: a background task may be stopped as soon as it's done.
    await Promise.all([saved, saveJournalNow()]);
  }
  await Notifications.dismissNotificationAsync(request.identifier).catch(() => {});
  return true;
}
