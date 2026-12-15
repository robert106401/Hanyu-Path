import type { Gloss } from '../content/types';

/** Watch is the common mistake shown on a grammar point: the wrong sentence, the right one and why. */
export type Watch = { wrong: string; right: string; why: Gloss };

/**
 * PointText is what the grammar book says about one syllabus grammar point: a plain title that works
 * in English and Indonesian, the pattern as + separated blocks (English placeholders, translated on screen),
 * a one-sentence rule and, where learners often slip, a common mistake.
 */
export type PointText = { id: number; title: Gloss; pattern: string; rule: Gloss; watch?: Watch };

/** point writes one grammar book entry compactly: number, titles, pattern, rules and an optional mistake. */
export const point = (
  id: number,
  title: readonly [en: string, id: string],
  pattern: string,
  rule: readonly [en: string, id: string],
  watch?: Watch,
): PointText => ({ id, title: { en: title[0], id: title[1] }, pattern, rule: { en: rule[0], id: rule[1] }, watch });

/** mistake writes a common mistake: the wrong sentence, the right one and why, in English and Indonesian. */
export const mistake = (wrong: string, right: string, en: string, id: string): Watch => ({ wrong, right, why: { en, id } });
