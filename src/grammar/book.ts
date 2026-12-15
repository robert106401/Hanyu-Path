import { COURSE } from '../content/course';
import { exerciseKey, skillOf, type SessionItem } from '../content/lookup';
import { ExerciseKind, type Gloss, type HskLevel, type Lesson, type Locale, type Sentence, type Token, type Unit } from '../content/types';
import { WORDS } from '../content/words';
import type { Watch } from './define';
import { HSK1_POINTS } from './points/hsk1';
import { HSK2_POINTS } from './points/hsk2';
import { HSK3_POINTS } from './points/hsk3';
import { HSK4_POINTS } from './points/hsk4';
import { HSK5_POINTS } from './points/hsk5';
import { HSK6_POINTS } from './points/hsk6';
import { SYLLABUS, syllabusLevel, type GrammarCategory } from './syllabus';

/** Home is where the course first teaches a grammar point: the unit and the lesson. */
export type Home = { unit: Unit; lesson: Lesson };

/**
 * GrammarPoint is one entry of the grammar book: a 2025 syllabus grammar point with the book's own
 * title, pattern, rule and common mistake, two example sentences, where the course teaches it and the
 * exercises that practise it.
 */
export type GrammarPoint = {
  id: number;
  level: HskLevel;
  category: GrammarCategory;
  /** detail is the syllabus group below the category, in Chinese (动词 · 能愿动词). */
  detail: string;
  /** content is the syllabus wording of the point (会、能). */
  content: string;
  title: Gloss;
  pattern: string;
  rule: Gloss;
  watch?: Watch;
  examples: readonly Sentence[];
  /** home is the first lesson whose grammar card teaches the point; null for the few points no unit teaches yet. */
  home: Home | null;
  /** practice lists the graded exercises that follow the point's grammar cards in their lessons. */
  practice: readonly string[];
};

const HSK_LEVEL = /^〔([^〕]+)〕/;

/** cardPoints reads the syllabus numbers a grammar card title starts with: "〔三级 215、217〕…" gives [215, 217]. */
export const cardPoints = (title: string): number[] => [...(HSK_LEVEL.exec(title)?.[1].matchAll(/\d+/g) ?? [])].map((m) => Number(m[0]));

/** say builds an example sentence for the few points no grammar card shows yet. */
const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });

/**
 * UNTAUGHT covers the syllabus points that no grammar card names, because every early unit uses them
 * without a card of their own (subjects, statements, 是 and 有): the unit that first relies on them and two original examples.
 */
const UNTAUGHT: Readonly<Record<number, { unit: string; examples: readonly Sentence[] }>> = {
  28: {
    unit: 'hsk1-u4',
    examples: [
      say(['我', '的', '哥哥', '姐姐', '都', '是', '学生', '。'], 'My older brother and sister are both students.', 'Kakak laki-laki dan kakak perempuanku sama-sama pelajar.'),
      say(['今天', '和', '明天', '我', '都', '在', '家', '。'], 'I am at home today and tomorrow.', 'Hari ini dan besok aku di rumah.'),
    ],
  },
  29: {
    unit: 'hsk1-u3',
    examples: [
      say(['她', '是', '我', '的', '好', '朋友', '。'], 'She is my good friend.', 'Dia teman baikku.'),
      say(['我', '很', '喜欢', '这', '个', '老师', '。'], 'I really like this teacher.', 'Aku sangat suka guru ini.'),
    ],
  },
  31: {
    unit: 'hsk1-u4',
    examples: [
      say(['我们', '学习', '中文', '。'], 'We study Chinese.', 'Kami belajar bahasa Cina.'),
      say(['这', '个', '房间', '很', '大', '。'], 'This room is big.', 'Kamar ini besar.'),
    ],
  },
  35: {
    unit: 'hsk1-u1',
    examples: [
      say(['电影', '很', '好看', '。'], 'The film is good.', 'Filmnya bagus.'),
      say(['这', '本', '书', '多少', '钱', '？'], 'How much is this book?', 'Buku ini berapa harganya?'),
    ],
  },
  36: {
    unit: 'hsk1-u2',
    examples: [
      say(['明天', '星期', '三', '。'], 'Tomorrow is Wednesday.', 'Besok hari Rabu.'),
      say(['这', '本', '书', '二', '十', '八', '块', '。'], 'This book is twenty-eight yuan.', 'Buku ini dua puluh delapan yuan.'),
    ],
  },
  37: {
    unit: 'hsk1-u4',
    examples: [
      say(['老师', '来', '了', '。'], 'The teacher has come.', 'Gurunya sudah datang.'),
      say(['我', '的', '房间', '不', '大', '。'], 'My room is not big.', 'Kamarku tidak besar.'),
    ],
  },
  46: {
    unit: 'hsk1-u1',
    examples: [
      say(['她', '是', '我', '的', '朋友', '。'], 'She is my friend.', 'Dia temanku.'),
      say(['我', '不', '想', '吃', '米饭', '。'], 'I don\'t want to eat rice.', 'Aku tidak mau makan nasi.'),
    ],
  },
  52: {
    unit: 'hsk1-u1',
    examples: [
      say(['我', '哥哥', '是', '大学生', '。'], 'My older brother is a university student.', 'Kakak laki-lakiku mahasiswa.'),
      say(['她', '不', '是', '老师', '。'], 'She is not a teacher.', 'Dia bukan guru.'),
    ],
  },
  53: {
    unit: 'hsk1-u2',
    examples: [
      say(['我', '有', '哥哥', '，', '没有', '姐姐', '。'], 'I have an older brother but no older sister.', 'Aku punya kakak laki-laki, tidak punya kakak perempuan.'),
      say(['你', '有', '中文', '书', '吗', '？'], 'Do you have a Chinese book?', 'Kamu punya buku bahasa Cina?'),
    ],
  },
  59: {
    unit: 'hsk1-u9',
    examples: [
      say(['她', '今天', '生病', '了', '，', '不', '能', '上课', '。'], 'She is ill today and can\'t come to class.', 'Hari ini dia sakit, tidak bisa masuk kelas.'),
      say(['这', '是', '我', '哥哥', '，', '他', '学习', '中文', '。'], 'This is my older brother; he studies Chinese.', 'Ini kakak laki-lakiku, dia belajar bahasa Cina.'),
    ],
  },
  65: {
    unit: 'hsk1-u8',
    examples: [
      say(['老师', '正在', '打电话', '呢', '。'], 'The teacher is on the phone.', 'Guru sedang menelepon.'),
      say(['他们', '在', '上课', '呢', '。'], 'They are in class.', 'Mereka sedang di kelas.'),
    ],
  },
  108: {
    unit: 'hsk2-u1',
    examples: [
      say(['我', '想', '买', '新', '电脑', '。'], 'I want to buy a new computer.', 'Aku mau beli komputer baru.'),
      say(['这', '是', '老师', '的', '书', '。'], 'This is the teacher\'s book.', 'Ini buku guru.'),
    ],
  },
};

