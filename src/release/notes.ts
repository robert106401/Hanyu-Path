import type { Gloss } from '../content/types';

/** Release is one published version of the app and what changed in it, in learners' words. */
export type Release = {
  /** version matches "version" in app.json when this release is the newest. */
  version: string;
  /** date is the day it went live, as YYYY-MM-DD. */
  date: string;
  notes: readonly Gloss[];
};

/**
 * RELEASES is the app's release history, newest first, shown under Me › Software version.
 * Every batch of learner-visible changes that goes live adds an entry at the top and raises the
 * version in app.json and package.json to match (see docs/RULES.md); `npm run check:release`
 * keeps them in step.
 */
export const RELEASES: readonly Release[] = [
  {
    version: '1.1.0',
    date: '2026-12-16',
    notes: [
      {
        en: 'Me › Software version shows which version you have and what changed in each release.',
        id: 'Saya › Versi aplikasi menunjukkan versi yang kamu pakai dan apa yang berubah di tiap rilis.',
      },
    ],
  },
  {
    version: '1.0.0',
    date: '2026-12-15',
    notes: [
      { en: 'Illustrations for HSK 1–4 words and all three lines, plus concrete HSK 5–6 words.', id: 'Ilustrasi untuk kata HSK 1–4 dan ketiga jalur, serta kata konkret HSK 5–6.' },
      { en: 'Grammar book follows the 2025 syllabus point by point, with clearer examples.', id: 'Buku tata bahasa mengikuti silabus 2025 poin demi poin, dengan contoh yang lebih jelas.' },
      { en: 'Mock exams: example pages, listening countdown, and review of wrong answers only.', id: 'Ujian simulasi: halaman contoh, hitung mundur menyimak, dan tinjau jawaban salah saja.' },
      { en: 'Weak spots on the Mistakes page, with 10-question practice rounds.', id: 'Titik lemah di halaman Kesalahan, dengan latihan 10 soal.' },
      { en: 'Me fits on one screen; achievements, lines and appearance are one tap away.', id: 'Halaman Saya muat satu layar; pencapaian, jalur, dan tampilan cukup satu ketukan.' },
      { en: 'Calmer motion and small touches when you answer, finish and level up.', id: 'Gerakan lebih tenang dan sentuhan kecil saat menjawab, selesai, dan naik level.' },
      { en: 'Splash screen with name and slogan, calmer share cards, Explore pictures.', id: 'Layar pembuka dengan nama dan slogan, kartu bagikan lebih tenang, gambar di Jelajah.' },
      { en: 'Works on iPhone and Android through Expo Go, from the same code as the web.', id: 'Bisa di iPhone dan Android lewat Expo Go, dari kode yang sama dengan web.' },
    ],
  },
  {
    version: '0.4.0',
    date: '2026-12-14',
    notes: [
      { en: 'New name: Mandarin Lines, at mandarinlines.com.', id: 'Nama baru: Mandarin Lines, di mandarinlines.com.' },
      { en: 'HSK 5 and HSK 6 courses, with mock exams for both.', id: 'Kursus HSK 5 dan HSK 6, dengan ujian simulasi untuk keduanya.' },
      { en: 'Grammar book with every HSK 1–6 grammar point.', id: 'Buku tata bahasa dengan semua poin tata bahasa HSK 1–6.' },
      { en: 'More Daily life, Work and Study in China units.', id: 'Lebih banyak unit Kehidupan sehari-hari, Kerja, dan Studi di Tiongkok.' },
      { en: 'Sign in or continue as a guest right after the intro; five tabs with Explore in the middle.', id: 'Masuk atau lanjut sebagai tamu setelah pengantar; lima tab dengan Jelajah di tengah.' },
    ],
  },
  {
    version: '0.3.0',
    date: '2026-12-13',
    notes: [
      { en: 'Daily life, Work and Study in China lines, with a line map.', id: 'Jalur Kehidupan sehari-hari, Kerja, dan Studi di Tiongkok, dengan peta jalur.' },
      { en: 'Level test, and skipping ahead with a short test.', id: 'Tes level, dan lompat ke depan dengan tes singkat.' },
      { en: 'Share cards for your progress.', id: 'Kartu bagikan untuk kemajuanmu.' },
      { en: 'Online courses from UPER Education in Explore.', id: 'Kursus daring dari UPER Education di Jelajah.' },
    ],
  },
  {
    version: '0.2.0',
    date: '2026-12-13',
    notes: [
      { en: 'HSK 1–4 courses on the 2025 syllabus.', id: 'Kursus HSK 1–4 sesuai silabus 2025.' },
      { en: 'HSK 1 and HSK 2 mock exams.', id: 'Ujian simulasi HSK 1 dan HSK 2.' },
      { en: 'Achievements, badges and day streaks; several looks to choose from.', id: 'Pencapaian, lencana, dan hari beruntun; beberapa tampilan untuk dipilih.' },
    ],
  },
  {
    version: '0.1.0',
    date: '2026-12-12',
    notes: [{ en: 'First playable lesson: HSK 1 Unit 1 on the web.', id: 'Pelajaran pertama yang bisa dimainkan: HSK 1 Unit 1 di web.' }],
  },
];
