// Materials for the 3D body's muscles and bones. The model has no textures of its own, so the
// surface detail comes from what the build baked into each vertex (see scripts/build-anatomy.ts):
// fibres along the direction each muscle runs, paler tendons and aponeuroses, and darker creases
// where parts crowd together (ambient occlusion). Light also wraps a little way around the
// shadowed side, as it does in skin and muscle, which looks softer and less like plastic.
//
// The fibres are read from a small block of noise made once as the body loads (createFibreMap),
// not worked out for every pixel: one read of it gives a layer of fibre bundles with the fibres
// inside them, the grooves between them, and the slopes that catch the light. Working the same
// out in the shader took most of the time a muscle took to draw, so slower phones ended up with
// smooth muscles; read from the map it's a small part of it, and the map's smaller copies
// (mipmaps) fade the fibres out by themselves once they're thinner than a pixel.
//
// They're laid along each muscle by where the build says each vertex is around it (`_ring`, see
// scripts/lib/fibres.ts), so a fibre stays whole over a rounded muscle, and they draw together
// toward the tendons. Read straight out of space they were cut short wherever the surface turned
// away from the muscle's axis.
//
// Plain three.js on top of MeshStandardMaterial; imported by the DOM component only.

import * as THREE from 'three';
import { MAX_GIRTH } from './parts';

export type TissueKind = 'muscle' | 'bone' | 'plain';

/**
 * How many layers of fibres the muscles are drawn with, from 3 (the thick bundles seen from across
 * the room, the fibres in them, and the finest streaks seen close up) down to 0 (smooth muscle,
 * still with its tendons and creases). Each is one read of the fibre map; slower devices draw fewer.
 */
export type FibreDetail = 0 | 1 | 2 | 3;

/** Per-material values the look changes without recompiling. */
export interface TissueUniforms {
  tendonColor: { value: THREE.Color };
  /** How much the tendon film shows, 0 to 1 (0 on a selected muscle, which is all accent). */
  tendonMix: { value: number };
  /** How strongly the fibres show, 0 to 1. */
  fibreStrength: { value: number };
  /** How much the baked ambient occlusion darkens creases, 0 to 1. */
  occlusionStrength: { value: number };
  /** The fibre pattern (createFibreMap); muscles only. */
  fibreMap?: { value: THREE.Data3DTexture };
}

const VERTEX_PARS = /* glsl */ `
#ifdef USE_SHADE
  attribute vec4 _shade;
  varying vec3 vShade;
#endif
#ifdef USE_FIBRE
  attribute vec4 _fibre;
  attribute vec2 _ring;
  varying vec3 vFibre;
  varying vec2 vRing;
  varying vec3 vBodyPosition;
#endif
`;

const VERTEX_MAIN = /* glsl */ `
#ifdef USE_SHADE
  vShade = _shade.xyz;
#endif
#ifdef USE_FIBRE
  vBodyPosition = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
  vFibre = mat3( modelMatrix ) * _fibre.xyz;
  vRing = _ring;
#endif
`;

const FRAGMENT_PARS = /* glsl */ `
#ifdef USE_SHADE
  varying vec3 vShade;
  uniform float occlusionStrength;
#endif
#ifdef USE_FIBRE
  varying vec3 vFibre;
  varying vec2 vRing;
  varying vec3 vBodyPosition;
  uniform vec3 tendonColor;
  uniform float tendonMix;
  uniform float fibreStrength;
  uniform highp sampler3D fibreMap;

  // One layer of fibres, read from the map at a place in it (in the map's cells), given how that
  // place changes from one pixel to the next across the screen and up it. Returns the height
  // about its average (x: about -1 down in the grooves between bundles, up to 0.4 on top of
  // them) and how the height changes across the screen and up it (yz). Where the streaks are
  // thinner than a pixel the map's smaller copies are read, which even out to nothing, so they
  // fade away instead of flickering.
  vec3 fibreLayer( vec3 place, vec3 placeAcross, vec3 placeUp ) {
    vec4 texel = texture( fibreMap, place * FIBRE_MAP_SCALE );
    vec3 slope = ( texel.xyz * 2.0 - 1.0 ) * FIBRE_MAP_SLOPE;
    return vec3( ( texel.w - 0.5 ) * FIBRE_MAP_HEIGHT, dot( slope, placeAcross ), dot( slope, placeUp ) );
  }
#endif
`;

