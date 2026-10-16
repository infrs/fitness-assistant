// Aches and pains around the body, by where exactly they hurt, for the bones layer of the 3D
// body. The same joint hurts for different reasons depending on the spot: the front of the knee
// is rarely the same problem as its inner side. Each spot lists the common causes, what they feel
// like and what they mean, and each area the signs that need a doctor.
//
// General information drawn from standard references (NHS, AAOS, physiotherapy guidelines).
// Keep the wording modest: these are common causes to talk over, not a diagnosis.

import type { OrganPartId } from './organs';

/** Which way a sore spot faces, on the body's right side (arms, legs) or the body (spine, jaw). */
export type Facing =
  | 'front'
  | 'back'
  | 'inner'
  | 'outer'
  | 'front-inner'
  | 'front-outer'
  | 'back-inner'
  | 'back-outer'
  | 'center';

export interface PainCause {
  name: string;
  /** Other names people know it by. */
  aka?: string;
  /** How it typically feels and when it hurts. */
  feels: string;
  /** What's going on, and what usually helps. */
  means: string;
}

export interface PainSpot {
  id: string;
  /** Short, for its chip. */
  label: string;
  /** Where it hurts, in full. */
  where: string;
  facing: Facing;
  /** Moves the dot from that side of the area, in meters (`inward` is toward the body's middle). */
  shift?: { up?: number; forward?: number; inward?: number };
  /** Bones it's on, when not the area's (the collarbone in the shoulder area). */
  on?: OrganPartId[];
  causes: PainCause[];
}

export interface PainArea {
  id: string;
  label: string;
  /** The bones the area is on. */
  on: OrganPartId[];
  /** The area is the joint between the two bones in `on` (otherwise all of them). */
  joint?: boolean;
  /** Just the body's right side (an arm or leg), or both sides (the spine, the jaw). */
  side: 'right' | 'both';
  /** How much the camera frames, in meters. */
  size: number;
  /** Where the camera looks from when the area opens. */
  facing: Facing;
  summary: string;
  spots: PainSpot[];
  /** When to see a doctor soon, or get help straight away. */
  warnings: string[];
}

