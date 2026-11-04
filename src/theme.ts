import { useSyncExternalStore } from 'react';
import { useColorScheme } from 'react-native';
import type { Backdrop } from './backdrops';
import type { ViewerColors } from './components/anatomy/AnatomyViewer';
import { perksOf, useSupport, type SupportState } from './support/store';

export interface Palette {
  dark: boolean;
  background: string;
  card: string;
  cardPressed: string;
  border: string;
  text: string;
  textMuted: string;
  /** Exercise side of the app. */
  exercise: string;
  exerciseSoft: string;
  /** Food side of the app. */
  food: string;
  foodSoft: string;
  /** Bones layer of the 3D body (anatomy only). */
  anatomy: string;
  /** Text and icons on an accent-colored fill. */
  onAccent: string;
  /**
   * What's painted behind every screen: `background` is its one-colour stand-in, for the parts
   * that need one (floating panels, the tab bar, contrast).
   */
  backdrop: Backdrop;
  viewer: ViewerColors;
  /**
   * The header bars and the 3D body's highlights, and the text on them, for a theme whose section
   * colours can't carry white text (Black, where they're white). Left out, see shellColor.
   */
  shell?: { color: string; text: string };
}

/**
 * What's selected on the 3D body: black in the default look and White, white in Black, pink in
 * Sakura, and blue in every other theme, a shade lighter on dark backgrounds so it stands out there.
 */
const SELECT_ON_LIGHT = '#1f6fff';
const SELECT_ON_DARK = '#3d8bff';

/**
 * The default look, an anatomy atlas: white plate paper and ink, with the atlas colour code for
 * the app's three sides (muscle crimson for exercise, green for food, sepia for bones). What's
 * picked on the 3D body stays ink black, like a part inked in on the plate.
 */
const light: Palette = {
  dark: false,
  background: '#ffffff',
  card: '#ffffff',
  cardPressed: '#f2f1ec',
  border: '#e3e1da',
  text: '#1a1a18',
  textMuted: '#5e5d57',
  exercise: '#9e1b32',
  exerciseSoft: '#f6e7ea',
  food: '#1f6b45',
  foodSoft: '#e4f0e9',
  anatomy: '#6b4e1f',
  onAccent: '#ffffff',
  backdrop: { id: 'light', gradient: ['#ffffff', '#fdfbf6', '#f7f2e8'], texture: 'hatch', ink: '#6b4e1f', strength: 0.045 },
  viewer: {
    background: '#ffffff',
    muscle: '#a83a46',
    muscleMuted: '#c9b9b5',
    bone: '#efe9de',
    skin: '#b4bcc4',
    accent: '#121212',
  },
};

/** The look before the atlas: white everywhere, black type, and black for anything selected. */
const white: Palette = {
  dark: false,
  background: '#ffffff',
  card: '#ffffff',
  cardPressed: '#f4f4f2',
  border: '#e8e8e5',
  text: '#0b0b0b',
  textMuted: '#6b6b67',
  exercise: '#0b0b0b',
  exerciseSoft: '#f4f4f2',
  food: '#0b0b0b',
  foodSoft: '#f4f4f2',
  anatomy: '#0b0b0b',
  onAccent: '#ffffff',
  backdrop: { id: 'white', gradient: ['#ffffff', '#f6f6f4'], texture: 'dots', ink: '#0b0b0b', strength: 0.16 },
  viewer: {
    background: '#ffffff',
    muscle: '#a83a46',
    muscleMuted: '#c9b9b5',
    bone: '#efe9de',
    skin: '#b4bcc4',
    accent: '#121212',
  },
};

