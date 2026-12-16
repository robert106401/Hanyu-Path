import type { Gloss, Token } from './types';
import type { WordId } from './words';

/**
 * ToneSource names where a neutral reading is written down, in the order the content rules
 * (docs/content-rules/syllabus.md, 拼音) say to look: the 2025 HSK syllabus itself, then the
 * Putonghua proficiency test's list of words that must be read light, then the Xiandai Hanyu
 * Cidian (7th edition).
 */
export const ToneSource = { Syllabus: 'syllabus', PscList: 'psc-2021', Xiandai7: 'xiandai-7' } as const;
export type ToneSource = (typeof ToneSource)[keyof typeof ToneSource];

/**
 * ToneEvidence is the record a reviewer checks a neutral reading against: which source, and the
 * entry in it (the syllabus level and word, the PSC list entry, or the dictionary page).
 */
export type ToneEvidence =
  | { kind: typeof ToneSource.Syllabus; level: number; entry: string }
  | { kind: typeof ToneSource.PscList; entry: string }
  | { kind: typeof ToneSource.Xiandai7; page: number; entry: string };

/**
 * NeutralTone is one documented case of a word that keeps its full tone on its own (as the
 * syllabus lists it) but is read light inside a run of words. Sentences then show the light
 * reading with a dot under it that opens an explanation; a word with no record here always
 * shows its syllabus tone, so nothing is ever marked on a guess.
 */
export type NeutralTone = {
  /** words is the run of word ids, in sentence order, that the reading applies to. */
  words: readonly WordId[];
  /** light is the index in words of the word that is read light. */
  light: number;
  /** pinyin is how that word reads inside the run. */
  pinyin: string;
  /** why says, for the learner, when the word goes light. */
  why: Gloss;
  evidence: ToneEvidence;
};

const GE_LIGHT: Gloss = {
  en: '个 is usually light after 这, 那 and 哪.',
  id: '个 biasanya dibaca ringan setelah 这, 那, dan 哪.',
};

/**
 * NEUTRAL_TONES lists every neutral reading the course marks. Add a case only with its evidence;
 * the content review checks each one (npm run check:neutral checks syllabus evidence by machine).
 */
export const NEUTRAL_TONES: readonly NeutralTone[] = [
  { words: ['这', '个'], light: 1, pinyin: 'ge', why: GE_LIGHT, evidence: { kind: ToneSource.Syllabus, level: 1, entry: '这个 zhège' } },
  { words: ['那', '个'], light: 1, pinyin: 'ge', why: GE_LIGHT, evidence: { kind: ToneSource.Syllabus, level: 1, entry: '那个 nàge' } },
  { words: ['哪', '个'], light: 1, pinyin: 'ge', why: GE_LIGHT, evidence: { kind: ToneSource.Syllabus, level: 1, entry: '哪个 nǎge' } },
  {
    words: ['说', '不', '定'],
    light: 1,
    pinyin: 'bu',
    why: { en: '不 is light in the middle of 说不定 (maybe).', id: '不 dibaca ringan di tengah 说不定 (mungkin).' },
    evidence: { kind: ToneSource.Syllabus, level: 5, entry: '说不定 shuōbudìng' },
  },
];

/** neutralTonesOf gives, for each token of a sentence, the neutral reading it has there, if any. */
export function neutralTonesOf(tokens: readonly Token[]): (NeutralTone | undefined)[] {
  const found: (NeutralTone | undefined)[] = tokens.map(() => undefined);
  tokens.forEach((_, start) => {
    for (const n of NEUTRAL_TONES) {
      const fits = n.words.every((w, k) => tokens[start + k] === w);
      if (fits) found[start + n.light] = n;
    }
  });
  return found;
}
