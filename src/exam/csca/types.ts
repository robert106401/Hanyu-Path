import type { ImageSourcePropType } from 'react-native';

/**
 * CscaSubject names the four CSCA tests. Subject Chinese comes as a humanities and a
 * science paper; maths, physics and chemistry may be taken in Chinese or English.
 */
export const CscaSubject = { Chinese: 'chinese', Maths: 'maths', Physics: 'physics', Chemistry: 'chemistry' } as const;
export type CscaSubject = (typeof CscaSubject)[keyof typeof CscaSubject];

/**
 * CscaSource says where a paper's questions come from. An official sample is CSC's own
 * published sample, shown word for word and labelled as such (Hui, 12-16); an original
 * paper is written by us in the same format and labelled unofficial.
 */
export const CscaSource = { OfficialSample: 'official_sample', Original: 'original' } as const;
export type CscaSource = (typeof CscaSource)[keyof typeof CscaSource];

/** PaperLanguage is the language a science paper is read in; the real test offers both. */
export const PaperLanguage = { Zh: 'zh', En: 'en' } as const;
export type PaperLanguage = (typeof PaperLanguage)[keyof typeof PaperLanguage];

/**
 * Bi is a text in both paper languages. It is written in the small markup MathText reads:
 * `^{…}`/`^x` superscript, `_{…}`/`_x` subscript, `\frac{a}{b}`, `\sqrt{…}` and `\vec{…}`.
 */
export type Bi = Readonly<Record<PaperLanguage, string>>;

/**
 * Figure is a picture printed with a question or an option, with its printed width in
 * points on the A4 paper (so it shows at the same size relative to the text) and its
 * width-to-height ratio. `en` is the English paper's own version where its labels differ.
 */
export type Figure = { src: ImageSourcePropType; pt: number; ratio: number; en?: Omit<Figure, 'en'> };

/** CscaOption is one of a question's four options: text, a picture, or both. */
export type CscaOption = { text: Bi; figure?: Figure };

/**
 * CscaQuestion is one single-choice question: stem, optional figure, four options and the
 * right one. `explanation` is our worked solution, shown in review; CSC publishes only the
 * answer key, so on official samples it is ours and labelled so.
 */
export type CscaQuestion = { stem: Bi; figure?: Figure; options: readonly CscaOption[]; answer: number; explanation?: Bi };

/**
 * CscaPaper is one practice paper. `minutes` keeps the real test's pace (60 minutes for 48
 * questions in maths, physics and chemistry) for the paper's number of questions; `note`
 * is data the paper prints above its questions, such as relative atomic masses.
 */
export type CscaPaper = {
  id: string;
  subject: CscaSubject;
  source: CscaSource;
  minutes: number;
  note?: Bi;
  questions: readonly CscaQuestion[];
};