/** CardUse is one grammar card in the course: the syllabus points it names, where it sits and its examples. */
type CardUse = { points: readonly number[]; unit: Unit; lesson: Lesson; index: number; examples: readonly Sentence[] };

const CARDS: readonly CardUse[] = COURSE.flatMap((unit) =>
  unit.lessons.flatMap((lesson) =>
    lesson.exercises.flatMap((ex, index) =>
      ex.kind === ExerciseKind.Grammar ? [{ points: cardPoints(ex.card.title.en), unit, lesson, index, examples: ex.card.examples }] : [],
    ),
  ),
);

/**
 * questionsAfter lists the graded exercises that follow a grammar card in its lesson, up to the next card:
 * they are the questions built on that card's pattern.
 */
function questionsAfter(card: CardUse): string[] {
  const keys: string[] = [];
  for (let i = card.index + 1; i < card.lesson.exercises.length; i++) {
    const ex = card.lesson.exercises[i];
    if (ex.kind === ExerciseKind.Grammar) break;
    if (skillOf(ex) !== null) keys.push(exerciseKey(card.lesson.id, i));
  }
  return keys;
}

const TEXTS = [...HSK1_POINTS, ...HSK2_POINTS, ...HSK3_POINTS, ...HSK4_POINTS, ...HSK5_POINTS, ...HSK6_POINTS];
const TEXT_BY_ID = new Map(TEXTS.map((p) => [p.id, p]));

const homeOf = (id: number, cards: readonly CardUse[]): Home | null => {
  if (cards.length > 0) return { unit: cards[0].unit, lesson: cards[0].lesson };
  const unit = COURSE.find((u) => u.id === UNTAUGHT[id]?.unit);
  return unit ? { unit, lesson: unit.lessons[0] } : null;
};

/** GRAMMAR_BOOK is every HSK 1–6 grammar point of the 2025 syllabus, in syllabus order. */
export const GRAMMAR_BOOK: readonly GrammarPoint[] = SYLLABUS.map(([id, category, detail, content]) => {
  const text = TEXT_BY_ID.get(id);
  if (!text) throw new Error(`grammar book: no text for syllabus point ${id}`);
  const cards = CARDS.filter((c) => c.points.includes(id));
  const examples = cards.flatMap((c) => c.examples).slice(0, 2);
  return {
    id,
    level: syllabusLevel(id),
    category,
    detail,
    content,
    title: text.title,
    pattern: text.pattern,
    rule: text.rule,
    watch: text.watch,
    examples: examples.length > 0 ? examples : (UNTAUGHT[id]?.examples ?? []),
    home: homeOf(id, cards),
    practice: [...new Set(cards.flatMap(questionsAfter))],
  };
});

