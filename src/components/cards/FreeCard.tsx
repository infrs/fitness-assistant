import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useIsFocused } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { claimFreeCard, freeCardReady, nextMidnight, ownedIds, useCollection } from '../../collection';
import { LIVE_CARDS } from '../../data/cardDraw';
import { DISPLAY } from '../../fonts';
import { t } from '../../i18n';
import { onShell, shellColor, usePalette } from '../../theme';
import { Text } from '../ui/Text';

/**
 * The time now, a second at a time, for the countdown: only while its screen is in view. The
 * collection is drawn ahead out of sight, and ticking there it drew itself again every second.
 */
function useNow(): Date {
  const focused = useIsFocused();
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    if (!focused) return;
    // Right on coming back, then every second.
    const tick = () => setNow(new Date());
    const first = setTimeout(tick, 0);
    const timer = setInterval(tick, 1000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, [focused]);
  return now;
}

/** "5:04:09": hours, minutes and seconds left. */
function countdown(ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${Math.floor(seconds / 3600)}:${pad(Math.floor((seconds % 3600) / 60))}:${pad(seconds % 60)}`;
}

/**
 * Today's free card, which needs no video: a button to open it, or once it's open, the time left
 * until the next one at midnight. Hidden once every card is found.
 */
export function FreeCard({ onOpened }: { onOpened: (cardId: string) => void }) {
  const palette = usePalette();
  const collection = useCollection();
  const now = useNow();
  if (ownedIds(collection).length >= LIVE_CARDS.length) return null;
  const ready = freeCardReady(collection, now);
  const left = countdown(nextMidnight(now).getTime() - now.getTime());

  const open = () => {
    const id = claimFreeCard();
    if (id) onOpened(id);
  };

  return (
    <View style={[styles.panel, { backgroundColor: palette.card, borderColor: palette.border }]}>
      <MaterialCommunityIcons
        name={ready ? 'gift-outline' : 'gift-open-outline'}
        size={28}
        color={ready ? palette.anatomy : palette.textMuted}
      />
      <View style={{ flex: 1, gap: 2 }}>
        {ready ? (
          <>
            <Text style={[styles.title, { color: palette.text }]}>{t('Today’s free card')}</Text>
            <Text style={[styles.detail, { color: palette.textMuted }]}>{t('Ready to open, no video needed.')}</Text>
          </>
        ) : (
          <>
            <Text style={[styles.title, { color: palette.text }]}>{t('Next free card')}</Text>
            <Text style={[styles.detail, { color: palette.textMuted }]}>
              {t('You’ve opened today’s card. A new one is ready every day at midnight.')}
            </Text>
          </>
        )}
      </View>
      {!ready && (
        <Text
          style={[styles.timer, { color: palette.text }]}
          accessibilityRole="timer"
          accessibilityLabel={t('Next free card in {time}', { time: left })}
        >
          {left}
        </Text>
      )}
      {ready && (
        <Pressable
          onPress={open}
          accessibilityRole="button"
          accessibilityLabel={t('Open today’s free card')}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: shellColor(palette, 'anatomy'), opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.buttonLabel, { color: onShell(palette) }]}>{t('Open')}</Text>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 10, borderWidth: 1 },
  title: { fontFamily: DISPLAY, fontSize: 18, lineHeight: 23 },
  detail: { fontSize: 13, lineHeight: 18 },
  // A count, so it's in Jost, with figures of one width so it doesn't jiggle as it ticks.
  timer: { fontSize: 20, fontWeight: '600', fontVariant: ['tabular-nums'], writingDirection: 'ltr' },
  button: { minHeight: 44, justifyContent: 'center', paddingHorizontal: 18, borderRadius: 8 },
  buttonLabel: { fontSize: 15, fontWeight: '700' },
});
