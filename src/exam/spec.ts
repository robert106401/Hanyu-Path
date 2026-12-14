import { PartKind, SectionKind, type ExamLevel } from './types';

/** PartSpec is one part of the official structure: its question type, count and A–F board sizes. */
export type PartSpec = {
  kind: PartKind;
  count: number;
  /** For board parts, the option count of each board in order (with example first). */
  boards?: readonly number[];
  /** Options of each multiple-choice question; 3 unless the paper uses 4 (四级). */
  options?: number;
  /** Whether the part opens with an unnumbered 示例; true unless the sample numbers it as question 1 of the part. */
  example?: boolean;
  /** Item index before which the paper prints a second 示例 (三级 16 题、四级 8 题). */
  laterExample?: number;
  /** Board or cloze options left over as distractors: 6 options for 5 questions with no example leaves 1. */
  distractors?: number;
  /** For passage parts, how many questions each passage carries, in order. */
  passages?: readonly number[];
};

/** SectionSpec is one timed section of the official structure. */
export type SectionSpec = {
  kind: SectionKind;
  /** Section time in minutes; listening time is approximate on the official paper. */
  minutes: number;
  parts: readonly PartSpec[];
};

/** ListeningPlan sets how the recording is read; see docs/mock-exams.md for which values are official. */
export type ListeningPlan = {
  /** Each item is played this many times (官方旧版试卷：每题听两次；新版样题未写). */
  plays: number;
  /** Silence between the two plays of one item. */
  repeatGapMs: number;
  /** Silence after an item for answering. */
  answerGapMs: number;
  /** Speech rate passed to the TTS voice; 1 is the voice's normal speed. */
  rate: number;
};

/** ExamSpec is the official structure of one level's paper, plus how this app reads the recording. */
export type ExamSpec = {
  level: ExamLevel;
  questions: number;
  /** Whole-paper time in minutes as printed (includes filling in personal details). */
  totalMinutes: number;
  sections: readonly SectionSpec[];
  listening: ListeningPlan;
};

/**
 * EXAM_SPECS follows 汉考国际《新版HSK（1-6级）考试结构与样题示例》(2025-12 发布，
 * 2026-07 实施). The checker holds every paper to it, so a mock paper cannot
 * drift from the official question order, counts, board sizes or times.
 */
