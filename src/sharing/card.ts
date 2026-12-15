import { COURSE, unitNumber } from '../content/course';
import { sentencePinyin, sentenceText } from '../content/sentence';
import { ExerciseKind, type Gloss, type HskLevel, type Locale, type Sentence, type Unit } from '../content/types';
import { SHARE_URL } from '../share.shared';
import { LEVEL_UNITS, levelUnits, unitStudyMs, unitWords } from '../state/achievements';
import { unitPassed } from '../state/course';
import { INVITE_CODE, type Progress } from '../state/progress';
import { LEVEL_GOALS, UNIT_GOALS } from './goals';

/** ShareKind names each moment a learner can share; it is also the path of its link (/s/<kind>/). */
export const ShareKind = { Unit: 'unit', Level: 'hsk', Streak: 'streak', Invite: 'invite' } as const;
export type ShareKind = (typeof ShareKind)[keyof typeof ShareKind];

/** CardFormat is the shape of a card image: tall for stories and status updates, square for chats and feeds. */
export const CardFormat = { Story: 'story', Square: 'square' } as const;
export type CardFormat = (typeof CardFormat)[keyof typeof CardFormat];

/**
 * CardStyle is the look of a card. Proof leads with what the learner can now do,
 * with their own sentence as evidence; Route draws the path they walked and where
 * it leads. Both stay available, so each learner shares the one that suits them.
 */
export const CardStyle = { Proof: 'proof', Route: 'route' } as const;
export type CardStyle = (typeof CardStyle)[keyof typeof CardStyle];

/** defaultStyle is the style a card opens in: a unit shows the skill it gave, a level or streak the road behind it. */
export const defaultStyle = (card: ShareCard): CardStyle => (card.kind === ShareKind.Unit ? CardStyle.Proof : CardStyle.Route);

/** CARD_SIZE is each format's image size in pixels. */
export const CARD_SIZE: Record<CardFormat, { w: number; h: number }> = {
  story: { w: 1080, h: 1920 },
  square: { w: 1080, h: 1080 },
};

/** CardLine is one sentence a card shows in big type: Chinese with its pinyin and translation. */
export type CardLine = { zh: string; pinyin: string; gloss: Record<Locale, string> };

/** CardStat is one small number under the sentence, such as "38 words". */
export type CardStat = { value: number; label: StatLabel };

/** StatLabel names the unit of a card stat, translated when the card is drawn. */
export const StatLabel = { Words: 'words', Minutes: 'minutes', Lessons: 'lessons', Units: 'units', Xp: 'xp' } as const;
export type StatLabel = (typeof StatLabel)[keyof typeof StatLabel];

/**
 * ShareCard is everything one card image and its link need. Each kind carries
 * only its own facts; the drawing code turns them into the picture.
 */
export type ShareCard =
  | {
      kind: typeof ShareKind.Unit;
      unit: Unit;
      number: number;
      of: number;
      line: CardLine;
      goal: Gloss;
      /** fromZero is true when the learner tested out of nothing, so "I started from zero" is honest. */
      fromZero: boolean;
      stats: readonly CardStat[];
    }
  | {
      kind: typeof ShareKind.Level;
      level: HskLevel;
      stats: readonly CardStat[];
      next: HskLevel | null;
      goals: readonly Gloss[];
      /** byTest marks a level reached through a placement or jump test rather than lesson by lesson. */
      byTest: boolean;
      /** minutes is the lesson time the whole road to this level took, or 0 when part of it was skipped. */
      minutes: number;
    }
  | { kind: typeof ShareKind.Streak; days: number; stats: readonly CardStat[]; goal: Gloss | null; units: number }
  | {
      kind: typeof ShareKind.Invite;
      /** done is up to three HSK units finished just before the current one, drawn as the stops behind the learner. */
      done: readonly Unit[];
      /** current is the HSK unit the learner is on, or null once the whole course is finished. */
      current: Unit | null;
    };

/**
 * ZH holds the fixed Chinese a card prints, split into syllabus words so
 * check:share can prove each line stays inside the level it is shown at.
 * The slogan is the product's name line, treated like a logo.
 */
