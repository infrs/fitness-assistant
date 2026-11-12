import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useLocalSearchParams } from 'expo-router';
import type { ComponentProps, ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { ShareButton } from '../../../components/ShareButton';
import { Text } from '../../../components/ui/Text';
import { HORMONE_ENZYME_BY_KEY, type HormoneEnzyme, type HormoneEnzymeKey } from '../../../data/hormonesEnzymes';
import { NUTRIENTS_BY_KEY } from '../../../data/nutrients';
import type { Need } from '../../../data/organInfo';
import { CAPTION, DISPLAY, DISPLAY_ITALIC } from '../../../fonts';
import { dirIcon, t } from '../../../i18n';
import { APP_NAME, shareLines } from '../../../share';
import { usePalette } from '../../../theme';

/**
 * One hormone or enzyme: what it does, the nutrients it relies on (each leading to the foods
 * richest in it), what it means for training where that matters, then tips and facts.
 */
/**
 * Its share button in the header bar, set by the stack itself (see app/_layout.tsx) so the header
 * is whole before the page slides in. Shares it as a teaser: what it is and does, then an
 * invitation to the app.
 */
export function HormoneEnzymeHeader({ itemKey }: { itemKey: string | undefined }) {
  const item: HormoneEnzyme | undefined = HORMONE_ENZYME_BY_KEY[itemKey as HormoneEnzymeKey];
  if (!item) return null;
  const share = () =>
    shareLines(
      [`${t(item.name)}: ${t(item.subtitle)}`, t(item.summary)],
      t('See what it needs and the foods richest in it in {name}. It’s free on Google Play:', { name: APP_NAME }),
    );
  return <ShareButton onPress={share} />;
}

export default function HormoneEnzymePage() {
  const palette = usePalette();
  const { key } = useLocalSearchParams<{ key: string }>();
  const item: HormoneEnzyme | undefined = HORMONE_ENZYME_BY_KEY[key as HormoneEnzymeKey];

  if (!item) {
    return (
      <View style={styles.missing}>
        <Text style={{ color: palette.textMuted }}>{t('Nothing found here.')}</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: palette.text }]}>{t(item.name)}</Text>
        <Text style={[styles.subtitle, { color: palette.textMuted }]}>{t(item.subtitle)}</Text>
      </View>
      <Text style={[styles.summary, { color: palette.text }]}>{t(item.summary)}</Text>

      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <AboutSection title={t('What it does')}>
          <Text style={[styles.aboutText, { color: palette.text }]}>{t(item.about)}</Text>
        </AboutSection>
      </View>

      <NeedsList item={item} />

      {item.training && (
        <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
          <AboutSection title={t('For your training')}>
            {item.training.map((point) => (
              <Bullet key={point} icon="barbell-outline" text={t(point)} />
            ))}
          </AboutSection>
        </View>
      )}

      <View style={[styles.card, { backgroundColor: palette.card, borderColor: palette.border }]}>
        <AboutSection title={t('Tips')}>
          {item.tips.map((tip) => (
            <Bullet key={tip} icon="bulb-outline" text={t(tip)} />
          ))}
        </AboutSection>
        {item.facts.length > 0 && (
          <AboutSection title={t('Good to know')}>
            {item.facts.map((fact) => (
              <Bullet key={fact} icon="information-circle-outline" text={t(fact)} />
            ))}
          </AboutSection>
        )}
      </View>

      <Text style={[styles.footer, { color: palette.textMuted }]}>{t('General information, not medical advice.')}</Text>
    </ScrollView>
  );
}

/** Nutrients to get enough of, then any to keep low, each leading to its foods with the reason shown. */
function NeedsList({ item }: { item: HormoneEnzyme }) {
  const sections = [
    { title: t('What it needs'), needs: item.needs.filter((n) => !NUTRIENTS_BY_KEY[n.key].limit) },
    { title: t('Keep low'), needs: item.needs.filter((n) => NUTRIENTS_BY_KEY[n.key].limit) },
  ].filter((s) => s.needs.length > 0);

  return sections.map((section) => (
    <AboutSection key={section.title} title={section.title}>
      <NeedRows needs={section.needs} from={item.key} />
    </AboutSection>
  ));
}

function NeedRows({ needs, from }: { needs: Need[]; from: HormoneEnzymeKey }) {
  const palette = usePalette();
  return (
    <View style={[styles.list, { backgroundColor: palette.card, borderColor: palette.border }]}>
      {needs.map(({ key, why }, i) => (
        <Pressable
          key={key}
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/foods/nutrient/[key]', params: { key, hormoneEnzyme: from } })}
          style={({ pressed }) => [
            styles.need,
            i > 0 && { borderTopWidth: StyleSheet.hairlineWidth, borderColor: palette.border },
            pressed && { backgroundColor: palette.cardPressed },
          ]}
        >
          <View style={{ flex: 1, gap: 2 }}>
            <Text style={[styles.needName, { color: palette.text }]}>{t(NUTRIENTS_BY_KEY[key].name)}</Text>
            <Text style={[styles.why, { color: palette.textMuted }]}>{t(why)}</Text>
          </View>
          <Text style={[styles.seeFoods, { color: palette.food }]}>{t('Foods')}</Text>
          <Ionicons name={dirIcon('chevron-forward')} size={18} color={palette.food} />
        </Pressable>
      ))}
    </View>
  );
}

function AboutSection({ title, children }: { title: string; children: ReactNode }) {
  const palette = usePalette();
  return (
    <View style={{ gap: 8 }}>
      <Text style={[styles.sectionTitle, { color: palette.food }]}>{title}</Text>
      {children}
    </View>
  );
}

function Bullet({ icon, text }: { icon: ComponentProps<typeof Ionicons>['name']; text: string }) {
  const palette = usePalette();
  return (
    <View style={styles.bullet}>
      <Ionicons name={icon} size={16} color={palette.food} style={{ marginTop: 2 }} />
      <Text style={[styles.bulletText, { color: palette.text }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  missing: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  content: { padding: 16, paddingBottom: 40, gap: 14 },
  header: { gap: 4 },
  title: { fontFamily: DISPLAY, fontSize: 34, lineHeight: 41 },
  subtitle: { fontFamily: DISPLAY_ITALIC, fontSize: 16, lineHeight: 21 },
  summary: { fontSize: 16, lineHeight: 23, fontWeight: '600' },
  card: { borderRadius: 10, borderWidth: 1, padding: 14, gap: 16 },
  sectionTitle: CAPTION,
  aboutText: { fontSize: 14, lineHeight: 21 },
  list: { borderRadius: 10, borderWidth: 1, overflow: 'hidden' },
  need: { flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 14, paddingVertical: 12 },
  needName: { fontSize: 16, fontWeight: '600' },
  why: { fontSize: 13, lineHeight: 18 },
  seeFoods: { fontSize: 13, fontWeight: '600' },
  bullet: { flexDirection: 'row', gap: 8 },
  bulletText: { flex: 1, fontSize: 14, lineHeight: 20 },
  footer: { fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 6 },
});