// After the base colour is known: the grooves between fibres are darker and a deeper red, the
// tops of the bundles a touch paler.
const FRAGMENT_COLOR = /* glsl */ `
#ifdef USE_FIBRE
  float tendon = vShade.y;
  // Where this pixel is on its muscle, in meters: around it, as a point on a circle as long as
  // the muscle's girth (so the pattern meets itself going round), and along it.
  float girth = vShade.z * vShade.z * FIBRE_MAX_GIRTH;
  vec3 place = vec3( normalize( vRing ) * ( girth * 0.159155 ), dot( vBodyPosition, normalize( vFibre ) ) );
  vec3 placeAcross = dFdx( place );
  vec3 placeUp = dFdy( place );
  // Bundles a few millimeters wide (what shows from across the room), the fibres in them, and the
  // finest streaks seen close up: how many cross a meter, and how slowly they change along it.
  // With less detail (FIBRE_DETAIL), the finest go first.
  vec3 fascicles = vec3( 0.0 );
  vec3 bundles = vec3( 0.0 );
  vec3 fine = vec3( 0.0 );
  #if FIBRE_DETAIL >= 1
    vec3 fascicleScale = vec3( 115.0, 115.0, 3.5 );
    fascicles = fibreLayer( place * fascicleScale, placeAcross * fascicleScale, placeUp * fascicleScale );
  #endif
  #if FIBRE_DETAIL >= 2
    vec3 bundleScale = vec3( 400.0, 400.0, 10.0 );
    bundles = fibreLayer( place * bundleScale + 2.7, placeAcross * bundleScale, placeUp * bundleScale );
  #endif
  #if FIBRE_DETAIL >= 3
    vec3 fineScale = vec3( 1400.0, 1400.0, 32.0 );
    fine = fibreLayer( place * fineScale + 5.3, placeAcross * fineScale, placeUp * fineScale );
  #endif
  // Tendons are smoother than muscle: the same grooves, less deep.
  float relief = fibreStrength * mix( 1.0, 0.45, tendon );
  float fibreHeight = ( fascicles.x * 0.5 + bundles.x * 0.34 + fine.x * 0.2 ) * relief;
  // How the surface's height changes from pixel to pixel, in meters: the bundles stand up to a
  // millimeter proud, the fibres less.
  vec2 fibreBump = ( fascicles.yz * 0.0011 + bundles.yz * 0.0003 + fine.yz * 0.00008 ) * relief;
  diffuseColor.rgb *= ( 1.0 + fibreHeight * 0.62 ) * mix( vec3( 1.0 ), vec3( 1.0, 0.88, 0.86 ), saturate( - fibreHeight ) );
#endif
`;

// Tilts the normal by the fibres' slopes: from how the height changes from pixel to pixel, and how
// the surface itself does, which gives the slope without knowing which way the surface runs
// (Mikkelsen's bump mapping for surfaces that aren't unwrapped). Then lays the tendons over the muscle: a tendon or aponeurosis is a thin, pearly film, so
// the muscle's red shows through where you look straight at it, and it turns paler and
// glossier toward its edges, where you look through more of it. Every muscle has a trace of
// the same film (its sheath) at grazing angles, which ties muscle and tendon together.
const FRAGMENT_NORMAL = /* glsl */ `
#ifdef USE_FIBRE
  {
    vec3 surfaceAcross = - dFdx( vViewPosition );
    vec3 surfaceUp = - dFdy( vViewPosition );
    vec3 tiltAcross = cross( surfaceUp, normal );
    vec3 tiltUp = cross( normal, surfaceAcross );
    float facing = dot( surfaceAcross, tiltAcross ) * faceDirection;
    normal = normalize( abs( facing ) * normal - sign( facing ) * ( fibreBump.x * tiltAcross + fibreBump.y * tiltUp ) );
    float edge = 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) );
    float film = ( tendon * mix( 0.42, 0.8, edge * edge ) + ( 1.0 - tendon ) * 0.14 * edge * edge * edge ) * tendonMix;
    diffuseColor.rgb = mix( diffuseColor.rgb, tendonColor, film );
    roughnessFactor = mix( roughnessFactor, 0.34, tendon * tendonMix );
    // Wet on top of the bundles, dull down in the grooves.
    roughnessFactor = clamp( roughnessFactor - fibreHeight * 0.16, 0.2, 1.0 );
  }
#endif
`;

