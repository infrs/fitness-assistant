import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Modal, Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { CARDS_BY_CATEGORY, kindCounts, LIVE_CARDS } from '../../data/cardDraw';
import { CARD_CATEGORIES, CARD_KINDS } from '../../data/cards';
import { CAPTION, DISPLAY } from '../../fonts';
import { count, directionProps, t } from '../../i18n';
import { SHOW_LOCKED_TITLES } from '../../support/config';
import { onShell, shellColor, usePalette } from '../../theme';
import { Text } from '../ui/Text';
import { CATEGORY_ICON, categoryColor, categoryName, KIND_ICON, kindName } from './cardStyle';

/**
 * What a video gives, the chance of each card and every card there is, by category and kind,
 * worked out from the cards themselves so it's always right. Ad rules ask for this before a
 * video that gives a random reward. Mount it only while open.
 */
export function HowCardsWork({ onClose }: { onClose: () => void }) {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();
  const directed = directionProps();
  const kinds = kindCounts();
  const rules = [
    t('Every video you watch to the end gives you 1 card you don’t have yet. Each card you don’t have is equally likely.'),
    t('A card is given only once the whole video has played. You never get a card twice.'),
    t('Once a day you can open a free card with no video. A new one is ready every day at midnight.'),
    SHOW_LOCKED_TITLES
      ? t('Cards you haven’t found show their number, kind and title; their text shows once you find them.')
      : t('Cards you haven’t found show only their number and kind until you find them.'),
    t('Your cards are kept on this phone only. Clearing the app’s data or uninstalling it removes them.'),
  ];

  return (
    <Modal visible transparent animationType="fade" statusBarTranslucent onRequestClose={onClose}>
      <View {...directed} style={[directed.style, { flex: 1 }]}>
        <Pressable style={styles.backdrop} onPress={onClose} accessibilityLabel={t('Close')} />
        <View style={[styles.frame, { top: insets.top + 48 }]} pointerEvents="box-none">
          <View
            accessibilityViewIsModal
            style={[
              styles.sheet,
              {
                maxHeight: height - insets.top - 48 - insets.bottom - 16,
                backgroundColor: palette.background,
                borderColor: palette.border,
              },
            ]}
          >
            <Text style={[styles.title, { color: palette.text }]} accessibilityRole="header">
              {t('How cards work')}
            </Text>
            <ScrollView contentContainerStyle={styles.scroll}>
              <View style={styles.rules}>
                {rules.map((rule) => (
                  <View key={rule} style={styles.rule}>
                    <View style={[styles.bullet, { backgroundColor: palette.anatomy }]} />
                    <Text style={[styles.ruleText, { color: palette.text }]}>{rule}</Text>
                  </View>
                ))}
              </View>

              <Text style={[styles.caption, { color: palette.textMuted }]}>
                {t('All {cards}, by category', { cards: count(LIVE_CARDS.length, 'card') })}
              </Text>
              <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
                {CARD_CATEGORIES.map(({ id }, i) => (
                  <Row
                    key={id}
                    first={i === 0}
                    icon={CATEGORY_ICON[id]}
                    color={categoryColor(palette, id)}
                    label={categoryName(id)}
                    value={count(CARDS_BY_CATEGORY[id].length, 'card')}
                  />
                ))}
              </View>

              <Text style={[styles.caption, { color: palette.textMuted }]}>{t('By kind')}</Text>
              <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
                {CARD_KINDS.map(({ id }, i) => (
                  <Row
                    key={id}
                    first={i === 0}
                    icon={KIND_ICON[id]}
                    color={palette.textMuted}
                    label={kindName(id)}
                    value={count(kinds[id], 'card')}
                  />
                ))}
              </View>
              <Text style={[styles.kindNote, { color: palette.textMuted }]}>
                {t('A fact is something surprising, a tip is something to try, and a myth check tests a common belief.')}
              </Text>
            </ScrollView>
            <Pressable
              onPress={onClose}
              accessibilityRole="button"
              style={({ pressed }) => [styles.done, { backgroundColor: shellColor(palette, 'anatomy'), opacity: pressed ? 0.85 : 1 }]}
            >
              <Text style={[styles.doneLabel, { color: onShell(palette) }]}>{t('Done')}</Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
  );
}

function Row({
  first,
  icon,
  color,
  label,
  value,
}: {
  first: boolean;
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  color: string;
  label: string;
  value: string;
}) {
  const palette = usePalette();
  return (
    <View style={[styles.row, !first && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border }]}>
      <MaterialCommunityIcons name={icon} size={20} color={color} />
      <Text style={[styles.rowLabel, { color: palette.text }]}>{label}</Text>
      <Text style={[styles.rowValue, { color: palette.textMuted }]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: 'rgba(0, 0, 0, 0.45)' },
  // Centres the sheet on a tablet rather than stretching it.
  frame: { position: 'absolute', start: 16, end: 16, alignItems: 'center' },
  // A floating overlay, so it may cast a soft shadow.
  sheet: {
    width: '100%',
    maxWidth: 480,
    borderRadius: 10,
    borderWidth: 1,
    padding: 18,
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 12 },
    elevation: 12,
  },
  title: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30 },
  scroll: { gap: 10, paddingBottom: 4 },
  rules: { gap: 10, marginBottom: 6 },
  rule: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  bullet: { width: 6, height: 6, borderRadius: 3, marginTop: 8 },
  ruleText: { flex: 1, fontSize: 15, lineHeight: 22 },
  caption: { ...CAPTION, marginTop: 4 },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingHorizontal: 14, paddingVertical: 11 },
  rowLabel: { flex: 1, fontFamily: DISPLAY, fontSize: 17, lineHeight: 22 },
  rowValue: { fontSize: 13, fontWeight: '600', letterSpacing: 0.2 },
  kindNote: { fontSize: 13, lineHeight: 18 },
  done: { minHeight: 44, alignItems: 'center', justifyContent: 'center', borderRadius: 8 },
  doneLabel: { fontSize: 15, fontWeight: '700' },
});
