import type { Gloss } from '../../content/types';
import { CHEMISTRY_SAMPLE } from './papers/chemistry-sample';
import { CHEMISTRY_SET1 } from './papers/chemistry-set1';
import { CHEMISTRY_SET1_EXPLAINED } from './papers/chemistry-set1.explain';
import { explained } from './build';
import { MATHS_SAMPLE } from './papers/maths-sample';
import { MATHS_SAMPLE_EXPLAINED } from './papers/maths-sample.explain';
import { PHYSICS_SAMPLE_EXPLAINED } from './papers/physics-sample.explain';
import { CHEMISTRY_SAMPLE_EXPLAINED } from './papers/chemistry-sample.explain';
import { MATHS_SET1 } from './papers/maths-set1';
import { MATHS_SET1_EXPLAINED } from './papers/maths-set1.explain';
import { PHYSICS_SAMPLE } from './papers/physics-sample';
import { PHYSICS_SET1 } from './papers/physics-set1';
import { PHYSICS_SET1_EXPLAINED } from './papers/physics-set1.explain';
import { CscaSubject, type CscaPaper } from './types';

/** CSCA_PAPERS lists every CSCA practice paper, in shelf order. */
export const CSCA_PAPERS: readonly CscaPaper[] = [
  explained(MATHS_SAMPLE, MATHS_SAMPLE_EXPLAINED),
  explained(MATHS_SET1, MATHS_SET1_EXPLAINED),
  explained(PHYSICS_SAMPLE, PHYSICS_SAMPLE_EXPLAINED),
  explained(PHYSICS_SET1, PHYSICS_SET1_EXPLAINED),
  explained(CHEMISTRY_SAMPLE, CHEMISTRY_SAMPLE_EXPLAINED),
  explained(CHEMISTRY_SET1, CHEMISTRY_SET1_EXPLAINED),
];

/** CscaSubjectInfo is how a subject is named on the shelf, with the real test's length. */
type CscaSubjectInfo = { zh: string; name: Gloss; glyph: string; questions: number; minutes: number };

/** CSCA_SUBJECTS lists the four tests in the order CSC prints them, with the official question counts and times. */
export const CSCA_SUBJECTS: Readonly<Record<CscaSubject, CscaSubjectInfo>> = {
  [CscaSubject.Chinese]: { zh: '专业中文', name: { en: 'Subject Chinese', id: 'Bahasa Mandarin akademik' }, glyph: '文', questions: 80, minutes: 90 },
  [CscaSubject.Maths]: { zh: '数学', name: { en: 'Maths', id: 'Matematika' }, glyph: '数', questions: 48, minutes: 60 },
  [CscaSubject.Physics]: { zh: '物理', name: { en: 'Physics', id: 'Fisika' }, glyph: '物', questions: 48, minutes: 60 },
  [CscaSubject.Chemistry]: { zh: '化学', name: { en: 'Chemistry', id: 'Kimia' }, glyph: '化', questions: 48, minutes: 60 },
};

/** cscaPapersOf lists the papers of one subject. */
export const cscaPapersOf = (subject: CscaSubject): readonly CscaPaper[] => CSCA_PAPERS.filter((p) => p.subject === subject);
