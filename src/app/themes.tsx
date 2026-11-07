import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState, type ReactNode } from 'react';
import { KeyboardAvoidingView, Linking, Modal, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { chosenIcon, iconInUse, iconOf } from '../appIcons';
import { CardModal } from '../components/cards/CardView';
import { CollectionStrip, CollectionSummary, openCollection } from '../components/cards/CollectionSummary';
import { FreeCard } from '../components/cards/FreeCard';
import { HowCardsWork } from '../components/cards/HowCardsWork';
import { AppIconTile } from '../components/ui/AppIconTile';
import { Backdrop } from '../components/ui/Backdrop';
import { Chip } from '../components/ui/Chip';
import { Collapsible } from '../components/ui/Collapsible';
import { THEME_FACES, ThemeMiniCard } from '../components/home/ThemeFigure';
import { BADGES } from '../components/ui/SupporterBadge';
import { SupporterSeal } from '../components/ui/SupporterSeal';
import { inputFont, Text, MAX_TEXT_SCALE } from '../components/ui/Text';
import { collectionProgress, useCollection } from '../collection';
import { getCard } from '../data/cardDraw';
import { DISPLAY } from '../fonts';
import { count, t } from '../i18n';
import { useRewardedVideo, type VideoStatus } from '../support/ads';
import { CREDITS_EMAIL, DIAMOND_BADGE, DIAMOND_TIPS_USD, GOLD_BADGE, GOLD_TIPS_USD, TEST_TOOLS, TIPS } from '../support/config';
import { usePurchases } from '../support/purchases';
import { getSupport, perksOf, updateSupport, useSupport } from '../support/store';
import { nextTheme, rewardVideo, type Reveal } from '../support/videoReward';
import {
  chosenBackground,
  chosenTheme,
  isThemeUnlocked,
  stopTrying,
  themeColors,
  THEMES,
  tryBackground,
  tryTheme,
  usePalette,
  useTried,
  type Palette,
  type ThemeDef,
} from '../theme';
import { useTour, useTourScroll, useTourTarget } from '../tour';

/**
 * Themes, unlocked by watching short rewarded videos (counted in total, kept permanently) or all
 * at once with a supporter badge; the badges; and the tip jar.
 */
export default function ThemesAndBadges() {
  const palette = usePalette();
  const support = useSupport();
  const perks = perksOf(support);
  const store = usePurchases();
  const progress = collectionProgress(useCollection());
  const cardsLeft = progress.total - progress.found;
  const [reveal, setReveal] = useState<Reveal | null>(null);
  const [howOpen, setHowOpen] = useState(false);
  const onVideoReward = () => {
    const card = rewardVideo();
    if (card) setReveal(card);
  };
  const video = useRewardedVideo(onVideoReward);
  const next = nextTheme(support);
  const chosen = chosenTheme(support);
  const background = chosenBackground(support);
  const icon = chosenIcon(support);
  const unlockedCount = THEMES.filter((theme) => theme.palette && isThemeUnlocked(theme, support)).length;
  const themeCount = THEMES.filter((theme) => theme.palette).length;
  // The theme, then the background when it's another theme's, and the icon when it isn't the default.
  const look = [
    t(chosen.name),
    background && background.id !== chosen.id && t('Background: {theme}', { theme: t(background.name) }),
    icon && icon.id !== 'light' && t('Icon: {theme}', { theme: t(icon.name) }),
    t('{n} of {total} themes unlocked', { n: unlockedCount, total: themeCount }),
  ];
  // A theme or background being tried lasts only while this screen shows.
  useFocusEffect(useCallback(() => () => stopTrying(), []));
  // The first time: the themes, the videos that unlock them, the cards, and the badges.
  useTour('themes', [
    {
      key: 'themes',
      target: 'themes.list',
      section: 'anatomy',
      title: t('Color themes'),
      text: t('Light is free, and every other theme unlocks for good after a few short videos. Tap an unlocked theme to use it.'),
    },
    ...(next || cardsLeft > 0
      ? [
          {
            key: 'video',
            target: 'themes.video',
            section: 'anatomy' as const,
            title: t('Watch a video'),
            text: t('Watch one whenever you like. Each video counts toward the next theme and gives you a card you don’t have yet.'),
          },
        ]
      : []),
    {
      key: 'collection',
      target: 'themes.collection',
      section: 'anatomy',
      title: t('Collection'),
      text: t('Your cards of facts, tips and myth checks. Open a free one every day, and read the ones you’ve found in your collection.'),
    },
    {
      key: 'badges',
      target: 'themes.badges',
      section: 'anatomy',
      title: t('Supporter badges'),
      text: t('Or get a badge to unlock every theme at once and stop the pop-ups asking to share or watch an ad.'),
    },
  ]);
  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('themes');
  const videoCard = (next || cardsLeft > 0) && (
    <VideoCard
      next={next}
      watched={support.videosWatched}
      cardsLeft={cardsLeft}
      status={video.status}
      onPlay={video.play}
      onRetry={video.retry}
      onTest={onVideoReward}
      onHowCardsWork={() => setHowOpen(true)}
    />
  );

  return (
    <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
      <ScrollView ref={scrollView} {...scroll} contentContainerStyle={styles.content}>
        {perks.credits && !support.creditName && !support.creditsAsked && <CreditsWelcome />}
        {perks.badge && <SupporterSeal badge={perks.badge} />}

        <TryingBanner chosen={chosen} />

        <Section title={t('Themes')} target="themes.list" summary={look.filter(Boolean).join(' · ')} closed={<ThemeStrip />} after={next && videoCard}>
          <Text style={[styles.note, { color: palette.textMuted }]}>
            {`${t('Tap a theme to use its colors and background, or mix themes with the buttons beside it: colors, background or app icon. The app icon only changes when you pick one.')} ${t('Tap a locked theme to try its colors here.')}`}
          </Text>
          <View style={styles.list}>
            {THEMES.map((theme) => (
              <ThemeCard key={theme.id} theme={theme} />
            ))}
          </View>
        </Section>

        <Section
          title={t('Collection')}
          target="themes.collection"
          summary={t('{found} of {cards} found', { found: progress.found, cards: count(progress.total, 'card') })}
          closed={<CollectionStrip />}
          before={
            <>
              {!next && videoCard}
              <FreeCard onOpened={(cardId) => setReveal({ cardId, heading: t('Today’s free card') })} />
            </>
          }
        >
          <CollectionSummary />
        </Section>

        <Section title={t('Supporter badges')} target="themes.badges">
          <BadgeCard
            badge="gold"
            price={store.price(GOLD_BADGE.id) ?? `$${GOLD_BADGE.usd}`}
            perks={[t('Every theme, including Dark'), t('No pop-ups asking to share or watch an ad'), t('A gold badge on the home screen')]}
            state={support.diamond ? 'included' : support.gold ? 'owned' : 'available'}
            disabled={store.status !== 'ready'}
            onBuy={() => store.buy(GOLD_BADGE.id)}
          />
          <BadgeCard
            badge="diamond"
            price={store.price(DIAMOND_BADGE.id) ?? `$${DIAMOND_BADGE.usd}`}
            perks={[t('Everything in Gold'), t('Your name in the app’s credits'), t('A diamond badge on the home screen')]}
            state={support.diamond ? 'owned' : 'available'}
            disabled={store.status !== 'ready'}
            onBuy={() => store.buy(DIAMOND_BADGE.id)}
          />
        </Section>

        <TipJar price={store.price} disabled={store.status !== 'ready'} onTip={store.buy} />

        {perks.credits && <CreditsName />}

        {store.error && <Text style={[styles.note, { color: palette.exercise }]}>{t(store.error)}</Text>}
        {store.status === 'unavailable' ? (
          <Text style={[styles.note, { color: palette.textMuted }]}>
            {t('Badges and tips work in the app from Google Play.')}
          </Text>
        ) : (
          <Pressable onPress={store.restore} disabled={store.status !== 'ready'} hitSlop={8} accessibilityRole="button">
            <Text style={[styles.link, { color: palette.textMuted }]}>{t('Restore purchases')}</Text>
          </Pressable>
        )}

        {/* Shown once the player is back from the video. */}
        {reveal && !video.showing && (
          <CardModal
            cardId={reveal.cardId}
            mode="reveal"
            heading={reveal.heading}
            note={reveal.note}
            onViewCollection={() => openCollection(getCard(reveal.cardId)?.category)}
            onClose={() => setReveal(null)}
          />
        )}
        {howOpen && <HowCardsWork onClose={() => setHowOpen(false)} />}
      </ScrollView>
    </View>
  );
}

/**
 * A part of the screen under its heading. With a `summary`, what's under the heading folds away
 * (closed to start with) and the summary says what's in it; `after` stays out of the fold.
 */
function Section({
  title,
  target,
  summary,
  closed,
  before,
  after,
  children,
}: {
  title: string;
  target?: string;
  summary?: string;
  /** A glimpse of what's inside while it's folded away. */
  closed?: ReactNode;
  /** Kept out of the fold, above it (the video and today's free card, above the collection). */
  before?: ReactNode;
  after?: ReactNode;
  children: ReactNode;
}) {
  const palette = usePalette();
  return (
    <View ref={useTourTarget(target)} style={styles.section}>
      {before}
      {summary !== undefined ? (
        <Collapsible title={title} titleStyle={styles.sectionTitle} summary={summary} closed={closed}>
          {children}
        </Collapsible>
      ) : (
        <>
          <Text style={[styles.sectionTitle, { color: palette.text }]}>{title}</Text>
          {children}
        </>
      )}
      {after}
    </View>
  );
}

/**
 * The themes as little home screens in a row, while the list is folded away: each in its own
 * colours, named under it, with a lock until it's unlocked and a tick on the one in use. Tapping
 * one uses it, or tries it here when it's locked.
 */
function ThemeStrip() {
  const palette = usePalette();
  const support = useSupport();
  const tried = useTried();
  const chosen = chosenTheme(support);
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.strip}>
      {THEME_FACES.map((face) => {
        const theme = THEMES.find((th) => th.id === face.id);
        if (!theme) return null;
        const unlocked = isThemeUnlocked(theme, support);
        const inUse = chosen.id === theme.id;
        const trying = tried.theme?.id === theme.id;
        return (
          <Pressable
            key={face.id}
            accessibilityRole="button"
            accessibilityLabel={`${t(face.name)}${unlocked ? '' : `. ${t('Tap a locked theme to try its colors here.')}`}`}
            accessibilityState={{ selected: inUse || trying }}
            onPress={() => {
              if (unlocked) {
                stopTrying();
                updateSupport(() => ({ themeId: theme.id, backgroundId: null }));
              } else {
                tryTheme(trying ? null : theme.id);
                tryBackground(trying ? null : theme.id);
              }
            }}
            style={({ pressed }) => [styles.stripItem, pressed && { opacity: 0.8 }]}
          >
            <View style={[styles.stripCard, { borderColor: inUse || trying ? palette.exercise : 'transparent' }]}>
              <ThemeMiniCard face={face} height={96} />
              {(!unlocked || inUse) && (
                <View style={[styles.stripMark, { backgroundColor: palette.card, borderColor: palette.border }]}>
                  <Ionicons name={inUse ? 'checkmark' : 'lock-closed'} size={12} color={palette.text} />
                </View>
              )}
            </View>
            <Text style={[styles.stripName, { color: palette.textMuted }]} numberOfLines={1}>
              {t(face.name)}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

/** While a theme or a background is being tried: which, that it's only for now, and a way to stop. */
function TryingBanner({ chosen }: { chosen: ThemeDef }) {
  const palette = usePalette();
  const tried = useTried();
  if (!tried.theme && !tried.background) return null;
  return (
    <View style={[styles.trying, { backgroundColor: palette.card, borderColor: palette.anatomy }]}>
      <Ionicons name="eye-outline" size={20} color={palette.text} />
      <View style={{ flex: 1, gap: 4 }}>
        {tried.theme && (
          <Text style={[styles.note, { color: palette.text }]}>
            {t('You’re trying {theme}. It goes back to {current} when you leave this screen.', {
              theme: t(tried.theme.name),
              current: t(chosen.name),
            })}
          </Text>
        )}
        {/* A whole theme being tried is said once. */}
        {tried.background && tried.background.id !== tried.theme?.id && (
          <Text style={[styles.note, { color: palette.text }]}>
            {t('You’re trying the {theme} background. It goes back when you leave this screen.', {
              theme: t(tried.background.name),
            })}
          </Text>
        )}
      </View>
      <Pressable onPress={stopTrying} hitSlop={8} accessibilityRole="button">
        <Text style={[styles.tryingStop, { color: palette.text }]}>{t('Stop')}</Text>
      </Pressable>
    </View>
  );
}

/** A part's button, and the space between the buttons. */
const PART = 40;
const PART_GAP = 8;
/** Room at the card's end for the three buttons: where Automatic's dark half starts. */
const PARTS_END = PART * 3 + PART_GAP * 2 + 14 + 6;

/**
 * A theme as a card painted in its own backdrop and colours. Tapping the card uses the theme's
 * colours and background; the three buttons beside its name take just its colours, its background
 * or its app icon, to mix themes. The icon changes only from its own button. Locked, the card and
 * its first two buttons try it on this screen (tapped again, they stop), and its icon waits for the
 * videos. Automatic shows its light look under its name and its dark one under the buttons.
 */
function ThemeCard({ theme }: { theme: ThemeDef }) {
  const palette = usePalette();
  const support = useSupport();
  const tried = useTried();
  const unlocked = isThemeUnlocked(theme, support);
  const chosen = chosenTheme(support);
  const inUse = {
    colors: chosen.id === theme.id,
    background: (chosenBackground(support) ?? chosen).id === theme.id,
    icon: theme.id !== 'auto' && iconInUse(support).id === theme.id,
  };
  const trying = { colors: tried.theme?.id === theme.id, background: tried.background?.id === theme.id };
  const papers = theme.palette ? [theme.palette] : [themeColors(theme, false), themeColors(theme, true)];
  const first = papers[0];
  const last = papers[papers.length - 1];
  const name = t(theme.name);
  const remaining = theme.videos - support.videosWatched;
  const detail = !theme.palette
    ? unlocked
      ? t('Light or Dark, following your phone')
      : t('Follows your phone · comes with Dark')
    : unlocked
      ? theme.videos === 0
        ? t('Free')
        : t('Unlocked')
      : remaining < theme.videos
        ? t('{videos} more', { videos: count(remaining, 'video') })
        : t('Unlocks after {videos}', { videos: count(theme.videos, 'video') });

  const useAll = () => {
    stopTrying();
    updateSupport(() => ({ themeId: theme.id, backgroundId: null }));
  };
  const tryAll = () => {
    const on = trying.colors && trying.background;
    tryTheme(on ? null : theme.id);
    tryBackground(on ? null : theme.id);
  };
  // Only the colours change: the background showing stays, now picked for itself.
  const useColors = () => {
    tryTheme(null);
    updateSupport((s) => {
      const background = chosenBackground(s) ?? chosenTheme(s);
      return { themeId: theme.id, backgroundId: background.id === theme.id ? null : background.id };
    });
  };
  const useBackground = () => {
    tryBackground(null);
    updateSupport((s) => ({ backgroundId: theme.id === chosenTheme(s).id ? null : theme.id }));
  };
  const useIcon = () => updateSupport(() => ({ iconId: theme.id === 'light' ? null : theme.id }));

  return (
    <View style={[styles.themeCard, inUse.colors ? { borderWidth: 2, borderColor: palette.exercise } : { borderColor: palette.border }]}>
      <View style={[StyleSheet.absoluteFill, styles.papers]}>
        {papers.map((paper, i) => (
          <View key={paper.backdrop.id} style={i === 0 ? styles.paperStart : styles.paperEnd}>
            <Backdrop backdrop={paper.backdrop} />
          </View>
        ))}
      </View>
      {/* The whole card, under its words and beside its buttons (a button can't hold buttons). */}
      <Pressable
        onPress={unlocked ? useAll : tryAll}
        accessibilityRole="button"
        accessibilityLabel={`${name}. ${detail}`}
        accessibilityState={{
          selected: unlocked ? inUse.colors && inUse.background : trying.colors && trying.background,
        }}
        accessibilityHint={unlocked ? undefined : t('Tap a locked theme to try its colors here.')}
        style={({ pressed }) => [StyleSheet.absoluteFill, pressed && { backgroundColor: first.text, opacity: 0.06 }]}
      />
      <View style={styles.themeText}>
        <Text style={[styles.themeName, { color: first.text }]}>{name}</Text>
        <View style={styles.themeDetailRow}>
          {!unlocked && <Ionicons name="lock-closed" size={12} color={first.textMuted} />}
          <Text style={[styles.themeDetail, { color: first.textMuted }]}>{detail}</Text>
        </View>
      </View>
      <View style={styles.parts}>
        <PartButton
          paper={last}
          label={t('Colors: {theme}', { theme: name })}
          inUse={inUse.colors}
          trying={trying.colors}
          onPress={unlocked ? useColors : () => tryTheme(trying.colors ? null : theme.id)}
        >
          <View style={styles.partDots}>
            <View style={[styles.partDot, { backgroundColor: last.exercise, borderColor: last.card }]} />
            <View style={[styles.partDot, styles.partDotOver, { backgroundColor: last.food, borderColor: last.card }]} />
          </View>
        </PartButton>
        <PartButton
          paper={last}
          label={t('Background: {theme}', { theme: name })}
          inUse={inUse.background}
          trying={trying.background}
          onPress={unlocked ? useBackground : () => tryBackground(trying.background ? null : theme.id)}
        >
          <Ionicons name="image-outline" size={20} color={last.text} />
        </PartButton>
        {theme.id === 'auto' ? (
          // Automatic has Light's icon: nothing of its own to pick.
          <View style={styles.part} />
        ) : (
          <PartButton
            paper={last}
            label={t('Icon: {theme}', { theme: name })}
            inUse={inUse.icon}
            locked={!unlocked}
            onPress={unlocked ? useIcon : undefined}
          >
            <AppIconTile icon={iconOf(theme)} size={28} />
          </PartButton>
        )}
      </View>
    </View>
  );
}

/**
 * One part of a theme to pick on its own, drawn on the theme's card: a check when it's the one in
 * use, an eye while it's being tried, and a lock when it can't be picked or tried yet.
 */
function PartButton({
  paper,
  label,
  inUse,
  trying = false,
  locked = false,
  onPress,
  children,
}: {
  paper: Palette;
  label: string;
  inUse: boolean;
  trying?: boolean;
  locked?: boolean;
  onPress?: () => void;
  children: ReactNode;
}) {
  const marked = inUse || trying;
  const badge = inUse ? 'checkmark' : trying ? 'eye' : locked ? 'lock-closed' : null;
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      hitSlop={4}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected: marked, disabled: !onPress }}
      style={({ pressed }) => [
        styles.part,
        { backgroundColor: paper.card, borderColor: marked ? paper.text : paper.border, borderWidth: marked ? 2 : 1 },
        (pressed || !onPress) && { opacity: !onPress ? 0.55 : 0.75 },
      ]}
    >
      {children}
      {badge && (
        <View style={[styles.partBadge, { backgroundColor: paper.text, borderColor: paper.card }]}>
          <Ionicons name={badge} size={10} color={paper.card} />
        </View>
      )}
    </Pressable>
  );
}

/**
 * The offer of a video, saying before it plays exactly what it gives: one step toward the next
 * theme while any is locked, and one card the player doesn't have while any is left.
 */
function VideoCard({
  next,
  watched,
  cardsLeft,
  status,
  onPlay,
  onRetry,
  onTest,
  onHowCardsWork,
}: {
  next?: ThemeDef;
  watched: number;
  cardsLeft: number;
  status: VideoStatus;
  onPlay: () => void;
  onRetry: () => void;
  /** Rewards a video without playing one, for testers. */
  onTest: () => void;
  onHowCardsWork: () => void;
}) {
  const palette = usePalette();
  const remaining = next ? next.videos - watched : 0;
  const button: Record<VideoStatus, { label: string; onPress?: () => void }> = {
    ready: { label: t('Watch a video'), onPress: onPlay },
    loading: { label: t('Loading a video…') },
    failed: { label: t('No video right now · Try again'), onPress: onRetry },
    unavailable: { label: t('Videos work in the app from Google Play') },
  };
  const { label, onPress } = button[status];

  return (
    <View ref={useTourTarget('themes.video')} style={[styles.card, { backgroundColor: palette.exerciseSoft }]}>
      <View style={styles.cardTop}>
        <MaterialCommunityIcons name="play-circle" size={28} color={palette.exercise} />
        <Text style={[styles.cardTitle, { color: palette.text }]}>
          {!next
            ? t('Watch a video for a new card')
            : remaining === 1
              ? t('Watch a video to unlock {theme}', { theme: t(next.name) })
              : t('Watch {videos} to unlock {theme}', { videos: count(remaining, 'video'), theme: t(next.name) })}
        </Text>
      </View>
      <Text style={[styles.cardBody, { color: palette.textMuted }]}>
        {!next
          ? t('Each video you watch to the end gives you 1 card you don’t have yet, picked at random.')
          : cardsLeft > 0
            ? t('Each video you watch to the end counts toward {theme} and gives you 1 card you don’t have yet, picked at random.', {
                theme: t(next.name),
              })
            : t('Each short video you watch to the end counts, and you get this theme permanently.')}
      </Text>
      {next && (
        <>
          <View style={[styles.track, { backgroundColor: palette.card }]}>
            <View style={[styles.fill, { width: `${(watched / next.videos) * 100}%`, backgroundColor: palette.exercise }]} />
          </View>
          <Text style={[styles.progress, { color: palette.textMuted }]}>
            {t('{watched} of {videos}', { watched, videos: count(next.videos, 'video') })}
          </Text>
        </>
      )}
      <Pressable
        disabled={!onPress}
        onPress={onPress}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: palette.exercise, opacity: !onPress ? 0.5 : pressed ? 0.85 : 1 },
        ]}
      >
        <Text style={[styles.buttonLabel, { color: palette.onAccent }]}>{label}</Text>
      </Pressable>
      {cardsLeft > 0 && (
        <Pressable onPress={onHowCardsWork} hitSlop={8} accessibilityRole="button">
          <Text style={[styles.link, { color: palette.exercise }]}>{t('How cards work')}</Text>
        </Pressable>
      )}
      {TEST_TOOLS && (
        // Rewards a video without playing one: for Expo Go, the web and closed-testing builds.
        <Pressable
          onPress={onTest}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.button,
            { borderWidth: 1, borderColor: palette.exercise, backgroundColor: pressed ? palette.cardPressed : palette.card },
          ]}
        >
          <MaterialCommunityIcons name="flask-outline" size={18} color={palette.exercise} />
          <Text style={[styles.buttonLabel, { color: palette.exercise }]}>{t('Test: count a video as watched')}</Text>
        </Pressable>
      )}
    </View>
  );
}

