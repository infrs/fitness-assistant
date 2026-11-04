// Rewarded videos that unlock themes. Uses AdMob, which needs a development or store build:
// on the web (ads.web.ts) and in Expo Go the videos are simply unavailable.

import { isRunningInExpoGo } from 'expo';
import { useEffect, useEffectEvent, useRef, useState } from 'react';
import type * as GoogleAds from 'react-native-google-mobile-ads';
import { REWARDED_AD_UNIT } from './config';

/** The ads SDK, or null in Expo Go, which doesn't include its native code. */
function adsSdk(): typeof GoogleAds | null {
  if (isRunningInExpoGo()) return null;
  try {
    // Required on first use, not imported, because loading it without its native code throws.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require('react-native-google-mobile-ads') as typeof GoogleAds;
  } catch {
    return null;
  }
}

let started: Promise<boolean> | null = null;

/**
 * Asks for ad consent where the law requires it (Google's form shows only in the EEA, UK and
 * a few US states), then starts the SDK. Runs once, the first time a video is needed.
 */
function startAds(sdk: typeof GoogleAds): Promise<boolean> {
  started ??= (async () => {
    try {
      const consent = await sdk.AdsConsent.gatherConsent();
      if (!consent.canRequestAds) return false;
      await sdk.default().initialize();
      return true;
    } catch {
      return false;
    }
  })();
  return started;
}

/**
 * Whether Google requires a way to change ad consent here (where its consent form shows, like
 * the EEA and UK), and `show` to open Google's form for it. Checking doesn't show the form.
 */
export function useAdPrivacyOptions() {
  const [required, setRequired] = useState(false);

  useEffect(() => {
    const sdk = adsSdk();
    if (!sdk) return;
    let active = true;
    sdk.AdsConsent.requestInfoUpdate()
      .then((info) => {
        if (!active) return;
        setRequired(info.privacyOptionsRequirementStatus === sdk.AdsConsentPrivacyOptionsRequirementStatus.REQUIRED);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return {
    required,
    show() {
      adsSdk()?.AdsConsent.showPrivacyOptionsForm().catch(() => {});
    },
  };
}

export type VideoStatus = 'unavailable' | 'loading' | 'ready' | 'failed';

/**
 * A rewarded video, loaded ahead so it plays straight away. `onReward` runs only when the
 * video was watched to the end, and `showing` is true while a video is on screen, so a reward
 * can be shown once the player is back. After each video, the next one loads.
 */
export function useRewardedVideo(onReward: () => void) {
  const [status, setStatus] = useState<VideoStatus>(() => (adsSdk() ? 'loading' : 'unavailable'));
  const [attempt, setAttempt] = useState(0);
  const [showing, setShowing] = useState(false);
  const ad = useRef<GoogleAds.RewardedAd | null>(null);
  const rewarded = useEffectEvent(onReward);

  useEffect(() => {
    const sdk = adsSdk();
    if (!sdk) return;
    let active = true;
    const next = sdk.RewardedAd.createForAdRequest(REWARDED_AD_UNIT);
    const unsubscribe = [
      next.addAdEventListener(sdk.RewardedAdEventType.LOADED, () => active && setStatus('ready')),
      next.addAdEventListener(sdk.RewardedAdEventType.EARNED_REWARD, () => rewarded()),
      next.addAdEventListener(sdk.AdEventType.ERROR, () => {
        if (!active) return;
        setStatus('failed');
        setShowing(false);
      }),
      next.addAdEventListener(sdk.AdEventType.CLOSED, () => {
        if (!active) return;
        setShowing(false);
        setStatus('loading');
        setAttempt((n) => n + 1);
      }),
    ];
    startAds(sdk).then((ok) => {
      if (!active) return;
      if (!ok) return setStatus('unavailable');
      ad.current = next;
      next.load();
    });
    return () => {
      active = false;
      for (const off of unsubscribe) off();
      next.destroy();
      ad.current = null;
    };
  }, [attempt]);

  return {
    status,
    showing,
    play() {
      if (status !== 'ready' || !ad.current) return;
      setStatus('loading');
      setShowing(true);
      ad.current.show().catch(() => {
        setStatus('failed');
        setShowing(false);
      });
    },
    retry() {
      setStatus('loading');
      setAttempt((n) => n + 1);
    },
  };
}
