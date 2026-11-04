// AdMob has no web SDK, so on the web videos are unavailable. Same API as ads.ts.

export function useAdPrivacyOptions() {
  return { required: false, show() {} };
}

export type VideoStatus = 'unavailable' | 'loading' | 'ready' | 'failed';

export function useRewardedVideo(_onReward: () => void) {
  return { status: 'unavailable' as VideoStatus, showing: false, play() {}, retry() {} };
}
