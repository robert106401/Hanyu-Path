import { COURSE, unitNumber } from '../../content/course';
import { ALL_UNITS, LINES, LineId, lineOf } from '../../content/lines';
import type { Gloss, HskLevel, Locale, Unit } from '../../content/types';
import { getWord, type WordId } from '../../content/words';
import type { Deck } from '../../state/srs';

/**
 * WordShelf is one tab of the Words page: an HSK level of the main course, or a life, work or
 * study line. Shelves keep HSK words and line words (with their scene words) apart, so the
 * HSK counts only ever count syllabus words.
 */
export type WordShelf = { kind: 'level'; level: HskLevel } | { kind: 'line'; line: Exclude<LineId, typeof LineId.Hsk> };

/** WordFilter narrows the words a shelf or a search shows. */
export const WordFilter = { All: 'all', Learned: 'learned', Due: 'due' } as const;
export type WordFilter = (typeof WordFilter)[keyof typeof WordFilter];

/** UnitWords is one unit's block on the Words page: its words in teaching order, each once. */
export type UnitWords = {
  unit: Unit;
  /** label is the short tag before the title: U3 for an HSK unit, the line section's name for a line unit. */
  label: Gloss;
  words: readonly WordId[];
};

/** ShelfInfo is a shelf with its units and how many of its words are learned. */
export type ShelfInfo = { shelf: WordShelf; key: string; units: readonly UnitWords[]; learned: number; total: number };

/** shelfKey names a shelf as a string, for React keys and comparisons. */
export const shelfKey = (shelf: WordShelf): string => (shelf.kind === 'level' ? `hsk${shelf.level}` : shelf.line);

/** shelfName is a shelf's tab label: HSK 2, or the line's name. */
export const shelfName = (shelf: WordShelf, locale: Locale): string =>
  shelf.kind === 'level' ? `HSK ${shelf.level}` : lineOf(shelf.line).name[locale];

const unitWords = (unit: Unit, label: Gloss): UnitWords => ({
  unit,
  label,
  words: [...new Set(unit.lessons.flatMap((l) => l.teaches))],
});

const LEVELS = [...new Set(COURSE.map((u) => u.level))];

/** SHELVES lists every shelf with its units: the HSK levels in order, then the lines that have built units. */
const SHELVES: readonly { shelf: WordShelf; key: string; units: readonly UnitWords[] }[] = [
  ...LEVELS.map((level) => {
    const shelf: WordShelf = { kind: 'level', level };
    const units = COURSE.filter((u) => u.level === level).map((u) => {
      const n = unitNumber(u);
      return unitWords(u, n === undefined ? { en: '', id: '' } : { en: `U${n}`, id: `U${n}` });
    });
    return { shelf, key: shelfKey(shelf), units };
  }),
  ...LINES.flatMap((line) => {
    if (line.id === LineId.Hsk) return [];
    const shelf: WordShelf = { kind: 'line', line: line.id };
    const units = line.sections.flatMap((s) => s.stops.flatMap((st) => (st.unit ? [unitWords(st.unit, s.name)] : [])));
    return units.length > 0 ? [{ shelf, key: shelfKey(shelf), units }] : [];
  }),
];

/** learnedWords is every word taught in a finished lesson, on any line. */
export function learnedWords(completed: readonly string[]): ReadonlySet<WordId> {
  const done = new Set(completed);
  return new Set(ALL_UNITS.flatMap((u) => u.lessons.filter((l) => done.has(l.id)).flatMap((l) => l.teaches)));
}

/** shelvesOf counts each shelf's learned words for the shelf tabs. */
export function shelvesOf(learned: ReadonlySet<WordId>): readonly ShelfInfo[] {
  return SHELVES.map((s) => {
    const words = s.units.flatMap((u) => u.words);
    return { ...s, learned: words.filter((w) => learned.has(w)).length, total: words.length };
  });
}

/**
 * currentUnit is the unit of the last lesson the learner finished among these units, the one
 * the page opens expanded; units with no finished lesson fall back to the first unit.
 */
export function currentUnit(units: readonly UnitWords[], completed: readonly string[]): string | undefined {
  for (let i = completed.length - 1; i >= 0; i--) {
    const hit = units.find((u) => u.unit.lessons.some((l) => l.id === completed[i]));
    if (hit) return hit.unit.id;
  }
  return units[0]?.unit.id;
}

/**
 * startingShelf opens the page where the learner is, the same place the home screen shows:
 * the life or work line they are on, or else the HSK level of their next lesson.
 */
export function startingShelf(completed: readonly string[], line: LineId): string {
  if (line !== LineId.Hsk) return SHELVES.find((s) => s.shelf.kind === 'line' && s.shelf.line === line)?.key ?? SHELVES[0].key;
  const done = new Set(completed);
  const next = COURSE.find((u) => u.lessons.some((l) => !done.has(l.id))) ?? COURSE[COURSE.length - 1];
  return shelfKey({ kind: 'level', level: next.level });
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

/** searchAll finds matching words on every shelf, keeping them in course order and grouped by shelf. */
export function searchAll(query: string): readonly { shelf: WordShelf; key: string; words: readonly WordId[] }[] {
  return SHELVES.flatMap((s) => {
    const words = [...new Set(s.units.flatMap((u) => u.words))].filter((w) => matchesQuery(w, query));
    return words.length > 0 ? [{ shelf: s.shelf, key: s.key, words }] : [];
  });
}
