import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useFocusEffect, type Href } from 'expo-router';
import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collectionProgress, freeCardReady, useCollection } from '../../collection';
import { AnatomyFigure } from '../../components/home/AnatomyFigure';
import { EquipmentFigure } from '../../components/home/EquipmentFigure';
import { FoodFigure } from '../../components/home/FoodFigure';
import { JournalFigure } from '../../components/home/JournalFigure';
import { usePlateClock, WAVE_MS } from '../../components/home/plateClock';
import { ThemeBlock } from '../../components/home/ThemeBlock';
import { THEME_FACES } from '../../components/home/ThemeFigure';
import { TopBar } from '../../components/home/TopBar';
import { LanguageMenu } from '../../components/LanguageMenu';
import { RAIL_FROM, RAIL_WIDTH } from '../../components/ui/TabBar';
import { SupporterSeal } from '../../components/ui/SupporterSeal';
import { Text } from '../../components/ui/Text';
import { BODY_AREAS } from '../../data/bodyMap';
import { EXERCISES } from '../../data/exercises';
import { FOODS } from '../../data/foods';
import { MUSCLE_GROUP_INFO, SUB_MUSCLES } from '../../data/muscles';
import { NUTRIENTS } from '../../data/nutrients';
import { DISPLAY_BOLD, DISPLAY_ITALIC } from '../../fonts';
import { count, isRTL, t } from '../../i18n';
import { useJournalCounts } from '../../journal';
import { perksOf, useSupport } from '../../support/store';
import { isThemeUnlocked, onShell, readableOnWhite, shellColor, THEMES, usePalette, type Palette, type Section } from '../../theme';
import { endTour, useTour, useTourScroll, useTourTarget, type TourStep } from '../../tour';
import { whenIdle } from '../../idleQueue';
import { ThemesSheet } from '../../components/home/ThemesSheet';

/** The app's name, a brand word, so it isn't translated. */
const NAME = 'Body Atlas';

/** The page's width at most, centred on a tablet; and its side margins and the gap between plates. */
const MAX_WIDTH = 680;
const MARGIN = 16;
const GAP = 10;
/** A plate's caption under its figure: its name and two facts, at the phone's usual text size. */
const CAPTION_HEIGHT = 76;
/** The most the plates' words grow with the phone's text size, so the plates still fit one screen. */
const PLATE_TEXT_SCALE = 1.25;
/** A plate's coloured edge and its hairline frame, top and bottom. */
const PLATE_CHROME = 4 + 2;
/** Room left under the page rather than given back to the figures, in pixels (see the page's onContentSizeChange). */
const SPARE_LEFT = 4;

/** A section's colour for text and marks on the page's paper. */
function inkOf(palette: Palette, section: Section): string {
  if (section === 'body') return palette.text;
  return palette.dark ? shellColor(palette, section) : readableOnWhite(palette[section]);
}

/**
 * The home screen as an atlas's plates, all on one screen: four framed plates, each a figure of
 * what its part of the app holds, moving, named with two facts of how much it holds; and the
 * themes across the foot, painted in each theme in turn. The plates change one after another,
 * in a wave across the grid. The plates take the height there is, so nothing needs scrolling.
 */
