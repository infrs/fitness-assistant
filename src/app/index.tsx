import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { useState, type ComponentProps } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CreditsPanel } from '../components/CreditsPanel';
import { LanguageMenu } from '../components/LanguageMenu';
import { SupporterBadge } from '../components/ui/SupporterBadge';
import { Text } from '../components/ui/Text';
import { BODY_AREAS } from '../data/bodyMap';
import { EXERCISES } from '../data/exercises';
import { FOODS } from '../data/foods';
import { MUSCLE_GROUP_INFO, SUB_MUSCLES } from '../data/muscles';
import { NUTRIENTS } from '../data/nutrients';
import { DISPLAY_BOLD, DISPLAY_ITALIC } from '../fonts';
import { count, dirIcon, getLanguage, isRTL, LANGUAGE_NAMES, t } from '../i18n';
import { useSaved } from '../saved';
import { perksOf, useSupport } from '../support/store';
import { isThemeUnlocked, ON_SHELL, shellColor, THEMES, usePalette, type Section } from '../theme';

/** The app's name, a brand word, so it isn't translated. */
const NAME = 'Body Atlas';

export default function Home() {
  const palette = usePalette();
  const support = useSupport();
  const saved = useSaved();
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const { badge } = perksOf(support);
  const unlockedThemes = THEMES.filter((t) => t.palette && isThemeUnlocked(t, support)).length;
  const allThemes = THEMES.filter((t) => t.palette).length;
  const savedCount = saved.exercises.length + saved.foods.length;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.topBar}>
          <View style={{ flex: 1, alignItems: 'flex-start' }}>{badge && <SupporterBadge badge={badge} />}</View>
          <LanguageButton onPress={() => setLanguageOpen(true)} />
          <TopButton
            icon="bookmark-outline"
            label={t('Saved, {n} items', { n: savedCount })}
            count={savedCount}
            onPress={() => router.push('/saved')}
          />
          <TopButton icon="information-circle-outline" label={t('About and credits')} onPress={() => setCreditsOpen(true)} />
        </View>

        <View style={styles.masthead}>
          {/* A Latin name sets itself left; in Arabic it goes to the start side with the rule under it. */}
          <Text style={[styles.name, { color: palette.text, textAlign: isRTL() ? 'right' : 'left' }]}>{NAME}</Text>
          <View style={[styles.rule, { backgroundColor: palette.text }]} />
          <Text style={[styles.tagline, { color: palette.textMuted }]}>
            {t('Pick a part of the body to train or feed, or start from a nutrient.')}
          </Text>
        </View>

        {/* The contents, each part of the app in its colour, like the tabs on an atlas's page edges. */}
        <View style={styles.contents}>
          <Chapter
            href="/body"
            section="body"
            title={t('Body Anatomy')}
            description={t(
              'Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need.',
            )}
            stat={`${count(SUB_MUSCLES.length, 'muscle')} · ${count(BODY_AREAS.length, 'body area')}`}
          />
          <Chapter
            href="/exercises"
            section="exercise"
            title={t('Exercises')}
            description={t('Pick a muscle group, then the exact muscle, and get the best exercises for it.')}
            stat={`${count(EXERCISES.length, 'exercise')} · ${count(MUSCLE_GROUP_INFO.length, 'muscle group')}`}
          />
          <Chapter
            href="/foods/nutrients"
            section="food"
            title={t('Nutrients & Foods')}
            description={t('Pick a nutrient your body needs and see the foods richest in it.')}
            stat={`${count(NUTRIENTS.filter((n) => n.listed).length, 'nutrient')} · ${count(FOODS.length, 'food')}`}
          />
          <Chapter
            href="/themes"
            section="anatomy"
            title={t('Themes & badges')}
            description={t('Unlock color themes, including Dark, by watching short videos. Or get a supporter badge.')}
            stat={t('{n} of {total} themes unlocked', { n: unlockedThemes, total: allThemes })}
          />
        </View>

        <Pressable style={styles.about} accessibilityRole="button" onPress={() => setCreditsOpen(true)}>
          <Ionicons name="information-circle-outline" size={18} color={palette.textMuted} />
          <Text style={[styles.aboutLabel, { color: palette.textMuted }]}>{t('About, sources & credits')}</Text>
        </Pressable>
      </ScrollView>
      <CreditsPanel open={creditsOpen} onClose={() => setCreditsOpen(false)} />
      {languageOpen && <LanguageMenu open onClose={() => setLanguageOpen(false)} />}
    </SafeAreaView>
  );
}

