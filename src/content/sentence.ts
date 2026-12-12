import { Punct, type Sentence, type Token } from './types';
import { getWord, type WordId } from './words';

/** isWordToken tells a vocabulary token apart from punctuation. */
export const isWordToken = (t: Token): t is WordId => !(Punct as readonly string[]).includes(t);

/** sentenceText joins a sentence's tokens into plain Chinese text. */
export const sentenceText = (s: Sentence): string => s.tokens.map((t) => (isWordToken(t) ? getWord(t).hanzi : t)).join('');

/** sentencePinyin derives the pinyin line from the word list, so it never drifts from the hanzi. */
export const sentencePinyin = (s: Sentence): string =>
  s.tokens
    .map((t) => (isWordToken(t) ? ` ${getWord(t).pinyin}` : PINYIN_PUNCT[t]))
    .join('')
    .trim();

/** PINYIN_PUNCT renders Chinese punctuation the way it is written in a pinyin line. */
const PINYIN_PUNCT: Record<Punct, string> = { '，': ',', '。': '.', '？': '?', '！': '!' };

/** shuffled returns a new array in random order. */
export function shuffled<T>(items: readonly T[]): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
