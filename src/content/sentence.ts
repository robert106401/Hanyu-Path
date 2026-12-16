import { Punct, type Sentence, type Token } from './types';
import { getWord, type WordId } from './words';
import { neutralTonesOf } from './neutralTone';

/** isWordToken tells a vocabulary token apart from punctuation. */
export const isWordToken = (t: Token): t is WordId => !(Punct as readonly string[]).includes(t);

/** sentenceText joins a sentence's tokens into plain Chinese text. */
export const sentenceText = (s: Sentence): string => s.tokens.map((t) => (isWordToken(t) ? getWord(t).hanzi : t)).join('');

/**
 * sentencePinyin derives the pinyin line from the word list, so it never drifts from the hanzi.
 * A word read light in this sentence (a documented case in neutralTone.ts) shows its light reading.
 */
export function sentencePinyin(s: Sentence): string {
  const light = neutralTonesOf(s.tokens);
  return s.tokens
    .map((t, i) => (isWordToken(t) ? ` ${light[i]?.pinyin ?? getWord(t).pinyin}` : PINYIN_PUNCT[t]))
    .join('')
    .trim();
}

/** PINYIN_PUNCT renders Chinese punctuation the way it is written in a pinyin line. */
const PINYIN_PUNCT: Record<Punct, string> = { '，': ',', '、': ',', '。': '.', '？': '?', '！': '!' };

/** shuffled returns a new array in random order. */
export function shuffled<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/**
 * shuffledAvoiding shuffles like shuffled but draws again (up to 30 times) while the order
 * would give the answer away, such as a match column lining up with its partner.
 */
export function shuffledAvoiding<T>(items: readonly T[], givesAway: (order: readonly T[]) => boolean): T[] {
  let out = shuffled(items);
  for (let tries = 0; tries < 30 && givesAway(out); tries++) out = shuffled(items);
  return out;
}

/** inOrder tells whether target appears in order within items (gaps allowed). */
export function inOrder<T>(items: readonly T[], target: readonly T[]): boolean {
  let next = 0;
  for (const item of items) if (next < target.length && item === target[next]) next++;
  return next === target.length;
}

/** rowsLineUp tells whether any position holds the same item in both columns. */
export const rowsLineUp = <T,>(a: readonly T[], b: readonly T[]): boolean => a.some((x, i) => x === b[i]);
