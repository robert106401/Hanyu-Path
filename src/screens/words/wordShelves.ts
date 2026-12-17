import { wordsUsed } from '../../content/check';
import { COURSE, unitNumber } from '../../content/course';
import { ALL_UNITS, LINES, LineId, lineOf } from '../../content/lines';
import { TOPICS, topicUnits } from '../../content/topics';
import { ExerciseKind, type Gloss, type Lesson, type Sentence, type Unit } from '../../content/types';
import { getWord, WORDS, type WordId } from '../../content/words';
import type { Deck } from '../../state/srs';

/**
 * WordLens is how the Words page sorts the word bank: by HSK level (the syllabus, unit by
 * unit) or by life topic, where HSK units and life/work line scenes about the same thing
 * (eating, travel, work…) sit together.
 */
export const WordLens = { Level: 'level', Topic: 'topic' } as const;
export type WordLens = (typeof WordLens)[keyof typeof WordLens];

/** WordFilter narrows the words a shelf or a search shows. */
export const WordFilter = { All: 'all', Learned: 'learned', ToConfirm: 'confirm', Due: 'due' } as const;
export type WordFilter = (typeof WordFilter)[keyof typeof WordFilter];

/**
 * UnitWords is one unit's block on the Words page. An HSK unit lists the words it teaches.
 * A line scene lists the words the scene is built on: its scene words first, then the
 * less common HSK words it uses, since a scene teaches only a handful of new words.
 */
export type UnitWords = { unit: Unit; line: LineId; tag: Gloss; words: readonly WordId[] };

/** Shelf is one tab of the Words page: an HSK level or a topic, with its unit blocks. */
export type Shelf = { key: string; lens: WordLens; name: Gloss; units: readonly UnitWords[] };

const NO_TAG: Gloss = { en: '', id: '' };
const taught = (unit: Unit): WordId[] => [...new Set(unit.lessons.flatMap((l) => l.teaches))];

/**
 * COMMON_SHARE is the share of all units a word may appear in and still count as a scene's
 * key word: anything more common (我, 是, 的, 你好…) is grammar glue, not the scene's vocabulary.
 */
const COMMON_SHARE = 0.15;
const USED = new Map(
  ALL_UNITS.map((u) => [u.id, new Set(u.lessons.flatMap((l) => l.exercises.flatMap(wordsUsed)).filter((w) => !getWord(w).proper))]),
);
const SPREAD = new Map<WordId, number>();
for (const words of USED.values()) for (const w of words) SPREAD.set(w, (SPREAD.get(w) ?? 0) + 1);

/** sceneKeyWords is a line scene's vocabulary: its scene words, then the HSK words it uses that are not everyday glue. */
function sceneKeyWords(unit: Unit): WordId[] {
  const words = [...(USED.get(unit.id) ?? [])];
  const rare = words.filter((w) => !getWord(w).scene && (SPREAD.get(w) ?? 0) / ALL_UNITS.length <= COMMON_SHARE);
  return [...words.filter((w) => getWord(w).scene), ...rare];
}

const levelTag = (unit: Unit, withLevel: boolean): Gloss => {
  const n = unitNumber(unit);
  if (n === undefined) return NO_TAG;
  const tag = withLevel ? `HSK ${unit.level} · U${n}` : `U${n}`;
  return { en: tag, id: tag };
};

const LEVELS = [...new Set(COURSE.map((u) => u.level))];

/** SHELVES lists every shelf: the HSK levels, then the topics. */
const SHELVES: readonly Shelf[] = [
  ...LEVELS.map((level) => ({
    key: `hsk${level}`,
    lens: WordLens.Level,
    name: { en: `HSK ${level}`, id: `HSK ${level}` },
    units: COURSE.filter((u) => u.level === level).map((unit) => ({ unit, line: LineId.Hsk, tag: levelTag(unit, false), words: taught(unit) })),
  })),
  ...TOPICS.map((topic) => ({
    key: topic.id,
    lens: WordLens.Topic,
    name: topic.name,
    units: topicUnits(topic.id).map(({ unit, line }) =>
      line === LineId.Hsk
        ? { unit, line, tag: levelTag(unit, true), words: taught(unit) }
        : { unit, line, tag: lineOf(line).name, words: sceneKeyWords(unit) },
    ),
  })),
];

/** shelvesOf lists the shelves of one lens. */
export const shelvesOf = (lens: WordLens): readonly Shelf[] => SHELVES.filter((s) => s.lens === lens);

/** shelfByKey finds a shelf by its key, falling back to the first HSK level. */
export const shelfByKey = (key: string): Shelf => SHELVES.find((s) => s.key === key) ?? SHELVES[0];

