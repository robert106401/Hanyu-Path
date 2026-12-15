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
  inviteHead: { en: 'Learn Chinese with me.', id: 'Yuk belajar Mandarin bareng.' },
  inviteValue: {
    en: 'Real conversations for daily life, work and HSK.',
    id: 'Percakapan nyata untuk sehari-hari, kerja, dan HSK.',
  },
  inviteDaily: { en: '10 minutes a day', id: '10 menit sehari' },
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

  captionInvite: {
    en: 'I am learning Chinese on Mandarin Lines: real conversations for daily life, work and HSK, 10 minutes a day. Come learn with me, it is free:',
    id: 'Aku belajar Mandarin di Mandarin Lines: percakapan nyata untuk sehari-hari, kerja, dan HSK, 10 menit sehari. Yuk belajar bareng, gratis:',
  },

  // Invite friends (Me page)
  inviteRow: { en: 'Invite friends', id: 'Ajak teman' },
  inviteRowSub: { en: 'Free for friends, no sign-up', id: 'Gratis untuk teman, tanpa daftar' },
  inviteRowJoined: { en: '{n} joined with your link', id: '{n} bergabung lewat link-mu' },
  inviteTitle: { en: 'Learn Chinese with friends', id: 'Belajar Mandarin bareng teman' },
  inviteSub: { en: 'Send your path. Friends start free, no sign-up needed.', id: 'Kirim jalurmu. Teman mulai gratis, tanpa perlu daftar.' },
  sendWhatsApp: { en: 'Send on WhatsApp', id: 'Kirim lewat WhatsApp' },
  more: { en: 'More', id: 'Lainnya' },
  joinedTitle: { en: 'Friends who joined', id: 'Teman yang bergabung' },
  joinedNone: {
    en: 'No one yet. Friends show up here after their first lesson.',
    id: 'Belum ada. Teman muncul di sini setelah pelajaran pertamanya.',
  },
  joinedCount: { en: '{n} friends joined with your link', id: '{n} teman bergabung lewat link-mu' },
  joinedOne: { en: '1 friend joined with your link', id: '1 teman bergabung lewat link-mu' },
  joinedPrivate: { en: '{n} more keep their progress private', id: '{n} lainnya merahasiakan progresnya' },
  joinedLoading: { en: 'Checking who joined…', id: 'Mengecek siapa yang bergabung…' },
  joinedOffline: { en: 'Could not check right now.', id: 'Belum bisa dicek sekarang.' },
  signInShort: { en: 'Sign in or sign up', id: 'Masuk atau daftar' },
  joinedGuest: { en: 'Sign in to see who joins with your link.', id: 'Masuk untuk melihat siapa yang bergabung lewat link-mu.' },
  joinedPrivacy: { en: 'Friends can hide their progress from you in their settings.', id: 'Teman bisa menyembunyikan progresnya di pengaturan mereka.' },
  friendStreak: { en: '{days}-day streak', id: '{days} hari beruntun' },
  friendToday: { en: 'studied today', id: 'belajar hari ini' },
  badgesTitle: { en: 'Friend badges', id: 'Lencana teman' },
  toGo: { en: '{n} to go', id: 'kurang {n}' },
  shareMine: {
    en: 'Show my progress to the friend who invited me',
    id: 'Tampilkan progresku ke teman yang mengajakku',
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
