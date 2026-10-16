import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useState, type ReactNode } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { Chip } from '../components/ui/Chip';
import { BADGES, SupporterBadge } from '../components/ui/SupporterBadge';
import { inputFont, Text } from '../components/ui/Text';
import { DISPLAY } from '../fonts';
import { count, t } from '../i18n';
import { useRewardedVideo, type VideoStatus } from '../support/ads';
import { CREDITS_EMAIL, DIAMOND_BADGE, DIAMOND_TIPS_USD, GOLD_BADGE, GOLD_TIPS_USD, TIPS } from '../support/config';
import { usePurchases } from '../support/purchases';
import { getSupport, perksOf, updateSupport, useSupport } from '../support/store';
import { isThemeUnlocked, themeColors, THEMES, usePalette, type ThemeDef } from '../theme';


/** Counts a watched video, and switches to the theme it unlocked, if any. */
function rewardVideo() {
  const before = getSupport();
  updateSupport((s) => ({ videosWatched: s.videosWatched + 1 }));
  const after = getSupport();
  const unlocked = THEMES.find((t) => t.palette && !isThemeUnlocked(t, before) && isThemeUnlocked(t, after));
  if (unlocked) updateSupport(() => ({ themeId: unlocked.id }));
}

/**
 * Themes, unlocked by watching short rewarded videos (counted in total, kept for good) or all
 * at once with a supporter badge; the badges; and the tip jar.
 */
export default function ThemesAndBadges() {
  const palette = usePalette();
  const support = useSupport();
  const perks = perksOf(support);
  const store = usePurchases();
  const video = useRewardedVideo(rewardVideo);
  const next = perks.allThemes ? undefined : THEMES.find((t) => t.palette && !isThemeUnlocked(t, support));

  return (
    <ScrollView contentContainerStyle={styles.content}>
      {perks.badge && <SupporterBadge badge={perks.badge} />}

      <Section title={t('Themes')}>
        <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
          {THEMES.map((theme, i) => (
            <ThemeRow key={theme.id} theme={theme} first={i === 0} />
          ))}
        </View>
        {next && (
          <VideoCard
            next={next}
            watched={support.videosWatched}
            status={video.status}
            onPlay={video.play}
            onRetry={video.retry}
          />
        )}
      </Section>

      <Section title={t('Supporter badges')}>
        <BadgeCard
          badge="gold"
          price={store.price(GOLD_BADGE.id) ?? `$${GOLD_BADGE.usd}`}
          perks={[t('Every theme, including Dark'), t('No more share prompts'), t('A gold badge on the home screen')]}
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
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={styles.section}>
      <Text style={[styles.sectionTitle, { color: palette.text }]}>{title}</Text>
      {children}
    </View>
  );
}

function ThemeRow({ theme, first }: { theme: ThemeDef; first: boolean }) {
  const palette = usePalette();
  const support = useSupport();
  const unlocked = isThemeUnlocked(theme, support);
  const selected = support.themeId === theme.id;
  const remaining = theme.videos - support.videosWatched;
  const swatches = theme.palette ? [theme.palette] : [themeColors(theme, false), themeColors(theme, true)];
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

  return (
    <Pressable
      disabled={!unlocked}
      onPress={() => updateSupport(() => ({ themeId: theme.id }))}
      accessibilityRole="radio"
      accessibilityState={{ selected, disabled: !unlocked }}
      style={({ pressed }) => [
        styles.themeRow,
        !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
        pressed && { backgroundColor: palette.cardPressed },
      ]}
    >
      <View style={styles.swatches}>
        {swatches.map((colors, i) => (
          <View key={i} style={[styles.swatch, { backgroundColor: colors.background, borderColor: palette.border }]}>
            <View style={[styles.dot, { backgroundColor: colors.exercise }]} />
            <View style={[styles.dot, { backgroundColor: colors.food }]} />
          </View>
        ))}
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={[styles.themeName, { color: unlocked ? palette.text : palette.textMuted }]}>{t(theme.name)}</Text>
        <Text style={[styles.themeDetail, { color: palette.textMuted }]}>{detail}</Text>
      </View>
      {unlocked ? (
        <Ionicons
          name={selected ? 'checkmark-circle' : 'ellipse-outline'}
          size={22}
          color={selected ? palette.exercise : palette.border}
        />
      ) : (
        <Ionicons name="lock-closed" size={18} color={palette.textMuted} />
      )}
    </Pressable>
  );
}

