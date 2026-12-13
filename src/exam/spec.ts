import { PartKind, SectionKind, type ExamLevel } from './types';

/** PartSpec is one part of the official structure: its question type, count and A–F board sizes. */
export type PartSpec = {
  kind: PartKind;
  count: number;
  /** For board parts, the option count of each board in order (with example first). */
  boards?: readonly number[];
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
};
