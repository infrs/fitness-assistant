import Ionicons from '@expo/vector-icons/Ionicons';
import Constants from 'expo-constants';
import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, Share, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { DISPLAY } from '../fonts';
import { t } from '../i18n';
import { SHARE_PROMPT_DELAY_MS } from '../support/config';
import { perksOf, useSupport } from '../support/store';
import { usePalette } from '../theme';
import { Sheen } from './ui/Sheen';
import { Text } from './ui/Text';

function shareMessage(): string {
  const name = Constants.expoConfig?.name ?? 'Fitness Assistant';
  const pkg = Constants.expoConfig?.android?.package;
  const link = pkg ? `\nhttps://play.google.com/store/apps/details?id=${pkg}` : '';
  return `${t('{name} shows the best exercises for any muscle and the foods richest in any nutrient. It’s free and works offline.', { name })}${link}`;
}

/**
 * A card asking to share the app, shown once someone has been reading a food or exercise page
 * for 20 seconds (time on other pages doesn't count). Once per page; never for supporters.
 */
export function SharePrompt() {
  const palette = usePalette();
  const insets = useSafeAreaInsets();
  const { noSharePrompts } = perksOf(useSupport());
  const [due, setDue] = useState(false);
  const [closed, setClosed] = useState(false);

  useFocusEffect(
    useCallback(() => {
      if (noSharePrompts || due) return;
      const timer = setTimeout(() => setDue(true), SHARE_PROMPT_DELAY_MS);
      return () => clearTimeout(timer);
    }, [noSharePrompts, due]),
  );

  if (!due || closed || noSharePrompts) return null;

  const share = () => {
    setClosed(true);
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
        <Sheen />
        <Ionicons name="share-social" size={16} color={palette.onAccent} />
        <Text style={[styles.shareLabel, { color: palette.onAccent }]}>{t('Share')}</Text>
      </Pressable>
      <Pressable onPress={() => setClosed(true)} hitSlop={10} accessibilityRole="button" accessibilityLabel={t('Close')}>
        <Ionicons name="close" size={20} color={palette.textMuted} />
      </Pressable>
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
    borderRadius: 16,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  title: { fontFamily: DISPLAY, fontSize: 17 },
  body: { fontSize: 13, lineHeight: 18 },
  share: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: 10,
    overflow: 'hidden',
  },
  shareLabel: { fontSize: 14, fontWeight: '700' },
});
