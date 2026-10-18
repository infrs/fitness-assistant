import { useColorScheme } from 'react-native';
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

export function isThemeUnlocked(theme: ThemeDef, support: SupportState): boolean {
  return perksOf(support).allThemes || support.videosWatched >= theme.videos;
}

/** The colors a theme shows; Automatic follows the phone. */
export function themeColors(theme: ThemeDef, phoneDark: boolean): Palette {
  return theme.palette ?? (phoneDark ? dark : light);
}

export function usePalette(): Palette {
  const phoneDark = useColorScheme() === 'dark';
  const support = useSupport();
  const theme = THEME_BY_ID[support.themeId] ?? THEME_BY_ID.light;
  return isThemeUnlocked(theme, support) ? themeColors(theme, phoneDark) : light;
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

/** A #rrggbb colour mixed toward black by `amount`, from 0 to 1. */
function darken(hex: string, amount: number): string {
  const mixed = (i: number) =>
    Math.round(parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16) * (1 - amount))
      .toString(16)
      .padStart(2, '0');
  return `#${mixed(0)}${mixed(1)}${mixed(2)}`;
}

/** A #rrggbb colour, darkened until white text on it (or it on white) reads at 4.5:1. */
export function readableOnWhite(color: string): string {
  let readable = color;
  for (let step = 0; step < 12 && 1.05 / (luminance(readable) + 0.05) < 4.5; step++) readable = darken(readable, 0.12);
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
