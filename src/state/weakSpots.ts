import { isTag, isUmbrella, pointCard, readTag, taggedKeys, tagsOf, type Tag } from '../content/grammarTags';
import { findItem, type SessionItem } from '../content/lookup';
import { shuffled } from '../content/sentence';
import { passedLessons } from './course';
import { firstTallyDay, type Progress } from './progress';

/** WEAK_SPOTS caps how many weak spots the mistake page shows at once. */
export const WEAK_SPOTS = 3;

/** WEAK_ROUND is how many questions one weak-spot round asks. */
export const WEAK_ROUND = 10;

/** WEAK_ROUND_MISTAKES is how many of a round's questions come straight from the mistake book, when there are enough. */
const WEAK_ROUND_MISTAKES = 4;

/** Weak-spot thresholds agreed with Hui (2026-12-15): enough answers and a high error rate, or several entries in the mistake book. */
const MIN_ANSWERS = 4;
const MIN_ERROR_RATE = 0.3;
const MIN_BOOK_ENTRIES = 3;

/** TagRecord sums a tag's answers over the weak-spot window and counts its entries in the mistake book. */
export type TagRecord = { tag: Tag; right: number; wrong: number; inBook: number };

/** errorRate is the share of a record's answers that were wrong, 0 when there are none. */
export const errorRate = (r: Pick<TagRecord, 'right' | 'wrong'>): number => (r.right + r.wrong === 0 ? 0 : r.wrong / (r.right + r.wrong));

/** tagRecords sums every tag's answers since the start of the window and counts mistake-book entries per tag. */
export function tagRecords(p: Pick<Progress, 'tallies' | 'mistakes'>, today: string): Map<Tag, TagRecord> {
  const records = new Map<Tag, TagRecord>();
  const recordOf = (tag: Tag): TagRecord => {
    const known = records.get(tag);
    if (known) return known;
    const made = { tag, right: 0, wrong: 0, inBook: 0 };
    records.set(tag, made);
    return made;
  };
  const first = firstTallyDay(today);
  for (const [day, tags] of Object.entries(p.tallies)) {
    if (day < first) continue;
    for (const [tag, count] of Object.entries(tags)) {
      if (!count || !isTag(tag)) continue;
      const r = recordOf(tag);
      r.right += count.right;
      r.wrong += count.wrong;
    }
  }
  for (const key of Object.keys(p.mistakes)) for (const tag of tagsOf(key)) recordOf(tag).inBook++;
  return records;
}

/** isWeak applies the weak-spot rule to one tag's record; broad umbrella points are left to their narrower siblings. */
const isWeak = (r: TagRecord): boolean =>
  !isUmbrellaTag(r.tag) &&
  ((r.right + r.wrong >= MIN_ANSWERS && errorRate(r) >= MIN_ERROR_RATE) || r.inBook >= MIN_BOOK_ENTRIES);

/** isUmbrellaTag tells whether a tag is a broad grammar point (see isUmbrella). */
export const isUmbrellaTag = (tag: Tag): boolean => {
  const ref = readTag(tag);
  return ref?.kind === 'grammar' && isUmbrella(ref.point);
};

/** weakTags lists every tag that meets the weak-spot rule today, uncapped and unordered (the grammar book marks them). */
export const weakTags = (p: Pick<Progress, 'tallies' | 'mistakes'>, today: string): Tag[] =>
  [...tagRecords(p, today).values()].filter(isWeak).map((r) => r.tag);

/** severity ranks weak spots: the more wrong answers and open mistakes, the higher; the error rate breaks ties. */
const severity = (r: TagRecord): number => r.wrong + r.inBook + errorRate(r);

/** cardOfTag is the grammar card behind a grammar tag, or null for question types and points without a card. */
const cardOfTag = (tag: Tag) => {
  const ref = readTag(tag);
  return ref?.kind === 'grammar' ? pointCard(ref.point) : null;
};

/** sameName tells whether two tags would show under one name: grammar points taught by the same card. */
const sameName = (a: Tag, b: Tag): boolean => {
  const card = cardOfTag(a);
  return card !== null && card === cardOfTag(b);
};