export default function Home() {
  const palette = usePalette();
  const support = useSupport();
  const { badge } = perksOf(support);
  const collection = useCollection();
  const screen = useWindowDimensions();
  const logged = useJournalCounts();
  // The room there is: the screen under the safe area, and what the top bar and name take of it.
  const [frameHeight, setFrameHeight] = useState(0);
  const measureFrame = useFrameHeight(setFrameHeight, `${screen.width}x${screen.height}`);
  const [headHeight, setHeadHeight] = useState(0);
  const [languageOpen, setLanguageOpen] = useState(false);
  // How much taller than the screen the page came out, should the sums below fall short (an
  // unusual font, say): the figures give that up, so the themes plate at the foot is never cut.
  const [shrink, setShrink] = useState({ frame: 0, by: 0 });

  const { frame: scrollFrame, view: scrollView, scroll } = useTourScroll('home');
  /** Whether Themes & badges is up, over the plates. It only comes up from its button or its plate. */
  const [themesOpen, setThemesOpen] = useState(false);
  // Themes & badges is drawn out of sight once the app is idle (after the Train and Eat tabs, see
  // idleQueue.ts), so it's ready the moment it's wanted without holding up the app as it opens.
  const [themesDrawn, setThemesDrawn] = useState(false);
  useEffect(() => whenIdle('home:themes', () => setThemesDrawn(true), 2.5), []);
  const openThemes = useCallback(() => {
    setThemesDrawn(true);
    setThemesOpen(true);
  }, []);
  const closeThemes = useCallback(() => setThemesOpen(false), []);

  const cards = collectionProgress(collection);
  const freeCardWaiting = cards.found < cards.total && freeCardReady(collection, new Date());
  const unlockedThemes = THEMES.filter((theme) => theme.palette && isThemeUnlocked(theme, support)).length;
  const allThemes = THEMES.filter((theme) => theme.palette).length;

  const workouts = logged.workouts;
  const daysLogged = logged.days;

  // On a tablet the tabs' rail takes some of the width, down the side.
  const room = screen.width >= RAIL_FROM ? screen.width - RAIL_WIDTH : screen.width;
  const pageWidth = Math.min(room, MAX_WIDTH) - MARGIN * 2;
  const plateWidth = Math.floor((pageWidth - GAP) / 2);
  // The plates share the height left under the name: two rows, then the themes, a little lower.
  // Words grow with the phone's text size, and the captions and the themes plate with them.
  const textScale = Math.min(Math.max(screen.fontScale || 1, 1), PLATE_TEXT_SCALE);
  const captionHeight = Math.ceil(CAPTION_HEIGHT * textScale);
  const gridHeight = (frameHeight || screen.height * 0.8) - (headHeight || 110) - 12 - 12 - GAP * 2;
  // The themes plate's words take 84 at the usual size, under its 4-high edge, with room round them.
  const wideMin = Math.ceil(4 + 14 + 84 * textScale);
  const wideHeight = Math.round(Math.max(wideMin, Math.min(132 * textScale, gridHeight * 0.2)));
  const rowHeight = (gridHeight - wideHeight - 2 - GAP * 2) / 2;
  const extra = shrink.frame === frameHeight ? shrink.by : 0;
  const figureHeight = Math.round(Math.min(300, plateWidth * 1.06, Math.max(56, rowHeight - captionHeight - PLATE_CHROME - Math.ceil(extra / 2))));
  const square = Math.min(plateWidth, figureHeight);

  const clocks = [usePlateClock(3, 0), usePlateClock(4, WAVE_MS), usePlateClock(8, WAVE_MS * 2), usePlateClock(5, WAVE_MS * 3), usePlateClock(THEME_FACES.length, WAVE_MS * 4)];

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
      facts: [count(SUB_MUSCLES.length, 'muscle'), count(BODY_AREAS.length, 'body area')],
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
      href: '/train',
      target: 'home.exercises',
      section: 'exercise',
      title: t('Train'),
      description: t('Your week of sessions, tailored to you, and the best exercises for any muscle.'),
      facts: [count(EXERCISES.length, 'exercise'), count(MUSCLE_GROUP_INFO.length, 'muscle group')],
      figure: <EquipmentFigure fill={palette.exerciseSoft} ink={inkOf(palette, 'exercise')} clock={clocks[1]} size={square * 0.8} />,
    },
    {
      numeral: 'III',
      href: '/eat',
      target: 'home.foods',
      section: 'food',
      title: t('Eat'),
      description: t('Log your meals and see what each food did for your body, nutrient by nutrient.'),
      facts: [count(FOODS.length, 'food'), count(NUTRIENTS.filter((n) => n.listed).length, 'nutrient')],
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
      href: '/journal',
      target: 'home.journal',
      section: 'anatomy',
      title: t('Journal'),
      description: t('Each day’s workout, weights and progress, and its food, in a calendar.'),
      facts: [workouts === 1 ? t('1 workout') : t('{n} workouts', { n: workouts }), daysLogged === 1 ? t('1 day logged') : t('{n} days logged', { n: daysLogged })],
      figure: (
        <JournalFigure
          clock={clocks[3]}
          width={Math.round(square * 0.78)}
          ink={inkOf(palette, 'anatomy')}
          wash={palette.cardPressed}
          paper={palette.card}
        />
      ),
    },
    {
      numeral: 'V',
      href: '/themes',
      target: 'home.themes',
      section: 'body',
      title: t('Themes & badges'),
      description: t('Unlock color themes, including Dark, and collect cards by watching short videos. Or get a supporter badge.'),
      facts: [t('{n} of {total} themes unlocked', { n: unlockedThemes, total: allThemes }), t('{found} of {cards} found', { found: cards.found, cards: count(cards.total, 'card') })],
      flag: freeCardWaiting ? t('Free card ready') : undefined,
      figure: null,
    },
  ];

  // The first time: pick the language (the menu explains the names), then each plate with what
  // it holds, said as the plates' key used to say it, and the tabs that lead to them from anywhere.
  const plateStep = (chapter: ChapterProps, key: string): TourStep => ({
    key,
    target: chapter.target,
    section: chapter.section,
    title: chapter.title,
    text: chapter.description,
    art: <KeyFacts facts={chapter.facts} flag={chapter.flag} section={chapter.section} />,
  });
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
      plateStep(chapters[0], 'body'),
      plateStep(chapters[1], 'train'),
      plateStep(chapters[2], 'eat'),
      plateStep(chapters[3], 'journal'),
      plateStep(chapters[4], 'themes'),
      {
        key: 'tabs',
        target: 'home.tabs',
        title: t('The tabs'),
        text: t('These tabs take you to each part of the app from anywhere, and Home brings you back here.'),
      },
      // Last, the profile: tapping it ends this tour, and the profile's own asks for the details.
      {
        key: 'profile',
        target: 'home.profile',
        tap: true,
        optional: true,
        section: 'body',
        title: t('Your profile'),
        text: t('Tap here to fill in your details: sex, age, height and weight. The 3D body, the calculator and the calories you burn all use them.'),
      },
    ],
  );
  return (
    <View style={{ flex: 1 }}>
    <SafeAreaView edges={['top']} style={{ flex: 1 }}>
      <View ref={scrollFrame} collapsable={false} style={{ flex: 1 }} onLayout={(event) => measureFrame(event.nativeEvent.layout.height)}>
        <ScrollView
          ref={scrollView}
          {...scroll}
          contentContainerStyle={styles.content}
          onContentSizeChange={(_, contentHeight) => {
            // Settles on the fit: shrinks by what spills over, and gives back what's spare, so a
            // late or repeated measurement (coming back to the screen) never shrinks it further.
            // A few pixels spare are left be: the two rows of figures give up whole pixels each, so
            // they can't hit an odd spill exactly, and giving the odd pixel back made the page a
            // pixel too tall again, round and round, which showed as the plates trembling.
            if (frameHeight <= 0) return;
            const over = contentHeight - frameHeight;
            if (over < 0 && over >= -SPARE_LEFT) return;
            setShrink((s) => {
              const by = s.frame === frameHeight ? s.by : 0;
              const next = Math.min(240, Math.max(0, by + over));
              return Math.abs(next - by) < 1 ? s : { frame: frameHeight, by: next };
            });
          }}
        >
          <View onLayout={(event) => setHeadHeight(event.nativeEvent.layout.height)}>
            <TopBar
              onLanguage={() => setLanguageOpen(true)}
              onThemes={openThemes}
              onProfile={() => {
                if (tour.step?.key === 'profile') endTour('home');
                router.push('/profile');
              }}
            />
            <View style={styles.masthead}>
              {/* A Latin name sets itself left; in Arabic it goes to the start side with the rules under it.
                  A supporter's seal stands beside it, where it has the room it needs. */}
              <View style={styles.nameRow}>
                <Text style={[styles.name, { color: palette.text, textAlign: isRTL() ? 'right' : 'left', flexShrink: 1 }]} numberOfLines={1} adjustsFontSizeToFit>
                  {NAME}
                </Text>
                {badge && <SupporterSeal badge={badge} />}
              </View>
              {/* A title page's double rule, thick over thin. */}
              <View style={[styles.rules, { borderColor: palette.text }]} />
            </View>
          </View>

          {/* Two rows of two, each plate taking half of the row whatever its exact width, then the
              themes across a row of their own, like a fold-out plate at the back of the book. */}
          <View style={styles.grid}>
            {[chapters.slice(0, 2), chapters.slice(2, 4)].map((row) => (
              <View key={row[0].numeral} style={styles.row}>
                {row.map((chapter) => (
                  <Plate key={chapter.numeral} {...chapter} figureHeight={figureHeight} captionHeight={captionHeight} />
                ))}
              </View>
            ))}
            <ThemesPlate {...chapters[4]} onOpen={openThemes} clock={clocks[4]} width={pageWidth - 2} height={wideHeight} />
          </View>
        </ScrollView>
      </View>
      {languageOpen && <LanguageMenu open guide={tour.running} onClose={() => setLanguageOpen(false)} />}
    </SafeAreaView>
    {/* Themes & badges, sliding up over the plates from their button or their plate. */}
    <ThemesSheet open={themesOpen} drawn={themesDrawn} onClose={closeThemes} />
    </View>
  );
}

