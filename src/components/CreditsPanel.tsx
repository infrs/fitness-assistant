import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { Linking, Pressable, StyleSheet, View } from 'react-native';
import { SUPPORTERS } from '../data/supporters';
import { DISPLAY } from '../fonts';
import { t } from '../i18n';
import { perksOf, useSupport } from '../support/store';
import { usePalette } from '../theme';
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
  {
    name: 'three.js, Expo and React Native',
    use: '3D rendering and the app framework.',
    license: 'MIT',
    url: 'https://threejs.org/',
  },
];

/** About the app, the disclaimer, and the sources and credits, in a panel from the side. */
export function CreditsPanel({ open, onClose }: { open: boolean; onClose: () => void }) {
  const palette = usePalette();
  const support = useSupport();
  // Your own name shows straight away; everyone else's arrives with app updates.
  const ownName = perksOf(support).credits ? support.creditName : null;
  const supporters = ownName && !SUPPORTERS.includes(ownName) ? [...SUPPORTERS, ownName] : SUPPORTERS;

  return (
    <SidePanel open={open} onClose={onClose} title={t('About & credits')}>
      <Text style={[styles.heading, { color: palette.text }]}>{t('Free, offline, no account')}</Text>
      <Text style={[styles.body, { color: palette.textMuted }]}>
        {t(
          'Everything in this app works without an internet connection or sign-up, and what you save stays on this phone. Color themes unlock when you watch short videos, or all at once with a supporter badge. Nothing else is locked.',
        )}
      </Text>

      <Text style={[styles.heading, { color: palette.text }]}>{t('Not medical advice')}</Text>
      <Text style={[styles.body, { color: palette.textMuted }]}>
        {t(
          'This app gives general fitness and nutrition information. It can’t diagnose or treat anything. If you think you have a deficiency, an injury or a health condition, talk to a doctor, dietitian or physiotherapist. Getting more of a nutrient than you need doesn’t add extra benefit, and some can be harmful in large amounts.',
        )}
      </Text>

      <Text style={[styles.heading, { color: palette.text }]}>{t('Sources & credits')}</Text>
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

      {supporters.length > 0 && (
        <>
          <View style={styles.supportersHeading}>
            <MaterialCommunityIcons name={BADGES.diamond.icon} size={20} color={BADGES.diamond.color} />
            <Text style={[styles.heading, { color: palette.text, marginTop: 0 }]}>{t('Diamond supporters')}</Text>
          </View>
          <Text style={[styles.body, { color: palette.text }]}>{supporters.join(' · ')}</Text>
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
  supportersHeading: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 8 },
});
