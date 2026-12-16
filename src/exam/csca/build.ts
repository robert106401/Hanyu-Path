import type { Bi, CscaOption, CscaPaper, CscaQuestion, Figure } from './types';

/**
 * explained gives a paper with one worked solution per question, in order. Explanations live
 * in their own files so an official sample's file stays the paper word for word.
 */
export function explained(paper: CscaPaper, explanations: readonly (readonly [string, string])[]): CscaPaper {
  if (explanations.length !== paper.questions.length) throw new Error(`${paper.id}: ${explanations.length} explanations for ${paper.questions.length} questions`);
  return { ...paper, questions: paper.questions.map((q, i) => ({ ...q, explanation: bi(explanations[i]) })) };
}

/** Letter is how answer keys print the right option. */
export type Letter = 'A' | 'B' | 'C' | 'D';

/**
 * OptionInput is how a paper file writes an option: one string when both papers print the
 * same text (most formulas and numbers), a [Chinese, English] pair, or a full option with a picture.
 */
export type OptionInput = string | readonly [string, string] | CscaOption;

const LETTERS: readonly Letter[] = ['A', 'B', 'C', 'D'];

/** bi turns a single text or a [Chinese, English] pair into a Bi. */
export const bi = (t: string | readonly [string, string]): Bi => (typeof t === 'string' ? { zh: t, en: t } : { zh: t[0], en: t[1] });

/**
 * question builds one question from the paper's wording, its four options and the answer
 * key's letter, so each file reads like the printed paper and its key.
 */
export function question(zh: string, en: string, options: readonly OptionInput[], answer: Letter, figure?: Figure): CscaQuestion {
  return {
    stem: { zh, en },
    figure,
    options: options.map((o) => (typeof o === 'string' || Array.isArray(o) ? { text: bi(o as string | readonly [string, string]) } : (o as CscaOption))),
    answer: LETTERS.indexOf(answer),
  };
}
