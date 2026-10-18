import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { CardModal } from '../components/cards/CardView';
import { categoryColor, categoryName, KIND_ICON, kindName } from '../components/cards/cardStyle';
import { FreeCard } from '../components/cards/FreeCard';
import { HowCardsWork } from '../components/cards/HowCardsWork';
import { Chip } from '../components/ui/Chip';
import { Text } from '../components/ui/Text';
import { collectionProgress, ownedIds, useCollection } from '../collection';
import { cardNumber, CARDS_BY_CATEGORY, getCard } from '../data/cardDraw';
import { CARD_CATEGORIES, type CardCategory, type CardDef } from '../data/cards';
import { CAPTION, DISPLAY, DISPLAY_ITALIC } from '../fonts';
import { count, dirIcon, t } from '../i18n';
import { cardText } from '../i18n/cardText';
import { SHOW_LOCKED_TITLES } from '../support/config';
import { usePalette } from '../theme';

function isCategory(value: unknown): value is CardCategory {
  return CARD_CATEGORIES.some((c) => c.id === value);
}

/**
 * Every card, a category at a time, numbered like the plates of an atlas. Found cards show their
 * kind and title and open to the full card; the rest show only their number and kind.
 */
export default function Collection() {
  const palette = usePalette();
  const params = useLocalSearchParams<{ category?: string }>();
  const collection = useCollection();
  const [category, setCategory] = useState<CardCategory>(isCategory(params.category) ? params.category : 'muscles');
  const [opened, setOpened] = useState<string | null>(null);
  const [freeCard, setFreeCard] = useState<string | null>(null);
  const [howOpen, setHowOpen] = useState(false);
  const progress = collectionProgress(collection);
  const owned = new Set(ownedIds(collection));
  const seen = new Set(collection.seen);
  const { found, total } = progress.byCategory[category];

  return (
    <>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[CAPTION, { color: palette.textMuted }]}>
          {t('{found} of {cards} found', { found: progress.found, cards: count(progress.total, 'card') })}
        </Text>
        <FreeCard
          onOpened={(id) => {
            const card = getCard(id);
            if (card) setCategory(card.category);
            setFreeCard(id);
          }}
        />

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
          {CARD_CATEGORIES.map(({ id }) => (
            <Chip
              key={id}
              label={categoryName(id)}
              color={categoryColor(palette, id)}
              selected={id === category}
              onPress={() => setCategory(id)}
            />
          ))}
        </ScrollView>

        <View style={styles.heading}>
          <Text style={[styles.title, { color: palette.text }]}>{categoryName(category)}</Text>
          <Text style={[styles.meta, { color: palette.textMuted }]}>{t('{found} of {total}', { found, total })}</Text>
        </View>
        <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
          {CARDS_BY_CATEGORY[category].map((card, i) => (
            <Slot
              key={card.id}
              card={card}
              first={i === 0}
              found={owned.has(card.id)}
              isNew={owned.has(card.id) && !seen.has(card.id)}
              onOpen={() => setOpened(card.id)}
            />
          ))}
        </View>

        <Pressable
          onPress={() => setHowOpen(true)}
          hitSlop={8}
          accessibilityRole="button"
          style={({ pressed }) => [styles.how, { opacity: pressed ? 0.6 : 1 }]}
        >
          <Ionicons name="information-circle-outline" size={18} color={palette.textMuted} />
          <Text style={[styles.howLabel, { color: palette.textMuted }]}>{t('How cards work')}</Text>
        </Pressable>
      </ScrollView>

      {opened && <CardModal cardId={opened} mode="view" onClose={() => setOpened(null)} />}
      {freeCard && (
        <CardModal cardId={freeCard} mode="reveal" heading={t('Today’s free card')} onClose={() => setFreeCard(null)} />
      )}
      {howOpen && <HowCardsWork onClose={() => setHowOpen(false)} />}
    </>
  );
}

