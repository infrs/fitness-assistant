// Each theme's background, behind every screen: a gradient from the top of the screen to the
// bottom, soft glows in the theme's colours, and a texture of its own, all drawn as one SVG.
// The app draws it with react-native-svg (components/ui/Backdrop.tsx), and the 3D body's web
// view as a CSS background, so this module imports nothing.

/** The textures, one to a theme. */
export type Texture =
  | 'hatch'
  | 'grid'
  | 'carbon'
  | 'dots'
  | 'contours'
  | 'lattice'
  | 'haze'
  | 'waves'
  | 'petals'
  | 'circuit'
  | 'linen'
  | 'stars'
  | 'grain';

/** A soft light: where its middle is (0 to 1, across and down the screen), how far it reaches, how strong it is. */
export interface Glow {
  color: string;
  x: number;
  y: number;
  r: number;
  opacity: number;
}

export interface Backdrop {
  /** Names the SVG's parts, which on the web share one page with every other backdrop showing. */
  id: string;
  /** Colours from the top of the screen to the bottom, evenly spaced. */
  gradient: readonly string[];
  glows?: readonly Glow[];
  texture: Texture;
  /** The texture's colour, and how strongly it shows, from 0 to 1: faintly, so text reads over it. */
  ink: string;
  strength: number;
  /** A second colour, for the textures with one (the lights on Neon's circuit). */
  ink2?: string;
}

/** Fixed scattered points in a square, the same each time, for stars and grain. */
function scatter(count: number, size: number, seed: number): [x: number, y: number, size: number][] {
  let state = seed;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
  return Array.from({ length: count }, () => [+(next() * size).toFixed(1), +(next() * size).toFixed(1), next()]);
}

/** A five-petal blossom, petals drawn around its middle. */
function blossom(x: number, y: number, scale: number, turn: number): string {
  const petals = [0, 72, 144, 216, 288]
    .map((angle) => `<ellipse cx="0" cy="-3.3" rx="2.1" ry="3.3" transform="rotate(${angle})"/>`)
    .join('');
  return `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">${petals}</g>`;
}

/** Each texture's repeating tile: its size and what's drawn in it, in `ink` (and `ink2`). */
const TILES: Record<Texture, (ink: string, ink2: string) => { width: number; height: number; body: string }> = {
  // Light: the fine diagonal hatching of an engraved atlas plate.
  hatch: (ink) => ({
    width: 10,
    height: 10,
    body: `<path d="M-2.5 2.5L2.5-2.5M0 10L10 0M7.5 12.5L12.5 7.5" stroke="${ink}" stroke-width="0.6"/>`,
  }),
  // Blue: blueprint paper, a fine grid inside a bolder one.
  grid: (ink) => ({
    width: 96,
    height: 96,
    body:
      `<path d="M24 0V96M48 0V96M72 0V96M0 24H96M0 48H96M0 72H96" stroke="${ink}" stroke-width="0.5" opacity="0.5"/>` +
      `<path d="M0 0.5H96M0.5 0V96" stroke="${ink}" stroke-width="1"/>`,
  }),
  // Dark: a woven carbon weave.
  carbon: (ink) => ({
    width: 6,
    height: 6,
    body:
      `<rect width="3" height="3" fill="${ink}"/><rect x="3" y="3" width="3" height="3" fill="${ink}"/>` +
      `<rect x="3" width="3" height="3" fill="${ink}" opacity="0.35"/>`,
  }),
  // White: a dotted notebook page.
  dots: (ink) => ({ width: 16, height: 16, body: `<circle cx="8" cy="8" r="1" fill="${ink}"/>` }),
  // Forest: the contour lines of a map.
  contours: (ink) => ({
    width: 120,
    height: 40,
    body:
      `<path d="M0 10C20 2 40 2 60 10S100 18 120 10M0 30C20 38 40 38 60 30S100 22 120 30" ` +
      `fill="none" stroke="${ink}" stroke-width="0.8"/>`,
  }),
  // Rose: a velvet diamond lattice.
  lattice: (ink) => ({
    width: 24,
    height: 24,
    body: `<path d="M12 0L24 12L12 24L0 12Z" fill="none" stroke="${ink}" stroke-width="0.6"/><circle cx="12" cy="12" r="1.2" fill="${ink}"/>`,
  }),
  // Sunset: the long level lines of an evening haze.
  haze: (ink) => ({
    width: 60,
    height: 9,
    body: `<path d="M0 0.5H60" stroke="${ink}" stroke-width="0.6"/><path d="M8 5H38" stroke="${ink}" stroke-width="0.5" opacity="0.5"/>`,
  }),
  // Ocean: rows of waves, every other row a half wave along.
  waves: (ink) => ({
    width: 40,
    height: 28,
    body: `<path d="M0 7Q10 1 20 7T40 7M-20 21Q-10 15 0 21T20 21T40 21T60 21" fill="none" stroke="${ink}" stroke-width="0.8"/>`,
  }),
  // Sakura: scattered blossoms and fallen petals.
  petals: (ink) => ({
    width: 84,
    height: 84,
    body:
      `<g fill="${ink}">${blossom(20, 22, 1.1, 0)}${blossom(60, 58, 0.8, 24)}` +
      `<ellipse cx="62" cy="16" rx="2" ry="3.4" transform="rotate(38 62 16)"/>` +
      `<ellipse cx="18" cy="66" rx="1.8" ry="3.1" transform="rotate(-24 18 66)"/>` +
      `<ellipse cx="44" cy="40" rx="1.5" ry="2.6" transform="rotate(70 44 40)"/></g>`,
  }),
  // Neon Black: a circuit grid with a light at each crossing.
  circuit: (ink, ink2) => ({
    width: 40,
    height: 40,
    body: `<path d="M0 20H40M20 0V40" stroke="${ink}" stroke-width="0.8" opacity="0.6"/><circle cx="20" cy="20" r="1.3" fill="${ink2}"/>`,
  }),
  // Mocha: woven linen.
  linen: (ink) => ({
    width: 4,
    height: 4,
    body: `<path d="M0 0.5H4" stroke="${ink}" stroke-width="0.5"/><path d="M0.5 0V4" stroke="${ink}" stroke-width="0.5" opacity="0.6"/>`,
  }),
  // Aurora: a night sky of stars, some bright, most faint.
  stars: (ink) => ({
    width: 150,
    height: 150,
    body: scatter(16, 150, 7)
      .map(([x, y, s]) => `<circle cx="${x}" cy="${y}" r="${(0.4 + s * 0.9).toFixed(2)}" fill="${ink}" opacity="${(0.3 + s * 0.7).toFixed(2)}"/>`)
      .join(''),
  }),
  // Black: the faint grain of film.
  grain: (ink) => ({
    width: 64,
    height: 64,
    body: scatter(28, 64, 3)
      .map(([x, y, s]) => `<circle cx="${x}" cy="${y}" r="${(0.35 + s * 0.35).toFixed(2)}" fill="${ink}"/>`)
      .join(''),
  }),
};