function BadgeCard({
  badge,
  price,
  perks,
  state,
  disabled,
  onBuy,
}: {
  badge: keyof typeof BADGES;
  price: string;
  perks: string[];
  state: 'available' | 'owned' | 'included';
  disabled: boolean;
  onBuy: () => void;
}) {
  const palette = usePalette();
  const { label, icon, color } = BADGES[badge];
  const action =
    state === 'owned'
      ? t('You have this badge')
      : state === 'included'
        ? t('Included in Diamond')
        : t('Get it for {price}', { price });
  const canBuy = state === 'available' && !disabled;

  return (
    <View style={[styles.card, { backgroundColor: palette.card, borderColor: color, borderWidth: 1 }]}>
      <View style={styles.cardTop}>
        <MaterialCommunityIcons name={icon} size={28} color={color} />
        <Text style={[styles.cardTitle, { color: palette.text }]}>{t(label)}</Text>
        <Text style={[styles.price, { color }]}>{price}</Text>
      </View>
      {perks.map((perk) => (
        <View key={perk} style={styles.perk}>
          <Ionicons name="checkmark" size={16} color={color} />
          <Text style={[styles.perkText, { color: palette.text }]}>{perk}</Text>
        </View>
      ))}
      <Pressable
        disabled={!canBuy}
        onPress={onBuy}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: color, opacity: !canBuy ? (state === 'available' ? 0.5 : 0.8) : pressed ? 0.85 : 1 },
        ]}
      >
        <Text style={[styles.buttonLabel, { color: '#ffffff' }]}>{action}</Text>
      </Pressable>
    </View>
  );
}