/** White turned inside out: black everywhere, white type, and white for anything selected, header bars too. */
const black: Palette = {
  dark: true,
  background: '#000000',
  card: '#000000',
  cardPressed: '#161616',
  border: '#2a2a28',
  text: '#f4f4f2',
  textMuted: '#9a9a95',
  exercise: '#f4f4f2',
  exerciseSoft: '#1a1a19',
  food: '#f4f4f2',
  foodSoft: '#1a1a19',
  anatomy: '#f4f4f2',
  onAccent: '#0b0b0b',
  backdrop: { id: 'black', gradient: ['#000000', '#000000', '#080808'], texture: 'grain', ink: '#ffffff', strength: 0.09 },
  viewer: {
    background: '#000000',
    muscle: '#a3384a',
    muscleMuted: '#5f5252',
    // Grey rather than ivory, so a picked bone, in white, stands out from the rest.
    bone: '#8f8a82',
    skin: '#8a929a',
    accent: '#f4f4f2',
  },
  shell: { color: '#f4f4f2', text: '#0b0b0b' },
};

const blue: Palette = {
  dark: false,
  background: '#eaf1fa',
  card: '#ffffff',
  cardPressed: '#dde7f4',
  border: '#cddbec',
  text: '#0f1b2d',
  textMuted: '#53647a',
  exercise: '#2b6be0',
  exerciseSoft: '#dce7fb',
  food: '#0f9a8a',
  foodSoft: '#d5f1ed',
  anatomy: '#7a52d6',
  onAccent: '#ffffff',
  backdrop: {
    id: 'blue',
    gradient: ['#f4f8fe', '#eaf1fa', '#dce7f6'],
    glows: [{ color: '#ffffff', x: 0.15, y: 0, r: 0.6, opacity: 0.7 }],
    texture: 'grid',
    ink: '#2b6be0',
    strength: 0.1,
  },
  viewer: {
    background: '#dfe9f5',
    muscle: '#a83a46',
    muscleMuted: '#b4a3a6',
    bone: '#efe7d8',
    skin: '#7f9fc7',
    accent: SELECT_ON_LIGHT,
  },
};

const dark: Palette = {
  dark: true,
  background: '#0f1215',
  card: '#181c21',
  cardPressed: '#20252b',
  border: '#272d34',
  text: '#eef1f4',
  textMuted: '#9aa4ae',
  exercise: '#ff7448',
  exerciseSoft: '#3a2219',
  food: '#3cc985',
  foodSoft: '#16302a',
  anatomy: '#4f98e3',
  onAccent: '#ffffff',
  backdrop: {
    id: 'dark',
    gradient: ['#181d23', '#0f1215', '#0a0c0f'],
    glows: [{ color: '#ff7448', x: 1, y: 0, r: 0.6, opacity: 0.06 }],
    texture: 'carbon',
    ink: '#ffffff',
    strength: 0.045,
  },
  viewer: {
    background: '#14191e',
    muscle: '#a3384a',
    muscleMuted: '#76625e',
    bone: '#d8cfbf',
    skin: '#7fa6cf',
    accent: SELECT_ON_DARK,
  },
};

const forest: Palette = {
  dark: false,
  background: '#eef4ef',
  card: '#ffffff',
  cardPressed: '#e1ebe3',
  border: '#d2e0d5',
  text: '#132018',
  textMuted: '#55695b',
  exercise: '#cc7322',
  exerciseSoft: '#f8e8d6',
  food: '#2e8b57',
  foodSoft: '#dcefe2',
  anatomy: '#3a78b5',
  onAccent: '#ffffff',
  backdrop: {
    id: 'forest',
    gradient: ['#f5faf5', '#eaf3ec', '#dcebe0'],
    glows: [{ color: '#f6d98b', x: 0.85, y: 0, r: 0.55, opacity: 0.22 }],
    texture: 'contours',
    ink: '#2e8b57',
    strength: 0.11,
  },
  viewer: {
    background: '#e4ede6',
    muscle: '#a83a46',
    muscleMuted: '#b3a39a',
    bone: '#efe7d8',
    skin: '#86b096',
    accent: SELECT_ON_LIGHT,
  },
};