// Creases between parts get less of the ambient light and a little less of the direct light.
// Bones only get a little of it: deep hollows like the eye sockets turn grim when they go dark.
const FRAGMENT_OCCLUSION = /* glsl */ `
#ifdef USE_SHADE
  {
    float open = mix( 1.0, smoothstep( 0.05, 0.95, vShade.x ), occlusionStrength );
    reflectedLight.indirectDiffuse *= open;
    reflectedLight.indirectSpecular *= open;
    reflectedLight.directDiffuse *= mix( 0.35, 1.0, open );
    reflectedLight.directSpecular *= mix( 0.2, 1.0, open );
  }
#endif
`;

/** Texels along each side of the fibre map. */
const MAP_SIZE = 64;
/**
 * Cells of noise along each side of the map, after which it repeats. Few, so a groove is several
 * texels wide: narrower ones broke into beads close up, as they drifted from texel to texel.
 */
const MAP_CELLS = 4;
/** The steepest slope the map holds, in heights per cell. */
const MAP_SLOPE = 8;
/** How much of a byte's range a height of 1 takes, so the average height sits at the middle of it. */
const MAP_HEIGHT = 0.7;
/** How wide the grooves between bundles are, in the noise's own values (it runs from about -0.7 to 0.7). */
const GROOVE = 0.15;
/** How much the fibres along a bundle ripple its top. */
const RIPPLE = 0.28;

/** Noise that repeats every `period` cells: its value at a point, and how fast it changes along x, y and z. */
function tilingNoise(period: number, seed: number): (x: number, y: number, z: number, out: Float32Array) => void {
  // A direction at each corner of the cells, from a small generator with a fixed seed, so the
  // fibres are the same every time.
  let state = seed >>> 0;
  const random = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const corners = new Float32Array(period * period * period * 3);
  for (let i = 0; i < corners.length; i += 3) {
    const z = random() * 2 - 1;
    const angle = random() * Math.PI * 2;
    const r = Math.sqrt(1 - z * z);
    corners[i] = r * Math.cos(angle);
    corners[i + 1] = r * Math.sin(angle);
    corners[i + 2] = z;
  }
  const fade = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const fadeSlope = (t: number) => 30 * t * t * (t * (t - 2) + 1);
  const dots = new Float32Array(8);
  return (x, y, z, out) => {
    const ix = Math.floor(x);
    const iy = Math.floor(y);
    const iz = Math.floor(z);
    const fx = x - ix;
    const fy = y - iy;
    const fz = z - iz;
    const ux = fade(fx);
    const uy = fade(fy);
    const uz = fade(fz);
    let gx = 0;
    let gy = 0;
    let gz = 0;
    for (let c = 0; c < 8; c++) {
      const cx = c & 1;
      const cy = (c >> 1) & 1;
      const cz = c >> 2;
      const at = ((((iz + cz) % period) * period + ((iy + cy) % period)) * period + ((ix + cx) % period)) * 3;
      const weight = (cx ? ux : 1 - ux) * (cy ? uy : 1 - uy) * (cz ? uz : 1 - uz);
      dots[c] = corners[at] * (fx - cx) + corners[at + 1] * (fy - cy) + corners[at + 2] * (fz - cz);
      gx += corners[at] * weight;
      gy += corners[at + 1] * weight;
      gz += corners[at + 2] * weight;
    }
    // The corners' values blended along x, then y, then z, and the same blend's slopes.
    const x00 = dots[0] + (dots[1] - dots[0]) * ux;
    const x10 = dots[2] + (dots[3] - dots[2]) * ux;
    const x01 = dots[4] + (dots[5] - dots[4]) * ux;
    const x11 = dots[6] + (dots[7] - dots[6]) * ux;
    const y0 = x00 + (x10 - x00) * uy;
    const y1 = x01 + (x11 - x01) * uy;
    out[0] = y0 + (y1 - y0) * uz;
    const dx0 = dots[1] - dots[0] + (dots[3] - dots[2] - dots[1] + dots[0]) * uy;
    const dx1 = dots[5] - dots[4] + (dots[7] - dots[6] - dots[5] + dots[4]) * uy;
    out[1] = gx + fadeSlope(fx) * (dx0 + (dx1 - dx0) * uz);
    out[2] = gy + fadeSlope(fy) * (x10 - x00 + (x11 - x01 - x10 + x00) * uz);
    out[3] = gz + fadeSlope(fz) * (y1 - y0);
  };
}

