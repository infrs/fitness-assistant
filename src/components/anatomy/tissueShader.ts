// Materials for the 3D body's muscles and bones. The model has no textures, so the surface
// detail is drawn procedurally from what the build baked into each vertex (see
// scripts/build-anatomy.ts): fibres along the direction each muscle runs, paler tendons and
// aponeuroses, and darker creases where parts crowd together (ambient occlusion). Light also
// wraps a little way around the shadowed side, as it does in skin and muscle, which looks
// softer and less like plastic.
//
// Plain three.js on top of MeshStandardMaterial; imported by the DOM component only.

import * as THREE from 'three';

export type TissueKind = 'muscle' | 'bone' | 'plain';

/**
 * How many layers of fibres the muscles are drawn with, from 3 (bundles, the fibres in them, and
 * the finest streaks seen close up) down to 0 (smooth muscle, still with its tendons and creases).
 * The fibres are most of what a muscle costs to draw, so slower devices draw fewer.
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
}

const VERTEX_PARS = /* glsl */ `
#ifdef USE_SHADE
  attribute vec4 _shade;
  varying vec2 vShade;
#endif
#ifdef USE_FIBRE
  attribute vec4 _fibre;
  varying vec3 vFibre;
  varying vec3 vBodyPosition;
#endif
`;

const VERTEX_MAIN = /* glsl */ `
#ifdef USE_SHADE
  vShade = _shade.xy;
#endif
#ifdef USE_FIBRE
  vBodyPosition = ( modelMatrix * vec4( transformed, 1.0 ) ).xyz;
  vFibre = mat3( modelMatrix ) * _fibre.xyz;
#endif
`;

const FRAGMENT_PARS = /* glsl */ `
#ifdef USE_SHADE
  varying vec2 vShade;
  uniform float occlusionStrength;
#endif
#ifdef USE_FIBRE
  varying vec3 vFibre;
  varying vec3 vBodyPosition;
  uniform vec3 tendonColor;
  uniform float tendonMix;
  uniform float fibreStrength;

  // A hash without sin(), which loses precision on phone GPUs.
  vec3 tissueHash( vec3 p ) {
    p = fract( p * vec3( 0.1031, 0.1030, 0.0973 ) );
    p += dot( p, p.yxz + 33.33 );
    return fract( ( p.xxy + p.yxx ) * p.zyx ) * 2.0 - 1.0;
  }

  // Gradient noise with its exact derivatives: x is the value, yzw the gradient.
  vec4 tissueNoise( vec3 x ) {
    vec3 i = floor( x );
    vec3 f = fract( x );
    vec3 u = f * f * f * ( f * ( f * 6.0 - 15.0 ) + 10.0 );
    vec3 du = 30.0 * f * f * ( f * ( f - 2.0 ) + 1.0 );
    vec3 ga = tissueHash( i );
    vec3 gb = tissueHash( i + vec3( 1.0, 0.0, 0.0 ) );
    vec3 gc = tissueHash( i + vec3( 0.0, 1.0, 0.0 ) );
    vec3 gd = tissueHash( i + vec3( 1.0, 1.0, 0.0 ) );
    vec3 ge = tissueHash( i + vec3( 0.0, 0.0, 1.0 ) );
    vec3 gf = tissueHash( i + vec3( 1.0, 0.0, 1.0 ) );
    vec3 gg = tissueHash( i + vec3( 0.0, 1.0, 1.0 ) );
    vec3 gh = tissueHash( i + vec3( 1.0, 1.0, 1.0 ) );
    float va = dot( ga, f );
    float vb = dot( gb, f - vec3( 1.0, 0.0, 0.0 ) );
    float vc = dot( gc, f - vec3( 0.0, 1.0, 0.0 ) );
    float vd = dot( gd, f - vec3( 1.0, 1.0, 0.0 ) );
    float ve = dot( ge, f - vec3( 0.0, 0.0, 1.0 ) );
    float vf = dot( gf, f - vec3( 1.0, 0.0, 1.0 ) );
    float vg = dot( gg, f - vec3( 0.0, 1.0, 1.0 ) );
    float vh = dot( gh, f - vec3( 1.0, 1.0, 1.0 ) );
    float k1 = vb - va;
    float k2 = vc - va;
    float k3 = ve - va;
    float k4 = va - vb - vc + vd;
    float k5 = va - vc - ve + vg;
    float k6 = va - vb - ve + vf;
    float k7 = - va + vb + vc - vd + ve - vf - vg + vh;
    float value = va + k1 * u.x + k2 * u.y + k3 * u.z + k4 * u.x * u.y + k5 * u.y * u.z + k6 * u.z * u.x + k7 * u.x * u.y * u.z;
    vec3 gradient = ga + ( gb - ga ) * u.x + ( gc - ga ) * u.y + ( ge - ga ) * u.z
      + ( ga - gb - gc + gd ) * u.x * u.y + ( ga - gc - ge + gg ) * u.y * u.z + ( ga - gb - ge + gf ) * u.z * u.x
      + ( - ga + gb + gc - gd + ge - gf - gg + gh ) * u.x * u.y * u.z
      + du * vec3(
        k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z,
        k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x,
        k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y
      );
    return vec4( value, gradient );
  }

  // One octave of fibres: noise stretched along the fibres, so it streaks the way they run.
  // Returns the height (x) and its gradient on the body in meters (yzw), faded out once the
  // streaks get thinner than a pixel, where they would only flicker.
  vec4 fibreOctave( vec3 position, vec3 fibre, float across, float along, float pixel ) {
    float fade = 1.0 - smoothstep( 0.25, 0.8, pixel * across );
    if ( fade <= 0.0 ) return vec4( 0.0 );
    float lengthwise = dot( position, fibre );
    vec3 sideways = position - lengthwise * fibre;
    vec4 n = tissueNoise( sideways * across + fibre * ( lengthwise * along ) );
    float alongGradient = dot( n.yzw, fibre );
    vec3 gradient = across * ( n.yzw - fibre * alongGradient ) + along * fibre * alongGradient;
    return fade * vec4( n.x, gradient );
  }
#endif
`;

