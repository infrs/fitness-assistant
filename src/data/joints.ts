// The skeleton's main joints, for the bones layer of the 3D body: where bones meet, what kind of
// joint it is and what it lets you do. One opens like a bone does, with the bones that meet there
// picked out, and leads to the aches and pains around it.
//
// Plain TypeScript with type-only imports, like the other data files.

import type { OrganPartId } from './organs';

export type JointId = 'jaw' | 'shoulder' | 'elbow' | 'wrist' | 'spine' | 'sacroiliac' | 'hip' | 'knee' | 'ankle';

export interface Joint {
  id: JointId;
  /** Its name, as an anatomy book gives it; names.ts translates it. */
  label: string;
  /** The bones that meet there, picked out on the body while it's open. */
  bones: OrganPartId[];
  /** Its aches and pains area. The camera frames the joint as that area does, unless `view` is given. */
  aches: string;
  /** How the camera frames it otherwise: the bones (with `meet`, where the first two meet), at least `size` meters. */
  view?: { meet?: boolean; size: number; azimuth: number; frame: 'right' | 'both' };
  about: string;
}

export const JOINTS: readonly Joint[] = [
  {
    id: 'jaw',
    label: 'Temporomandibular joint',
    bones: ['mandible', 'skull'],
    aches: 'jaw',
    about:
      'The jaw joint, where the lower jaw hinges on the skull just in front of each ear. It both hinges and slides forward, which lets you open wide, chew and talk, and a small disc of cartilage cushions it. It works thousands of times a day; clenching or grinding the teeth is a common reason it aches.',
  },
  {
    id: 'shoulder',
    label: 'Shoulder joint',
    bones: ['humerus', 'scapula'],
    aches: 'shoulder',
    about:
      'A ball-and-socket joint: the rounded head of the humerus against a shallow socket on the shoulder blade. The shallow fit gives it the widest range of motion in the body, and the rotator cuff muscles hold it in place, which is why they strain so often and why the shoulder dislocates more than any other joint.',
  },
  {
    id: 'elbow',
    label: 'Elbow joint',
    bones: ['humerus', 'ulna', 'radius'],
    aches: 'elbow',
    about:
      'A hinge between the humerus and the ulna, with the radius turning beside it. The hinge bends and straightens the arm; the radius rolling over the ulna turns the palm up and down. The forearm muscles’ tendons attach on either side of it, where tennis and golfer’s elbow hurt.',
  },
  {
    id: 'wrist',
    label: 'Wrist joint',
    bones: ['radius', 'hand_bones'],
    aches: 'wrist',
    about:
      'Where the radius meets the first row of the small carpal bones. It tips the hand up, down and side to side, while turning it comes from the forearm. On the palm side, the finger tendons and a nerve to the hand pass through the narrow carpal tunnel.',
  },
  {
    id: 'spine',
    label: 'Joints of the spine',
    bones: ['cervical_vertebrae', 'thoracic_vertebrae', 'lumbar_vertebrae'],
    aches: 'lower_back',
    view: { size: 0.6, azimuth: 180, frame: 'both' },
    about:
      'Each pair of vertebrae is joined three ways: a cushioning disc between them and two small facet joints behind. Each moves only a little, but together they let the spine bend, twist and take shocks. The discs lose water with age, one reason people get slightly shorter.',
  },
  {
    id: 'sacroiliac',
    label: 'Sacroiliac joint',
    bones: ['sacrum_coccyx', 'hip_bone'],
    aches: 'lower_back',
    view: { meet: true, size: 0.22, azimuth: 180, frame: 'both' },
    about:
      'Where the base of the spine, the sacrum, meets the hip bone on each side. It moves only a few millimeters, locking the spine into the pelvis and passing your weight down to the legs. It loosens in pregnancy, and it’s a common, often overlooked cause of low back pain.',
  },
  {
    id: 'hip',
    label: 'Hip joint',
    bones: ['femur', 'hip_bone'],
    aches: 'hip',
    about:
      'A deep ball-and-socket joint: the head of the femur sits snugly in the hip bone’s socket, held by some of the strongest ligaments in the body. It carries your upper body with every step and several times your weight when you run, so it’s built for stability more than range.',
  },
  {
    id: 'knee',
    label: 'Knee joint',
    bones: ['femur', 'tibia', 'patella'],
    aches: 'knee',
    about:
      'The largest joint in the body, where the femur rests on the tibia and the kneecap glides in front. Two crescent-shaped menisci cushion it, and four main ligaments, the ACL among them, keep the bones from sliding apart. It mostly bends and straightens, with a little twist, which is why sudden turns are hard on it.',
  },
  {
    id: 'ankle',
    label: 'Ankle joint',
    bones: ['tibia', 'fibula', 'foot_bones'],
    aches: 'ankle',
    about:
      'A hinge where the ends of the tibia and fibula wrap around the talus, the top bone of the foot. It points the foot up and down; tipping it inward and outward happens in the joint just below. Its outer ligaments are the ones torn in a sprained ankle, the most common sports injury.',
  },
];

export const JOINT_BY_ID = Object.fromEntries(JOINTS.map((joint) => [joint.id, joint])) as Record<JointId, Joint>;

export const isJointId = (id: string): id is JointId => id in JOINT_BY_ID;
