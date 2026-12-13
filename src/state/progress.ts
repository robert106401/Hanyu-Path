import AsyncStorage from '@react-native-async-storage/async-storage';
import { COURSE } from '../content/course';
import { Locale, type Lesson } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { addWords, reviewWord, type Deck } from './srs';

/** Progress is everything the learner keeps between visits. */
export type Progress = {
  locale: Locale;
  xp: number;
  completed: readonly string[];
  streak: { days: number; lastDay: string | null };
  /** mistakes is the mistake book: exercise key → how often it was missed and when last. */
  mistakes: Readonly<Record<string, MistakeEntry>>;
  /** deck holds the FSRS memory card of every learned word. */
  deck: Deck;
};

/** MistakeEntry records how often an exercise was answered wrongly. */
export type MistakeEntry = { count: number; lastDay: string };

/** ProgressAction lists every change the app can make to saved progress. */
export type ProgressAction =
  | { type: 'lessonFinished'; lessonId: string; teaches: readonly WordId[]; xp: number; today: string; now: Date }
  | { type: 'wordsReviewed'; results: readonly { word: string; remembered: boolean }[]; xp: number; today: string; now: Date }
  | { type: 'reviewFinished'; mastered: readonly string[]; xp: number; today: string }
  | { type: 'mistakeRecorded'; key: string; today: string }
  | { type: 'localeChanged'; locale: Locale };

const STORAGE_KEY = 'hanyu.progress.v1';

const INITIAL: Progress = { locale: Locale.En, xp: 0, completed: [], streak: { days: 0, lastDay: null }, mistakes: {}, deck: {} };

/** localDay returns the learner's local calendar day as YYYY-MM-DD. */
export function localDay(d: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function nextStreak(streak: Progress['streak'], today: string): Progress['streak'] {
  if (streak.lastDay === today) return streak;
  const yesterday = new Date(`${today}T12:00:00`);
  yesterday.setDate(yesterday.getDate() - 1);
  const continued = streak.lastDay === localDay(yesterday);
  return { days: continued ? streak.days + 1 : 1, lastDay: today };
}

/** progressReducer applies one action to saved progress. */
export function progressReducer(state: Progress, action: ProgressAction): Progress {
  switch (action.type) {
    case 'localeChanged':
      return { ...state, locale: action.locale };
    case 'mistakeRecorded': {
      const count = (state.mistakes[action.key]?.count ?? 0) + 1;
      return { ...state, mistakes: { ...state.mistakes, [action.key]: { count, lastDay: action.today } } };
    }
    case 'reviewFinished': {
      const mistakes = Object.fromEntries(Object.entries(state.mistakes).filter(([k]) => !action.mastered.includes(k)));
      return { ...state, xp: state.xp + action.xp, mistakes, streak: nextStreak(state.streak, action.today) };
    }
    case 'wordsReviewed': {
      const deck = action.results.reduce((d, r) => reviewWord(d, r.word, r.remembered, action.now), state.deck);
      return { ...state, xp: state.xp + action.xp, deck, streak: nextStreak(state.streak, action.today) };
    }
    case 'lessonFinished': {
      const completed = state.completed.includes(action.lessonId) ? state.completed : [...state.completed, action.lessonId];
      return {
        ...state,
        xp: state.xp + action.xp,
        completed,
        deck: addWords(state.deck, action.teaches, action.now),
        streak: nextStreak(state.streak, action.today),
      };
    }
  }
}

const isLocale = (v: unknown): v is Locale => v === Locale.En || v === Locale.Id;

/** parseProgress reads stored progress JSON, dropping anything malformed; it is shared by device and cloud storage. */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return INITIAL;
  try {
    const data: Partial<Progress> = JSON.parse(raw);
    return {
      locale: isLocale(data.locale) ? data.locale : INITIAL.locale,
      xp: typeof data.xp === 'number' ? data.xp : 0,
      completed: Array.isArray(data.completed) ? data.completed.filter((c) => typeof c === 'string') : [],
      streak: data.streak ?? INITIAL.streak,
      mistakes: data.mistakes && typeof data.mistakes === 'object' ? data.mistakes : {},
      deck: data.deck && typeof data.deck === 'object' ? data.deck : {},
    };
  } catch {
    return INITIAL;
  }
}

/** reviewableWords drops proper nouns, which are not worth drilling, from a lesson's new words. */
export const reviewableWords = (lesson: Lesson): WordId[] => lesson.teaches.filter((w) => !getWord(w).proper);

/** withDeckForCompleted gives learners from before spaced review existed cards for the lessons they already finished. */
function withDeckForCompleted(p: Progress): Progress {
  const words = COURSE.flatMap((u) => u.lessons)
    .filter((l) => p.completed.includes(l.id))
    .flatMap(reviewableWords);
  return { ...p, deck: addWords(p.deck, words, new Date()) };
}

/** loadProgress reads saved progress, falling back to a fresh start if storage is unavailable. */
export async function loadProgress(): Promise<Progress> {
  try {
    return withDeckForCompleted(parseProgress(await AsyncStorage.getItem(STORAGE_KEY)));
  } catch {
    return INITIAL;
  }
}

/** saveProgress stores progress; failures are ignored because progress is a convenience in the prototype. */
export function saveProgress(p: Progress): void {
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(p)).catch(() => undefined);
}

/** freshProgress is a blank start that keeps the learner's interface language, used after signing out. */
export const freshProgress = (locale: Locale): Progress => ({ ...INITIAL, locale });

const later = (a: string | null | undefined, b: string | null | undefined) => (a ?? '') >= (b ?? '');

const dayNumber = (day: string) => Date.parse(`${day}T00:00:00Z`) / 86_400_000;

/** mergeStreak joins streaks kept on two devices: if the newer run reaches back to the older one, they count as one run. */
function mergeStreak(a: Progress['streak'], b: Progress['streak']): Progress['streak'] {
  const [newer, older] = later(a.lastDay, b.lastDay) ? [a, b] : [b, a];
  if (!newer.lastDay || !older.lastDay) return newer;
  const gap = dayNumber(newer.lastDay) - dayNumber(older.lastDay);
  if (gap > newer.days) return newer;
  return { days: Math.max(newer.days, older.days + gap), lastDay: newer.lastDay };
}

/**
 * mergeProgress combines progress from this device with progress saved to the learner's account,
 * keeping the furthest state of each part so that signing in never loses guest work or cloud work.
 */
export function mergeProgress(device: Progress, cloud: Progress): Progress {
  const streak = mergeStreak(device.streak, cloud.streak);

  const mistakes = { ...cloud.mistakes };
  for (const [key, entry] of Object.entries(device.mistakes)) {
    const other = mistakes[key];
    mistakes[key] = other
      ? { count: Math.max(entry.count, other.count), lastDay: later(entry.lastDay, other.lastDay) ? entry.lastDay : other.lastDay }
      : entry;
  }

  const deck = { ...cloud.deck };
  for (const [word, card] of Object.entries(device.deck)) {
    const other = deck[word];
    if (!other || later(card.last_review, other.last_review)) deck[word] = card;
  }

  return {
    locale: device.locale,
    xp: Math.max(device.xp, cloud.xp),
    completed: [...new Set([...cloud.completed, ...device.completed])],
    streak,
    mistakes,
    deck,
  };
}
