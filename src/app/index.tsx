import Ionicons from '@expo/vector-icons/Ionicons';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import { router, type Href } from 'expo-router';
import { useState, type ComponentProps } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, View, type ImageSourcePropType } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CreditsPanel } from '../components/CreditsPanel';
import { LanguageMenu } from '../components/LanguageMenu';
import { SupporterBadge } from '../components/ui/SupporterBadge';
import { Text } from '../components/ui/Text';
import { collectionProgress, freeCardReady, useCollection } from '../collection';
import { BODY_AREAS } from '../data/bodyMap';
import { EXERCISES } from '../data/exercises';
import { FOODS } from '../data/foods';
import { MUSCLE_GROUP_INFO, SUB_MUSCLES } from '../data/muscles';
import { NUTRIENTS } from '../data/nutrients';
import { DISPLAY_BOLD, DISPLAY_ITALIC } from '../fonts';
import { count, dirIcon, getLanguage, isRTL, LANGUAGE_NAMES, t } from '../i18n';
import { useSaved } from '../saved';
import { perksOf, useSupport } from '../support/store';
import { isThemeUnlocked, onShell, shellColor, THEMES, usePalette, type Section } from '../theme';
import { useTour, useTourScroll, useTourTarget } from '../tour';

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
  const collection = useCollection();
  const cards = collectionProgress(collection);
  const freeCardWaiting = cards.found < cards.total && freeCardReady(collection, new Date());

  // The first time: pick the language (the menu explains the names), then what each part holds.
  const tour = useTour(
    'home',
    [
      {
        key: 'language',
        target: 'home.language',
        tap: true,
        done: languageOpen,
        title: t('Choose your language'),
        text: t('Tap here to pick the language of the app.'),
      },
      // The language menu says the rest itself. Picking a language draws the app again from here.
      { key: 'language-menu', offstage: true, done: !languageOpen, title: '', text: '' },
      {
        key: 'body',
        target: 'home.body',
        title: t('Body Anatomy'),
        text: t(
          'A 3D body to turn and zoom. Tap its muscles to get exercises, its organs to see the nutrients they need, and its bones to learn their names and the aches around them.',
        ),
      },
      {
        key: 'exercises',
        target: 'home.exercises',
        section: 'exercise',
        title: t('Exercises'),
        text: t(
          'Every exercise, by area of the body. Pick an area, a muscle group or a single muscle, and the best exercises come first. Or search for one by name.',
        ),
      },
      {
        key: 'foods',
        target: 'home.foods',
        section: 'food',
        title: t('Nutrients & Foods'),
        text: t(
          'Pick a nutrient to see the foods richest in it, or search for a food to see what’s in it. The macro calculator works out the protein, carbs and fat you need each day.',
        ),
      },
      {
        key: 'themes',
        target: 'home.themes',
        section: 'anatomy',
        title: t('Themes & badges'),
        text: t(
          'Watch a short video whenever you like to unlock color themes, Dark included, and to collect cards of facts and tips. One card is free every day.',
        ),
      },
    ],
    { enabled: !creditsOpen },
  );
  const { frame: scrollFrame, view: scrollView, onScroll } = useTourScroll('home');

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: palette.background }}>
      <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
        <ScrollView ref={scrollView} onScroll={onScroll} scrollEventThrottle={16} contentContainerStyle={styles.content}>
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
              target="home.body"
              section="body"
              emblem={require('../../assets/icons/chapter-body.png')}
              title={t('Body Anatomy')}
              description={t(
                'Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need.',
              )}
              stat={`${count(SUB_MUSCLES.length, 'muscle')} · ${count(BODY_AREAS.length, 'body area')}`}
            />
            <Chapter
              href="/exercises"
              target="home.exercises"
              section="exercise"
              emblem={require('../../assets/icons/chapter-exercise.png')}
              title={t('Exercises')}
              description={t('Pick a muscle group, then the exact muscle, and get the best exercises for it.')}
              stat={`${count(EXERCISES.length, 'exercise')} · ${count(MUSCLE_GROUP_INFO.length, 'muscle group')}`}
            />
            <Chapter
              href="/foods/nutrients"
              target="home.foods"
              section="food"
              emblem={require('../../assets/icons/chapter-food.png')}
              title={t('Nutrients & Foods')}
              description={t('Pick a nutrient your body needs and see the foods richest in it.')}
              stat={`${count(NUTRIENTS.filter((n) => n.listed).length, 'nutrient')} · ${count(FOODS.length, 'food')}`}
            />
            <Chapter
              href="/themes"
              target="home.themes"
              section="anatomy"
              emblem={require('../../assets/icons/chapter-themes.png')}
              title={t('Themes & badges')}
              description={t('Unlock color themes, including Dark, and collect cards by watching short videos. Or get a supporter badge.')}
              stat={`${t('{n} of {total} themes unlocked', { n: unlockedThemes, total: allThemes })} · ${t('{found} of {cards} found', { found: cards.found, cards: count(cards.total, 'card') })}`}
              flag={freeCardWaiting ? t('Free card ready') : undefined}
            />
          </View>

          <Pressable style={styles.about} accessibilityRole="button" onPress={() => setCreditsOpen(true)}>
            <Ionicons name="information-circle-outline" size={18} color={palette.textMuted} />
            <Text style={[styles.aboutLabel, { color: palette.textMuted }]}>{t('About, sources & credits')}</Text>
          </Pressable>
        </ScrollView>
      </View>
      <CreditsPanel open={creditsOpen} onClose={() => setCreditsOpen(false)} />
      {languageOpen && <LanguageMenu open guide={tour.running} onClose={() => setLanguageOpen(false)} />}
    </SafeAreaView>
  );
}

