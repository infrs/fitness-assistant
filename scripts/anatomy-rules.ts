// Which Z-Anatomy meshes end up in the app's body model, and under which node.
//
// Names are matched after normalizing: underscores become spaces, lower case.
// Rules are checked in order and the first match wins. `null` drops the mesh.
// Anything that matches no rule is dropped and reported by the build, so new
// meshes are never silently mis-filed.

import type { ModelNodeName } from '../src/components/anatomy/parts.ts';

export type Rule = [pattern: RegExp, node: ModelNodeName | null];

const HEAD_AND_FOOT_MUSCLES =
  /epicranial|frontalis|occipitalis|temporoparietalis|masseter|temporalis|orbicularis|zygomaticus|bucinator|corrugator|depressor|levator (anguli|labii|nasolabialis)|mentalis|nasalis|procerus|risorius|digastric|mylohyoid|stylohyoid|geniohyoid|tibialis anterior|extensor digitorum longus|extensor hallucis|fibularis tertius|of foot|hallucis|digitorum brevis|quadratus plantae|lumbrical muscles of foot|plantar interossei/;

export const MUSCLE_RULES: Rule[] = [
  // Things in the muscle file that aren't muscles, or that sit too deep to ever be seen.
  [/bursa|tendon sheath|fascia(?!e latae)|retinacul|cross section|septum|synovial|ligament|tarsus|tendinous ring|trochlea|linea alba|tendon of extensor|intermediate tendon|(palmar|plantar) aponeurosis|iliopectineal arch/, null],
  [/^(superior|inferior|lateral|medial) rectus muscle|^(superior|inferior) oblique muscle|levator palpebrae/, null],
  [/intercostal|diaphragm|transversus thoracis|levatores|pharyn|arytenoid|crico|thyro-|epiglott|glossus|palat|uvul|levator ani|coccygeus|pubo-analis|anal sphincter/, null],
  [/rotatores|multifidus|interspinal|intertransvers|semispinalis|longus colli|longus capitis|(rectus|obliquus) .*capitis|psoas|iliacus|quadratus lumborum|transversus abdominis|internal abdominal oblique/, null],
  [/pectoralis minor|subclavius|subscapularis|serratus posterior|gemellus|obturator|piriformis|quadratus femoris|gluteus minimus|vastus intermedius|adductor minimus/, null],
  [/tibialis posterior|flexor digitorum longus|flexor hallucis longus|popliteus|pterygoid|longissimus (capitis|colli)|spinalis (capitis|colli)|iliocostalis colli|splenius colli/, null],

  [/pectoralis major|serratus anterior/, 'muscle-chest'],
  [/deltoid|supraspinatus|infraspinatus|teres minor/, 'muscle-shoulders'],
  [/descending part of trapezius/, 'muscle-traps'],
  [/(transverse|ascending) part of trapezius|rhomboid/, 'muscle-middle_back'],
  [/latissimus dorsi|teres major/, 'muscle-lats'],
  [/iliocostalis (lumborum|thoracis)|longissimus thoracis|spinalis thoracis/, 'muscle-lower_back'],
  [/sternocleidomastoid|splenius capitis|levator scapulae|scalenus|platysma|sternohyoid|omohyoid|sternothyroid|thyrohyoid/, 'muscle-neck'],
  [/biceps brachii|brachialis|coracobrachialis/, 'muscle-biceps'],
  [/triceps brachii|anconeus/, 'muscle-triceps'],
  [
    /brachioradialis|flexor carpi|extensor carpi|palmaris longus|flexor digitorum (superficialis|profundus)|flexor pollicis|pronator|supinator|^extensor digitorum[lr]?$|extensor digiti minimi|extensor indicis|extensor pollicis|abductor pollicis|opponens pollicis|adductor pollicis|of hand|palmar interossei/,
    'muscle-forearms',
  ],
  [/rectus abdominis|external abdominal oblique|pyramidalis/, 'muscle-abdominals'],
  [/gluteus maximus/, 'muscle-glutes'],
  [/gluteus medius|tensor fasciae latae/, 'muscle-abductors'],
  [/adductor (longus|brevis|magnus)|gracilis|pectineus/, 'muscle-adductors'],
  [/rectus femoris|vastus (lateralis|medialis)|sartorius/, 'muscle-quadriceps'],
  [/biceps femoris|semitendinosus|semimembranosus/, 'muscle-hamstrings'],
  [/gastrocnemius|soleus|plantaris|calcaneal tendon|fibularis (longus|brevis)/, 'muscle-calves'],
  [HEAD_AND_FOOT_MUSCLES, 'muscle-other'],
];

/** Bones live under these top-level groups of the skeleton file. */
export const BONE_GROUPS = new Set([
  'Craniumg',
  'Extracranial_bones_of_headg',
  'Vertebral_columng',
  'Thoracic_skeletong',
  'Bones_of_upper_limbg',
  'Bones_of_lower_limbg',
  'Teethg',
]);

/** Skin regions that aren't skin surface. */
export const SKIN_EXCLUDE = /hair|nail|perionyx|eponychium|hyponychium|lunula/;

export const ORGAN_RULES: Rule[] = [
  [/^(superior|middle|inferior) lobe of (left|right) lung$/, 'organ-lungs'],
  [/^liver$/, 'organ-liver'],
  [/^thyroid gland$/, 'organ-thyroid'],
  [/^(stomach|duodenum|jejunum|ileum|(ascending|transverse|descending|sigmoid) colon|vermiform appendix|caecum|rectum)$/, 'organ-digestion'],
  [/^(left|right) (ventricle|atrium)$/, 'organ-heart'],
  [/^(sclera|cornea|iris)[lr]$/, 'organ-eyes'],
];

/**
 * The brain's outer surface comes as one patch per fold, grouped by lobe.
 * Deep structures (white matter, nuclei, ventricles) are never visible and are skipped.
 */
export const BRAIN_SURFACE_GROUPS = new Set([
  'Frontal_lobeg',
  'Parietal_lobeg',
  'Temporal_lobeg',
  'Occipital_lobeg',
  'Limbic_lobeg',
  'Insulag',
  'Interlobar_sulcig',
  'Cerebellumg',
  'Brainstemg',
]);

/** Nodes made of many touching patches, welded into one surface before simplifying. */
export const WELDED_NODES = new Set(['skin', 'organ-brain']);