function VideoCard({
  next,
  watched,
  status,
  onPlay,
  onRetry,
}: {
  next: ThemeDef;
  watched: number;
  status: VideoStatus;
  onPlay: () => void;
  onRetry: () => void;
}) {
  const palette = usePalette();
  const remaining = next.videos - watched;
  const button: Record<VideoStatus, { label: string; onPress?: () => void }> = {
    ready: { label: t('Watch a video'), onPress: onPlay },
    loading: { label: t('Loading a video…') },
    failed: { label: t('No video right now · Try again'), onPress: onRetry },
    unavailable: { label: t('Videos work in the app from Google Play') },
  };
  const { label, onPress } = button[status];

  return (
    <View style={[styles.card, { backgroundColor: palette.exerciseSoft }]}>
      <View style={styles.cardTop}>
        <MaterialCommunityIcons name="play-circle" size={28} color={palette.exercise} />
        <Text style={[styles.cardTitle, { color: palette.text }]}>
          {remaining === 1
            ? t('Watch a video to unlock {theme}', { theme: t(next.name) })
            : t('Watch {videos} to unlock {theme}', { videos: count(remaining, 'video'), theme: t(next.name) })}
        </Text>
      </View>
      <Text style={[styles.cardBody, { color: palette.textMuted }]}>
        {t('Each short video you watch to the end counts, and themes stay unlocked for good.')}
      </Text>
      <View style={[styles.track, { backgroundColor: palette.card }]}>
        <View style={[styles.fill, { width: `${(watched / next.videos) * 100}%`, backgroundColor: palette.exercise }]} />
      </View>
      <Text style={[styles.progress, { color: palette.textMuted }]}>
        {t('{watched} of {videos}', { watched, videos: count(next.videos, 'video') })}
      </Text>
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
      {__DEV__ && status === 'unavailable' && (
        // Videos need a development build; this lets themes be tried in Expo Go and on the web.
        <Pressable onPress={rewardVideo} hitSlop={8} accessibilityRole="button">
          <Text style={[styles.link, { color: palette.textMuted }]}>{t('Development only: count a video')}</Text>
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

/** Diamond supporters (and $10+ tippers) send the name they want in the credits by email. */
function CreditsName() {
  const palette = usePalette();
  const { creditName, orders } = useSupport();
  const [editing, setEditing] = useState(!creditName);
  const [name, setName] = useState(creditName ?? '');

  const send = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    updateSupport(() => ({ creditName: trimmed }));
    setEditing(false);
    const subject = encodeURIComponent('Name for the credits');
    const body = encodeURIComponent(`Name: ${trimmed}\nGoogle Play orders: ${orders.join(', ') || 'none'}`);
    Linking.openURL(`mailto:${CREDITS_EMAIL}?subject=${subject}&body=${body}`).catch(() => {});
  };

  return (
    <Section title={t('Your name in the credits')}>
      {editing ? (
        <>
          <Text style={[styles.note, { color: palette.textMuted }]}>
            {t('Type the name you’d like shown, then send the email that opens. It’s added with the next update.')}
          </Text>
          <View style={styles.nameRow}>
            <TextInput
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
  section: { gap: 10 },
  sectionTitle: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30 },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  themeRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12 },
  swatches: { flexDirection: 'row', gap: 4, width: 76 },
  swatch: { flexDirection: 'row', gap: 3, padding: 6, borderRadius: 6, borderWidth: 1 },
  dot: { width: 10, height: 10, borderRadius: 5 },
  themeName: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  themeDetail: { fontSize: 13 },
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
});
