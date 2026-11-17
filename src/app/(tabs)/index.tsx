import Ionicons from '@expo/vector-icons/Ionicons';
import { router, useFocusEffect, useIsFocused, type Href } from 'expo-router';
import { useCallback, useRef, useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { collectionProgress, freeCardReady, useCollection } from '../../collection';
import { AnatomyFigure } from '../../components/home/AnatomyFigure';
import { EquipmentFigure } from '../../components/home/EquipmentFigure';
import { FoodFigure } from '../../components/home/FoodFigure';
import { JournalFigure } from '../../components/home/JournalFigure';
import { HOME_REST_MS, HomeAwakeContext, useAwakeTimer } from '../../components/home/homeAwake';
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
import { ThemesSheet } from '../../components/home/ThemesSheet';
import { useSettled } from '../../idleQueue';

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
/**
 * The least the plates' words shrink to, on a short screen or with a large text size (a phone set
 * to larger display size has fewer points to share): below it, they'd be hard to read.
 */
const MIN_TEXT_SCALE = 0.82;
/** The themes plate: its words at the usual text size, and the edge and padding round them. */
const WIDE_WORDS = 84;
const WIDE_CHROME = 4 + 14;
/** Below this much height for the page, the name over the plates is set smaller. */
const SHORT_PAGE = 640;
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
  const openThemes = useCallback(() => setThemesOpen(true), []);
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
  // Words grow with the phone's text size, but only as far as the screen has room for while each
  // figure keeps a fair size: on a phone with large text and display size, words at the size asked
  // for left the figures as specks, and still spilled past the screen, so the page scrolled.
  const short = (frameHeight || screen.height) < SHORT_PAGE;
  const gridHeight = (frameHeight || screen.height * 0.8) - (headHeight || 110) - 12 - 12 - GAP * 2;
  const extra = shrink.frame === frameHeight ? shrink.by : 0;
  // What the plates have between them: the grid less its gaps and frames, and any spill seen.
  const plateRoom = gridHeight - 2 - GAP * 2 - extra;
  const minFigure = Math.max(64, Math.round(plateWidth * 0.5));
  const asked = Math.min(Math.max(screen.fontScale || 1, 1), PLATE_TEXT_SCALE);
  // The words' scale that leaves both rows' figures at least minFigure: two captions and the themes plate's words.
  const fits = (plateRoom - 2 * (minFigure + PLATE_CHROME) - WIDE_CHROME) / (2 * CAPTION_HEIGHT + WIDE_WORDS);
  const textScale = Math.max(MIN_TEXT_SCALE, Math.min(asked, fits));
  const captionHeight = Math.ceil(CAPTION_HEIGHT * textScale);
  const wideMin = Math.ceil(WIDE_CHROME + WIDE_WORDS * textScale);
  // The themes plate takes a little more when there's room to spare, never the figures' share.
  const wideRoom = plateRoom - 2 * (minFigure + PLATE_CHROME + captionHeight);
  const wideHeight = Math.round(Math.max(wideMin, Math.min(132 * textScale, gridHeight * 0.2, wideRoom)));
  const rowHeight = (gridHeight - wideHeight - 2 - GAP * 2) / 2;
  const figureHeight = Math.round(Math.min(300, plateWidth * 1.06, Math.max(40, rowHeight - captionHeight - PLATE_CHROME - Math.ceil(extra / 2))));
  const square = Math.min(plateWidth, figureHeight);

  // The pictures move for a while after the screen comes into view or is touched, then rest (see homeAwake.ts).
  const [awake, poke] = useAwakeTimer(HOME_REST_MS);
  const clocks = [
    usePlateClock(3, 0, awake),
    usePlateClock(4, WAVE_MS, awake),
    usePlateClock(8, WAVE_MS * 2, awake),
    usePlateClock(5, WAVE_MS * 3, awake),
    usePlateClock(THEME_FACES.length, WAVE_MS * 4, awake),
  ];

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
    <HomeAwakeContext value={awake}>
    {/* Any touch on the screen sets its pictures moving again. */}
    <View style={{ flex: 1 }} onTouchStart={poke}>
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
          <View onLayout={(event) => event.nativeEvent.layout.height > 0 && setHeadHeight(event.nativeEvent.layout.height)}>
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
                <Text
                  style={[styles.name, short && styles.shortName, { color: palette.text, textAlign: isRTL() ? 'right' : 'left', flexShrink: 1 }]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                >
                  {NAME}
                </Text>
                {badge && <HomeSeal badge={badge} />}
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
                  <Plate key={chapter.numeral} {...chapter} figureHeight={figureHeight} captionHeight={captionHeight} textScale={textScale} />
                ))}
              </View>
            ))}
            <ThemesPlate {...chapters[4]} onOpen={openThemes} clock={clocks[4]} width={pageWidth - 2} height={wideHeight} textScale={textScale} />
          </View>
        </ScrollView>
      </View>
      {languageOpen && <LanguageMenu open guide={tour.running} onClose={() => setLanguageOpen(false)} />}
    </SafeAreaView>
    {/* Themes & badges, sliding up over the plates from their button or their plate. */}
    <ThemesSheet open={themesOpen} onClose={closeThemes} />
    </View>
    </HomeAwakeContext>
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
  textScale,
}: ChapterProps & { figureHeight: number; captionHeight: number; textScale: number }) {
  const palette = usePalette();
  const ink = inkOf(palette, section);
  // The words at the size the page worked out it has room for (see Home), not the phone's own.
  const size = (style: { fontSize: number; lineHeight: number }) => ({ fontSize: style.fontSize * textScale, lineHeight: style.lineHeight * textScale });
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
              <Text style={[styles.numeral, size(styles.numeral), { color: palette.textMuted }]} allowFontScaling={false}>
                {numeral}
              </Text>
              {/* A name too long for a narrow plate gets smaller rather than cut short. */}
              <Text
                style={[styles.plateTitle, size(styles.plateTitle), { color: palette.text }]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.6}
                allowFontScaling={false}
              >
                {title}
              </Text>
            </View>
            {facts.map((fact) => (
              <Text
                key={fact}
                style={[styles.fact, size(styles.fact), { color: ink }]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.7}
                allowFontScaling={false}
              >
                {fact}
              </Text>
            ))}
          </View>
        </>
      )}
    </Pressable>
  );
}

/**
 * The supporter's seal beside the name, sparkling only while Home is the tab in view. On its own,
 * so Home coming and going draws only the seal again, not the whole page.
 */
function HomeSeal({ badge }: { badge: NonNullable<ReturnType<typeof perksOf>['badge']> }) {
  const focused = useIsFocused();
  // Still too until the app has drawn its other tabs out of sight (see whenSettled).
  const settled = useSettled();
  return <SupporterSeal badge={badge} moving={focused && settled} />;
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
  textScale,
}: ChapterProps & { onOpen: () => void; clock: ReturnType<typeof usePlateClock>; width: number; height: number; textScale: number }) {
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
      <ThemeBlock clock={clock} width={width} height={height} numeral={numeral} title={title} facts={facts} flag={flag} textScale={textScale} />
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
  // On a short page the name gives some of its height to the plates.
  shortName: { fontSize: 30, lineHeight: 35 },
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
