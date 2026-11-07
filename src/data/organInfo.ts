// What each part of the body does, in a few sentences, and the nutrients it relies on most.
// Shown when a part is picked on the 3D body. Kept apart from organs.ts so the 3D viewer
// doesn't load all this text.
//
// Like bodyMap.ts, the nutrient roles follow well-established science (NIH Office of Dietary
// Supplements, EU-authorised health claims). Keep the wording modest: nutrients *support
// normal function*; they don't treat or cure anything. Nutrients we have no food data for
// (iodine, fluoride, lutein) are mentioned in the text instead.

import { BODY_AREA_BY_ID } from './bodyMap';
import type { NutrientKey } from './nutrients';
import { ORGAN_PART_BY_ID, type OrganPartId } from './organs';

export interface Need {
  key: NutrientKey;
  why: string;
}

interface OrganInfo {
  /** What it is and does, in plain words. */
  about: string;
  /**
   * The nutrients this part relies on most, and any worth keeping low. Without it, the part
   * uses its body area's list (bodyMap.ts).
   */
  needs?: Need[];
}

// Needs shared by several parts.
const BONE_MARROW: Need[] = [
  { key: 'calcium', why: 'The main mineral that makes the bone hard.' },
  { key: 'vitaminD', why: 'Lets your gut absorb the calcium bone is made of.' },
  { key: 'iron', why: 'Its red marrow uses iron to build hemoglobin for new red blood cells.' },
  { key: 'folate', why: 'Needed by the marrow to make new blood cells.' },
  { key: 'vitaminB12', why: 'Needed by the marrow to make healthy red blood cells.' },
];

const NERVE: Need[] = [
  { key: 'vitaminB12', why: 'Keeps the protective coating of nerves healthy. Running low can cause numbness and tingling.' },
  { key: 'thiamin', why: 'Nerve cells need it to turn glucose into energy.' },
  { key: 'vitaminB6', why: 'Helps make the messengers nerves use. Very high doses from supplements can harm nerves, though.' },
  { key: 'vitaminE', why: 'Protects nerve cell membranes from damage.' },
];

const ARTERY_HEALTH: Need[] = [
  { key: 'potassium', why: 'Helps keep blood pressure in a healthy range.' },
  { key: 'fiber', why: 'Soluble fiber helps lower LDL cholesterol, the kind that builds plaque.' },
  { key: 'omega3', why: 'EPA and DHA support normal heart and blood vessel function.' },
  { key: 'sodium', why: 'Too much raises blood pressure, which strains artery walls.' },
  { key: 'saturatedFat', why: 'Raises LDL cholesterol, which can build up as plaque.' },
  { key: 'transFat', why: 'Raises LDL and lowers HDL cholesterol.' },
];

const VESSEL_WALL: Need[] = [
  { key: 'vitaminC', why: 'Needed to make the collagen that keeps vessel walls strong.' },
  { key: 'copper', why: 'Needed to link the collagen and elastic fibers that make vessel walls strong and stretchy.' },
  { key: 'protein', why: 'Provides the building blocks for collagen and elastin.' },
];

const LIVER: Need[] = [
  { key: 'choline', why: 'Needed to move fat out of the liver. Too little can lead to fatty liver.' },
  { key: 'protein', why: 'Provides the amino acids the liver uses to make blood proteins and repair itself.' },
  { key: 'sugars', why: 'Lots of added sugar, especially fructose, is turned into fat in the liver.' },
  { key: 'saturatedFat', why: 'Diets high in it are linked to more fat building up in the liver.' },
];

const LYMPH_NODE: Need[] = [
  { key: 'zinc', why: 'Needed for immune cells to develop and work.' },
  { key: 'vitaminC', why: 'Supports immune cells and protects them from damage.' },
  { key: 'vitaminA', why: 'Helps immune cells respond to infections.' },
  { key: 'protein', why: 'Antibodies and immune cells are built from protein.' },
];

const MALE_REPRODUCTION: Need[] = [
  { key: 'zinc', why: 'Supports normal fertility, and helps keep testosterone at normal levels.' },
  { key: 'selenium', why: 'Needed to make healthy sperm.' },
];

/** The general description at the top of the Bones layer. */
export const SKELETON_ABOUT =
  'The adult skeleton has 206 bones. Besides holding you up and protecting your organs, bones store almost all of your body’s calcium and make blood cells in their marrow. They’re living tissue, constantly rebuilt: about a tenth of the adult skeleton is replaced every year.';

