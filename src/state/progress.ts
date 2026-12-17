import { isQuestionId, type CheckResult } from '../partners/studyAdvice';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COURSE } from '../content/course';
import { LineId } from '../content/lines';
import { Locale, type Lesson } from '../content/types';
import { getWord, type WordId } from '../content/words';
import { isTag, tagsOf, type Tag } from '../content/grammarTags';
import { awardBadges, FIRST_SHARE } from './achievements';
import { addKnownWords, addWords, reviewWord, type Deck } from './srs';

/** Progress is everything the learner keeps between visits. */
export type Progress = {
  locale: Locale;
  /** line is the learning line the home screen shows: the HSK trunk or a life or work branch. */
  line: LineId;
  /** goals are the lines the learner said they want when first opening the app; empty until asked. */
  goals: readonly LineId[];
  xp: number;
  completed: readonly string[];
  /**
   * skipped lists the HSK units the learner tested out of with a placement or jump test.
   * They unlock what follows and count toward level progress, but are not "completed":
   * they earn no XP or unit badges and stay open to study.
   */
  skipped: readonly string[];
  /** placed is set once the learner has chosen where to start, so the welcome question is asked only once. */
  placed: boolean;
  /** tested is set once the learner passes a placement or jump test, as opposed to just choosing a level. */
  tested: boolean;
  streak: { days: number; lastDay: string | null };
  /** mistakes is the mistake book: exercise key → how often it was missed and when last. */
  mistakes: Readonly<Record<string, MistakeEntry>>;
  /** deck holds the FSRS memory card of every learned word. */
  deck: Deck;
  feats: Feats;
  /** exams holds every handed-in mock paper, by paper id, oldest first. */
  exams: Readonly<Record<string, readonly ExamAttempt[]>>;
  /**
   * tallies counts right and wrong answers per tag (grammar point or question type) per local day,
   * for the last TALLY_DAYS days only; weak spots are worked out from it.
   */
  tallies: Tallies;
  /** referral is the invite code of the friend whose link brought this learner, or null when they came on their own. */
  referral: Referral | null;
  /** talkWaitlist is set once the learner asks to be told when AI speaking practice on the Talk tab opens. */
  talkWaitlist: boolean;
  /** scholarshipCheck is the learner's latest Explore scholarship self-check, kept so its report can be opened again; null until taken. */
  scholarshipCheck: CheckResult | null;
};

/** TagTally is how often questions with one tag were answered right and wrong on one day. */
export type TagTally = { right: number; wrong: number };

/** Tallies maps a local day (YYYY-MM-DD) to the answer counts of every tag seen that day. */
export type Tallies = Readonly<Record<string, Readonly<Partial<Record<Tag, TagTally>>>>>;

/** TALLY_DAYS is how many days of answers weak spots look back over. */
export const TALLY_DAYS = 30;

/**
 * Referral remembers who invited the learner, so that once they have learned something the
 * inviter's list of friends can show them. hidden keeps their progress out of that list.
 */
export type Referral = { code: string; hidden: boolean };

/** ExamAttempt is one handed-in mock paper: when, the points per section and the total out of max. */
export type ExamAttempt = { at: string; points: readonly number[]; total: number; max: number };

/** EXAM_HISTORY caps how many attempts are kept per paper. */
const EXAM_HISTORY = 20;

/**
 * Feats keeps the achievement records that cannot be worked out from the rest
 * of progress: badges already earned, the longest streak, how many lessons
 * were flawless, and how long each lesson took the first time (for unit totals).
 */
export type Feats = {
  badges: readonly string[];
  bestStreak: number;
  perfect: number;
  lessonMs: Readonly<Record<string, number>>;
  /** friends is the most friends the learner has seen join through their invite link; it earns the friend badges. */
  friends: number;
};

/** MistakeEntry records how often an exercise was answered wrongly. */
export type MistakeEntry = { count: number; lastDay: string };

