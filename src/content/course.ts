import { HSK1_UNIT1 } from './hsk1-unit1';
import { HSK1_UNIT2 } from './hsk1-unit2';
import { HSK1_UNIT3 } from './hsk1-unit3';
import { HSK1_UNIT4 } from './hsk1-unit4';
import { HSK1_UNIT5 } from './hsk1-unit5';
import { HSK1_UNIT10 } from './hsk1-unit10';
import { HSK1_UNIT13 } from './hsk1-unit13';
import type { Unit } from './types';

/** COURSE is the ordered list of units on the learning path. */
export const COURSE: readonly Unit[] = [HSK1_UNIT1, HSK1_UNIT2, HSK1_UNIT3, HSK1_UNIT4, HSK1_UNIT5, HSK1_UNIT10, HSK1_UNIT13];