function TipJar({
  price,
  disabled,
  onTip,
}: {
  price: (id: string) => string | undefined;
  disabled: boolean;
  onTip: (id: string) => void;
}) {
  const palette = usePalette();
  const { tipsUsd } = useSupport();
  const [tip, setTip] = useState(TIPS[2]);
  const label = (t: (typeof TIPS)[number]) => price(t.id) ?? `$${t.usd}`;

  return (
    <Section title={t('Tip jar')}>
      <Text style={[styles.note, { color: palette.textMuted }]}>
        {t(
          'Pick any amount. Tips add up: at {gold} in total you get everything in Gold, and at {diamond} everything in Diamond, without the badges.',
          { gold: `$${GOLD_TIPS_USD}`, diamond: `$${DIAMOND_TIPS_USD}` },
        )}
      </Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.amounts}>
        {TIPS.map((t) => (
          <Chip key={t.id} label={label(t)} color={palette.food} selected={t.id === tip.id} onPress={() => setTip(t)} />
        ))}
      </ScrollView>
      <Pressable
        disabled={disabled}
        onPress={() => onTip(tip.id)}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: palette.food, opacity: disabled ? 0.5 : pressed ? 0.85 : 1 },
        ]}
      >
        <MaterialCommunityIcons name="hand-heart" size={18} color={palette.onAccent} />
        <Text style={[styles.buttonLabel, { color: palette.onAccent }]}>{t('Tip {price}', { price: label(tip) })}</Text>
      </Pressable>
      {tipsUsd > 0 && (
        <Text style={[styles.note, { color: palette.textMuted }]}>
          {t('You’ve tipped {amount} in total. Thank you!', { amount: `$${tipsUsd}` })}
        </Text>
      )}
    </Section>
  );
}

