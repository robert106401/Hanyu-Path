import { WORDS } from './words';

const HAN = /[一-鿿]/g;
const DIGITS = '零一二三四五六七八九';

/** SOUND maps every single-character word to its pinyin, so homophones such as 他/她 count as the same sound. */
const SOUND: ReadonlyMap<string, string> = new Map(
  Object.values(WORDS)
    .filter((w) => w.hanzi.length === 1)
    .map((w) => [w.hanzi, w.pinyin]),
);

/** spellNumber writes 0–99 the way it is spoken, because recognisers return "20" for 二十. */
function spellNumber(n: number): string {
  if (n < 10) return DIGITS[n];
  const tens = Math.floor(n / 10);
  return `${tens > 1 ? DIGITS[tens] : ''}十${n % 10 ? DIGITS[n % 10] : ''}`;
}

/** syllables lists the Han characters of a text as spoken, digits spelled out, so each can be shown back to the learner. */
const syllables = (text: string): string[] => text.replace(/\d{1,2}/g, (d) => spellNumber(Number(d))).match(HAN) ?? [];

/** PASS_SCORE is the score a spoken sentence needs to count as understood. */
export const PASS_SCORE = 70;

/** Reading is how one spoken attempt compares with the target sentence. */
export type Reading = {
  /** score is 0–100: the share of the target's syllables heard in the right place. */
  score: number;
  /** swapped is the first pair of neighbouring characters read in reverse order, as written in the target (e.g. 老师 heard as 师老). */
  swapped: string | null;
};

/**
 * checkReading compares what the recogniser heard with the target sentence.
 * It counts a missed, wrong or extra syllable as one error and two
 * neighbouring syllables read in reverse order as two, then scores
 * 1 − errors / length. A reversed pair is a real reading mistake rather
 * than recogniser noise, so it keeps the score below PASS_SCORE however
 * long the sentence is. It checks intelligibility, not fine tone accuracy.
 */
export function checkReading(target: string, heard: string): Reading {
  const chars = syllables(target);
  const a = chars.map((c) => SOUND.get(c) ?? c);
  const b = syllables(heard).map((c) => SOUND.get(c) ?? c);
  if (a.length === 0) return { score: 0, swapped: null };
  // Optimal string alignment distance; a swap costs 2, the same as two wrong syllables.
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => i + j));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] !== a[i - 2] && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 2);
      }
    }
  }
  const score = Math.round(Math.max(0, 1 - d[a.length][b.length] / Math.max(a.length, b.length)) * 100);
  const swapped = firstSwap(a, b, d, chars);
  return { score: swapped ? Math.min(score, PASS_SCORE - 1) : score, swapped };
}

/**
 * firstSwap walks one optimal alignment back from the end and returns the
 * earliest reversed pair in it, preferring a swap where it ties with two
 * substitutions so the learner is told about the order rather than two wrong sounds.
 */
function firstSwap(a: string[], b: string[], d: number[][], chars: string[]): string | null {
  let found: string | null = null;
  let i = a.length;
  let j = b.length;
  while (i > 0 && j > 0) {
    const swap = i > 1 && j > 1 && a[i - 1] !== a[i - 2] && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];
    if (swap && d[i][j] === d[i - 2][j - 2] + 2) {
      found = chars[i - 2] + chars[i - 1];
      i -= 2;
      j -= 2;
      continue;
    }
    if (d[i][j] === d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
      i--;
      j--;
      continue;
    }
    if (d[i][j] === d[i - 1][j] + 1) i--;
    else j--;
  }
  return found;
}