/** Shows the app's language, and opens the menu to change it and how names are shown. */
function LanguageButton({ onPress }: { onPress: () => void }) {
  const palette = usePalette();
  const language = LANGUAGE_NAMES[getLanguage()];
  return (
    <Pressable
      ref={useTourTarget('home.language')}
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
  /** What the tutorial calls it, to point at it. */
  target: string;
  section: Section;
  /** An engraved medallion for the corner (assets/icons/chapter-*.svg, drawn in black and tinted here). */
  emblem: ImageSourcePropType;
  title: string;
  description: string;
  stat: string;
  /** Something waiting inside, like today's free card, marked beside the stat. */
  flag?: string;
}

/** A part of the app on its colour, which with its name says what it is: what's in it, and how much. */
function Chapter({ href, target, section, emblem, title, description, stat, flag }: ChapterProps) {
  const palette = usePalette();
  return (
    <Pressable
      ref={useTourTarget(target)}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}${flag ? ` ${flag}.` : ''}`}
      onPress={() => router.push(href)}
      style={({ pressed }) => [styles.chapter, { backgroundColor: shellColor(palette, section), opacity: pressed ? 0.88 : 1 }]}
    >
      <Image source={emblem} style={[styles.chapterEmblem, { tintColor: onShell(palette) }]} />
      <Text style={[styles.chapterTitle, { color: onShell(palette) }]}>{title}</Text>
      <Text style={[styles.chapterDescription, { color: onShell(palette) }]}>{description}</Text>
      <View style={[styles.chapterFoot, { borderColor: 'rgba(255, 255, 255, 0.35)' }]}>
        <Text style={[styles.chapterStat, { color: onShell(palette) }]}>{stat}</Text>
        {flag && (
          <View style={[styles.chapterFlag, { borderColor: onShell(palette) }]}>
            <MaterialCommunityIcons name="gift-outline" size={14} color={onShell(palette)} />
            <Text style={[styles.chapterFlagLabel, { color: onShell(palette) }]}>{flag}</Text>
          </View>
        )}
        <Ionicons name={dirIcon('arrow-forward')} size={18} color={onShell(palette)} />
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
  chapterTitle: { alignSelf: 'stretch', paddingEnd: 56, fontFamily: DISPLAY_BOLD, fontSize: 26, lineHeight: 32 },
  // In the top end corner, clear of the title; it ends where the description starts.
  chapterEmblem: { position: 'absolute', top: 10, end: 12, width: 48, height: 48 },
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
  chapterFlag: { flexDirection: 'row', alignItems: 'center', gap: 5, paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, borderWidth: 1 },
  chapterFlagLabel: { fontSize: 12, fontWeight: '700' },
  about: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 16 },
  aboutLabel: { fontSize: 14, fontWeight: '500' },
});