/**
 * learnedWords is every word taught in a finished lesson, on any line, plus the words in review
 * that the learner showed they know in a placement or jump test, or confirmed afterwards. skipped lists the
 * learner's skipped units, whose names count as learned.
 */
export function learnedWords(completed: readonly string[], deck: Deck = {}, skipped: readonly string[] = []): ReadonlySet<WordId> {
  const done = new Set(completed);
  const finished = ALL_UNITS.flatMap((u) => u.lessons.filter((l) => done.has(l.id)).flatMap((l) => l.teaches));
  // Names in a skipped unit (丽娜, 李明…) are never checked, so they count as learned with the unit rather than stay locked.
  const names = COURSE.filter((u) => skipped.includes(u.id)).flatMap(taught).filter((w) => getWord(w).proper);
  return new Set([...finished, ...names, ...Object.keys(deck).filter((w): w is WordId => w in WORDS)]);
}

/** WordStatus is where a word stands for the learner: learned, skipped at the start and not checked yet, or not reached yet. */
export const WordStatus = { Learned: 'learned', ToConfirm: 'confirm', NotYet: 'notYet' } as const;
export type WordStatus = (typeof WordStatus)[keyof typeof WordStatus];

/** wordStatus places one word given the words a block counts as known and the words still to confirm. */
export const wordStatus = (word: WordId, known: ReadonlySet<WordId>, toConfirm: ReadonlySet<WordId>): WordStatus => {
  if (known.has(word)) return WordStatus.Learned;
  return toConfirm.has(word) ? WordStatus.ToConfirm : WordStatus.NotYet;
};

/** SkippedCheck is one skipped unit's part in a quick check: the words checked now and how many stay unchecked after it. */
export type SkippedCheck = { level: number; number: number; title: Gloss; checking: readonly WordId[]; left: number };

/**
 * skippedChecks groups the words a session checks by the skipped unit that teaches them, so the review bar can say where
 * they come from and the results can say what is left in each unit. unchecked is every skipped word not checked yet.
 */
export function skippedChecks(checking: readonly WordId[], unchecked: readonly WordId[]): SkippedCheck[] {
  const now = new Set(checking);
  const open = new Set(unchecked);
  return COURSE.flatMap((unit) => {
    // A word taught in two units belongs to the first, where it was skipped first.
    const words = taught(unit).filter((w) => open.delete(w));
    const mine = words.filter((w) => now.has(w));
    if (mine.length === 0) return [];
    return [{ level: unit.level, number: unitNumber(unit) ?? 0, title: unit.title, checking: mine, left: words.length - mine.length }];
  });
}

/** unitTag names a skipped unit the way the Words page does: "HSK 1 · U12". */
export const unitTag = (c: Pick<SkippedCheck, 'level' | 'number'>): string => `HSK ${c.level} · U${c.number}`;

/** unitSpan names the units a check covers in a few characters: "HSK 1 · U1–U2", or "HSK 1 · U15 – HSK 2 · U1" across levels. */
export function unitSpan(checks: readonly SkippedCheck[]): string {
  const first = checks[0];
  const last = checks[checks.length - 1];
  if (!first || !last || first === last) return first ? unitTag(first) : '';
  if (first.level === last.level) return `HSK ${first.level} · U${first.number}–U${last.number}`;
  return `${unitTag(first)} – ${unitTag(last)}`;
}

/** WordHome is where a word is first taught: its unit, the lesson and the lesson's number in the unit. */
export type WordHome = { unit: Unit; lesson: Lesson; number: number };

const HOMES = new Map<WordId, WordHome>();
for (const unit of ALL_UNITS)
  unit.lessons.forEach((lesson, i) => lesson.teaches.forEach((w) => HOMES.has(w) || HOMES.set(w, { unit, lesson, number: i + 1 })));

/** wordHome finds the lesson that first teaches a word, for the preview of a word not learned yet. */
export const wordHome = (word: WordId): WordHome | undefined => HOMES.get(word);

/** exampleOf finds the example sentence a word's teaching card shows, if it has one. */
export function exampleOf(word: WordId): Sentence | undefined {
  const card = HOMES.get(word)?.lesson.exercises.find((e) => e.kind === ExerciseKind.NewWord && e.word === word);
  return card?.kind === ExerciseKind.NewWord ? card.example : undefined;
}

/**
 * knownWords is what a block shows as learned: words learned anywhere, plus, in a line scene,
 * the words its finished lessons practised (the learner has met them there).
 */
