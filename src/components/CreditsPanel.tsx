import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { useState } from 'react';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { SUPPORTERS } from '../data/supporters';
import { DISPLAY } from '../fonts';
import { dirIcon, t } from '../i18n';
import { useAdPrivacyOptions } from '../support/ads';
import { CONTACT_EMAIL } from '../support/config';
import { perksOf, useSupport } from '../support/store';
import { usePalette } from '../theme';
import { replayTours } from '../tour';
import { Backup } from './journal/Backup';
import { Collapsible } from './ui/Collapsible';
import { SidePanel } from './ui/SidePanel';
import { BADGES } from './ui/SupporterBadge';
import { Text } from './ui/Text';

interface Credit {
  name: string;
  use: string;
  license: string;
  url: string;
}

const CREDITS: Credit[] = [
  {
    name: 'USDA FoodData Central (SR Legacy)',
    use: 'Nutrient amounts and serving sizes.',
    license: 'Public domain (CC0 1.0)',
    url: 'https://fdc.nal.usda.gov/',
  },
  {
    name: 'free-exercise-db',
    use: 'Exercise names, muscles, equipment and instructions.',
    license: 'Public domain (Unlicense)',
    url: 'https://github.com/yuhonas/free-exercise-db',
  },
  {
    name: 'wger',
    use: 'More exercises and their instructions. Each one shows its author and license on its page; our edited versions are shared under the same licenses.',
    license: 'CC BY-SA 3.0, CC BY-SA 4.0 and CC0',
    url: 'https://wger.de/',
  },
  {
    name: 'Z-Anatomy',
    use: 'The 3D body and the muscle group pictures rendered from it. We selected, merged and simplified its meshes; our adapted model and pictures are shared under the same license.',
    license: 'CC BY-SA 4.0',
    url: 'https://github.com/LluisV/Z-Anatomy',
  },
  {
    name: 'BodyParts3D, © The Database Center for Life Science',
    use: 'The anatomy data Z-Anatomy is built on.',
    license: 'CC BY 4.0',
    url: 'https://dbarchive.biosciencedbc.jp/en/bodyparts3d/',
  },
  { name: 'three.js, Expo and React Native', use: '3D rendering and the app framework.', license: 'MIT', url: 'https://threejs.org/' },
];

/** The people who made the app possible, in the diamond badge's colours. */
export function DiamondSupporters() {
  const palette = usePalette();
  const support = useSupport();
  // Your own name shows straight away; everyone else's arrives with app updates.
  const ownName = perksOf(support).credits ? support.creditName : null;
  const supporters = ownName && !SUPPORTERS.includes(ownName) ? [...SUPPORTERS, ownName] : SUPPORTERS;
  return (
    <View style={[styles.supporters, { borderColor: BADGES.diamond.color, backgroundColor: BADGES.diamond.color + '1f' }]}>
      <View style={styles.supportersHeading}>
        <MaterialCommunityIcons name={BADGES.diamond.icon} size={20} color={BADGES.diamond.color} />
        <Text style={[styles.supportersTitle, { color: palette.text }]}>{t('Names of Diamond supporters')}</Text>
      </View>
      {supporters.length > 0 ? (
        <Text style={[styles.body, { color: palette.text }]}>{supporters.join(' · ')}</Text>
      ) : (
        <Text style={[styles.body, { color: palette.textMuted }]}>
          {t('No names yet. A Diamond badge puts yours here in the next update.')}
        </Text>
      )}
    </View>
  );
}

/** Opens an email to us, with the app's name as the subject. */
export const emailUs = () => Linking.openURL(`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Body Atlas')}`).catch(() => {});

/**
 * About the app, the disclaimer, the sources and credits, and a way to reach us, in a panel from
 * the side. `brief` leaves out what the profile already has as buttons of its own: the supporters,
 * the tutorial, the journal file, ad privacy and contact.
 */
