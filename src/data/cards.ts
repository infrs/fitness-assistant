// The collectible cards: short, sourced facts and tips that the rest of the app doesn't already
// say. One comes with every rewarded video watched to the end, and one is free each day.
//
// English is the source; translations are in src/i18n/<language>/cards.json, by card id. This file
// imports nothing from React Native, so scripts (check-cards, check-translations) can read it.
//
// Only append: a card's number in its category is its place among that category's cards here, so
// moving or deleting one would renumber the rest. Retire a card instead of deleting it.

export type CardCategory = 'muscles' | 'bones' | 'organs' | 'pains' | 'nutrients' | 'training';

/** A surprising fact, something to do, or a common belief checked. */
export type CardKind = 'fact' | 'tip' | 'myth';

export interface CardDef {
  /** Permanent: `<category>-<nnn>`, e.g. 'muscles-004'. Never reused or renumbered. */
  id: string;
  category: CardCategory;
  kind: CardKind;
  /** Up to 36 characters. */
  title: string;
  /** Up to 200 characters and 30 words. */
  body: string;
  /** Who backs the claim, shown small on the card. */
  source: string;
  /** A page in the app about the same thing. */
  related?: { to: 'nutrient'; key: string } | { to: 'food'; id: number } | { to: 'exercise'; id: string };
  /** Hidden everywhere and not counted, for a card that had to go. */
  retired?: true;
}

/** In the order the collection lists them. */
export const CARD_CATEGORIES: readonly { id: CardCategory; name: string }[] = [
  { id: 'muscles', name: 'Muscles' },
  { id: 'bones', name: 'Bones & joints' },
  { id: 'organs', name: 'Organs' },
  { id: 'pains', name: 'Aches & pains' },
  { id: 'nutrients', name: 'Nutrients' },
  { id: 'training', name: 'Training & recovery' },
];

export const CARD_KINDS: readonly { id: CardKind; name: string }[] = [
  { id: 'fact', name: 'Fact' },
  { id: 'tip', name: 'Tip' },
  { id: 'myth', name: 'Myth check' },
];

