import { COURSE } from '../content/course';
import { HANZI_GROUP, keysOfPoint, PLACEHOLDERS, readTag } from '../content/grammarTags';
import { sentenceText } from '../content/sentence';
import { localDay, type Progress } from '../state/progress';
import { WEAK_ROUND, weakTags } from '../state/weakSpots';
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
  /**
   * units lists every unit with a card on the point, in course order. A point covering several words is often
   * taught bit by bit (吗 and 呢 in HSK 1 Unit 1, 了 in Unit 8, 吧 in Unit 11), so naming only the first would mislead.
   */
  units: readonly Unit[];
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

const TEXTS = [...HSK1_POINTS, ...HSK2_POINTS, ...HSK3_POINTS, ...HSK4_POINTS, ...HSK5_POINTS, ...HSK6_POINTS];
const TEXT_BY_ID = new Map(TEXTS.map((p) => [p.id, p]));

/**
 * OWN_EXAMPLES replaces the card examples for points whose cards teach them through sentences that do not
 * show the point itself: a split verb never split, 从 only as "from" for "by way of". Original, using
 * only words of the point's level or below.
 */
const OWN_EXAMPLES: Readonly<Record<number, readonly Sentence[]>> = {
  3: [
    say(['书', '在', '桌子', '上', '。'], 'The book is on the table.', 'Bukunya di atas meja.'),
    say(['猫', '在', '椅子', '下', '。'], 'The cat is under the chair.', 'Kucingnya di bawah kursi.'),
  ],
  7: [
    say(['我们', '上', '了', '两', '个', '小时', '的', '课', '。'], 'We had two hours of class.', 'Kami belajar di kelas selama dua jam.'),
    say(['下', '了', '课', '，', '你', '去', '哪儿', '？'], 'Where are you going after class?', 'Setelah kelas, kamu mau ke mana?'),
  ],
  75: [
    say(['你', '能', '帮', '我', '一', '个', '忙', '吗', '？'], 'Can you do me a favour?', 'Bisa bantu aku?'),
    say(['他', '帮', '了', '我', '很', '多', '忙', '。'], 'He has helped me a lot.', 'Dia sudah banyak membantuku.'),
  ],
  89: [
    say(['你', '休息', '一下', '再', '学习', '吧', '。'], 'Have a rest, then study.', 'Istirahat dulu, baru belajar.'),
    say(['我', '下', '了', '课', '就', '去', '你', '家', '。'], "I'll come to your place right after class.", 'Selesai kelas aku langsung ke rumahmu.'),
  ],
  93: [
    say(['我们', '从', '这边', '走', '吧', '。'], "Let's go this way.", 'Ayo lewat sini.'),
    say(['你', '从', '这', '个', '门', '进去', '。'], 'Go in through this door.', 'Masuklah lewat pintu ini.'),
  ],
  96: [
    say(['李明', '跟', '丽娜', '说', '中文', '。'], 'Li Ming speaks Chinese with Rina.', 'Li Ming berbicara bahasa Mandarin dengan Rina.'),
    say(['我', '想', '跟', '你', '一起', '去', '。'], 'I want to go with you.', 'Aku mau pergi bersamamu.'),
  ],
  99: [
    say(['虽然', '很', '忙', '，', '但是', '我', '很', '高兴', '。'], "I'm busy, but I'm happy.", 'Meskipun sibuk, aku senang.'),
    say(['因为', '下雨', '了', '，', '所以', '我们', '在', '家', '。'], "It's raining, so we're at home.", 'Karena hujan, jadi kami di rumah.'),
  ],
  104: [
    say(['你', '听', '懂', '了', '吗', '？'], 'Did you understand?', 'Kamu paham?'),
    say(['这', '个', '字', '我', '写', '完', '了', '。'], "I've finished writing this character.", 'Aku sudah selesai menulis karakter ini.'),
    say(['李明', '出去', '了', '。'], 'Li Ming has gone out.', 'Li Ming sudah keluar.'),
  ],
  120: [
    say(['大家', '坐', '下', '吧', '。'], 'Sit down, everyone.', 'Silakan duduk, semuanya.'),
    say(['李明', '走', '进', '教室', '。'], 'Li Ming walks into the classroom.', 'Li Ming masuk ke kelas.'),
  ],
  153: [
    say(['我们', '见', '过', '面', '。'], 'We have met before.', 'Kami pernah bertemu.'),
    say(['我', '跟', '他', '见', '过', '一', '次', '面', '。'], 'I have met him once.', 'Aku pernah bertemu dengannya sekali.'),
  ],
};

