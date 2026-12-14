import type { Gloss, Locale } from '../content/types';

/**
 * PrepFormat says where a pathway programme happens. Most run for three to six months at a school
 * in China; some start in Indonesia. Learners filter by it first, since it decides cost and visas.
 */
export const PrepFormat = {
  InChina: 'inChina',
  InIndonesia: 'inIndonesia',
} as const;
export type PrepFormat = (typeof PrepFormat)[keyof typeof PrepFormat];

/**
 * PrepKind says who runs a programme: a Chinese university's own foundation year (预科班), or an
 * education company's pathway programme (留学直通车) that bundles Chinese study with applying.
 */
export const PrepKind = {
  University: 'university',
  Pathway: 'pathway',
} as const;
export type PrepKind = (typeof PrepKind)[keyof typeof PrepKind];

/** PrepFocus is the kind of degree a programme prepares for, matching CSCA's two Chinese papers. */
export const PrepFocus = {
  Any: 'any',
  Humanities: 'humanities',
  Stem: 'stem',
} as const;
export type PrepFocus = (typeof PrepFocus)[keyof typeof PrepFocus];

/** PrepProvider is a school or company that runs foundation programmes. */
export type PrepProvider = {
  id: string;
  name: string;
  /** partner marks Mandarin Lines's official partners; everyone else is listed without endorsement. */
  partner: boolean;
  /** advisorUrl opens a chat with the provider's advisors, when it offers one. */
  advisorUrl?: (locale: Locale) => string;
};

/**
 * PrepProgram is one foundation programme on the list. Every field comes from the provider's own
 * pages, and checked records when it was last read there, because dates and fees change; the
 * app never shows a price, only links to the provider's page, which has the current one.
 */
export type PrepProgram = {
  id: string;
  provider: string;
  kind: PrepKind;
  title: Gloss;
  summary: Gloss;
  format: PrepFormat;
  focus: PrepFocus;
  weeks: number;
  /** starts lists the next start dates, as ISO days. */
  starts: readonly string[];
  /** city is the city the programme runs in. */
  city?: Gloss;
  /** entry says what a learner needs before joining, when the provider states it. */
  entry?: Gloss;
  enrolUrl: (locale: Locale) => string;
  checked: string;
};

/** PREP_PROVIDERS lists the providers with programmes on the list. */
export const PREP_PROVIDERS: readonly PrepProvider[] = [];

/**
 * PREP_PROGRAMS lists every pathway programme, partner programmes first. It is empty until
 * providers' programmes are confirmed. Online language courses, such as UPER Education's HSK
 * classes, are not pathway programmes and live under Explore's Courses instead.
 */
export const PREP_PROGRAMS: readonly PrepProgram[] = [];

/** providerOf finds a programme's provider, falling back to its id as a name if it is not listed yet. */
export const providerOf = (program: PrepProgram): PrepProvider =>
  PREP_PROVIDERS.find((p) => p.id === program.provider) ?? {
    id: program.provider,
    name: program.provider,
    partner: false,
  };
