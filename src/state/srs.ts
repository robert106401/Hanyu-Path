import { createEmptyCard, fsrs, generatorParameters, Rating, type Card } from 'ts-fsrs';
import type { SessionItem } from '../content/lookup';
import { shuffled } from '../content/sentence';
import { ExerciseKind as K, type Exercise } from '../content/types';
import { WORDS, type WordId } from '../content/words';

/** StoredCard is an FSRS memory card as saved to storage, with dates as ISO strings. */
export type StoredCard = Omit<Card, 'due' | 'last_review'> & { due: string; last_review?: string };

/** Deck maps each learned word to its FSRS card. */
export type Deck = Readonly<Record<string, StoredCard>>;

/** SRS_SESSION_SIZE caps how many due words one daily review covers. */
export const SRS_SESSION_SIZE = 10;

/** CONFIRM_PER_REVIEW caps how many words from tested-out units one daily review checks, after the due words. */
export const CONFIRM_PER_REVIEW = 10;
/** CHECK_UNIT_MAX caps one skipped unit's quick check, so the button can promise every word of the unit (units teach at most about 30). */
export const CHECK_UNIT_MAX = 40;

const SRS_PREFIX = 'srs:';
const scheduler = fsrs(generatorParameters({ enable_fuzz: false }));

const store = (c: Card): StoredCard => ({ ...c, due: c.due.toISOString(), last_review: c.last_review?.toISOString() });
const load = (c: StoredCard): Card => ({
  ...c,
  due: new Date(c.due),
  last_review: c.last_review ? new Date(c.last_review) : undefined,
});

const isWordId = (id: string): id is WordId => id in WORDS;

/** addWords starts tracking newly taught words; the lesson itself counts as their first successful review. */
export function addWords(deck: Deck, words: readonly WordId[], now: Date): Deck {
  const fresh = words
    .filter((w) => !(w in deck))
    .map((w) => [w, store(scheduler.next(createEmptyCard(now), now, Rating.Good).card)]);
  return { ...deck, ...Object.fromEntries(fresh) };
}

/**
 * addKnownWords starts tracking words the learner showed they already know in a placement or
 * jump test: the first review counts as easy, so they come back later than freshly taught words.
 */
export function addKnownWords(deck: Deck, words: readonly WordId[], now: Date): Deck {
  const fresh = words
    .filter((w) => !(w in deck))
    .map((w) => [w, store(scheduler.next(createEmptyCard(now), now, Rating.Easy).card)]);
  return { ...deck, ...Object.fromEntries(fresh) };
}

/**
 * reviewWord reschedules one word after a review: remembered words move further out, forgotten ones come back soon.
 * A word not tracked yet comes from a tested-out unit being confirmed: known, it starts as an easy card; not known,
 * it counts as just taught and comes back tomorrow.
 */
export function reviewWord(deck: Deck, word: string, remembered: boolean, now: Date): Deck {
  const card = deck[word];
  if (!card && isWordId(word)) return remembered ? addKnownWords(deck, [word], now) : reviewWord(addWords(deck, [word], now), word, false, now);
  if (!card) return deck;
  const next = scheduler.next(load(card), now, remembered ? Rating.Good : Rating.Again).card;
  return { ...deck, [word]: store(next) };
}

/** dueWords lists the words whose review time has come, most overdue first. */
export function dueWords(deck: Deck, now: Date): WordId[] {
  return Object.entries(deck)
    .filter(([, c]) => new Date(c.due) <= now)
    .sort(([, a], [, b]) => a.due.localeCompare(b.due))
    .map(([w]) => w)
    .filter(isWordId);
}

/** daysUntilDue says in how many whole days a word comes up again; 0 means it is due now. */
export const daysUntilDue = (card: StoredCard, now: Date): number =>
  Math.max(0, Math.ceil((new Date(card.due).getTime() - now.getTime()) / 86_400_000));

/** srsKey and wordOfSrsKey convert between a word and its session item key. */
export const srsKey = (word: WordId): string => `${SRS_PREFIX}${word}`;
export const wordOfSrsKey = (key: string): string => key.slice(SRS_PREFIX.length);

const REVIEW_KINDS = [K.ChooseMeaning, K.Listen, K.ChooseHanzi] as const;

/**
 * buildReview turns due words, then up to ten words from tested-out units still to confirm, into a practice session. Each word gets a
 * recall exercise whose wrong options are drawn from other learned words,
 * so reviews never show vocabulary the learner has not met. Words that
 * sound the same as the answer (他/她) are never offered as wrong options.
 */
export function buildReview(deck: Deck, now: Date, toConfirm: readonly WordId[] = []): SessionItem[] {
  const words = [...dueWords(deck, now).slice(0, SRS_SESSION_SIZE), ...toConfirm.slice(0, CONFIRM_PER_REVIEW)];
  return reviewItems(words, [...Object.keys(deck).filter(isWordId), ...toConfirm]);
}

/**
 * buildConfirm builds a session that only checks the given words still to confirm, for the
 * "Check now" bar on a tested-out unit in the Words page. Distractors come from the deck too.
 */
export function buildConfirm(deck: Deck, words: readonly WordId[]): SessionItem[] {
  return reviewItems(words.slice(0, CHECK_UNIT_MAX), [...Object.keys(deck).filter(isWordId), ...words]);
}

/** reviewItems turns words into review exercises, rotating kinds and drawing distractors from known. */
function reviewItems(words: readonly WordId[], known: readonly WordId[]): SessionItem[] {
  return words.map((word, i): SessionItem => {
    const distractors = shuffled(known.filter((w) => w !== word && WORDS[w].pinyin !== WORDS[word].pinyin)).slice(0, 2);
    const exercise: Exercise = { kind: REVIEW_KINDS[i % REVIEW_KINDS.length], word, options: [word, ...distractors] };
    return { key: srsKey(word), exercise };
  });
}