/** The map's bytes, made once and kept: every body on the page reads the same pattern. */
let mapData: Uint8Array<ArrayBuffer> | null = null;

/**
 * The fibre pattern, as a block of noise that repeats in every direction: in each texel, the
 * height of the muscle's surface there (alpha) and which way it slopes (red, green, blue). The
 * shader reads it stretched along the fibres (see fibreLayer). The height is bundles with thin
 * grooves between them, where the noise crosses zero, and finer fibres rippling the bundles'
 * tops, from the same kind of noise at twice the scale.
 */
export function createFibreMap(): THREE.Data3DTexture {
  if (!mapData) {
    const size = MAP_SIZE;
    const bundle = tilingNoise(MAP_CELLS, 7);
    const fibre = tilingNoise(MAP_CELLS * 2, 19);
    const heights = new Float32Array(size ** 3);
    const slopes = new Float32Array(size ** 3 * 3);
    const a = new Float32Array(4);
    const b = new Float32Array(4);
    const step = MAP_CELLS / size;
    let total = 0;
    let i = 0;
    for (let z = 0; z < size; z++) {
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++, i++) {
          // In cells, at the middle of the texel.
          const px = (x + 0.5) * step;
          const py = (y + 0.5) * step;
          const pz = (z + 0.5) * step;
          bundle(px, py, pz, a);
          fibre(px * 2, py * 2, pz * 2, b);
          // 0 down in a groove, 1 on a bundle, with a rounded shoulder between.
          const g = Math.min(1, Math.abs(a[0]) / GROOVE);
          const top = g * g * (3 - 2 * g);
          const topSlope = ((6 * g * (1 - g)) / GROOVE) * Math.sign(a[0]);
          // The fibres ripple the tops of the bundles; a groove is a groove whatever runs along it.
          const ripple = 1 - RIPPLE + RIPPLE * (0.5 + b[0]);
          heights[i] = top * ripple;
          total += heights[i];
          for (let k = 0; k < 3; k++) slopes[i * 3 + k] = topSlope * a[k + 1] * ripple + top * RIPPLE * 2 * b[k + 1];
        }
      }
    }
    const average = total / heights.length;
    const byte = (value: number) => Math.round(Math.min(1, Math.max(0, value)) * 255);
    mapData = new Uint8Array(size ** 3 * 4);
    for (let t = 0; t < heights.length; t++) {
      for (let k = 0; k < 3; k++) mapData[t * 4 + k] = byte(0.5 + (slopes[t * 3 + k] / MAP_SLOPE) * 0.5);
      mapData[t * 4 + 3] = byte(0.5 + (heights[t] - average) * MAP_HEIGHT);
    }
  }
  const map = new THREE.Data3DTexture(mapData, MAP_SIZE, MAP_SIZE, MAP_SIZE);
  map.wrapS = map.wrapT = map.wrapR = THREE.RepeatWrapping;
  map.magFilter = THREE.LinearFilter;
  map.minFilter = THREE.LinearMipmapLinearFilter;
  map.generateMipmaps = true;
  map.needsUpdate = true;
  return map;
}

/** How far light wraps past the edge of the lit side (0 = plain Lambert). */
const WRAP = 0.4;

/**
 * Direct light for tissue: wrapped past the edge of the lit side, and a touch warmer there,
 * like light scattering through skin and muscle. Falls back to three.js's own lighting if its
 * shader code ever changes shape.
 */
const DIFFUSE_LINE = 'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );';
const LIGHTS_PARS = THREE.ShaderChunk.lights_physical_pars_fragment.includes(DIFFUSE_LINE)
  ? THREE.ShaderChunk.lights_physical_pars_fragment.replace(
      DIFFUSE_LINE,
      /* glsl */ `
      #ifdef TISSUE_LIGHT
        float wrapped = saturate( ( dot( geometryNormal, directLight.direction ) + ${WRAP.toFixed(2)} ) / ${(1 + WRAP).toFixed(2)} );
        vec3 scatter = mix( vec3( 1.0 ), vec3( 1.0, 0.72, 0.66 ), saturate( ( wrapped - dotNL ) * 3.0 ) );
        reflectedLight.directDiffuse += wrapped * scatter * directLight.color * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
      #else
        ${DIFFUSE_LINE}
      #endif
      `,
    )
  : THREE.ShaderChunk.lights_physical_pars_fragment;