const BY_ID = new Map(GRAMMAR_BOOK.map((p) => [p.id, p]));

/** grammarPoint looks a syllabus number up in the grammar book. */
export const grammarPoint = (id: number): GrammarPoint | undefined => BY_ID.get(id);

/** grammarTitle is the grammar book's name for a syllabus point, for other pages that list grammar points. */
export const grammarTitle = (id: number, locale: Locale): string => BY_ID.get(id)?.title[locale] ?? `#${id}`;

/** PRACTICE_SIZE is how many questions "Practise this point" asks at most. */
export const PRACTICE_SIZE = 6;

/** practiceItems picks up to PRACTICE_SIZE questions for one point, missed ones first, then the rest in course order. */
export function practiceItems(point: GrammarPoint, missed: ReadonlySet<string>, find: (key: string) => SessionItem | null): SessionItem[] {
  const ordered = [...point.practice.filter((k) => missed.has(k)), ...point.practice.filter((k) => !missed.has(k))];
  return ordered.flatMap((k) => find(k) ?? []).slice(0, PRACTICE_SIZE);
}

/** PointStatus is how a grammar point stands for the learner: not reached yet, learned, or learned but missed in practice. */
export const PointStatus = { Locked: 'locked', Learned: 'learned', NeedsWork: 'needsWork' } as const;
export type PointStatus = (typeof PointStatus)[keyof typeof PointStatus];

/** LearnerRecord is the part of saved progress the grammar book reads. */
export type LearnerRecord = { completed: readonly string[]; skipped: readonly string[]; mistakes: Readonly<Record<string, unknown>> };

/** pointStatus tells whether the learner has reached a point's lesson, and whether its questions sit in the mistake book. */
export function pointStatus(point: GrammarPoint, record: LearnerRecord): PointStatus {
  const home = point.home;
  if (!home) return PointStatus.Locked;
  const reached = record.completed.includes(home.lesson.id) || record.skipped.includes(home.unit.id);
  if (!reached) return PointStatus.Locked;
  return point.practice.some((k) => k in record.mistakes) ? PointStatus.NeedsWork : PointStatus.Learned;
}

/** missedCount is how many of a point's questions are in the mistake book. */
export const missedCount = (point: GrammarPoint, record: LearnerRecord): number => point.practice.filter((k) => k in record.mistakes).length;

/** HANZI_PINYIN maps every word to its pinyin, for searching the book by pinyin. */
const HANZI_PINYIN = new Map<string, string>(Object.values(WORDS).map((w) => [w.hanzi, w.pinyin]));
const LONGEST_WORD = 4;

/** toneless lowers pinyin or English and strips tone marks and spaces, so "bǎ" and "ba" match. */
const toneless = (s: string): string =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/ü/g, 'v')
    .replace(/\s+/g, '')
    .toLowerCase();

/** pinyinOf spells hanzi in pinyin by longest word match, skipping anything it cannot read. */
function pinyinOf(text: string): string {
  const out: string[] = [];
  for (let i = 0; i < text.length; ) {
    const len = [LONGEST_WORD, 3, 2, 1].find((n) => HANZI_PINYIN.has(text.slice(i, i + n)));
    if (!len) {
      i++;
      continue;
    }
    out.push(HANZI_PINYIN.get(text.slice(i, i + len)) ?? '');
    i += len;
  }
  return out.join(' ');
}

/** words splits text into lowercase toneless words for matching a search. */
const words = (text: string): string[] => text.split(/[^\p{L}\p{N}]+/u).map(toneless).filter((w) => w !== '');

/**
 * SEARCH_TEXT holds each point's searchable text: hanzi (syllabus wording, pattern, title), its pinyin
 * syllables, and the words of its English and Indonesian titles.
 */
const SEARCH_TEXT = new Map(
  GRAMMAR_BOOK.map((p) => {
    const hanzi = `${p.content} ${p.pattern} ${p.title.en}`;
    return [p.id, { hanzi, pinyin: new Set(words(pinyinOf(hanzi))), titles: words(`${p.title.en} ${p.title.id}`) }];
  }),
);

/**
 * matchesQuery reports whether a point matches a search: hanzi anywhere in it, its number, a pinyin
 * syllable with or without tones (ba, bǎ), or the start of a word of its English or Indonesian title.
 */
export function matchesQuery(point: GrammarPoint, query: string): boolean {
  const q = query.trim();
  if (q === '') return true;
  const text = SEARCH_TEXT.get(point.id);
  if (!text) return false;
  if (/[\u4e00-\u9fff]/.test(q)) return text.hanzi.includes(q);
  if (/^\d+$/.test(q)) return String(point.id) === q;
  const asked = words(q);
  const pinyin = toneless(q);
  return text.pinyin.has(pinyin) || asked.every((w) => text.titles.some((t) => t.startsWith(w)));
}
