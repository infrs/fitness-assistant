// Sharing from the app as plain text: a short teaser for an exercise, a food or a nutrient, ending
// with an invitation to see the rest in the app and where to get it.

import { Share } from 'react-native';

// Written out rather than read from the app config: Expo Go can serve a stale config (it once
// signed shares "Fitness Assistant" with no link). Keep them in step with app.json.
export const APP_NAME = 'Body Atlas';
export const STORE_LINK = 'https://play.google.com/store/apps/details?id=com.infrs.bodyatlas';

/** Opens the phone's share sheet with these lines, then a blank line, `invite` and the app's Google Play link. */
export function shareLines(lines: string[], invite: string): void {
  Share.share({ message: [...lines, '', invite, STORE_LINK].join('\n') }).catch(() => {});
}
