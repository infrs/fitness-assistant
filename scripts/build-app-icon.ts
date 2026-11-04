// Builds the app icons, the splash picture and the store icon from one drawing: a figure flexing on an
// open book, in ink on white paper (assets/store/icon-art.webp).
//
// Android launchers cut adaptive icons to a shape of their own choosing (circle, squircle, teardrop,
// rounded square), so the icons have no drawn border. The background layer is the ink colour and the
// foreground is a round plate with the drawing, inside the circle every launcher shows: the colour
// the launcher cuts to its shape is the icon's edge, whatever the shape. The old gold "A" icon is
// kept in assets/store/gold-a/.
//
// Each theme's plate and ink colours come from APP_ICONS in src/appIcons.ts. Light's are the default
// icon's, and app.json's icon and splash background colours must be its ink (this checks).
//
//   npm run app-icon
//
// Writes the default icon: assets/icon.png (iOS, and Android without adaptive icons),
// assets/android-icon-foreground.png, assets/android-icon-monochrome.png (Android 13+ themed icons),
// assets/splash-icon.png, assets/favicon.png and assets/store/play-icon-512.png. For every other
// theme, assets/theme-icons/<id>-foreground.png and <id>.png, the alternate icons that
// expo-alternate-app-icons builds in (app.json lists them; this checks they match). And for every
// theme, assets/theme-icons/<id>-tile.png, the small one on the Themes screen, and <id>-start.png,
// the plate the start screen shows.

import { mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import sharp, { type OverlayOptions } from 'sharp';
import { ROOT } from './lib/paths.ts';

const ART = join(ROOT, 'assets', 'store', 'icon-art.webp');
const ASSETS = join(ROOT, 'assets');
const THEME_ICONS = join(ASSETS, 'theme-icons');

const LAYER = 1024; // an adaptive icon layer is 108dp across
const DP = LAYER / 108;
const PLATE = 34 * DP; // the plate's radius: launchers show at least a 66dp circle, at most 72dp
const FIT = 32.6 * DP; // the farthest ink from the centre: room all round, as the owner set it (2026-11-04)
const SHOWN = Math.round(72 * DP); // what a launcher shows of a layer: the middle 72dp
const SPLASH_PLATE = 0.9; // the plate's share of the splash picture's width, clear of Android 12's circle mask
// The tightest fit leaves the arms against the top of the plate; ease it most of the way back toward the middle.
const PULL = 0.65;
const TILE = 96; // the Themes screen shows icons 28dp across; this is sharp at 3x
const START = 600; // the start screen shows the plate 200dp across, like the splash screen

const CLEAR = { r: 0, g: 0, b: 0, alpha: 0 };

interface IconColors {
  plate: string;
  ink: string;
}

/** Every theme's icon colours, from APP_ICONS in src/appIcons.ts, checked against the themes in src/theme.ts. */
function iconColors(): Record<string, IconColors> {
  const icons: Record<string, IconColors> = Object.fromEntries(
    [...readFileSync(join(ROOT, 'src', 'appIcons.ts'), 'utf8').matchAll(/^\s+(\w+): \{ plate: '(#[0-9a-f]{6})', ink: '(#[0-9a-f]{6})'/gm)].map(
      ([, id, plate, ink]) => [id, { plate, ink }],
    ),
  );
  const themes = [...readFileSync(join(ROOT, 'src', 'theme.ts'), 'utf8').matchAll(/\{ id: '(\w+)', name: '/g)]
    .map((m) => m[1])
    .filter((id) => id !== 'auto');
  const missing = themes.filter((id) => !icons[id]);
  const extra = Object.keys(icons).filter((id) => !themes.includes(id));
  if (missing.length || extra.length) {
    throw new Error(`APP_ICONS and THEMES differ. Missing: ${missing.join(', ') || 'none'}. Not a theme: ${extra.join(', ') || 'none'}.`);
  }
  return icons;
}
const ICONS = iconColors();
const DEFAULT = ICONS.light;

// The phone shows the default icon's background and splash screen before the app has run any code.
const config = JSON.parse(readFileSync(join(ROOT, 'app.json'), 'utf8')).expo;
const splashConfig = config.plugins.find((p: unknown) => Array.isArray(p) && p[0] === 'expo-splash-screen')?.[1];
for (const [where, color] of [
  ['android.adaptiveIcon.backgroundColor', config.android.adaptiveIcon.backgroundColor],
  ["expo-splash-screen's backgroundColor", splashConfig?.backgroundColor],
]) {
  if (String(color).toLowerCase() !== DEFAULT.ink) {
    throw new Error(`app.json's ${where} is ${color}; make it ${DEFAULT.ink}, Light's icon ink in src/appIcons.ts.`);
  }
}

// Every other theme's icon is an alternate one, named in PascalCase, on its ink (src/phoneIcon.ts).
interface AlternateIcon {
  name: string;
  ios: string;
  android: { foregroundImage: string; backgroundColor: string };
}
const alternates: AlternateIcon[] =
  config.plugins.find((p: unknown) => Array.isArray(p) && p[0] === 'expo-alternate-app-icons')?.[1] ?? [];
const wrongAlternates = Object.entries(ICONS)
  .filter(([id]) => id !== 'light')
  .filter(([id, { ink }]) => {
    const icon = alternates.find((a) => a.name === id[0].toUpperCase() + id.slice(1));
    return (
      icon?.ios !== `./assets/theme-icons/${id}.png` ||
      icon.android.foregroundImage !== `./assets/theme-icons/${id}-foreground.png` ||
      icon.android.backgroundColor.toLowerCase() !== ink
    );
  })
  .map(([id]) => id);
if (wrongAlternates.length || alternates.length !== Object.keys(ICONS).length - 1) {
  throw new Error(`app.json's expo-alternate-app-icons list doesn't match APP_ICONS for: ${wrongAlternates.join(', ') || 'its length'}.`);
}

const { data, info } = await sharp(ART).trim({ threshold: 30 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const { width, height } = info;

// How much ink covers each pixel, from the green channel (paper 255, the crimson about 20), so the
// drawing lifts off its paper and can be laid on a plate in any colour.
const coverage = Buffer.alloc(width * height);
const inked: [number, number][] = [];
for (let y = 0; y < height; y++) {
  for (let x = 0; x < width; x++) {
    const p = y * width + x;
    const ink = Math.min(255, Math.max(0, Math.round(((255 - data[p * 4 + 1]) * 255) / 235)));
    coverage[p] = ink;
    if (ink > 128 && x % 2 === 0 && y % 2 === 0) inked.push([x, y]);
  }
}

// Centre the drawing on the plate where its farthest ink is nearest the centre, so it can be as big
// as the plate allows. The drawing is symmetric, so only its height is searched.
const cx = width / 2;
const reach = (cy: number) => inked.reduce((r, [x, y]) => Math.max(r, Math.hypot(x - cx, y - cy)), 0);
let tightest = { cy: height / 2, r: Infinity };
for (let cy = 0; cy <= height; cy += 2) {
  const r = reach(cy);
  if (r < tightest.r) tightest = { cy, r };
}
const cy = tightest.cy + (height / 2 - tightest.cy) * PULL;
const scale = FIT / reach(cy);
const placed = { left: Math.round(LAYER / 2 - cx * scale), top: Math.round(LAYER / 2 - cy * scale) };

const rgb = (color: string) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16));

/** The drawing in one colour ('#rrggbb') on a transparent background, at its size on the plate. */
function drawing(color: string): Promise<Buffer> {
  const [r, g, b] = rgb(color);
  const pixels = Buffer.alloc(width * height * 4);
  for (let p = 0; p < width * height; p++) pixels.set([r, g, b, coverage[p]], p * 4);
  return sharp(pixels, { raw: { width, height, channels: 4 } })
    .resize(Math.round(width * scale), Math.round(height * scale))
    .png()
    .toBuffer();
}

const layer = (background: string | typeof CLEAR, parts: OverlayOptions[]) =>
  sharp({ create: { width: LAYER, height: LAYER, channels: 4, background } }).composite(parts).png().toBuffer();

/** An icon's foreground layer, and the flat icon: what a launcher shows of it on its background. */
async function icon({ plate, ink }: IconColors) {
  const disc = Buffer.from(
    `<svg width="${LAYER}" height="${LAYER}"><circle cx="${LAYER / 2}" cy="${LAYER / 2}" r="${PLATE}" fill="${plate}"/></svg>`,
  );
  const foreground = await layer(CLEAR, [{ input: disc }, { input: await drawing(ink), ...placed }]);
  const shownEdge = Math.round((LAYER - SHOWN) / 2);
  const flat = await sharp(await layer(ink, [{ input: foreground }]))
    .extract({ left: shownEdge, top: shownEdge, width: SHOWN, height: SHOWN })
    .resize(1024, 1024)
    .png()
    .toBuffer();
  return { foreground, flat };
}

/** WCAG contrast between two colours. */
function contrast(a: string, b: string): number {
  const luminance = (color: string) => {
    const [r, g, bl] = rgb(color).map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/** The plate alone, as the splash screen shows it, `size` across. */
function splash(foreground: Buffer, size: number) {
  const side = Math.round((PLATE * 2) / SPLASH_PLATE);
  const edge = Math.round((LAYER - side) / 2);
  return sharp(foreground).extract({ left: edge, top: edge, width: side, height: side }).resize(size, size);
}

// The default icon. iOS rounds its corners itself.
const main = await icon(DEFAULT);
const out = (name: string) => join(ASSETS, name);
await sharp(main.flat).removeAlpha().toFile(out('icon.png'));
await sharp(main.foreground).toFile(out('android-icon-foreground.png'));
await sharp(await layer(CLEAR, [{ input: await drawing('#ffffff'), ...placed }])).toFile(out('android-icon-monochrome.png'));
await splash(main.foreground, 1024).toFile(out('splash-icon.png'));
await sharp(main.flat).resize(48, 48).removeAlpha().toFile(out('favicon.png'));
await sharp(main.flat).resize(512, 512).ensureAlpha().toFile(out(join('store', 'play-icon-512.png')));

// Every theme's icon.
mkdirSync(THEME_ICONS, { recursive: true });
for (const [id, colors] of Object.entries(ICONS)) {
  const { foreground, flat } = id === 'light' ? main : await icon(colors);
  if (id !== 'light') {
    await sharp(foreground).toFile(join(THEME_ICONS, `${id}-foreground.png`));
    await sharp(flat).removeAlpha().toFile(join(THEME_ICONS, `${id}.png`));
  }
  // These two ship inside the app's JavaScript bundle, so they're kept small: two inks and their edges.
  await sharp(flat).resize(TILE, TILE).removeAlpha().png({ palette: true }).toFile(join(THEME_ICONS, `${id}-tile.png`));
  await splash(foreground, START).png({ palette: true }).toFile(join(THEME_ICONS, `${id}-start.png`));
  const ratio = contrast(colors.plate, colors.ink);
  if (ratio < 3) console.warn(`${id}: its ink on its plate is only ${ratio.toFixed(1)}:1; aim for 3:1.`);
}

console.log(`Wrote the default icon, splash picture and store icon, and ${Object.keys(ICONS).length} theme icons.`);
