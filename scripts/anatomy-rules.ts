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
  // Tendon sheets that lie on top of the muscles, like the IT band down the outer thigh. They're
  // drawn as a pale film, and taps pass through them. The sheets over the palm and the bands
  // around the wrists and ankles are left out: they wrapped the hands and feet like gloves.
  [/iliotibial tract|linea alba|inguinal ligament|patellar retinaculum/, 'muscle-sheets'],

  // Things in the muscle file that aren't muscles.
  [/bursa|tendon sheath|fibrous sheath|fascia(?!e latae)|cross section|septum|synovial|ligament|tarsus|tendinous ring|trochlea|iliopectineal arch|(palmar|plantar) aponeurosis|retinacul/, null],
  // Muscles that are never seen (around the eyes, in the throat, the pelvic floor, inside the rib
  // cage), or thin sheets that would hide the muscles people tap.
  [/^(superior|inferior|lateral|medial) rectus muscle|^(superior|inferior) oblique muscle|levator palpebrae/, null],
  [/internal intercostal|innermost intercostal|diaphragm|transversus thoracis|levatores|pharyn|arytenoid|crico|thyro-|epiglott|glossus|palat|uvul|levator ani|coccygeus|pubo-analis|anal sphincter|iliococcygeus|pubococcygeus/, null],
  [/interspinal|intertransvers|serratus posterior|pterygoid|platysma/, null],

  // Chest
  [/clavicular head of pectoralis major/, 'muscle-pec_major_clavicular'],
  [/sternocostal head of pectoralis major/, 'muscle-pec_major_sternocostal'],
  [/abdominal part of pectoralis major/, 'muscle-pec_major_abdominal'],
  [/serratus anterior/, 'muscle-serratus_anterior'],
  [/pectoralis minor/, 'muscle-pec_minor'],

  // Shoulders
  [/clavicular part of deltoid/, 'muscle-deltoid_anterior'],
  [/acromial part of deltoid/, 'muscle-deltoid_lateral'],
  [/spinal part of deltoid/, 'muscle-deltoid_posterior'],
  [/supraspinatus/, 'muscle-supraspinatus'],
  [/infraspinatus/, 'muscle-infraspinatus'],
  [/teres minor/, 'muscle-teres_minor'],
  [/subscapularis/, 'muscle-subscapularis'],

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
  [/flexor digitorum profundus/, 'muscle-flexor_digitorum_profundus'],
  [/^supinator/, 'muscle-supinator'],

  // Hand
  [/abductor pollicis brevis|flexor pollicis brevis|opponens pollicis|adductor pollicis/, 'muscle-thenar_muscles'],
  [/digiti minimi.*of hand/, 'muscle-hypothenar_muscles'],
  [/lumbrical muscles of hand|interossei muscles of hand|palmar interossei/, 'muscle-lumbricals_interossei'],

  // Abs. The rectus abdominis is one muscle; the navel splits "upper" and "lower" abs,
  // about 40% of the way up from the pubic bone.
  [/rectus abdominis/, { splitAt: 0.4, below: 'muscle-rectus_abdominis_lower', above: 'muscle-rectus_abdominis_upper' }],
  [/external abdominal oblique/, 'muscle-external_oblique'],
  [/internal abdominal oblique/, 'muscle-internal_oblique'],
  [/transversus abdominis/, 'muscle-transversus_abdominis'],
  [/psoas|iliacus/, 'muscle-iliopsoas'],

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
  [/quadratus lumborum/, 'muscle-quadratus_lumborum'],

  // Hips and inner thigh. The adductor minimus is the top part of the adductor magnus.
  [/gluteus maximus/, 'muscle-gluteus_maximus'],
  [/gluteus medius/, 'muscle-gluteus_medius'],
  [/gluteus minimus/, 'muscle-gluteus_minimus'],
  [/piriformis|obturator|gemellus|quadratus femoris/, 'muscle-deep_hip_rotators'],
  [/tensor fasciae latae/, 'muscle-tensor_fasciae_latae'],
  [/adductor longus/, 'muscle-adductor_longus'],
  [/adductor brevis/, 'muscle-adductor_brevis'],
  [/adductor (magnus|minimus)/, 'muscle-adductor_magnus'],
  [/gracilis/, 'muscle-gracilis'],
  [/pectineus/, 'muscle-pectineus'],

  // Thigh
  [/rectus femoris/, 'muscle-rectus_femoris'],
  [/vastus lateralis/, 'muscle-vastus_lateralis'],
  [/vastus medialis/, 'muscle-vastus_medialis'],
  [/vastus intermedius/, 'muscle-vastus_intermedius'],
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
  [/tibialis posterior/, 'muscle-tibialis_posterior'],

  // Visible, but not something you pick exercises for, by how deep they lie. On top: the face,
  // the straps at the front of the neck, and the top and sole of the foot.
  [
    /epicranial|frontalis|occipitalis|temporoparietalis|orbicularis|zygomaticus|corrugator|depressor|levator (anguli|labii|nasolabialis)|mentalis|nasalis|procerus|risorius|sternohyoid|omohyoid|(extensor|abductor) (digitorum|hallucis) brevis|abductor hallucis|abductor digiti minimi of foot/,
    'muscle-other-1',
  ],
  // Under those: the jaw muscles, the calf and shin muscles next to the tappable ones, and the
  // tendons they share.
  [
    /masseter|temporalis|bucinator|digastric|mylohyoid|stylohyoid|sternothyroid|thyrohyoid|pyramidalis|subclavius|plantaris|calcaneal tendon|extensor digitorum longus|fibularis tertius|flexor digitorum brevis|flexor digiti minimi of foot/,
    'muscle-other-2',
  ],
  // Against the bones: the small muscles along the spine and in the neck, the deep calf, forearm
  // and foot muscles, and the muscles between the ribs.
  [
    /geniohyoid|multifidus|rotatores|semispinalis|longissimus (capitis|colli)|spinalis (capitis|colli)|iliocostalis colli|splenius colli|longus (colli|capitis)|(rectus|obliquus) .*capitis|external intercostal|flexor digitorum longus|flexor hallucis|extensor hallucis longus|popliteus|flexor pollicis longus|pronator quadratus|extensor indicis|extensor pollicis longus|of foot|quadratus plantae|plantar interossei|adductor hallucis/,
    'muscle-other-3',
  ],
];

