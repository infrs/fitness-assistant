import Ionicons from '@expo/vector-icons/Ionicons';
import { Platform, Pressable, StyleSheet, View } from 'react-native';
import { t } from '../../i18n';
import { usePalette } from '../../theme';
import { APP_NAME, shareLines } from '../../share';
import { Text } from '../ui/Text';

/** Each platform's own share symbol. */
const SHARE_ICON = Platform.OS === 'ios' ? 'share-outline' : 'share-social-outline';

/** The first sentence of a description, as a teaser: the rest stays in the app. */
function firstSentence(text: string): string {
  const match = /^[^.!?。]*[.!?。]/.exec(text);
  return match ? match[0] : text;
}

export type SharedPart = 'muscle' | 'organ' | 'bone' | 'pain';

/** Shares a part of the body as a teaser: its name and what it is, then an invitation to the app. */
export function sharePart(kind: SharedPart, name: string, about: string) {
  const invite =
    kind === 'muscle'
      ? t('See it on a 3D body, and the exercises that work it best, in {name}. It’s free on Google Play:', { name: APP_NAME })
      : kind === 'organ'
        ? t('See it on a 3D body, and the nutrients it relies on, in {name}. It’s free on Google Play:', { name: APP_NAME })
        : kind === 'pain'
          ? t('See where it hurts on a 3D body, what each sore spot usually means, and when to see a doctor, in {name}. It’s free on Google Play:', { name: APP_NAME })
          : t('See it on a 3D body, with every bone and joint named, in {name}. It’s free on Google Play:', { name: APP_NAME });
  shareLines([name, firstSentence(about)].filter(Boolean), invite);
}

/** A square share button in a panel's foot, beside its main button (Show exercises). */
export function ShareSquare({ color, disabled, onPress }: { color: string; disabled: boolean; onPress: () => void }) {
  const palette = usePalette();
  return (
    <Pressable
      disabled={disabled}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={t('Share')}
      accessibilityState={{ disabled }}
      style={({ pressed }) => [
        styles.square,
        { borderColor: color, backgroundColor: pressed ? palette.cardPressed : palette.card, opacity: disabled ? 0.4 : 1 },
      ]}
    >
      <Ionicons name={SHARE_ICON} size={20} color={color} />
    </Pressable>
  );
}

/**
 * A panel's foot, as the muscles' is with Show exercises: what's picked (or how to pick), and a
 * button to share it.
 */
export function ShareFooter({ name, hint, color, onShare }: { name: string | null; hint: string; color: string; onShare: () => void }) {
  const palette = usePalette();
  return (
    <View style={[styles.footer, { borderColor: palette.border }]}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.name, { color: name ? palette.text : palette.textMuted }]} numberOfLines={2}>
          {name ?? hint}
        </Text>
      </View>
      <Pressable
        disabled={!name}
        onPress={onShare}
        accessibilityRole="button"
        accessibilityState={{ disabled: !name }}
        style={({ pressed }) => [styles.button, { backgroundColor: color, opacity: !name ? 0.4 : pressed ? 0.85 : 1 }]}
      >
        <Ionicons name={SHARE_ICON} size={18} color={palette.onAccent} />
        <Text style={[styles.label, { color: palette.onAccent }]}>{t('Share')}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  // As the muscles' foot (MuscleLayer's footer and go button).
  footer: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingHorizontal: 16, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth },
  name: { fontSize: 15, fontWeight: '700' },
  button: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 8 },
  label: { fontSize: 15, fontWeight: '600', letterSpacing: 0.2 },
  square: { width: 46, height: 46, borderRadius: 8, borderWidth: 1, alignItems: 'center', justifyContent: 'center' },
});
