import { COURSE } from '../content/course';
import type { Gloss, HskLevel, Unit } from '../content/types';
import { getWord } from '../content/words';
import { levelPassed } from './course';
import type { Progress } from './progress';

/**
 * BadgeTone is a badge's rank colour: jade for first steps, sky for habits,
 * gold for big milestones and plum for playful one-offs.
 */
export const BadgeTone = { Jade: 'jade', Sky: 'sky', Gold: 'gold', Plum: 'plum' } as const;
export type BadgeTone = (typeof BadgeTone)[keyof typeof BadgeTone];

/**
 * BadgeRule says how a badge is earned: by a running count reaching a target,
 * by finishing a session at a special moment (early morning, late night), or
 * by doing something once that progress does not otherwise record (sharing).
 */
type BadgeRule =
  | { kind: 'count'; measure: (p: Progress) => number; target: number }
  | { kind: 'moment'; when: (now: Date) => boolean }
  | { kind: 'event' };

/** Badge is one collectible achievement, drawn as a medallion stamped with a hanzi. */
export type Badge = { id: string; glyph: string; tone: BadgeTone; title: Gloss; detail: Gloss; rule: BadgeRule };

const lessonsDone = (p: Progress) => p.completed.length;
const wordsLearned = (p: Progress) => Object.keys(p.deck).length;
const bestStreak = (p: Progress) => Math.max(p.feats.bestStreak, p.streak.days);
const unitsDone = (p: Progress) => COURSE.filter((u) => unitComplete(p, u)).length;

/** FIRST_SHARE is the badge for sharing a card for the first time; the share action awards it directly. */
export const FIRST_SHARE = 'first-share';

const count = (measure: (p: Progress) => number, target: number): BadgeRule => ({ kind: 'count', measure, target });

