import raw from './exercises.json';
import type { ExerciseRow, ExercisesFile } from './types';

const data = raw as unknown as ExercisesFile;

export type Exercise = ExerciseRow;

export const EXERCISE_SOURCE = data.source;

export const EXERCISES: readonly Exercise[] = data.exercises;
