// The app's fonts as @font-face rules for the store pages rendered in Edge, and the font stacks
// each language uses (Arabic in Noto Naskh and IBM Plex Sans Arabic, Japanese in the computer's
// Yu Gothic, everything else in Source Serif 4 and Jost, as in the app).

import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const FONTS = join(ROOT, 'node_modules', '@expo-google-fonts');

export const fileUrl = (path) => pathToFileURL(path).href;

const face = (family, dir, file, weight, style = 'normal') =>
  `@font-face{font-family:'${family}';src:url('${fileUrl(join(FONTS, dir, file))}');font-weight:${weight};font-style:${style};}`;

export const FONT_FACES = [
  face('Source Serif', 'source-serif-4', '400Regular/SourceSerif4_400Regular.ttf', 400),
  // The app's bold titles are the SemiBold (src/fonts.ts), so it stands in for 700 here too.
  face('Source Serif', 'source-serif-4', '600SemiBold/SourceSerif4_600SemiBold.ttf', 700),
  face('Source Serif', 'source-serif-4', '400Regular_Italic/SourceSerif4_400Regular_Italic.ttf', 400, 'italic'),
  face('Jost', 'jost', '400Regular/Jost_400Regular.ttf', 400),
  face('Jost', 'jost', '500Medium/Jost_500Medium.ttf', 500),
  face('Jost', 'jost', '600SemiBold/Jost_600SemiBold.ttf', 600),
  face('Naskh', 'noto-naskh-arabic', '700Bold/NotoNaskhArabic_700Bold.ttf', 700),
  face('Naskh', 'noto-naskh-arabic', '600SemiBold/NotoNaskhArabic_600SemiBold.ttf', 600),
  face('Plex Arabic', 'ibm-plex-sans-arabic', '400Regular/IBMPlexSansArabic_400Regular.ttf', 400),
  face('Plex Arabic', 'ibm-plex-sans-arabic', '500Medium/IBMPlexSansArabic_500Medium.ttf', 500),
].join('\n');

/** Headline and body font stacks for a language. */
export function stacks(lang) {
  if (lang === 'ar') return { head: "'Naskh', serif", body: "'Plex Arabic', sans-serif" };
  if (lang === 'ja') return { head: "'Yu Gothic', 'Meiryo', sans-serif", body: "'Yu Gothic', 'Meiryo', sans-serif" };
  return { head: "'Source Serif', serif", body: "'Jost', sans-serif" };
}

export const C = { crimson: '#9e1b32', green: '#1f6b45', sepia: '#6b4e1f', ink: '#1a1a18', paper: '#fbf8f1', muted: '#5e5d57' };
export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