/** BADGES is every achievement in display order: grouped by theme, easiest first. */
export const BADGES: readonly Badge[] = [
  {
    id: 'first-lesson',
    glyph: '始',
    tone: BadgeTone.Jade,
    title: { en: 'First step', id: 'Langkah pertama' },
    detail: { en: 'Finish your first lesson', id: 'Selesaikan pelajaran pertamamu' },
    rule: count(lessonsDone, 1),
  },
  {
    id: 'first-unit',
    glyph: '关',
    tone: BadgeTone.Jade,
    title: { en: 'Unit cleared', id: 'Unit tuntas' },
    detail: { en: 'Finish a whole unit', id: 'Selesaikan satu unit penuh' },
    rule: count(unitsDone, 1),
  },
  {
    id: 'units-5',
    glyph: '关',
    tone: BadgeTone.Sky,
    title: { en: 'Explorer', id: 'Penjelajah' },
    detail: { en: 'Finish 5 units', id: 'Selesaikan 5 unit' },
    rule: count(unitsDone, 5),
  },
  {
    id: 'units-15',
    glyph: '关',
    tone: BadgeTone.Gold,
    title: { en: 'Trailblazer', id: 'Perintis' },
    detail: { en: 'Finish 15 units', id: 'Selesaikan 15 unit' },
    rule: count(unitsDone, 15),
  },
  {
    id: 'leap',
    glyph: '跃',
    tone: BadgeTone.Gold,
    title: { en: 'Leap ahead', id: 'Lompatan maju' },
    detail: { en: 'Pass a placement or jump test', id: 'Lulus tes penempatan atau tes lompat' },
    rule: count((p) => (p.tested ? 1 : 0), 1),
  },
  {
    id: 'streak-3',
    glyph: '火',
    tone: BadgeTone.Jade,
    title: { en: 'Warming up', id: 'Pemanasan' },
    detail: { en: 'Study 3 days in a row', id: 'Belajar 3 hari berturut-turut' },
    rule: count(bestStreak, 3),
  },
  {
    id: 'streak-7',
    glyph: '火',
    tone: BadgeTone.Sky,
    title: { en: 'Week on fire', id: 'Seminggu membara' },
    detail: { en: 'Study 7 days in a row', id: 'Belajar 7 hari berturut-turut' },
    rule: count(bestStreak, 7),
  },
  {
    id: 'streak-30',
    glyph: '火',
    tone: BadgeTone.Gold,
    title: { en: 'Unstoppable', id: 'Tak terbendung' },
    detail: { en: 'Study 30 days in a row', id: 'Belajar 30 hari berturut-turut' },
    rule: count(bestStreak, 30),
  },
  {
    id: 'words-50',
    glyph: '字',
    tone: BadgeTone.Jade,
    title: { en: 'Word collector', id: 'Pengumpul kata' },
    detail: { en: 'Learn 50 words', id: 'Pelajari 50 kata' },
    rule: count(wordsLearned, 50),
  },
  {
    id: 'words-100',
    glyph: '字',
    tone: BadgeTone.Sky,
    title: { en: '100 words!', id: '100 kata!' },
    detail: { en: 'Learn 100 words', id: 'Pelajari 100 kata' },
    rule: count(wordsLearned, 100),
  },
  {
    id: 'words-300',
    glyph: '字',
    tone: BadgeTone.Gold,
    title: { en: 'Word master', id: 'Ahli kata' },
    detail: { en: 'Learn 300 words', id: 'Pelajari 300 kata' },
    rule: count(wordsLearned, 300),
  },
  {
    id: 'words-1000',
    glyph: '字',
    tone: BadgeTone.Plum,
    title: { en: 'Walking dictionary', id: 'Kamus berjalan' },
    detail: { en: 'Learn 1,000 words', id: 'Pelajari 1.000 kata' },
    rule: count(wordsLearned, 1000),
  },
  {
    id: 'perfect-1',
    glyph: '满',
    tone: BadgeTone.Jade,
    title: { en: 'Flawless', id: 'Tanpa cela' },
    detail: { en: 'Finish a lesson with no mistakes', id: 'Selesaikan pelajaran tanpa kesalahan' },
    rule: count((p) => p.feats.perfect, 1),
  },
  {
    id: 'perfect-10',
    glyph: '满',
    tone: BadgeTone.Gold,
    title: { en: 'Sharpshooter', id: 'Penembak jitu' },
    detail: { en: '10 lessons with no mistakes', id: '10 pelajaran tanpa kesalahan' },
    rule: count((p) => p.feats.perfect, 10),
  },
  {
    id: 'xp-500',
    glyph: '学',
    tone: BadgeTone.Sky,
    title: { en: 'Hard worker', id: 'Pekerja keras' },
    detail: { en: 'Earn 500 XP', id: 'Kumpulkan 500 XP' },
    rule: count((p) => p.xp, 500),
  },
  {
    id: 'xp-2000',
    glyph: '学',
    tone: BadgeTone.Gold,
    title: { en: 'Scholar', id: 'Cendekiawan' },
    detail: { en: 'Earn 2,000 XP', id: 'Kumpulkan 2.000 XP' },
    rule: count((p) => p.xp, 2000),
  },
  {
    id: FIRST_SHARE,
    glyph: '引',
    tone: BadgeTone.Plum,
    title: { en: 'Guide', id: 'Penunjuk jalan' },
    detail: { en: 'Share your progress with a friend', id: 'Bagikan pencapaianmu ke teman' },
    rule: { kind: 'event' },
  },
  {
    id: 'friends-1',
    glyph: '伴',
    tone: BadgeTone.Plum,
    title: { en: 'Study buddy', id: 'Teman belajar' },
    detail: { en: 'A friend starts learning with your link', id: 'Seorang teman mulai belajar lewat link-mu' },
    rule: count((p) => p.feats.friends, 1),
  },
  {
    id: 'friends-3',
    glyph: '友',
    tone: BadgeTone.Plum,
    title: { en: 'Study circle', id: 'Lingkar belajar' },
    detail: { en: '3 friends start learning with your link', id: '3 teman mulai belajar lewat link-mu' },
    rule: count((p) => p.feats.friends, 3),
  },
  {
    id: 'friends-10',
    glyph: '众',
    tone: BadgeTone.Plum,
    title: { en: 'Trailblazer', id: 'Perintis' },
    detail: { en: '10 friends start learning with your link', id: '10 teman mulai belajar lewat link-mu' },
    rule: count((p) => p.feats.friends, 10),
  },
  {
    id: 'early-bird',
    glyph: '早',
    tone: BadgeTone.Plum,
    title: { en: 'Early bird', id: 'Burung pagi' },
    detail: { en: 'Study before 7 am', id: 'Belajar sebelum jam 7 pagi' },
    rule: { kind: 'moment', when: (now) => now.getHours() >= 4 && now.getHours() < 7 },
  },
  {
    id: 'night-owl',
    glyph: '夜',
    tone: BadgeTone.Plum,
    title: { en: 'Night owl', id: 'Burung hantu' },
    detail: { en: 'Study after 10 pm', id: 'Belajar setelah jam 10 malam' },
    rule: { kind: 'moment', when: (now) => now.getHours() >= 22 || now.getHours() < 4 },
  },
];

/** badgeById finds a badge definition; ids stored by older versions that no longer exist return undefined. */
export const badgeById = (id: string): Badge | undefined => BADGES.find((b) => b.id === id);

/** badgeProgress reports how far a count badge has come, for the progress bar under a locked badge. */
export function badgeProgress(p: Progress, badge: Badge): { value: number; target: number } | null {
  if (badge.rule.kind !== 'count') return null;
  return { value: Math.min(badge.rule.measure(p), badge.rule.target), target: badge.rule.target };
}

