// What each muscle group and muscle does, in a few sentences, shown when you open a group or
// pick a muscle. Kept apart from muscles.ts so the 3D viewer and build scripts don't load it.

import type { MuscleGroupId, SubMuscleId } from './muscles';
import type { RegionId } from './regions';

/** Training areas with several groups; one-group areas use that group's description. */
export const REGION_ABOUT: Partial<Record<RegionId, string>> = {
  back: 'Several layers of muscle: the trapezius from the neck to the middle of the back, the rhomboids between the shoulder blades, the broad lats down the sides, and the erector spinae along the spine. Rows and pull-ups train most of it; deadlifts and back extensions add the lower back.',
  arms: 'The biceps and brachialis on the front bend the elbow, the triceps on the back straighten it, and the forearm muscles move the wrist and fingers. The triceps are the bigger share of the upper arm, so pushing moves matter as much as curls.',
  glutes:
    'The gluteus maximus extends the hip, driving you up from squats and forward in sprints and jumps, while the gluteus medius and tensor fasciae latae on the side hold the pelvis level on every step. Strong glutes also help protect the knees and lower back.',
  legs: 'The quadriceps on the front straighten the knee, the hamstrings on the back bend it and extend the hip, the adductors pull the legs together, and the calves point the foot. Squats, lunges and deadlifts train most of them at once.',
};

export const GROUP_ABOUT: Record<MuscleGroupId, string> = {
  chest:
    'The pectoralis major fans across the front of the chest, from the collarbone and breastbone to the upper arm, with the serratus anterior along the ribs below the armpit. Together they push your arms forward and across your body, as in a push-up, a bench press or a hug.',
  shoulders:
    'The deltoid caps the shoulder in three parts, front, side and back, and lifts the arm in every direction. Under it, the rotator cuff holds the ball of the upper arm in its shallow socket, so strong, balanced shoulders are less prone to injury.',
  biceps:
    'The front of the upper arm: the two-headed biceps over the brachialis, with the small coracobrachialis near the armpit. They bend the elbow, and the biceps also turns the palm up, which is why curls with the palms up work it most.',
  triceps:
    'The back of the upper arm, about two-thirds of its muscle. The three heads of the triceps straighten the elbow in every push, from push-ups to overhead presses, helped by the small anconeus.',
  forearms:
    'About twenty muscles run from the elbow to the wrist and fingers, with more small muscles in the hand itself. Those on the palm side bend the wrist and fingers to grip; those on the back straighten them. A strong grip helps almost every pulling and carrying exercise.',
  abdominals:
    'The rectus abdominis, the six-pack, runs down the front of the belly, and the obliques wrap around the sides. They bend and twist the trunk, and brace it to protect the spine when you lift, push or carry. Visible abs depend more on body fat than on training.',
  neck:
    'Several layers of muscle hold up and move the head, which weighs about 5 kg. They turn, tilt and nod it, and the ones at the back and sides keep it upright all day, which is why they stiffen after hours at a screen.',
  traps:
    'The trapezius is a large diamond-shaped muscle from the base of the skull down to the middle of the back. Its upper part runs from the neck to the shoulder and lifts the shoulders, as in a shrug or when you carry heavy bags.',
  middle_back:
    'Between and below the shoulder blades: the middle and lower trapezius and the two rhomboids. They pull the shoulder blades together and down, holding your shoulders back and steady for rows, pull-ups and good posture.',
  lats:
    'The latissimus dorsi is the widest muscle of the back, running from the lower spine and pelvis up to the upper arm, with the teres major beside it. They pull the arms down and back, as in pull-ups and rows, and give the back its V shape.',
  lower_back:
    'The erector spinae are three columns of muscle along each side of the spine. They straighten the back, hold you upright and keep the spine stable when you bend, lift or carry.',
  glutes:
    'The gluteus maximus is the largest muscle in the body. It extends the hip, driving you up from a squat, up the stairs and forward when you run or jump.',
  abductors:
    'On the outer side of the hip: the gluteus medius and the tensor fasciae latae. They lift the leg out to the side and, more importantly, keep your pelvis level each time you stand on one leg, which happens with every step.',
  adductors:
    'The muscles on the inside of the thigh pull the legs together and steady the hips and knees when you squat, run or change direction.',
  quadriceps:
    'The quadriceps on the front of the thigh straighten the knee; the rectus femoris, the only one that crosses the hip, also lifts the thigh. The long, thin sartorius crosses over them. They’re key for standing up, climbing stairs and jumping.',
  hamstrings:
    'Three muscles on the back of the thigh, one of them with two heads, bend the knee and, all but the short head, extend the hip. They’re easily strained when sprinting, so training them helps protect the knees and hips.',
  calves:
    'The gastrocnemius and soleus join into the Achilles tendon and point the foot, pushing you off the ground with every step. The fibularis muscles on the outside steady the ankle, and the tibialis anterior on the shin lifts the foot.',
};