const rose: Palette = {
  dark: true,
  background: '#0f1117',
  card: '#181b24',
  cardPressed: '#20242f',
  border: '#2a2e3a',
  text: '#f1f2f6',
  textMuted: '#9ca1b0',
  exercise: '#f2636e',
  exerciseSoft: '#3a1c22',
  food: '#5cc9a7',
  foodSoft: '#153029',
  anatomy: '#7aa7f0',
  onAccent: '#ffffff',
  backdrop: {
    id: 'rose',
    gradient: ['#1b1220', '#121119', '#0d0f15'],
    glows: [{ color: '#f2636e', x: 0.9, y: 0, r: 0.7, opacity: 0.16 }],
    texture: 'lattice',
    ink: '#f2636e',
    strength: 0.1,
  },
  viewer: {
    background: '#12151c',
    muscle: '#ad4250',
    muscleMuted: '#75605f',
    bone: '#d9d0c4',
    skin: '#9a8fd0',
    accent: SELECT_ON_DARK,
  },
};

const sunset: Palette = {
  dark: false,
  background: '#fff4ec',
  card: '#ffffff',
  cardPressed: '#fbe6d8',
  border: '#f3d9c6',
  text: '#2a1611',
  textMuted: '#7a5d52',
  exercise: '#e8573c',
  exerciseSoft: '#fde0d6',
  food: '#8a4fd8',
  foodSoft: '#ece0fb',
  anatomy: '#d9437a',
  onAccent: '#ffffff',
  backdrop: {
    id: 'sunset',
    gradient: ['#fff8f0', '#ffeee2', '#ffe0d6'],
    glows: [
      { color: '#ffb067', x: 0.5, y: 1.05, r: 0.75, opacity: 0.32 },
      { color: '#e8573c', x: 0.5, y: 1.1, r: 0.35, opacity: 0.12 },
    ],
    texture: 'haze',
    ink: '#e8573c',
    strength: 0.09,
  },
  viewer: {
    background: '#fdebdf',
    muscle: '#a83a46',
    muscleMuted: '#c7aba0',
    bone: '#f2e8da',
    skin: '#e3a07f',
    accent: SELECT_ON_LIGHT,
  },
};

const ocean: Palette = {
  dark: true,
  background: '#071a24',
  card: '#0d2531',
  cardPressed: '#12303e',
  border: '#1b3a49',
  text: '#e8f6fa',
  textMuted: '#8fb0bd',
  exercise: '#22b8cf',
  exerciseSoft: '#0f3a44',
  food: '#4fd1a5',
  foodSoft: '#123a33',
  anatomy: '#8ea6ff',
  onAccent: '#04151d',
  backdrop: {
    id: 'ocean',
    gradient: ['#0d2d3c', '#081d28', '#04111a'],
    glows: [{ color: '#22b8cf', x: 0.1, y: 0, r: 0.7, opacity: 0.16 }],
    texture: 'waves',
    ink: '#6fd3e6',
    strength: 0.08,
  },
  viewer: {
    background: '#0a1f2b',
    muscle: '#ab3e4b',
    muscleMuted: '#6c6a70',
    bone: '#d8d2c4',
    skin: '#5fa8c4',
    accent: SELECT_ON_DARK,
  },
};

/** Cherry-blossom pink everywhere: muscles, nutrients and what's selected on the body. */
const sakura: Palette = {
  dark: false,
  background: '#fff0f6',
  card: '#ffffff',
  cardPressed: '#ffe0ee',
  border: '#fbcfe2',
  text: '#3b1430',
  textMuted: '#93607f',
  exercise: '#ec4899',
  exerciseSoft: '#ffd6ea',
  food: '#ec4899',
  foodSoft: '#ffd6ea',
  anatomy: '#f472b6',
  onAccent: '#ffffff',
  backdrop: {
    id: 'sakura',
    gradient: ['#fff7fa', '#fff0f6', '#ffe4ef'],
    glows: [{ color: '#ffffff', x: 0.2, y: 0, r: 0.6, opacity: 0.8 }],
    texture: 'petals',
    ink: '#ec4899',
    strength: 0.12,
  },
  viewer: {
    background: '#ffe4f0',
    muscle: '#b23a48',
    muscleMuted: '#e0b3c7',
    bone: '#fbf1f4',
    skin: '#f5a3c7',
    accent: '#ff2e93',
  },
};

