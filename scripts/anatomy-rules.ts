// Which Z-Anatomy meshes end up in the app's body model, and under which node.
//
// Names are matched after normalizing: underscores become spaces, lower case.
// Rules are checked in order and the first match wins. `null` drops the mesh.
// Anything that matches no rule is dropped and reported by the build, so new
// meshes are never silently mis-filed.

import type { ModelNodeName } from '../src/components/anatomy/parts.ts';

/** Cuts one mesh in two at a height, given as a fraction of the mesh's own height. */
export interface Split {
  splitAt: number;
  below: ModelNodeName;
  above: ModelNodeName;
}

export type Target = ModelNodeName | Split | null;

export type Rule = [pattern: RegExp, target: Target];

export const MUSCLE_RULES: Rule[] = [
  // Things in the muscle file that aren't muscles.
  [/bursa|tendon sheath|fibrous sheath|fascia(?!e latae)|retinacul|cross section|septum|synovial|ligament|tarsus|tendinous ring|trochlea|linea alba|tendon of extensor|intermediate tendon|(palmar|plantar) aponeurosis|iliopectineal arch/, null],
  // Muscles that sit too deep to ever be seen, or thin sheets that would hide the muscles people tap.
  [/^(superior|inferior|lateral|medial) rectus muscle|^(superior|inferior) oblique muscle|levator palpebrae/, null],
  [/intercostal|diaphragm|transversus thoracis|levatores|pharyn|arytenoid|crico|thyro-|epiglott|glossus|palat|uvul|levator ani|coccygeus|pubo-analis|anal sphincter/, null],
  [/rotatores|multifidus|interspinal|intertransvers|semispinalis|longus colli|longus capitis|(rectus|obliquus) .*capitis|psoas|iliacus|quadratus lumborum|transversus abdominis|internal abdominal oblique/, null],
  [/pectoralis minor|subclavius|subscapularis|serratus posterior|gemellus|obturator|piriformis|quadratus femoris|gluteus minimus|vastus intermedius|adductor minimus|adductor brevis/, null],
  [/tibialis posterior|flexor digitorum longus|flexor hallucis longus|popliteus|pterygoid|longissimus (capitis|colli)|spinalis (capitis|colli)|iliocostalis colli|splenius colli/, null],
  [/flexor digitorum profundus|flexor pollicis longus|pronator quadratus|supinator|extensor indicis|extensor pollicis longus|platysma/, null],

  // Chest
  [/clavicular head of pectoralis major/, 'muscle-pec_major_clavicular'],
  [/sternocostal head of pectoralis major/, 'muscle-pec_major_sternocostal'],
  [/abdominal part of pectoralis major/, 'muscle-pec_major_abdominal'],
  [/serratus anterior/, 'muscle-serratus_anterior'],

  // Shoulders
  [/clavicular part of deltoid/, 'muscle-deltoid_anterior'],
  [/acromial part of deltoid/, 'muscle-deltoid_lateral'],
  [/spinal part of deltoid/, 'muscle-deltoid_posterior'],
  [/supraspinatus/, 'muscle-supraspinatus'],
  [/infraspinatus/, 'muscle-infraspinatus'],
  [/teres minor/, 'muscle-teres_minor'],

  // Upper arm. "coracobrachialis" must be checked before "brachialis".
  [/long head of biceps brachii/, 'muscle-biceps_long_head'],
  [/short head of biceps brachii/, 'muscle-biceps_short_head'],
  [/coracobrachialis/, 'muscle-coracobrachialis'],
  [/^brachialis/, 'muscle-brachialis'],
  [/long head of triceps/, 'muscle-triceps_long_head'],
  [/lateral head of triceps/, 'muscle-triceps_lateral_head'],
  [/medial head of triceps/, 'muscle-triceps_medial_head'],
  [/anconeus/, 'muscle-anconeus'],

  // Forearm. Muscles with two heads (pronator teres, flexor carpi ulnaris, ...) come as one mesh per head.
  [/brachioradialis/, 'muscle-brachioradialis'],
  [/pronator teres/, 'muscle-pronator_teres'],
  [/flexor carpi radialis/, 'muscle-flexor_carpi_radialis'],
  [/palmaris longus/, 'muscle-palmaris_longus'],
  [/flexor carpi ulnaris/, 'muscle-flexor_carpi_ulnaris'],
  [/flexor digitorum superficialis/, 'muscle-flexor_digitorum_superficialis'],
  [/extensor carpi radialis longus/, 'muscle-extensor_carpi_radialis_longus'],
  [/extensor carpi radialis brevis/, 'muscle-extensor_carpi_radialis_brevis'],
  [/^extensor digitorum[lr]?$/, 'muscle-extensor_digitorum'],
  [/extensor digiti minimi/, 'muscle-extensor_digiti_minimi'],
  [/extensor carpi ulnaris/, 'muscle-extensor_carpi_ulnaris'],
  [/abductor pollicis longus/, 'muscle-abductor_pollicis_longus'],
  [/extensor pollicis brevis/, 'muscle-extensor_pollicis_brevis'],

  // Hand
  [/abductor pollicis brevis|flexor pollicis brevis|opponens pollicis|adductor pollicis/, 'muscle-thenar_muscles'],
  [/digiti minimi.*of hand/, 'muscle-hypothenar_muscles'],
  [/lumbrical muscles of hand|interossei muscles of hand|palmar interossei/, 'muscle-lumbricals_interossei'],

  // Abs. The rectus abdominis is one muscle; the navel splits "upper" and "lower" abs,
  // about 40% of the way up from the pubic bone.
  [/rectus abdominis/, { splitAt: 0.4, below: 'muscle-rectus_abdominis_lower', above: 'muscle-rectus_abdominis_upper' }],
  [/external abdominal oblique/, 'muscle-external_oblique'],

  // Neck
  [/sternocleidomastoid/, 'muscle-sternocleidomastoid'],
  [/scalenus/, 'muscle-scalenes'],
  [/splenius capitis/, 'muscle-splenius_capitis'],
  [/levator scapulae/, 'muscle-levator_scapulae'],

  // Trapezius. Z-Anatomy has the upper and lower parts' names swapped: its "ascending part"
  // is the upper trapezius at the neck and its "descending part" sits low on the back
  // (BodyParts3D, which it is based on, has them the right way round). The build
  // checks that "upper" really ends up above "lower".
  [/ascending part of trapezius/, 'muscle-trapezius_upper'],
  [/transverse part of trapezius/, 'muscle-trapezius_middle'],
  [/descending part of trapezius/, 'muscle-trapezius_lower'],
  [/rhomboid major/, 'muscle-rhomboid_major'],
  [/rhomboid minor/, 'muscle-rhomboid_minor'],

  // Back
  [/latissimus dorsi/, 'muscle-latissimus_dorsi'],
  [/teres major/, 'muscle-teres_major'],
  [/iliocostalis (lumborum|thoracis)/, 'muscle-iliocostalis'],
  [/longissimus thoracis/, 'muscle-longissimus'],
  [/spinalis thoracis/, 'muscle-spinalis'],

  // Hips and inner thigh
  [/gluteus maximus/, 'muscle-gluteus_maximus'],
  [/gluteus medius/, 'muscle-gluteus_medius'],
  [/tensor fasciae latae/, 'muscle-tensor_fasciae_latae'],
  [/adductor longus/, 'muscle-adductor_longus'],
  [/adductor magnus/, 'muscle-adductor_magnus'],
  [/gracilis/, 'muscle-gracilis'],
  [/pectineus/, 'muscle-pectineus'],

  // Thigh
  [/rectus femoris/, 'muscle-rectus_femoris'],
  [/vastus lateralis/, 'muscle-vastus_lateralis'],
  [/vastus medialis/, 'muscle-vastus_medialis'],
  [/sartorius/, 'muscle-sartorius'],
  [/long head of biceps femoris/, 'muscle-biceps_femoris_long_head'],
  [/short head of biceps femoris/, 'muscle-biceps_femoris_short_head'],
  [/semitendinosus/, 'muscle-semitendinosus'],
  [/semimembranosus/, 'muscle-semimembranosus'],

  // Lower leg
  [/medial head of gastrocnemius/, 'muscle-gastrocnemius_medial_head'],
  [/lateral head of gastrocnemius/, 'muscle-gastrocnemius_lateral_head'],
  [/soleus/, 'muscle-soleus'],
  [/fibularis longus/, 'muscle-fibularis_longus'],
  [/fibularis brevis/, 'muscle-fibularis_brevis'],
  [/tibialis anterior/, 'muscle-tibialis_anterior'],

  // Visible, but not something you pick exercises for.
  [
    /pyramidalis|sternohyoid|omohyoid|sternothyroid|thyrohyoid|plantaris|calcaneal tendon|extensor digitorum longus|extensor hallucis longus|fibularis tertius|epicranial|frontalis|occipitalis|temporoparietalis|masseter|temporalis|orbicularis|zygomaticus|bucinator|corrugator|depressor|levator (anguli|labii|nasolabialis)|mentalis|nasalis|procerus|risorius|digastric|mylohyoid|stylohyoid|geniohyoid|of foot|hallucis|digitorum brevis|quadratus plantae|plantar interossei/,
    'muscle-other',
  ],
];

