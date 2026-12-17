import type { Gloss } from '../content/types';

/** NoteKind says what sort of change a release note is, shown as a coloured label beside it. */
export const NoteKind = {
  /** New is something learners can do that they could not before. */
  New: 'new',
  /** Content is new lessons, words, exams or pictures. */
  Content: 'content',
  /** Smarter is the app choosing better for the learner: what to practise, where to start. */
  Smarter: 'smarter',
  /** Improved is something that already existed and is now easier or nicer to use. */
  Improved: 'improved',
  /** Fixed is a problem that no longer happens. */
  Fixed: 'fixed',
} as const;
export type NoteKind = (typeof NoteKind)[keyof typeof NoteKind];

/** ReleaseNote is one change in a release, in learners' words. */
export type ReleaseNote = { kind: NoteKind; text: Gloss };

/** Highlight is one of a release's most valuable changes, with why it matters to the learner. */
export type Highlight = ReleaseNote & { why: Gloss };

/** Release is one published version of the app and what changed in it. */
export type Release = {
  /** version matches "version" in app.json when this release is the newest. */
  version: string;
  /** date is the day it went live, as YYYY-MM-DD. */
  date: string;
  /** highlights are the one to three changes that matter most, most valuable first. */
  highlights: readonly Highlight[];
  /** notes are the other changes, most valuable first. */
  notes: readonly ReleaseNote[];
};

/** MAX_HIGHLIGHTS keeps each release's highlights to the few that truly stand out. */
export const MAX_HIGHLIGHTS = 3;

/**
 * RELEASES is the app's release history, newest first, shown under Me › Software version.
 * Every batch of learner-visible changes that goes live adds an entry at the top and raises the
 * version in app.json and package.json to match (see docs/RULES.md); `npm run check:release`
 * keeps them in step.
 */
