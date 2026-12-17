import type { Gloss } from '../content/types';

/**
 * studyAdvice.ts is the data side of Explore's Study in China section: the scholarship self-check's
 * questions, and the library of scholarships, universities and admission news that UPER Education
 * keeps up to date. Hui set on 2026-12-16 that UPER delivers all advice (Mandarin Lines only refers
 * learners on), supplies and updates the library data, and that a colleague of Hui's writes the
 * self-check questions and the report template. Until those arrive, the questions are marked as
 * a draft and the library ships empty; nothing here may be invented (see docs/study-advice.md).
 */

/** CHECK_IS_DRAFT stays on until UPER's advisors supply the final questions and report wording; screens then mark them as a sample. */
export const CHECK_IS_DRAFT = true;

/** QuestionId names each self-check question. */
export const QuestionId = {
  Degree: 'degree',
  Field: 'field',
  Chinese: 'chinese',
  Grades: 'grades',
  Start: 'start',
} as const;
export type QuestionId = (typeof QuestionId)[keyof typeof QuestionId];

/** isQuestionId says whether a stored key names a self-check question. */
export const isQuestionId = (key: string): key is QuestionId => (Object.values(QuestionId) as string[]).includes(key);

/** Degree is what a learner wants to study in China, the first thing every scholarship asks. */
export const Degree = {
  Bachelor: 'bachelor',
  Master: 'master',
  Doctorate: 'doctorate',
  Language: 'language',
} as const;
export type Degree = (typeof Degree)[keyof typeof Degree];

/** ChineseBand is a learner's Chinese level as the self-check counts it; the app fills it from their progress. */
export const ChineseBand = { None: 0, Hsk12: 2, Hsk3: 3, Hsk4: 4, Hsk5Up: 5 } as const;
export type ChineseBand = (typeof ChineseBand)[keyof typeof ChineseBand];

/** CheckOption is one answer to a question: a stable id and its label. */
export type CheckOption = { id: string; label: Gloss };

/**
 * CheckQuestion is one screen of the self-check. fromProgress marks the question the app answers
 * for the learner from their HSK progress; they can still change it.
 */
export type CheckQuestion = { id: QuestionId; ask: Gloss; options: readonly CheckOption[]; fromProgress?: boolean };

/** CheckAnswers maps each question to the id of the chosen option. */
export type CheckAnswers = Readonly<Partial<Record<QuestionId, string>>>;

/** CheckResult is one finished self-check: the answers and when it was taken. */
export type CheckResult = { answers: CheckAnswers; at: string };

const option = (id: string, en: string, id_: string): CheckOption => ({ id, label: { en, id: id_ } });

/**
 * CHECK_QUESTIONS is the draft question set: it only asks for the facts any scholarship advisor
 * starts from and makes no claim about who qualifies. UPER's final questions replace it.
 */
export const CHECK_QUESTIONS: readonly CheckQuestion[] = [
  {
    id: QuestionId.Degree,
    ask: { en: 'What do you want to study in China?', id: 'Kamu ingin kuliah apa di Tiongkok?' },
    options: [
      option(Degree.Bachelor, "A bachelor's degree", 'S1 (sarjana)'),
      option(Degree.Master, "A master's degree", 'S2 (magister)'),
      option(Degree.Doctorate, 'A PhD', 'S3 (doktor)'),
      option(Degree.Language, 'A year of Chinese', 'Satu tahun belajar Mandarin'),
    ],
  },
  {
    id: QuestionId.Field,
    ask: { en: 'Which field?', id: 'Bidang apa?' },
    options: [
      option('humanities', 'Arts & social sciences', 'Sosial & humaniora'),
      option('business', 'Business & economics', 'Bisnis & ekonomi'),
      option('stem', 'Science & engineering', 'Sains & teknik'),
      option('medicine', 'Medicine & health', 'Kedokteran & kesehatan'),
      option('unsure', 'Not sure yet', 'Belum tahu'),
    ],
  },
  {
    id: QuestionId.Chinese,
    ask: { en: 'Your Chinese level', id: 'Level Mandarin-mu' },
    fromProgress: true,
    options: [
      option(String(ChineseBand.None), 'Just starting', 'Baru mulai'),
      option(String(ChineseBand.Hsk12), 'HSK 1–2', 'HSK 1–2'),
      option(String(ChineseBand.Hsk3), 'HSK 3', 'HSK 3'),
      option(String(ChineseBand.Hsk4), 'HSK 4', 'HSK 4'),
      option(String(ChineseBand.Hsk5Up), 'HSK 5 or higher', 'HSK 5 atau lebih'),
    ],
  },
  {
    id: QuestionId.Grades,
    ask: { en: 'Your latest school or university grades', id: 'Nilai sekolah atau kuliah terakhirmu' },
    options: [
      option('top', 'Top of my class', 'Termasuk terbaik di kelas'),
      option('above', 'Above average', 'Di atas rata-rata'),
      option('average', 'Around average', 'Sekitar rata-rata'),
      option('unsure', 'Not sure', 'Tidak yakin'),
    ],
  },
  {
    id: QuestionId.Start,
    ask: { en: 'When do you want to start?', id: 'Kapan kamu ingin mulai?' },
    options: [
      option('year', 'Within a year', 'Dalam setahun'),
      option('twoYears', 'In one to two years', 'Satu sampai dua tahun lagi'),
      option('unsure', 'Not sure yet', 'Belum tahu'),
    ],
  },
];