/** Opens an email to the developer with the name for the credits and the Google Play orders that earned it. */
function emailCreditsName(name: string) {
  const { orders } = getSupport();
  const subject = encodeURIComponent('Name for the credits');
  const body = encodeURIComponent(`Name: ${name}\nGoogle Play orders: ${orders.join(', ') || 'none'}`);
  Linking.openURL(`mailto:${CREDITS_EMAIL}?subject=${subject}&body=${body}`).catch(() => {});
}

/** The address the name goes to, written out to copy or tap, for when no email opens by itself. */
function CreditsEmail() {
  const palette = usePalette();
  return (
    <View style={{ gap: 2 }}>
      <Text style={[styles.note, { color: palette.textMuted }]}>{t('Or email it yourself to:')}</Text>
      <Text
        selectable
        onPress={() => emailCreditsName('')}
        accessibilityRole="link"
        style={[styles.email, { color: BADGES.diamond.color }]}
      >
        {CREDITS_EMAIL}
      </Text>
    </View>
  );
}

/** A name field and Send: keeps the name here (it shows in the credits on this phone) and opens the email. */
function NameForm({ onSent }: { onSent?: () => void }) {
  const palette = usePalette();
  const { creditName } = useSupport();
  const [name, setName] = useState(creditName ?? '');

  const send = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    updateSupport(() => ({ creditName: trimmed, creditsAsked: true }));
    emailCreditsName(trimmed);
    onSent?.();
  };

  return (
    <View style={styles.nameRow}>
      <TextInput maxFontSizeMultiplier={MAX_TEXT_SCALE}
        value={name}
        onChangeText={setName}
        placeholder={t('Name or nickname')}
        placeholderTextColor={palette.textMuted}
        maxLength={40}
        autoCapitalize="words"
        returnKeyType="send"
        onSubmitEditing={send}
        style={[
          styles.input,
          { color: palette.text, backgroundColor: palette.card, borderColor: palette.border, fontFamily: inputFont('400') },
        ]}
      />
      <Pressable
        disabled={!name.trim()}
        onPress={send}
        accessibilityRole="button"
        style={({ pressed }) => [
          styles.button,
          { backgroundColor: BADGES.diamond.color, opacity: !name.trim() ? 0.5 : pressed ? 0.85 : 1 },
        ]}
      >
        <Text style={[styles.buttonLabel, { color: '#ffffff' }]}>{t('Send')}</Text>
      </Pressable>
    </View>
  );
}

