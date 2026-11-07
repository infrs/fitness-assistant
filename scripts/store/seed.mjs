// What the app holds on the phone for the store pictures: a made plan, a profile, five themes'
// worth of videos and 36 cards, every tour seen. The journal is filled by the app's own
// "Test: fill with sample days" button (development builds only), so its days end today.

export const TOURS = ['home', 'body', 'train', 'plan', 'plan-setup', 'exercises', 'exercise-results', 'exercise', 'eat', 'foods', 'nutrient', 'journal', 'themes'];

const owned = ['muscles', 'bones', 'organs', 'pains', 'nutrients', 'training'].flatMap((c) =>
  [1, 3, 4, 7, 9, 12].map((n) => `${c}-${String(n).padStart(3, '0')}`),
);

const reps = '8–12';
const ex = (id, bodyweight) => ({ id, sets: 3, reps, rest: 90, ...(bodyweight ? { bodyweight: true } : {}) });

export const PLANNER = {
  style: 'weights',
  goal: 'muscle',
  level: 'intermediate',
  days: 3,
  minutes: 60,
  equipment: 'gym',
  focus: [],
  avoid: [],
  made: true,
  emptied: false,
  sessions: [
    {
      id: 'store-push',
      name: 'Push',
      trains: 'Chest, shoulders, triceps',
      weekday: 0,
      exercises: [
        ex('Barbell_Bench_Press_-_Medium_Grip'),
        ex('Standing_Military_Press'),
        ex('Incline_Dumbbell_Press'),
        ex('Side_Lateral_Raise'),
        ex('Triceps_Pushdown'),
        ex('Dips_-_Triceps_Version', true),
      ],
    },
    {
      id: 'store-pull',
      name: 'Pull',
      trains: 'Back, biceps, rear shoulders',
      weekday: 2,
      exercises: [ex('Pullups', true), ex('Bent_Over_Barbell_Row'), ex('Seated_Cable_Rows'), ex('Face_Pull'), ex('Barbell_Curl'), ex('Hammer_Curls')],
    },
    {
      id: 'store-legs',
      name: 'Legs',
      trains: 'Thighs, glutes, calves',
      weekday: 4,
      exercises: [
        ex('Barbell_Squat'),
        ex('Romanian_Deadlift'),
        ex('Leg_Press'),
        ex('Bulgarian_Split_Squat', true),
        ex('Lying_Leg_Curls'),
        ex('Standing_Calf_Raises'),
      ],
    },
  ],
};

/** localStorage for one language. Non-English shows the anatomy and exercise names in that language too. */
export function seedFor(language) {
  return {
    'tour-v2': { seen: TOURS },
    'language-v1': { language, localNames: language !== 'en' },
    'profile-v1': { units: 'metric', sex: 'male', age: '28', heightCm: '180', heightFt: '', heightIn: '', weight: '78', activity: 'moderate', goal: 'gain' },
    'support-v1': { videosWatched: 11 },
    'collection-v1': { owned, seen: owned, lastFreeDay: null },
    'planner-v1': PLANNER,
  };
}
