import type { Gloss, Locale } from '../../content/types';

const STRINGS = {
  officialSample: { en: 'Official sample · 官方样题原题', id: 'Contoh resmi · 官方样题原题' },
  original: { en: 'Practice paper · unofficial', id: 'Latihan · tidak resmi' },
  sampleSource: {
    en: 'The original questions and answer key CSC published as its sample, unchanged.',
    id: 'Soal dan kunci jawaban asli yang diterbitkan CSC sebagai contoh, tanpa diubah.',
  },
  paperSize: { en: '{q} questions · {m} min', id: '{q} soal · {m} mnt' },
  realTest: {
    en: 'The real test: {q} questions in {m} minutes. This paper keeps the same pace.',
    id: 'Tes aslinya: {q} soal dalam {m} menit. Paket ini memakai tempo yang sama.',
  },
  realSize: { en: 'Real test: {q} questions · {m} min', id: 'Tes asli: {q} soal · {m} mnt' },
  chineseSoon: { en: 'Practice papers coming soon', id: 'Paket latihan segera hadir' },
  shelfHint: {
    en: "Practice for the CSCA, the academic test many Chinese universities ask international bachelor's applicants to take. Maths, physics and chemistry can be taken in Chinese or English; check the official CSCA notice for current rules.",
    id: 'Latihan untuk CSCA, tes kemampuan akademik yang diminta banyak universitas di Tiongkok dari pendaftar S1 internasional. Matematika, fisika, dan kimia bisa dikerjakan dalam bahasa Mandarin atau Inggris; cek pengumuman resmi CSCA untuk aturan terbaru.',
  },
  language: { en: 'Paper language', id: 'Bahasa soal' },
  begin: { en: 'Start', id: 'Mulai' },
  quit: { en: 'Leave', id: 'Keluar' },
  previous: { en: 'Back', id: 'Kembali' },
  next: { en: 'Next', id: 'Berikutnya' },
  handIn: { en: 'Hand in', id: 'Kumpulkan' },
  timeUp: { en: "Time's up", id: 'Waktu habis' },
  correctOf: { en: '{n} of {q} correct', id: '{n} dari {q} benar' },
  reviewHint: { en: 'Tap a question to see it again with the right answer.', id: 'Ketuk soal untuk melihatnya lagi dengan jawaban yang benar.' },
  yourAnswer: { en: 'Your answer', id: 'Jawabanmu' },
  rightAnswer: { en: 'Answer', id: 'Jawaban' },
  noAnswer: { en: 'No answer', id: 'Tidak dijawab' },
  retake: { en: 'Retake', id: 'Ulangi' },
  done: { en: 'Done', id: 'Selesai' },
  back: { en: 'Results', id: 'Hasil' },
  answered: { en: '{n}/{q} answered', id: '{n}/{q} dijawab' },
  lastScore: { en: 'Last {score}/{max}', id: 'Terakhir {score}/{max}' },
} satisfies Record<string, Gloss>;

/** ct gives a CSCA exam string in the learner's language, with {name} slots filled. */
export function ct(locale: Locale, key: keyof typeof STRINGS, slots: Readonly<Record<string, string | number>> = {}): string {
  return Object.entries(slots).reduce((s, [k, v]) => s.replace(`{${k}}`, String(v)), STRINGS[key][locale]);
}
