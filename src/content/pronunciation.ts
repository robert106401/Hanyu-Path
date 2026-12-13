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

const sounds = (text: string): string[] =>
  (text.replace(/\d{1,2}/g, (d) => spellNumber(Number(d))).match(HAN) ?? []).map((c) => SOUND.get(c) ?? c);

/**
 * pronunciationScore compares what the recogniser heard with the target
 * sentence and returns 0–100: the share of the target's syllables heard in
 * order. It checks intelligibility, not fine tone accuracy.
 */
export function pronunciationScore(target: string, heard: string): number {
  const a = sounds(target);
  const b = sounds(heard);
  if (a.length === 0) return 0;
  const lcs = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0));
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      lcs[i][j] = a[i - 1] === b[j - 1] ? lcs[i - 1][j - 1] + 1 : Math.max(lcs[i - 1][j], lcs[i][j - 1]);
    }
  }
  const extra = Math.max(0, b.length - a.length);
  return Math.round((lcs[a.length][b.length] / (a.length + extra)) * 100);
}

/** PASS_SCORE is the score a spoken sentence needs to count as understood. */
export const PASS_SCORE = 70;
