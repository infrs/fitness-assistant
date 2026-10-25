import Ionicons from '@expo/vector-icons/Ionicons';
import { router, type Href } from 'expo-router';
import { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collectionProgress, freeCardReady, useCollection } from '../../collection';
import { CreditsPanel } from '../../components/CreditsPanel';
import { AnatomyFigure } from '../../components/home/AnatomyFigure';
import { EquipmentFigure } from '../../components/home/EquipmentFigure';
import { FoodFigure } from '../../components/home/FoodFigure';
import { usePlateClock, WAVE_MS } from '../../components/home/plateClock';
import { ThemeFigure, THEME_FACES } from '../../components/home/ThemeFigure';
import { TopBar } from '../../components/home/TopBar';
import { LanguageMenu } from '../../components/LanguageMenu';
import { RAIL_FROM, RAIL_WIDTH } from '../../components/ui/TabBar';
import { Text } from '../../components/ui/Text';
import { BODY_AREAS } from '../../data/bodyMap';
import { EXERCISES } from '../../data/exercises';
import { FOODS } from '../../data/foods';
import { MUSCLE_GROUP_INFO, SUB_MUSCLES } from '../../data/muscles';
import { NUTRIENTS } from '../../data/nutrients';
import { DISPLAY_BOLD, DISPLAY_ITALIC } from '../../fonts';
import { count, dirIcon, isRTL, t } from '../../i18n';
import { useSupport } from '../../support/store';
import { isThemeUnlocked, onShell, readableOnWhite, shellColor, THEMES, usePalette, type Palette, type Section } from '../../theme';
import { useTour, useTourScroll, useTourTarget } from '../../tour';

/** The app's name, a brand word, so it isn't translated. */
const NAME = 'Body Atlas';

/** The page's width at most, centred on a tablet; and its side margins and the gap between plates. */
const MAX_WIDTH = 680;
const MARGIN = 20;
const GAP = 12;

/** A section's colour for text and marks on the page's paper. */
function inkOf(palette: Palette, section: Section): string {
  if (section === 'body') return palette.text;
  return palette.dark ? shellColor(palette, section) : readableOnWhite(palette[section]);
}

/**
 * The home screen as an atlas's list of plates: four framed plates, each a figure of what its
 * part of the app holds, moving, and a key under them saying what each holds and how much.
 * The plates change one after another, in a wave across the grid.
 */
