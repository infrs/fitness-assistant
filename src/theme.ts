import { useColorScheme } from 'react-native';
import type { ViewerColors } from './components/anatomy/AnatomyViewer';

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
  onAccent: string;
  viewer: ViewerColors;
}

const light: Palette = {
  dark: false,
  background: '#f5f6f8',
  card: '#ffffff',
  cardPressed: '#eef0f3',
  border: '#e2e6ea',
  text: '#14181c',
  textMuted: '#5d6874',
  exercise: '#f0592a',
  exerciseSoft: '#fde9e2',
  food: '#1f9d63',
  foodSoft: '#dff3e9',
  onAccent: '#ffffff',
  viewer: {
    background: '#e9edf1',
    muscle: '#ad3a31',
    muscleMuted: '#b9a19c',
    bone: '#efe7d8',
    skin: '#8fa9c2',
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

export function usePalette(): Palette {
  return useColorScheme() === 'dark' ? dark : light;
}