export const ZH = {
  slogan: ['你', '的', '路', '，', '你', '来', '走', '。'],
  /** cardSlogan is the slogan in the learner's own voice: on a card they share, they are the one speaking. */
  cardSlogan: ['我', '的', '路', '，', '我', '来', '走', '。'],
  canSay: ['我', '会', '说'],
  levelOne: ['的', '课', '，', '我', '都', '学', '了', '！'],
  levelDone: ['，', '我', '学', '完', '了', '！'],
  streak: ['我', '学', '中文'],
  streakEnd: ['天', '了', '。'],
  myLevel: ['我', '的', '汉语', '：'],
} as const;

/** ZH_LEVEL is the HSK level each fixed line must stay within (the lowest card it can appear on). */
export const ZH_LEVEL: Record<Exclude<keyof typeof ZH, 'slogan' | 'cardSlogan'>, HskLevel> = {
  canSay: 1,
  levelOne: 1,
  levelDone: 2,
  streak: 1,
  streakEnd: 1,
  myLevel: 1,
};

/** zh joins a fixed line's words back into text. */
export const zh = (words: readonly string[]): string => words.join('');

/** MAX_LINE is the longest sentence, in characters, that still fits a card; IDEAL_LINE is what fits on one big line. */
const MAX_LINE = 12;
const IDEAL_LINE = 9;

/**
 * unitLine picks the sentence a unit card shows: one the learner said aloud
 * in that unit if there is one, otherwise one they built. It comes from the
 * unit's own exercises, so it never uses a word above the unit's level.
 */
export function unitLine(unit: Unit): CardLine | null {
  const exercises = unit.lessons.flatMap((l) => l.exercises);
  const spoken = exercises.flatMap((e) => (e.kind === ExerciseKind.Speak ? [e.sentence] : []));
  const built = exercises.flatMap((e) => (e.kind === ExerciseKind.Build ? [e.sentence] : []));
  const within = (max: number) => (s: Sentence) => sentenceText(s).length >= 4 && sentenceText(s).length <= max;
  const late = [...spoken].reverse().concat([...built].reverse());
  const pick = late.find(within(IDEAL_LINE)) ?? late.find(within(MAX_LINE));
  if (!pick) return null;
  return { zh: sentenceText(pick), pinyin: sentencePinyin(pick), gloss: pick.gloss };
}

/** unitCard builds the card for a finished HSK unit, or null for units with no number or no fitting sentence. */
export function unitCard(unit: Unit, p: Progress): ShareCard | null {
  const number = unitNumber(unit);
  const line = unitLine(unit);
  if (number === undefined || !line) return null;
  const minutes = Math.round(unitStudyMs(p, unit) / 60_000);
  const goal = UNIT_GOALS[unit.id];
  if (!goal) return null;
  return {
    kind: ShareKind.Unit,
    unit,
    number,
    of: LEVEL_UNITS[unit.level] ?? levelUnits(unit.level).length,
    line,
    goal,
    fromZero: p.skipped.length === 0,
    stats: [
      { value: unitWords(unit), label: StatLabel.Words },
      { value: unit.lessons.length, label: StatLabel.Lessons },
      ...(minutes > 0 ? [{ value: minutes, label: StatLabel.Minutes }] : []),
    ],
  };
}

/** levelCard builds the certificate card for a finished HSK level. */
export function levelCard(level: HskLevel, p: Progress, byTest = false): ShareCard {
  const units = levelUnits(level);
  const minutes = Math.round(units.reduce((sum, u) => sum + unitStudyMs(p, u), 0) / 60_000);
  const road = COURSE.filter((u) => u.level <= level);
  const roadMinutes = Math.round(road.reduce((sum, u) => sum + unitStudyMs(p, u), 0) / 60_000);
  const next = levelUnits(level + 1).length > 0 ? ((level + 1) as HskLevel) : null;
  return {
    kind: ShareKind.Level,
    level,
    next,
    goals: LEVEL_GOALS[level] ?? [],
    byTest,
    minutes: p.skipped.length === 0 && !byTest ? roadMinutes : 0,
    stats: [
      { value: units.reduce((sum, u) => sum + unitWords(u), 0), label: StatLabel.Words },
      { value: units.length, label: StatLabel.Units },
      ...(minutes > 0 ? [{ value: minutes, label: StatLabel.Minutes }] : []),
    ],
  };
}