/**
 * Some Z-Anatomy muscles include their thin tendon sheets, which lie over other muscles
 * that people need to see and tap. For each entry, the parts of `node` that lie in front
 * of `uncover` (seen from `side`) are cut away.
 */
export interface Trim {
  node: ModelNodeName;
  uncover: ModelNodeName[];
  side: 'front' | 'back';
}

export const TRIMS: Trim[] = [
  // The external oblique's sheet (the front of the rectus sheath) covers the whole six-pack.
  {
    node: 'muscle-external_oblique',
    uncover: ['muscle-rectus_abdominis_upper', 'muscle-rectus_abdominis_lower'],
    side: 'front',
  },
  // The lats' sheet (thoracolumbar aponeurosis) covers the erector spinae at the lower back.
  {
    node: 'muscle-latissimus_dorsi',
    uncover: ['muscle-iliocostalis', 'muscle-longissimus', 'muscle-spinalis'],
    side: 'back',
  },
];

// The other files are matched in two passes: first the mesh's own name (`*_RULES`), then the
// groups it sits in, innermost first (`*_GROUP_RULES`). Group names end in "g" in Z-Anatomy.

/** Bones by name. Left and right copies end in "l" / "r". */
export const BONE_RULES: Rule[] = [
  [/^hyoid bone$/, null],
  [/^mandible$/, 'organ-mandible'],
  [/^(sacrum|coccyx)$/, 'organ-sacrum_coccyx'],
  [/^(first|second|third|fourth|fifth|sixth|seventh|eighth|ninth|tenth|eleventh|twelfth) rib[lr]$|^costal cartilage of/, 'organ-ribs'],
  [/^(manubrium|body) of sternum$|^xiphoid process$/, 'organ-sternum'],
  [/^clavicle[lr]$/, 'organ-clavicle'],
  [/^scapula[lr]$/, 'organ-scapula'],
  [/^humerus[lr]$/, 'organ-humerus'],
  [/^radius[lr]$/, 'organ-radius'],
  [/^ulna[lr]$/, 'organ-ulna'],
  [/^(scaphoid|lunate|triquetrum|pisiform|trapezium|trapezoid|capitate|hamate) bone[lr]$|metacarpal bone[lr]$|finger of hand[lr]$/, 'organ-hand_bones'],
  [/^hip bone[lr]$/, 'organ-hip_bone'],
  [/^femur[lr]$/, 'organ-femur'],
  [/^patella[lr]$/, 'organ-patella'],
  [/^tibia[lr]$/, 'organ-tibia'],
  [/^fibula[lr]$/, 'organ-fibula'],
];

