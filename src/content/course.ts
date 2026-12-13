import { HSK1_UNIT1 } from './hsk1-unit1';
import { HSK1_UNIT2 } from './hsk1-unit2';
import { HSK1_UNIT3 } from './hsk1-unit3';
import { HSK1_UNIT4 } from './hsk1-unit4';
import { HSK1_UNIT5 } from './hsk1-unit5';
import { HSK1_UNIT6 } from './hsk1-unit6';
import { HSK1_UNIT10 } from './hsk1-unit10';
import { HSK2_UNIT5 } from './hsk2-unit5';
import { HSK2_UNIT6 } from './hsk2-unit6';
import { HSK2_UNIT7 } from './hsk2-unit7';
import { HSK2_UNIT8 } from './hsk2-unit8';
import type { Unit } from './types';

/**
 * COURSE is the ordered list of units on the learning path: every HSK 1 unit
 * by number, then every HSK 2 unit by number (one line per unit).
 */
export const COURSE: readonly Unit[] = [
  HSK1_UNIT1,
  HSK1_UNIT2,
  HSK1_UNIT3,
  HSK1_UNIT4,
  HSK1_UNIT5,
  HSK1_UNIT6,
  HSK1_UNIT10,
  // HSK 2 units go below, in unit order.
  HSK2_UNIT5,
  HSK2_UNIT6,
  HSK2_UNIT7,
  HSK2_UNIT8,
];

/**
 * unitNumber reads a unit's number within its HSK level from its id
 * (hsk2-u9 is unit 9 of HSK 2), so the path can number each level from 1.
 * Returns undefined when the id does not follow that pattern.
 */
export function unitNumber(unit: Unit): number | undefined {
  const match = /^hsk(\d)-u(\d+)$/.exec(unit.id);
  if (!match || Number(match[1]) !== unit.level) return undefined;
  return Number(match[2]);
}
