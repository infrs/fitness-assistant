// Tasks that run without the app's screens, defined before anything else loads (see index.ts), as
// a task has to be for the phone to find it when it starts the app's code in the background.

import type * as Notifications from 'expo-notifications';
import * as TaskManager from 'expo-task-manager';
import { countWaterButton, WATER_TASK } from './waterButton';

// On Android this also runs when a notification's button is tapped while the app is in the
// background or closed: a water reminder's "Add" counts the water there, without opening the app.
TaskManager.defineTask<Notifications.NotificationResponse | Record<string, unknown>>(WATER_TASK, async ({ data, error }) => {
  if (error || !data || !('actionIdentifier' in data)) return;
  await countWaterButton(data as Notifications.NotificationResponse).catch(() => {});
});
