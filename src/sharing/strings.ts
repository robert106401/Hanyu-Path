import type { Gloss, Locale } from '../content/types';

const STRINGS = {
  // Card images
  brand: { en: 'Mandarin Lines', id: 'Mandarin Lines' },
  slogan: { en: 'Your path, your way.', id: 'Jalurmu, pilihanmu.' },
  canSay: { en: 'I can say this now', id: 'Sekarang aku bisa bilang' },
  unitChip: { en: 'HSK {level} · Unit {n}', id: 'HSK {level} · Unit {n}' },
  unitOf: { en: 'Unit {n} / {of}', id: 'Unit {n} / {of}' },
  levelEnd: { en: 'HSK {level}', id: 'HSK {level}' },
  levelChip: { en: 'Level complete', id: 'Level tuntas' },
  levelGloss: { en: 'I finished every HSK {level} lesson.', id: 'Semua pelajaran HSK {level} sudah kuselesaikan.' },
  levelNext: { en: 'Next: HSK {next}, or the Daily life and Work lines', id: 'Berikutnya: HSK {next}, atau jalur Hidup dan Kerja' },
  levelLast: { en: 'Next: the Daily life and Work lines', id: 'Berikutnya: jalur Hidup dan Kerja' },
  streakChip: { en: 'Streak', id: 'Beruntun' },
  streakDays: { en: 'days in a row', id: 'hari berturut-turut' },
  streakGloss: { en: 'I have studied Chinese for {days} days.', id: 'Sudah {days} hari aku belajar Mandarin.' },
  free: { en: 'Free · no sign-up', id: 'Gratis · tanpa daftar' },
  cardSlogan: { en: 'My path, my way.', id: 'Jalurku, pilihanku.' },
  proofUnit: { en: 'I can {goal} in Chinese now.', id: 'Sekarang aku bisa {goal} dalam bahasa Mandarin.' },
  tagSay: { en: 'What I say', id: 'Yang kuucapkan' },
  proofLevelZero: { en: 'From zero to HSK {level}.', id: 'Dari nol sampai HSK {level}.' },
  proofLevelTest: { en: 'My Chinese: HSK {level}.', id: 'Mandarinku: HSK {level}.' },
  levelFacts: { en: '{words} words · all {units} units', id: '{words} kata · semua {units} unit' },
  levelTime: { en: '{time} of lessons', id: '{time} belajar' },
  tagCan: { en: 'Now I can', id: 'Sekarang aku bisa' },
  proofStreak: { en: '{days} days in a row.', id: '{days} hari berturut-turut.' },
  tagGot: { en: 'What it got me', id: 'Hasilnya' },
  gotWords: { en: '{n} words I can read and say', id: '{n} kata bisa kubaca dan ucapkan' },
  gotUnits: { en: '{n} units finished', id: '{n} unit selesai' },
  gotGoal: { en: 'I can {goal}', id: 'Aku bisa {goal}' },
  routeKicker: { en: 'My Chinese path', id: 'Jalur Mandarinku' },
  routeZero: { en: 'I started from zero.', id: 'Aku mulai dari nol.' },
  routeNow: { en: 'Now I can {goal}.', id: 'Sekarang aku bisa {goal}.' },
  here: { en: "I'm here", id: 'Aku di sini' },
  nextStop: { en: 'Next', id: 'Berikutnya' },
  routeLevelTime: { en: 'in {time} of lessons.', id: 'dalam {time} belajar.' },
  routeStreak: { en: '{days} days in a row, one step at a time.', id: '{days} hari berturut-turut, selangkah demi selangkah.' },
  day: { en: 'Day {n}', id: 'Hari {n}' },
  minutesShort: { en: '{n} min', id: '{n} menit' },
  hoursShort: { en: '{n} hours', id: '{n} jam' },
  ctaStart: { en: 'Start yours free', id: 'Mulai gratis' },
  styleProof: { en: 'Skills', id: 'Kemampuan' },
  styleRoute: { en: 'Path', id: 'Jalur' },
  testLevel: { en: 'Find your level · 3 min', id: 'Tes levelmu · 3 menit' },
  byName: { en: 'from {name}', id: 'dari {name}' },
  words: { en: 'words', id: 'kata' },
  minutes: { en: 'minutes', id: 'menit' },
  lessons: { en: 'lessons', id: 'pelajaran' },
  units: { en: 'units', id: 'unit' },
  xp: { en: 'XP', id: 'XP' },

  // Text sent with the image or link
  captionUnit: {
    en: 'I just finished HSK {level} · Unit {n} on Mandarin Lines and can now say “{zh}”. Try the first lesson, it takes 2 minutes:',
    id: 'Aku baru selesai HSK {level} · Unit {n} di Mandarin Lines, sekarang bisa bilang “{zh}”. Coba pelajaran pertamanya, cuma 2 menit:',
  },
  captionLevel: {
    en: 'I finished HSK {level} on Mandarin Lines! Find your own level in 3 minutes:',
    id: 'Aku menuntaskan HSK {level} di Mandarin Lines! Tes levelmu sendiri, cuma 3 menit:',
  },
  captionStreak: {
    en: '{days} days of Chinese in a row on Mandarin Lines. Start yours, it is free:',
    id: '{days} hari berturut-turut belajar Mandarin di Mandarin Lines. Mulai juga, gratis:',
  },

  // Share sheet
  sheetTitle: { en: 'Share your progress', id: 'Bagikan pencapaianmu' },
  formatStory: { en: 'Story 9:16', id: 'Story 9:16' },
  formatSquare: { en: 'Square 1:1', id: 'Persegi 1:1' },
  nameLabel: { en: 'Name on the card (optional)', id: 'Nama di kartu (opsional)' },
  namePlaceholder: { en: 'Leave empty to stay anonymous', id: 'Kosongkan agar tetap anonim' },
  shareImage: { en: 'Share image', id: 'Bagikan gambar' },
  saveImage: { en: 'Save image', id: 'Simpan gambar' },
  whatsapp: { en: 'WhatsApp', id: 'WhatsApp' },
  copyLink: { en: 'Copy link', id: 'Salin link' },
  linkCopied: { en: 'Link copied', id: 'Link tersalin' },
  imageSaved: { en: 'Image saved', id: 'Gambar tersimpan' },
  storyTip: {
    en: 'Posting to Instagram or TikTok? The image button also copies the link: add it as a link sticker.',
    id: 'Posting ke Instagram atau TikTok? Tombol gambar juga menyalin link: tempel sebagai stiker link.',
  },
  close: { en: 'Close', id: 'Tutup' },
  drawing: { en: 'Making your card…', id: 'Membuat kartumu…' },

  // Landing page for friends who open a shared link
  friend: { en: 'A friend', id: 'Temanmu' },
  sentUnit: { en: '{who} just finished HSK {level} · Unit {n}', id: '{who} baru selesai HSK {level} · Unit {n}' },
  sentLevel: { en: '{who} finished HSK {level}', id: '{who} menuntaskan HSK {level}' },
  sentStreak: { en: '{who} has studied Chinese {days} days in a row', id: '{who} sudah belajar Mandarin {days} hari berturut-turut' },
  sentInvite: { en: '{who} invites you to learn Chinese', id: '{who} mengajakmu belajar Mandarin' },
  pitch: {
    en: 'Learn Chinese for daily life, work and HSK. Free, no sign-up.',
    id: 'Belajar Mandarin untuk hidup sehari-hari, kerja, dan HSK. Gratis, tanpa daftar.',
  },
  newTitle: { en: 'I am new to Chinese', id: 'Aku pemula' },
  newHint: { en: 'Try the first lesson · 2 min', id: 'Coba pelajaran pertama · 2 menit' },
  someTitle: { en: 'I know some Chinese', id: 'Aku sudah bisa sedikit' },
  someHint: { en: 'Find where to start', id: 'Cari titik mulaimu' },
  signIn: { en: 'Already learning here? Sign in', id: 'Sudah belajar di sini? Masuk' },
  listen: { en: 'Listen', id: 'Dengarkan' },
  inApp: { en: 'Opened inside {app}. Your progress may not be kept.', id: 'Dibuka di {app}. Progres bisa hilang.' },
  openChrome: { en: 'Open in Chrome', id: 'Buka di Chrome' },
  openSafari: { en: 'Use ⋯ to open in Safari', id: 'Pakai ⋯ untuk buka di Safari' },
} as const satisfies Record<string, Gloss>;

/** ShareStringKey names every string of the sharing feature. */
export type ShareStringKey = keyof typeof STRINGS;

/**
 * st returns a sharing string in the chosen locale, filling {placeholders}
 * from vars. Kept apart from i18n.ts so content threads do not collide with it.
 */
export function st(locale: Locale, key: ShareStringKey, vars: Record<string, string | number> = {}): string {
  return STRINGS[key][locale].replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? ''));
}
