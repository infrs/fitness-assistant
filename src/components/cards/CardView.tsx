import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { useEffect } from 'react';
import { Image, Modal, Pressable, ScrollView, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { markCardSeen } from '../../collection';
import { cardNumber, getCard } from '../../data/cardDraw';
import type { CardDef } from '../../data/cards';
import { getExercise } from '../../data/exercises';
import { getFood } from '../../data/foods';
import { NUTRIENTS } from '../../data/nutrients';
import { DISPLAY, DISPLAY_BOLD, DISPLAY_ITALIC } from '../../fonts';
import { dirIcon, directionProps, t, tn } from '../../i18n';
import { cardText } from '../../i18n/cardText';
import { APP_NAME, shareLines } from '../../share';
import { onShell, shellColor, usePalette } from '../../theme';
import { Text } from '../ui/Text';
import { CATEGORY_ICON, categoryColor, categoryName, categorySection, KIND_ICON, kindName } from './cardStyle';

/** The name of the page a card links to, and how to open it; null when the page no longer exists. */
function relatedPage(card: CardDef): { name: string; open: () => void } | null {
  const related = card.related;
  if (!related) return null;
  if (related.to === 'nutrient') {
    const nutrient = NUTRIENTS.find((n) => n.key === related.key);
    return nutrient
      ? { name: t(nutrient.name), open: () => router.push({ pathname: '/foods/nutrient/[key]', params: { key: nutrient.key } }) }
      : null;
  }
  if (related.to === 'food') {
    const food = getFood(related.id);
    return food
      ? { name: t(food.name), open: () => router.push({ pathname: '/foods/item/[id]', params: { id: String(food.id) } }) }
      : null;
  }
  const exercise = getExercise(related.id);
  return exercise
    ? { name: tn(exercise.name), open: () => router.push({ pathname: '/exercises/[id]', params: { id: exercise.id } }) }
    : null;
}

export function shareCard(card: CardDef) {
  const { title, body } = cardText(card);
  shareLines(
    [title, body, t('Source: {source}', { source: card.source })],
    t('Collect more cards like this in {name}. It’s free on Google Play:', { name: APP_NAME }),
  );
}

/**
 * A found card: its category on a band in the category's colour, like an atlas's page-edge tab,
 * then the kind, the title, the text, its source and the page in the app it relates to.
 */
export function CardFace({ card, onRelated }: { card: CardDef; onRelated?: () => void }) {
  const palette = usePalette();
  const { title, body } = cardText(card);
  const accent = categoryColor(palette, card.category);
  const related = relatedPage(card);

  return (
    <View style={[styles.card, { backgroundColor: palette.background, borderColor: palette.border }]}>
      <View style={styles.clip}>
        <View style={[styles.band, { backgroundColor: shellColor(palette, categorySection(card.category)) }]}>
          <MaterialCommunityIcons name={CATEGORY_ICON[card.category]} size={20} color={onShell(palette)} />
          <Text style={[styles.bandName, { color: onShell(palette) }]}>{categoryName(card.category)}</Text>
          <Text style={[styles.bandNumber, { color: onShell(palette) }]}>{t('No. {n}', { n: cardNumber(card) })}</Text>
        </View>
        <View style={styles.inner}>
          <View style={styles.kind}>
            <MaterialCommunityIcons name={KIND_ICON[card.kind]} size={16} color={accent} />
            <Text style={[styles.kindLabel, { color: accent }]}>{kindName(card.kind)}</Text>
          </View>
          <Text style={[styles.title, { color: palette.text }]} accessibilityRole="header">
            {title}
          </Text>
          <Text style={[styles.body, { color: palette.text }]}>{body}</Text>
          <Text style={[styles.source, { color: palette.textMuted }]}>{t('Source: {source}', { source: card.source })}</Text>
          {related && (
            <Pressable
              onPress={() => {
                onRelated?.();
                related.open();
              }}
              hitSlop={8}
              accessibilityRole="link"
              style={({ pressed }) => [styles.related, { opacity: pressed ? 0.6 : 1 }]}
            >
              <Text style={[styles.relatedLabel, { color: accent }]}>{t('Read more: {page}', { page: related.name })}</Text>
              <Ionicons name={dirIcon('chevron-forward')} size={16} color={accent} />
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

/** The back of every card: a plate in the Themes & badges colour with the atlas's medallion. */
function CardBack() {
  const palette = usePalette();
  const ink = onShell(palette);
  return (
    <View style={[StyleSheet.absoluteFill, styles.back, { backgroundColor: shellColor(palette, 'anatomy') }]}>
      <View style={[styles.backFrame, { borderColor: ink }]} />
      <Image fadeDuration={0} source={require('../../../assets/icons/chapter-themes.png')} style={[styles.backEmblem, { tintColor: ink }]} />
      <Text style={[styles.backName, { color: ink }]}>{APP_NAME}</Text>
    </View>
  );
}

/** The card turning over from its back to its face, or fading in when the phone asks for less motion. */
function Flip({ card, onRelated }: { card: CardDef; onRelated: () => void }) {
  const reduceMotion = useReducedMotion();
  const turn = useSharedValue(0);

  useEffect(() => {
    turn.set(
      reduceMotion
        ? withTiming(1, { duration: 250 })
        : withDelay(450, withTiming(1, { duration: 700, easing: Easing.inOut(Easing.cubic) })),
    );
  }, [reduceMotion, turn]);

  // Each side turns a quarter: the back away until it's edge-on, then the face in from edge-on.
  const backStyle = useAnimatedStyle(() => ({
    opacity: turn.get() < 0.5 ? 1 : 0,
    transform: [{ perspective: 900 }, { rotateY: `${interpolate(turn.get(), [0, 0.5], [0, 90], Extrapolation.CLAMP)}deg` }],
  }));
  const faceStyle = useAnimatedStyle(() =>
    reduceMotion
      ? { opacity: turn.get() }
      : {
          opacity: turn.get() < 0.5 ? 0 : 1,
          transform: [{ perspective: 900 }, { rotateY: `${interpolate(turn.get(), [0.5, 1], [-90, 0], Extrapolation.CLAMP)}deg` }],
        },
  );

  return (
    <View>
      <Animated.View style={faceStyle}>
        <CardFace card={card} onRelated={onRelated} />
      </Animated.View>
      {!reduceMotion && (
        <Animated.View pointerEvents="none" aria-hidden style={[StyleSheet.absoluteFill, backStyle]}>
          <CardBack />
        </Animated.View>
      )}
    </View>
  );
}

interface CardModalProps {
  cardId: string;
  /** 'reveal' turns a card just found over, under a heading; 'view' shows a card from the collection. */
  mode: 'reveal' | 'view';
  /** Above the card when revealing, like "New card". */
  heading?: string;
  /** Under the heading, like the theme a video also unlocked. */
  note?: string;
  /** Adds "View collection", for a card revealed away from the collection. */
  onViewCollection?: () => void;
  onClose: () => void;
}

/**
 * A card over the page, with Share and Done. Opening a card from the collection marks it seen, so
 * it stops showing as new there. Mount it only while it's showing.
 */
export function CardModal({ cardId, mode, heading, note, onViewCollection, onClose }: CardModalProps) {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const directed = directionProps();
  const card = getCard(cardId);

  useEffect(() => {
    if (mode === 'view') markCardSeen(cardId);
  }, [mode, cardId]);

  if (!card) return null;

  return (
    <Modal visible transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View {...directed} style={[directed.style, styles.backdrop]}>
        <ScrollView contentContainerStyle={[styles.scroll, { paddingTop: insets.top + 24, paddingBottom: insets.bottom + 24 }]}>
          <View style={styles.stack} accessibilityViewIsModal>
            {heading && (
              <View style={styles.heading} accessibilityLiveRegion="polite">
                <Text style={styles.headingText}>{heading}</Text>
                {note && <Text style={styles.note}>{note}</Text>}
              </View>
            )}
            {mode === 'reveal' ? <Flip card={card} onRelated={onClose} /> : <CardFace card={card} onRelated={onClose} />}
            <View style={styles.actions}>
              <ActionButton icon="share-variant" label={t('Share')} onPress={() => shareCard(card)} />
              {onViewCollection && (
                <ActionButton
                  icon="cards-outline"
                  label={t('View collection')}
                  onPress={() => {
                    onClose();
                    onViewCollection();
                  }}
                />
              )}
              <Pressable
                onPress={onClose}
                accessibilityRole="button"
                style={({ pressed }) => [
                  styles.action,
                  { backgroundColor: shellColor(palette, 'anatomy'), borderColor: shellColor(palette, 'anatomy') },
                  pressed && { opacity: 0.85 },
                ]}
              >
                <Text style={[styles.actionLabel, { color: onShell(palette) }]}>{t('Done')}</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
}

function ActionButton({
  icon,
  label,
  onPress,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  onPress: () => void;
}) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.action,
        { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
      ]}
    >
      <MaterialCommunityIcons name={icon} size={18} color={palette.text} />
      <Text style={[styles.actionLabel, { color: palette.text }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, backgroundColor: 'rgba(0, 0, 0, 0.6)' },
  scroll: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 20 },
  stack: { width: '100%', maxWidth: 380, alignSelf: 'center', gap: 16 },
  heading: { gap: 4, alignItems: 'center' },
  // On the dark backdrop in every theme, so always white.
  headingText: { fontFamily: DISPLAY_BOLD, fontSize: 24, lineHeight: 30, color: '#ffffff', textAlign: 'center' },
  note: { fontSize: 14, lineHeight: 20, fontWeight: '600', color: 'rgba(255, 255, 255, 0.85)', textAlign: 'center' },
  // A floating overlay, so it may cast a soft shadow.
  card: {
    borderRadius: 10,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 10,
  },
  // Inside the card, so the band takes its rounded corners while the shadow stays outside.
  clip: { borderRadius: 9, overflow: 'hidden' },
  band: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, paddingVertical: 12 },
  bandName: { flex: 1, fontFamily: DISPLAY_BOLD, fontSize: 18, lineHeight: 23 },
  bandNumber: { fontSize: 13, fontWeight: '600', letterSpacing: 0.2 },
  inner: { padding: 18, paddingTop: 16, gap: 10 },
  kind: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  kindLabel: { fontSize: 13, fontWeight: '600', letterSpacing: 0.2 },
  title: { fontFamily: DISPLAY, fontSize: 25, lineHeight: 31 },
  body: { fontSize: 16, lineHeight: 24 },
  source: { fontFamily: DISPLAY_ITALIC, fontSize: 14, lineHeight: 19, marginTop: 2 },
  related: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-start', paddingVertical: 4 },
  relatedLabel: { fontSize: 15, fontWeight: '600' },
  back: { borderRadius: 10, alignItems: 'center', justifyContent: 'center', gap: 12, overflow: 'hidden' },
  backFrame: { ...StyleSheet.absoluteFill, margin: 10, borderRadius: 6, borderWidth: 1, opacity: 0.4 },
  backEmblem: { width: 76, height: 76 },
  backName: { fontFamily: DISPLAY_BOLD, fontSize: 22, lineHeight: 28 },
  actions: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 10 },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: 8,
    borderWidth: 1,
  },
  actionLabel: { fontSize: 15, fontWeight: '600' },
});