export function knownWords(block: UnitWords, learned: ReadonlySet<WordId>, completed: readonly string[]): ReadonlySet<WordId> {
  if (block.line === LineId.Hsk) return learned;
  const done = new Set(completed);
  const met = block.unit.lessons.filter((l) => done.has(l.id)).flatMap((l) => l.exercises.flatMap(wordsUsed));
  return new Set([...learned, ...met]);
}

/** shelfCount counts a shelf's distinct words and how many of them are known, for its tab. */
export function shelfCount(shelf: Shelf, learned: ReadonlySet<WordId>, completed: readonly string[]): { known: number; total: number } {
  const total = new Set(shelf.units.flatMap((u) => u.words)).size;
  const known = new Set(
    shelf.units.flatMap((u) => {
      const k = knownWords(u, learned, completed);
      return u.words.filter((w) => k.has(w));
    }),
  );
  return { known: known.size, total };
}

/**
 * startingLens opens the Words page in the learner's frame of mind: by level on the HSK line,
 * by topic on a life or work line.
 */
export const startingLens = (line: LineId): WordLens => (line === LineId.Hsk ? WordLens.Level : WordLens.Topic);

/**
 * startingShelf picks where a lens opens: the HSK level of the next HSK lesson, or the topic
 * of the unit the learner is on (the last scene they finished on a branch line).
 */
export function startingShelf(lens: WordLens, completed: readonly string[], line: LineId): string {
  const done = new Set(completed);
  const next = COURSE.find((u) => u.lessons.some((l) => !done.has(l.id))) ?? COURSE[COURSE.length - 1];
  if (lens === WordLens.Level) return `hsk${next.level}`;
  const branch = LINES.find((l) => l.id === line && l.id !== LineId.Hsk);
  const scenes = branch?.sections.flatMap((s) => s.stops.flatMap((st) => st.unit ?? [])) ?? [];
  const here = [...scenes].reverse().find((u) => u.lessons.some((l) => done.has(l.id))) ?? scenes[0] ?? next;
  const topics = shelvesOf(WordLens.Topic);
  return topics.find((s) => s.units.some((u) => u.unit.id === here.id))?.key ?? topics[0].key;
}

/**
 * currentUnit is the unit of the last lesson the learner finished on this shelf, the one
 * the page opens expanded; a shelf with no finished lesson opens its first unit.
 */
export function currentUnit(units: readonly UnitWords[], completed: readonly string[]): string | undefined {
  for (let i = completed.length - 1; i >= 0; i--) {
    const hit = units.find((u) => u.unit.lessons.some((l) => l.id === completed[i]));
    if (hit) return hit.unit.id;
  }
  return units[0]?.unit.id;
}

/** isDue reports whether a learned word's review date has come. */
export const isDue = (deck: Deck, word: WordId, now: Date): boolean => {
  const card = deck[word];
  return card !== undefined && new Date(card.due) <= now;
};

/** fold lowercases and drops tone marks and spaces, so "nihao" finds nǐ hǎo. */
const fold = (s: string): string =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ\s]/g, '')
    .replace(/ü/g, 'v')
    .toLowerCase();

/**
 * matchesQuery reports whether a word's hanzi, pinyin (with or without tones) or meaning contains
 * the query. Meanings are searched in English and Indonesian whatever the interface language,
 * since learners often think of a word in either.
 */
export function matchesQuery(word: WordId, query: string): boolean {
  const q = fold(query);
  if (q === '') return true;
  const w = getWord(word);
  return w.hanzi.includes(query.trim()) || fold(w.pinyin).includes(q) || Object.values(w.gloss).some((g) => fold(g).includes(q));
}

/** SearchGroup is one group of search results: an HSK level, or the words a branch line teaches. */
export type SearchGroup = { key: string; name: Gloss; words: readonly WordId[] };

const SEARCH_GROUPS: readonly SearchGroup[] = [
  ...shelvesOf(WordLens.Level).map((s) => ({ key: s.key, name: s.name, words: s.units.flatMap((u) => u.words) })),
  ...LINES.filter((l) => l.id !== LineId.Hsk).map((l) => ({
    key: l.id,
    name: l.name,
    words: l.sections.flatMap((s) => s.stops.flatMap((st) => (st.unit ? taught(st.unit) : []))),
  })),
];

/** searchAll finds matching words, grouped by the HSK level or line that teaches them. */
export function searchAll(query: string): readonly SearchGroup[] {
  return SEARCH_GROUPS.flatMap((g) => {
    const words = [...new Set(g.words)].filter((w) => matchesQuery(w, query));
    return words.length > 0 ? [{ ...g, words }] : [];
  });
}