/**
 * Shown once, as soon as a Diamond badge (or $10 in tips) is credited: a thank-you that asks for
 * the name to put in the credits and gives the address to send it to.
 */
function CreditsWelcome() {
  const palette = usePalette();
  const later = () => updateSupport(() => ({ creditsAsked: true }));
  return (
    <Modal visible transparent animationType="fade" statusBarTranslucent onRequestClose={later}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.welcomeBackdrop}>
        <View style={[styles.welcome, { backgroundColor: palette.background, borderColor: BADGES.diamond.color }]}>
          <View style={styles.cardTop}>
            <MaterialCommunityIcons name={BADGES.diamond.icon} size={28} color={BADGES.diamond.color} />
            <Text style={[styles.cardTitle, { color: palette.text }]}>{t('Thank you!')}</Text>
          </View>
          <Text style={[styles.cardBody, { color: palette.text }]}>
            {t('Your name can now go in the app’s credits. Type the name you’d like shown, then send the email that opens.')}
          </Text>
          <NameForm />
          <CreditsEmail />
          <Pressable onPress={later} hitSlop={8} accessibilityRole="button">
            <Text style={[styles.link, { color: palette.textMuted }]}>{t('Later')}</Text>
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/** Diamond supporters (and $10+ tippers) send the name they want in the credits by email. */
function CreditsName() {
  const palette = usePalette();
  const { creditName } = useSupport();
  const [editing, setEditing] = useState(!creditName);

  return (
    <Section title={t('Your name in the credits')}>
      {editing ? (
        <>
          <Text style={[styles.note, { color: palette.textMuted }]}>
            {t('Type the name you’d like shown, then send the email that opens. It’s added with the next update.')}
          </Text>
          <NameForm onSent={() => setEditing(false)} />
          <CreditsEmail />
        </>
      ) : (
        <View style={styles.nameRow}>
          <Text style={[styles.note, { flex: 1, color: palette.text }]}>
            {t('“{name}” is in the credits from the next update.', { name: creditName ?? '' })}
          </Text>
          <Pressable onPress={() => setEditing(true)} hitSlop={8} accessibilityRole="button">
            <Text style={[styles.link, { color: palette.textMuted }]}>{t('Change')}</Text>
          </Pressable>
        </View>
      )}
    </Section>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 48, gap: 24 },
  strip: { gap: 10, paddingVertical: 2 },
  stripItem: { alignItems: 'center', gap: 4, width: 72 },
  stripCard: { borderWidth: 2, borderRadius: 8, padding: 1 },
  stripMark: { position: 'absolute', top: 4, end: 4, width: 20, height: 20, borderRadius: 10, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
  stripName: { fontSize: 12, lineHeight: 16, fontWeight: '600' },
  section: { gap: 10 },
  sectionTitle: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30 },
  list: { gap: 8 },
  // A theme's card, painted in its backdrop; a 2px edge in the accent when its colours are in use.
  themeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 76,
    paddingStart: 14,
    paddingEnd: 14,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
    overflow: 'hidden',
  },
  papers: { flexDirection: 'row' },
  paperStart: { flex: 1 },
  paperEnd: { width: PARTS_END },
  // Taps on the words and between the buttons go through to the card.
  themeText: { flex: 1, gap: 2, pointerEvents: 'none' },
  themeName: { fontFamily: DISPLAY, fontSize: 19, lineHeight: 24 },
  themeDetailRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  themeDetail: { flexShrink: 1, fontSize: 13 },
  parts: { flexDirection: 'row', gap: PART_GAP, pointerEvents: 'box-none' },
  part: { width: PART, height: PART, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  partDots: { flexDirection: 'row' },
  partDot: { width: 14, height: 14, borderRadius: 7, borderWidth: 1.5 },
  partDotOver: { marginStart: -5 },
  // A part's mark, on its corner: in use, being tried, or locked.
  partBadge: {
    position: 'absolute',
    top: -6,
    end: -6,
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Says a theme is being tried; matte, edged in the themes' colour.
  trying: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 10, borderWidth: 1 },
  tryingStop: { fontSize: 15, fontWeight: '700' },
  card: { borderRadius: 10, padding: 16, gap: 10 },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardTitle: { flex: 1, fontFamily: DISPLAY, fontSize: 18 },
  cardBody: { fontSize: 14, lineHeight: 20 },
  price: { fontSize: 16, fontWeight: '800' },
  track: { height: 6, borderRadius: 3, overflow: 'hidden' },
  fill: { height: 6, borderRadius: 3 },
  progress: { fontSize: 13, fontWeight: '600' },
  perk: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  perkText: { fontSize: 14 },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonLabel: { fontSize: 15, fontWeight: '700' },
  amounts: { gap: 8, paddingEnd: 16 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, fontSize: 15, borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10 },
  note: { fontSize: 14, lineHeight: 20 },
  link: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
  email: { fontSize: 15, fontWeight: '700' },
  welcomeBackdrop: { flex: 1, justifyContent: 'center', padding: 20, backgroundColor: 'rgba(0, 0, 0, 0.45)' },
  // A floating overlay, so it may cast a soft shadow.
  welcome: {
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    gap: 12,
    padding: 20,
    borderRadius: 10,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
  },
});
