// Builds the Google Play feature graphic in every language the app speaks: one body cut in three,
// its bones, organs and muscles side by side (the home screen's layer pictures, from one camera), on
// a round paper plate like the app icon's, on the atlas crimson. The name is on the left and the home
// screen's tagline, translated, on the right.
//
//   npm run feature-graphic
//
// Writes assets/store/feature-graphic/<language>.png: 1024x500, no transparency, as Play asks. The
// layer pictures come from the Z-Anatomy model, so like them the graphic is CC BY-SA 4.0: credit
// Z-Anatomy in the store listing. Japanese needs a Japanese font from the computer (see JAPANESE_FONTS).

import { existsSync, mkdirSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { ROOT } from './lib/paths.ts';

const OUT = join(ROOT, 'assets', 'store', 'feature-graphic');
const PLATES = join(ROOT, 'assets', 'home-plates');
const I18N = join(ROOT, 'src', 'i18n');
const FONTS = join(ROOT, 'node_modules', '@expo-google-fonts');

const W = 1024;
const H = 500;
const CRIMSON = '#9e1b32';
const PAPER = '#fbf8f1';
const PLATE = 430; // the plate's diameter
const CUTS = [0.39, 0.61]; // where the body is cut, as shares of the pictures' width
const TAGLINE = 'Pick a part of the body to train or feed, or start from a nutrient.';

const TITLE_FONT = { font: 'Old Standard TT Bold 64', fontfile: join(FONTS, 'old-standard-tt', '700Bold', 'OldStandardTT_700Bold.ttf') };
const TAGLINE_FONTS: Record<string, { font: string; fontfile: string }> = {
  latin: { font: 'Old Standard TT Italic 23', fontfile: join(FONTS, 'old-standard-tt', '400Regular_Italic', 'OldStandardTT_400Regular_Italic.ttf') },
  // The app's stand-in for Old Standard in Arabic (src/fonts.ts).
  ar: { font: 'Noto Naskh Arabic SemiBold 23', fontfile: join(FONTS, 'noto-naskh-arabic', '600SemiBold', 'NotoNaskhArabic_600SemiBold.ttf') },
};
// The app sets Japanese in the phone's own sans; this uses the computer's, the first one found.
const JAPANESE_FONTS = [
  { font: 'Yu Gothic Medium 22', fontfile: 'C:\\Windows\\Fonts\\YuGothM.ttc' },
  { font: 'Hiragino Sans W4 22', fontfile: '/System/Library/Fonts/ヒラギノ角ゴシック W4.ttc' },
  { font: 'Noto Sans CJK JP 22', fontfile: '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc' },
];

/** The home screen's tagline in each language, English first. */
function taglines(): [string, string][] {
  const translated = readdirSync(I18N, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && existsSync(join(I18N, entry.name, 'ui.ts')))
    .map((entry): [string, string] => {
      const source = readFileSync(join(I18N, entry.name, 'ui.ts'), 'utf8');
      const quoted = TAGLINE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const value = source.match(new RegExp(`'${quoted}':\\s*'((?:[^'\\\\]|\\\\.)*)'`))?.[1];
      if (!value) throw new Error(`No tagline in ${entry.name}/ui.ts`);
      return [entry.name, value.replace(/\\'/g, "'")];
    });
  return [['en', TAGLINE], ...translated];
}

function taglineFont(language: string) {
  if (language !== 'ja') return TAGLINE_FONTS[language] ?? TAGLINE_FONTS.latin;
  const found = JAPANESE_FONTS.find((f) => existsSync(f.fontfile));
  if (!found) throw new Error(`No Japanese font found; add one to JAPANESE_FONTS (tried ${JAPANESE_FONTS.map((f) => f.fontfile).join(', ')}).`);
  return found;
}

const escape = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;');

function text(content: string, color: string, options: { font: string; fontfile: string; width?: number; align?: 'left' | 'centre' | 'right'; spacing?: number }) {
  return sharp({ text: { text: `<span foreground="${color}">${escape(content)}</span>`, rgba: true, dpi: 72, wrap: 'word', ...options } })
    .png()
    .toBuffer({ resolveWithObject: true });
}

/** The body cut in three: bones on the left, organs in the middle, muscles on the right. */
async function cutBody(): Promise<Buffer> {
  const picture = (name: string) => join(PLATES, `${name}.webp`);
  const { width, height } = await sharp(picture('muscles')).metadata();
  if (!width || !height) throw new Error('Unreadable layer pictures');
  // Bone-coloured bones need a little more tone to read on the paper.
  const bones = await sharp(picture('bones')).linear([0.78, 0.74, 0.68], [0, 0, 0]).png().toBuffer();
  const [cut1, cut2] = CUTS.map((share) => Math.round(width * share));
  const strip = (input: string | Buffer, from: number, to: number) =>
    sharp(input).extract({ left: from, top: 0, width: to - from, height }).png().toBuffer();
  const dashes = Buffer.from(
    `<svg width="${width}" height="${height}"><g stroke="${CRIMSON}" stroke-opacity="0.35" stroke-width="2" stroke-dasharray="6 6">` +
      CUTS.map((share) => `<line x1="${Math.round(width * share)}" y1="40" x2="${Math.round(width * share)}" y2="${height}"/>`).join('') +
      '</g></svg>',
  );
  return sharp({ create: { width, height, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([
      { input: await strip(bones, 0, cut1), left: 0, top: 0 },
      { input: await strip(picture('organs'), cut1, cut2), left: cut1, top: 0 },
      { input: await strip(picture('muscles'), cut2, width), left: cut2, top: 0 },
      { input: dashes, left: 0, top: 0 },
    ])
    .png()
    .toBuffer();
}

/** The paper plate with the body on it, cropped to the plate at the thighs. */
async function plate(): Promise<Buffer> {
  const body = await sharp(await cutBody()).resize({ height: Math.round((PLATE - 24) * 1.02) }).png().toBuffer();
  const { width = 0 } = await sharp(body).metadata();
  const circle = (fill: string, inset: number) =>
    Buffer.from(`<svg width="${PLATE}" height="${PLATE}"><circle cx="${PLATE / 2}" cy="${PLATE / 2}" r="${PLATE / 2 - inset}" fill="${fill}"/></svg>`);
  return sharp(circle(PAPER, 0))
    .composite([
      { input: body, left: Math.round((PLATE - width) / 2), top: Math.round(PLATE * 0.06) },
      { input: circle('#fff', 1), blend: 'dest-in' },
    ])
    .png()
    .toBuffer();
}

// A faint diagonal hatch, like the default look's backdrop, so the crimson isn't flat.
const hatch = Buffer.from(
  `<svg width="${W}" height="${H}"><defs><pattern id="h" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">` +
    `<line x1="0" y1="0" x2="0" y2="14" stroke="#000" stroke-opacity="0.07" stroke-width="2"/></pattern></defs>` +
    `<rect width="${W}" height="${H}" fill="url(#h)"/></svg>`,
);

mkdirSync(OUT, { recursive: true });
const plateImage = await plate();
const plateLeft = Math.round((W - PLATE) / 2);
const side = plateLeft; // the width either side of the plate
const title = await text('Body\nAtlas', '#ffffff', { ...TITLE_FONT, align: 'centre', spacing: -6 });

for (const [language, tagline] of taglines()) {
  // A little wider in Japanese, which breaks between any two characters, so its last line isn't one kana.
  const width = language === 'ja' ? 206 : 196;
  const tag = await text(tagline, '#f6e7ea', { ...taglineFont(language), width, spacing: 8, align: language === 'ar' ? 'right' : 'left' });
  await sharp({ create: { width: W, height: H, channels: 3, background: CRIMSON } })
    .composite([
      { input: hatch },
      { input: plateImage, left: plateLeft, top: Math.round((H - PLATE) / 2) },
      { input: title.data, left: Math.round((side - title.info.width) / 2), top: Math.round((H - title.info.height) / 2) },
      { input: tag.data, left: plateLeft + PLATE + Math.round((side - tag.info.width) / 2), top: Math.round((H - tag.info.height) / 2) },
    ])
    .removeAlpha()
    .png()
    .toFile(join(OUT, `${language}.png`));
}

console.log(`Wrote the feature graphic in ${taglines().length} languages to assets/store/feature-graphic/.`);