export const ORGAN_INFO: Record<OrganPartId, OrganInfo> = {
  // ---------------------------------------------------------------------------
  // Bones and teeth. Most use the bones area's list (calcium, vitamin D, vitamin K, ...).

  skull: {
    about:
      'The skull is 22 bones. Eight form the cranium, a helmet around the brain, and 14 shape the face. All but the jaw are joined by tight, wavy seams called sutures, which let a baby’s head grow and then lock the bones together.',
  },
  mandible: {
    about:
      'The lower jaw, the only skull bone that moves, and the largest and strongest bone of the face. It holds the lower teeth, and powerful chewing muscles pull on it to bite and grind food.',
  },
  teeth: {
    about:
      'Adults have 32 teeth. Each has a crown of enamel, the hardest substance in the body, over softer dentin and a living pulp with nerves and blood vessels. Enamel can’t grow back: mouth bacteria turn sugar into acid that dissolves it, and fluoride (from toothpaste and often tap water) helps it resist.',
    needs: [
      { key: 'calcium', why: 'Builds the mineral in enamel and dentin.' },
      { key: 'phosphorus', why: 'Pairs with calcium to form tooth mineral.' },
      { key: 'vitaminD', why: 'Helps you absorb the calcium teeth are made of.' },
      { key: 'vitaminC', why: 'Keeps the gums that hold your teeth healthy.' },
      { key: 'sugars', why: 'Mouth bacteria turn sugar into acid that eats away enamel.' },
    ],
  },
  cervical_vertebrae: {
    about:
      'Seven vertebrae hold up your head, which weighs about 5 kg. The top two, the atlas and the axis, let you nod and turn your head, and small holes in their sides carry arteries up to the back of the brain.',
  },
  thoracic_vertebrae: {
    about:
      'Twelve vertebrae in the upper and middle back, one for each pair of ribs. Joined to the ribs, this part of the spine is stiffer than the neck or lower back, which helps shield the heart and lungs.',
  },
  lumbar_vertebrae: {
    about:
      'The five largest vertebrae, built to carry the weight of everything above them. The discs between them take a lot of load, which is why the lower back is the most common place for back pain and slipped discs.',
  },
  sacrum_coccyx: {
    about:
      'The sacrum is five vertebrae fused into one triangular bone that joins the spine to the pelvis. Below it, the coccyx or tailbone is a few tiny fused vertebrae that anchor the muscles of the pelvic floor.',
  },
  ribs: {
    about:
      'Twelve pairs of ribs curve from the spine around to the front. The top seven pairs join the breastbone through flexible cartilage, so the chest can expand when you breathe; the last two pairs, the floating ribs, don’t reach the front at all.',
  },
  sternum: {
    about:
      'The breastbone, a flat bone at the front of the chest where the upper ribs attach. Like other flat bones, it’s filled with red marrow, which keeps making blood cells throughout life.',
    needs: BONE_MARROW,
  },
  clavicle: {
    about:
      'The collarbone is the only bony link between the arm and the trunk, holding the shoulder out to the side. It’s one of the most often broken bones, usually from a fall onto the shoulder or an outstretched hand.',
  },
  scapula: {
    about:
      'The shoulder blade, a flat triangle that glides over the back of the ribs. Seventeen muscles attach to it, including the rotator cuff, so it steers every movement of the shoulder.',
  },
  humerus: {
    about:
      'The upper-arm bone. Its rounded head sits in a shallow socket of the shoulder blade, giving the shoulder the widest range of motion of any joint, but also the least stability. The “funny bone” is a nerve running past its elbow end.',
  },
  radius: {
    about:
      'The forearm bone on the thumb side. It rolls around the ulna so you can turn your palm up and down. Its lower end is the most often broken bone in the arm, usually from a fall onto the hand.',
  },
  ulna: {
    about:
      'The forearm bone on the little-finger side. Its hooked upper end forms the point of the elbow and locks around the humerus like a hinge.',
  },
  hand_bones: {
    about:
      'Each hand has 27 bones: 8 small carpals in the wrist, 5 metacarpals in the palm and 14 phalanges in the fingers. Your two hands and two feet together hold more than half the bones in your body.',
  },
  hip_bone: {
    about:
      'Each hip bone is three bones, the ilium, ischium and pubis, that fuse by early adulthood. With the sacrum they form the pelvis, which passes the weight of your upper body to your legs. It holds a large share of your red bone marrow, where blood cells are made.',
    needs: BONE_MARROW,
  },
  femur: {
    about:
      'The thigh bone, the longest and strongest bone in the body, about a quarter of your height. Its ball-shaped head fits deep into the hip socket. A “broken hip” is usually a break near the top of the femur, most often in older people with weak bones.',
  },
  patella: {
    about:
      'The kneecap is a bone that sits inside the tendon of the thigh muscles. It works like a pulley, giving them more leverage to straighten the knee, and shields the front of the joint.',
  },
  tibia: {
    about:
      'The shin bone carries almost all of your weight from the knee to the ankle. Its front edge lies just under the skin, which is why a knock to the shin hurts so much.',
  },
  fibula: {
    about:
      'The thin bone on the outside of the lower leg. It carries little weight; it mainly anchors muscles and forms the outer knob of the ankle.',
  },
  foot_bones: {
    about:
      'Each foot has 26 bones and about 30 joints, arranged in arches that work like springs when you walk and run. The heel bone, the calcaneus, is the largest.',
  },

  // ---------------------------------------------------------------------------
  // Brain and nerves. The lobes use the brain area's list (omega-3, B12, choline, ...).

  frontal_lobe: {
    about:
      'The largest lobe, behind your forehead. It plans, makes decisions, controls impulses and keeps your attention, and the strip at its back, the motor cortex, sends the commands that move your muscles. It’s the last part of the brain to finish maturing, in your mid-20s.',
  },
  parietal_lobe: {
    about:
      'At the top of the head, behind the frontal lobe. It processes touch, temperature and pain, and builds your sense of where your body is in space, which lets you reach for things without looking.',
  },
  temporal_lobe: {
    about:
      'On each side, by the ears. It processes sound, helps you understand language and recognize faces, and holds the hippocampus, which turns experiences into new memories.',
  },
  occipital_lobe: {
    about:
      'At the back of the head: the brain’s visual center. It turns the signals from your eyes into shapes, colors and movement, which is why a hard knock to the back of the head can make you “see stars”.',
  },
  limbic_lobe: {
    about:
      'A ring of brain on the inner side of each half, wrapped around its center. It’s part of the limbic system, which links emotions, memory and motivation.',
  },
  insula: {
    about:
      'Folded deep inside the side of the brain, hidden under the other lobes. It senses the state of your body, like a racing heart or an empty stomach, and is involved in taste, disgust and empathy.',
  },
  cerebellum: {
    about:
      'The “little brain” at the back, under the main lobes. It fine-tunes movement, balance and posture, and helps you learn skills like riding a bike. It holds more than half of all the brain’s nerve cells.',
  },
  brainstem: {
    about:
      'Joins the brain to the spinal cord and runs what you never have to think about: breathing, heart rate, blood pressure, swallowing and sleep. Most of the nerves of the face and head start here.',
  },
  spinal_cord: {
    about:
      'A bundle of nerves about 45 cm long, protected inside the spine. It carries signals between the brain and the body, and handles fast reflexes on its own, like pulling your hand away from something hot.',
    needs: NERVE,
  },
  sciatic_nerve: {
    about:
      'The longest and widest nerve in the body, about as thick as a thumb where it starts. It runs from the lower back down the back of each leg and controls most of the leg’s muscles. Pain shooting down the leg when it’s pinched is called sciatica.',
    needs: NERVE,
  },
  median_nerve: {
    about:
      'Runs down the middle of the arm into the hand, where it moves the thumb and gives feeling to the thumb and first fingers. At the wrist it passes through the narrow carpal tunnel, where swelling can squeeze it and cause tingling and numbness.',
    needs: NERVE,
  },

  // ---------------------------------------------------------------------------
  // Eyes

  sclera: {
    about:
      'The tough white outer coat that gives the eye its shape and protects what’s inside. It’s made mostly of collagen, and the six muscles that move the eye attach to it.',
    needs: [
      { key: 'vitaminC', why: 'Needed to make collagen, the main material of the sclera.' },
      { key: 'protein', why: 'Provides the building blocks for collagen.' },
    ],
  },
  cornea: {
    about:
      'The clear dome at the front of the eye. It does about two-thirds of the eye’s focusing and has no blood vessels: it takes oxygen straight from the air and nutrients from tears and the fluid behind it.',
    needs: [
      {
        key: 'vitaminA',
        why: 'Keeps the cornea and the tear film moist and healthy. A severe lack can scar the cornea, a leading cause of preventable blindness in children worldwide.',
      },
      { key: 'zinc', why: 'Helps your body use vitamin A.' },
    ],
  },
  iris: {
    about:
      'The colored ring of muscle that widens and narrows the pupil to control how much light gets in. Its pattern is unique to you, and even differs between your two eyes.',
  },
  lens: {
    about:
      'A clear, flexible disc behind the iris that changes shape to focus near or far. It stiffens with age, which is why most people need reading glasses after about 40, and clouds over in a cataract.',
    needs: [
      { key: 'vitaminC', why: 'The lens holds a lot of vitamin C, an antioxidant that helps protect its proteins.' },
      { key: 'vitaminE', why: 'Another antioxidant that helps protect the lens.' },
      { key: 'riboflavin', why: 'Helps keep vision normal.' },
    ],
  },
  retina: {
    about:
      'A thin layer of light-sensing cells lining the back of the eye: rods for dim light and cones for color and detail. Its center, the macula, gives you sharp central vision, and collects pigments from leafy greens and egg yolks (lutein and zeaxanthin).',
    needs: [
      { key: 'vitaminA', why: 'Forms rhodopsin, the pigment rods use to see in dim light. Night blindness is an early sign of too little.' },
      { key: 'omega3', why: 'DHA is a major building block of the retina’s light-sensing cells.' },
      { key: 'zinc', why: 'Concentrated in the retina, where it helps use vitamin A.' },
      { key: 'riboflavin', why: 'Helps keep vision normal.' },
    ],
  },
  optic_nerve: {
    about:
      'About a million nerve fibers carrying signals from each retina to the brain. Where it leaves the eye there are no light-sensing cells, so each eye has a small blind spot that your brain quietly fills in.',
    needs: [
      { key: 'vitaminB12', why: 'Keeps the nerve’s protective coating healthy. A severe lack can harm vision.' },
      { key: 'thiamin', why: 'Nerve cells need it to turn glucose into energy.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Hormone glands

  hypothalamus: {
    about:
      'An almond-sized region at the base of the brain that links your nerves to your hormones. It senses your temperature, hunger, thirst and the hormones in your blood, tells the pituitary gland below it what to release, and keeps your body clock.',
    needs: [
      { key: 'omega3', why: 'DHA is a building block of brain cell membranes.' },
      { key: 'vitaminB6', why: 'Helps make messengers such as serotonin and dopamine.' },
      { key: 'water', why: 'The hypothalamus senses when you’re short of water and makes you thirsty.' },
    ],
  },
  pituitary_gland: {
    about:
      'A pea-sized gland hanging below the brain, in a pocket of bone behind the nose. Its front lobe makes growth hormone and the hormones that tell the thyroid, adrenal glands, ovaries and testes what to do; its back lobe releases hormones that save water and start labor and breastfeeding. Most growth hormone is released in deep sleep.',
    needs: [
      { key: 'protein', why: 'Growth hormone and the pituitary’s other messengers are proteins, built from the amino acids in your food.' },
    ],
  },
  pineal_gland: {
    about:
      'A tiny pine-cone-shaped gland deep in the middle of the brain. When it gets dark, it turns serotonin into melatonin, which tells your body it’s night and helps you fall asleep. Bright screens late in the evening can hold it back.',
    needs: [
      { key: 'tryptophan', why: 'Melatonin is made from this amino acid, by way of serotonin. Enough protein covers it.' },
      { key: 'vitaminB6', why: 'Needed to turn tryptophan into serotonin, which becomes melatonin.' },
      { key: 'caffeine', why: 'Caffeine late in the day can delay sleep, even when you don’t feel it.' },
    ],
  },
  thyroid_gland: {
    about:
      'A butterfly-shaped gland at the front of the neck, below the Adam’s apple. Its hormones, T4 and T3, set how fast your cells use energy, affecting heart rate, body temperature, weight and mood. It needs iodine to make them, which comes mainly from iodized salt, dairy and seafood.',
    needs: [
      { key: 'selenium', why: 'Needed by the enzymes that switch T4 into its active form, T3.' },
      { key: 'iron', why: 'The enzyme that makes thyroid hormone needs iron to work.' },
    ],
  },
  parathyroid_glands: {
    about:
      'Four glands the size of a grain of rice on the back of the thyroid. When the calcium in your blood drops, they release parathyroid hormone, which draws calcium from bone, has the kidneys keep more of it, and has them activate vitamin D so you absorb more from food.',
    needs: [
      { key: 'calcium', why: 'Getting enough from food means the glands don’t have to draw calcium out of your bones.' },
      { key: 'vitaminD', why: 'Works with parathyroid hormone to keep your blood calcium steady.' },
      { key: 'magnesium', why: 'Needed to release parathyroid hormone, and for it to work.' },
    ],
  },
  adrenal_glands: {
    about:
      'Two small glands, one on top of each kidney. Their outer layer makes cortisol, which keeps your blood sugar up and helps you handle stress, and aldosterone, which balances salt and water. Their core makes adrenaline, the fast fight-or-flight hormone.',
    needs: [
      {
        key: 'vitaminC',
        why: 'The adrenal glands hold more vitamin C than almost any other part of the body, and use it to make noradrenaline, which becomes adrenaline.',
      },
      { key: 'tyrosine', why: 'Adrenaline is made from this amino acid. Enough protein covers it.' },
      { key: 'pantothenicAcid', why: 'Needed to make cortisol and the body’s other steroid hormones.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Heart and blood vessels

  right_atrium: {
    about:
      'Collects the oxygen-poor blood coming back from the body through the venae cavae. Its wall holds the sinoatrial node, the heart’s natural pacemaker, which sets off every heartbeat.',
    needs: [
      { key: 'potassium', why: 'Keeps the electrical signals that start each heartbeat steady.' },
      { key: 'magnesium', why: 'Helps keep a regular heart rhythm.' },
      { key: 'calcium', why: 'Each heartbeat is triggered by calcium moving into the heart’s muscle cells.' },
    ],
  },
  right_ventricle: {
    about:
      'Pumps oxygen-poor blood into the lungs to pick up oxygen. The lungs are close by and need little pressure, so its wall is much thinner than the left ventricle’s.',
  },
  left_atrium: {
    about:
      'Receives oxygen-rich blood from the lungs and passes it down to the left ventricle. It’s where atrial fibrillation, the most common irregular heartbeat, usually starts.',
    needs: [
      { key: 'potassium', why: 'Keeps the heart’s electrical signals steady.' },
      { key: 'magnesium', why: 'Helps keep a regular heart rhythm.' },
      { key: 'omega3', why: 'EPA and DHA support normal heart function.' },
    ],
  },
  left_ventricle: {
    about:
      'The heart’s strongest chamber. Its thick wall pumps oxygen-rich blood into the aorta and around the whole body, about 70 ml with every beat. Years of high blood pressure make it work harder and thicken.',
    needs: [
      { key: 'potassium', why: 'Helps keep blood pressure down, so the ventricle doesn’t have to push as hard.' },
      { key: 'magnesium', why: 'Helps the heart muscle contract and relax with a steady rhythm.' },
      { key: 'omega3', why: 'EPA and DHA support normal heart function.' },
      { key: 'thiamin', why: 'The hard-working heart muscle needs it to make energy.' },
      { key: 'sodium', why: 'Too much raises blood pressure, making the heart work harder.' },
    ],
  },
  coronary_arteries: {
    about:
      'Wrap around the heart and feed its own muscle. When fatty plaque narrows one, the muscle beyond it gets too little oxygen, which causes chest pain (angina); when a clot blocks it, that’s a heart attack.',
    needs: ARTERY_HEALTH,
  },
  aorta: {
    about:
      'The body’s largest artery, about 2.5 cm across, arching up from the left ventricle and down through the chest and belly. Its stretchy walls absorb the surge of each heartbeat and keep blood flowing between beats.',
    needs: [...VESSEL_WALL, ARTERY_HEALTH[0], ARTERY_HEALTH[3]],
  },
  pulmonary_arteries: {
    about:
      'Carry oxygen-poor blood from the right ventricle to the lungs. After birth they’re the only arteries carrying blood low in oxygen: “artery” means a vessel leading away from the heart, whatever it carries.',
  },
  carotid_arteries: {
    about:
      'Run up each side of the neck to supply the brain, face and scalp; you can feel their pulse beside the windpipe. Plaque building up here is a common cause of stroke.',
    needs: ARTERY_HEALTH,
  },
  subclavian_axillary_arteries: {
    about:
      'The subclavian artery runs under the collarbone and becomes the axillary artery in the armpit, carrying blood to the whole arm. On the left it branches straight off the aorta; on the right, off a short trunk shared with the carotid artery.',
    needs: VESSEL_WALL,
  },
  brachial_artery: {
    about:
      'The main artery of the upper arm, running along the inside of the biceps. A blood-pressure cuff squeezes it, and the pulse is checked at the inside of the elbow.',
    needs: [ARTERY_HEALTH[0], ARTERY_HEALTH[3]],
  },
  radial_ulnar_arteries: {
    about:
      'Below the elbow the brachial artery splits into these two, one along each side of the forearm. They join again in arches in the palm that feed the fingers. The pulse you feel at the wrist is the radial artery.',
    needs: VESSEL_WALL,
  },
  iliac_arteries: {
    about:
      'In the lower belly the aorta splits into two iliac arteries, one for each side. Their branches feed the bladder and other pelvic organs, then continue into each leg as the femoral artery.',
    needs: ARTERY_HEALTH,
  },
  femoral_artery: {
    about:
      'The main artery of the thigh, starting in the groin, where you can feel its pulse. Doctors often thread a catheter through it to reach the heart.',
    needs: ARTERY_HEALTH,
  },
  popliteal_tibial_arteries: {
    about:
      'The popliteal artery runs behind the knee, then splits into the tibial arteries that feed the lower leg and foot; the pulse on top of the foot comes from one of them. When plaque narrows them, calves can ache while walking.',
    needs: ARTERY_HEALTH,
  },
  venae_cavae: {
    about:
      'The two largest veins. The superior vena cava brings blood back from the head and arms, and the inferior vena cava from the legs and belly; both empty into the right atrium.',
    needs: VESSEL_WALL,
  },
  jugular_veins: {
    about:
      'Drain blood from the brain, face and neck back toward the heart. The external jugular can be seen on the side of the neck when you strain or lie flat.',
    needs: VESSEL_WALL,
  },
  arm_veins: {
    about:
      'The cephalic and basilic veins run just under the skin of the arm, while the brachial veins run deeper beside the artery. The vein at the inside of the elbow is where blood is most often drawn.',
    needs: VESSEL_WALL,
  },
  iliac_veins: {
    about:
      'Collect blood from the legs and pelvis and join to form the inferior vena cava. The left one passes behind an artery that can press on it, one reason clots form a little more often in the left leg.',
    needs: VESSEL_WALL,
  },
  femoral_vein: {
    about:
      'The main vein of the thigh, running beside the femoral artery. It’s a common place for deep vein thrombosis, a blood clot that can break off and travel to the lungs.',
    needs: VESSEL_WALL,
  },
  saphenous_veins: {
    about:
      'The great saphenous vein, the longest in the body, runs just under the skin from the foot up the inside of the leg. Weak valves in it cause varicose veins, and surgeons often use it for heart bypass grafts.',
    needs: VESSEL_WALL,
  },
  popliteal_tibial_veins: {
    about:
      'Deep veins of the knee and lower leg. Your calf muscles squeeze them with each step, pumping blood back up toward the heart; sitting still for hours slows this, which is why long flights raise the risk of clots.',
    needs: VESSEL_WALL,
  },

  // ---------------------------------------------------------------------------
  // Lungs. They use the lungs area's list.

  right_lung: {
    about:
      'The larger of the two lungs, with three lobes. Its airways branch over and over and end in millions of tiny air sacs, the alveoli, where oxygen passes into the blood and carbon dioxide passes out. Spread flat, the air sacs of both lungs would cover about 70 square meters.',
  },
  left_lung: {
    about:
      'A little smaller than the right lung, with two lobes, leaving room for the heart, which sits in a notch on its inner side. Like the right lung it’s soft and spongy, mostly air, and fills and empties with every breath as the diaphragm moves.',
  },
  trachea_bronchi: {
    about:
      'The windpipe runs from the voice box down into the chest, held open by C-shaped rings of cartilage. Behind the breastbone it splits into the two main bronchi, one for each lung. Its lining is covered in mucus and tiny hairs that sweep dust and germs back up, to be coughed out or swallowed.',
  },

  // ---------------------------------------------------------------------------
  // Liver

  liver_right_lobe: {
    about:
      'The larger part of the liver, under the right ribs. The liver has hundreds of jobs: it stores sugar, iron and vitamins A, D and B12, makes bile and the proteins that clot blood, and breaks down alcohol, medicines and waste. It can regrow after losing part of itself.',
    needs: LIVER,
  },
  liver_left_lobe: {
    about:
      'Reaches across to the left, over the stomach, and works just like the right lobe. The lobes are divided along the blood vessels that feed them, which is how surgeons can safely remove part of the liver.',
    needs: LIVER,
  },
  caudate_lobe: {
    about:
      'A small lobe at the back of the liver, beside the inferior vena cava. It drains straight into the vena cava, so it’s sometimes spared when the rest of the liver is damaged.',
    needs: LIVER,
  },
  gallbladder: {
    about:
      'A small pouch under the liver that stores and concentrates bile. After a fatty meal it squeezes bile into the gut to help digest fat and absorb vitamins A, D, E and K. Gallstones form when bile holds too much cholesterol.',
    needs: [{ key: 'fiber', why: 'Diets high in fiber are linked to fewer gallstones.' }],
  },

  // ---------------------------------------------------------------------------
  // Mouth, stomach and gut. The colon uses the area's list (fiber).

  tongue: {
    about:
      'A bundle of muscles covered in thousands of taste buds that sense sweet, salty, sour, bitter and umami. It moves food around as you chew, shapes it into a ball to swallow, and shapes the sounds of speech.',
    needs: [
      { key: 'zinc', why: 'Low levels can dull your sense of taste.' },
      { key: 'riboflavin', why: 'Running low can make the tongue sore and swollen.' },
      { key: 'vitaminB12', why: 'Running low can make the tongue red, smooth and sore.' },
      { key: 'iron', why: 'Low iron can make the tongue pale, smooth and sore.' },
    ],
  },
  salivary_glands: {
    about:
      'Three pairs of glands, in front of the ears, under the jaw and under the tongue, make half a liter to a liter and a half of saliva a day. It moistens food so you can swallow, starts digesting starch with the enzyme amylase, and washes acid off your teeth.',
    needs: [
      { key: 'water', why: 'Saliva is almost all water; when you’re short of it, your mouth goes dry.' },
      { key: 'sugars', why: 'Sugar feeds the mouth bacteria that make acid, which saliva then has to wash away.' },
    ],
  },
  esophagus: {
    about:
      'A muscular tube about 25 cm long. Waves of muscle push food down to the stomach, so you could even swallow upside down. A ring of muscle at the bottom keeps acid out; when it leaks, you feel heartburn.',
  },
  stomach: {
    about:
      'A stretchy bag that can hold more than a liter. Its acid kills germs and starts breaking down protein, and its lining makes intrinsic factor, without which you can’t absorb vitamin B12. A layer of mucus keeps the acid from digesting the stomach itself.',
    needs: [
      {
        key: 'vitaminB12',
        why: 'Can only be absorbed with intrinsic factor from the stomach. Older age and acid-lowering medicines can make that harder.',
      },
      { key: 'vitaminC', why: 'Helps absorb iron from plant foods in the same meal.' },
    ],
  },
  duodenum: {
    about:
      'The first 25 cm of the small intestine. Bile from the gallbladder and enzymes from the pancreas pour in here to break down fat, protein and carbohydrates. It’s also where most iron and much of your calcium are absorbed.',
    needs: [
      { key: 'iron', why: 'Mostly absorbed here. Vitamin C in the same meal helps; tea and coffee get in the way.' },
      { key: 'calcium', why: 'Much of it is absorbed here.' },
      { key: 'vitaminD', why: 'Switches on calcium absorption in the gut.' },
    ],
  },
  small_intestine: {
    about:
      'About 6 meters of tube lined with tiny finger-like villi, giving it a surface of about 30 square meters to absorb most of your nutrients. Its lining renews itself every few days, and its last part, the ileum, takes up vitamin B12.',
    needs: [
      { key: 'vitaminA', why: 'Keeps the gut lining healthy.' },
      { key: 'zinc', why: 'Helps the lining renew itself and keep a tight barrier.' },
      { key: 'protein', why: 'Provides the building blocks for the constantly renewing lining.' },
      { key: 'vitaminB12', why: 'Absorbed at the very end of the small intestine.' },
    ],
  },
  appendix: {
    about:
      'A finger-sized pouch hanging off the start of the large intestine. Once thought useless, it may store helpful gut bacteria that restock the colon after an illness. Appendicitis, when it gets blocked and inflamed, needs urgent care.',
    needs: [{ key: 'fiber', why: 'Low-fiber diets have been linked to appendicitis, though the evidence is mixed.' }],
  },
  ascending_colon: {
    about:
      'The start of the large intestine, rising up the right side of the belly. It absorbs water and salts from what’s left of your food, while its trillions of bacteria ferment fiber into short-chain fats that feed the colon’s lining.',
  },
  transverse_colon: {
    about:
      'Crosses the belly from right to left, just below the stomach. It’s the longest and most movable part of the colon; as its contents pass through, more water is absorbed and stool takes shape.',
  },
  descending_colon: {
    about:
      'Runs down the left side of the belly and holds stool until it’s ready to pass. Small pouches called diverticula often form along it and the sigmoid colon, especially on low-fiber diets.',
  },
  sigmoid_colon: {
    about:
      'The S-shaped last part of the colon, leading to the rectum. Its strong muscular wall pushes stool along, and it’s one of the most common places for diverticular disease and colon cancer.',
  },
  pancreas: {
    about:
      'Lies behind the stomach. It makes about 1.5 liters of digestive juice a day, full of enzymes that break down fat, protein and carbohydrates, and small clusters of cells in it make insulin and glucagon, which keep your blood sugar steady.',
    needs: [
      { key: 'fiber', why: 'Slows how fast sugar reaches the blood, so the pancreas has less to answer with insulin.' },
      { key: 'zinc', why: 'Insulin is stored in the pancreas bound to zinc.' },
      { key: 'sugars', why: 'Large amounts of added sugar cause big blood-sugar swings the pancreas has to manage.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Kidneys and bladder. The kidneys use the area's list (water, oxalate, sodium, ...).

  kidneys: {
    about:
      'Two fist-sized, bean-shaped organs against your back, under the lowest ribs. About a million tiny filters in each clean your blood and balance its water, salt and acidity. The kidneys also make the active form of vitamin D, and a hormone that tells your bone marrow to make red blood cells.',
  },
  ureters: {
    about:
      'Two thin muscular tubes, 25 to 30 cm long, that squeeze urine down from the kidneys to the bladder in small waves. A kidney stone stuck in one causes the sharp, coming-and-going pain of renal colic.',
    needs: [
      { key: 'water', why: 'Keeps urine flowing and dilute, so small crystals wash through instead of growing into stones.' },
      {
        key: 'oxalate',
        why: 'Most kidney stones are calcium oxalate. If you’ve had them, go easy on high-oxalate foods like spinach, rhubarb and nuts.',
      },
    ],
  },
  urinary_bladder: {
    about:
      'A stretchy muscular bag low in the pelvis that usually holds up to 400 to 600 ml of urine. Nerves in its wall tell you when it’s filling, and it squeezes to empty through the urethra.',
    needs: [
      { key: 'water', why: 'Drinking enough flushes the bladder often, which may help prevent infections.' },
      { key: 'caffeine', why: 'Can irritate the bladder and make you need to go more often.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Reproductive organs

  testes: {
    about:
      'Two oval glands in the scrotum, kept a few degrees cooler than the body, as sperm need. Coiled tubes inside make millions of sperm a day, which mature in the epididymis on the back of each testis, and the cells between the tubes make testosterone.',
    needs: MALE_REPRODUCTION,
  },
  vas_deferens: {
    about:
      'A muscular tube, 30 to 45 cm long, that carries sperm from each testis up through the groin, over the bladder and down to the prostate. Its strong squeezes push the sperm along; a vasectomy cuts it.',
    needs: MALE_REPRODUCTION,
  },
  seminal_vesicles: {
    about:
      'Two coiled glands behind the bladder that make most of the fluid in semen. It’s rich in fructose, the sugar that fuels the sperm as they swim.',
    needs: MALE_REPRODUCTION,
  },
  prostate: {
    about:
      'A walnut-sized gland just under the bladder, wrapped around the urethra. It adds a thin fluid to semen that helps sperm move. It often grows after 50, which can squeeze the urethra and make it harder to pee.',
    needs: [
      { key: 'zinc', why: 'The prostate holds more zinc than almost any other tissue, and puts it into semen.' },
      { key: 'selenium', why: 'Needed to make healthy sperm.' },
    ],
  },
  ovaries: {
    about:
      'Two almond-sized glands on either side of the uterus. A girl is born with all her eggs, and from puberty usually one ripens and is released each month. The ovaries make estrogen and progesterone, which run the menstrual cycle and help keep bones strong until menopause, when they slow down.',
    needs: [
      { key: 'zinc', why: 'Supports normal fertility and reproduction.' },
      { key: 'iron', why: 'Replaces the iron lost in monthly periods.' },
      { key: 'folate', why: 'Getting enough before and early in pregnancy helps the baby’s spine and brain form normally.' },
      {
        key: 'calcium',
        why: 'Estrogen helps keep calcium in your bones. When periods stop, from menopause or from eating too little, bones lose it faster.',
      },
    ],
  },
  fallopian_tubes: {
    about:
      'Two thin tubes, about 10 cm long, from the top of the uterus out to the ovaries. Their fringed ends sweep up each egg as it’s released; it’s usually fertilized inside the tube, then tiny hairs carry it to the uterus.',
    needs: [
      { key: 'zinc', why: 'Supports normal fertility and reproduction.' },
      { key: 'folate', why: 'Getting enough before and early in pregnancy helps the baby’s spine and brain form normally.' },
    ],
  },
  uterus: {
    about:
      'A hollow, pear-sized muscle in the pelvis. Each month its lining thickens to receive a fertilized egg and, if none arrives, is shed as a period. In pregnancy it stretches to hold a full-term baby, and its strong muscle pushes the baby out. Its narrow lower end is the cervix.',
    needs: [
      { key: 'iron', why: 'Replaces the iron lost in monthly periods; heavy periods are a common cause of low iron.' },
      { key: 'folate', why: 'Getting enough before and early in pregnancy helps the baby’s spine and brain form normally.' },
    ],
  },
  vagina: {
    about:
      'A muscular canal about 8 cm long, from the cervix at the bottom of the uterus to the outside of the body, lying between the bladder and the rectum. Its walls stretch greatly in childbirth, and helpful bacteria in it keep it slightly acidic, which keeps harmful germs out.',
    needs: [
      { key: 'vitaminA', why: 'Helps keep the body’s moist linings, this one included, healthy.' },
      { key: 'riboflavin', why: 'Also helps keep the body’s linings healthy.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Immune system. The spleen and tonsils use the area's list (vitamin C, D, zinc, ...).

  thymus: {
    about:
      'Behind the breastbone, above the heart. Here young immune T cells learn to tell your own body from invaders. It’s most active in childhood and slowly turns to fat after puberty, but the T cells it trained last for years.',
    needs: [
      { key: 'zinc', why: 'Needed for T cells to develop. The thymus shrinks quickly when zinc runs low.' },
      { key: 'protein', why: 'Immune cells are built from protein; a severe lack shrinks the thymus.' },
      { key: 'vitaminD', why: 'Helps immune cells respond to germs.' },
    ],
  },
  spleen: {
    about:
      'Under the left ribs, about the size of a fist. It filters old and damaged red blood cells out of the blood, recycles their iron, and holds white blood cells that fight germs in the blood. You can live without it, but some infections become more dangerous.',
  },
  palatine_tonsils: {
    about:
      'The two tonsils at the back of the throat sample what you breathe and swallow, and start immune responses against germs. They’re largest in childhood and usually shrink with age.',
  },
  head_neck_lymph_nodes: {
    about:
      'About a third of your lymph nodes are in the head and neck. Lymph nodes filter lymph, the fluid that drains from tissues, and trap germs for immune cells to attack, which is why the ones in your neck swell and feel tender during a cold or sore throat.',
    needs: LYMPH_NODE,
  },
  upper_limb_lymph_nodes: {
    about:
      'Mostly in the armpit, filtering lymph from the arm, the chest wall and the breast. They swell after an infected cut on the hand, and doctors check them when looking for the spread of breast cancer.',
    needs: LYMPH_NODE,
  },
  thoracic_lymph_nodes: {
    about:
      'Lie between the lungs and around the windpipe and heart. They filter lymph from the lungs, so they’re checked in chest infections and lung cancer.',
    needs: LYMPH_NODE,
  },
  abdominal_pelvic_lymph_nodes: {
    about:
      'Hundreds of nodes in the membranes around the gut and in the pelvis. They filter lymph from the intestines, where much of the immune system is stationed to deal with everything you eat.',
    needs: LYMPH_NODE,
  },
  lower_limb_lymph_nodes: {
    about:
      'Mostly in the groin, filtering lymph from the leg and lower belly. They can swell after an infected cut or blister on the foot or leg.',
    needs: LYMPH_NODE,
  },
};

/** The part's own needs, or its body area's when it has none. */
export function needsOf(partId: OrganPartId): Need[] {
  return ORGAN_INFO[partId].needs ?? BODY_AREA_BY_ID[ORGAN_PART_BY_ID[partId].area].nutrients;
}
