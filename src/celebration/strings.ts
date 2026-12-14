import type { Gloss, Locale } from '../content/types';

const STRINGS = {
  unitComplete: { en: 'Unit complete!', id: 'Unit selesai!' },
  hskComplete: { en: 'HSK {n} complete!', id: 'HSK {n} tuntas!' },
  hskCompleteHint: {
    en: 'You have learned every word of HSK {n}. That is a real milestone.',
    id: 'Kamu sudah mempelajari semua kosakata HSK {n}. Ini pencapaian besar!',
  },
  hskPassed: { en: 'HSK {n} passed by test', id: 'HSK {n} lulus lewat tes' },
  hskPassedHint: {
    en: 'You tested out of HSK {n}. Its lessons stay open whenever you want to practise.',
    id: 'Kamu lulus tes HSK {n}. Pelajarannya tetap terbuka kapan pun kamu ingin berlatih.',
  },
  nextLevel: { en: 'HSK {n} is now open', id: 'HSK {n} sekarang terbuka' },
  levelUp: { en: 'Level up!', id: 'Naik level!' },
  levelUpHint: { en: 'You reached level {n}. Keep going!', id: 'Kamu mencapai level {n}. Terus semangat!' },
  newBadge: { en: 'New badge!', id: 'Lencana baru!' },
  newBadges: { en: '{n} new badges!', id: '{n} lencana baru!' },
  dayStreak: { en: 'day streak', id: 'hari beruntun' },
  streakStarted: {
    en: 'Your streak has started. Come back tomorrow to keep the fire going!',
    id: 'Rangkaianmu dimulai. Kembali besok agar apinya tetap menyala!',
  },
  streakGoing: {
    en: 'Study a little every day to keep it alive.',
    id: 'Belajar sedikit setiap hari agar tetap menyala.',
  },
  words: { en: 'Words', id: 'Kata' },
  time: { en: 'Time', id: 'Waktu' },
  lessons: { en: 'Lessons', id: 'Pelajaran' },
  units: { en: 'Units', id: 'Unit' },
  share: { en: 'Share', id: 'Bagikan' },
  copied: { en: 'Copied! Paste it anywhere', id: 'Tersalin! Tempel di mana saja' },
  shareUnit: {
    en: 'I just finished “{title}” (HSK {level}) on Hanyu Path and learned {words} Chinese words! 🎉',
    id: 'Aku baru menyelesaikan “{title}” (HSK {level}) di Jalur Hanyu dan belajar {words} kata Mandarin! 🎉',
  },
  shareHsk: {
    en: 'I finished all of HSK {level} on Hanyu Path! 🏆 {words} Chinese words learned.',
    id: 'Aku menuntaskan HSK {level} di Jalur Hanyu! 🏆 {words} kata Mandarin dipelajari.',
  },
  bestRun: { en: 'Best run: {n} in a row', id: 'Terbaik: {n} berturut-turut' },
  level: { en: 'Level {n}', id: 'Level {n}' },
  toNextLevel: { en: '{n} XP to level {next}', id: '{n} XP lagi ke level {next}' },
  achievements: { en: 'Achievements', id: 'Pencapaian' },
  badges: { en: 'Badges', id: 'Lencana' },
  unitMedals: { en: 'Unit medals', id: 'Medali unit' },
  trophies: { en: 'HSK trophies', id: 'Trofi HSK' },
  earned: { en: 'Earned', id: 'Didapat' },
  bestStreak: { en: 'Best streak', id: 'Rangkaian terbaik' },
  totalXp: { en: 'Total XP', id: 'Total XP' },
  wordsLearned: { en: 'Words learned', id: 'Kata dipelajari' },
  lessonsDone: { en: 'Lessons done', id: 'Pelajaran selesai' },
  close: { en: 'Close', id: 'Tutup' },
  locked: { en: 'Not yet earned', id: 'Belum didapat' },
} as const satisfies Record<string, Gloss>;

/** CelebrationStringKey names every string of the celebration and achievements screens. */
export type CelebrationStringKey = keyof typeof STRINGS;

/**
 * ct returns a celebration string in the chosen locale, filling {placeholders}
 * from vars. These live apart from i18n.ts so content threads editing the
 * main string table do not collide with this feature.
 */
export function ct(locale: Locale, key: CelebrationStringKey, vars: Record<string, string | number> = {}): string {
  return STRINGS[key][locale].replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? ''));
}

const WEEKDAYS: Record<Locale, readonly string[]> = {
  en: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
  id: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
};

/** weekday gives the short name of a day of the week (0 = Sunday). */
export const weekday = (locale: Locale, day: number): string => WEEKDAYS[locale][day];

/** formatMinutes shows a study time as whole minutes, or seconds when under a minute. */
export function formatMinutes(ms: number): string {
  const seconds = Math.round(ms / 1000);
  if (seconds < 60) return `${Math.max(seconds, 1)}s`;
  const minutes = Math.round(seconds / 60);
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}