const mocha: Palette = {
  dark: true,
  background: '#16100c',
  card: '#201812',
  cardPressed: '#2a2018',
  border: '#3a2d22',
  text: '#f5ece3',
  textMuted: '#b09c8a',
  exercise: '#e0975a',
  exerciseSoft: '#3d2818',
  food: '#a8c66c',
  foodSoft: '#283219',
  anatomy: '#c79bd6',
  onAccent: '#1a120c',
  backdrop: {
    id: 'mocha',
    gradient: ['#22180f', '#16100c', '#100a07'],
    glows: [{ color: '#e0975a', x: 0.5, y: 0, r: 0.7, opacity: 0.09 }],
    texture: 'linen',
    ink: '#f5ece3',
    strength: 0.04,
  },
  viewer: {
    background: '#1a130e',
    muscle: '#a3384a',
    muscleMuted: '#74615a',
    bone: '#e3d3bb',
    skin: '#b8875e',
    accent: SELECT_ON_DARK,
  },
};

const aurora: Palette = {
  dark: true,
  background: '#0a0e1a',
  card: '#121828',
  cardPressed: '#1a2134',
  border: '#252e45',
  text: '#eef2ff',
  textMuted: '#98a2c0',
  exercise: '#9d7bff',
  exerciseSoft: '#2a2150',
  food: '#3ee0a0',
  foodSoft: '#123629',
  anatomy: '#5cc8ff',
  onAccent: '#0a0e1a',
  backdrop: {
    id: 'aurora',
    gradient: ['#0e1a2e', '#0b1122', '#0a0e1a'],
    glows: [
      { color: '#3ee0a0', x: 0.15, y: -0.05, r: 0.75, opacity: 0.18 },
      { color: '#9d7bff', x: 0.9, y: 0.05, r: 0.65, opacity: 0.16 },
    ],
    texture: 'stars',
    ink: '#ffffff',
    strength: 0.6,
  },
  viewer: {
    background: '#0c1120',
    muscle: '#b03f4f',
    muscleMuted: '#66607a',
    bone: '#dcd8e8',
    skin: '#6fd8b0',
    accent: SELECT_ON_DARK,
  },
};

/** Pure black, which also saves battery on OLED screens, with neon accents. */
const neon: Palette = {
  dark: true,
  background: '#000000',
  card: '#0b0b10',
  cardPressed: '#15151d',
  border: '#22222e',
  text: '#f5f5ff',
  textMuted: '#9a9ab0',
  exercise: '#ff2bd6',
  exerciseSoft: '#33102c',
  food: '#39ff88',
  foodSoft: '#0d3020',
  anatomy: '#00e5ff',
  onAccent: '#000000',
  backdrop: {
    id: 'neon',
    gradient: ['#000000', '#000000', '#000000'],
    glows: [{ color: '#ff2bd6', x: 0.5, y: 1.1, r: 0.6, opacity: 0.14 }],
    texture: 'circuit',
    ink: '#ff2bd6',
    ink2: '#00e5ff',
    strength: 0.16,
  },
  viewer: {
    background: '#000000',
    muscle: '#c0304a',
    muscleMuted: '#5e4a55',
    bone: '#d9d4e6',
    skin: '#b04de0',
    accent: SELECT_ON_DARK,
  },
};