export const BONE_GROUP_RULES: Rule[] = [
  [/^craniumg$/, 'organ-skull'],
  [/^teethg$/, 'organ-teeth'],
  [/^cervical vertebraeg$/, 'organ-cervical_vertebrae'],
  [/^thoracic vertebraeg$/, 'organ-thoracic_vertebrae'],
  [/^lumbar vertebraeg$/, 'organ-lumbar_vertebrae'],
  [/^bones of footg$/, 'organ-foot_bones'],
  // Hidden or not bone.
  [/^(auditory ossiclesg|laryngeal cartilagesg|nasal cartilagesg)$/, null],
];

/** Skin regions that aren't skin surface. */
export const SKIN_EXCLUDE = /hair|nail|perionyx|eponychium|hyponychium|lunula/;

/**
 * Organs, blood vessels, nerves and immune organs, from the visceral, cardiovascular, nervous
 * and lymphoid files. Everything else in those files (small branches, ducts, deep structures)
 * is skipped without a report: there are thousands of such meshes.
 */
export const ORGAN_RULES: Rule[] = [
  // See-through context only.
  [/^(superior|middle|inferior) lobe of (left|right) lung$/, 'organ-lungs'],

  // Thyroid
  [/^thyroid gland$/, 'organ-thyroid_gland'],

  // Liver. The "Liver" mesh is the whole organ, with its eight segments nested inside.
  [/^liver$/, null],
  [/segment of liver \((v|vi|vii|viii)\)$/, 'organ-liver_right_lobe'],
  [/segment of liver \((ii|iii|iv)\)$/, 'organ-liver_left_lobe'],
  [/segment of liver \(i\)$/, 'organ-caudate_lobe'],
  [/^gallbladder$/, 'organ-gallbladder'],

  // Gut. Z-Anatomy's "Jejunum" is the whole coiled small intestine (jejunum and ileum).
  [/^oesophagus$/, 'organ-esophagus'],
  [/^stomach$/, 'organ-stomach'],
  [/^duodenum$/, 'organ-duodenum'],
  [/^jejunum$/, 'organ-small_intestine'],
  [/^vermiform appendix$/, 'organ-appendix'],
  [/^ascending colon$/, 'organ-ascending_colon'],
  [/^transverse colon$/, 'organ-transverse_colon'],
  [/^descending colon$/, 'organ-descending_colon'],
  [/^sigmoid colon$/, 'organ-sigmoid_colon'],
  [/^pancreas$/, 'organ-pancreas'],

  // Heart
  [/^right atrium$/, 'organ-right_atrium'],
  [/^right ventricle$/, 'organ-right_ventricle'],
  [/^left atrium$/, 'organ-left_atrium'],
  [/^left ventricle$/, 'organ-left_ventricle'],
  [/^(left|right) coronary artery$|^anterior interventricular artery$|^circumflex artery of heart$|^right inferolateral branch of right coronary artery$/, 'organ-coronary_arteries'],

  // Arteries. Branches are nested inside the vessel they come from; only the main ones are kept.
  [/^(ascending aorta|aortic arch|thoracic aorta|abdominal aorta|brachiocephalic trunk)$/, 'organ-aorta'],
  [/^(pulmonary trunk|(left|right) pulmonary artery)$/, 'organ-pulmonary_arteries'],
  [/^(left|right) common carotid artery$|^(internal|external) carotid artery[lr]$/, 'organ-carotid_arteries'],
  [/^(left|right) subclavian artery$|^axillary artery[lr]$/, 'organ-subclavian_axillary_arteries'],
  [/^brachial artery[lr]$/, 'organ-brachial_artery'],
  [/^(radial|ulnar) artery[lr]$/, 'organ-radial_ulnar_arteries'],
  [/^(common|external|internal) iliac artery[lr]$/, 'organ-iliac_arteries'],
  [/^(deep )?femoral artery[lr]$/, 'organ-femoral_artery'],
  [/^(popliteal|anterior tibial|posterior tibial|fibular) artery[lr]$/, 'organ-popliteal_tibial_arteries'],

  // Veins
  [/^superior vena cava$|^inferior vena cava \((thoracic|abdominal) part\)$|^(left|right) brachiocephalic vein$/, 'organ-venae_cavae'],
  [/^(internal|external|anterior) jugular vein[lr]$/, 'organ-jugular_veins'],
  [/^(left|right) subclavian vein$|^(axillary|cephalic|basilic|median cubital) vein[lr]$|^brachial veins[lr]$/, 'organ-arm_veins'],
  [/^(common|external|internal) iliac vein[lr]$/, 'organ-iliac_veins'],
  [/^(deep )?femoral vein[lr]$/, 'organ-femoral_vein'],
  [/^(great|small) saphenous vein[lr]$/, 'organ-saphenous_veins'],
  [/^popliteal vein[lr]$|^(anterior|posterior) tibial veins[lr]$/, 'organ-popliteal_tibial_veins'],

  // Eyes
  [/^sclera[lr]$/, 'organ-sclera'],
  [/^cornea[lr]$/, 'organ-cornea'],
  [/^iris[lr]$/, 'organ-iris'],
  [/^lens[lr]$/, 'organ-lens'],
  [/^retina[lr]$/, 'organ-retina'],
  [/^optic nerve \(ii\)[lr]$/, 'organ-optic_nerve'],

  // Nerves. The spinal cord's outer surface is its white matter.
  [/^white matter of spinal cord$/, 'organ-spinal_cord'],
  [/^sciatic nerve[lr]$/, 'organ-sciatic_nerve'],
  [/^median nerve[lr]$/, 'organ-median_nerve'],

  // Brain. The surface comes as one patch per fold, grouped by lobe (see the group rules).
  // The patches lining the grooves between lobes are given to the lobe they mostly belong to.
  // Nuclei sit deep inside and are never visible.
  [/nucle(us|i)\b/, null],
  [/^central sulcus[lr]$/, 'organ-frontal_lobe'],
  [/^(subparietal sulcus|sulcus interm prim-jensen)[lr]$/, 'organ-parietal_lobe'],
  [/^(lat fis-post|collateral sulcus)[lr]$/, 'organ-temporal_lobe'],
  [/^(parieto-occipital sulcus|anterior occipital sulcus\*|posterior transverse collateral sulcus)[lr]$/, 'organ-occipital_lobe'],
  [/^circular sulcus of insula[lr]$/, 'organ-insula'],

  // Immune organs
  [/^spleen$/, 'organ-spleen'],
  [/^(left|right) lobe of thymus$/, 'organ-thymus'],
  [/^palatine tonsil[lr]$/, 'organ-palatine_tonsils'],
];