export const MUSCLE_ABOUT: Record<SubMuscleId, string> = {
  // Chest
  pec_major_clavicular:
    'The upper part of the chest, starting from the inner half of the collarbone. It lifts the arm forward and up as well as across, so incline presses and low-to-high flyes work it most.',
  pec_major_sternocostal:
    'The largest part of the chest, from the breastbone and upper ribs to the upper arm. It does most of the work in flat presses, push-ups and flyes, pulling the arm across the body.',
  pec_major_abdominal:
    'The lowest fibers of the chest, coming up from the sheath around the abs. They pull the arm down and across, so dips, decline presses and high-to-low cable crossovers work them most.',
  serratus_anterior:
    'Saw-toothed strips along the side of the ribs, under the armpit. It pulls the shoulder blade forward around the ribs and holds it flat against them; when it’s weak, the shoulder blade sticks out. An extra push at the top of a push-up trains it.',
  pec_minor:
    'A small, thin muscle under the pectoralis major, from the upper ribs to the front of the shoulder blade. It pulls the shoulder blade forward and down; when it’s tight from long hours of sitting, it helps round the shoulders forward.',

  // Shoulders
  deltoid_anterior:
    'The front of the shoulder. It raises the arm forward and helps in every press and push, so it often gets plenty of work from chest training already.',
  deltoid_lateral:
    'The side of the shoulder, which gives it its width. It lifts the arm out to the side, as in lateral raises, and is hard to train with presses alone.',
  deltoid_posterior:
    'The back of the shoulder. It pulls the arm backward and turns it out, as in rear-delt flyes and face pulls. It’s often weaker than the front, which can round the shoulders forward.',
  supraspinatus:
    'Sits above the ridge of the shoulder blade and runs under the bony top of the shoulder to the upper arm. It starts lifting the arm out to the side and holds the ball in its socket. It’s the rotator cuff muscle most often injured.',
  infraspinatus:
    'Covers most of the back of the shoulder blade. As part of the rotator cuff, it turns the arm outward and keeps the ball of the shoulder centered, so external rotations train it.',
  teres_minor:
    'A small rotator cuff muscle along the outer edge of the shoulder blade. It helps the infraspinatus turn the arm outward and steadies the shoulder joint.',
  subscapularis:
    'The largest rotator cuff muscle, lying on the front of the shoulder blade between it and the ribs. It turns the arm inward and holds the ball of the upper arm in its socket, especially when the arm is raised.',

  // Biceps
  biceps_long_head:
    'The outer head of the biceps, whose tendon runs over the top of the shoulder joint. Curls with the arms behind the body, like incline curls, stretch it and work it most.',
  biceps_short_head:
    'The inner head of the biceps, starting from a small hook of the shoulder blade at the front of the shoulder. Curls with the arms in front of the body, like preacher and concentration curls, tend to favor it.',
  brachialis:
    'Lies under the biceps and is the elbow’s main bender, whichever way the palm faces. Building it pushes the biceps up and makes the arm look thicker; hammer and reverse curls work it well.',
  coracobrachialis:
    'A small muscle high on the inner arm, from the shoulder blade to the upper-arm bone. It helps pull the arm forward and toward the body, and works in chest flyes and presses.',

  // Triceps
  triceps_long_head:
    'The biggest head, on the inner back of the arm. It’s the only head that crosses the shoulder, so overhead extensions, which stretch it, work it most.',
  triceps_lateral_head:
    'On the outer back of the arm, forming the visible horseshoe. It’s strong in heavy pushes like pushdowns, dips and close-grip presses.',
  triceps_medial_head:
    'The deep head, mostly hidden under the other two, just above the elbow. It works in every elbow extension, light or heavy; reverse-grip pushdowns favor it a little.',
  anconeus:
    'A small triangle at the back of the elbow. It helps straighten the elbow and steadies the joint when you turn your forearm.',

  // Forearms and hands
  brachioradialis:
    'The large muscle on top of the forearm, on the thumb side. It bends the elbow most strongly with the thumb pointing up, so hammer and reverse curls work it well.',
  pronator_teres:
    'Crosses the front of the forearm just below the elbow. It turns the palm down, as when you pour from a jug or turn a key.',
  flexor_carpi_radialis:
    'Runs down the inner forearm to the thumb side of the wrist. It bends the wrist and tilts it toward the thumb; wrist curls train it.',
  palmaris_longus:
    'A thin muscle with a long tendon down the middle of the inner forearm. About one in seven people is missing it on at least one side, with no loss of strength, so surgeons often use its tendon for repairs elsewhere.',
  flexor_carpi_ulnaris:
    'Runs along the little-finger side of the inner forearm. It bends the wrist and tilts it toward the little finger, and is the strongest of the wrist benders.',
  flexor_digitorum_superficialis:
    'Lies in the middle of the inner forearm and splits into tendons for the four fingers. It bends the fingers at their middle joints, which makes it central to a strong grip.',
  extensor_carpi_radialis_longus:
    'Runs down the thumb side of the forearm, beside the brachioradialis. It straightens the wrist and tilts it toward the thumb, and holds the wrist steady when you grip.',
  extensor_carpi_radialis_brevis:
    'Lies just beside the longus. It straightens and steadies the wrist whenever you grip, and overusing it is the main cause of tennis elbow.',
  extensor_digitorum:
    'Runs down the middle of the back of the forearm and splits into the tendons you can see on the back of your hand. It straightens the fingers and opens the hand.',
  extensor_digiti_minimi:
    'A slim muscle beside the extensor digitorum, with its own tendon to the little finger. It lets you straighten the little finger on its own.',
  extensor_carpi_ulnaris:
    'Runs along the little-finger side of the back of the forearm. It straightens the wrist, tilts it toward the little finger, and steadies the wrist when you make a fist.',
  abductor_pollicis_longus:
    'Crosses diagonally over the back of the forearm to the base of the thumb. It moves the thumb away from the palm and helps steady the wrist.',
  extensor_pollicis_brevis:
    'Runs beside the abductor pollicis longus to the thumb and straightens the thumb’s base. When the tendons of these two get inflamed, the result is De Quervain’s tenosynovitis, a painful wrist common in new parents.',
  thenar_muscles:
    'The fleshy ball at the base of the thumb, made of a few small muscles. They bring the thumb across the palm to touch each fingertip, which makes pinching and fine grips possible.',
  hypothenar_muscles:
    'The pad on the little-finger side of the palm. Its small muscles move the little finger and cup the palm, which helps you grip round objects.',
  lumbricals_interossei:
    'Small muscles between and beside the bones of the hand. They spread and close the fingers, and bend the knuckles while keeping the fingers straight, for fine, precise movements.',
  flexor_digitorum_profundus:
    'Lies under the flexor digitorum superficialis and runs all the way to the fingertips. It’s the only muscle that bends the last joint of the fingers, so it does much of the work of a firm grip, as in hangs and farmer’s carries.',
  supinator:
    'A short muscle wrapped around the top of the radius, deep in the upper forearm. It turns the palm up, together with the biceps, and works hard when you turn a screwdriver or a door handle.',

  // Abs
  rectus_abdominis_upper:
    'The part of the six-pack above the navel. It curls the ribcage toward the pelvis, as in crunches and sit-ups. The rectus abdominis is one long muscle, so every ab exercise trains all of it, but some favor one end.',
  rectus_abdominis_lower:
    'The part of the six-pack below the navel. Moves that curl the pelvis up toward the ribs, like reverse crunches and hanging leg raises, tend to favor it.',
  external_oblique:
    'The outermost muscle on the sides of the waist, its fibers running down and forward like hands in your pockets. It twists and side-bends the trunk, and stops it twisting under load, as in side planks and Pallof presses.',
  internal_oblique:
    'Lies under the external oblique, with its fibers running the other way. The internal oblique of one side works with the external oblique of the other to twist the trunk, and both sides together brace it.',
  transversus_abdominis:
    'The deepest layer of the belly, with fibers running around the waist like a belt. It doesn’t move the trunk; it tightens before you lift or push, steadying the spine. Planks and drawing the belly in train it.',
  iliopsoas:
    'Two muscles that join into one: the psoas, from the lower spine, and the iliacus, lining the inside of the pelvis. It’s the strongest hip flexor, lifting the thigh in every step, leg raise and sprint. Long hours of sitting can leave it tight.',

  // Neck
  sternocleidomastoid:
    'The strap you can see on each side of the neck when you turn your head, running from behind the ear to the breastbone and collarbone. One side turns the head the other way; both together bend it forward.',
  scalenes:
    'Three muscles on each side of the neck, from the neck vertebrae to the top ribs. They tilt the neck to the side and lift the top ribs when you breathe hard.',
  splenius_capitis:
    'A broad muscle at the back of the neck, under the trapezius. It tilts the head back and helps turn it, holding your head up while you look down at a phone.',
  levator_scapulae:
    'Runs from the side of the neck down to the top corner of the shoulder blade. It lifts the shoulder blade, and a stiff neck after sleeping awkwardly often comes from it.',

  // Traps
  trapezius_upper:
    'The upper part of the trapezius, from the base of the skull and neck out to the collarbone. It lifts and rotates the shoulder blades, as in shrugs and carrying, and tenses up under stress.',

  // Middle back
  trapezius_middle:
    'The middle part of the trapezius, running straight across between the shoulder blades. It pulls the shoulder blades together, as at the end of every row.',
  trapezius_lower:
    'The lower part of the trapezius, angling up from the middle of the back. It pulls the shoulder blades down and rotates them so you can raise your arms overhead safely; Y-raises target it.',
  rhomboid_major:
    'Lies between the shoulder blades, under the trapezius. It pulls the shoulder blades together and holds them against the ribs, keeping the shoulders back.',
  rhomboid_minor:
    'A small muscle just above the rhomboid major, from the base of the neck to the shoulder blade. It works with the rhomboid major to squeeze the shoulder blades together.',

  // Lats
  latissimus_dorsi:
    'The widest muscle of the back, from the middle and lower spine and the top of the pelvis up to the upper arm. It pulls the arms down and back, as in pull-ups, pulldowns and rows, and powers swimming strokes.',
  teres_major:
    'Runs from the lower corner of the shoulder blade to the upper arm, beside the lats, which is why it’s nicknamed the lat’s little helper. It pulls the arm down and back and turns it in.',

  // Lower back
  iliocostalis:
    'The outer column of the erector spinae, running from the pelvis up to the ribs and neck. It straightens the spine and bends it to the side.',
  longissimus:
    'The middle and longest column of the erector spinae, reaching from the pelvis up to the skull. It does much of the work of holding the spine straight when you bend and lift.',
  spinalis:
    'The smallest, innermost column, lying right against the spine in the upper and middle back. It helps straighten and steady the spine.',
  quadratus_lumborum:
    'A deep, flat muscle on each side of the lower spine, between the lowest rib and the top of the pelvis. It bends the trunk to the side and hitches the hip up, and it’s often behind a stiff, aching lower back.',

  // Glutes
  gluteus_maximus:
    'The largest muscle in the body, shaping the buttocks. It extends the hip, powering you up from a squat, up stairs and forward when you sprint or jump, and helps keep the pelvis upright. Hip thrusts, squats and deadlifts train it.',
  deep_hip_rotators:
    'Six small muscles under the gluteus maximus: the piriformis, the two obturators, the two gemelli and the quadratus femoris. They turn the thigh out and hold the ball of the hip in its socket. A tight piriformis can press on the sciatic nerve.',

  // Outer hips
  gluteus_medius:
    'Fan-shaped, on the outer side of the hip, partly under the gluteus maximus. It lifts the leg out to the side and keeps the pelvis level when you stand on one leg; when it’s weak, the hip drops with each step and the knees can cave in.',
  tensor_fasciae_latae:
    'A small muscle at the front of the hip that pulls on the IT band, a long strip of tough tissue down the outer thigh. It helps lift the leg forward and out, and steadies the hip and knee.',
  gluteus_minimus:
    'The smallest and deepest of the three gluteal muscles, under the gluteus medius. It works with the medius to lift the leg out to the side and to keep the pelvis level as you walk.',

  // Inner thighs
  adductor_longus:
    'The adductor at the front of the inner thigh, and the one most often strained in a groin pull. It pulls the thigh in toward the other leg.',
  adductor_magnus:
    'The largest adductor, filling much of the inner and back of the thigh. Besides pulling the legs together, part of it works like a hamstring, extending the hip in squats and lunges.',
  gracilis:
    'A long, thin strap down the inner thigh, from the pubic bone to just below the knee. It pulls the leg in and helps bend the knee.',
  pectineus:
    'A small, flat muscle at the top of the inner thigh, in the groin. It pulls the thigh in and helps lift it forward.',
  adductor_brevis:
    'A short adductor high on the inner thigh, under the adductor longus and the pectineus. It pulls the thigh in and helps lift it forward.',

  // Quads
  rectus_femoris:
    'Runs straight down the middle of the front thigh and is the only quadriceps muscle that crosses the hip. So besides straightening the knee, it lifts the thigh, as in leg raises and kicks.',
  vastus_lateralis:
    'The largest quadriceps muscle, on the outer front of the thigh. It straightens the knee and does much of the work in squats, lunges and leg presses.',
  vastus_medialis:
    'On the inner front of the thigh, with a teardrop shape just above the knee. It straightens the knee and helps keep the kneecap on track.',
  sartorius:
    'The longest muscle in the body, a thin strap crossing the thigh from the outer hip to the inner knee. It helps bend, lift and turn out the leg, as when you sit cross-legged.',
  vastus_intermedius:
    'Lies right against the thigh bone, under the rectus femoris and between the other two vasti. It can’t be seen or felt from outside, but it straightens the knee in every squat, lunge and leg extension.',

  // Hamstrings
  biceps_femoris_long_head:
    'The outer hamstring, from the sit bone to the outside of the knee. It extends the hip and bends the knee, and is the hamstring most often strained in sprinting. Hip hinges like Romanian deadlifts work it hard.',
  biceps_femoris_short_head:
    'Starts on the thigh bone itself, below the long head, so it only bends the knee and doesn’t move the hip. Leg curls train it.',
  semitendinosus:
    'The upper inner hamstring, named for its long tendon to the inside of the knee. It bends the knee and extends the hip, and leg curls work it strongly. Its tendon is often used to rebuild a torn ACL.',
  semimembranosus:
    'The deeper inner hamstring, broad and flat, under the semitendinosus. It extends the hip, bends the knee, and helps steady the back of the knee.',

  // Calves and shins
  gastrocnemius_medial_head:
    'The larger, inner head of the two-headed calf muscle. It crosses both the knee and the ankle, so it points the foot hardest with the knee straight, as in standing calf raises.',
  gastrocnemius_lateral_head:
    'The outer head of the gastrocnemius. Like the inner head, it points the foot and helps bend the knee, and works most in calf raises with straight legs.',
  soleus:
    'A broad, flat muscle under the gastrocnemius. It only crosses the ankle, so it takes over when the knee is bent, as in seated calf raises, and works all day to keep you upright and pump blood back up from the legs.',
  fibularis_longus:
    'Runs down the outer side of the lower leg, and its tendon wraps under the foot. It turns the sole outward and helps hold the arch, steadying the ankle against rolling over.',
  fibularis_brevis:
    'Shorter, lying under the longus near the ankle. It turns the foot outward and helps protect the ankle from sprains.',
  tibialis_anterior:
    'The muscle you can feel along the front of the shin. It lifts the front of the foot so your toes clear the ground with each step and the foot lands softly.',
  tibialis_posterior:
    'The deepest muscle in the back of the calf. Its tendon passes behind the inner ankle to the sole, where it holds up the arch of the foot and turns the sole inward; when it tires, the arch can flatten.',
};