/**
 * weakSpots lists the learner's weakest tags, worst first, at most WEAK_SPOTS. Grammar points that one card
 * teaches together always move together, so only the first of such a group is listed.
 */
export function weakSpots(p: Pick<Progress, 'tallies' | 'mistakes'>, today: string): TagRecord[] {
  const ranked = [...tagRecords(p, today).values()].filter(isWeak).sort((a, b) => severity(b) - severity(a));
  const picked: TagRecord[] = [];
  for (const r of ranked) {
    if (picked.length === WEAK_SPOTS) break;
    if (!picked.some((q) => sameName(q.tag, r.tag))) picked.push(r);
  }
  return picked;
}

/**
 * weakRound builds one practice round for the given tags, only from lessons the learner has passed, so no
 * unseen word turns up: about four questions they got wrong before (worst first) and the rest drawn at random
 * from other questions with the same tags, taking turns between the tags.
 */
export function weakRound(p: Pick<Progress, 'completed' | 'skipped' | 'mistakes'>, tags: readonly Tag[]): SessionItem[] {
  const passed = new Set(passedLessons(p));
  const studied = (key: string) => passed.has(key.split('#')[0]);
  const matches = (key: string) => tagsOf(key).some((t) => tags.includes(t));

  const missed = Object.entries(p.mistakes)
    .filter(([key]) => matches(key))
    .sort(([, a], [, b]) => b.count - a.count)
    .map(([key]) => key);
  // Fresh questions take turns between the tags, so a mixed round does not fill up with the commonest question type.
  const pools = tags.map((tag) => shuffled(taggedKeys().filter((key) => studied(key) && tagsOf(key).includes(tag) && !(key in p.mistakes))));
  const fresh: string[] = [];
  for (let i = 0; pools.some((pool) => i < pool.length) && fresh.length < WEAK_ROUND; i++)
    for (const pool of pools) if (i < pool.length && !fresh.includes(pool[i])) fresh.push(pool[i]);
  const fromBook = missed.slice(0, Math.max(WEAK_ROUND_MISTAKES, WEAK_ROUND - fresh.length));
  const keys = [...fromBook, ...fresh.slice(0, WEAK_ROUND - fromBook.length)];
  return shuffled(keys.flatMap((k) => findItem(k)?.item ?? []));
}

/** RoundResult is how a round went for one tag: right and total among the questions that carry it, first try only. */
export type RoundResult = { tag: Tag; right: number; total: number };

/** roundResults scores a finished round per tag, counting each question once, by whether it was ever missed. */
export function roundResults(tags: readonly Tag[], keys: readonly string[], missed: readonly string[]): RoundResult[] {
  return tags.flatMap((tag) => {
    const asked = keys.filter((k) => tagsOf(k).includes(tag));
    if (asked.length === 0) return [];
    return [{ tag, right: asked.filter((k) => !missed.includes(k)).length, total: asked.length }];
  });
}

/** isGrammarTag tells grammar-point tags apart from question-type tags. */
export const isGrammarTag = (tag: Tag): boolean => readTag(tag)?.kind === 'grammar';

/**
 * WeakFocus is one tag a round practises, with its error rate before the round (null when it had no answers
 * in the window), to tell whether it got better.
 */
export type WeakFocus = { tag: Tag; before: number | null };

/**
 * WeakRoundStart is everything a weak-spot round needs: its questions, the tags it reports on, and which of
 * its questions came from the mistake book (to say how many were cleared).
 */
export type WeakRoundStart = { items: readonly SessionItem[]; focus: readonly WeakFocus[]; fromBook: readonly string[] };

/** startWeakRound builds a round for some tags and notes where each tag stood before it. */
export function startWeakRound(p: Pick<Progress, 'completed' | 'skipped' | 'mistakes' | 'tallies'>, tags: readonly Tag[], today: string): WeakRoundStart {
  const records = tagRecords(p, today);
  const focus = tags.map((tag) => {
    const r = records.get(tag);
    return { tag, before: r && r.right + r.wrong > 0 ? errorRate(r) : null };
  });
  const items = weakRound(p, tags);
  return { items, focus, fromBook: items.map((i) => i.key).filter((k) => k in p.mistakes) };
}
