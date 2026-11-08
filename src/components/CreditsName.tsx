import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { KeyboardAvoidingView, Linking, Modal, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { DISPLAY } from '../fonts';
import { t } from '../i18n';
import { useCelebration } from '../support/celebration';
import { CREDITS_EMAIL } from '../support/config';
import { getSupport, perksOf, updateSupport, useSupport } from '../support/store';
import { usePalette } from '../theme';
import { BADGES } from './ui/SupporterBadge';
import { inputFont, MAX_TEXT_SCALE, Text } from './ui/Text';

/** Opens an email to the developer with the name for the credits and the Google Play orders that earned it. */
function emailCreditsName(name: string) {
  const { orders, diamond, tipsUsd } = getSupport();
  // English on purpose: it's read by the developer, not the supporter.
  const paid = [diamond ? 'Diamond badge' : null, tipsUsd > 0 ? `tips $${tipsUsd}` : null].filter(Boolean).join(' + ') || 'none';
  const subject = encodeURIComponent(`Body Atlas Diamond: ${name || 'name for the credits'}`);
  const body = encodeURIComponent(
    `Name: ${name}\nPaid: ${paid}\nGoogle Play orders: ${orders.join(', ') || 'none'}\n\n(Sent from the app. Check the order numbers in Play Console, Order management.)`,
  );
  Linking.openURL(`mailto:${CREDITS_EMAIL}?subject=${subject}&body=${body}`).catch(() => {});
}

/** The address the name goes to, and the purchase code to send with it, written out to copy or tap, for when no email opens by itself. */
function CreditsEmail() {
  const palette = usePalette();
  const { orders } = useSupport();
  return (
    <View style={{ gap: 2 }}>
      <Text style={[styles.note, { color: palette.textMuted }]}>{t('Or email it yourself to:')}</Text>
      <Text selectable onPress={() => emailCreditsName('')} accessibilityRole="link" style={[styles.email, { color: BADGES.diamond.color }]}>
        {CREDITS_EMAIL}
      </Text>
      {orders.length > 0 && (
        <>
          <Text style={[styles.note, { color: palette.textMuted, marginTop: 6 }]}>
            {orders.length === 1 ? t('With your purchase code:') : t('With your purchase codes:')}
          </Text>
          <Text selectable style={[styles.code, { color: palette.text }]}>
            {orders.join('\n')}
          </Text>
        </>
      )}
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
      <TextInput
        maxFontSizeMultiplier={MAX_TEXT_SCALE}
        value={name}
        onChangeText={setName}
        placeholder={t('Name or nickname')}
        placeholderTextColor={palette.textMuted}
        maxLength={40}
        autoCapitalize="words"
        returnKeyType="send"
        onSubmitEditing={send}
        style={[styles.input, { color: palette.text, backgroundColor: palette.card, borderColor: palette.border, fontFamily: inputFont('400') }]}
      />
      <Pressable
        disabled={!name.trim()}
        onPress={send}
        accessibilityRole="button"
        style={({ pressed }) => [styles.button, { backgroundColor: BADGES.diamond.color, opacity: !name.trim() ? 0.5 : pressed ? 0.85 : 1 }]}
      >
        <Text style={[styles.buttonLabel, { color: '#ffffff' }]}>{t('Send')}</Text>
      </Pressable>
    </View>
  );
}

/**
 * Shown once, when a Diamond badge (or $10 in tips) is credited, after the badge's celebration
 * has finished: a thank-you that asks for the name to put in the credits. "Later" puts it away for
 * good; the profile keeps a place to send the name whenever. Used once, in the root layout.
 */
export function CreditsWelcome() {
  const palette = usePalette();
  const support = useSupport();
  const celebrating = useCelebration() !== null;
  if (!perksOf(support).credits || support.creditName || support.creditsAsked || celebrating) return null;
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
          <Text style={[styles.small, { color: palette.textMuted }]}>{t('You can send it later from your profile.')}</Text>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

/**
 * Diamond supporters (and $10+ tippers): the name they want in the credits, to send by email with
 * the purchase code, or the name already sent, to change. In the profile, above the supporters' names.
 */
export function CreditsName() {
  const palette = usePalette();
  const support = useSupport();
  const { creditName } = support;
  const [editing, setEditing] = useState(!creditName);
  if (!perksOf(support).credits) return null;

  return (
    <View style={[styles.box, { borderColor: BADGES.diamond.color, backgroundColor: palette.card }]}>
      <View style={styles.cardTop}>
        <MaterialCommunityIcons name={BADGES.diamond.icon} size={20} color={BADGES.diamond.color} />
        <Text style={[styles.cardTitle, { color: palette.text }]}>{t('Your name in the credits')}</Text>
      </View>
      {editing || !creditName ? (
        <>
          <Text style={[styles.note, { color: palette.textMuted }]}>
            {t('Type the name you’d like shown, then send the email that opens. It’s added with the next update.')}
          </Text>
          <NameForm onSent={() => setEditing(false)} />
          <CreditsEmail />
        </>
      ) : (
        <View style={styles.nameRow}>
          <Text style={[styles.note, { flex: 1, color: palette.text }]}>{t('“{name}” is in the credits from the next update.', { name: creditName })}</Text>
          <Pressable onPress={() => setEditing(true)} hitSlop={8} accessibilityRole="button">
            <Text style={[styles.link, { color: palette.textMuted }]}>{t('Change')}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderWidth: 1, borderRadius: 10, padding: 14, gap: 10 },
  cardTop: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardTitle: { flex: 1, fontFamily: DISPLAY, fontSize: 18 },
  cardBody: { fontSize: 14, lineHeight: 20 },
  button: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 8, paddingHorizontal: 18, paddingVertical: 12, borderRadius: 8 },
  buttonLabel: { fontSize: 15, fontWeight: '700' },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  input: { flex: 1, fontSize: 15, borderWidth: 1, borderRadius: 8, paddingHorizontal: 12, paddingVertical: 10 },
  note: { fontSize: 14, lineHeight: 20 },
  small: { fontSize: 12, lineHeight: 17, textAlign: 'center' },
  link: { fontSize: 14, fontWeight: '600', textAlign: 'center' },
  email: { fontSize: 15, fontWeight: '700' },
  code: { fontSize: 13, fontWeight: '600', fontVariant: ['tabular-nums'] },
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