export type ThemeId =
  | 'light'
  | 'blue'
  | 'dark'
  | 'white'
  | 'auto'
  | 'forest'
  | 'rose'
  | 'sunset'
  | 'ocean'
  | 'sakura'
  | 'neon'
  | 'mocha'
  | 'aurora'
  | 'black';

export interface ThemeDef {
  id: ThemeId;
  name: string;
  /** Rewarded videos it takes to unlock, counted in total. */
  videos: number;
  /** Null for Automatic, which switches between Light and Dark with the phone. */
  palette: Palette | null;
}

/**
 * In unlock order, two videos apart after the first; Automatic comes with Dark, at no extra
 * videos. Gold and Diamond supporters get them all. Someone whose saved theme is no longer here
 * (Gold was) gets Light.
 */
export const THEMES: readonly ThemeDef[] = [
  { id: 'light', name: 'Light', videos: 0, palette: light },
  { id: 'blue', name: 'Blue', videos: 1, palette: blue },
  { id: 'dark', name: 'Dark', videos: 3, palette: dark },
  { id: 'white', name: 'White', videos: 5, palette: white },
  { id: 'auto', name: 'Automatic', videos: 3, palette: null },
  { id: 'forest', name: 'Forest', videos: 7, palette: forest },
  { id: 'rose', name: 'Rose', videos: 9, palette: rose },
  { id: 'sunset', name: 'Sunset', videos: 11, palette: sunset },
  { id: 'ocean', name: 'Ocean', videos: 13, palette: ocean },
  { id: 'sakura', name: 'Sakura', videos: 15, palette: sakura },
  { id: 'neon', name: 'Neon Black', videos: 17, palette: neon },
  { id: 'mocha', name: 'Mocha', videos: 19, palette: mocha },
  { id: 'aurora', name: 'Aurora', videos: 21, palette: aurora },
  { id: 'black', name: 'Black', videos: 23, palette: black },
];

const THEME_BY_ID = Object.fromEntries(THEMES.map((t) => [t.id, t])) as Record<ThemeId, ThemeDef>;

export function themeById(id: ThemeId): ThemeDef | undefined {
  return THEME_BY_ID[id];
}

export function isThemeUnlocked(theme: ThemeDef, support: SupportState): boolean {
  return perksOf(support).allThemes || support.videosWatched >= theme.videos;
}

/** The colors a theme shows; Automatic follows the phone. */
export function themeColors(theme: ThemeDef, phoneDark: boolean): Palette {
  return theme.palette ?? (phoneDark ? dark : light);
}

// --- Mixing themes -------------------------------------------------------------------------
// Every theme has its own background, and its own app icon (see appIcons.ts). The player can
// keep a theme's colours and put them on another theme's background, and pick any theme's icon,
// from the themes they've unlocked.

/** The chosen theme, or Light if it's locked (or gone, as Gold is). */
export function chosenTheme(support: SupportState): ThemeDef {
  const theme = THEME_BY_ID[support.themeId];
  return theme && isThemeUnlocked(theme, support) ? theme : THEME_BY_ID.light;
}

/** The theme whose background is chosen, or null for the theme's own (as for a locked one). */
export function chosenBackground(support: SupportState): ThemeDef | null {
  const theme = support.backgroundId ? THEME_BY_ID[support.backgroundId] : undefined;
  return theme && isThemeUnlocked(theme, support) ? theme : null;
}

/** The colours of a theme on a theme's background, the same or another one. */
export function lookColors(theme: ThemeDef, background: ThemeDef, phoneDark: boolean): Palette {
  return onPaper(themeColors(theme, phoneDark), themeColors(background, phoneDark));
}

/** Each mix made, by its theme's colours and then its background's, so it's made once. */
const mixes = new Map<Palette, Map<Palette, Palette>>();

