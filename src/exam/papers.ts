import { HSK1_SET1 } from './papers/hsk1-set1';
import { HSK1_SET2 } from './papers/hsk1-set2';
import { HSK1_SET3 } from './papers/hsk1-set3';
import { HSK2_SET1 } from './papers/hsk2-set1';
import { HSK2_SET2 } from './papers/hsk2-set2';
import { HSK2_SET3 } from './papers/hsk2-set3';
import { HSK3_SET1 } from './papers/hsk3-set1';
import { HSK3_SET2 } from './papers/hsk3-set2';
import { HSK4_SET1 } from './papers/hsk4-set1';
import { HSK4_SET2 } from './papers/hsk4-set2';
import { HSK5_SET1 } from './papers/hsk5-set1';
import { HSK5_SET2 } from './papers/hsk5-set2';
import { HSK6_SET1 } from './papers/hsk6-set1';
import { HSK6_SET2 } from './papers/hsk6-set2';
import type { ExamLevel, ExamPaper } from './types';

/** EXAM_PAPERS lists every mock paper; `npm run check:exams` holds each to the official structure. */
export const EXAM_PAPERS: readonly ExamPaper[] = [
  HSK1_SET1,
  HSK1_SET2,
  HSK1_SET3,
  HSK2_SET1,
  HSK2_SET2,
  HSK2_SET3,
  HSK3_SET1,
  HSK3_SET2,
  HSK4_SET1,
  HSK4_SET2,
  HSK5_SET1,
  HSK5_SET2,
  HSK6_SET1,
  HSK6_SET2,
];

/** papersOf lists one level's mock papers in set order. */
export const papersOf = (level: number): ExamPaper[] =>
  EXAM_PAPERS.filter((p) => p.level === level).sort((a, b) => a.set - b.set);

/** hasExams tells whether a course level offers mock exams. */
export const hasExams = (level: number): level is ExamLevel => papersOf(level).length > 0;
