// Named parts of the organs, bones, vessels, nerves and immune organs shown on the
// food side's 3D body, grouped into the body areas listed in bodyMap.ts.
//
// Imported by the app, the DOM component and the Node build scripts, so this file
// must not import anything at runtime (type-only imports are fine).

import type { GroupCamera } from './muscles';

/** Body areas that have parts on the 3D body. */
export type OrganAreaId =
  | 'bones'
  | 'brain'
  | 'eyes'
  | 'glands'
  | 'heart'
  | 'lungs'
  | 'liver'
  | 'digestion'
  | 'kidneys'
  | 'reproductive'
  | 'immunity';

/** Decides how a part is drawn. */
export type OrganKind = 'organ' | 'bone' | 'artery' | 'vein' | 'nerve' | 'lymph';

interface OrganPartDef {
  id: string;
  area: OrganAreaId;
  kind: OrganKind;
  /** Anatomical name shown in the app. */
  label: string;
  /** What it is or does, in plain words. */
  detail: string;
}

export const ORGAN_PARTS = [
  // Bones and teeth
  { id: 'skull', area: 'bones', kind: 'bone', label: 'Skull', detail: 'Protects the brain; 22 bones joined together' },
  { id: 'mandible', area: 'bones', kind: 'bone', label: 'Mandible', detail: 'The lower jaw, the only skull bone that moves' },
  { id: 'teeth', area: 'bones', kind: 'bone', label: 'Teeth', detail: 'Enamel is the hardest tissue in the body' },
  { id: 'cervical_vertebrae', area: 'bones', kind: 'bone', label: 'Cervical vertebrae', detail: 'The 7 bones of the neck' },
  { id: 'thoracic_vertebrae', area: 'bones', kind: 'bone', label: 'Thoracic vertebrae', detail: 'The 12 upper-back bones that hold the ribs' },
  { id: 'lumbar_vertebrae', area: 'bones', kind: 'bone', label: 'Lumbar vertebrae', detail: 'The 5 large lower-back bones that carry most of your weight' },
  { id: 'sacrum_coccyx', area: 'bones', kind: 'bone', label: 'Sacrum and coccyx', detail: 'The base of the spine and the tailbone' },
  { id: 'ribs', area: 'bones', kind: 'bone', label: 'Ribs', detail: '12 pairs that protect the heart and lungs' },
  { id: 'sternum', area: 'bones', kind: 'bone', label: 'Sternum', detail: 'The breastbone, where the ribs meet at the front' },
  { id: 'clavicle', area: 'bones', kind: 'bone', label: 'Clavicle', detail: 'The collarbone' },
  { id: 'scapula', area: 'bones', kind: 'bone', label: 'Scapula', detail: 'The shoulder blade' },
  { id: 'humerus', area: 'bones', kind: 'bone', label: 'Humerus', detail: 'The upper-arm bone' },
  { id: 'radius', area: 'bones', kind: 'bone', label: 'Radius', detail: 'Forearm bone on the thumb side' },
  { id: 'ulna', area: 'bones', kind: 'bone', label: 'Ulna', detail: 'Forearm bone on the little-finger side' },
  { id: 'hand_bones', area: 'bones', kind: 'bone', label: 'Bones of the hand', detail: 'Carpals, metacarpals and phalanges: 27 per hand' },
  { id: 'hip_bone', area: 'bones', kind: 'bone', label: 'Hip bone', detail: 'Forms the pelvis together with the sacrum' },
  { id: 'femur', area: 'bones', kind: 'bone', label: 'Femur', detail: 'The thigh bone, the longest and strongest bone' },
  { id: 'patella', area: 'bones', kind: 'bone', label: 'Patella', detail: 'The kneecap' },
  { id: 'tibia', area: 'bones', kind: 'bone', label: 'Tibia', detail: 'The shin bone, which carries your weight' },
  { id: 'fibula', area: 'bones', kind: 'bone', label: 'Fibula', detail: 'The thin bone on the outside of the lower leg' },
  { id: 'foot_bones', area: 'bones', kind: 'bone', label: 'Bones of the foot', detail: 'Tarsals, metatarsals and phalanges: 26 per foot' },

  // Brain and nerves
  { id: 'frontal_lobe', area: 'brain', kind: 'organ', label: 'Frontal lobe', detail: 'Planning, decisions and movement' },
  { id: 'parietal_lobe', area: 'brain', kind: 'organ', label: 'Parietal lobe', detail: 'Touch, body position and sense of space' },
  { id: 'temporal_lobe', area: 'brain', kind: 'organ', label: 'Temporal lobe', detail: 'Hearing, language and memory' },
  { id: 'occipital_lobe', area: 'brain', kind: 'organ', label: 'Occipital lobe', detail: 'Vision' },
  { id: 'limbic_lobe', area: 'brain', kind: 'organ', label: 'Limbic lobe', detail: 'Emotion and memory, on the inner side of each half' },
  { id: 'insula', area: 'brain', kind: 'organ', label: 'Insula', detail: 'Taste, body awareness and emotion; folded deep inside' },
  { id: 'cerebellum', area: 'brain', kind: 'organ', label: 'Cerebellum', detail: 'Balance and coordination' },
  { id: 'brainstem', area: 'brain', kind: 'organ', label: 'Brainstem', detail: 'Breathing, heart rate and other automatic functions' },
  { id: 'spinal_cord', area: 'brain', kind: 'nerve', label: 'Spinal cord', detail: 'Carries signals between the brain and the body' },
  { id: 'sciatic_nerve', area: 'brain', kind: 'nerve', label: 'Sciatic nerve', detail: 'The body’s largest nerve, down the back of each leg' },
  { id: 'median_nerve', area: 'brain', kind: 'nerve', label: 'Median nerve', detail: 'Controls much of the hand; pinched in carpal tunnel syndrome' },

  // Eyes
  { id: 'sclera', area: 'eyes', kind: 'organ', label: 'Sclera', detail: 'The white, protective outer layer of the eye' },
  { id: 'cornea', area: 'eyes', kind: 'organ', label: 'Cornea', detail: 'The clear front window that focuses light' },
  { id: 'iris', area: 'eyes', kind: 'organ', label: 'Iris', detail: 'The colored ring that controls how much light gets in' },
  { id: 'lens', area: 'eyes', kind: 'organ', label: 'Lens', detail: 'Fine-tunes focus for near and far' },
  { id: 'retina', area: 'eyes', kind: 'organ', label: 'Retina', detail: 'The light-sensing layer at the back of the eye' },
  { id: 'optic_nerve', area: 'eyes', kind: 'nerve', label: 'Optic nerve', detail: 'Carries what you see from the eye to the brain' },

  // Hormone glands
  { id: 'hypothalamus', area: 'glands', kind: 'organ', label: 'Hypothalamus', detail: 'Links the brain to the hormone glands; runs hunger, thirst and body temperature' },
  { id: 'pituitary_gland', area: 'glands', kind: 'organ', label: 'Pituitary gland', detail: 'The pea-sized gland under the brain that steers the other glands' },
  { id: 'pineal_gland', area: 'glands', kind: 'organ', label: 'Pineal gland', detail: 'Makes melatonin, the hormone of darkness and sleep' },
  { id: 'thyroid_gland', area: 'glands', kind: 'organ', label: 'Thyroid gland', detail: 'Makes the hormones that set your metabolism' },
  { id: 'parathyroid_glands', area: 'glands', kind: 'organ', label: 'Parathyroid glands', detail: 'Four tiny glands behind the thyroid that keep blood calcium steady' },
  { id: 'adrenal_glands', area: 'glands', kind: 'organ', label: 'Adrenal glands', detail: 'Sit on top of the kidneys; make cortisol and adrenaline' },

  // Heart and blood vessels
  { id: 'right_atrium', area: 'heart', kind: 'organ', label: 'Right atrium', detail: 'Receives blood returning from the body' },
  { id: 'right_ventricle', area: 'heart', kind: 'organ', label: 'Right ventricle', detail: 'Pumps blood to the lungs' },
  { id: 'left_atrium', area: 'heart', kind: 'organ', label: 'Left atrium', detail: 'Receives oxygen-rich blood from the lungs' },
  { id: 'left_ventricle', area: 'heart', kind: 'organ', label: 'Left ventricle', detail: 'The strongest chamber; pumps blood to the whole body' },
  { id: 'coronary_arteries', area: 'heart', kind: 'artery', label: 'Coronary arteries', detail: 'Supply the heart muscle itself with blood' },
  { id: 'aorta', area: 'heart', kind: 'artery', label: 'Aorta', detail: 'The body’s main artery, leaving the heart' },
  { id: 'pulmonary_arteries', area: 'heart', kind: 'artery', label: 'Pulmonary arteries', detail: 'Carry blood from the heart to the lungs' },
  { id: 'carotid_arteries', area: 'heart', kind: 'artery', label: 'Carotid arteries', detail: 'Supply the head and brain' },
  { id: 'subclavian_axillary_arteries', area: 'heart', kind: 'artery', label: 'Subclavian and axillary arteries', detail: 'Carry blood toward each arm' },
  { id: 'brachial_artery', area: 'heart', kind: 'artery', label: 'Brachial artery', detail: 'Main artery of the upper arm; used for blood-pressure readings' },
  { id: 'radial_ulnar_arteries', area: 'heart', kind: 'artery', label: 'Radial and ulnar arteries', detail: 'Supply the forearm and hand; the wrist pulse is the radial artery' },
  { id: 'iliac_arteries', area: 'heart', kind: 'artery', label: 'Iliac arteries', detail: 'Branch off the aorta to supply the pelvis and legs' },
  { id: 'femoral_artery', area: 'heart', kind: 'artery', label: 'Femoral artery', detail: 'Main artery of the thigh' },
  { id: 'popliteal_tibial_arteries', area: 'heart', kind: 'artery', label: 'Popliteal and tibial arteries', detail: 'Supply the knee, lower leg and foot' },
  { id: 'venae_cavae', area: 'heart', kind: 'vein', label: 'Venae cavae', detail: 'The two large veins that return blood to the heart' },
  { id: 'jugular_veins', area: 'heart', kind: 'vein', label: 'Jugular veins', detail: 'Drain blood from the head and neck' },
  { id: 'arm_veins', area: 'heart', kind: 'vein', label: 'Veins of the arm', detail: 'Cephalic, basilic and brachial veins; blood is usually drawn here' },
  { id: 'iliac_veins', area: 'heart', kind: 'vein', label: 'Iliac veins', detail: 'Drain the pelvis and legs' },
  { id: 'femoral_vein', area: 'heart', kind: 'vein', label: 'Femoral vein', detail: 'Main vein of the thigh' },
  { id: 'saphenous_veins', area: 'heart', kind: 'vein', label: 'Saphenous veins', detail: 'Long veins just under the skin of the leg' },
  { id: 'popliteal_tibial_veins', area: 'heart', kind: 'vein', label: 'Popliteal and tibial veins', detail: 'Drain the knee, lower leg and foot' },

  // Lungs
  { id: 'right_lung', area: 'lungs', kind: 'organ', label: 'Right lung', detail: 'Three lobes; a little larger than the left' },
  { id: 'left_lung', area: 'lungs', kind: 'organ', label: 'Left lung', detail: 'Two lobes, with a notch that makes room for the heart' },
  { id: 'trachea_bronchi', area: 'lungs', kind: 'organ', label: 'Trachea and bronchi', detail: 'The windpipe and the two airways it splits into' },

  // Liver
  { id: 'liver_right_lobe', area: 'liver', kind: 'organ', label: 'Right lobe of the liver', detail: 'Segments V to VIII, the larger part of the liver' },
  { id: 'liver_left_lobe', area: 'liver', kind: 'organ', label: 'Left lobe of the liver', detail: 'Segments II to IV, reaching over the stomach' },
  { id: 'caudate_lobe', area: 'liver', kind: 'organ', label: 'Caudate lobe', detail: 'Segment I, a small lobe at the back of the liver' },
  { id: 'gallbladder', area: 'liver', kind: 'organ', label: 'Gallbladder', detail: 'Stores bile from the liver to help digest fat' },

  // Mouth, stomach and gut
  { id: 'tongue', area: 'digestion', kind: 'organ', label: 'Tongue', detail: 'Tastes and moves food, and shapes your words' },
  { id: 'salivary_glands', area: 'digestion', kind: 'organ', label: 'Salivary glands', detail: 'Make saliva, which starts digesting starch' },
  { id: 'esophagus', area: 'digestion', kind: 'organ', label: 'Esophagus', detail: 'Carries food from the throat to the stomach' },
  { id: 'stomach', area: 'digestion', kind: 'organ', label: 'Stomach', detail: 'Mixes food with acid and enzymes' },
  { id: 'duodenum', area: 'digestion', kind: 'organ', label: 'Duodenum', detail: 'First part of the small intestine, where bile and enzymes join' },
  { id: 'small_intestine', area: 'digestion', kind: 'organ', label: 'Jejunum and ileum', detail: 'The long small intestine that absorbs most nutrients' },
  { id: 'appendix', area: 'digestion', kind: 'organ', label: 'Appendix', detail: 'A small pouch off the large intestine' },
  { id: 'ascending_colon', area: 'digestion', kind: 'organ', label: 'Ascending colon', detail: 'Large intestine, right side' },
  { id: 'transverse_colon', area: 'digestion', kind: 'organ', label: 'Transverse colon', detail: 'Large intestine, across the belly' },
  { id: 'descending_colon', area: 'digestion', kind: 'organ', label: 'Descending colon', detail: 'Large intestine, left side' },
  { id: 'sigmoid_colon', area: 'digestion', kind: 'organ', label: 'Sigmoid colon', detail: 'The S-shaped last part of the colon' },
  { id: 'pancreas', area: 'digestion', kind: 'organ', label: 'Pancreas', detail: 'Makes digestive enzymes and insulin' },

  // Kidneys and bladder
  { id: 'kidneys', area: 'kidneys', kind: 'organ', label: 'Kidneys', detail: 'Filter your blood and make urine' },
  { id: 'ureters', area: 'kidneys', kind: 'organ', label: 'Ureters', detail: 'Carry urine from the kidneys to the bladder' },
  { id: 'urinary_bladder', area: 'kidneys', kind: 'organ', label: 'Bladder', detail: 'Stores urine until you go' },

  // Reproductive organs. The source body is male; the female organs are made by the build (see
  // scripts/lib/femaleOrgans.ts), and the body shows one set at a time (see SEXED_PARTS).
  { id: 'testes', area: 'reproductive', kind: 'organ', label: 'Testes', detail: 'Make sperm and testosterone' },
  { id: 'vas_deferens', area: 'reproductive', kind: 'organ', label: 'Vas deferens', detail: 'Carries sperm from the testes up to the prostate' },
  { id: 'seminal_vesicles', area: 'reproductive', kind: 'organ', label: 'Seminal vesicles', detail: 'Make most of the fluid in semen' },
  { id: 'prostate', area: 'reproductive', kind: 'organ', label: 'Prostate', detail: 'Adds fluid to semen; sits just under the bladder' },
  { id: 'ovaries', area: 'reproductive', kind: 'organ', label: 'Ovaries', detail: 'Hold the eggs and make estrogen and progesterone' },
  { id: 'fallopian_tubes', area: 'reproductive', kind: 'organ', label: 'Fallopian tubes', detail: 'Carry each egg from the ovary to the uterus' },
  { id: 'uterus', area: 'reproductive', kind: 'organ', label: 'Uterus', detail: 'Where a baby grows during pregnancy' },
  { id: 'vagina', area: 'reproductive', kind: 'organ', label: 'Vagina', detail: 'Leads from the uterus to the outside of the body' },

  // Immune system
  { id: 'thymus', area: 'immunity', kind: 'organ', label: 'Thymus', detail: 'Trains immune T cells; largest in childhood' },
  { id: 'spleen', area: 'immunity', kind: 'organ', label: 'Spleen', detail: 'Filters the blood and stores immune cells' },
  { id: 'palatine_tonsils', area: 'immunity', kind: 'organ', label: 'Palatine tonsils', detail: 'First line of defense at the back of the throat' },
  { id: 'head_neck_lymph_nodes', area: 'immunity', kind: 'lymph', label: 'Lymph nodes of the head and neck', detail: 'Includes the neck nodes that swell when you have a sore throat' },
  { id: 'upper_limb_lymph_nodes', area: 'immunity', kind: 'lymph', label: 'Lymph nodes of the upper limb', detail: 'Mostly in the armpit; they drain the arm and chest wall' },
  { id: 'thoracic_lymph_nodes', area: 'immunity', kind: 'lymph', label: 'Thoracic lymph nodes', detail: 'Around the lungs, heart and windpipe' },
  { id: 'abdominal_pelvic_lymph_nodes', area: 'immunity', kind: 'lymph', label: 'Abdominal and pelvic lymph nodes', detail: 'Filter lymph from the gut and pelvic organs' },
  { id: 'lower_limb_lymph_nodes', area: 'immunity', kind: 'lymph', label: 'Lymph nodes of the lower limb', detail: 'Mostly in the groin; they drain the leg' },
] as const satisfies readonly OrganPartDef[];