/** ProgressAction lists every change the app can make to saved progress. */
export type ProgressAction =
  | {
      type: 'lessonFinished';
      lessonId: string;
      teaches: readonly WordId[];
      xp: number;
      perfect: boolean;
      ms: number;
      today: string;
      now: Date;
    }
  | { type: 'wordsReviewed'; results: readonly { word: string; remembered: boolean }[]; xp: number; today: string; now: Date }
  | { type: 'reviewFinished'; mastered: readonly string[]; xp: number; today: string; now: Date }
  /** answered records one graded answer: its tags are tallied and, when wrong, it goes into the mistake book. */
  | { type: 'answered'; key: string; correct: boolean; today: string }
  | { type: 'localeChanged'; locale: Locale }
  | { type: 'lineChanged'; line: LineId }
  | { type: 'startChosen' }
  /** levelChosen starts a learner at the level they say they have, skipping the units before it untested. */
  | { type: 'levelChosen'; units: readonly string[] }
  | { type: 'testPassed'; units: readonly string[]; known: readonly WordId[]; now: Date }
  /**
   * levelReopened clears where a new learner starts when they step back from the first run's
   * line map to answer the level question again, so a lower answer is not stacked on a higher one.
   */
  | { type: 'levelReopened' }
  | { type: 'goalsChosen'; goals: readonly LineId[]; line: LineId }
  | { type: 'shared' }
  /** referralHidden lets an invited learner keep their progress out of their inviter's list of friends. */
  | { type: 'referralHidden'; hidden: boolean }
  /** friendsCounted records how many friends have joined through the learner's link, awarding the friend badges. */
  | { type: 'friendsCounted'; count: number; now: Date }
  | { type: 'examFinished'; paperId: string; attempt: ExamAttempt }
  | { type: 'talkWaitlistJoined' }
  /** scholarshipChecked keeps the self-check just finished, replacing any earlier one. */
  | { type: 'scholarshipChecked'; result: CheckResult }
  /** replacedForTesting swaps in progress built by the hidden testing tools on Me (a preset, or a day moved on). */
  | { type: 'replacedForTesting'; progress: Progress };

const STORAGE_KEY = 'hanyu.progress.v1';

const NO_FEATS: Feats = { badges: [], bestStreak: 0, perfect: 0, lessonMs: {}, friends: 0 };

const INITIAL: Progress = {
  locale: Locale.En,
  line: LineId.Hsk,
  goals: [],
  xp: 0,
  completed: [],
  skipped: [],
  placed: false,
  tested: false,
  streak: { days: 0, lastDay: null },
  mistakes: {},
  deck: {},
  feats: NO_FEATS,
  exams: {},
  tallies: {},
  referral: null,
  talkWaitlist: false,
  scholarshipCheck: null,
};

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

/** firstTallyDay is the oldest day still inside the weak-spot window ending today. */
export function firstTallyDay(today: string): string {
  const d = new Date(`${today}T12:00:00`);
  d.setDate(d.getDate() - (TALLY_DAYS - 1));
  return localDay(d);
}

/** recentTallies drops days that have left the weak-spot window. */
const recentTallies = (tallies: Tallies, today: string): Tallies => {
  const first = firstTallyDay(today);
  return Object.fromEntries(Object.entries(tallies).filter(([day]) => day >= first));
};

/** tallyAnswer adds one answer to every tag of a question, on today's row. */
function tallyAnswer(tallies: Tallies, tags: readonly Tag[], correct: boolean, today: string): Tallies {
  if (tags.length === 0) return tallies;
  const day = { ...tallies[today] };
  for (const tag of tags) {
    const was = day[tag] ?? { right: 0, wrong: 0 };
    day[tag] = correct ? { ...was, right: was.right + 1 } : { ...was, wrong: was.wrong + 1 };
  }
  return { ...recentTallies(tallies, today), [today]: day };
}