// After the base colour is known: fibres darken the grooves.
const FRAGMENT_COLOR = /* glsl */ `
#ifdef USE_FIBRE
  vec3 fibreDirection = normalize( vFibre );
  float tendon = vShade.y;
  float pixelSize = length( fwidth( vBodyPosition ) );
  // Bundles of fibres a few millimeters wide, and the finer fibres in them; meters⁻¹. With less
  // detail (FIBRE_DETAIL), the finest go first.
  vec4 coarse = vec4( 0.0 );
  vec4 bundles = vec4( 0.0 );
  vec4 fine = vec4( 0.0 );
  #if FIBRE_DETAIL >= 1
    coarse = fibreOctave( vBodyPosition, fibreDirection, 140.0, 5.0, pixelSize );
  #endif
  #if FIBRE_DETAIL >= 2
    bundles = fibreOctave( vBodyPosition, fibreDirection, 420.0, 12.0, pixelSize );
  #endif
  #if FIBRE_DETAIL >= 3
    fine = fibreOctave( vBodyPosition + 0.37, fibreDirection, 1300.0, 30.0, pixelSize );
  #endif
  float fibreHeight = ( coarse.x * 0.6 + bundles.x + fine.x * 0.6 ) * fibreStrength;
  // Height gradients scaled to slopes: the bumps are tenths of a millimeter high.
  vec3 fibreSlope = ( coarse.yzw * 0.0002 + bundles.yzw * 0.00011 + fine.yzw * 0.00004 ) * fibreStrength * mix( 1.0, 0.7, tendon );
  diffuseColor.rgb *= 1.0 + fibreHeight * 0.2;
#endif
`;

// Tilts the normal along the fibres' slopes (taken into view space, where the normal is).
// Then lays the tendons over the muscle: a tendon or aponeurosis is a thin, pearly film, so
// the muscle's red shows through where you look straight at it, and it turns paler and
// glossier toward its edges, where you look through more of it. Every muscle has a trace of
// the same film (its sheath) at grazing angles, which ties muscle and tendon together.
const FRAGMENT_NORMAL = /* glsl */ `
#ifdef USE_FIBRE
  {
    vec3 slope = ( viewMatrix * vec4( fibreSlope, 0.0 ) ).xyz;
    normal = normalize( normal - ( slope - dot( slope, normal ) * normal ) );
    float edge = 1.0 - saturate( dot( normal, normalize( vViewPosition ) ) );
    float film = ( tendon * mix( 0.42, 0.8, edge * edge ) + ( 1.0 - tendon ) * 0.14 * edge * edge * edge ) * tendonMix;
    diffuseColor.rgb = mix( diffuseColor.rgb, tendonColor, film );
    roughnessFactor = mix( roughnessFactor, 0.34, tendon * tendonMix );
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
 * A standard material for one part of the body. Muscles get fibres, tendons and occlusion when
 * their geometry carries the baked values, bones get occlusion, and everything else stays plain.
 */
export function createTissueMaterial(kind: TissueKind, geometry: THREE.BufferGeometry): THREE.MeshStandardMaterial {
  const material = new THREE.MeshStandardMaterial({
    roughness: kind === 'muscle' ? 0.52 : kind === 'bone' ? 0.6 : 0.5,
    metalness: 0,
    envMapIntensity: kind === 'plain' ? 0.3 : 0.4,
    side: THREE.DoubleSide,
  });
  if (kind === 'plain') return material;

  const fibres = kind === 'muscle' && geometry.hasAttribute('_fibre');
  const shade = geometry.hasAttribute('_shade');
  const uniforms: TissueUniforms = {
    tendonColor: { value: new THREE.Color() },
    tendonMix: { value: 1 },
    fibreStrength: { value: 1 },
    occlusionStrength: { value: kind === 'bone' ? 0.3 : 1 },
  };
  material.userData.tissue = uniforms;
  material.defines = {
    ...(fibres && { USE_FIBRE: '', FIBRE_DETAIL: 3 }),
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
  material.customProgramCacheKey = () => `tissue-${kind}-${fibres}-${shade}-${material.defines?.FIBRE_DETAIL ?? ''}`;
  return material;
}

/** Draws a muscle's fibres with this many layers; anything else is left as it is. */
export function setFibreDetail(material: THREE.Material, detail: FibreDetail) {
  const defines = (material as THREE.MeshStandardMaterial).defines;
  if (defines?.FIBRE_DETAIL === undefined || defines.FIBRE_DETAIL === detail) return;
  defines.FIBRE_DETAIL = detail;
  material.needsUpdate = true;
}

/** The uniforms of a material made by createTissueMaterial, or null for a plain one. */
export function tissueUniforms(material: THREE.Material): TissueUniforms | null {
  return (material.userData.tissue as TissueUniforms | undefined) ?? null;
}