/**
 * Takes the page's height for the plates, but only while the home screen is the one in view. The
 * 3D body lets the tab bar float over it, which makes every tab's page, this one too, taller while
 * it's open: taking that height sized the plates for a taller page, and coming back they shrank
 * again before your eyes. A real change of the window's size (turning a tablet, split screen) is
 * still taken, in view or not, as is the first height there is.
 */
function useFrameHeight(set: (height: number) => void, window: string) {
  const focused = useRef(true);
  const taken = useRef<{ height: number; window: string } | null>(null);
  useFocusEffect(
    useCallback(() => {
      focused.current = true;
      return () => {
        focused.current = false;
      };
    }, []),
  );
  return (height: number) => {
    const last = taken.current;
    if (last && !focused.current && last.window === window) return;
    taken.current = { height, window };
    set(height);
  };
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
  /** How much it holds, two short facts, a line each. */
  facts: [string, string];
  /** Something waiting inside, like today's free card. */
  flag?: string;
  figure: ReactNode;
}

/** A part of the app as a plate: its figure in a hairline frame, edged in its colour, numbered and named beneath. */
function Plate({
  numeral,
  href,
  target,
  section,
  title,
  description,
  facts,
  flag,
  figure,
  figureHeight,
  captionHeight,
}: ChapterProps & { figureHeight: number; captionHeight: number }) {
  const palette = usePalette();
  const ink = inkOf(palette, section);
  return (
    <Pressable
      ref={useTourTarget(target)}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description} ${facts.join(', ')}.${flag ? ` ${flag}.` : ''}`}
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
              { height: captionHeight, borderColor: palette.border, backgroundColor: pressed ? palette.cardPressed : palette.card },
            ]}
          >
            <View style={styles.titleRow}>
              <Text style={[styles.numeral, { color: palette.textMuted }]} maxFontSizeMultiplier={PLATE_TEXT_SCALE}>
                {numeral}
              </Text>
              <Text style={[styles.plateTitle, { color: palette.text }]} numberOfLines={1} maxFontSizeMultiplier={PLATE_TEXT_SCALE}>
                {title}
              </Text>
            </View>
            {facts.map((fact) => (
              <Text key={fact} style={[styles.fact, { color: ink }]} numberOfLines={1} maxFontSizeMultiplier={PLATE_TEXT_SCALE}>
                {fact}
              </Text>
            ))}
          </View>
        </>
      )}
    </Pressable>
  );
}

/** The themes plate across the foot: the block painted in each theme in turn (see ThemeBlock). */
function ThemesPlate({
  numeral,
  target,
  title,
  description,
  facts,
  flag,
  onOpen,
  clock,
  width,
  height,
}: ChapterProps & { onOpen: () => void; clock: ReturnType<typeof usePlateClock>; width: number; height: number }) {
  const palette = usePalette();
  return (
    <Pressable
      ref={useTourTarget(target)}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description} ${facts.join(', ')}.${flag ? ` ${flag}.` : ''}`}
      // Slides the themes page up from under the plates, rather than opening a screen over them.
      onPress={onOpen}
      style={({ pressed }) => [styles.widePlate, { borderColor: palette.border, opacity: pressed ? 0.9 : 1 }]}
    >
      <ThemeBlock clock={clock} width={width} height={height} numeral={numeral} title={title} facts={facts} flag={flag} />
    </Pressable>
  );
}