export default function Home() {
  const palette = usePalette();
  const support = useSupport();
  const collection = useCollection();
  const screen = useWindowDimensions();
  const [creditsOpen, setCreditsOpen] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);

  // The first time: pick the language (the menu explains the names), then what each plate holds,
  // and the tabs that lead to them from anywhere.
  const tour = useTour(
    'home',
    [
      {
        key: 'language',
        target: 'home.language',
        tap: true,
        // Next keeps the language the app is in; picking another one is the tap.
        optional: true,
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
      {
        key: 'tabs',
        target: 'home.tabs',
        title: t('The tabs'),
        text: t('These tabs take you to each part of the app from anywhere, and Home brings you back here.'),
      },
    ],
    { enabled: !creditsOpen },
  );
  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('home');

  const cards = collectionProgress(collection);
  const freeCardWaiting = cards.found < cards.total && freeCardReady(collection, new Date());
  const unlockedThemes = THEMES.filter((theme) => theme.palette && isThemeUnlocked(theme, support)).length;
  const allThemes = THEMES.filter((theme) => theme.palette).length;

  // On a tablet the tabs' rail takes some of the width, down the side.
  const room = screen.width >= RAIL_FROM ? screen.width - RAIL_WIDTH : screen.width;
  const plateWidth = Math.floor((Math.min(room, MAX_WIDTH) - MARGIN * 2 - GAP) / 2);
  const figureHeight = Math.min(Math.round(plateWidth * 1.06), 300);
  const square = Math.min(plateWidth, figureHeight);

  const clocks = [usePlateClock(3, 0), usePlateClock(4, WAVE_MS), usePlateClock(8, WAVE_MS * 2), usePlateClock(THEME_FACES.length, WAVE_MS * 3)];

  const chapters: ChapterProps[] = [
    {
      numeral: 'I',
      href: '/body',
      target: 'home.body',
      section: 'body',
      title: t('Body Anatomy'),
      description: t(
        'Explore muscles, organs and bones in 3D. Pick muscles to get exercises, or organs to see the nutrients they need.',
      ),
      stat: `${count(SUB_MUSCLES.length, 'muscle')} · ${count(BODY_AREAS.length, 'body area')}`,
      figure: (
        <AnatomyFigure
          clock={clocks[0]}
          width={plateWidth - 2}
          height={figureHeight}
          paper={palette.card}
          ink={palette.text}
          muted={palette.textMuted}
          dots={[inkOf(palette, 'exercise'), inkOf(palette, 'food'), inkOf(palette, 'anatomy')]}
        />
      ),
    },
    {
      numeral: 'II',
      href: '/exercises',
      target: 'home.exercises',
      section: 'exercise',
      title: t('Exercises'),
      description: t('Pick a muscle group, then the exact muscle, and get the best exercises for it.'),
      stat: `${count(EXERCISES.length, 'exercise')} · ${count(MUSCLE_GROUP_INFO.length, 'muscle group')}`,
      figure: <EquipmentFigure fill={palette.exerciseSoft} ink={inkOf(palette, 'exercise')} clock={clocks[1]} size={square * 0.8} />,
    },
    {
      numeral: 'III',
      href: '/foods',
      target: 'home.foods',
      section: 'food',
      title: t('Nutrients & Foods'),
      description: t('Pick a nutrient your body needs and see the foods richest in it.'),
      stat: `${count(NUTRIENTS.filter((n) => n.listed).length, 'nutrient')} · ${count(FOODS.length, 'food')}`,
      figure: (
        <FoodFigure
          wash={palette.foodSoft}
          ink={inkOf(palette, 'food')}
          tile={shellColor(palette, 'food')}
          onTile={onShell(palette)}
          clock={clocks[2]}
          size={square * 0.86}
        />
      ),
    },
    {
      numeral: 'IV',
      href: '/themes',
      target: 'home.themes',
      section: 'anatomy',
      title: t('Themes & badges'),
      description: t('Unlock color themes, including Dark, and collect cards by watching short videos. Or get a supporter badge.'),
      stat: `${t('{n} of {total} themes unlocked', { n: unlockedThemes, total: allThemes })} · ${t('{found} of {cards} found', { found: cards.found, cards: count(cards.total, 'card') })}`,
      flag: freeCardWaiting ? t('Free card ready') : undefined,
      // Lower down when the flag is up, clear of it.
      figure: (
        <View style={{ marginTop: freeCardWaiting ? 22 : 0 }}>
          <ThemeFigure clock={clocks[3]} height={Math.round(figureHeight * 0.56)} paper={palette.card} muted={palette.textMuted} />
        </View>
      ),
    },
  ];

  return (
    <SafeAreaView edges={['top']} style={{ flex: 1 }}>
      <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }}>
        <ScrollView ref={scrollView} {...scroll} contentContainerStyle={styles.content}>
          <TopBar onLanguage={() => setLanguageOpen(true)} onAbout={() => setCreditsOpen(true)} />

          <View style={styles.masthead}>
            {/* A Latin name sets itself left; in Arabic it goes to the start side with the rules under it. */}
            <Text style={[styles.name, { color: palette.text, textAlign: isRTL() ? 'right' : 'left' }]}>{NAME}</Text>
            {/* A title page's double rule, thick over thin. */}
            <View style={[styles.rules, { borderColor: palette.text }]} />
            <Text style={[styles.tagline, { color: palette.textMuted }]}>
              {t('Pick a part of the body to train or feed, or start from a nutrient.')}
            </Text>
          </View>

          <View style={styles.group}>
            <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Plates')}</Text>
            {/* Two rows of two, each plate taking half of the row whatever its exact width. */}
            <View style={styles.grid}>
              {[chapters.slice(0, 2), chapters.slice(2)].map((row) => (
                <View key={row[0].numeral} style={styles.row}>
                  {row.map((chapter) => (
                    <Plate key={chapter.numeral} {...chapter} figureHeight={figureHeight} />
                  ))}
                </View>
              ))}
            </View>
          </View>

          <View style={styles.group}>
            <Text style={[styles.caption, { color: palette.textMuted }]}>{t('Key to the plates')}</Text>
            <View style={styles.key}>
              {chapters.map((chapter) => (
                <KeyEntry key={chapter.numeral} {...chapter} />
              ))}
            </View>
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

interface ChapterProps {
  /** The plate's number, which the key repeats. */
  numeral: string;
  href: Href;
  /** What the tutorial calls it, to point at it. */
  target: string;
  section: Section;
  title: string;
  description: string;
  stat: string;
  /** Something waiting inside, like today's free card. */
  flag?: string;
  figure: ReactNode;
}

