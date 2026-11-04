// The web can't show the phone's notifications: no reminders there. Same API as reminders.ts.

export const REMINDERS_SUPPORTED = false;

export async function allowReminders(): Promise<boolean> {
  return false;
}

export function useWorkoutReminders() {}

export async function allowWaterReminders(): Promise<boolean> {
  return false;
}

export function useWaterReminders() {}