/** Shows the app's language, and opens the menu to change it and how names are shown. */
function LanguageButton({ onPress }: { onPress: () => void }) {
  const palette = usePalette();
  const language = LANGUAGE_NAMES[getLanguage()];
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${t('Language')}: ${language}`}
      style={({ pressed }) => [
        styles.language,
        { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
      ]}
    >
      <Ionicons name="language" size={18} color={palette.text} />
      <Text style={[styles.languageLabel, { color: palette.text }]}>{language}</Text>
    </Pressable>
  );
}

/** An icon button for the top of the home screen, with an optional count. */
function TopButton({
  icon,
  label,
  count = 0,
  onPress,
}: {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  count?: number;
  onPress: () => void;
}) {
  const palette = usePalette();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.topButton,
        { backgroundColor: pressed ? palette.cardPressed : palette.card, borderColor: palette.border },
      ]}
    >
      <Ionicons name={icon} size={22} color={palette.text} />
      {count > 0 && (
        <View style={[styles.count, { backgroundColor: palette.text }]}>
          <Text style={[styles.countLabel, { color: palette.background }]}>{count}</Text>
        </View>
      )}
    </Pressable>
  );
}

interface ChapterProps {
  href: Href;
  section: Section;
  title: string;
  description: string;
  stat: string;
}

/** A part of the app on its colour, which with its name says what it is: what's in it, and how much. */
function Chapter({ href, section, title, description, stat }: ChapterProps) {
  const palette = usePalette();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
      onPress={() => router.push(href)}
      style={({ pressed }) => [styles.chapter, { backgroundColor: shellColor(palette, section), opacity: pressed ? 0.88 : 1 }]}
    >
      <Text style={[styles.chapterTitle, { color: ON_SHELL }]}>{title}</Text>
      <Text style={[styles.chapterDescription, { color: ON_SHELL }]}>{description}</Text>
      <View style={[styles.chapterFoot, { borderColor: 'rgba(255, 255, 255, 0.35)' }]}>
        <Text style={[styles.chapterStat, { color: ON_SHELL }]}>{stat}</Text>
        <Ionicons name={dirIcon('arrow-forward')} size={18} color={ON_SHELL} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // One column, centred on a tablet rather than stretched into bands.
  content: { padding: 20, paddingTop: 12, gap: 20, width: '100%', maxWidth: 680, alignSelf: 'center' },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44 },
  topButton: {
    width: 44,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  count: {
    position: 'absolute',
    top: -5,
    end: -5,
    minWidth: 18,
    height: 18,
    borderRadius: 9,
    paddingHorizontal: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  countLabel: { fontSize: 10, fontWeight: '700' },
  language: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 44,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
  },
  languageLabel: { fontSize: 14, fontWeight: '600' },
  masthead: { gap: 10, marginTop: 8 },
  name: { fontFamily: DISPLAY_BOLD, fontSize: 44, lineHeight: 50 },
  rule: { height: 2, width: 56 },
  tagline: { fontFamily: DISPLAY_ITALIC, fontSize: 20, lineHeight: 27 },
  contents: { gap: 10 },
  chapter: { borderRadius: 10, paddingHorizontal: 18, paddingTop: 16, paddingBottom: 14, gap: 8, overflow: 'hidden' },
  // The texts take the block's full width, so they wrap inside it (Android can otherwise measure
  // them at their natural width).
  chapterTitle: { alignSelf: 'stretch', fontFamily: DISPLAY_BOLD, fontSize: 26, lineHeight: 32 },
  chapterDescription: { fontSize: 15, lineHeight: 22, opacity: 0.88, alignSelf: 'stretch' },
  chapterFoot: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 4,
    paddingTop: 10,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  chapterStat: { flex: 1, fontSize: 13, fontWeight: '600', letterSpacing: 0.2 },
  about: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 16 },
  aboutLabel: { fontSize: 14, fontWeight: '500' },
});