const svgs = new Map<Backdrop, Map<number, string>>();

/**
 * A backdrop as SVG markup that fills whatever it's drawn in, its texture at `scale` (smaller for a
 * miniature of a screen, like the theme cards on the home screen).
 */
export function backdropSvg(backdrop: Backdrop, scale = 1): string {
  const bySize = svgs.get(backdrop) ?? new Map<number, string>();
  svgs.set(backdrop, bySize);
  const made = bySize.get(scale);
  if (made) return made;
  const { gradient, glows = [], texture, ink, ink2 = ink, strength } = backdrop;
  // A scaled copy has parts of its own, since the web shares one page between them.
  const id = scale === 1 ? backdrop.id : `${backdrop.id}-x${Math.round(scale * 1000)}`;
  const tile = TILES[texture](ink, ink2);
  const stops = gradient
    .map((color, i) => `<stop offset="${gradient.length > 1 ? i / (gradient.length - 1) : 0}" stop-color="${color}"/>`)
    .join('');
  const glowDefs = glows
    .map(
      (glow, i) =>
        `<radialGradient id="bd-${id}-glow${i}" cx="${glow.x}" cy="${glow.y}" r="${glow.r}">` +
        `<stop offset="0" stop-color="${glow.color}" stop-opacity="${glow.opacity}"/>` +
        `<stop offset="1" stop-color="${glow.color}" stop-opacity="0"/></radialGradient>`,
    )
    .join('');
  const glowRects = glows.map((_, i) => `<rect width="100%" height="100%" fill="url(#bd-${id}-glow${i})"/>`).join('');
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">` +
    `<defs><linearGradient id="bd-${id}-paper" x1="0" y1="0" x2="0" y2="1">${stops}</linearGradient>${glowDefs}` +
    `<pattern id="bd-${id}-texture" width="${tile.width}" height="${tile.height}" patternUnits="userSpaceOnUse"` +
    `${scale === 1 ? '' : ` patternTransform="scale(${scale})"`}>${tile.body}</pattern></defs>` +
    `<rect width="100%" height="100%" fill="url(#bd-${id}-paper)"/>${glowRects}` +
    `<rect width="100%" height="100%" fill="url(#bd-${id}-texture)" opacity="${strength}"/></svg>`;
  bySize.set(scale, svg);
  return svg;
}

const css = new Map<Backdrop, string>();

/** A backdrop as a CSS background, for the 3D body's web view. */
export function backdropCss(backdrop: Backdrop): string {
  let made = css.get(backdrop);
  if (!made) {
    made = `url("data:image/svg+xml,${encodeURIComponent(backdropSvg(backdrop))}") 0 0 / 100% 100% no-repeat, ${backdrop.gradient[0]}`;
    css.set(backdrop, made);
  }
  return made;
}