/** One numbered place in the collection: a found card, or one still to find. */
function Slot({
  card,
  first,
  found,
  isNew,
  onOpen,
}: {
  card: CardDef;
  first: boolean;
  found: boolean;
  isNew: boolean;
  onOpen: () => void;
}) {
  const palette = usePalette();
  const accent = categoryColor(palette, card.category);
  const number = cardNumber(card);
  const where = { category: categoryName(card.category), n: number, kind: kindName(card.kind) };
  const rule = !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border };

  if (!found) {
    return (
      <View
        style={[styles.slot, rule]}
        accessible
        accessibilityLabel={
          SHOW_LOCKED_TITLES
            ? `${cardText(card).title}. ${t('{category}, card {n}, {kind}, not found yet', where)}`
            : t('{category}, card {n}, {kind}, not found yet', where)
        }
      >
        <View style={[styles.marker, { borderColor: palette.border, borderWidth: 1 }]}>
          <Text style={[styles.markerLabel, { color: palette.textMuted }]}>{number}</Text>
        </View>
        <View style={styles.slotText}>
          <View style={styles.kind}>
            <MaterialCommunityIcons name={KIND_ICON[card.kind]} size={14} color={palette.textMuted} />
            <Text style={[styles.kindLabel, { color: palette.textMuted }]}>{kindName(card.kind)}</Text>
          </View>
          {SHOW_LOCKED_TITLES ? (
            <Text style={[styles.slotTitle, { color: palette.textMuted }]}>{cardText(card).title}</Text>
          ) : (
            <Text style={[styles.locked, { color: palette.textMuted }]}>{t('Not found yet')}</Text>
          )}
        </View>
        <Ionicons name="lock-closed" size={16} color={palette.textMuted} />
      </View>
    );
  }

  const { title } = cardText(card);
  return (
    <Pressable
      onPress={onOpen}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${t('{category}, card {n}, {kind}', where)}${isNew ? `, ${t('New')}` : ''}`}
      style={({ pressed }) => [styles.slot, rule, pressed && { backgroundColor: palette.cardPressed }]}
    >
      <View style={[styles.marker, { backgroundColor: accent }]}>
        <Text style={[styles.markerLabel, { color: palette.onAccent }]}>{number}</Text>
      </View>
      <View style={styles.slotText}>
        <View style={styles.kind}>
          <MaterialCommunityIcons name={KIND_ICON[card.kind]} size={14} color={accent} />
          <Text style={[styles.kindLabel, { color: accent }]}>{kindName(card.kind)}</Text>
        </View>
        <Text style={[styles.slotTitle, { color: palette.text }]}>{title}</Text>
      </View>
      {isNew && (
        <View style={styles.newTag}>
          <View style={[styles.newDot, { backgroundColor: accent }]} />
          <Text style={[styles.newLabel, { color: accent }]}>{t('New')}</Text>
        </View>
      )}
      <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.textMuted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, paddingBottom: 48, gap: 12, width: '100%', maxWidth: 680, alignSelf: 'center' },
  chips: { gap: 8, paddingEnd: 16 },
  heading: { flexDirection: 'row', alignItems: 'baseline', gap: 8, marginTop: 8 },
  title: { flex: 1, fontFamily: DISPLAY, fontSize: 24, lineHeight: 30 },
  meta: { fontSize: 13, fontWeight: '600', letterSpacing: 0.2 },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  slot: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 12, minHeight: 64 },
  // A numbered circle, like a marker on an atlas plate: filled once found, an empty ring until then.
  marker: { width: 28, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  markerLabel: { fontSize: 13, fontWeight: '700' },
  slotText: { flex: 1, gap: 2 },
  kind: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  kindLabel: { fontSize: 12, fontWeight: '600', letterSpacing: 0.2 },
  slotTitle: { fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  locked: { fontFamily: DISPLAY_ITALIC, fontSize: 15, lineHeight: 20 },
  newTag: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  newDot: { width: 8, height: 8, borderRadius: 4 },
  newLabel: { fontSize: 12, fontWeight: '700' },
  how: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 12 },
  howLabel: { fontSize: 14, fontWeight: '600' },
});
