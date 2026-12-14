import type { Gloss, Locale } from '../content/types';
import { UperLink, uperUrl } from './uper';

/**
 * PrepFormat says where a Chinese foundation programme happens: at a school in China, live
 * online from home, or a mix. Learners filter by it first, since it decides cost and visas.
 */
export const PrepFormat = { InChina: 'inChina', Online: 'online', Hybrid: 'hybrid' } as const;
export type PrepFormat = (typeof PrepFormat)[keyof typeof PrepFormat];

/** PrepFocus is the kind of degree a programme prepares for, matching CSCA's two Chinese papers. */
export const PrepFocus = { Any: 'any', Humanities: 'humanities', Stem: 'stem' } as const;
export type PrepFocus = (typeof PrepFocus)[keyof typeof PrepFocus];

/** PrepProvider is a school or company that runs foundation programmes. */
export type PrepProvider = {
  id: string;
  name: string;
  /** partner marks Hanyu Path's official partners; everyone else is listed without endorsement. */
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
  title: Gloss;
  summary: Gloss;
  format: PrepFormat;
  focus: PrepFocus;
  weeks: number;
  /** starts lists the next start dates, as ISO days. */
  starts: readonly string[];
  /** city is where an in-China or hybrid programme runs. */
  city?: Gloss;
  /** entry says what a learner needs before joining, when the provider states it. */
  entry?: Gloss;
  enrolUrl: (locale: Locale) => string;
  checked: string;
};

/** PREP_PROVIDERS lists the providers with programmes on the list. UPER Education is the first. */
export const PREP_PROVIDERS: readonly PrepProvider[] = [
  { id: 'uper', name: 'UPER Education', partner: true, advisorUrl: (locale) => uperUrl(UperLink.Advisor, locale) },
];

/**
 * PREP_PROGRAMS lists every programme, partner programmes first. The two UPER courses are as its
 * homepage described them on 2026-12-14; programmes from other providers join here.
 */
export const PREP_PROGRAMS: readonly PrepProgram[] = [
  {
    id: 'uper-academic-social',
    provider: 'uper',
    title: { en: 'Academic Chinese for Social Sciences', id: 'Bahasa Mandarin Akademik untuk Ilmu Sosial' },
    summary: {
      en: 'Prepares you to study social-science subjects at a Chinese university, in Chinese.',
      id: 'Menyiapkanmu kuliah jurusan ilmu sosial di universitas Tiongkok, dalam bahasa Mandarin.',
    },
    format: PrepFormat.Online,
    focus: PrepFocus.Humanities,
    weeks: 12.5,
    starts: ['2026-07-01'],
    enrolUrl: (locale) => uperUrl(UperLink.Academic, locale),
    checked: '2026-12-14',
  },
  {
    id: 'uper-academic-stem',
    provider: 'uper',
    title: { en: 'Academic Chinese for STEM Studies', id: 'Bahasa Mandarin Akademik untuk STEM' },
    summary: {
      en: 'Prepares you to study science, engineering and technology at a Chinese university, in Chinese.',
      id: 'Menyiapkanmu kuliah sains, teknik, dan teknologi di universitas Tiongkok, dalam bahasa Mandarin.',
    },
    format: PrepFormat.Online,
    focus: PrepFocus.Stem,
    weeks: 12.5,
    starts: ['2026-07-01'],
    enrolUrl: (locale) => uperUrl(UperLink.Academic, locale),
    checked: '2026-12-14',
  },
];

/** providerOf finds a programme's provider; every programme names one that is listed. */
export const providerOf = (program: PrepProgram): PrepProvider => PREP_PROVIDERS.find((p) => p.id === program.provider) ?? PREP_PROVIDERS[0];
