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
}

/** The default look: white everywhere, black type, and black for anything selected. */
const light: Palette = {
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
    muscle: '#ad3a31',
    muscleMuted: '#c9b9b5',
    bone: '#efe9de',
    skin: '#b4bcc4',
    accent: '#121212',
  },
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
    muscle: '#ad3a31',
    muscleMuted: '#b4a3a6',
    bone: '#efe7d8',
    skin: '#7f9fc7',
    accent: '#ffb000',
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
    muscle: '#a8372f',
    muscleMuted: '#76625e',
    bone: '#d8cfbf',
    skin: '#7fa6cf',
    accent: '#ffbd2e',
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
    muscle: '#ad3a31',
    muscleMuted: '#b3a39a',
    bone: '#efe7d8',
    skin: '#86b096',
    accent: '#ffb000',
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
    muscle: '#b0434a',
    muscleMuted: '#75605f',
    bone: '#d9d0c4',
    skin: '#9a8fd0',
    accent: '#ffd166',
  },
};

const gold: Palette = {
  dark: true,
  background: '#12100b',
  card: '#1c1912',
  cardPressed: '#252117',
  border: '#352f21',
  text: '#f4efe3',
  textMuted: '#ab9f86',
  exercise: '#e3b341',
  exerciseSoft: '#3a3016',
  food: '#8fcf6a',
  foodSoft: '#20301a',
  anatomy: '#8fb4e8',
  onAccent: '#14110a',
  viewer: {
    background: '#16130d',
    muscle: '#a8372f',
    muscleMuted: '#75655a',
    bone: '#e3d6b8',
    skin: '#c9a85a',
    accent: '#7fd6ff',
  },
};

export type ThemeId = 'light' | 'blue' | 'dark' | 'auto' | 'forest' | 'rose' | 'gold';

export interface ThemeDef {
  id: ThemeId;
  name: string;
  /** Rewarded videos it takes to unlock, counted in total. */
  videos: number;
  /** Null for Automatic, which switches between Light and Dark with the phone. */
  palette: Palette | null;
}

/** In unlock order. Gold and Diamond supporters get them all. */
export const THEMES: readonly ThemeDef[] = [
  { id: 'light', name: 'Light', videos: 0, palette: light },
  { id: 'blue', name: 'Blue', videos: 1, palette: blue },
  { id: 'dark', name: 'Dark', videos: 3, palette: dark },
  { id: 'auto', name: 'Automatic', videos: 3, palette: null },
  { id: 'forest', name: 'Forest', videos: 5, palette: forest },
  { id: 'rose', name: 'Rose', videos: 8, palette: rose },
  { id: 'gold', name: 'Gold', videos: 12, palette: gold },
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