/** Under a plate's step in the tour: how much it holds, as the foot of its entry in the old key did. */
function KeyFacts({ facts, flag, section }: { facts: [string, string]; flag?: string; section: Section }) {
  const palette = usePalette();
  const ink = inkOf(palette, section);
  return (
    <View style={[styles.keyFoot, { borderColor: palette.border }]}>
      <Text style={[styles.keyFacts, { color: ink }]}>{facts.join(' · ')}</Text>
      {flag && <Flag label={flag} color={ink} paper={palette.background} inline />}
    </View>
  );
}

/** Marks something waiting inside a plate, in its top corner. */
function Flag({ label, color, paper, inline }: { label: string; color: string; paper: string; inline?: boolean }) {
  return (
    <View style={[inline ? styles.wideFlag : styles.flag, { borderColor: color, backgroundColor: paper }]}>
      <Ionicons name="gift-outline" size={13} color={color} />
      <Text style={[styles.flagLabel, { color }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  // One column, centred on a tablet rather than stretched into bands.
  content: { paddingHorizontal: MARGIN, paddingTop: 12, paddingBottom: 12, gap: GAP, width: '100%', maxWidth: MAX_WIDTH, alignSelf: 'center' },
  masthead: { marginTop: 2 },
  nameRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  name: { fontFamily: DISPLAY_BOLD, fontSize: 38, lineHeight: 44 },
  rules: { height: 5, borderTopWidth: 2, borderBottomWidth: 1, marginTop: 6, marginBottom: 2 },
  grid: { gap: GAP },
  row: { flexDirection: 'row', gap: GAP },
  plate: { flex: 1, borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  widePlate: { borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
  edge: { height: 4 },
  figure: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  plateCaption: {
    gap: 1,
    paddingHorizontal: 12,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  titleRow: { flexDirection: 'row', alignItems: 'baseline', gap: 6, marginBottom: 2 },
  fact: { fontSize: 12, lineHeight: 16, fontWeight: '600', fontVariant: ['tabular-nums'] },
  numeral: { fontFamily: DISPLAY_ITALIC, fontSize: 15, lineHeight: 22, minWidth: 14 },
  plateTitle: { flex: 1, fontFamily: DISPLAY_BOLD, fontSize: 17, lineHeight: 22 },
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
  wide: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingEnd: 14 },
  wideFigure: { width: '46%', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  wideText: { flex: 1, gap: 8 },
  wideTitleRow: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  wideFlag: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  flagLabel: { fontSize: 11, lineHeight: 14, fontWeight: '700' },
  keyFoot: { gap: 8, marginTop: 4, paddingTop: 10, borderTopWidth: StyleSheet.hairlineWidth },
  keyFacts: { fontSize: 13, lineHeight: 18, fontWeight: '600', letterSpacing: 0.2, fontVariant: ['tabular-nums'] },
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