/** progressReducer applies one action to saved progress; finishing any session also awards newly earned badges. */
export function progressReducer(state: Progress, action: ProgressAction): Progress {
  const next = applyAction(state, action);
  return 'now' in action ? awardBadges(next, action.now) : next;
}

function applyAction(state: Progress, action: ProgressAction): Progress {
  switch (action.type) {
    case 'localeChanged':
      return { ...state, locale: action.locale };
    case 'replacedForTesting':
      return action.progress;
    case 'lineChanged':
      return { ...state, line: action.line };
    case 'startChosen':
      return { ...state, placed: true };
    case 'talkWaitlistJoined':
      return { ...state, talkWaitlist: true };
    case 'scholarshipChecked':
      return { ...state, scholarshipCheck: action.result };
    case 'levelReopened':
      return { ...state, placed: false, tested: false, skipped: [] };
    case 'levelChosen':
      return { ...state, placed: true, skipped: [...new Set([...state.skipped, ...action.units])] };
    case 'testPassed':
      return {
        ...state,
        placed: true,
        tested: true,
        skipped: [...new Set([...state.skipped, ...action.units])],
        deck: addKnownWords(state.deck, action.known, action.now),
      };
    case 'goalsChosen':
      return { ...state, goals: action.goals, line: action.line };
    case 'shared':
      return state.feats.badges.includes(FIRST_SHARE) ? state : { ...state, feats: { ...state.feats, badges: [...state.feats.badges, FIRST_SHARE] } };
    case 'referralHidden':
      return state.referral ? { ...state, referral: { ...state.referral, hidden: action.hidden } } : state;
    case 'friendsCounted':
      return action.count > state.feats.friends ? { ...state, feats: { ...state.feats, friends: action.count } } : state;
    case 'examFinished': {
      const attempts = [...(state.exams[action.paperId] ?? []), action.attempt].slice(-EXAM_HISTORY);
      return { ...state, exams: { ...state.exams, [action.paperId]: attempts } };
    }
    case 'answered': {
      const tallies = tallyAnswer(state.tallies, tagsOf(action.key), action.correct, action.today);
      if (action.correct) return { ...state, tallies };
      const count = (state.mistakes[action.key]?.count ?? 0) + 1;
      return { ...state, tallies, mistakes: { ...state.mistakes, [action.key]: { count, lastDay: action.today } } };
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
      const { feats } = state;
      return {
        ...state,
        xp: state.xp + action.xp,
        completed,
        deck: addWords(state.deck, action.teaches, action.now),
        streak: nextStreak(state.streak, action.today),
        feats: {
          ...feats,
          perfect: feats.perfect + (action.perfect ? 1 : 0),
          lessonMs: { [action.lessonId]: action.ms, ...feats.lessonMs },
        },
      };
    }
  }
}

const isLocale = (v: unknown): v is Locale => v === Locale.En || v === Locale.Id;

const isLine = (v: unknown): v is LineId => Object.values(LineId).some((l) => l === v);

const numberOr = (v: unknown, fallback: number): number => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);

/**
 * parseFeats reads stored achievement records. Progress saved before badges
 * existed gets the count badges it already qualifies for, quietly, so the
 * first lesson after an update is not buried under old celebrations.
 */
function parseFeats(raw: unknown, p: Progress): Progress {
  if (!raw || typeof raw !== 'object') return awardBadges({ ...p, feats: { ...NO_FEATS, bestStreak: p.streak.days } }, null);
  const data: Partial<Record<keyof Feats, unknown>> = raw;
  const lessonMs =
    data.lessonMs && typeof data.lessonMs === 'object'
      ? Object.fromEntries(Object.entries(data.lessonMs).filter((e): e is [string, number] => typeof e[1] === 'number'))
      : {};
  const feats: Feats = {
    badges: Array.isArray(data.badges) ? data.badges.filter((b): b is string => typeof b === 'string') : [],
    bestStreak: numberOr(data.bestStreak, p.streak.days),
    perfect: numberOr(data.perfect, 0),
    lessonMs,
    friends: numberOr(data.friends, 0),
  };
  return { ...p, feats };
}