export const CARDS: readonly CardDef[] = [
  // Muscles
  {
    id: 'muscles-001',
    category: 'muscles',
    kind: 'fact',
    title: 'The burn isn’t why you’re sore',
    body: 'The burn of a hard set fades within minutes. Soreness a day or two later is a separate effect of unfamiliar exercise, and lactic acid isn’t the cause.',
    source: 'American College of Sports Medicine',
  },
  {
    id: 'muscles-002',
    category: 'muscles',
    kind: 'fact',
    title: 'Muscles can only pull',
    body: 'A muscle moves a bone by shortening and pulling on it, never by pushing. So muscles work in pairs: one bends a joint, its partner straightens it.',
    source: 'NIH, SEER Training Modules',
  },
  {
    id: 'muscles-003',
    category: 'muscles',
    kind: 'tip',
    title: 'Go through the full range',
    body: 'Lifting through a full range of motion, rather than half reps, tends to build more muscle, especially in the legs, and strength across the whole movement.',
    source: 'Systematic review, SAGE Open Medicine (2020)',
  },
  {
    id: 'muscles-004',
    category: 'muscles',
    kind: 'tip',
    title: 'Rest longer between heavy sets',
    body: 'For heavy sets aimed at strength, resting two to three minutes usually lets you lift more on the next set than a short rest does.',
    source: 'American College of Sports Medicine',
  },
  {
    id: 'muscles-005',
    category: 'muscles',
    kind: 'myth',
    title: 'Muscle doesn’t turn into fat',
    body: 'Muscle and fat are different tissues, so one can’t turn into the other. If you stop training, muscle can shrink and fat can grow, which can look like it.',
    source: 'Mayo Clinic',
  },

  // Bones and joints
  {
    id: 'bones-001',
    category: 'bones',
    kind: 'fact',
    title: 'Bone mass peaks by about 30',
    body: 'You build bone fastest in childhood and the teens, and bone mass usually peaks between about 25 and 30. After that, the aim is to keep it.',
    source: 'NIH, National Institute of Arthritis and Musculoskeletal and Skin Diseases',
  },
  {
    id: 'bones-002',
    category: 'bones',
    kind: 'tip',
    title: 'Bones like a bit of impact',
    body: 'Bone responds to load. Exercise where your feet take your weight, like brisk walking, stair climbing or dancing, tends to help bones more than swimming or cycling.',
    source: 'NHS',
  },
  {
    id: 'bones-003',
    category: 'bones',
    kind: 'myth',
    title: 'Cracking knuckles and arthritis',
    body: 'Studies comparing people who crack their knuckles with those who don’t have found no higher rate of hand arthritis. The pop is thought to be gas in the joint fluid.',
    source: 'Mayo Clinic',
  },
  {
    id: 'bones-004',
    category: 'bones',
    kind: 'fact',
    title: 'Why joint cartilage heals slowly',
    body: 'The smooth cartilage that lines your joints has no blood supply of its own. It’s fed by the joint fluid around it, which is one reason it heals slowly.',
    source: 'American Academy of Orthopaedic Surgeons',
  },
  {
    id: 'bones-005',
    category: 'bones',
    kind: 'fact',
    title: 'Your smallest bone is in your ear',
    body: 'The stapes, deep in the middle ear, is the smallest bone in the body, about 3 mm long. It passes sound vibrations on to the inner ear.',
    source: 'NIH, National Institute on Deafness and Other Communication Disorders',
  },

  // Organs
  {
    id: 'organs-001',
    category: 'organs',
    kind: 'fact',
    title: 'Kidneys filter your blood all day',
    body: 'Your kidneys filter more than 100 liters of blood a day, yet only a liter or two leaves the body as urine. The rest goes back into your blood.',
    source: 'NIH, National Institute of Diabetes and Digestive and Kidney Diseases',
  },
  {
    id: 'organs-002',
    category: 'organs',
    kind: 'fact',
    title: 'Much of flavor is smell',
    body: 'Your tongue picks up only a few basic tastes. Much of what we call flavor comes from smell, which is why food tastes flat when your nose is blocked.',
    source: 'NIH, National Institute on Deafness and Other Communication Disorders',
  },
  {
    id: 'organs-003',
    category: 'organs',
    kind: 'tip',
    title: 'Turn the volume down',
    body: 'The hair cells in your inner ear that sense sound don’t grow back once damaged. Keeping headphones below about 60% of full volume helps protect them.',
    source: 'World Health Organization',
  },
  {
    id: 'organs-004',
    category: 'organs',
    kind: 'tip',
    title: 'The 20-20-20 rule for screens',
    body: 'We blink less while staring at screens. Every 20 minutes, look at something about 20 feet (6 m) away for 20 seconds to give your eyes a break.',
    source: 'American Academy of Ophthalmology',
  },
  {
    id: 'organs-005',
    category: 'organs',
    kind: 'myth',
    title: 'There’s no tongue map',
    body: 'Taste buds all over the tongue can sense sweet, salty, sour, bitter and umami. The old map giving each taste its own zone came from a misread study.',
    source: 'InformedHealth.org (IQWiG)',
  },

  // Aches and pains
  {
    id: 'pains-001',
    category: 'pains',
    kind: 'fact',
    title: 'Pain isn’t a measure of damage',
    body: 'How much something hurts doesn’t always match how much harm there is. Pain is the brain’s protective alarm, and stress, poor sleep and worry can turn it up.',
    source: 'International Association for the Study of Pain',
  },
  {
    id: 'pains-002',
    category: 'pains',
    kind: 'fact',
    title: 'Side stitches are still a puzzle',
    body: 'The sharp pain under the ribs during a run is common, especially in younger people, and usually eases when you slow down. Its cause is still debated.',
    source: 'Review, Sports Medicine (2015)',
  },
  {
    id: 'pains-003',
    category: 'pains',
    kind: 'tip',
    title: 'Get up every half hour',
    body: 'If you sit for long spells, standing up to move for a minute or two every 30 minutes or so can help with stiffness in your back and neck.',
    source: 'NHS',
  },
  {
    id: 'pains-004',
    category: 'pains',
    kind: 'tip',
    title: 'Raise your screen to eye level',
    body: 'Set your screen so its top is about level with your eyes and roughly an arm’s length away, so your neck isn’t bent down for hours.',
    source: 'NHS',
  },
  {
    id: 'pains-005',
    category: 'pains',
    kind: 'myth',
    title: 'There’s no one perfect posture',
    body: 'Research hasn’t found a single correct way to sit or stand. Shifting position often tends to matter more than holding any one posture for hours.',
    source: 'Chartered Society of Physiotherapy',
  },

  // Nutrients
  {
    id: 'nutrients-001',
    category: 'nutrients',
    kind: 'tip',
    title: 'Frozen vegetables often match fresh',
    body: 'Vegetables are usually frozen soon after picking, so frozen ones often hold as many vitamins as fresh ones that spent days in transit and on shelves.',
    source: 'Review, Journal of the Science of Food and Agriculture (2007)',
  },
  {
    id: 'nutrients-002',
    category: 'nutrients',
    kind: 'tip',
    title: 'Compare labels per 100 g',
    body: 'Labels often list nutrients per serving and per 100 g. Serving sizes differ between brands, so the per 100 g column is the fair one for comparing.',
    source: 'NHS',
  },
  {
    id: 'nutrients-003',
    category: 'nutrients',
    kind: 'tip',
    title: 'Ingredients are listed by weight',
    body: 'Ingredients on a label are listed from most to least by weight, so the first few tell you what the food is mostly made of.',
    source: 'NHS',
  },
  {
    id: 'nutrients-004',
    category: 'nutrients',
    kind: 'myth',
    title: 'Sea salt isn’t lower in sodium',
    body: 'Sea salt and table salt have about the same amount of sodium by weight. Bigger crystals just fit less into a spoon, which can make it seem milder.',
    source: 'American Heart Association',
    related: { to: 'nutrient', key: 'sodium' },
  },
  {
    id: 'nutrients-005',
    category: 'nutrients',
    kind: 'myth',
    title: 'Carrots and night vision',
    body: 'Carrots supply beta-carotene for vitamin A, which eyes need in dim light, but eating extra won’t improve normal night vision. The idea spread in World War II.',
    source: 'American Academy of Ophthalmology',
    related: { to: 'nutrient', key: 'vitaminA' },
  },

  // Training and recovery
  {
    id: 'training-001',
    category: 'training',
    kind: 'myth',
    title: 'Crunches don’t burn belly fat',
    body: 'Your body draws on fat from all over, not from the muscle you’re working. Crunches strengthen the muscle underneath; losing fat depends on your overall diet and activity.',
    source: 'American College of Sports Medicine',
    related: { to: 'exercise', id: 'Crunches' },
  },
  {
    id: 'training-002',
    category: 'training',
    kind: 'tip',
    title: 'Sleep is part of training',
    body: 'Muscles repair and adapt between sessions, and much of that happens while you sleep. Most adults need at least 7 hours a night.',
    source: 'US Centers for Disease Control and Prevention',
  },
  {
    id: 'training-003',
    category: 'training',
    kind: 'tip',
    title: 'Save long stretches for later',
    body: 'Holding stretches for a minute or more just before lifting or sprinting can briefly reduce power. Moving warm-ups, like leg swings, tend to suit the start better.',
    source: 'Systematic review, Applied Physiology, Nutrition, and Metabolism (2016)',
  },
  {
    id: 'training-004',
    category: 'training',
    kind: 'fact',
    title: 'Fitter hearts beat slower at rest',
    body: 'As regular cardio makes your heart stronger, it pumps more blood with each beat, so your resting heart rate often drops over weeks and months.',
    source: 'American Heart Association',
  },
  {
    id: 'training-005',
    category: 'training',
    kind: 'fact',
    title: 'Strength comes before size',
    body: 'In your first weeks of training, much of the strength you gain comes from your nervous system learning to use the muscle better. Visible growth usually takes longer.',
    source: 'American College of Sports Medicine',
  },

  // Second batch. Each category's numbering carries on from the first batch.

  // Muscles
  {
    id: 'muscles-006',
    category: 'muscles',
    kind: 'fact',
    title: 'You have more than 600 muscles',
    body: 'Your body has more than 600 skeletal muscles. Together they usually make up about a third of an adult’s body weight, a little more in men than in women.',
    source: 'NIH, SEER Training Modules; study, Journal of Applied Physiology (2000)',
  },
  {
    id: 'muscles-007',
    category: 'muscles',
    kind: 'fact',
    title: 'Muscles mix fast and slow fibers',
    body: 'Slow-twitch fibers resist tiring and suit long efforts; fast-twitch fibers are powerful but tire quickly. The mix varies from muscle to muscle and from person to person.',
    source: 'American College of Sports Medicine',
  },
  {
    id: 'muscles-008',
    category: 'muscles',
    kind: 'fact',
    title: 'Lost muscle comes back faster',
    body: 'After a long break, muscle you once built usually returns faster than it took to build. Extra nuclei gained in the fibers may stay, a kind of muscle memory.',
    source: 'Review, Journal of Experimental Biology (2016)',
  },
  {
    id: 'muscles-009',
    category: 'muscles',
    kind: 'tip',
    title: 'Train each muscle twice a week',
    body: 'Training each muscle group at least twice a week tends to build more muscle than working it once a week, and it spreads the effort into shorter sessions.',
    source: 'Meta-analysis, Sports Medicine (2016)',
  },
  {
    id: 'muscles-010',
    category: 'muscles',
    kind: 'tip',
    title: 'Stop a rep or two short of failure',
    body: 'Sets needn’t go until you can’t do another rep. Stopping with one to three reps left tends to build muscle about as well, and is usually easier to recover from.',
    source: 'Meta-analysis, Journal of Sport and Health Science (2022)',
  },

  // Bones and joints
  {
    id: 'bones-006',
    category: 'bones',
    kind: 'fact',
    title: 'Babies have nearly 300 bones',
    body: 'A newborn has nearly 300 bones, many still partly cartilage. As you grow, lots of them fuse together, leaving an adult with 206.',
    source: 'Cleveland Clinic',
  },
  {
    id: 'bones-007',
    category: 'bones',
    kind: 'fact',
    title: 'Astronauts grow taller in space',
    body: 'Without gravity pressing on it, the spine stretches out, so astronauts can grow up to about 3% taller in orbit. They shrink back after returning to Earth.',
    source: 'NASA',
  },
  {
    id: 'bones-008',
    category: 'bones',
    kind: 'tip',
    title: 'Lift for your bones, too',
    body: 'When muscles pull hard on bones, the bones tend to get stronger too. Strength training with weights, bands or your own body weight helps keep bones strong alongside walking.',
    source: 'NHS',
  },
  {
    id: 'bones-009',
    category: 'bones',
    kind: 'tip',
    title: 'Practice your balance',
    body: 'Short balance practice, like standing on one leg while you brush your teeth, holding on if you need to, helps you stay steady, and fewer falls means fewer broken bones.',
    source: 'NHS',
  },
  {
    id: 'bones-010',
    category: 'bones',
    kind: 'myth',
    title: 'Running and your knees',
    body: 'Studies find recreational runners don’t get more knee or hip arthritis than people who don’t run, and often get less. Years of elite, high-mileage racing may be a different story.',
    source: 'Meta-analysis, Journal of Orthopaedic & Sports Physical Therapy (2017)',
  },

  // Organs
  {
    id: 'organs-006',
    category: 'organs',
    kind: 'fact',
    title: 'Taste cells renew every week or two',
    body: 'Taste bud cells live for about one to two weeks before new ones replace them, which is why taste soon comes back after you burn your tongue.',
    source: 'InformedHealth.org (IQWiG)',
  },
  {
    id: 'organs-007',
    category: 'organs',
    kind: 'fact',
    title: 'Your eyes see the world upside down',
    body: 'Your eye’s cornea and lens project an upside-down image onto the retina at the back. Your brain makes sense of it, so the world looks the right way up.',
    source: 'American Academy of Ophthalmology',
  },
  {
    id: 'organs-008',
    category: 'organs',
    kind: 'tip',
    title: 'Slow your breathing to calm down',
    body: 'When you feel stressed, a few minutes of slow, deep breathing, letting your belly rise as you breathe in, can help you feel calmer.',
    source: 'NHS',
  },
  {
    id: 'organs-009',
    category: 'organs',
    kind: 'tip',
    title: 'Breathe through your nose',
    body: 'When you can, breathe through your nose. It warms and moistens the air and traps dust and germs in its mucus before the air reaches your lungs.',
    source: 'American Lung Association',
  },
  {
    id: 'organs-010',
    category: 'organs',
    kind: 'myth',
    title: 'Dim light won’t ruin your eyes',
    body: 'Reading in poor light can make your eyes feel tired, but it doesn’t damage them. The strain passes once you rest them; good light just makes reading more comfortable.',
    source: 'American Academy of Ophthalmology',
  },

  // Aches and pains
  {
    id: 'pains-006',
    category: 'pains',
    kind: 'fact',
    title: 'Brain freeze is a real headache',
    body: 'Brain freeze is a short headache set off when something very cold touches the roof of your mouth. It usually fades within a minute, and warming your mouth can help.',
    source: 'Cleveland Clinic',
  },
  {
    id: 'pains-007',
    category: 'pains',
    kind: 'fact',
    title: 'Exercise can dull pain for a while',
    body: 'In most healthy people, a bout of exercise makes pain feel a little less sharp for a while afterward, an effect researchers call exercise-induced hypoalgesia.',
    source: 'Meta-analysis, The Journal of Pain (2012)',
  },
  {
    id: 'pains-008',
    category: 'pains',
    kind: 'tip',
    title: 'Pick a pillow that keeps you level',
    body: 'A pillow that keeps your neck in line with your spine, rather than tilted up or down, can help you wake up without a stiff neck.',
    source: 'NHS',
  },
  {
    id: 'pains-009',
    category: 'pains',
    kind: 'tip',
    title: 'Split heavy loads in two',
    body: 'Carrying shopping in two bags, one in each hand, or a backpack on both shoulders spreads the weight evenly and is usually easier on your back and shoulders.',
    source: 'NHS',
  },
  {
    id: 'pains-010',
    category: 'pains',
    kind: 'myth',
    title: 'Cramps aren’t just dehydration',
    body: 'Studies of athletes find those who cramp usually aren’t more dehydrated or low in salts. Tired muscles misfiring seems to play a bigger part.',
    source: 'Review, British Journal of Sports Medicine (2009)',
  },

  // Nutrients
  {
    id: 'nutrients-006',
    category: 'nutrients',
    kind: 'fact',
    title: 'Label calories are allowed to vary',
    body: 'In the US, the real calories in a packaged food can be up to 20% higher than the label says and still be within the rules.',
    source: 'US Food and Drug Administration',
  },
  {
    id: 'nutrients-007',
    category: 'nutrients',
    kind: 'fact',
    title: 'Cooled starch acts more like fiber',
    body: 'Cooking and then cooling potatoes or pasta turns some of their starch into resistant starch, which your gut treats more like fiber. Reheating keeps some of it.',
    source: 'British Nutrition Foundation',
    related: { to: 'nutrient', key: 'fiber' },
  },
  {
    id: 'nutrients-008',
    category: 'nutrients',
    kind: 'tip',
    title: 'Multigrain isn’t always whole grain',
    body: '“Multigrain” means several grains, not necessarily whole ones. Look for “whole” before the grain’s name, like whole wheat, to know the bran and germ are kept.',
    source: 'Mayo Clinic',
    related: { to: 'nutrient', key: 'fiber' },
  },
  {
    id: 'nutrients-009',
    category: 'nutrients',
    kind: 'tip',
    title: 'Keep the skins on',
    body: 'Much of the fiber in potatoes and apples is in or just under the skin, so scrubbing them instead of peeling keeps more of it.',
    source: 'NHS',
    related: { to: 'food', id: 170093 },
  },
  {
    id: 'nutrients-010',
    category: 'nutrients',
    kind: 'myth',
    title: 'Brown sugar is still sugar',
    body: 'Brown sugar is mostly white sugar with a little molasses. It has about the same calories, and the minerals from the molasses come only in tiny amounts.',
    source: 'USDA FoodData Central',
    related: { to: 'nutrient', key: 'sugars' },
  },

  // Training and recovery
  {
    id: 'training-006',
    category: 'training',
    kind: 'fact',
    title: 'The WHO’s weekly activity guide',
    body: 'The WHO suggests adults get 150 to 300 minutes of moderate activity a week, plus muscle-strengthening on two or more days. Every bit of movement counts toward it.',
    source: 'World Health Organization',
  },
  {
    id: 'training-007',
    category: 'training',
    kind: 'tip',
    title: 'Add weight in small steps',
    body: 'When you can do one or two more reps than planned, add a little weight, about 2 to 10%. Small steps help you keep your form as you get stronger.',
    source: 'American College of Sports Medicine',
  },
  {
    id: 'training-008',
    category: 'training',
    kind: 'tip',
    title: 'Use the talk test',
    body: 'During moderate exercise you can talk but not sing. During vigorous exercise you can say only a few words before you need to take a breath.',
    source: 'US Centers for Disease Control and Prevention',
  },
  {
    id: 'training-009',
    category: 'training',
    kind: 'myth',
    title: 'No pain is needed for gain',
    body: 'Training doesn’t need to hurt to work. Effort and some next-day soreness are normal, but progress comes from regular, gradual challenge, not from pain.',
    source: 'American College of Sports Medicine',
  },
  {
    id: 'training-010',
    category: 'training',
    kind: 'myth',
    title: 'Lifting and getting bulky',
    body: 'Getting very muscular takes years of hard, targeted training and eating to match. For most people, regular strength training mainly makes them stronger.',
    source: 'American College of Sports Medicine',
  },
];