/**
 * awardBadges adds every badge the learner now qualifies for to their saved
 * collection. Badges stay once earned, so a broken streak keeps its trophies.
 * Pass now only when a session has just ended, so moment badges are judged then.
 */
export function awardBadges(p: Progress, now: Date | null): Progress {
  const qualifies = (b: Badge) => {
    if (b.rule.kind === 'count') return b.rule.measure(p) >= b.rule.target;
    if (b.rule.kind === 'moment') return now !== null && b.rule.when(now);
    return false;
  };
  const fresh = BADGES.filter((b) => !p.feats.badges.includes(b.id) && qualifies(b)).map((b) => b.id);
  const best = bestStreak(p);
  if (fresh.length === 0 && best === p.feats.bestStreak) return p;
  return { ...p, feats: { ...p.feats, badges: [...p.feats.badges, ...fresh], bestStreak: best } };
}

/** unitComplete reports whether every lesson of a unit, its review lesson included, is finished. */
export const unitComplete = (p: Progress, unit: Unit): boolean => unit.lessons.every((l) => p.completed.includes(l.id));

/** unitWords counts the words a unit teaches, leaving out proper nouns as the review deck does. */
export const unitWords = (unit: Unit): number =>
  unit.lessons.flatMap((l) => l.teaches).filter((w) => !getWord(w).proper).length;

/** unitStudyMs adds up how long the learner took over each lesson of a unit the first time through. */
export const unitStudyMs = (p: Progress, unit: Unit): number =>
  unit.lessons.reduce((sum, l) => sum + (p.feats.lessonMs[l.id] ?? 0), 0);

/**
 * LEVEL_UNITS is how many units each HSK level has in the syllabus plan, so a
 * level only counts as finished once all of its planned units exist and are done.
 */
export const LEVEL_UNITS: Partial<Record<HskLevel, number>> = { 1: 15, 2: 13, 3: 21, 4: 40, 5: 40, 6: 45 };

/** levelUnits lists the units of one HSK level that are on the path today. */
export const levelUnits = (level: number): Unit[] => COURSE.filter((u) => u.level === level);

/** levelComplete reports whether the learner has finished every planned unit of an HSK level. */
export function levelComplete(p: Progress, level: HskLevel): boolean {
  const units = levelUnits(level);
  const planned = LEVEL_UNITS[level] ?? Number.POSITIVE_INFINITY;
  return units.length >= planned && units.every((u) => unitComplete(p, u));
}

/** LearnerLevel is where total XP puts the learner on the level ladder, and how far into the next level. */
export type LearnerLevel = { level: number; into: number; span: number };

/** learnerLevel turns XP into a level: each level needs 50 XP more than the one before (50, 100, 150 …). */
export function learnerLevel(xp: number): LearnerLevel {
  let level = 1;
  let floor = 0;
  while (xp >= floor + level * 50) {
    floor += level * 50;
    level += 1;
  }
  return { level, into: xp - floor, span: level * 50 };
}

/**
 * Moment is one celebration to show after a session, in the order shown:
 * a finished unit, a finished HSK level, a new learner level, new badges,
 * then the day's streak.
 */
export type Moment =
  | { kind: 'unit'; unit: Unit }
  /** byTest marks a level the learner tested out of rather than studied through. */
  | { kind: 'hsk'; level: HskLevel; byTest: boolean }
  | { kind: 'levelUp'; level: number }
  | { kind: 'badges'; badges: readonly Badge[] }
  | { kind: 'streak'; days: number };

const HSK_LEVELS = [...new Set(COURSE.map((u) => u.level))];

/** momentsBetween lists what is worth celebrating in the change from one saved progress to the next. */
export function momentsBetween(before: Progress, after: Progress): Moment[] {
  const units = COURSE.filter((u) => unitComplete(after, u) && !unitComplete(before, u));
  const levels = HSK_LEVELS.filter((l) => levelComplete(after, l) && !levelComplete(before, l));
  const testedOut = HSK_LEVELS.filter((l) => levelPassed(after, l) && !levelPassed(before, l) && !levelComplete(after, l));
  const level = learnerLevel(after.xp).level;
  const badges = after.feats.badges.filter((id) => !before.feats.badges.includes(id)).flatMap((id) => badgeById(id) ?? []);
  return [
    ...units.map((unit): Moment => ({ kind: 'unit', unit })),
    ...levels.map((l): Moment => ({ kind: 'hsk', level: l, byTest: false })),
    ...testedOut.map((l): Moment => ({ kind: 'hsk', level: l, byTest: true })),
    ...(level > learnerLevel(before.xp).level ? [{ kind: 'levelUp', level } as const] : []),
    ...(badges.length > 0 ? [{ kind: 'badges', badges } as const] : []),
    ...(after.streak.lastDay !== before.streak.lastDay ? [{ kind: 'streak', days: after.streak.days } as const] : []),
  ];
}
