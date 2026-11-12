import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, Pressable, Share, StyleSheet, View } from 'react-native';
import Animated, { Easing, SlideInDown, SlideOutDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { collectionProgress, useCollection } from '../collection';
import { getCard } from '../data/cardDraw';
import { DISPLAY } from '../fonts';
import { t } from '../i18n';
import { APP_NAME, STORE_LINK } from '../share';
import { useRewardedVideo, type VideoStatus } from '../support/ads';
import { CARD_OFFER_DELAY_MS, CARD_OFFER_GAP_MS, SHARE_PROMPT_DELAY_MS, TEST_TOOLS } from '../support/config';
import { perksOf, useSupport } from '../support/store';
import { rewardVideo, type Reveal } from '../support/videoReward';
import { onShell, shellColor, usePalette } from '../theme';
import { useRunningTour } from '../tour';
import { CardModal } from './cards/CardView';
import { openCollection } from './cards/CollectionSummary';
import { Text } from './ui/Text';

/** When an offer of a video last showed, on any page; offers keep CARD_OFFER_GAP_MS apart. */
let lastOfferAt = -Infinity;

/** Takes the turn for an offer if the last one was long enough ago. */
function claimOffer(): boolean {
  const now = Date.now();
  if (now - lastOfferAt < CARD_OFFER_GAP_MS) return false;
  lastOfferAt = now;
  return true;
}

/**
 * True once the page has been in front for `ms` (time on other pages doesn't count), when it's
 * `wanted` and `claim`, asked at that moment, agrees.
 */
function useReadFor(ms: number, wanted: boolean, claim?: () => boolean): boolean {
  const [due, setDue] = useState(false);
  useFocusEffect(
    useCallback(() => {
      if (!wanted || due) return;
      const timer = setTimeout(() => {
        if (!claim || claim()) setDue(true);
      }, ms);
      return () => clearTimeout(timer);
    }, [ms, wanted, due, claim]),
  );
  return due;
}

/**
 * What rises from the bottom of a food, exercise or nutrient page while someone reads it: after
 * 20 seconds, the ask to share the app, and after a minute, the offer of a video for a card,
 * which takes the share card's place. Once per page each, the offer no more than every 10
 * minutes, neither during a tutorial nor for supporters. The offer needs a card left to give.
 */
export function PagePrompts() {
  const { noPrompts } = perksOf(useSupport());
  const progress = collectionProgress(useCollection());
  // The reading time starts once a page's tutorial is over.
  const touring = useRunningTour() !== null;
  const [shareClosed, setShareClosed] = useState(false);
  const shareDue = useReadFor(SHARE_PROMPT_DELAY_MS, !noPrompts && !touring);
  const offerDue = useReadFor(CARD_OFFER_DELAY_MS, !noPrompts && !touring && progress.found < progress.total, claimOffer);

  return (
    <>
      {shareDue && !shareClosed && !offerDue && <ShareCard onClose={() => setShareClosed(true)} />}
      {offerDue && <CardOffer />}
    </>
  );
}

function shareMessage(): string {
  return `${t('{name} shows the best exercises for any muscle and the foods richest in any nutrient. It’s free and works offline.', { name: APP_NAME })}\n${STORE_LINK}`;
}

/** A card floating over the page that asks to share the app. */
function ShareCard({ onClose }: { onClose: () => void }) {
  const palette = usePalette();
  const insets = useSafeAreaInsets();

  const share = () => {
    onClose();
    Share.share({ message: shareMessage() }).catch(() => {});
  };

  return (
    <View
      style={[styles.card, { bottom: insets.bottom + 12, backgroundColor: palette.card, borderColor: palette.border }]}
      accessibilityLiveRegion="polite"
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.title, { color: palette.text }]}>{t('Finding this useful?')}</Text>
        <Text style={[styles.body, { color: palette.textMuted }]}>{t('Share the app with someone who’d like it too.')}</Text>
      </View>
      <Pressable
        onPress={share}
        accessibilityRole="button"
        style={({ pressed }) => [styles.share, { backgroundColor: palette.food, opacity: pressed ? 0.85 : 1 }]}
      >
        <Ionicons name="share-social" size={16} color={palette.onAccent} />
        <Text style={[styles.buttonLabel, { color: palette.onAccent }]}>{t('Share')}</Text>
      </Pressable>
      <Pressable onPress={onClose} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('Close')}>
        <Ionicons name="close" size={20} color={palette.textMuted} />
      </Pressable>
    </View>
  );
}

/**
 * The offer of a short video for a card: a sheet sliding up from the bottom edge in the cards'
 * colour, unlike the share card that floats. Its video loads only now, and the sheet shows once
 * one is ready (testers see it straight away, with a button that counts a video without one).
 * The card it gives turns over once the video is closed.
 */