export type OrganPart = (typeof ORGAN_PARTS)[number];
export type OrganPartId = OrganPart['id'];

export const ORGAN_PART_IDS: readonly OrganPartId[] = ORGAN_PARTS.map((p) => p.id);

export const ORGAN_PART_BY_ID = Object.fromEntries(ORGAN_PARTS.map((p) => [p.id, p])) as Record<
  OrganPartId,
  OrganPart
>;

/**
 * Parts best seen from another angle than the rest of their area (see the area cameras in
 * bodyMap.ts), used when the camera flies to a single part. "right" frames only the body's
 * right side of a paired part, for a closer look.
 */
export const ORGAN_PART_CAMERAS: Partial<Record<OrganPartId, GroupCamera>> = {
  scapula: { azimuth: -160, frame: 'right' },
  clavicle: { azimuth: -10, frame: 'right' },
  humerus: { azimuth: -30, frame: 'right' },
  radius: { azimuth: -20, frame: 'right' },
  ulna: { azimuth: -20, frame: 'right' },
  hand_bones: { azimuth: -20, frame: 'right' },
  cervical_vertebrae: { azimuth: -120, frame: 'both' },
  thoracic_vertebrae: { azimuth: -140, frame: 'both' },
  lumbar_vertebrae: { azimuth: -140, frame: 'both' },
  sacrum_coccyx: { azimuth: 180, frame: 'both' },
  femur: { azimuth: -15, frame: 'right' },
  patella: { azimuth: -15, frame: 'right' },
  tibia: { azimuth: -15, frame: 'right' },
  fibula: { azimuth: -90, frame: 'right' },
  foot_bones: { azimuth: -30, frame: 'right' },

  frontal_lobe: { azimuth: -40, frame: 'both' },
  parietal_lobe: { azimuth: -120, frame: 'both' },
  temporal_lobe: { azimuth: -90, frame: 'both' },
  occipital_lobe: { azimuth: -150, frame: 'both' },
  limbic_lobe: { azimuth: -90, frame: 'both' },
  insula: { azimuth: -90, frame: 'both' },
  cerebellum: { azimuth: -160, frame: 'both' },
  brainstem: { azimuth: -120, frame: 'both' },
  spinal_cord: { azimuth: 180, frame: 'both' },
  sciatic_nerve: { azimuth: 180, frame: 'right' },
  median_nerve: { azimuth: -20, frame: 'right' },

  sclera: { azimuth: -25, frame: 'right' },
  cornea: { azimuth: -25, frame: 'right' },
  iris: { azimuth: -25, frame: 'right' },
  lens: { azimuth: -25, frame: 'right' },
  retina: { azimuth: -25, frame: 'right' },
  optic_nerve: { azimuth: -70, frame: 'right' },

  right_atrium: { azimuth: -30, frame: 'both' },
  left_atrium: { azimuth: 160, frame: 'both' },
  left_ventricle: { azimuth: 40, frame: 'both' },
  carotid_arteries: { azimuth: -30, frame: 'right' },
  subclavian_axillary_arteries: { azimuth: -20, frame: 'right' },
  brachial_artery: { azimuth: -20, frame: 'right' },
  radial_ulnar_arteries: { azimuth: -20, frame: 'right' },
  femoral_artery: { azimuth: -10, frame: 'right' },
  popliteal_tibial_arteries: { azimuth: -160, frame: 'right' },
  jugular_veins: { azimuth: -30, frame: 'right' },
  arm_veins: { azimuth: -20, frame: 'right' },
  femoral_vein: { azimuth: -10, frame: 'right' },
  saphenous_veins: { azimuth: 30, frame: 'right' },
  popliteal_tibial_veins: { azimuth: -160, frame: 'right' },

  trachea_bronchi: { azimuth: -30, frame: 'both' },

  hypothalamus: { azimuth: -90, frame: 'both' },
  pituitary_gland: { azimuth: -90, frame: 'both' },
  pineal_gland: { azimuth: -110, frame: 'both' },
  parathyroid_glands: { azimuth: 160, frame: 'both' },
  adrenal_glands: { azimuth: 160, frame: 'both' },

  tongue: { azimuth: -70, frame: 'both' },
  salivary_glands: { azimuth: -60, frame: 'both' },

  kidneys: { azimuth: 170, frame: 'both' },
  ureters: { azimuth: 150, frame: 'both' },
  urinary_bladder: { azimuth: -30, frame: 'both' },

  testes: { azimuth: -20, frame: 'both' },
  vas_deferens: { azimuth: -50, frame: 'both' },
  seminal_vesicles: { azimuth: 160, frame: 'both' },
  prostate: { azimuth: -90, frame: 'both' },
  ovaries: { azimuth: -20, frame: 'both' },
  fallopian_tubes: { azimuth: -20, frame: 'both' },
  uterus: { azimuth: -60, frame: 'both' },
  vagina: { azimuth: -90, frame: 'both' },

  caudate_lobe: { azimuth: 160, frame: 'both' },
  esophagus: { azimuth: -70, frame: 'both' },

  spleen: { azimuth: 70, frame: 'both' },
  palatine_tonsils: { azimuth: -30, frame: 'both' },
  head_neck_lymph_nodes: { azimuth: -30, frame: 'both' },
  upper_limb_lymph_nodes: { azimuth: -20, frame: 'right' },
  lower_limb_lymph_nodes: { azimuth: 0, frame: 'right' },
};

export type BodySex = 'male' | 'female';

/**
 * The parts only one sex has. The body is the sex picked in the settings (male when none is, as the
 * model is): the other sex's parts are left out of the body and the lists.
 */
export const SEXED_PARTS: Partial<Record<OrganPartId, BodySex>> = {
  testes: 'male',
  vas_deferens: 'male',
  seminal_vesicles: 'male',
  prostate: 'male',
  ovaries: 'female',
  fallopian_tubes: 'female',
  uterus: 'female',
  vagina: 'female',
};

/** Whether a body of this sex has the part. */
export function hasPart(id: OrganPartId, sex: BodySex): boolean {
  return (SEXED_PARTS[id] ?? sex) === sex;
}

export function isOrganPartId(id: string): id is OrganPartId {
  return id in ORGAN_PART_BY_ID;
}

/** An area's parts; with `sex`, only the ones a body of that sex has. */
export function partsOf(area: OrganAreaId, sex?: BodySex): OrganPart[] {
  return ORGAN_PARTS.filter((p) => p.area === area && (!sex || hasPart(p.id, sex)));
}