export function CreditsPanel({ open, onClose, brief = false }: { open: boolean; onClose: () => void; brief?: boolean }) {
  const palette = usePalette();
  const adPrivacy = useAdPrivacyOptions();
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <SidePanel open={open} onClose={onClose} title={t('About & credits')}>
      {!brief && (
        <>
          {/* First, before anything else: the people who made the app possible. */}
          <DiamondSupporters />

          {/* Shows the tutorial again from the start, on the home screen this panel closes to. */}
          <Pressable
            onPress={() => {
              onClose();
              replayTours();
            }}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.replay,
              { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
            ]}
          >
            <Ionicons name="help-circle-outline" size={20} color={palette.text} />
            <Text style={[styles.replayLabel, { color: palette.text }]}>{t('Show the tutorial again')}</Text>
            <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.textMuted} />
          </Pressable>

          {/* The journal's backup: save it to a file, or read one back on another phone. */}
          <Backup />

          {/* Where the law asks for consent to ads (Google decides), a way to change that choice later. */}
          {adPrivacy.required && (
            <Pressable
              onPress={adPrivacy.show}
              accessibilityRole="button"
              style={({ pressed }) => [
                styles.replay,
                { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
              ]}
            >
              <Ionicons name="shield-checkmark-outline" size={20} color={palette.text} />
              <Text style={[styles.replayLabel, { color: palette.text }]}>{t('Ad privacy settings')}</Text>
              <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.textMuted} />
            </Pressable>
          )}
        </>
      )}

      <Text style={[styles.heading, { color: palette.text }]}>{t('Free, offline, no account')}</Text>
      <Text style={[styles.body, { color: palette.textMuted }]}>
        {t(
          'Everything in this app works without an internet connection or sign-up, and what you save stays on this phone. Color themes unlock when you watch short videos, or all at once with a supporter badge. Each video also gives you a card of extra facts and tips, and one card is free every day. Nothing else is locked.',
        )}
      </Text>

      <Text style={[styles.heading, { color: palette.text }]}>{t('No pop-ups, no nagging')}</Text>
      <Text style={[styles.body, { color: palette.textMuted }]}>
        {t(
          'No surprise notifications, no unwanted permissions, no annoying pop-ups. The app never asks for your camera, location, contacts or files. Reminders are there if you want them: it asks to send notifications only when you turn one on, and then sends nothing but the reminders you set.',
        )}
      </Text>

      <Text style={[styles.heading, { color: palette.text }]}>{t('Not medical advice')}</Text>
      <Text style={[styles.body, { color: palette.textMuted }]}>
        {t(
          'This app gives general fitness and nutrition information. It can’t diagnose or treat anything. If you think you have a deficiency, an injury or a health condition, talk to a doctor, dietitian or physiotherapist. Getting more of a nutrient than you need doesn’t add extra benefit, and some can be harmful in large amounts.',
        )}
      </Text>

      <Collapsible title={t('Sources & credits')} titleStyle={styles.heading}>
        {CREDITS.map((credit) => (
          <Pressable
            key={credit.name}
            onPress={() => Linking.openURL(credit.url)}
            accessibilityRole="link"
            style={({ pressed }) => [
              styles.credit,
              { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
            ]}
          >
            <Text style={[styles.creditName, { color: palette.text }]}>{credit.name}</Text>
            <Text style={[styles.body, { color: palette.textMuted }]}>{t(credit.use)}</Text>
            <View style={styles.creditFooter}>
              <Text style={[styles.license, { color: palette.food }]}>{t(credit.license)}</Text>
              <Text style={[styles.link, { color: palette.textMuted }]}>{credit.url.replace(/^https:\/\//, '')}</Text>
            </View>
          </Pressable>
        ))}
      </Collapsible>

      {!brief && (
        <>
          {/* Above Contact us, which it opens: an invitation to tell us what's missing. */}
          <Pressable
            onPress={() => setContactOpen(true)}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.suggest,
              { backgroundColor: pressed ? palette.cardPressed : palette.foodSoft, borderColor: palette.food },
            ]}
          >
            <Ionicons name="bulb-outline" size={22} color={palette.food} />
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={[styles.replayLabel, { color: palette.text }]}>{t('Missing something? Tell us')}</Text>
              <Text style={[styles.small, { color: palette.textMuted }]}>
                {t('A food or exercise you’d like to see, or an idea to make the app better. We read every message.')}
              </Text>
            </View>
            <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.food} />
          </Pressable>

          <Collapsible title={t('Contact us')} titleStyle={styles.heading} open={contactOpen} onOpenChange={setContactOpen}>
            <Text style={[styles.body, { color: palette.textMuted }]}>
              {t('Questions, ideas, or something that looks wrong in the app? Write to us: we read every email.')}
            </Text>
            <Pressable
              onPress={emailUs}
              accessibilityRole="link"
              accessibilityLabel={`${t('Email us')}: ${CONTACT_EMAIL}`}
              style={({ pressed }) => [
                styles.replay,
                { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
              ]}
            >
              <Ionicons name="mail-outline" size={20} color={palette.text} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={[styles.replayLabel, { color: palette.text }]}>{t('Email us')}</Text>
                <Text style={[styles.link, { color: palette.textMuted, textAlign: 'auto' }]}>{CONTACT_EMAIL}</Text>
              </View>
              <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.textMuted} />
            </Pressable>
          </Collapsible>
        </>
      )}
    </SidePanel>
  );
}

const styles = StyleSheet.create({
  heading: { fontFamily: DISPLAY, fontSize: 24, lineHeight: 30, marginTop: 8 },
  body: { fontSize: 14, lineHeight: 21 },
  credit: { borderRadius: 10, borderWidth: 1, padding: 14, gap: 4 },
  creditName: { fontSize: 15, fontWeight: '700' },
  creditFooter: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginTop: 4 },
  license: { fontSize: 13, fontWeight: '700' },
  link: { fontSize: 12, flexShrink: 1, textAlign: 'right' },
  supporters: { borderRadius: 10, borderWidth: 1, padding: 14, gap: 6, marginTop: 4 },
  supportersHeading: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  supportersTitle: { flex: 1, fontFamily: DISPLAY, fontSize: 20, lineHeight: 26 },
  replay: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 14, borderRadius: 10, borderWidth: 1 },
  replayLabel: { flex: 1, fontSize: 15, fontWeight: '600' },
  small: { fontSize: 13, lineHeight: 18 },
  suggest: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 14, borderRadius: 10, borderWidth: 1, marginTop: 8 },
});