function onPaper(colors: Palette, paper: Palette): Palette {
  if (colors === paper) return colors;
  let byPaper = mixes.get(colors);
  if (!byPaper) mixes.set(colors, (byPaper = new Map()));
  let mixed = byPaper.get(paper);
  if (!mixed) byPaper.set(paper, (mixed = mix(colors, paper)));
  return mixed;
}

/**
 * A theme's colours on another theme's background. The page and its backdrop, cards, borders and type, and the
 * paler parts of the 3D body, come from the background's theme; the section colours, the body's
 * colours and what's picked on it from the theme. A section colour that would fade into the new
 * page moves toward its type until it reads at 3:1, and grey ones (the ink of White and Black)
 * become its type. The washes behind them are mixed again from the page.
 */
function mix(colors: Palette, paper: Palette): Palette {
  const accent = (color: string) => (isGrey(color) ? paper.text : readableOn(color, paper.background, paper.text));
  const wash = (color: string) => mixHex(paper.background, color, isGrey(color) ? 0.1 : 0.18);
  const exercise = accent(colors.exercise);
  const food = accent(colors.food);
  // Type on a section colour: the theme's own if it still reads there, or white or ink, whichever reads better.
  const reads = (color: string) => Math.min(contrast(color, exercise), contrast(color, food));
  const onAccent =
    reads(colors.onAccent) >= 3 ? colors.onAccent : reads('#ffffff') >= reads('#0b0b0b') ? '#ffffff' : '#0b0b0b';
  const picked = colors.viewer.accent;
  return {
    dark: paper.dark,
    background: paper.background,
    card: paper.card,
    cardPressed: paper.cardPressed,
    border: paper.border,
    text: paper.text,
    textMuted: paper.textMuted,
    exercise,
    exerciseSoft: wash(exercise),
    food,
    foodSoft: wash(food),
    anatomy: accent(colors.anatomy),
    onAccent,
    backdrop: paper.backdrop,
    viewer: {
      background: paper.viewer.background,
      muscle: colors.viewer.muscle,
      muscleMuted: paper.viewer.muscleMuted,
      bone: paper.viewer.bone,
      skin: colors.viewer.skin,
      accent:
        picked === SELECT_ON_LIGHT || picked === SELECT_ON_DARK
          ? paper.dark
            ? SELECT_ON_DARK
            : SELECT_ON_LIGHT
          : isGrey(picked)
            ? paper.text
            : readableOn(picked, paper.viewer.background, paper.text),
    },
    // An ink theme's header bars are its ink, as Black's are, with the page under them on top.
    shell: isGrey(colors.exercise) ? { color: exercise, text: onAccent } : undefined,
  };
}

// --- Trying a theme ------------------------------------------------------------------------
// On Themes & badges any theme, or any theme's background, can be tried, locked or not: the
// whole app takes its colours while that screen shows, and goes back to the chosen ones when
// it's left. Never saved.

interface Tried {
  theme: ThemeId | null;
  background: ThemeId | null;
}

let tried: Tried = { theme: null, background: null };
const tryListeners = new Set<() => void>();

function setTried(next: Tried) {
  if (next.theme === tried.theme && next.background === tried.background) return;
  tried = next;
  for (const listener of tryListeners) listener();
}

/** Shows the app in a theme's colours for now (null goes back to the chosen ones). */
export function tryTheme(id: ThemeId | null) {
  setTried({ ...tried, theme: id });
}

/** Shows the app on a theme's background for now (null goes back to the chosen one). */
export function tryBackground(id: ThemeId | null) {
  setTried({ ...tried, background: id });
}

/** Goes back to the chosen theme and background. */
export function stopTrying() {
  setTried({ theme: null, background: null });
}

/** The theme and the background being tried, either or both null when they're not. */
export function useTried(): { theme: ThemeDef | null; background: ThemeDef | null } {
  const { theme, background } = useSyncExternalStore(
    (listener) => {
      tryListeners.add(listener);
      return () => {
        tryListeners.delete(listener);
      };
    },
    () => tried,
  );
  return { theme: theme ? (THEME_BY_ID[theme] ?? null) : null, background: background ? (THEME_BY_ID[background] ?? null) : null };
}

