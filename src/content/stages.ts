import { COURSE } from './course';
import type { HskLevel, Unit } from './types';

/**
 * Stage is a run of units within one HSK level. Placement and jump tests work in
 * stages, so a learner can start part-way through a level instead of at its first unit.
 */
export type Stage = {
  id: string;
  level: HskLevel;
  /** number counts stages within the level from 1. */
  number: number;
  units: readonly Unit[];
};

/**
 * STAGE_SIZES splits each level's units into stages of roughly a week or two of study.
 * Levels without an entry (still being written) form a single stage.
 */
const STAGE_SIZES: Partial<Record<HskLevel, readonly number[]>> = {
  1: [5, 5, 5],
  2: [7, 6],
  3: [7, 7, 7],
  4: [10, 10, 10, 10],
};

function levelStages(level: HskLevel): Stage[] {
  const units = COURSE.filter((u) => u.level === level);
  const sizes = STAGE_SIZES[level] ?? [units.length];
  let start = 0;
  return sizes.flatMap((size, i) => {
    const slice = units.slice(start, start + size);
    start += size;
    return slice.length === 0 ? [] : [{ id: `hsk${level}-s${i + 1}`, level, number: i + 1, units: slice }];
  });
}

/** STAGES lists every stage of the HSK trunk in course order. */
export const STAGES: readonly Stage[] = [...new Set(COURSE.map((u) => u.level))].flatMap(levelStages);

/**
 * PLACEABLE_STAGES counts the leading stages a placement test may reach: those of levels whose
 * units are all written. A level still being written (HSK 5 today) is where placement stops.
 */
export const PLACEABLE_STAGES: number = STAGES.filter((s) => STAGE_SIZES[s.level] !== undefined).length;

/** stageIndexOfUnit finds which stage a unit belongs to, or -1 for units off the trunk. */
export const stageIndexOfUnit = (unitId: string): number => STAGES.findIndex((s) => s.units.some((u) => u.id === unitId));

/** firstStageOfLevel finds the index of a level's first stage, or -1 if the course has none. */
export const firstStageOfLevel = (level: HskLevel): number => STAGES.findIndex((s) => s.level === level);