const isAttempt = (v: unknown): v is ExamAttempt => {
  if (!v || typeof v !== 'object') return false;
  const a: Partial<Record<keyof ExamAttempt, unknown>> = v;
  return typeof a.at === 'string' && typeof a.total === 'number' && typeof a.max === 'number' && Array.isArray(a.points);
};

/** parseExams reads stored mock-exam attempts, dropping malformed ones. */
function parseExams(raw: unknown): Progress['exams'] {
  if (!raw || typeof raw !== 'object') return {};
  return Object.fromEntries(
    Object.entries(raw).flatMap(([id, list]) => (Array.isArray(list) ? [[id, list.filter(isAttempt)]] : [])),
  );
}

const isCount = (v: unknown): v is number => typeof v === 'number' && Number.isInteger(v) && v >= 0;

/** parseTallies reads stored answer counts, dropping malformed days, tags and counts. */
function parseTallies(raw: unknown): Tallies {
  if (!raw || typeof raw !== 'object') return {};
  return Object.fromEntries(
    Object.entries(raw).flatMap(([day, tags]) => {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || !tags || typeof tags !== 'object') return [];
      const counts = Object.entries(tags).flatMap(([tag, c]): [Tag, TagTally][] => {
        if (!isTag(tag) || !c || typeof c !== 'object') return [];
        const { right, wrong }: Partial<Record<keyof TagTally, unknown>> = c;
        return isCount(right) && isCount(wrong) ? [[tag, { right, wrong }]] : [];
      });
      return [[day, Object.fromEntries(counts)]];
    }),
  );
}

/** INVITE_CODE is the shape of an invite code: the first ten letters and digits of the inviter's account id. */
export const INVITE_CODE = /^[A-Za-z0-9]{10}$/;

/** parseReferral reads who invited the learner, dropping anything that is not a valid invite code. */
function parseReferral(raw: unknown): Referral | null {
  if (!raw || typeof raw !== 'object') return null;
  const data: Partial<Record<keyof Referral, unknown>> = raw;
  if (typeof data.code !== 'string' || !INVITE_CODE.test(data.code)) return null;
  return { code: data.code, hidden: data.hidden === true };
}

/** parseCheck keeps a stored self-check only when it has a time and answers that are all strings. */
function parseCheck(raw: unknown): CheckResult | null {
  if (!raw || typeof raw !== 'object') return null;
  const { answers, at } = raw as { answers?: unknown; at?: unknown };
  if (typeof at !== 'string' || !answers || typeof answers !== 'object') return null;
  const kept = Object.fromEntries(Object.entries(answers).filter(([k, v]) => isQuestionId(k) && typeof v === 'string'));
  return { answers: kept, at };
}