export const EXAM_SPECS: Record<ExamLevel, ExamSpec> = {
  1: {
    level: 1,
    questions: 40,
    totalMinutes: 40,
    sections: [
      {
        kind: SectionKind.Listening,
        minutes: 12,
        parts: [
          { kind: PartKind.ListenPicture, count: 5 },
          { kind: PartKind.ListenReply, count: 5 },
          { kind: PartKind.ListenMatch, count: 5, boards: [6] },
          { kind: PartKind.ListenQuestion, count: 5 },
        ],
      },
      {
        kind: SectionKind.Reading,
        minutes: 20,
        parts: [
          { kind: PartKind.ReadMatchPicture, count: 5, boards: [6] },
          { kind: PartKind.ReadMatchReply, count: 5, boards: [6] },
          { kind: PartKind.FillBlank, count: 5, boards: [6] },
          { kind: PartKind.ReadQuestion, count: 5 },
        ],
      },
    ],
    listening: { plays: 2, repeatGapMs: 1500, answerGapMs: 12000, rate: 0.8 },
  },
  2: {
    level: 2,
    questions: 60,
    totalMinutes: 60,
    sections: [
      {
        kind: SectionKind.Listening,
        minutes: 17,
        parts: [
          { kind: PartKind.ListenPicture, count: 5 },
          { kind: PartKind.ListenMatch, count: 10, boards: [6, 5] },
          { kind: PartKind.ListenQuestion, count: 10 },
        ],
      },
      {
        kind: SectionKind.Reading,
        minutes: 25,
        parts: [
          { kind: PartKind.ReadMatchPicture, count: 5, boards: [6] },
          { kind: PartKind.FillBlank, count: 5, boards: [6] },
          { kind: PartKind.ReadMatchReply, count: 10, boards: [6, 5] },
          { kind: PartKind.ReadQuestion, count: 5 },
        ],
      },
      {
        kind: SectionKind.Writing,
        minutes: 10,
        parts: [
          { kind: PartKind.Component, count: 5, boards: [6] },
          { kind: PartKind.WriteHanzi, count: 5 },
        ],
      },
    ],
    listening: { plays: 2, repeatGapMs: 1500, answerGapMs: 15000, rate: 0.9 },
  },
  3: {
    level: 3,
    questions: 70,
    totalMinutes: 83,
    sections: [
      {
        kind: SectionKind.Listening,
        minutes: 23,
        parts: [
          { kind: PartKind.ListenMatch, count: 10, boards: [6, 5] },
          { kind: PartKind.ListenQuestion, count: 10, laterExample: 5 },
          { kind: PartKind.ListenQuestion, count: 10 },
        ],
      },
      {
        kind: SectionKind.Reading,
        minutes: 30,
        parts: [
          { kind: PartKind.ReadMatchReply, count: 10, boards: [6, 6], example: false, distractors: 1 },
          { kind: PartKind.FillBlank, count: 10, boards: [6, 6], example: false, distractors: 1 },
          { kind: PartKind.ReadPassage, count: 10, example: false, passages: [1, 1, 1, 1, 1, 1, 2, 2] },
        ],
      },
      {
        kind: SectionKind.Writing,
        minutes: 20,
        parts: [
          { kind: PartKind.WriteHanzi, count: 5, example: false },
          { kind: PartKind.WriteSentence, count: 5, example: false },
        ],
      },
    ],
    listening: { plays: 2, repeatGapMs: 1500, answerGapMs: 15000, rate: 0.95 },
  },
  // 四级: the sample numbers its 20–32, 33–42, 51–57 and 58–64 examples as real questions, so those
  // parts print no separate 示例. How 20–32, 51–57 and 58–64 split into passages is not published;
  // the split below is this app's choice (see docs/mock-exams.md). Old HSK 4 papers play each item once.
  4: {
    level: 4,
    questions: 70,
    totalMinutes: 85,
    sections: [
      {
        kind: SectionKind.Listening,
        minutes: 20,
        parts: [
          { kind: PartKind.ListenQuestion, count: 14, options: 4, laterExample: 7 },
          { kind: PartKind.ListenPassage, count: 18, options: 4, passages: [1, 1, 1, 1, 1, 2, 2, 2, 2, 2, 3] },
        ],
      },
      {
        kind: SectionKind.Reading,
        minutes: 30,
        parts: [
          { kind: PartKind.FillBlank, count: 10, boards: [5, 5], example: false },
          { kind: PartKind.ReadPassage, count: 15, options: 4, passages: [1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 3] },
          { kind: PartKind.Cloze, count: 7, example: false, passages: [3, 4] },
        ],
      },
      {
        kind: SectionKind.Writing,
        minutes: 25,
        parts: [
          { kind: PartKind.WriteSentence, count: 5, example: false },
          { kind: PartKind.WriteEssay, count: 1, example: false },
        ],
      },
    ],
    listening: { plays: 1, repeatGapMs: 0, answerGapMs: 15000, rate: 1 },
  },
  // 五级 (样题第 27–34 页): every sample is numbered as real questions (示例（1-10 题）、11-12、22-24、42-45、
  // 51-55、63-66), so no part prints a separate 示例. How 11–19, 20–35, 36–45 and 56–70 split into
  // dialogues, passages and texts is not published; the split below is this app's choice, built around
  // the sample's own numbers (see docs/mock-exams-hsk5-6.md). Old HSK 5 papers play each item once.
  5: {
    level: 5,
    questions: 72,
    totalMinutes: 110,
    sections: [
      {
        kind: SectionKind.Listening,
        minutes: 25,
        parts: [
          { kind: PartKind.ListenPassage, count: 19, options: 4, example: false, passages: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 2, 3] },
          { kind: PartKind.ListenPassage, count: 16, options: 4, example: false, passages: [2, 3, 3, 3, 2, 3] },
        ],
      },
      {
        kind: SectionKind.Reading,
        minutes: 35,
        parts: [
          { kind: PartKind.ClozePick, count: 10, options: 4, example: false, passages: [3, 3, 4] },
          { kind: PartKind.Order, count: 10, example: false, passages: [5, 5] },
          { kind: PartKind.ReadPassage, count: 15, options: 4, example: false, passages: [3, 4, 4, 4] },
        ],
      },
      {
        kind: SectionKind.Writing,
        minutes: 40,
        parts: [
          { kind: PartKind.WriteEssay, count: 1, example: false },
          { kind: PartKind.WriteEssay, count: 1, example: false },
        ],
      },
    ],
    listening: { plays: 1, repeatGapMs: 0, answerGapMs: 12000, rate: 1 },
  },
  // 六级 (样题第 35–43 页): only listening part 1 prints an unnumbered 示例; every other sample carries
  // real question numbers (9-12、29-32、41-45、51-55、61-64). Four questions per passage in 9–28 and
  // 61–80 and per interview in 29–40 follow those samples; 41–50 and 51–60 as two texts of five gaps
  // follow 41–45 and 51–55. Reading part 2 gives six sentences for five gaps, so one is left over.
  6: {
    level: 6,
    questions: 82,
    totalMinutes: 125,
    sections: [
      {
        kind: SectionKind.Listening,
        minutes: 30,
        parts: [
          { kind: PartKind.ListenPassage, count: 8, options: 4, passages: [1, 1, 1, 1, 1, 1, 1, 1] },
          { kind: PartKind.ListenPassage, count: 20, options: 4, example: false, passages: [4, 4, 4, 4, 4] },
          { kind: PartKind.ListenPassage, count: 12, options: 4, example: false, passages: [4, 4, 4] },
        ],
      },
      {
        kind: SectionKind.Reading,
        minutes: 40,
        parts: [
          { kind: PartKind.ClozePick, count: 10, options: 4, example: false, passages: [5, 5] },
          { kind: PartKind.Cloze, count: 10, example: false, distractors: 1, passages: [5, 5] },
          { kind: PartKind.ReadPassage, count: 20, options: 4, example: false, passages: [4, 4, 4, 4, 4] },
        ],
      },
      {
        kind: SectionKind.Writing,
        minutes: 45,
        parts: [
          { kind: PartKind.WriteEssay, count: 1, example: false },
          { kind: PartKind.WriteEssay, count: 1, example: false },
        ],
      },
    ],
    listening: { plays: 1, repeatGapMs: 0, answerGapMs: 13000, rate: 1 },
  },
};
