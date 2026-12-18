import { CSCA_SUBJECTS } from './papers';
import { CscaSource, type CscaPaper } from './types';
import type { Gloss, Locale } from '../../content/types';

const STRINGS = {
  officialSample: { en: 'Official sample · 官方样题', id: 'Contoh resmi · 官方样题' },
  original: { en: 'Practice paper · unofficial', id: 'Latihan · tidak resmi' },
  sampleTitle: { en: 'Official sample', id: 'Contoh resmi' },
  practiceTitle: { en: 'Practice paper {n}', id: 'Latihan {n}' },
  sampleTag: { en: '官方样题', id: '官方样题' },
  originalTag: { en: 'Unofficial', id: 'Tidak resmi' },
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
  shelfShort: { en: 'Practice papers for the CSCA.', id: 'Paket latihan untuk CSCA.' },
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
  explanation: { en: 'Explanation', id: 'Pembahasan' },
  minutesOf: { en: 'min of {m}', id: 'mnt dari {m}' },
  reportNote: {
    en: 'A practice score on a shorter paper: the real test has {q} questions and is marked out of 100. Tap a question to see the right answer and its explanation.',
    id: 'Nilai latihan dari paket yang lebih pendek: tes aslinya {q} soal dengan nilai maksimal 100. Ketuk soal untuk melihat jawaban yang benar dan pembahasannya.',
  },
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

/** CSCA_RIGHT names a CSCA paper's one score part, the questions answered right, as the report and history show it. */
export const CSCA_RIGHT = '答对';

/** cscaPaperTitle names a CSCA paper the same way on its card's history, its run and its report. */
export const cscaPaperTitle = (paper: CscaPaper): string =>
  `CSCA ${CSCA_SUBJECTS[paper.subject].zh} · ${paper.source === CscaSource.OfficialSample ? '官方样题' : '练习卷'}`;
