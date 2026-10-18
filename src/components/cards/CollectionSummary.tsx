import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { collectionProgress, useCollection } from '../../collection';
import { CARD_CATEGORIES, type CardCategory } from '../../data/cards';
import { CAPTION, DISPLAY } from '../../fonts';
import { count, dirIcon, t } from '../../i18n';
import { usePalette } from '../../theme';
import { Text } from '../ui/Text';
import { CATEGORY_ICON, categoryColor, categoryName } from './cardStyle';
import { FreeCard } from './FreeCard';

export function openCollection(category?: CardCategory) {
  router.push(category ? { pathname: '/collection', params: { category } } : '/collection');
}

/**
 * The collection at a glance for Themes & badges: how many cards are found in each category,
 * today's free card, and the way to the full collection, which has a screen of its own.
 * `offer` goes under the count: the video offer, when there's no theme left for it to sit with.
 */
export function CollectionSummary({
  offer,
  onFreeCardOpened,
}: {
  offer?: ReactNode;
  onFreeCardOpened: (cardId: string) => void;
}) {
  const palette = usePalette();
  const progress = collectionProgress(useCollection());

  return (
    <>
      <Text style={[CAPTION, { color: palette.textMuted }]}>
        {t('{found} of {cards} found', { found: progress.found, cards: count(progress.total, 'card') })}
      </Text>
      {progress.found >= progress.total && (
        <Text style={[styles.note, { color: palette.text }]}>{t('You’ve found every card. New cards arrive with updates.')}</Text>
      )}
      {offer}
      <FreeCard onOpened={onFreeCardOpened} />
      <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
        {CARD_CATEGORIES.map(({ id }, i) => {
          const { found, total } = progress.byCategory[id];
          const color = categoryColor(palette, id);
          const name = categoryName(id);
          return (
            <Pressable
              key={id}
              onPress={() => openCollection(id)}
              accessibilityRole="button"
              accessibilityLabel={`${name}, ${t('{found} of {cards} found', { found, cards: count(total, 'card') })}`}
              style={({ pressed }) => [
                styles.row,
                i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
                pressed && { backgroundColor: palette.cardPressed },
              ]}
            >
              <MaterialCommunityIcons name={CATEGORY_ICON[id]} size={22} color={color} />
              <View style={styles.rowText}>
                <View style={styles.rowTop}>
                  <Text style={[styles.name, { color: palette.text }]}>{name}</Text>
                  <Text style={[styles.count, { color: palette.textMuted }]}>{t('{found} of {total}', { found, total })}</Text>
                </View>
                <View style={[styles.track, { backgroundColor: palette.cardPressed }]}>
                  <View style={[styles.fill, { width: `${total ? (found / total) * 100 : 0}%`, backgroundColor: color }]} />
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
      <Pressable
        onPress={() => openCollection()}
        hitSlop={8}
        accessibilityRole="button"
        style={({ pressed }) => [styles.open, { opacity: pressed ? 0.6 : 1 }]}
      >
        <Text style={[styles.openLabel, { color: palette.anatomy }]}>{t('Open the collection')}</Text>
        <Ionicons name={dirIcon('chevron-forward')} size={16} color={palette.anatomy} />
      </Pressable>
    </>
  );
}

const styles = StyleSheet.create({
  note: { fontSize: 14, lineHeight: 20 },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 11 },
  rowText: { flex: 1, gap: 6 },
  rowTop: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  name: { flex: 1, fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  count: { fontSize: 13, fontWeight: '600', letterSpacing: 0.2 },
  track: { height: 4, borderRadius: 2, overflow: 'hidden' },
  fill: { height: 4, borderRadius: 2 },
  open: { flexDirection: 'row', alignItems: 'center', gap: 4, alignSelf: 'flex-end', paddingVertical: 4 },
  openLabel: { fontSize: 15, fontWeight: '600' },
});