/** The theme and background showing: the ones being tried, or else the chosen ones. */
export function useLook(): { theme: ThemeDef; background: ThemeDef } {
  const support = useSupport();
  const tried = useTried();
  const theme = tried.theme ?? chosenTheme(support);
  return { theme, background: tried.background ?? chosenBackground(support) ?? theme };
}

export function usePalette(): Palette {
  const phoneDark = useColorScheme() === 'dark';
  const { theme, background } = useLook();
  return lookColors(theme, background, phoneDark);
}

/** The app's parts, each with its colour: the 3D body, then the exercise, food and bone sides. */
export type Section = 'body' | 'exercise' | 'food' | 'anatomy';

/** Text and icons on a section's colour (see shellColor): white, but for a theme with its own shell. */
export function onShell(palette: Palette): string {
  return palette.shell?.text ?? '#ffffff';
}

/** Whether the text on the header bars is light, so the status bar's icons above them should be too. */
export function shellTextIsLight(palette: Palette): boolean {
  return luminance(onShell(palette)) > 0.5;
}

/** Relative luminance of a #rrggbb colour, as WCAG measures contrast. */
function luminance(hex: string): number {
  const channel = (i: number) => {
    const c = parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(0) + 0.7152 * channel(1) + 0.0722 * channel(2);
}

/** The contrast between two #rrggbb colours, as WCAG measures it: 1 (none) to 21. */
function contrast(a: string, b: string): number {
  const [la, lb] = [luminance(a), luminance(b)];
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** A #rrggbb colour mixed toward another by `amount`, from 0 to 1. */
function mixHex(hex: string, toward: string, amount: number): string {
  const channel = (color: string, i: number) => parseInt(color.slice(1 + i * 2, 3 + i * 2), 16);
  const mixed = (i: number) =>
    Math.round(channel(hex, i) + (channel(toward, i) - channel(hex, i)) * amount)
      .toString(16)
      .padStart(2, '0');
  return `#${mixed(0)}${mixed(1)}${mixed(2)}`;
}

/** Whether a #rrggbb colour is a grey, black or white, with next to no hue. */
function isGrey(hex: string): boolean {
  const channels = [0, 1, 2].map((i) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16));
  return Math.max(...channels) - Math.min(...channels) < 20;
}

/** A #rrggbb colour, moved toward `toward` in steps until it reads at 3:1 on `background`. */
function readableOn(color: string, background: string, toward: string): string {
  let readable = color;
  for (let step = 0; step < 10 && contrast(readable, background) < 3; step++) readable = mixHex(readable, toward, 0.15);
  return readable;
}

/** A #rrggbb colour, darkened until white text on it (or it on white) reads at 4.5:1. */
export function readableOnWhite(color: string): string {
  let readable = color;
  for (let step = 0; step < 12 && contrast(readable, '#ffffff') < 4.5; step++) readable = mixHex(readable, '#000000', 0.12);
  return readable;
}

/**
 * A section's colour for the header bars and home blocks that carry white text, like the coloured
 * tabs on an atlas's page edges: its accent, darkened until white reads on it. The 3D body's is
 * the page's ink, or a graphite in the dark themes. A theme with a shell of its own uses that.
 */
export function shellColor(palette: Palette, section: Section): string {
  if (palette.shell) return palette.shell.color;
  return readableOnWhite(section === 'body' ? (palette.dark ? '#2b2f35' : palette.text) : palette[section]);
}

/**
 * The red of a danger level: an upper limit reached on a nutrient's bar. The same in every theme,
 * a shade lighter on dark ones so it reads there, as a warning should look the same everywhere.
 */
export function dangerColor(palette: Palette): string {
  return palette.dark ? '#ff6b6b' : '#c62828';
}
