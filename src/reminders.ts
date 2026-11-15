// Workout reminders: a local notification on each day the plan has a session, at the time the
// person picked. Water reminders: a few through each day, each with a button that counts the water
// right there on the notification, without opening the app (see waterButton.ts).
// Nothing leaves the phone; the only permission is to show notifications, asked for when the
// person turns reminders on. The web has reminders.web.ts.

import { router } from 'expo-router';
import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { dayKey } from './data/journal';
import { hasSkippedDays, sessionOnDate, usePlan, usePlanner, type PlanSettings, type Session } from './data/planner';
import { t } from './i18n';
import { useProfileSelect } from './profile';
import { calculatorGoalOf, reminderAmount, reminderTimes, usesFlOz, useWaterLoaded, useWaterSettings, waterText } from './water';
import { ADD_WATER, countWaterButton, WATER_CATEGORY, WATER_TASK } from './waterButton';

export const REMINDERS_SUPPORTED = true;

const CHANNEL = 'workouts';
/**
 * The water reminders' channel: high importance, so a reminder drops down at the top of the
 * screen with its "Add" button on it, as a message's Reply button does, rather than only in the
 * pulled-down list; silent and still, so it doesn't buzz through the day. A channel's importance
 * can't change once made, so it's a new one, and the old one (OLD_WATER_CHANNEL) is removed.
 */
const WATER_CHANNEL = 'water_quick';
const OLD_WATER_CHANNEL = 'water';
const waterChannel = () =>
  Notifications.setNotificationChannelAsync(WATER_CHANNEL, {
    name: t('Water reminders'),
    // eslint-disable-next-line import/namespace -- re-exported with export *, which the rule can't follow
    importance: Notifications.AndroidImportance.HIGH,
    sound: null,
    enableVibrate: false,
    vibrationPattern: null,
  });

/** Each kind's notifications go by their own ids, so scheduling one kind leaves the other be. */
const WATER_PREFIX = 'water-';

async function cancelScheduled(water: boolean) {
  const scheduled = await Notifications.getAllScheduledNotificationsAsync();
  await Promise.all(
    scheduled
      .filter((n) => n.identifier.startsWith(WATER_PREFIX) === water)
      .map((n) => Notifications.cancelScheduledNotificationAsync(n.identifier)),
  );
}

Notifications.setNotificationHandler({
  handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: false, shouldSetBadge: false }),
});

/** Asks to show notifications, if it hasn't been allowed yet. True when they're allowed. */
export async function allowReminders(channel: string = CHANNEL): Promise<boolean> {
  if (Platform.OS === 'android') {
    // Android 13 asks only once the app has a channel for its notifications.
    if (channel === WATER_CHANNEL) await waterChannel();
    else
      await Notifications.setNotificationChannelAsync(channel, {
        name: t('Workout reminders'),
        // eslint-disable-next-line import/namespace -- re-exported with export *, which the rule can't follow
        importance: Notifications.AndroidImportance.DEFAULT,
      });
  }
  const current = await Notifications.getPermissionsAsync();
  if (current.granted) return true;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.granted;
}

export const allowWaterReminders = () => allowReminders(WATER_CHANNEL);

/** How far ahead a plan by days has its reminders set; they're set again each time the app opens. */
const CYCLE_AHEAD_DAYS = 35;

/**
 * Puts a reminder on every training day of the plan, replacing the ones there were: weekly for a
 * plan by weeks; for a plan that repeats every few days, one on each training date over the next weeks.
 */
async function schedule(
  plan: Session[],
  at: { hour: number; minute: number } | null,
  cycle: Pick<PlanSettings, 'cycle' | 'cycleStart' | 'skipped'>,
) {
  await cancelScheduled(false);
  if (!at || !(await Notifications.getPermissionsAsync()).granted) return;
  const content = (session: Session) => ({
    title: t('Time to train: {session}', { session: t(session.name) }),
    body: t('{n} exercises today. Your sets are ready in your Journal.', { n: session.exercises.length }),
  });
  // With a day skipped, a plan by weeks no longer falls on the same weekdays every week either.
  if (cycle.cycle || hasSkippedDays(cycle)) {
    const now = new Date();
    for (let ahead = 0; ahead < CYCLE_AHEAD_DAYS; ahead++) {
      const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() + ahead, at.hour, at.minute);
      if (date <= now) continue;
      const session = sessionOnDate(plan, date, cycle);
      if (!session || !session.exercises.length) continue;
      await Notifications.scheduleNotificationAsync({
        identifier: `workout-${dayKey(date)}`,
        content: content(session),
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date, channelId: CHANNEL },
      });
    }
    return;
  }
  for (const [i, session] of plan.entries()) {
    if (session.weekday === null || !session.exercises.length) continue;
    await Notifications.scheduleNotificationAsync({
      identifier: `workout-${i}`,
      content: content(session),
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        // The plan counts Monday as 0; notifications count Sunday as 1.
        weekday: ((session.weekday + 1) % 7) + 1,
        hour: at.hour,
        minute: at.minute,
        channelId: CHANNEL,
      },
    });
  }
}