/**
 * Muscle meshes kept even though they sit inside another mesh in the file (where they would
 * normally be overlays): the IT band inside the tensor fasciae latae, and the like.
 */
export const NESTED_MUSCLES = /iliotibial tract|inguinal ligament|tendon of extensor digitorum longus|adductor minimus/;

/** Muscle meshes that are all tendon or aponeurosis, drawn pale from end to end. */
export const TENDON_MESHES = /tendon|aponeurosis|iliotibial tract|linea alba|ligament|retinacul/;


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
  // The internal oblique's sheet runs in front of the six-pack too, under the external oblique's.
  {
    node: 'muscle-internal_oblique',
    uncover: ['muscle-rectus_abdominis_upper', 'muscle-rectus_abdominis_lower'],
    side: 'front',
  },
  // So does the transversus abdominis', low on the belly.
  {
    node: 'muscle-transversus_abdominis',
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
 * and lymphoid files. The smaller vessel and nerve branches go to the detail networks by group
 * (see the group rules); everything else in those files (ducts, valves, deep structures) is
 * skipped without a report: there are hundreds of such meshes.
 */
export const ORGAN_RULES: Rule[] = [
  // Lungs, by lobe, and the airways: the windpipe and the bronchi, which branch inside the lungs.
  [/^(superior|middle|inferior) lobe of right lung$/, 'organ-right_lung'],
  [/^(superior|inferior) lobe of left lung$/, 'organ-left_lung'],
  [/^trachea$|bronchus/, 'organ-trachea_bronchi'],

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

  // Hormone glands. The pituitary comes as its two lobes.
  [/^hypothalamus$/, 'organ-hypothalamus'],
  [/^(adeno|neuro)hypophysis$/, 'organ-pituitary_gland'],
  [/^pineal gland$/, 'organ-pineal_gland'],
  [/^(superior|inferior) parathyroid gland[lr]$/, 'organ-parathyroid_glands'],
  [/^suprarenal gland[lr]$/, 'organ-adrenal_glands'],

  // Mouth. The salivary glands with the ducts that carry saliva into the mouth.
  [/^tongue$/, 'organ-tongue'],
  [/^(parotid|submandibular|sublingual) gland[lr]$|^\(accessory parotid gland\)[lr]$|^(parotid|submandibular) duct[lr]$/, 'organ-salivary_glands'],

  // Kidneys, each with the funnel inside it that collects the urine. The male urethra runs through
  // the prostate and penis, so it's left out with them.
  [/^(kidney|renal pelvis)[lr]$/, 'organ-kidneys'],
  [/^ureter[lr]$/, 'organ-ureters'],
  [/^urinary bladder$/, 'organ-urinary_bladder'],

  // Male reproductive organs (the female ones are made by the build). Each testis with the
  // epididymis on its back; each vas deferens with the ejaculatory duct it ends in.
  [/^(testis|epididymis)[lr]$/, 'organ-testes'],
  [/^(ductus deferens|ejaculatory duct)[lr]$/, 'organ-vas_deferens'],
  [/^seminal gland[lr]$/, 'organ-seminal_vesicles'],
  [/^prostate$/, 'organ-prostate'],
  // The vessels and nerves of the penis, the testes and the scrotum only a man's body has (a
  // woman's external pudendal vessels and genital nerve are small branches to the labia, which the
  // source doesn't have); the rest of the networks are everyone's.
  [/^(deep|dorsal) artery of penis[lr]$|testicular artery|superficial external pudendal artery/, 'detail-arteries--male'],
  [/dorsal veins? of penis|testicular vein|external pudendal veins/, 'detail-veins--male'],
  [/^genital branch of genitofemoral nerve[lr]$/, 'detail-nerves--male'],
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
  // Every other branch of the vessels and nerves, down to the fingers and the face, as one
  // network each. Branches sit inside the vessel or nerve they come from, so the name rules
  // above get the main ones first. The heart's valves and the nerve tracts inside the spinal
  // cord are in other groups and stay out.
  [/^(systemic|pulmonary) arteriesg$|^arteries of heartg$/, 'detail-arteries'],
  [/^(systemic|pulmonary|cardiac) veinsg$/, 'detail-veins'],
  [/^(spinal|cranial) nervesg$|^autonomic division of peripheral nervous systemg$|^roots of nervesg$|^gangliag$/, 'detail-nerves'],
];

/**
 * The veins the lymphatic vessels of the arms and legs run beside, and how many run beside each
 * (see scripts/lib/lymphatics.ts). The ones beside the great saphenous vein are the most numerous.
 */
export const LYMPH_VEINS: [pattern: RegExp, vessels: number][] = [
  [/^great saphenous vein[lr]$/, 3],
  [/^small saphenous vein[lr]$/, 1],
  [/^femoral vein[lr]$/, 1],
  [/^basilic vein[lr]$/, 2],
  [/^cephalic vein[lr]$/, 1],
  [/^brachial veins[lr]$/, 1],
];

/**
 * Tubes the source models as a wall around a hollow, an outer and an inner surface a millimeter or
 * two apart: only the outer one is kept, capped at the ends (see scripts/lib/repairs.ts).
 */
export const WALLED_TUBES: ModelNodeName[] = [
  'organ-esophagus',
  'organ-ascending_colon',
  'organ-transverse_colon',
  'organ-descending_colon',
  'organ-sigmoid_colon',
];

/**
 * How firmly parts hold their shape where they overlap others in the source, for pushing them
 * apart (see scripts/lib/overlaps.ts): of two overlapping parts the softer gives way, taking the
 * other's shape where they meet, and equally firm ones meet halfway. Bones push the organs but not
 * the vessels, which pass through them in places (the carotid canal). Parts left out stay as they
 * are: the brain, whose lobes meet along open borders; the eyes, nested by design; the nerves,
 * lymph nodes (moved as a whole instead) and the fine branches.
 */
export const FIRMNESS: Partial<Record<ModelNodeName, number>> = {
  'organ-ribs': 10,
  'organ-sternum': 10,
  'organ-clavicle': 10,
  'organ-cervical_vertebrae': 10,
  'organ-thoracic_vertebrae': 10,
  'organ-lumbar_vertebrae': 10,
  'organ-sacrum_coccyx': 10,
  'organ-hip_bone': 10,
  // Arteries, and the windpipe with its rings of cartilage.
  'organ-aorta': 4,
  'organ-pulmonary_arteries': 4,
  'organ-coronary_arteries': 4,
  'organ-carotid_arteries': 4,
  'organ-subclavian_axillary_arteries': 4,
  'organ-brachial_artery': 4,
  'organ-radial_ulnar_arteries': 4,
  'organ-iliac_arteries': 4,
  'organ-femoral_artery': 4,
  'organ-popliteal_tibial_arteries': 4,
  'organ-trachea_bronchi': 4,
  // Veins flatten against the arteries beside them.
  'organ-venae_cavae': 3,
  'organ-jugular_veins': 3,
  'organ-arm_veins': 3,
  'organ-iliac_veins': 3,
  'organ-femoral_vein': 3,
  'organ-saphenous_veins': 3,
  'organ-popliteal_tibial_veins': 3,
  'organ-right_atrium': 2.5,
  'organ-right_ventricle': 2.5,
  'organ-left_atrium': 2.5,
  'organ-left_ventricle': 2.5,
  'organ-liver_right_lobe': 2,
  'organ-liver_left_lobe': 2,
  'organ-caudate_lobe': 2,
  'organ-spleen': 2,
  'organ-pancreas': 2,
  'organ-thyroid_gland': 2,
  'organ-right_lung': 1.5,
  'organ-left_lung': 1.5,
  'organ-thymus': 1.5,
  'organ-esophagus': 1.5,
  'organ-stomach': 1,
  'organ-duodenum': 1,
  'organ-small_intestine': 1,
  'organ-appendix': 1,
  'organ-ascending_colon': 1,
  'organ-transverse_colon': 1,
  'organ-descending_colon': 1,
  'organ-sigmoid_colon': 1,
  'organ-gallbladder': 1,
};

/**
 * Parts that overlap because they join, or run into each other by design, and stay as they are.
 * Joins at an opening (a vessel's branch, the gut's ends) are found on their own (see
 * scripts/lib/overlaps.ts); these join where neither has one.
 */
export const JOINED: [ModelNodeName, ModelNodeName][] = [
  // The gut, end to end.
  ['organ-esophagus', 'organ-stomach'],
  ['organ-stomach', 'organ-duodenum'],
  ['organ-appendix', 'organ-ascending_colon'],
  ['organ-ascending_colon', 'organ-transverse_colon'],
  ['organ-transverse_colon', 'organ-descending_colon'],
  ['organ-descending_colon', 'organ-sigmoid_colon'],
  // The liver's lobes are cut from one organ.
  ['organ-liver_right_lobe', 'organ-liver_left_lobe'],
  ['organ-liver_right_lobe', 'organ-caudate_lobe'],
  ['organ-liver_left_lobe', 'organ-caudate_lobe'],
  // The airways and arteries branching inside the lungs.
  ['organ-trachea_bronchi', 'organ-right_lung'],
  ['organ-trachea_bronchi', 'organ-left_lung'],
  ['organ-pulmonary_arteries', 'organ-right_lung'],
  ['organ-pulmonary_arteries', 'organ-left_lung'],
  // The great vessels leaving and entering the heart, and the coronary arteries leaving the aorta.
  ['organ-left_ventricle', 'organ-aorta'],
  ['organ-right_ventricle', 'organ-pulmonary_arteries'],
  ['organ-right_atrium', 'organ-venae_cavae'],
  ['organ-coronary_arteries', 'organ-aorta'],
  // The thymus is a plate a few millimeters thick that the source runs a centimeter into the great
  // vessels: too thin to be dented that far, so it's left lying across them.
  ['organ-thymus', 'organ-pulmonary_arteries'],
  ['organ-thymus', 'organ-aorta'],
];

/**
 * In the nervous file, meshes inside another mesh are overlays, except in these groups, where
 * they are the branches of the nerve they sit in.
 */
export const NESTED_NERVE_GROUPS = /^peripheral nervous systemg$/;

/**
 * The liver's lobes, made of its segments, which the source models one by one, so their surfaces
 * step and groove where they meet. Each lobe's segments are joined into one closed surface (the walls
 * between them dropped, the cracks filled), which is then wrapped onto the source's whole liver, a
 * single smooth surface (see scripts/lib/repairs.ts).
 */
export const SEGMENTED_NODES = new Set<ModelNodeName>(['organ-liver_right_lobe', 'organ-liver_left_lobe', 'organ-caudate_lobe']);

/**
 * The skin of the male genitals (the penis and scrotum), kept apart from the rest of the skin so
 * a woman's body can show hers instead (see scripts/lib/femaleOrgans.ts).
 */
export const MALE_GENITAL_SKIN = /^urogenital region[lr]$/;

/**
 * Nodes made of many touching patches, welded into one surface before simplifying.
 * The brain parts also touch each other, and the skin the genitals, so their borders are kept in place.
 */
export const WELDED_NODES = new Set<ModelNodeName>([
  'skin',
  'skin--male',
  'organ-frontal_lobe',
  'organ-parietal_lobe',
  'organ-temporal_lobe',
  'organ-occipital_lobe',
  'organ-limbic_lobe',
  'organ-insula',
  'organ-cerebellum',
  'organ-brainstem',
]);
