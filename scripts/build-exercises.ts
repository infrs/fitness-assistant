// Builds src/data/exercises.json from free-exercise-db (public domain, Unlicense).
// Usage: npm run data:exercises

import { readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { Equipment, ExerciseCategory, ExerciseRow, ExercisesFile } from '../src/data/types.ts';
import { EXERCISE_DB, OUT_DIR } from './lib/paths.ts';

interface SourceExercise {
  id: string;
  name: string;
  force: ExerciseRow['force'];
  level: ExerciseRow['level'];
  mechanic: ExerciseRow['mechanic'];
  equipment: string | null;
  primaryMuscles: ExerciseRow['primary'];
  secondaryMuscles: ExerciseRow['secondary'];
  instructions: string[];
  category: ExerciseCategory | 'strongman';
}

const source: SourceExercise[] = JSON.parse(await readFile(EXERCISE_DB.file, 'utf8'));

function equipment(raw: string | null): Equipment {
  if (raw === null) return 'other';
  if (raw === 'body only') return 'none';
  return raw as Equipment;
}

const tidy = (s: string) => s.replace(/\s+/g, ' ').trim();

const exercises: ExerciseRow[] = source
  // Strongman moves need gear like atlas stones and yokes that almost nobody has.
  .filter((e) => e.category !== 'strongman')
  .filter((e) => e.instructions.length > 0)
  .map((e) => ({
    id: e.id,
    name: tidy(e.name),
    level: e.level,
    category: e.category as ExerciseCategory,
    equipment: equipment(e.equipment),
    primary: e.primaryMuscles,
    secondary: e.secondaryMuscles,
    force: e.force,
    mechanic: e.mechanic,
    steps: e.instructions.map(tidy).filter(Boolean),
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const file: ExercisesFile = {
  version: 1,
  source: `free-exercise-db (github.com/yuhonas/free-exercise-db @ ${EXERCISE_DB.commit.slice(0, 7)})`,
  exercises,
};

const outPath = join(OUT_DIR, 'exercises.json');
await writeFile(outPath, JSON.stringify(file) + '\n');
console.log(`Wrote ${exercises.length} exercises to ${outPath} (dropped ${source.length - exercises.length})`);