export const RELEASES: readonly Release[] = [
  {
    version: '1.3.3',
    date: '2026-12-17',
    highlights: [
      {
        kind: NoteKind.Improved,
        text: { en: 'Skipped words, explained', id: 'Kata yang dilewati, kini jelas' },
        why: {
          en: 'If you started at a higher level, each skipped unit now says why its words aren’t checked yet, and one tap checks the whole unit.',
          id: 'Kalau kamu mulai dari level yang lebih tinggi, tiap unit yang dilewati kini menjelaskan kenapa katanya belum dicek, dan satu ketukan mengecek seluruh unit.',
        },
      },
    ],
    notes: [
      {
        kind: NoteKind.Improved,
        text: {
          en: 'After a review you see which skipped words you knew and how many are left in each unit.',
          id: 'Setelah ulasan, kamu melihat kata yang dilewati mana yang kamu tahu dan berapa yang tersisa di tiap unit.',
        },
      },
    ],
  },
  {
    version: '1.3.2',
    date: '2026-12-17',
    highlights: [
      {
        kind: NoteKind.Improved,
        text: { en: 'Teachers from China, easy to spot', id: 'Guru dari Tiongkok, mudah terlihat' },
        why: {
          en: 'Live classes in Explore now show clearly which ones a teacher from China leads, with the exact price per lesson.',
          id: 'Kelas live di Jelajah kini jelas menunjukkan mana yang diajar guru dari Tiongkok, dengan harga pasti per pertemuan.',
        },
      },
    ],
    notes: [],
  },
  {
    version: '1.3.1',
    date: '2026-12-17',
    highlights: [
      {
        kind: NoteKind.Improved,
        text: { en: 'A clearer bottom bar with new icons', id: 'Bilah bawah lebih jelas dengan ikon baru' },
        why: {
          en: 'Learn, Review, Explore, Exams, Talk, in the order you use them. A number on Review shows what is due today; a dot on Explore or Exams means something new was added.',
          id: 'Belajar, Ulang, Jelajah, Ujian, Bicara, sesuai urutan kamu memakainya. Angka di Ulang menunjukkan yang perlu diulang hari ini; titik di Jelajah atau Ujian berarti ada yang baru.',
        },
      },
    ],
    notes: [],
  },
  {
    version: '1.3.0',
    date: '2026-12-17',
    highlights: [
      {
        kind: NoteKind.New,
        text: { en: 'Help us improve Mandarin Lines, in Me › Privacy', id: 'Bantu kami menyempurnakan Mandarin Lines, di Saya › Privasi' },
        why: {
          en: 'Anonymous data shows us which lessons are too hard and where learners get stuck, so we fix those first. You can turn it off at any time.',
          id: 'Data anonim menunjukkan pelajaran mana yang terlalu sulit dan di mana pelajar kesulitan, jadi itu yang kami perbaiki dulu. Kamu bisa mematikannya kapan saja.',
        },
      },
    ],
    notes: [],
  },
  {
    version: '1.2.0',
    date: '2026-12-16',
    highlights: [
      {
        kind: NoteKind.New,
        text: { en: 'Free scholarship check, in Explore › Study in China', id: 'Cek beasiswa gratis, di Jelajah › Kuliah di Tiongkok' },
        why: {
          en: 'Answer five questions and see right away what you still need to study in China, with a direct way to work on each step.',
          id: 'Jawab lima pertanyaan dan langsung lihat apa yang masih kamu perlukan untuk kuliah di Tiongkok, lengkap dengan cara mengerjakan tiap langkahnya.',
        },
      },
    ],
    notes: [
      {
        kind: NoteKind.New,
        text: {
          en: 'Book a personal study-in-China report with advisors from our official partner, UPER Education',
          id: 'Pesan laporan pribadi kuliah di Tiongkok bersama konsultan mitra resmi kami, UPER Education',
        },
      },
    ],
  },
  {
    version: '1.1.0',
    date: '2026-12-16',
    highlights: [
      {
        kind: NoteKind.New,
        text: { en: 'What’s new, in Me › Software version', id: 'Yang baru, di Saya › Versi aplikasi' },
        why: {
          en: 'See how the app gets better for you with each update, and which changes matter most.',
          id: 'Lihat bagaimana aplikasi makin baik untukmu di tiap pembaruan, dan perubahan mana yang paling penting.',
        },
      },
    ],
    notes: [],
  },
  {
    version: '1.0.0',
    date: '2026-12-15',
    highlights: [
      {
        kind: NoteKind.Content,
        text: { en: 'Pictures for over 2,700 words', id: 'Gambar untuk lebih dari 2.700 kata' },
        why: {
          en: 'A word you can see is easier to remember than a word you only read.',
          id: 'Kata yang bisa kamu lihat lebih mudah diingat daripada kata yang hanya kamu baca.',
        },
      },
      {
        kind: NoteKind.Smarter,
        text: { en: 'Weak spots practice', id: 'Latihan titik lemah' },
        why: {
          en: 'The app finds the grammar and question types you miss most and gives you short 10-question rounds on them, so your time goes where it helps.',
          id: 'Aplikasi menemukan tata bahasa dan jenis soal yang paling sering salah, lalu memberi latihan singkat 10 soal, jadi waktumu terpakai di tempat yang tepat.',
        },
      },
      {
        kind: NoteKind.Improved,
        text: { en: 'Mock exams that feel like the real test', id: 'Ujian simulasi yang terasa seperti tes asli' },
        why: {
          en: 'Sample questions first, a timer for listening, then a review of only what you got wrong: fewer surprises on exam day.',
          id: 'Contoh soal dulu, waktu untuk menyimak, lalu ulasan hanya untuk yang salah: lebih sedikit kejutan di hari ujian.',
        },
      },
    ],
    notes: [
      { kind: NoteKind.Content, text: { en: 'Every grammar point now has examples that show exactly how it works.', id: 'Setiap poin tata bahasa kini punya contoh yang menunjukkan cara pakainya dengan jelas.' } },
      { kind: NoteKind.New, text: { en: 'Learn on your phone as well as the web, with the same progress.', id: 'Belajar di ponsel maupun di web, dengan kemajuan yang sama.' } },
      { kind: NoteKind.Improved, text: { en: 'Your progress, achievements and settings are easier to find on Me.', id: 'Kemajuan, pencapaian, dan pengaturanmu lebih mudah ditemukan di Saya.' } },
      { kind: NoteKind.Improved, text: { en: 'Smoother, calmer screens, with small rewards when you get answers right.', id: 'Layar lebih halus dan tenang, dengan hadiah kecil saat jawabanmu benar.' } },
    ],
  },
  {
    version: '0.4.0',
    date: '2026-12-14',
    highlights: [
      {
        kind: NoteKind.Content,
        text: { en: 'HSK 5 and HSK 6, with mock exams', id: 'HSK 5 dan HSK 6, dengan ujian simulasi' },
        why: {
          en: 'One app takes you from your first word all the way to the advanced exam.',
          id: 'Satu aplikasi membawamu dari kata pertama sampai ujian tingkat lanjut.',
        },
      },
      {
        kind: NoteKind.New,
        text: { en: 'Grammar book with every HSK 1–6 point', id: 'Buku tata bahasa dengan semua poin HSK 1–6' },
        why: {
          en: 'When a sentence confuses you, look the point up in seconds.',
          id: 'Saat sebuah kalimat membingungkan, cari poinnya dalam hitungan detik.',
        },
      },
    ],
    notes: [
      { kind: NoteKind.Content, text: { en: 'More real-life lessons for daily life, work and studying in China.', id: 'Lebih banyak pelajaran untuk kehidupan sehari-hari, kerja, dan kuliah di Tiongkok.' } },
      { kind: NoteKind.New, text: { en: 'Save your progress with an account, or start right away as a guest.', id: 'Simpan kemajuanmu dengan akun, atau langsung mulai sebagai tamu.' } },
      { kind: NoteKind.New, text: { en: 'New name, Mandarin Lines: find us at mandarinlines.com.', id: 'Nama baru, Mandarin Lines: temukan kami di mandarinlines.com.' } },
    ],
  },
  {
    version: '0.3.0',
    date: '2026-12-13',
    highlights: [
      {
        kind: NoteKind.Content,
        text: { en: 'Daily life, Work and Study in China lines', id: 'Jalur Kehidupan sehari-hari, Kerja, dan Studi di Tiongkok' },
        why: {
          en: 'Chinese you can use this week: at the shop, at work or on campus, not just in the exam.',
          id: 'Bahasa Mandarin yang bisa kamu pakai minggu ini: di toko, di kantor, atau di kampus, bukan hanya di ujian.',
        },
      },
      {
        kind: NoteKind.Smarter,
        text: { en: 'Start at your level', id: 'Mulai dari levelmu' },
        why: {
          en: 'Already know some Chinese? A short test lets you skip what you know.',
          id: 'Sudah bisa sedikit Mandarin? Tes singkat membuatmu bisa melewati yang sudah kamu tahu.',
        },
      },
    ],
    notes: [
      { kind: NoteKind.New, text: { en: 'Find online Chinese courses from UPER Education in Explore.', id: 'Temukan kursus Mandarin daring dari UPER Education di Jelajah.' } },
      { kind: NoteKind.New, text: { en: 'Share your progress with friends.', id: 'Bagikan kemajuanmu ke teman.' } },
    ],
  },
  {
    version: '0.2.0',
    date: '2026-12-13',
    highlights: [
      {
        kind: NoteKind.Content,
        text: { en: 'Complete HSK 1–4 courses', id: 'Kursus HSK 1–4 lengkap' },
        why: {
          en: 'Every word and grammar point follows the new 2025 HSK syllabus, so you learn what the exam asks.',
          id: 'Setiap kata dan poin tata bahasa mengikuti silabus HSK 2025 yang baru, jadi kamu belajar yang diujikan.',
        },
      },
    ],
    notes: [
      { kind: NoteKind.Content, text: { en: 'Practise with HSK 1 and HSK 2 mock exams.', id: 'Berlatih dengan ujian simulasi HSK 1 dan HSK 2.' } },
      { kind: NoteKind.New, text: { en: 'Badges and daily streaks to keep you going, and looks to make the app your own.', id: 'Lencana dan hari beruntun supaya kamu tetap semangat, dan tampilan pilihan sesuai seleramu.' } },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-12-12',
    highlights: [
      {
        kind: NoteKind.New,
        text: { en: 'Your first Chinese lesson', id: 'Pelajaran Mandarin pertamamu' },
        why: { en: 'Start right in the browser, with nothing to install.', id: 'Mulai langsung di browser, tanpa perlu memasang apa pun.' },
      },
    ],
    notes: [],
  },
];
