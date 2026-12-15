/**
 * check-weak exercises the weak-spot rules against the real course: answers are tallied per tag and kept for
 * 30 days, two devices' tallies merge without double counting, the weak-spot rule and its cap, and a round
 * draws only from passed lessons, mistakes first. Run with `npm run check:weak`.
 */
import assert from 'node:assert/strict';
import { COURSE } from '../src/content/course';
import { grammarPointsOf, taggedKeys, tagsOf } from '../src/content/grammarTags';
import { mergeProgress, parseProgress, progressReducer, type Progress } from '../src/state/progress';
import { roundResults, startWeakRound, weakSpots, WEAK_ROUND } from '../src/state/weakSpots';

const base: Progress = { ...parseProgress(null), placed: true };
const today = '2026-12-15';
const grammarKey = taggedKeys().find((k) => k.startsWith('hsk1-') && grammarPointsOf(k).length > 0);
assert.ok(grammarKey, 'some HSK 1 exercise carries a grammar tag');
const [gTag] = tagsOf(grammarKey);

// Answers tally every tag of the question; wrong ones also land in the mistake book.
let p = progressReducer(base, { type: 'answered', key: grammarKey, correct: false, today });
p = progressReducer(p, { type: 'answered', key: grammarKey, correct: true, today });
for (const tag of tagsOf(grammarKey)) assert.deepEqual(p.tallies[today][tag], { right: 1, wrong: 1 });
assert.equal(p.mistakes[grammarKey].count, 1);

// Days older than the window are dropped on the next answer.
const old = { ...p, tallies: { '2026-10-01': p.tallies[today], ...p.tallies } };
assert.ok(!('2026-10-01' in progressReducer(old, { type: 'answered', key: grammarKey, correct: true, today }).tallies));

// Tallies survive a save and load, and merging takes the larger count instead of adding.
const reloaded = parseProgress(JSON.stringify(p));
assert.deepEqual(reloaded.tallies, p.tallies);
assert.deepEqual(mergeProgress(p, reloaded).tallies, p.tallies);

// Weak when at least 4 answers and 30% wrong, or 3 in the mistake book; at most three, worst first.
const tallied = (counts: Record<string, { right: number; wrong: number }>): Progress => ({ ...base, tallies: { [today]: counts } });
assert.deepEqual(weakSpots(tallied({ [gTag]: { right: 2, wrong: 1 } }), today), []);
assert.equal(weakSpots(tallied({ [gTag]: { right: 3, wrong: 2 } }), today)[0]?.tag, gTag);
assert.deepEqual(weakSpots(tallied({ [gTag]: { right: 8, wrong: 2 } }), today), []);
const many = tallied({ 't:skillTones': { right: 5, wrong: 5 }, 't:skillListening': { right: 5, wrong: 3 }, 't:skillMeaning': { right: 1, wrong: 9 }, [gTag]: { right: 4, wrong: 2 } });
const spots = weakSpots(many, today);
assert.equal(spots.length, 3);
assert.equal(spots[0].tag, 't:skillMeaning');

// A round asks only questions from passed lessons, puts mistakes first and fills up to ten.
const hsk1 = COURSE.filter((u) => u.level === 1).flatMap((u) => u.lessons.map((l) => l.id));
const learner: Progress = { ...base, completed: hsk1, mistakes: { [grammarKey]: { count: 2, lastDay: today } } };
const round = startWeakRound(learner, ['t:skillTones', gTag], today);
assert.equal(round.items.length, WEAK_ROUND);
assert.ok(round.items.every((i) => hsk1.includes(i.key.split('#')[0])));
assert.deepEqual(round.fromBook, [grammarKey]);
assert.ok(round.items.some((i) => tagsOf(i.key).includes('t:skillTones')) && round.items.some((i) => tagsOf(i.key).includes(gTag)));

// Results count each question once per tag, by whether it was ever missed.
const keys = round.items.map((i) => i.key);
const result = roundResults([gTag], keys, [grammarKey]);
assert.equal(result[0].total - result[0].right, 1);

console.log('weak spots: ok');