function CardOffer() {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const [done, setDone] = useState(false);
  const onReward = () => {
    const card = rewardVideo();
    if (card) setReveal(card);
    else setDone(true);
  };
  const video = useRewardedVideo(onReward);
  // Shown from the moment a video is ready, then kept up through a failed try or a reload.
  const [offered, setOffered] = useState(false);
  if (!offered && (video.status === 'ready' || TEST_TOOLS)) setOffered(true);

  const button: Record<VideoStatus, { label: string; onPress?: () => void }> = {
    ready: { label: t('Watch an ad'), onPress: video.play },
    loading: { label: t('Loading a video…') },
    failed: { label: t('No video right now · Try again'), onPress: video.retry },
    unavailable: { label: t('Videos work in the app from Google Play') },
  };
  const { label, onPress } = button[video.status];
  const cardColor = shellColor(palette, 'anatomy');

  return (
    <>
      {offered && !done && !reveal && !video.showing && (
        <Animated.View
          entering={SlideInDown.duration(340).easing(Easing.out(Easing.cubic))}
          exiting={SlideOutDown.duration(220)}
          style={[
            styles.sheet,
            { paddingBottom: insets.bottom + 16, backgroundColor: palette.card, borderColor: cardColor },
          ]}
          accessibilityLiveRegion="polite"
        >
          <View style={styles.offerTop}>
            <MiniCard />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[styles.title, { color: palette.text }]}>{t('Like what you’re reading?')}</Text>
              <Text style={[styles.body, { color: palette.textMuted }]}>
                {t('Watch a short ad and get a card you don’t have yet, with a useful fact, tip or myth check.')}
              </Text>
            </View>
            <Pressable onPress={() => setDone(true)} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('Close')}>
              <Ionicons name="close" size={20} color={palette.textMuted} />
            </Pressable>
          </View>
          <Pressable
            disabled={!onPress}
            onPress={onPress}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.watch,
              { backgroundColor: cardColor, opacity: !onPress ? 0.5 : pressed ? 0.88 : 1 },
            ]}
          >
            <MaterialCommunityIcons name="play-circle" size={18} color={onShell(palette)} />
            <Text style={[styles.buttonLabel, { color: onShell(palette) }]}>{label}</Text>
          </Pressable>
          {TEST_TOOLS && (
            // Rewards a video without playing one: for Expo Go, the web and closed-testing builds.
            <Pressable
              onPress={onReward}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.watch,
                { borderWidth: 1, borderColor: cardColor, backgroundColor: pressed ? palette.cardPressed : palette.card },
              ]}
            >
              <MaterialCommunityIcons name="flask-outline" size={18} color={cardColor} />
              <Text style={[styles.buttonLabel, { color: cardColor }]}>{t('Test: count a video as watched')}</Text>
            </Pressable>
          )}
        </Animated.View>
      )}
      {/* Turned over once the player is back from the video. */}
      {reveal && !video.showing && (
        <CardModal
          cardId={reveal.cardId}
          mode="reveal"
          heading={reveal.heading}
          note={reveal.note}
          onViewCollection={() => openCollection(getCard(reveal.cardId)?.category)}
          onClose={() => {
            setReveal(null);
            setDone(true);
          }}
        />
      )}
    </>
  );
}

/** A small card back, tilted, like the cards the videos give. */
function MiniCard() {
  const palette = usePalette();
  const ink = onShell(palette);
  return (
    <View style={[styles.mini, { backgroundColor: shellColor(palette, 'anatomy') }]}>
      <View style={[styles.miniFrame, { borderColor: ink }]} />
      <Image fadeDuration={0} source={require('../../assets/icons/chapter-themes.png')} style={[styles.miniEmblem, { tintColor: ink }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    position: 'absolute',
    start: 12,
    end: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: 10,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  title: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  body: { fontSize: 13, lineHeight: 18 },
  share: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 8,
    overflow: 'hidden',
  },
  buttonLabel: { fontSize: 14, fontWeight: '700' },
  // Docked to the bottom edge, with the cards' colour along its top.
  sheet: {
    position: 'absolute',
    start: 0,
    end: 0,
    bottom: 0,
    gap: 14,
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: 3,
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: -4 },
    elevation: 12,
  },
  offerTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 14 },
  mini: {
    width: 38,
    height: 52,
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-6deg' }],
    marginTop: 2,
  },
  miniFrame: { position: 'absolute', top: 3, left: 3, right: 3, bottom: 3, borderWidth: 1, borderRadius: 3, opacity: 0.6 },
  miniEmblem: { width: 20, height: 20 },
  watch: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    borderRadius: 8,
  },
});