/** A part of the app as a plate: its figure in a hairline frame, edged in its colour, numbered and named beneath. */
function Plate({ numeral, href, target, section, title, description, flag, figure, figureHeight }: ChapterProps & { figureHeight: number }) {
  const palette = usePalette();
  return (
    <Pressable
      ref={useTourTarget(target)}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}${flag ? ` ${flag}.` : ''}`}
      onPress={() => router.navigate(href)}
      style={[styles.plate, { borderColor: palette.border, backgroundColor: palette.card }]}
    >
      {({ pressed }) => (
        <>
          <View style={[styles.edge, { backgroundColor: shellColor(palette, section) }]} />
          <View style={[styles.figure, { height: figureHeight }]}>{figure}</View>
          {flag && <Flag label={flag} color={inkOf(palette, section)} paper={palette.card} />}
          <View
            style={[
              styles.plateCaption,
              { borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card },
            ]}
          >
            <Text style={[styles.numeral, { color: palette.textMuted }]}>{numeral}</Text>
            <Text style={[styles.plateTitle, { color: palette.text }]}>{title}</Text>
          </View>
        </>
      )}
    </Pressable>
  );
}

/** Marks something waiting inside a plate, in its top corner. */
function Flag({ label, color, paper }: { label: string; color: string; paper: string }) {
  return (
    <View style={[styles.flag, { borderColor: color, backgroundColor: paper }]}>
      <Ionicons name="gift-outline" size={13} color={color} />
      <Text style={[styles.flagLabel, { color }]}>{label}</Text>
    </View>
  );
}

/**
 * A plate's entry in the key, on its section's colour like the coloured tabs on an atlas's page
 * edge: its number in a ring, as on a plate's key, its name, what's in it, and how much.
 */
function KeyEntry({ numeral, href, section, title, description, stat, flag }: ChapterProps) {
  const palette = usePalette();
  const on = onShell(palette);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description} ${stat}.${flag ? ` ${flag}.` : ''}`}
      onPress={() => router.navigate(href)}
      style={({ pressed }) => [styles.entry, { backgroundColor: shellColor(palette, section), opacity: pressed ? 0.88 : 1 }]}
    >
      <View style={styles.entryHead}>
        <View style={[styles.entryRing, { borderColor: on }]}>
          <Text style={[styles.entryNumeral, { color: on }]}>{numeral}</Text>
        </View>
        <Text style={[styles.entryTitle, { color: on }]}>{title}</Text>
      </View>
      <Text style={[styles.entryDescription, { color: on }]}>{description}</Text>
      {flag && (
        <View style={[styles.entryFlag, { borderColor: on }]}>
          <Ionicons name="gift-outline" size={14} color={on} />
          <Text style={[styles.flagLabel, { color: on }]}>{flag}</Text>
        </View>
      )}
      <View style={[styles.entryFoot, { borderColor: `${on}59` }]}>
        <Text style={[styles.entryStat, { color: on }]}>{stat}</Text>
        <Ionicons name={dirIcon('arrow-forward')} size={18} color={on} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  // One column, centred on a tablet rather than stretched into bands.
  content: { padding: MARGIN, paddingTop: 12, paddingBottom: 8, gap: 28, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
  masthead: { marginTop: 4 },
  name: { fontFamily: DISPLAY_BOLD, fontSize: 44, lineHeight: 50 },
  rules: { height: 5, borderTopWidth: 2, borderBottomWidth: 1, marginTop: 10, marginBottom: 14 },
  tagline: { fontFamily: DISPLAY_ITALIC, fontSize: 19, lineHeight: 26 },
  group: { gap: 10 },
  caption: { fontFamily: DISPLAY_ITALIC, fontSize: 15, lineHeight: 20 },
  grid: { gap: GAP },
  row: { flexDirection: 'row', gap: GAP },
  plate: { flex: 1, borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  edge: { height: 4 },
  figure: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  plateCaption: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 8,
    paddingHorizontal: 12,
    paddingTop: 9,
    paddingBottom: 11,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  numeral: { fontFamily: DISPLAY_ITALIC, fontSize: 15, lineHeight: 22, minWidth: 18 },
  plateTitle: { flex: 1, fontFamily: DISPLAY_BOLD, fontSize: 18, lineHeight: 22 },
  flag: {
    position: 'absolute',
    top: 12,
    end: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  flagLabel: { fontSize: 11, lineHeight: 14, fontWeight: '700' },
  // The entries apart, each on its own colour.
  key: { gap: 14 },
  entry: { borderRadius: 10, paddingHorizontal: 20, paddingTop: 18, paddingBottom: 16, gap: 12 },
  entryHead: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  // The plate's number in a ring, like a numbered marker on a plate's key.
  entryRing: { width: 34, height: 34, borderRadius: 17, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  entryNumeral: { fontFamily: DISPLAY_BOLD, fontSize: 14, lineHeight: 18 },
  entryTitle: { flex: 1, fontFamily: DISPLAY_BOLD, fontSize: 24, lineHeight: 30 },
  entryDescription: { fontSize: 16, lineHeight: 25, opacity: 0.92, alignSelf: 'stretch' },
  entryFlag: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 5,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
  },
  entryFoot: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 2, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth },
  entryStat: { flex: 1, fontSize: 13, lineHeight: 18, fontWeight: '600', letterSpacing: 0.2 },
  about: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingVertical: 12 },
  aboutLabel: { fontSize: 14, fontWeight: '500' },
});