/** chineseBandFor turns the highest HSK level a learner has passed into the self-check's band. */
export function chineseBandFor(passed: number): ChineseBand {
  if (passed >= 5) return ChineseBand.Hsk5Up;
  if (passed === 4) return ChineseBand.Hsk4;
  if (passed === 3) return ChineseBand.Hsk3;
  if (passed >= 1) return ChineseBand.Hsk12;
  return ChineseBand.None;
}

/** LibraryKind names the three shelves of the study library UPER keeps up to date. */
export const LibraryKind = {
  Scholarships: 'scholarships',
  Universities: 'universities',
  News: 'news',
} as const;
export type LibraryKind = (typeof LibraryKind)[keyof typeof LibraryKind];

/** DeadlineKind says what UPER knows about a scholarship's deadline: a date, none (rolling), or not announced yet. */
export const DeadlineKind = { Date: 'date', Rolling: 'rolling', Unannounced: 'unannounced' } as const;

/** Deadline is a scholarship's application deadline; only a dated one can be reminded about. */
export type Deadline =
  | { kind: typeof DeadlineKind.Date; date: string }
  | { kind: typeof DeadlineKind.Rolling }
  | { kind: typeof DeadlineKind.Unannounced };

/**
 * Scholarship is one scholarship as UPER lists it. minHsk is null when the scholarship has none or
 * UPER has not confirmed it; checked is the day UPER last confirmed the entry.
 */
export type Scholarship = {
  id: string;
  name: Gloss;
  sponsor: Gloss;
  degrees: readonly Degree[];
  covers: Gloss;
  minHsk: number | null;
  deadline: Deadline;
  url: string;
  checked: string;
};

/** University is one university as UPER lists it, with the majors UPER advises on. */
export type University = {
  id: string;
  zh: string;
  name: Gloss;
  city: Gloss;
  majors: readonly Gloss[];
  teaching: Gloss;
  minHsk: number | null;
  url: string;
  checked: string;
};

/** AdmissionNews is one admission or policy update UPER has posted, with the source it rests on. */
export type AdmissionNews = { id: string; title: Gloss; summary: Gloss; date: string; source: string };

/**
 * StudyLibrary is everything UPER supplies for the library. sample is true only for the made-up
 * preview set, which screens must label on every entry.
 */
export type StudyLibrary = {
  scholarships: readonly Scholarship[];
  universities: readonly University[];
  news: readonly AdmissionNews[];
  updated: string | null;
  sample: boolean;
};

/** STUDY_LIBRARY is the bundled library. It stays empty; UPER's entries arrive through its data feed (src/partners/uperFeed.ts, docs/uper-data.md). */
export const STUDY_LIBRARY: StudyLibrary = { scholarships: [], universities: [], news: [], updated: null, sample: false };

/** libraryCount says how many entries one shelf holds. */
export function libraryCount(library: StudyLibrary, kind: LibraryKind): number {
  if (kind === LibraryKind.Scholarships) return library.scholarships.length;
  if (kind === LibraryKind.Universities) return library.universities.length;
  return library.news.length;
}

/** scholarshipsFor lists the scholarships open to a degree, so the self-check report can point at them. */
export function scholarshipsFor(library: StudyLibrary, degree: Degree | undefined): readonly Scholarship[] {
  if (!degree) return [];
  return library.scholarships.filter((s) => s.degrees.includes(degree));
}