/**
 * anchorsOf lists the Chinese a pattern variant needs, each as its alternatives: "…，还 + verb" gives [["还"]].
 * Optional parts in brackets, such as the 以 of "除 + noun + (以)外", are left out.
 */
const anchorsOf = (variant: string): string[][] =>
  (variant.replace(/\([^)]*\)/g, ' ').match(HANZI_GROUP) ?? []).map((g) => g.split('/').map((h) => h.trim())).filter((g) => !g.every((h) => PLACEHOLDERS.has(h)));

/**
 * examplesOf picks a point's examples from the cards that teach it: one for each variant of its pattern first
 * (也 and then 还), then any other that shows the point. A card often teaches two points at once, so its
 * examples are only used when they show this point's Chinese; a pattern with no Chinese takes them as they are.
 */
function examplesOf(pattern: string, cards: readonly CardUse[]): Sentence[] {
  const all = cards.flatMap((c) => c.examples);
  const variants = pattern.split(' · ').map(anchorsOf);
  // A variant with no Chinese ("A + B") can be shown by any sentence, so every example fits.
  if (variants.some((v) => v.length === 0)) return all.slice(0, 2);
  const shows = (s: Sentence, anchors: string[][]) => anchors.every((g) => g.some((h) => sentenceText(s).includes(h)));
  const picked: Sentence[] = [];
  for (const v of variants) {
    const s = all.find((e) => !picked.includes(e) && shows(e, v));
    if (s) picked.push(s);
  }
  const most = Math.min(3, Math.max(2, variants.length));
  const more = all.filter((e) => !picked.includes(e) && variants.some((v) => shows(e, v)));
  if (picked.length > 0) return [...picked, ...more].slice(0, most);
  // The book's pattern can be fuller than a card's (真 + adjective + 啊), so settle for a sentence with some of its Chinese.
  const near = all.filter((e) => variants.some((v) => v.some((g) => g.some((h) => sentenceText(e).includes(h)))));
  return (near.length > 0 ? near : all).slice(0, 2);
}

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
  const examples = OWN_EXAMPLES[id] ?? examplesOf(text.pattern, cards);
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
    units: [...new Set(cards.map((c) => c.unit))],
    practice: keysOfPoint(id),
  };
});

const BY_ID = new Map(GRAMMAR_BOOK.map((p) => [p.id, p]));

/** grammarPoint looks a syllabus number up in the grammar book. */
export const grammarPoint = (id: number): GrammarPoint | undefined => BY_ID.get(id);

/** grammarTitle is the grammar book's name for a syllabus point, for other pages that list grammar points. */
export const grammarTitle = (id: number, locale: Locale): string => BY_ID.get(id)?.title[locale] ?? `#${id}`;

/** PRACTICE_SIZE is how many questions "Practise this point" asks at most: one weak-spot round. */
export const PRACTICE_SIZE = WEAK_ROUND;

/** PointStatus is how a grammar point stands for the learner: not reached yet, learned, or learned but missed in practice. */
export const PointStatus = { Locked: 'locked', Learned: 'learned', NeedsWork: 'needsWork' } as const;
export type PointStatus = (typeof PointStatus)[keyof typeof PointStatus];

/** LearnerRecord is the part of saved progress the grammar book reads. */
export type LearnerRecord = Pick<Progress, 'completed' | 'skipped' | 'mistakes' | 'tallies'>;

/** weakPointsOf caches, per saved progress, the grammar points that meet the weak-spot rule today. */
const weakPointsCache = new WeakMap<LearnerRecord, ReadonlySet<number>>();
function weakPointsOf(record: LearnerRecord): ReadonlySet<number> {
  const cached = weakPointsCache.get(record);
  if (cached) return cached;
  const points = new Set(
    weakTags(record, localDay(new Date())).flatMap((tag) => {
      const ref = readTag(tag);
      return ref?.kind === 'grammar' ? [ref.point] : [];
    }),
  );
  weakPointsCache.set(record, points);
  return points;
}

/**
 * pointStatus tells whether the learner has reached a point's lesson and, once reached, whether it is a weak spot:
 * the same rule as the Mistakes page (enough recent answers mostly wrong, or several in the mistake book).
 */
export function pointStatus(point: GrammarPoint, record: LearnerRecord): PointStatus {
  const home = point.home;
  if (!home) return PointStatus.Locked;
  const reached = record.completed.includes(home.lesson.id) || record.skipped.includes(home.unit.id);
  if (!reached) return PointStatus.Locked;
  return weakPointsOf(record).has(point.id) ? PointStatus.NeedsWork : PointStatus.Learned;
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
