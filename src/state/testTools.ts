import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { DevSettings, Platform } from 'react-native';
import { accounts } from '../account/account';
import { COURSE } from '../content/course';
import type { Locale, Unit } from '../content/types';
import { awardBadges, BADGES, type Moment } from './achievements';
import { localDay, reviewableWords, type Progress } from './progress';
import { addWords } from './srs';

/** UNLOCK_KEY remembers that the testing tools were revealed on this device; a reset keeps it. */
const UNLOCK_KEY = 'mandarinlines.testTools';

/** APP_PREFIXES are the starts of every key the app saves on the device. */
const APP_PREFIXES = ['hanyu.', 'mandarinlines.'];

/** TAPS_TO_UNLOCK is how many taps on the Me page's brand signature reveal the testing tools. */
export const TAPS_TO_UNLOCK = 3;

let unlocked = false;
const listeners = new Set<() => void>();

AsyncStorage.getItem(UNLOCK_KEY)
  .then((saved) => {
    if (saved !== '1') return;
    unlocked = true;
    listeners.forEach((notify) => notify());
  })
  .catch(() => undefined);

/** unlockTestTools shows the Testing menu on Me from now on, on this device. */
export function unlockTestTools(): void {
  unlocked = true;
  AsyncStorage.setItem(UNLOCK_KEY, '1').catch(() => undefined);
  listeners.forEach((notify) => notify());
}

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

/** useTestToolsUnlocked says whether the hidden testing tools have been revealed on this device. */
export function useTestToolsUnlocked(): boolean {
  return useSyncExternalStore(subscribe, () => unlocked);
}

const isAppKey = (key: string) => key !== UNLOCK_KEY && APP_PREFIXES.some((p) => key.startsWith(p));

/**
 * startOver puts this device back to a first visit, for testing the first-run flow: it signs
 * out (the account and its cloud progress stay untouched), removes everything the app saved here
 * (progress, theme, pictures, tab intros…) and restarts the app.
 */
export async function startOver(locale: Locale, signedIn: boolean): Promise<void> {
  // Signing out saves a fresh progress of its own, so the wipe comes after it. Guests skip it, so Firebase never loads for them.
  if (signedIn) await accounts.signOut(locale).catch(() => undefined);
  const keys = await AsyncStorage.getAllKeys().catch(() => [] as readonly string[]);
  await AsyncStorage.multiRemove(keys.filter(isAppKey)).catch(() => undefined);
  if (Platform.OS !== 'web') return DevSettings.reload();
  for (const key of Object.keys(localStorage).filter(isAppKey)) localStorage.removeItem(key);
  window.location.replace('/');
}

/** TestPreset is a ready-made state of progress the testing tools can jump to. */
export const TestPreset = { Hsk1Done: 'hsk1Done', Hsk3Half: 'hsk3Half', AllOpen: 'allOpen' } as const;
export type TestPreset = (typeof TestPreset)[keyof typeof TestPreset];

/** XP_PER_LESSON is roughly what a lesson earns, so a preset's level looks like a real learner's. */
const XP_PER_LESSON = 12;

/** unitsOfPreset lists the HSK units a preset counts as studied, and those it counts as tested out of. */
function unitsOfPreset(preset: TestPreset): { studied: readonly Unit[]; skipped: readonly Unit[] } {
  if (preset === TestPreset.AllOpen) return { studied: [], skipped: COURSE };
  if (preset === TestPreset.Hsk1Done) return { studied: COURSE.filter((u) => u.level === 1), skipped: [] };
  const hsk3 = COURSE.filter((u) => u.level === 3);
  return { studied: [...COURSE.filter((u) => u.level < 3), ...hsk3.slice(0, Math.ceil(hsk3.length / 2))], skipped: [] };
}

/**
 * presetProgress gives the learner's progress as a preset would leave it: the preset's units
 * finished (with their words in review and badges earned) or tested out of, and everything else
 * as it was, so locale, lines, streak and appearance stay.
 */
export function presetProgress(p: Progress, preset: TestPreset, now: Date): Progress {
  const { studied, skipped } = unitsOfPreset(preset);
  const lessons = studied.flatMap((u) => u.lessons);
  const deck = addWords({}, lessons.flatMap(reviewableWords), now);
  return awardBadges(
    {
      ...p,
      completed: lessons.map((l) => l.id),
      skipped: skipped.map((u) => u.id),
      placed: true,
      tested: skipped.length > 0,
      xp: lessons.length * XP_PER_LESSON,
      deck,
      mistakes: {},
      tallies: {},
    },
    null,
  );
}

const dayBefore = (day: string): string => {
  const d = new Date(`${day}T12:00:00`);
  d.setDate(d.getDate() - 1);
  return localDay(d);
};

const DAY_MS = 24 * 60 * 60 * 1000;
const dayEarlier = (iso: string): string => new Date(new Date(iso).getTime() - DAY_MS).toISOString();

/**
 * dayLater makes it seem a day has passed: every saved date moves one day back, so the streak
 * waits for today's lesson, review words fall due as they would tomorrow, and mistakes age.
 */
export function dayLater(p: Progress): Progress {
  const deck = Object.fromEntries(
    Object.entries(p.deck).map(([word, card]) => [
      word,
      { ...card, due: dayEarlier(card.due), last_review: card.last_review ? dayEarlier(card.last_review) : undefined },
    ]),
  );
  return {
    ...p,
    streak: { ...p.streak, lastDay: p.streak.lastDay ? dayBefore(p.streak.lastDay) : null },
    deck,
    mistakes: Object.fromEntries(Object.entries(p.mistakes).map(([key, m]) => [key, { ...m, lastDay: dayBefore(m.lastDay) }])),
    tallies: Object.fromEntries(Object.entries(p.tallies).map(([day, t]) => [dayBefore(day), t])),
  };
}

/** sampleMoments is one of each celebration, for previewing them all from the testing tools. */
export function sampleMoments(): Moment[] {
  const firstLevel = COURSE[0].level;
  return [
    { kind: 'unit', unit: COURSE[0] },
    { kind: 'hsk', level: firstLevel, byTest: false },
    { kind: 'hsk', level: firstLevel, byTest: true },
    { kind: 'levelUp', level: 5 },
    { kind: 'badges', badges: BADGES.slice(0, 1) },
    { kind: 'badges', badges: BADGES.slice(1, 3) },
    { kind: 'streak', days: 7 },
  ];
}

/** relockTestTools hides the testing tools again until the signature is tapped once more. */
export function relockTestTools(): void {
  unlocked = false;
  AsyncStorage.removeItem(UNLOCK_KEY).catch(() => undefined);
  listeners.forEach((notify) => notify());
}