export const ORGAN_GROUP_RULES: Rule[] = [
  [/^frontal lobeg$/, 'organ-frontal_lobe'],
  [/^parietal lobeg$/, 'organ-parietal_lobe'],
  [/^temporal lobeg$/, 'organ-temporal_lobe'],
  [/^occipital lobeg$/, 'organ-occipital_lobe'],
  [/^limbic lobeg$/, 'organ-limbic_lobe'],
  [/^insulag$/, 'organ-insula'],
  [/^cerebellumg$/, 'organ-cerebellum'],
  [/^brainstemg$/, 'organ-brainstem'],
  // Lymph nodes, by region.
  [/^lymph nodes of (head|neck)g$/, 'organ-head_neck_lymph_nodes'],
  [/^lymph nodes of upper limbg$/, 'organ-upper_limb_lymph_nodes'],
  [/^thoracic lymph nodesg$/, 'organ-thoracic_lymph_nodes'],
  [/^(abdominal|pelvic) lymph nodesg$/, 'organ-abdominal_pelvic_lymph_nodes'],
  [/^lymph nodes of lower limbg$/, 'organ-lower_limb_lymph_nodes'],
];

/**
 * Nodes made of many touching patches, welded into one surface before simplifying.
 * The brain parts also touch each other, so their borders are kept in place.
 */
export const WELDED_NODES = new Set<ModelNodeName>([
  'skin',
  'organ-frontal_lobe',
  'organ-parietal_lobe',
  'organ-temporal_lobe',
  'organ-occipital_lobe',
  'organ-limbic_lobe',
  'organ-insula',
  'organ-cerebellum',
  'organ-brainstem',
]);
