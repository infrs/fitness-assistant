// Names shared by the 3D model build script, the WebGL viewer and the screens.
// Plain TypeScript with type-only imports: this file is imported by Node, the DOM component and React Native.

import type { GroupCamera, SubMuscleId, ViewSide } from '../../data/muscles';
import type { OrganPartId } from '../../data/organs';

export type { ViewSide };

/** A camera move. The viewer runs a command each time its `key` changes, so free movement is never overridden. */
export type CameraShot =
  /** Back to the starting view of the whole body. */
  | { to: 'home' }
  /** Turn to face the front or back, keeping the current zoom. */
  | { to: 'side'; side: ViewSide }
  /** Fly in to frame some parts (muscle ids or organ part ids, depending on the mode). */
  | ({ to: 'parts'; ids: string[]; /** Frame at least this many meters, so small parts keep some context. */ minSize?: number } & GroupCamera);

export type CameraCommand = CameraShot & { key: number };

/** A whole layer lit up on the body in food mode. */
export type GlowLayer = 'skin' | 'muscles' | 'vessels';

/**
 * Node names inside the generated GLB. Hyphens, because GLTFLoader strips "." and ":".
 * - `muscle-<sub-muscle>`: selectable muscles; `muscle-other`: visible but not selectable
 * - `organ-<part>`: organ parts, bones, blood vessels, nerves and immune organs (see organs.ts)
 * - `organ-lungs`: shown for context, never selectable
 * - `skin`
 */
export type ModelNodeName = `muscle-${SubMuscleId}` | 'muscle-other' | `organ-${OrganPartId}` | 'organ-lungs' | 'skin';

/** Which layer of the body is shown and can be tapped. */
export type ViewerMode = 'muscles' | 'organs' | 'bones';
