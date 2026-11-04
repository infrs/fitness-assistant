import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { collectionProgress, useCollection } from '../../collection';
import { CARD_CATEGORIES, type CardCategory } from '../../data/cards';
import { DISPLAY } from '../../fonts';
import { count, dirIcon, t } from '../../i18n';
import { onShell, shellColor, usePalette } from '../../theme';
import { Text } from '../ui/Text';
import { CATEGORY_ICON, categoryColor, categoryName, categorySection } from './cardStyle';

export function openCollection(category?: CardCategory) {
  router.push(category ? { pathname: '/collection', params: { category } } : '/collection');
}

/**
 * The collection at a glance for Themes & badges, folded under its heading there: how many cards
 * are found in each category, and the way to the full collection, which has a screen of its own.
 * Today's free card and the video offer sit outside the fold, on Themes & badges itself.
 */
export function CollectionSummary() {
  const palette = usePalette();
  const progress = collectionProgress(useCollection());

  return (
    <>
      {progress.found >= progress.total && (
        <Text style={[styles.note, { color: palette.text }]}>{t('You’ve found every card. New cards arrive with updates.')}</Text>
      )}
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

/**
 * The collection while it's folded away on Themes & badges: a little card for each category, as
 * the themes show little home screens but smaller, each banded in its category's colour like a
 * card's page-edge tab, with lines of text drawn in as more of it is found. Tapping one opens it.
 */
export function CollectionStrip() {
  const palette = usePalette();
  const progress = collectionProgress(useCollection());
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.strip}>
      {CARD_CATEGORIES.map(({ id }) => {
        const { found, total } = progress.byCategory[id];
        const name = categoryName(id);
        // Up to four lines of text, drawn in as the category's cards are found.
        const lines = total ? Math.ceil((found / total) * LINES) : 0;
        return (
          <Pressable
            key={id}
            onPress={() => openCollection(id)}
            accessibilityRole="button"
            accessibilityLabel={`${name}, ${t('{found} of {cards} found', { found, cards: count(total, 'card') })}`}
            style={({ pressed }) => [styles.stripItem, pressed && { opacity: 0.8 }]}
          >
            <View style={[styles.mini, { backgroundColor: palette.background, borderColor: palette.border }]}>
              <View style={[styles.miniBand, { backgroundColor: shellColor(palette, categorySection(id)) }]}>
                <MaterialCommunityIcons name={CATEGORY_ICON[id]} size={11} color={onShell(palette)} />
              </View>
              <View style={styles.miniLines}>
                {Array.from({ length: LINES }, (_, i) => (
                  <View
                    key={i}
                    style={[styles.miniLine, { width: i === LINES - 1 ? '60%' : '100%', backgroundColor: i < lines ? palette.textMuted : palette.cardPressed }]}
                  />
                ))}
              </View>
              <Text style={[styles.miniCount, { color: palette.textMuted }]}>{t('{found} of {total}', { found, total })}</Text>
            </View>
            <Text style={[styles.stripName, { color: palette.textMuted }]} numberOfLines={1}>
              {name}
            </Text>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

/** The lines of text on a little card. */
const LINES = 4;

const styles = StyleSheet.create({
  // As the themes' strip on Themes & badges, a size smaller.
  strip: { gap: 8, paddingVertical: 2 },
  stripItem: { alignItems: 'center', gap: 4, width: 60 },
  mini: { width: 46, height: 64, borderWidth: StyleSheet.hairlineWidth * 2, borderRadius: 5, overflow: 'hidden' },
  miniBand: { height: 15, alignItems: 'center', justifyContent: 'center' },
  miniLines: { paddingHorizontal: 6, paddingTop: 7, gap: 4 },
  miniLine: { height: 2.5, borderRadius: 1 },
  miniCount: { position: 'absolute', bottom: 3, start: 0, end: 0, textAlign: 'center', fontSize: 8, lineHeight: 10, fontWeight: '600', fontVariant: ['tabular-nums'] },
  stripName: { fontSize: 11, lineHeight: 15, fontWeight: '600' },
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
