// Prints a mid-course progress (all HSK 1, part of HSK 2, one life unit) for the Words screenshots.
// With SKIPPED=1 it prints a learner who tested out of HSK 1 instead: half its words known, the rest to confirm.
import { createEmptyCard } from 'ts-fsrs';
import { COURSE } from '../src/content/course';
import { TRACK_UNITS } from '../src/content/lines';

const skipping = process.env.SKIPPED === '1';
const skipped = skipping ? COURSE.filter((u) => u.level === 1) : [];
const units = skipping ? COURSE.filter((u) => u.level === 2).slice(0, 2) : [...TRACK_UNITS.slice(0, 1), ...COURSE.filter((u) => u.level === 1), ...COURSE.filter((u) => u.level === 2).slice(0, 4)];
const lessons = units.flatMap((u) => u.lessons);
const now = Date.now();
const deck: Record<string, unknown> = {};
const known = skipped.flatMap((u) => u.lessons.flatMap((l) => l.teaches)).filter((_, i) => process.env.NONE_KNOWN !== '1' && i % 2 === 0);
[...known, ...lessons.flatMap((l) => l.teaches)].forEach((w, i) => {
  const c = createEmptyCard(new Date(now));
  deck[w] = { ...c, due: new Date(now + ((i % 7) - 1) * 86400000).toISOString(), last_review: new Date(now - 86400000).toISOString() };
});
console.log(JSON.stringify({
  locale: 'en', line: 'hsk', xp: 2400, completed: lessons.map((l) => l.id), streak: { days: 12, lastDay: null }, mistakes: {}, deck, skipped: skipped.map((u) => u.id), placed: true, goals: ['life'],
  feats: { badges: [], bestStreak: 12, perfect: 3, lessonMs: {} }, exams: {},
}));
