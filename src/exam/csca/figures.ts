import type { Figure } from './types';

/**
 * FIGURE_PAPER is the white a paper's picture sits on in every theme. The pictures are black
 * line drawings cut from the printed paper, so on a dark card they would disappear.
 */
export const FIGURE_PAPER = '#FFFFFF';

/**
 * FIGURES holds every picture of the CSCA papers, cut from the official PDFs without the
 * watermark: the file, its printed width in points and its width-to-height ratio.
 */
const FIGURES = {
  'chemistry-q13a': { src: require('../../../assets/csca/chemistry-q13a.png'), pt: 90, ratio: 2.358 },
  'chemistry-q13b': { src: require('../../../assets/csca/chemistry-q13b.png'), pt: 52, ratio: 1.008 },
  'chemistry-q13c': { src: require('../../../assets/csca/chemistry-q13c.png'), pt: 96, ratio: 3.225 },
  'chemistry-q15a': { src: require('../../../assets/csca/chemistry-q15a.png'), pt: 47, ratio: 0.905 },
  'chemistry-q15b': { src: require('../../../assets/csca/chemistry-q15b.png'), pt: 52, ratio: 0.943 },
  'chemistry-q15c': { src: require('../../../assets/csca/chemistry-q15c.png'), pt: 52, ratio: 0.727 },
  'chemistry-q15d': { src: require('../../../assets/csca/chemistry-q15d.png'), pt: 30, ratio: 0.402 },
  'chemistry-q16': { src: require('../../../assets/csca/chemistry-q16.png'), pt: 134, ratio: 1.105 },
  'chemistry-q16-en': { src: require('../../../assets/csca/chemistry-q16-en.png'), pt: 165, ratio: 1.202 },
  'chemistry-q18': { src: require('../../../assets/csca/chemistry-q18.png'), pt: 172, ratio: 1.212 },
  'chemistry-q18-en': { src: require('../../../assets/csca/chemistry-q18-en.png'), pt: 173, ratio: 1.214 },
  'physics-q03': { src: require('../../../assets/csca/physics-q03.png'), pt: 198, ratio: 3.438 },
  'physics-q05': { src: require('../../../assets/csca/physics-q05.png'), pt: 167, ratio: 1.889 },
  'physics-q11': { src: require('../../../assets/csca/physics-q11.png'), pt: 93, ratio: 1.809 },
  'physics-q13': { src: require('../../../assets/csca/physics-q13.png'), pt: 109, ratio: 1.45 },
  'physics-q14': { src: require('../../../assets/csca/physics-q14.png'), pt: 76, ratio: 0.987 },
  'physics-q16': { src: require('../../../assets/csca/physics-q16.png'), pt: 69, ratio: 0.95 },
  'physics-q17': { src: require('../../../assets/csca/physics-q17.png'), pt: 147, ratio: 2.61 },
  'physics-q18': { src: require('../../../assets/csca/physics-q18.png'), pt: 119, ratio: 1.398 },
  'physics-q19': { src: require('../../../assets/csca/physics-q19.png'), pt: 140, ratio: 1.127 },
  'physics-q20': { src: require('../../../assets/csca/physics-q20.png'), pt: 155, ratio: 1.35 },
} as const satisfies Record<string, Figure>;

/** FigureName names one picture in FIGURES. */
export type FigureName = keyof typeof FIGURES;

/** fig gives a picture, with the English paper's own version when its labels differ. */
export const fig = (name: FigureName, en?: FigureName): Figure => (en ? { ...FIGURES[name], en: FIGURES[en] } : FIGURES[name]);