function inject(source: string, anchor: string, code: string, where: 'before' | 'after' = 'after'): string {
  const include = `#include <${anchor}>`;
  if (!source.includes(include)) return source;
  return source.replace(include, where === 'after' ? `${include}\n${code}` : `${code}\n${include}`);
}

/**
 * A standard material for one part of the body. Muscles get fibres (given the fibre map), tendons
 * and occlusion when their geometry carries the baked values, bones get occlusion, and everything
 * else stays plain.
 */
export function createTissueMaterial(
  kind: TissueKind,
  geometry: THREE.BufferGeometry,
  fibreMap: THREE.Data3DTexture | null = null,
): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    roughness: kind === 'muscle' ? 0.52 : kind === 'bone' ? 0.6 : 0.5,
    metalness: 0,
    envMapIntensity: kind === 'plain' ? 0.3 : 0.4,
    side: THREE.DoubleSide,
    // A see-through part with both sides showing is drawn in one go. Left to itself three.js draws
    // it twice, the back then the front, and looks up its shader again each time, on every frame:
    // with an organ picked nearly every part is see-through, and that was most of what a frame
    // took. Both sides are the same colour, so which is drawn first makes no difference to see.
    forceSinglePass: true,
  });
  if (kind === 'plain') return material;

  const fibres = kind === 'muscle' && fibreMap !== null && geometry.hasAttribute('_fibre') && geometry.hasAttribute('_ring');
  const shade = geometry.hasAttribute('_shade');
  const uniforms: TissueUniforms = {
    tendonColor: { value: new THREE.Color() },
    tendonMix: { value: 1 },
    fibreStrength: { value: 1 },
    occlusionStrength: { value: kind === 'bone' ? 0.3 : 1 },
    ...(fibres && { fibreMap: { value: fibreMap } }),
  };
  material.userData.tissue = uniforms;
  material.defines = {
    ...(fibres && {
      USE_FIBRE: '',
      FIBRE_DETAIL: 3,
      FIBRE_MAP_SCALE: (1 / MAP_CELLS).toFixed(6),
      FIBRE_MAP_SLOPE: MAP_SLOPE.toFixed(1),
      FIBRE_MAP_HEIGHT: (1 / MAP_HEIGHT).toFixed(6),
      FIBRE_MAX_GIRTH: MAX_GIRTH.toFixed(3),
    }),
    ...(shade && { USE_SHADE: '' }),
    TISSUE_LIGHT: '',
  };
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = inject(shader.vertexShader, 'common', VERTEX_PARS);
    shader.vertexShader = inject(shader.vertexShader, 'worldpos_vertex', VERTEX_MAIN);
    let fragment = inject(shader.fragmentShader, 'common', FRAGMENT_PARS);
    fragment = fragment.replace('#include <lights_physical_pars_fragment>', LIGHTS_PARS);
    fragment = inject(fragment, 'color_fragment', FRAGMENT_COLOR);
    fragment = inject(fragment, 'normal_fragment_maps', FRAGMENT_NORMAL);
    fragment = inject(fragment, 'aomap_fragment', FRAGMENT_OCCLUSION);
    shader.fragmentShader = fragment;
  };
  // One shader program for every muscle (and one for every bone), whatever their colours.
  material.customProgramCacheKey = () =>
    `tissue-${kind}-${material.defines?.USE_FIBRE !== undefined}-${shade}-${material.defines?.FIBRE_DETAIL ?? ''}`;
  return material;
}

/** Draws a muscle's fibres with this many layers; anything else is left as it is. */
export function setFibreDetail(material: THREE.Material, detail: FibreDetail) {
  const defines = (material as THREE.MeshStandardMaterial).defines;
  if (defines?.FIBRE_DETAIL === undefined || defines.FIBRE_DETAIL === detail) return;
  defines.FIBRE_DETAIL = detail;
  material.needsUpdate = true;
}

/**
 * Takes the fibres off a muscle altogether, leaving its tendons and creases: for a phone whose
 * graphics chip won't build the fibres' shader, where the muscles would otherwise not draw at all.
 */
export function dropFibres(material: THREE.Material) {
  const defines = (material as THREE.MeshStandardMaterial).defines;
  if (defines?.USE_FIBRE === undefined) return;
  delete defines.USE_FIBRE;
  material.needsUpdate = true;
}

/** The uniforms of a material made by createTissueMaterial, or null for a plain one. */
export function tissueUniforms(material: THREE.Material): TissueUniforms | null {
  return (material.userData.tissue as TissueUniforms | undefined) ?? null;
}