/** STREAK_MILESTONES are the streak lengths worth a card; other days get a plain Continue. */
export const STREAK_MILESTONES: readonly number[] = [7, 30, 100, 365];

/** streakCard builds the card for a streak milestone. */
export function streakCard(days: number, p: Progress): ShareCard {
  const done = COURSE.filter((u) => u.lessons.every((l) => p.completed.includes(l.id)));
  const last = done.at(-1);
  return {
    kind: ShareKind.Streak,
    days,
    goal: last ? (UNIT_GOALS[last.id] ?? null) : null,
    units: done.length,
    stats: [
      { value: Object.keys(p.deck).length, label: StatLabel.Words },
      { value: p.xp, label: StatLabel.Xp },
    ],
  };
}

/** inviteCard builds the card for inviting friends: where the learner is on the HSK line and the stops just behind. */
export function inviteCard(p: Progress): ShareCard {
  const index = COURSE.findIndex((u) => !unitPassed(p, u));
  const current = index < 0 ? null : COURSE[index];
  const behind = index < 0 ? COURSE : COURSE.slice(0, index);
  const done = behind.filter((u) => u.level === (current?.level ?? u.level)).slice(-3);
  return { kind: ShareKind.Invite, done, current };
}

/** cardLevel is the HSK level whose words a card may use: its unit's or level's, or HSK 1 for a streak. */
export function cardLevel(card: ShareCard): HskLevel {
  if (card.kind === ShareKind.Unit) return card.unit.level;
  if (card.kind === ShareKind.Level) return card.level;
  return 1;
}

/**
 * shareLink is the address a card points friends to. Each kind has its own
 * path, so the free site analytics show which moments bring people in, and its
 * own preview picture. The name rides along only when the learner added it.
 */
export function shareLink(card: ShareCard | null, name: string, ref: string | null = null): string {
  const query = new URLSearchParams();
  if (ref && INVITE_CODE.test(ref)) query.set('r', ref);
  if (card?.kind === ShareKind.Unit) query.set('u', card.unit.id);
  if (card?.kind === ShareKind.Level) query.set('l', String(card.level));
  if (card?.kind === ShareKind.Streak) query.set('d', String(card.days));
  const trimmed = name.trim().slice(0, MAX_NAME);
  if (trimmed) query.set('n', trimmed);
  const search = query.toString();
  return `${SHARE_URL}/s/${card?.kind ?? ShareKind.Invite}/${search ? `?${search}` : ''}`;
}

/** MAX_NAME keeps a nickname short enough for the card and the link. */
export const MAX_NAME = 24;

/**
 * Invite is what a shared link tells the friend who opens it: which moment
 * was shared and, if given, who shared it. Unknown or tampered values fall
 * back to a plain invitation rather than an error.
 */
export type Invite = (
  | { kind: typeof ShareKind.Unit; unit: Unit; name: string }
  | { kind: typeof ShareKind.Level; level: HskLevel; name: string }
  | { kind: typeof ShareKind.Streak; days: number; name: string }
  | { kind: typeof ShareKind.Invite; name: string }
) & {
  /** ref is the inviter's code when a signed-in learner shared the link, so the friend can be counted once they learn. */
  ref: string | null;
};

/** parseInvite reads an invite from a landing URL's query (?s=unit&u=hsk1-u6&n=Rina), or null when there is none. */
export function parseInvite(search: string): Invite | null {
  const q = new URLSearchParams(search);
  const kind = q.get('s');
  if (!kind) return null;
  const name = (q.get('n') ?? '').trim().slice(0, MAX_NAME);
  const unit = COURSE.find((u) => u.id === q.get('u'));
  const level = Number(q.get('l'));
  const days = Number(q.get('d'));
  const r = q.get('r') ?? '';
  const ref = INVITE_CODE.test(r) ? r : null;
  if (kind === ShareKind.Unit && unit) return { kind, unit, name, ref };
  if (kind === ShareKind.Level && levelUnits(level).length > 0) return { kind, level: level as HskLevel, name, ref };
  if (kind === ShareKind.Streak && Number.isInteger(days) && days > 0 && days < 10_000) return { kind, days, name, ref };
  return { kind: ShareKind.Invite, name, ref };
}
