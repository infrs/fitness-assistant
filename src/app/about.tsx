import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { usePalette } from '../theme';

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
    use: 'The 3D body. We selected, merged and simplified its meshes; our adapted model is shared under the same license.',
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

export default function About() {
  const palette = usePalette();
  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={[styles.heading, { color: palette.text }]}>Free, offline, no account</Text>
      <Text style={[styles.body, { color: palette.textMuted }]}>
        Everything in this app works without an internet connection or sign-up. It&apos;s kept free by optional ads
        that you can choose to watch to support it.
      </Text>

      <Text style={[styles.heading, { color: palette.text }]}>Not medical advice</Text>
      <Text style={[styles.body, { color: palette.textMuted }]}>
        This app gives general fitness and nutrition information. It can&apos;t diagnose or treat anything. If you
        think you have a deficiency, an injury or a health condition, talk to a doctor, dietitian or physiotherapist.
        Getting more of a nutrient than you need doesn&apos;t add extra benefit, and some can be harmful in large
        amounts.
      </Text>

      <Text style={[styles.heading, { color: palette.text }]}>Sources & credits</Text>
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
          <Text style={[styles.body, { color: palette.textMuted }]}>{credit.use}</Text>
          <View style={styles.creditFooter}>
            <Text style={[styles.license, { color: palette.food }]}>{credit.license}</Text>
            <Text style={[styles.link, { color: palette.textMuted }]}>{credit.url.replace(/^https:\/\//, '')}</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, gap: 12, paddingBottom: 48 },
  heading: { fontSize: 18, fontWeight: '700', marginTop: 8 },
  body: { fontSize: 14, lineHeight: 21 },
  credit: { borderRadius: 14, borderWidth: 1, padding: 14, gap: 4 },
  creditName: { fontSize: 15, fontWeight: '700' },
  creditFooter: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginTop: 4 },
  license: { fontSize: 13, fontWeight: '700' },
  link: { fontSize: 12, flexShrink: 1, textAlign: 'right' },
});