/** parseProgress reads stored progress JSON, dropping anything malformed; it is shared by device and cloud storage. */
export function parseProgress(raw: string | null): Progress {
  if (!raw) return INITIAL;
  try {
    const data: Partial<Progress> = JSON.parse(raw);
    const base: Progress = {
      locale: isLocale(data.locale) ? data.locale : INITIAL.locale,
      line: isLine(data.line) ? data.line : INITIAL.line,
      goals: Array.isArray(data.goals) ? data.goals.filter(isLine) : [],
      xp: typeof data.xp === 'number' ? data.xp : 0,
      completed: Array.isArray(data.completed) ? data.completed.filter((c) => typeof c === 'string') : [],
      skipped: Array.isArray(data.skipped) ? data.skipped.filter((c) => typeof c === 'string') : [],
      // Learners from before placement existed have already chosen their start by studying.
      placed: data.placed === true || (Array.isArray(data.completed) && data.completed.length > 0),
      // Before levels could be chosen untested, every skipped unit came from a passed test.
      tested: typeof data.tested === 'boolean' ? data.tested : Array.isArray(data.skipped) && data.skipped.length > 0,
      streak: data.streak ?? INITIAL.streak,
      mistakes: data.mistakes && typeof data.mistakes === 'object' ? data.mistakes : {},
      deck: data.deck && typeof data.deck === 'object' ? data.deck : {},
      feats: NO_FEATS,
      exams: parseExams(data.exams),
      tallies: parseTallies(data.tallies),
      referral: parseReferral(data.referral),
      talkWaitlist: data.talkWaitlist === true,
      scholarshipCheck: parseCheck(data.scholarshipCheck),
    };
    return parseFeats(data.feats, base);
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
    return awardBadges(withDeckForCompleted(parseProgress(await AsyncStorage.getItem(STORAGE_KEY))), null);
  } catch {
    return INITIAL;
  }
}

/** saveProgress stores progress; failures are ignored because progress is a convenience in the prototype. */
export function saveProgress(p: Progress): void {
  AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(p)).catch(() => undefined);
}

/** freshProgress is a blank start that keeps the learner's interface language, used after signing out; the welcome question is not asked again. */
export const freshProgress = (locale: Locale): Progress => ({ ...INITIAL, locale, placed: true });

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

  const feats: Feats = {
    badges: [...new Set([...cloud.feats.badges, ...device.feats.badges])],
    bestStreak: Math.max(device.feats.bestStreak, cloud.feats.bestStreak, streak.days),
    perfect: Math.max(device.feats.perfect, cloud.feats.perfect),
    lessonMs: { ...cloud.feats.lessonMs, ...device.feats.lessonMs },
    friends: Math.max(device.feats.friends, cloud.feats.friends),
  };

  const exams: Record<string, readonly ExamAttempt[]> = { ...cloud.exams };
  for (const [id, mine] of Object.entries(device.exams)) {
    const seen = new Map([...(exams[id] ?? []), ...mine].map((a) => [a.at, a]));
    exams[id] = [...seen.values()].sort((a, b) => a.at.localeCompare(b.at)).slice(-EXAM_HISTORY);
  }

  // Each device counts its own answers; both sync the same days back and forth, so take the larger count, not the sum.
  const tallies: Record<string, Partial<Record<Tag, TagTally>>> = { ...cloud.tallies };
  for (const [day, tags] of Object.entries(device.tallies)) {
    const merged = { ...tallies[day] };
    for (const [tag, mine] of Object.entries(tags)) {
      if (!mine || !isTag(tag)) continue;
      const other = merged[tag];
      merged[tag] = other ? { right: Math.max(mine.right, other.right), wrong: Math.max(mine.wrong, other.wrong) } : mine;
    }
    tallies[day] = merged;
  }

  return {
    locale: device.locale,
    line: device.line,
    goals: device.goals.length > 0 ? device.goals : cloud.goals,
    xp: Math.max(device.xp, cloud.xp),
    completed: [...new Set([...cloud.completed, ...device.completed])],
    skipped: [...new Set([...cloud.skipped, ...device.skipped])],
    placed: device.placed || cloud.placed,
    tested: device.tested || cloud.tested,
    streak,
    mistakes,
    deck,
    feats,
    exams,
    tallies,
    referral: device.referral ?? cloud.referral,
    talkWaitlist: device.talkWaitlist || cloud.talkWaitlist,
    // The later self-check wins, whichever side took it.
    scholarshipCheck:
      device.scholarshipCheck && cloud.scholarshipCheck
        ? device.scholarshipCheck.at >= cloud.scholarshipCheck.at
          ? device.scholarshipCheck
          : cloud.scholarshipCheck
        : (device.scholarshipCheck ?? cloud.scholarshipCheck),
  };
}