/**
 * Keeps the reminders in step with the plan and the chosen time, and opens today's journal page
 * when one is tapped. Used once, in the root layout.
 */
export function useWorkoutReminders() {
  const plan = usePlan();
  const { reminders, cycle, cycleStart, skipped } = usePlanner();
  const at = reminders?.on ? { hour: reminders.hour, minute: reminders.minute } : null;
  const key = JSON.stringify([at, cycle, cycleStart, skipped, plan.map((s) => [s.weekday, s.name, s.exercises.length])]);
  useEffect(() => {
    schedule(plan, at, { cycle, cycleStart, skipped }).catch(() => {});
    // `key` holds everything the reminders depend on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  useEffect(() => {
    const sub = Notifications.addNotificationResponseReceivedListener((response) => {
      if (response.notification.request.content.data?.kind === 'water') {
        // The button is counted in useWaterReminders; a tap on the notification opens the tracker.
        if (response.actionIdentifier !== ADD_WATER) router.navigate('/eat');
        return;
      }
      router.push({ pathname: '/journal/[date]', params: { date: dayKey(new Date()) } });
    });
    return () => sub.remove();
  }, []);
}

/** Puts a daily reminder at each of the times, replacing the water reminders there were. */
async function scheduleWater(times: { hour: number; minute: number }[] | null, ml: number, us: boolean, goal: number) {
  await cancelScheduled(true);
  if (!times || !(await Notifications.getPermissionsAsync()).granted) return;
  const amount = waterText(ml, us);
  // The "Add" button. Should the phone (or Expo Go) not take it, the reminders still go out, without it.
  let withButton = true;
  try {
    await Notifications.setNotificationCategoryAsync(WATER_CATEGORY, [
      // Counted where it's tapped: the app stays closed (the background task counts it).
      { identifier: ADD_WATER, buttonTitle: t('Add {amount}', { amount }), options: { opensAppToForeground: false } },
    ]);
  } catch {
    withButton = false;
  }
  // A channel of its own, made again in case reminders were allowed before it existed (from the
  // workouts'), and the task that counts the button while the app isn't open.
  if (Platform.OS === 'android') {
    await waterChannel().catch(() => {});
    await Notifications.deleteNotificationChannelAsync(OLD_WATER_CHANNEL).catch(() => {});
    if (withButton) await Notifications.registerTaskAsync(WATER_TASK).catch(() => {});
  }
  for (const [i, at] of times.entries()) {
    await Notifications.scheduleNotificationAsync({
      identifier: `${WATER_PREFIX}${i}`,
      content: {
        title: t('Time for some water'),
        body: t('About {amount} now keeps you on track for {goal} today.', { amount, goal: waterText(goal, us) }),
        ...(withButton && { categoryIdentifier: WATER_CATEGORY }),
        data: { kind: 'water', ml },
      },
      trigger: { type: Notifications.SchedulableTriggerInputTypes.DAILY, hour: at.hour, minute: at.minute, channelId: WATER_CHANNEL },
    });
  }
}

/**
 * Keeps the water reminders in step with their settings, and counts the water when a
 * reminder's "Add" button is pressed while the app is open (the background task counts it
 * otherwise). Used once, in the root layout.
 */
export function useWaterReminders() {
  const settings = useWaterSettings();
  const loaded = useWaterLoaded();
  // Only the parts the reminders say: this runs in the app's root, which a whole-profile read redrew on every change.
  const calculated = useProfileSelect(calculatorGoalOf);
  const goal = settings.goal ?? calculated;
  const us = useProfileSelect(usesFlOz);
  const r = settings.reminders;
  const ml = reminderAmount(r, goal);
  const times = r.on ? reminderTimes(r) : null;
  const key = JSON.stringify([loaded, times, ml, us, goal]);
  useEffect(() => {
    if (loaded) scheduleWater(times, ml, us, goal).catch(() => {});
    // `key` holds everything the reminders depend on.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  // The last response stays the same after the app reopens; countWaterButton counts each one once.
  const response = Notifications.useLastNotificationResponse();
  useEffect(() => {
    if (response) countWaterButton(response).catch(() => {});
  }, [response]);
}