export const PAIN_AREAS: readonly PainArea[] = [
  {
    id: 'jaw',
    label: 'Jaw',
    on: ['mandible'],
    side: 'both',
    size: 0.16,
    facing: 'front-outer',
    summary:
      'Each jaw joint sits just in front of the ear, where the lower jaw hinges on the skull. Jaw pain usually comes from the joint and the chewing muscles, sometimes from a tooth.',
    spots: [
      {
        id: 'jaw_joint',
        label: 'In front of the ear',
        where: 'In front of the ear, at the jaw joint, often with clicking',
        facing: 'outer',
        shift: { up: 0.03, forward: -0.03 },
        causes: [
          {
            name: 'Temporomandibular disorder',
            aka: 'TMD, TMJ disorder',
            feels:
              'Aching in front of the ear and along the jaw, worse chewing, yawning or talking a lot. The jaw may click, pop, feel stiff or briefly lock.',
            means:
              'Strain of the jaw joint, its small cartilage disc or the chewing muscles, often with clenching or stress. Soft food, resting the jaw and relaxing the muscles help; most cases settle within weeks.',
          },
        ],
      },
      {
        id: 'jaw_muscles',
        label: 'Cheek and temples',
        where: 'Along the side of the jaw, the cheek and the temples, worst on waking',
        facing: 'outer',
        causes: [
          {
            name: 'Teeth grinding',
            aka: 'Bruxism',
            feels:
              'A tired, aching jaw or temples when you wake up, sometimes with a headache or sensitive, worn teeth.',
            means:
              'Clenching or grinding, often in sleep, overworks the chewing muscles. A dentist can check for wear and fit a night guard; stress and caffeine late in the day make it worse.',
          },
        ],
      },
      {
        id: 'jaw_tooth',
        label: 'One spot, throbbing',
        where: 'One spot in the jaw or around a tooth, throbbing',
        facing: 'front-outer',
        shift: { up: 0.02 },
        causes: [
          {
            name: 'Tooth decay or abscess',
            feels:
              'Throbbing pain around one tooth, worse with hot, cold, sweet food or biting, sometimes with swelling or a bad taste.',
            means:
              'A deep cavity or an infection at the tooth’s root. It needs a dentist, and quickly if your face swells or you have a fever.',
          },
        ],
      },
    ],
    warnings: [
      'Jaw, neck or arm pain that comes on with exertion, or with chest pain, sweating or breathlessness: call emergency services. It can be the heart.',
      'You can’t open or close your mouth.',
      'Swelling of the face or jaw with a fever.',
    ],
  },

  {
    id: 'neck',
    label: 'Neck',
    on: ['cervical_vertebrae'],
    side: 'both',
    size: 0.2,
    facing: 'back-outer',
    summary:
      'Seven small vertebrae carry the head and let it turn and nod, with nerves leaving between them for the arms. Most neck pain is a strain that settles within weeks.',
    spots: [
      {
        id: 'neck_back',
        label: 'Back of the neck',
        where: 'The back of the neck and the tops of the shoulders, aching and stiff',
        facing: 'back',
        causes: [
          {
            name: 'Neck strain',
            aka: 'Mechanical neck pain',
            feels:
              'Aching and stiffness in the back of the neck and across the shoulders, worse after long hours at a screen, driving or sleeping awkwardly.',
            means:
              'Tired, strained muscles and joints, the most common kind of neck pain. Keep moving it gently, take breaks from one position, and it usually eases within days to a few weeks.',
          },
          {
            name: 'Neck arthritis',
            aka: 'Cervical spondylosis',
            feels: 'Stiffness and a grinding feeling when turning the head, coming and going over months, mostly after 40.',
            means:
              'Age-related wear of the discs and small joints of the neck. It shows on most scans after 50, often without any pain. Staying active and strengthening help.',
          },
        ],
      },
      {
        id: 'neck_stuck',
        label: 'One side, can’t turn',
        where: 'One side of the neck, suddenly stiff and painful to turn',
        facing: 'back-outer',
        causes: [
          {
            name: 'Acute wry neck',
            aka: 'Acute torticollis',
            feels:
              'You wake up, or turn quickly, and the neck is locked and painful to turn toward one side, with the head held slightly tilted.',
            means:
              'A small spine joint or a muscle in spasm. Warmth, painkillers and gentle movement help; it usually clears in a few days to a week.',
          },
        ],
      },
      {
        id: 'neck_arm',
        label: 'Down the arm',
        where: 'From the neck down into the shoulder blade and arm, with tingling',
        facing: 'outer',
        shift: { up: -0.03 },
        causes: [
          {
            name: 'Pinched nerve in the neck',
            aka: 'Cervical radiculopathy',
            feels:
              'Sharp, burning or electric pain from the neck into the shoulder blade and down the arm, with tingling or numbness in part of the hand.',
            means:
              'A nerve root irritated where it leaves the spine, usually by a bulging disc or a bony spur. Most improve over 6–12 weeks. See a doctor if the arm or hand gets weak.',
          },
        ],
      },
      {
        id: 'neck_skull',
        label: 'Base of the skull',
        where: 'The base of the skull, spreading into a one-sided headache',
        facing: 'back',
        shift: { up: 0.05 },
        causes: [
          {
            name: 'Headache from the neck',
            aka: 'Cervicogenic headache',
            feels:
              'A headache on one side that starts at the base of the skull and spreads forward, brought on by neck movements or long postures.',
            means:
              'Pain referred from the upper neck’s joints and muscles. Neck exercises and posture breaks help more than headache pills.',
          },
        ],
      },
    ],
    warnings: [
      'Neck pain after a fall, a car accident or a blow to the head: get checked before moving it much.',
      'A stiff neck with fever, headache, a rash or light hurting your eyes: get emergency help, it can be meningitis.',
      'Weak or clumsy hands, trouble with balance or walking, or numbness in both arms.',
      'Pain with unexplained weight loss, fever, or pain that’s worst at night.',
    ],
  },

  {
    id: 'shoulder',
    label: 'Shoulder',
    on: ['humerus', 'scapula'],
    joint: true,
    side: 'right',
    size: 0.22,
    facing: 'front-outer',
    summary:
      'The most mobile joint in the body: a shallow socket on the shoulder blade, held by the rotator cuff muscles, with the collarbone in front. Where it hurts points to which part is irritated.',
    spots: [
      {
        id: 'shoulder_outer',
        label: 'Outer shoulder',
        where: 'The outside of the shoulder and upper arm, worse lifting the arm',
        facing: 'outer',
        shift: { up: -0.02 },
        causes: [
          {
            name: 'Rotator cuff tendinopathy',
            aka: 'Shoulder impingement, subacromial bursitis',
            feels:
              'An ache on the outside of the shoulder and upper arm, painful when lifting the arm out to the side or overhead, reaching behind your back, and lying on that side at night.',
            means:
              'Irritated rotator cuff tendons and the fluid sac above them, often after more overhead work or lifting than usual. A graded strengthening program helps most people within a few months.',
          },
          {
            name: 'Rotator cuff tear',
            feels:
              'The same ache, but with real weakness lifting or turning the arm, often after a fall or a jerk on the arm, or gradually after 50.',
            means:
              'A partial or full tear in one of the cuff tendons. Weakness after an injury should be checked soon, as some tears are best repaired early.',
          },
        ],
      },
      {
        id: 'shoulder_top',
        label: 'Top of the shoulder',
        where: 'The top of the shoulder, at the bony bump where the collarbone ends',
        facing: 'front',
        shift: { up: 0.04, inward: 0.02 },
        causes: [
          {
            name: 'AC joint sprain',
            aka: 'Separated shoulder',
            feels: 'Pain and sometimes a raised bump at the top of the shoulder after a fall onto it.',
            means:
              'A sprain of the ligaments joining the collarbone to the shoulder blade. Most heal with a sling and rest; a big step in the bone needs a doctor.',
          },
          {
            name: 'AC joint arthritis',
            feels: 'An ache at the top of the shoulder when reaching across the body, lifting overhead or doing push-ups and bench press.',
            means: 'Wear in that small joint, common in weightlifters and with age.',
          },
        ],
      },
      {
        id: 'shoulder_front',
        label: 'Front of the shoulder',
        where: 'The front of the shoulder, down into the upper arm',
        facing: 'front',
        shift: { up: -0.02 },
        causes: [
          {
            name: 'Biceps tendinopathy',
            feels: 'An ache at the front of the shoulder, worse lifting, carrying, curling or throwing.',
            means: 'Irritation of the long biceps tendon where it runs in a groove at the front of the upper arm.',
          },
          {
            name: 'Labral tear',
            aka: 'SLAP tear',
            feels: 'Deep pain with clicking, catching or a "dead arm" feeling during overhead movements like throwing.',
            means: 'A tear of the cartilage rim of the socket, often in throwing athletes or after a fall on an outstretched arm.',
          },
        ],
      },
      {
        id: 'shoulder_stiff',
        label: 'Deep and stiff',
        where: 'Deep inside the shoulder, with movement lost in every direction',
        facing: 'center',
        causes: [
          {
            name: 'Frozen shoulder',
            aka: 'Adhesive capsulitis',
            feels:
              'A deep ache that slowly gets worse over weeks, and then stiffness: you can’t lift the arm or turn it out, even with help. Often painful at night.',
            means:
              'The joint’s capsule thickens and tightens. It’s most common at 40–60 and with diabetes, and slowly thaws over 1–3 years; physical therapy and sometimes an injection help.',
          },
          {
            name: 'Shoulder arthritis',
            feels: 'A deep ache with grinding and stiffness, slowly getting worse, mostly in older adults.',
            means: 'Wear of the ball-and-socket joint’s cartilage.',
          },
        ],
      },
      {
        id: 'shoulder_loose',
        label: 'Slips out',
        where: 'The shoulder slips, or feels like it will, with the arm up and out',
        facing: 'front-inner',
        causes: [
          {
            name: 'Shoulder instability',
            aka: 'Dislocation, subluxation',
            feels:
              'The shoulder pops out or slips with the arm raised and turned out, often after an earlier dislocation, with a dead or weak arm afterwards.',
            means:
              'Stretched or torn ligaments and labrum at the front of the socket. A shoulder that is out needs urgent care to be put back; repeated slips need a specialist.',
          },
        ],
      },
      {
        id: 'shoulder_collarbone',
        label: 'Collarbone',
        where: 'Along the collarbone, after a fall',
        facing: 'front',
        on: ['clavicle'],
        causes: [
          {
            name: 'Broken collarbone',
            aka: 'Clavicle fracture',
            feels: 'Pain, swelling and sometimes a bump or step along the collarbone after falling onto the shoulder or an outstretched arm.',
            means: 'A break in the collarbone. It needs an X-ray; most heal in a sling within 6–12 weeks.',
          },
        ],
      },
      {
        id: 'shoulder_blade',
        label: 'Shoulder blade',
        where: 'On or along the shoulder blade, at the back',
        facing: 'back',
        on: ['scapula'],
        causes: [
          {
            name: 'Pain from the neck',
            aka: 'Referred pain',
            feels: 'An ache along the inner edge of the shoulder blade, often with some neck stiffness.',
            means: 'Many shoulder-blade aches start in the neck’s joints and nerves. Neck movement and exercises often help.',
          },
          {
            name: 'Shoulder blade muscle strain',
            feels: 'An ache around the shoulder blade after lifting, rowing or long hours hunched over.',
            means: 'Tired or strained muscles that hold and move the shoulder blade.',
          },
        ],
      },
    ],
    warnings: [
      'Left shoulder or arm pain with chest pain, breathlessness, sweating or nausea: call emergency services.',
      'The shoulder looks out of place, or you can’t move the arm after an injury.',
      'You suddenly can’t lift the arm at all.',
      'A hot, red, swollen shoulder with fever.',
      'Right shoulder-tip pain with pain under the right ribs: it can come from the gallbladder.',
    ],
  },

  {
    id: 'elbow',
    label: 'Elbow',
    on: ['humerus', 'ulna'],
    joint: true,
    side: 'right',
    size: 0.13,
    facing: 'front-outer',
    summary:
      'A hinge between the upper arm and the two forearm bones. The tendons of the wrist and finger muscles start on its two bony bumps, which is where most elbow pain is.',
    spots: [
      {
        id: 'elbow_outer',
        label: 'Outer elbow',
        where: 'The bony bump on the outside of the elbow',
        facing: 'outer',
        causes: [
          {
            name: 'Tennis elbow',
            aka: 'Lateral epicondylalgia',
            feels:
              'Pain on the outer bony bump, sometimes down the forearm, worse gripping, lifting with the palm down, using a mouse or turning a key.',
            means:
              'Overload of the tendon of the muscles that lift the wrist. Most people get it from work or hobbies, not tennis. It improves over months with less gripping and then strengthening.',
          },
        ],
      },
      {
        id: 'elbow_inner',
        label: 'Inner elbow',
        where: 'The bony bump on the inside of the elbow',
        facing: 'inner',
        causes: [
          {
            name: 'Golfer’s elbow',
            aka: 'Medial epicondylalgia',
            feels: 'Pain on the inner bony bump, worse gripping, bending the wrist or throwing.',
            means: 'Overload of the tendon of the muscles that bend the wrist and fingers.',
          },
          {
            name: 'Ulnar nerve irritation',
            aka: 'Cubital tunnel syndrome',
            feels: 'Tingling or numbness in the ring and little fingers, worse with the elbow bent for long, like holding a phone.',
            means: 'Pressure on the nerve behind the inner elbow, the "funny bone". Keeping the elbow straighter, especially at night, helps.',
          },
          {
            name: 'Inner elbow ligament sprain',
            aka: 'UCL injury',
            feels: 'Inner elbow pain when throwing hard, sometimes after a pop.',
            means: 'A strain or tear of the ligament on the inner side, mostly in throwing athletes.',
          },
        ],
      },
      {
        id: 'elbow_point',
        label: 'Point of the elbow',
        where: 'The point of the elbow, at the back',
        facing: 'back',
        causes: [
          {
            name: 'Elbow bursitis',
            aka: 'Olecranon bursitis',
            feels: 'A soft swelling like a small balloon on the point of the elbow, often after leaning on it a lot.',
            means: 'An inflamed fluid sac. It usually settles if you stop leaning on it; if it’s red, hot and you feel unwell, it may be infected.',
          },
          {
            name: 'Triceps tendinopathy',
            feels: 'Pain just above the point of the elbow when pushing, pressing or doing dips.',
            means: 'An overloaded triceps tendon where it attaches.',
          },
        ],
      },
      {
        id: 'elbow_front',
        label: 'Front of the elbow',
        where: 'The crease at the front of the elbow',
        facing: 'front',
        causes: [
          {
            name: 'Biceps tendon injury',
            aka: 'Distal biceps tendinopathy or tear',
            feels:
              'An ache in the elbow crease when lifting. A sudden pop while lifting something heavy, with bruising and weakness turning the palm up, means a tear.',
            means: 'An overloaded or torn biceps tendon. A tear needs a doctor within days, as repair works best early.',
          },
        ],
      },
    ],
    warnings: [
      'The elbow looks out of shape or won’t move after a fall.',
      'A red, hot, swollen elbow with fever.',
      'Numbness or weakness in the hand that doesn’t go away.',
    ],
  },

  {
    id: 'wrist',
    label: 'Wrist & hand',
    on: ['radius', 'hand_bones'],
    joint: true,
    side: 'right',
    size: 0.14,
    facing: 'front-outer',
    summary:
      'Eight small wrist bones link the forearm to the hand, with tendons and nerves passing through tight tunnels. Which side hurts, and whether there’s tingling, tells a lot.',
    spots: [
      {
        id: 'wrist_thumb',
        label: 'Thumb side',
        where: 'The thumb side of the wrist and the base of the thumb',
        facing: 'outer',
        causes: [
          {
            name: 'De Quervain’s tenosynovitis',
            feels:
              'Pain at the base of the thumb on the wrist, worse moving the thumb, gripping or lifting with the wrist bent, such as lifting a baby.',
            means: 'The two tendons that move the thumb out are irritated in their tunnel at the wrist. A splint and rest help; an injection if not.',
          },
          {
            name: 'Thumb base arthritis',
            feels: 'An ache at the base of the thumb when pinching, opening jars or turning keys, mostly after 50.',
            means: 'Wear of the joint where the thumb meets the wrist. A splint and hand exercises help.',
          },
          {
            name: 'Scaphoid fracture',
            feels: 'Pain in the hollow at the base of the thumb after falling on an outstretched hand.',
            means:
              'A break in a small wrist bone that can be missed on a first X-ray and heal poorly without a cast. Get it checked even if it seems like just a sprain.',
          },
        ],
      },
      {
        id: 'wrist_palm',
        label: 'Palm side, tingling',
        where: 'The palm side of the wrist, with tingling in the fingers',
        facing: 'front',
        causes: [
          {
            name: 'Carpal tunnel syndrome',
            feels:
              'Numbness, tingling or pain in the thumb, index and middle fingers, often waking you at night; shaking the hand helps. Later, a weak grip.',
            means:
              'Pressure on the median nerve in the tunnel at the wrist. It’s common in pregnancy, diabetes and with repetitive gripping. A night splint often helps.',
          },
        ],
      },
      {
        id: 'wrist_little',
        label: 'Little-finger side',
        where: 'The little-finger side of the wrist',
        facing: 'inner',
        causes: [
          {
            name: 'TFCC injury',
            feels: 'Pain on the little-finger side, worse twisting (a door handle, a screwdriver) or leaning on the hand, sometimes clicking.',
            means: 'A strain or tear of the cartilage cushion on that side of the wrist, often after a fall or a twist.',
          },
        ],
      },
      {
        id: 'wrist_back',
        label: 'Back of the wrist',
        where: 'The back of the wrist, sometimes with a lump',
        facing: 'back',
        causes: [
          {
            name: 'Ganglion cyst',
            feels: 'A smooth, rubbery lump on the back of the wrist, sometimes achy when bending it.',
            means: 'A harmless fluid sac from a joint or tendon. Many go away on their own.',
          },
          {
            name: 'Wrist sprain or fracture',
            feels: 'Pain and swelling after falling on an outstretched hand.',
            means: 'Stretched ligaments, or a break at the end of the forearm bone. Swelling, a change in shape or pain that stops you using it needs an X-ray.',
          },
        ],
      },
      {
        id: 'wrist_fingers',
        label: 'Fingers',
        where: 'The fingers and their joints',
        facing: 'front',
        shift: { up: -0.07 },
        on: ['hand_bones'],
        causes: [
          {
            name: 'Trigger finger',
            feels: 'A finger catches, clicks or locks when bent, then snaps straight, often worse in the morning.',
            means: 'A thickened tendon catching in its tunnel at the base of the finger. A splint or an injection usually helps.',
          },
          {
            name: 'Hand arthritis',
            aka: 'Osteoarthritis',
            feels: 'Aching, stiff finger joints with bony bumps at the end or middle knuckles, mostly after 50.',
            means: 'Wear of the finger joints. It’s common and often runs in families.',
          },
          {
            name: 'Rheumatoid arthritis',
            feels: 'Swollen, warm, painful knuckles in both hands, with morning stiffness lasting over an hour.',
            means: 'An immune condition that inflames the joints. Early treatment protects them, so see a doctor.',
          },
        ],
      },
    ],
    warnings: [
      'Pain, swelling or a change in shape after a fall on the hand.',
      'Numbness that doesn’t go away, or weakness or wasting at the base of the thumb.',
      'Several swollen finger joints, or a red, hot joint with fever.',
    ],
  },

  {
    id: 'upper_back',
    label: 'Upper back & chest',
    on: ['thoracic_vertebrae'],
    side: 'both',
    size: 0.32,
    facing: 'back',
    summary:
      'Twelve vertebrae, each with a pair of ribs, form a cage around the heart and lungs. Most aches here are muscles and small joints, but new chest pain always needs a heart check first.',
    spots: [
      {
        id: 'upper_between',
        label: 'Between the shoulder blades',
        where: 'Between the shoulder blades',
        facing: 'back',
        shift: { up: 0.06 },
        causes: [
          {
            name: 'Postural strain',
            feels: 'Aching between the shoulder blades after long hours sitting, driving or at a desk.',
            means: 'Tired muscles and stiff joints of the upper back. Regular movement breaks and strengthening help.',
          },
          {
            name: 'Upper back joint sprain',
            aka: 'Facet or rib joint',
            feels: 'A sharp pain at one spot next to the spine, worse twisting, reaching or breathing deeply.',
            means: 'A strained small joint where a rib meets the spine. It usually settles in days to a few weeks.',
          },
        ],
      },
      {
        id: 'upper_rib',
        label: 'Along a rib',
        where: 'Along one rib, at the side of the chest',
        facing: 'outer',
        on: ['ribs'],
        causes: [
          {
            name: 'Rib injury',
            feels: 'A sharp pain at one spot on a rib after a knock or a hard cough, worse breathing deeply, coughing or twisting.',
            means: 'A bruised, strained or cracked rib. Most heal in 3–6 weeks; keep breathing deeply to protect the lungs.',
          },
          {
            name: 'Shingles',
            feels: 'Burning or tingling pain in a band around one side of the chest, then a blistering rash a few days later.',
            means: 'The chickenpox virus waking up in a nerve. Antiviral medicine works best in the first 3 days of the rash.',
          },
        ],
      },
      {
        id: 'upper_breastbone',
        label: 'Beside the breastbone',
        where: 'The front of the chest, where the ribs join the breastbone',
        facing: 'front',
        on: ['sternum'],
        causes: [
          {
            name: 'Costochondritis',
            feels: 'Sharp or aching pain beside the breastbone that is tender to press, worse moving or breathing deeply.',
            means:
              'Irritated cartilage where the ribs join the breastbone. It’s harmless and settles over weeks, but new chest pain should always be checked by a doctor first.',
          },
        ],
      },
      {
        id: 'upper_sudden',
        label: 'Sudden, older adults',
        where: 'Sudden pain in the middle of the spine after a small strain, in older adults',
        facing: 'back',
        shift: { up: -0.06 },
        causes: [
          {
            name: 'Spinal compression fracture',
            feels: 'Sudden back pain after lifting, a cough or a minor fall, and over time a loss of height or a rounded back.',
            means: 'A vertebra collapsing under load, usually because of osteoporosis. See a doctor: it’s a sign to check and treat bone strength.',
          },
        ],
      },
    ],
    warnings: [
      'Chest pain with breathlessness, sweating, nausea, or pain spreading to the arm, jaw or back: call emergency services.',
      'A sudden, tearing pain between the shoulder blades: call emergency services.',
      'Back pain with fever, unexplained weight loss, a history of cancer, or pain that’s worst at night.',
    ],
  },

  {
    id: 'lower_back',
    label: 'Lower back',
    on: ['lumbar_vertebrae'],
    side: 'both',
    size: 0.28,
    facing: 'back',
    summary:
      'Five large vertebrae carry most of your weight, with the sacrum and tailbone below. Low back pain is very common and usually not serious; staying gently active is the best treatment for most kinds.',
    spots: [
      {
        id: 'lower_across',
        label: 'Across the low back',
        where: 'Across the low back, aching or tight',
        facing: 'back',
        causes: [
          {
            name: 'Back strain',
            aka: 'Nonspecific low back pain',
            feels: 'Aching or tightness across the low back, worse bending, lifting or sitting long, sometimes starting with a sudden twist.',
            means:
              'Strained muscles, ligaments or joints, with no serious cause. Most gets much better within 6 weeks; keep moving, as bed rest makes it slower to recover.',
          },
        ],
      },
      {
        id: 'lower_leg',
        label: 'Down the leg',
        where: 'From the buttock down the back or side of the leg, below the knee',
        facing: 'back-outer',
        shift: { up: -0.12 },
        causes: [
          {
            name: 'Sciatica',
            aka: 'Lumbar radiculopathy',
            feels:
              'Sharp, shooting or burning pain from the buttock down the leg, often below the knee, with tingling or numbness. The leg often hurts more than the back.',
            means: 'A nerve root pinched in the low back, usually by a bulging disc. Most improve within 6–12 weeks with activity and time.',
          },
        ],
      },
      {
        id: 'lower_dimple',
        label: 'One side, at the dimple',
        where: 'One side, at the dimple just below the waist, sometimes into the buttock',
        facing: 'back-outer',
        on: ['sacrum_coccyx'],
        shift: { up: 0.03 },
        causes: [
          {
            name: 'Sacroiliac joint pain',
            aka: 'SI joint dysfunction',
            feels: 'Pain over one side of the low back at the dimple, sometimes into the buttock or groin, worse standing on one leg, climbing stairs or rolling in bed.',
            means: 'Irritation of the joint between the base of the spine and the pelvis, common in pregnancy and after falls.',
          },
        ],
      },
      {
        id: 'lower_walking',
        label: 'Legs, when walking',
        where: 'The low back and both legs, after standing or walking a while',
        facing: 'back',
        shift: { up: -0.04 },
        causes: [
          {
            name: 'Spinal stenosis',
            feels:
              'Heavy, aching, tingling legs after standing or walking for a few minutes, eased by sitting or bending forward, like leaning on a shopping cart.',
            means: 'The space around the nerves in the low back narrowing with age. Exercise, especially bending-forward ones like cycling, helps.',
          },
        ],
      },
      {
        id: 'lower_morning',
        label: 'Stiff in the morning',
        where: 'The low back and buttocks, stiffest in the morning, better with movement',
        facing: 'back',
        shift: { up: 0.04 },
        causes: [
          {
            name: 'Inflammatory back pain',
            aka: 'Axial spondyloarthritis, ankylosing spondylitis',
            feels:
              'Back pain that started before 45, has lasted over 3 months, is stiffest in the morning for over half an hour, wakes you late in the night and eases with exercise, not rest.',
            means: 'An inflammatory condition of the spine and pelvis. A doctor can test for it, and treatment works well.',
          },
        ],
      },
      {
        id: 'lower_arching',
        label: 'Arching back hurts',
        where: 'The low back of a young athlete, worse arching backwards',
        facing: 'back',
        shift: { up: -0.08 },
        causes: [
          {
            name: 'Spondylolysis',
            feels: 'Low back pain in a young athlete, worse leaning backward, as in gymnastics, dancing, diving or fast bowling.',
            means: 'A stress fracture at the back of a vertebra. It needs a break from the sport and a doctor’s check.',
          },
        ],
      },
      {
        id: 'lower_tailbone',
        label: 'Tailbone',
        where: 'The very bottom of the spine, when sitting',
        facing: 'back',
        on: ['sacrum_coccyx'],
        shift: { up: -0.05 },
        causes: [
          {
            name: 'Tailbone pain',
            aka: 'Coccydynia',
            feels: 'Pain at the tailbone when sitting, especially leaning back, and when getting up.',
            means: 'A bruised or strained tailbone, often after a fall or childbirth. A cushion with a cut-out and sitting forward help.',
          },
        ],
      },
    ],
    warnings: [
      'Numbness around the genitals, bottom or inner thighs, new trouble controlling bladder or bowels, or weakness in both legs: get emergency help.',
      'Back pain with fever, after a big fall or accident, or with a history of cancer or unexplained weight loss.',
      'Pain that’s worst at night and doesn’t ease with rest or changing position.',
      'Sudden pain with osteoporosis or long-term steroid use.',
      'Pain in the side below the ribs with fever or pain passing urine: it may be the kidney.',
    ],
  },

  {
    id: 'hip',
    label: 'Hip & groin',
    on: ['femur', 'hip_bone'],
    joint: true,
    side: 'right',
    size: 0.24,
    facing: 'front-outer',
    summary:
      'A deep ball-and-socket joint. Real hip joint pain is usually felt in the groin; pain on the outer hip or in the buttock usually comes from tendons or the back.',
    spots: [
      {
        id: 'hip_outer',
        label: 'Outer hip',
        where: 'The bony point on the outside of the hip, tender to lie on',
        facing: 'outer',
        shift: { up: -0.04 },
        causes: [
          {
            name: 'Gluteal tendinopathy',
            aka: 'Greater trochanteric pain syndrome, trochanteric bursitis',
            feels:
              'An ache on the outside of the hip, worse lying on that side, climbing stairs, standing on one leg or sitting with crossed legs.',
            means: 'Overloaded hip muscle tendons where they attach to the thigh bone, most common in women over 40. Specific strengthening helps most.',
          },
        ],
      },
      {
        id: 'hip_groin',
        label: 'Groin, deep',
        where: 'Deep in the groin, sometimes down to the knee',
        facing: 'front',
        causes: [
          {
            name: 'Hip osteoarthritis',
            feels:
              'A deep ache in the groin, sometimes down the thigh to the knee, with stiffness getting in and out of cars or putting on socks; mostly after 50.',
            means: 'Wear of the hip joint’s cartilage. Exercise and a healthy weight help a lot; a replacement works well when it’s severe.',
          },
          {
            name: 'Hip impingement or labral tear',
            aka: 'FAI',
            feels: 'A deep groin pain with clicking or catching, worse sitting long, deep squats or twisting; in younger, active people.',
            means: 'An extra bump of bone on the ball or the socket pinching the cartilage rim (the labrum).',
          },
        ],
      },
      {
        id: 'hip_inner',
        label: 'Inner groin, sport',
        where: 'The inner groin and the top of the inner thigh, in sport',
        facing: 'front-inner',
        shift: { up: -0.05 },
        causes: [
          {
            name: 'Groin strain',
            aka: 'Adductor-related groin pain',
            feels: 'Pain on the inside top of the thigh, worse kicking, sprinting, changing direction or squeezing the knees together.',
            means: 'Strained or overloaded inner-thigh muscles where they attach to the pelvis.',
          },
          {
            name: 'Sports hernia',
            aka: 'Inguinal-related groin pain',
            feels: 'Pain low in the belly and the groin with sprinting, sit-ups, kicking or coughing.',
            means: 'Strain of the belly wall at the groin. A bulge that comes and goes is a true hernia, which a doctor should see.',
          },
        ],
      },
      {
        id: 'hip_snap',
        label: 'Front, snapping',
        where: 'The front of the hip, with a snap or clunk',
        facing: 'front-outer',
        shift: { up: 0.02 },
        causes: [
          {
            name: 'Snapping hip',
            aka: 'Iliopsoas tendinopathy',
            feels: 'A clunk or snap at the front of the hip when lifting the leg or getting up, sometimes painful.',
            means: 'A tendon flicking over a bony ridge. Painless snapping is harmless; painful snapping improves with stretching and strengthening.',
          },
        ],
      },
      {
        id: 'hip_buttock',
        label: 'Deep in the buttock',
        where: 'Deep in the buttock, sometimes down the leg',
        facing: 'back',
        causes: [
          {
            name: 'Deep gluteal syndrome',
            aka: 'Piriformis syndrome',
            feels: 'A deep ache in the buttock, worse sitting, sometimes with sciatica-like pain down the leg.',
            means: 'The sciatic nerve irritated in the buttock. Pain from the low back feels similar and is more common.',
          },
        ],
      },
    ],
    warnings: [
      'An older person who can’t stand or walk after a fall: get emergency help, it may be a broken hip.',
      'Hip pain with fever, or a hot, swollen joint.',
      'A child or teenager with a limp, or hip or knee pain that doesn’t settle.',
      'A painful or hard lump in the groin, or one that won’t go back in.',
    ],
  },

  {
    id: 'thigh',
    label: 'Thigh',
    on: ['femur'],
    side: 'right',
    size: 0.36,
    facing: 'front-outer',
    summary:
      'The thigh bone is the body’s strongest, wrapped in the biggest muscles. Thigh pain is mostly muscle, but a deep, growing ache in runners can be the bone.',
    spots: [
      {
        id: 'thigh_back',
        label: 'Back of the thigh',
        where: 'The back of the thigh, suddenly while running',
        facing: 'back',
        causes: [
          {
            name: 'Hamstring strain',
            feels: 'A sudden sharp pain at the back of the thigh while sprinting or kicking, sometimes with a pop and bruising later.',
            means:
              'A tear in a hamstring muscle. Most heal in a few weeks with gradually building exercises; a loud pop with big bruising near the buttock needs a doctor.',
          },
        ],
      },
      {
        id: 'thigh_front',
        label: 'Front of the thigh',
        where: 'The front of the thigh',
        facing: 'front',
        causes: [
          {
            name: 'Quadriceps strain',
            feels: 'Pain at the front of the thigh after sprinting, kicking or jumping.',
            means: 'A strained thigh muscle.',
          },
          {
            name: 'Thigh bruise',
            aka: 'Dead leg',
            feels: 'A deep, sore bruise after a knock, making it hard to bend the knee.',
            means: 'Bleeding in the muscle. Gentle movement helps; avoid massaging it hard for the first days.',
          },
        ],
      },
      {
        id: 'thigh_outer',
        label: 'Outer thigh, burning',
        where: 'The outer thigh, burning or numb',
        facing: 'outer',
        shift: { up: 0.06 },
        causes: [
          {
            name: 'Meralgia paresthetica',
            feels: 'Burning, tingling or numbness on the outer thigh, worse standing or walking, and with tight belts or trousers.',
            means: 'A skin nerve squeezed at the hip crease, often with weight gain, pregnancy or tight clothing. Usually harmless.',
          },
        ],
      },
      {
        id: 'thigh_bone',
        label: 'Deep in the bone',
        where: 'Deep in the thigh or groin, building with running',
        facing: 'front-outer',
        shift: { up: 0.08 },
        causes: [
          {
            name: 'Thigh bone stress fracture',
            aka: 'Femoral stress fracture',
            feels: 'A deep, vague ache in the thigh or groin that builds with running and later aches at rest or at night.',
            means:
              'A small crack from repeated load, more likely with low energy intake, missed periods or low bone density. Stop running and see a doctor.',
          },
        ],
      },
    ],
    warnings: [
      'A swollen, warm, tender calf or thigh, especially after a long journey or surgery: it may be a blood clot.',
      'Deep thigh pain at night or at rest, or after a big impact.',
    ],
  },

  {
    id: 'knee',
    label: 'Knee',
    on: ['femur', 'tibia'],
    joint: true,
    side: 'right',
    size: 0.16,
    facing: 'front',
    summary:
      'A hinge between the thigh bone and the shin bone, with the kneecap in front, two cartilage cushions (the menisci) inside and strong ligaments on every side. Where exactly it hurts says a lot about why.',
    spots: [
      {
        id: 'knee_front',
        label: 'Around the kneecap',
        where: 'The front, around or behind the kneecap',
        facing: 'front',
        shift: { up: 0.02 },
        causes: [
          {
            name: 'Patellofemoral pain',
            aka: 'Runner’s knee',
            feels:
              'A dull ache around or behind the kneecap, worse with stairs, squats, running downhill or sitting with bent knees for long.',
            means:
              'An overloaded joint behind the kneecap, very common in runners and teenagers. Strengthening the hips and thighs helps most.',
          },
          {
            name: 'Kneecap bursitis',
            aka: 'Housemaid’s knee',
            feels: 'A soft, swollen bump on the front of the kneecap after a lot of kneeling.',
            means: 'An inflamed fluid sac in front of the kneecap. Red, hot swelling with fever can mean infection.',
          },
        ],
      },
      {
        id: 'knee_below',
        label: 'Below the kneecap',
        where: 'Just below the kneecap, on the tendon',
        facing: 'front',
        shift: { up: -0.045 },
        causes: [
          {
            name: 'Patellar tendinopathy',
            aka: 'Jumper’s knee',
            feels:
              'Pain on the tendon just below the kneecap, worse jumping, squatting or on stairs, and often stiff at the start of exercise.',
            means: 'An overloaded kneecap tendon, common in jumping sports. It responds to gradual strengthening over a few months.',
          },
          {
            name: 'Osgood–Schlatter disease',
            feels: 'A tender, sometimes swollen bump just below the kneecap in a growing, sporty child or teen (about 10–15).',
            means: 'Irritation where the kneecap tendon pulls on the shin bone’s growth plate. It settles once growth slows.',
          },
        ],
      },
      {
        id: 'knee_inner',
        label: 'Inner side',
        where: 'The inner side, along the joint line',
        facing: 'inner',
        causes: [
          {
            name: 'Medial meniscus tear',
            feels:
              'Pain on the inner joint line after twisting with the foot planted, swelling the next day, and catching or locking. After 40 it can come on with little or no injury.',
            means: 'A tear in the knee’s inner cartilage cushion. Many settle with exercise; locking needs a doctor.',
          },
          {
            name: 'MCL sprain',
            feels: 'Pain on the inner side after a blow to the outside of the knee or a twist, and it may feel unstable.',
            means: 'A sprain of the ligament on the inner side. Most heal without surgery in a few weeks, sometimes with a brace.',
          },
        ],
      },
      {
        id: 'knee_inner_below',
        label: 'Inner, below the joint',
        where: 'The inner side, a few centimeters below the joint',
        facing: 'front-inner',
        shift: { up: -0.05 },
        causes: [
          {
            name: 'Pes anserine bursitis',
            aka: 'Pes anserine tendinopathy',
            feels: 'Tenderness on the inner shin just below the knee, worse climbing stairs or getting up from a chair, often with knee arthritis.',
            means: 'Irritation where three thigh tendons attach to the shin bone.',
          },
        ],
      },
      {
        id: 'knee_outer',
        label: 'Outer side',
        where: 'The outer side of the knee',
        facing: 'outer',
        causes: [
          {
            name: 'Iliotibial band syndrome',
            aka: 'ITBS',
            feels:
              'A sharp or burning pain on the outside of the knee in runners and cyclists, starting at about the same point in every run and worse downhill.',
            means:
              'Irritation where the thick band down the outer thigh crosses the knee. Reducing training for a while and strengthening the hips help.',
          },
          {
            name: 'Lateral meniscus tear or LCL sprain',
            feels: 'Pain on the outer joint line after a twist, or after a blow to the inside of the knee.',
            means: 'A tear of the outer cartilage cushion, or a sprain of the ligament on the outer side.',
          },
        ],
      },
      {
        id: 'knee_back',
        label: 'Back of the knee',
        where: 'The back of the knee',
        facing: 'back',
        causes: [
          {
            name: 'Baker’s cyst',
            aka: 'Popliteal cyst',
            feels: 'Tightness or a swelling behind the knee, worse when fully bending or straightening it.',
            means: 'Fluid from the knee joint collecting behind it, usually with arthritis or a meniscus tear.',
          },
          {
            name: 'Hamstring or calf tendon strain',
            feels: 'Pain at the back of the knee after sprinting, jumping or hill running.',
            means: 'Strain where the hamstring or calf muscles attach around the back of the knee.',
          },
        ],
      },
      {
        id: 'knee_unstable',
        label: 'Gives way',
        where: 'Deep in the knee, giving way after a twist',
        facing: 'center',
        causes: [
          {
            name: 'ACL tear',
            feels:
              'A pop during a twist, jump landing or sudden stop, fast swelling within hours, and the knee giving way afterwards.',
            means:
              'A torn anterior cruciate ligament, which stops the shin bone sliding forward. See a doctor: it needs rehab and sometimes surgery.',
          },
          {
            name: 'Kneecap dislocation',
            feels: 'The kneecap slides out to the side during a twist, then often pops back, with swelling and fear of it happening again.',
            means: 'The kneecap left its groove, most often in teenagers. It needs a doctor’s check.',
          },
        ],
      },
      {
        id: 'knee_whole',
        label: 'The whole knee',
        where: 'The whole knee, aching, stiff or swollen',
        facing: 'front-outer',
        causes: [
          {
            name: 'Knee osteoarthritis',
            feels: 'Aching, stiffness after rest, grinding and sometimes swelling, mostly after 50, worse with activity and later in the day.',
            means:
              'Gradual wear of the knee’s cartilage. Exercise, strengthening and a healthy weight help a lot; it isn’t a reason to stop moving.',
          },
          {
            name: 'Gout or pseudogout',
            feels: 'A sudden, very painful, hot, red and swollen knee, often coming on overnight.',
            means: 'Crystals in the joint. See a doctor the same day, to treat it and rule out an infection.',
          },
        ],
      },
    ],
    warnings: [
      'A hot, red, swollen knee with fever, or you feel unwell: see a doctor the same day.',
      'You can’t put weight on it, or it’s locked and won’t straighten.',
      'Fast swelling within hours of an injury.',
      'A swollen, warm, tender calf, especially after a long journey or surgery: it may be a blood clot.',
    ],
  },

  {
    id: 'shin',
    label: 'Shin & calf',
    on: ['tibia', 'fibula'],
    side: 'right',
    size: 0.32,
    facing: 'front-outer',
    summary:
      'The shin bone carries the weight, the thin fibula runs beside it, and the calf muscles sit behind. Shin pain in runners is usually overload; one very sore spot on the bone needs checking.',
    spots: [
      {
        id: 'shin_inner',
        label: 'Inner edge of the shin',
        where: 'The inner edge of the lower shin bone, along a stretch of it',
        facing: 'front-inner',
        shift: { up: -0.06 },
        causes: [
          {
            name: 'Shin splints',
            aka: 'Medial tibial stress syndrome',
            feels: 'An ache along the inner edge of the lower shin, over 5 cm or more, during and after running.',
            means: 'Overload of the bone and its lining, common when running more or on hard ground. Cut back, then build up gradually.',
          },
        ],
      },
      {
        id: 'shin_spot',
        label: 'One spot on the bone',
        where: 'One small, very tender spot on the shin bone',
        facing: 'front',
        causes: [
          {
            name: 'Shin bone stress fracture',
            aka: 'Tibial stress fracture',
            feels: 'Pain on one small spot that gets worse with every step, then aches at rest or at night; hopping on that leg hurts.',
            means: 'A small crack from repeated load. Stop running and see a doctor; it needs weeks off impact.',
          },
        ],
      },
      {
        id: 'shin_tight',
        label: 'Tight during exercise',
        where: 'The front or outer shin, tight and burning during exercise',
        facing: 'front-outer',
        shift: { up: 0.05 },
        causes: [
          {
            name: 'Exertional compartment syndrome',
            feels:
              'Tightness, burning or aching that builds at about the same point in every run, sometimes with numbness in the foot, and eases within minutes of stopping.',
            means: 'The muscles swell inside a tight casing during exercise. A specialist can measure the pressure.',
          },
        ],
      },
      {
        id: 'shin_calf',
        label: 'Calf',
        where: 'The calf muscle, at the back of the lower leg',
        facing: 'back',
        shift: { up: 0.06 },
        causes: [
          {
            name: 'Calf strain',
            aka: 'Tennis leg',
            feels: 'A sudden sharp pain in the calf, as if kicked, while pushing off or lunging.',
            means: 'A tear in a calf muscle, usually the inner one. Most heal in a few weeks with gradual loading.',
          },
          {
            name: 'Cramp',
            feels: 'A sudden, hard, painful knot in the calf for seconds to minutes, often at night.',
            means: 'An involuntary muscle contraction; stretching the calf eases it. Frequent cramps are worth mentioning to a doctor.',
          },
        ],
      },
      {
        id: 'shin_outer',
        label: 'Outer lower leg',
        where: 'The outer lower leg, on the thin bone',
        facing: 'outer',
        on: ['fibula'],
        shift: { up: -0.08 },
        causes: [
          {
            name: 'Fibula stress fracture',
            feels: 'Pain on one spot of the outer lower leg bone that builds with running.',
            means: 'A small crack in the thin outer bone. Rest from running and see a doctor.',
          },
        ],
      },
    ],
    warnings: [
      'One calf swollen, warm, red or tender, especially after a long journey, surgery or on the pill: get it checked urgently for a blood clot.',
      'Severe, growing pain with a tight, hard, swollen leg after an injury: get emergency help.',
      'You can’t put weight on the leg after an injury.',
    ],
  },

  {
    id: 'ankle',
    label: 'Ankle',
    on: ['tibia', 'foot_bones'],
    joint: true,
    side: 'right',
    size: 0.13,
    facing: 'front-outer',
    summary:
      'The shin bones grip the top of the foot like a clamp, held by ligaments on each side, with the Achilles tendon behind. Sprains are the most common sports injury of all.',
    spots: [
      {
        id: 'ankle_outer',
        label: 'Outer ankle',
        where: 'The outer ankle, in front of and below the ankle bone',
        facing: 'outer',
        shift: { up: -0.01, forward: 0.01 },
        causes: [
          {
            name: 'Ankle sprain',
            aka: 'Lateral ankle sprain',
            feels: 'Pain, swelling and bruising on the outer ankle after rolling the foot inward.',
            means:
              'Stretched or torn ligaments on the outside of the ankle. Early gentle movement and balance exercises speed recovery and help prevent the next one.',
          },
        ],
      },
      {
        id: 'ankle_behind_outer',
        label: 'Behind the outer bone',
        where: 'Behind the outer ankle bone',
        facing: 'back-outer',
        causes: [
          {
            name: 'Peroneal tendinopathy',
            feels: 'Pain and sometimes swelling behind and below the outer ankle bone, worse on uneven ground.',
            means: 'Overloaded tendons that steady the ankle, often after a sprain.',
          },
        ],
      },
      {
        id: 'ankle_inner',
        label: 'Inner ankle',
        where: 'The inner ankle and arch',
        facing: 'inner',
        causes: [
          {
            name: 'Posterior tibial tendon dysfunction',
            feels: 'Pain and swelling on the inner ankle and arch, with the arch slowly flattening, mostly in middle age.',
            means: 'The main tendon that holds up the arch is overloaded. Early treatment with support and exercises prevents a flat foot.',
          },
          {
            name: 'Tarsal tunnel syndrome',
            feels: 'Burning, tingling or numbness along the inner ankle into the sole of the foot.',
            means: 'A nerve squeezed behind the inner ankle bone.',
          },
        ],
      },
      {
        id: 'ankle_achilles',
        label: 'Achilles tendon',
        where: 'The back of the ankle, on the tendon above the heel',
        facing: 'back',
        shift: { up: 0.03 },
        causes: [
          {
            name: 'Achilles tendinopathy',
            feels: 'Pain and stiffness in the tendon 2–6 cm above the heel, worst in the morning and at the start of exercise.',
            means: 'An overloaded Achilles tendon. Calf strengthening over about 3 months works well.',
          },
          {
            name: 'Achilles rupture',
            feels: 'A sudden snap, as if kicked in the back of the ankle, then you can’t push off or stand on tiptoe.',
            means: 'A torn Achilles tendon. See a doctor the same day; early treatment matters.',
          },
        ],
      },
      {
        id: 'ankle_front',
        label: 'Front of the ankle',
        where: 'The front of the ankle',
        facing: 'front',
        causes: [
          {
            name: 'Ankle impingement',
            feels: 'A pinching pain at the front of the ankle at the bottom of a squat, lunge or when kicking.',
            means: 'Bone spurs or soft tissue pinched as the shin moves over the foot, common in footballers.',
          },
          {
            name: 'High ankle sprain',
            aka: 'Syndesmosis injury',
            feels: 'Pain above the ankle at the front after the foot was twisted outward.',
            means: 'A sprain of the ligaments joining the two shin bones. It takes longer to heal than a usual sprain.',
          },
        ],
      },
      {
        id: 'ankle_deep',
        label: 'Deep, after a sprain',
        where: 'Deep in the ankle, weeks after a sprain that won’t settle',
        facing: 'center',
        causes: [
          {
            name: 'Talus cartilage injury',
            aka: 'Osteochondral lesion',
            feels: 'A deep ache, swelling, catching or locking months after a sprain, worse with impact.',
            means: 'Damage to the cartilage and bone surface inside the ankle joint. An MRI shows it.',
          },
        ],
      },
    ],
    warnings: [
      'You couldn’t take four steps right after the injury, or the bone is tender at the back edge or tip of either ankle bone: you need an X-ray.',
      'A snap at the back of the heel, or you can’t stand on tiptoe.',
      'The foot is cold, pale, blue or numb, or the ankle looks out of shape.',
    ],
  },

  {
    id: 'foot',
    label: 'Foot & heel',
    on: ['foot_bones'],
    side: 'right',
    size: 0.2,
    facing: 'front-outer',
    summary:
      'Twenty-six bones, with a band under the sole holding up the arch. Foot pain often comes from shoes, a sudden increase in walking or running, or how much time you spend standing.',
    spots: [
      {
        id: 'foot_heel_bottom',
        label: 'Under the heel',
        where: 'Under the heel, worst with the first steps in the morning',
        facing: 'back',
        shift: { up: -0.025, forward: 0.02 },
        causes: [
          {
            name: 'Plantar heel pain',
            aka: 'Plantar fasciitis',
            feels:
              'A sharp pain under the heel with the first steps in the morning or after sitting, easing as you walk, then aching after long standing.',
            means:
              'Overload of the thick band under the sole where it attaches to the heel. Calf stretches, supportive shoes and gradual loading help; most cases settle within months.',
          },
        ],
      },
      {
        id: 'foot_heel_back',
        label: 'Back of the heel',
        where: 'The back of the heel, where the tendon attaches',
        facing: 'back',
        causes: [
          {
            name: 'Insertional Achilles tendinopathy',
            aka: 'Haglund’s, heel bursitis',
            feels: 'Pain where the Achilles attaches to the heel, sometimes with a bony bump that rubs on shoes.',
            means: 'An irritated tendon and fluid sac at the heel bone. A small heel raise and open-backed shoes help.',
          },
          {
            name: 'Sever’s disease',
            feels: 'Heel pain in active children aged about 8–14, worse with running and jumping.',
            means: 'Irritation of the growth plate at the back of the heel bone. It settles as growth slows.',
          },
        ],
      },
      {
        id: 'foot_ball',
        label: 'Ball of the foot',
        where: 'The ball of the foot, under the base of the toes',
        facing: 'center',
        shift: { up: -0.03, forward: 0.06 },
        causes: [
          {
            name: 'Metatarsalgia',
            feels: 'An ache under the ball of the foot, like walking on a stone, worse in thin soles or high heels.',
            means: 'Overload of the ends of the long foot bones. Cushioned shoes and a small pad help.',
          },
          {
            name: 'Morton’s neuroma',
            feels: 'Burning, tingling or numbness between the 3rd and 4th toes, like a pebble in the shoe, eased by taking the shoe off.',
            means: 'A thickened nerve between the toe bones. Wider shoes help.',
          },
        ],
      },
      {
        id: 'foot_top',
        label: 'Top of the foot',
        where: 'One spot on the top of the foot',
        facing: 'center',
        shift: { up: 0.03, forward: 0.03 },
        causes: [
          {
            name: 'Metatarsal stress fracture',
            aka: 'March fracture',
            feels: 'Pain on one spot on top of the foot that builds with running or long walks, sometimes with swelling.',
            means: 'A small crack in one of the long foot bones. Rest from impact and see a doctor.',
          },
        ],
      },
      {
        id: 'foot_big_toe',
        label: 'Big toe joint',
        where: 'The big toe joint',
        facing: 'inner',
        shift: { forward: 0.08, up: -0.01 },
        causes: [
          {
            name: 'Bunion',
            aka: 'Hallux valgus',
            feels: 'A bony bump on the inner side of the big toe joint, with the toe leaning toward the others, sore in tight shoes.',
            means: 'The big toe joint slowly drifting out of line. Wider shoes help; surgery only if it stays painful.',
          },
          {
            name: 'Stiff big toe',
            aka: 'Hallux rigidus',
            feels: 'A stiff, painful big toe joint, worse pushing off when walking or running.',
            means: 'Wear of the big toe joint. Stiff-soled shoes help.',
          },
          {
            name: 'Gout',
            feels: 'Sudden, severe pain, redness and swelling of the big toe joint, often overnight, so even a bedsheet hurts.',
            means: 'Uric acid crystals in the joint. See a doctor; medicine and diet changes prevent attacks.',
          },
        ],
      },
    ],
    warnings: [
      'Diabetes and a foot sore, a color change or new numbness: see a doctor promptly.',
      'You can’t take four steps after an injury, or the bone is tender on the outer side of the midfoot or the bump on the inner side.',
      'A red, hot, swollen foot with fever, or a foot or toe that’s cold, pale or blue.',
    ],
  },
];

export type PainAreaId = (typeof PAIN_AREAS)[number]['id'];

export const PAIN_AREA_BY_ID: Record<string, PainArea> = Object.fromEntries(PAIN_AREAS.map((a) => [a.id, a]));

/** The area to open from a bone's page: where aches around that bone usually are. */
export const AREA_OF_BONE: Partial<Record<OrganPartId, string>> = {
  mandible: 'jaw',
  teeth: 'jaw',
  cervical_vertebrae: 'neck',
  thoracic_vertebrae: 'upper_back',
  ribs: 'upper_back',
  sternum: 'upper_back',
  lumbar_vertebrae: 'lower_back',
  sacrum_coccyx: 'lower_back',
  clavicle: 'shoulder',
  scapula: 'shoulder',
  humerus: 'shoulder',
  ulna: 'elbow',
  radius: 'wrist',
  hand_bones: 'wrist',
  hip_bone: 'hip',
  femur: 'thigh',
  patella: 'knee',
  tibia: 'shin',
  fibula: 'shin',
  foot_bones: 'foot',
};

export const PAIN_DISCLAIMER =
  'Common causes to talk over with a doctor or physical therapist, not a diagnosis. See one if pain is severe, lasts more than a few weeks or keeps you from everyday things.';
