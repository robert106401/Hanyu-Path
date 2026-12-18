import type { Gloss, Locale } from '../content/types';
import { PartKind, SectionKind } from './types';

const STRINGS = {
  mockExams: { en: 'Mock exams', id: 'Simulasi ujian' },
  tabExams: { en: 'Exams', id: 'Ujian' },
  startPaper: { en: 'Start', id: 'Mulai' },
  soon: { en: 'Soon', id: 'Segera' },
  lastScore: { en: 'Last {score}/{max}', id: 'Terakhir {score}/{max}' },
  bestOf: { en: 'Best {score} of {n} tries', id: 'Terbaik {score} dari {n} kali' },
  history: { en: 'History', id: 'Riwayat' },
  details: { en: 'Details', id: 'Rincian' },
  close: { en: 'Close', id: 'Tutup' },
  questionTypes: { en: 'Question types', id: 'Jenis soal' },
  tookThis: { en: 'Taken {n} times', id: 'Sudah dikerjakan {n} kali' },
  you: { en: 'You', id: 'Kamu' },
  everyone: { en: 'Average', id: 'Rata-rata' },
  paperSize: { en: '{q} questions · {m} min', id: '{q} soal · {m} mnt' },
  partCount: { en: '{n} Q', id: '{n} soal' },
  retake: { en: 'Retake', id: 'Ulangi' },
  courseUnits: { en: 'Your course: {done}/{total} units of this level', id: 'Kursusmu: {done}/{total} unit di level ini' },
  sectionSize: { en: '{q} Q · {m} min', id: '{q} soal · {m} mnt' },
  comingSoon: { en: 'Mock papers coming soon', id: 'Simulasi segera hadir' },
  mockExamsShort: { en: 'Full papers in the new HSK format.', id: 'Soal lengkap format HSK baru.' },
  mockExamsHint: {
    en: 'Full papers in the new HSK format (2026): same parts, question counts and times as the real test.',
    id: 'Soal lengkap format HSK baru (2026): bagian, jumlah soal, dan waktu sama dengan ujian asli.',
  },
  set: { en: 'Paper', id: 'Paket' },
  questions: { en: 'questions', id: 'soal' },
  minutes: { en: 'min', id: 'mnt' },
  begin: { en: 'Start the exam', id: 'Mulai ujian' },
  beginHint: {
    en: 'Listening starts right away and plays like the real recording: each question twice, no pausing. Turn your sound on.',
    id: 'Bagian mendengar langsung dimulai seperti rekaman asli: tiap soal diputar dua kali, tanpa jeda. Nyalakan suara.',
  },
  beginHintOnce: {
    en: 'Listening starts right away and plays like the real recording: each question once, no pausing. Turn your sound on.',
    id: 'Bagian mendengar langsung dimulai seperti rekaman asli: tiap soal diputar sekali, tanpa jeda. Nyalakan suara.',
  },
  quit: { en: 'Leave exam', id: 'Keluar ujian' },
  leaveTitle: { en: 'Leave the mock exam?', id: 'Keluar dari simulasi ujian?' },
  leaveBody: {
    en: "You've answered {n} of {total} questions. If you leave now, your answers are discarded and the exam is not scored.",
    id: 'Kamu sudah menjawab {n} dari {total} soal. Kalau keluar sekarang, jawabanmu dihapus dan ujian tidak dinilai.',
  },
  leaveDiscard: { en: 'Leave and discard', id: 'Keluar dan hapus jawaban' },
  example: { en: 'Example', id: 'Contoh' },
  exampleNote: {
    en: 'This shows how the part works. The answer is already marked: nothing to answer here.',
    id: 'Ini contoh cara mengerjakan bagian ini. Jawabannya sudah ditandai: tidak perlu dijawab.',
  },
  startQuestions: { en: 'Start questions {range}', id: 'Mulai soal {range}' },
  allAnswers: { en: 'All', id: 'Semua' },
  wrongAnswers: { en: 'Wrong', id: 'Salah' },
  playing: { en: 'Playing', id: 'Diputar' },
  playingOf: { en: 'Play {n} of {of}', id: 'Putaran {n} dari {of}' },
  nextIn: { en: 'Next in {s}s', id: 'Berikutnya {s} dtk' },
  noWrong: { en: 'No wrong answers. Well done!', id: 'Tidak ada jawaban salah. Hebat!' },
  next: { en: 'Next', id: 'Berikutnya' },
  nextQuestion: { en: 'Next question', id: 'Soal berikutnya' },
  recordingEnded: { en: 'Recording ended', id: 'Rekaman selesai' },
  previous: { en: 'Previous', id: 'Sebelumnya' },
  finishSection: { en: 'Finish section', id: 'Selesai bagian' },
  finishExam: { en: 'Hand in', id: 'Kumpulkan' },
  nowPlaying: { en: 'Recording is playing', id: 'Rekaman sedang diputar' },
  listeningBlanks: {
    en: 'The recording has ended. Unanswered: {n}. Answer now, or finish the section.',
    id: 'Rekaman selesai. Belum dijawab: {n}. Jawab sekarang, atau selesaikan bagian ini.',
  },
  question: { en: 'Question', id: 'Soal' },
  typeHere: { en: 'Type here', id: 'Ketik di sini' },
  writeSentence: { en: 'Write your sentence', id: 'Tulis kalimatmu' },
  writeEssay: { en: 'Write your essay here', id: 'Tulis karanganmu di sini' },
  characters: { en: 'characters', id: 'karakter' },
  essayNote: {
    en: 'The essay cannot be marked here: it counts if it reaches the length. Compare it with the reference answer, or ask a teacher.',
    id: 'Karangan tidak bisa dinilai di sini: dihitung jika panjangnya cukup. Bandingkan dengan contoh jawaban, atau tanyakan guru.',
  },
  reference: { en: 'Reference answer', id: 'Contoh jawaban' },
  sentenceNote: {
    en: 'Sentences are marked loosely: counted if they use the word, are long enough and end with 。？or！. Compare with the reference answer.',
    id: 'Kalimat dinilai longgar: dihitung jika memakai kata itu, cukup panjang, dan diakhiri 。？atau！. Bandingkan dengan contoh jawaban.',
  },
  report: { en: 'Score report', id: 'Laporan nilai' },
  total: { en: 'Total', id: 'Total' },
  unofficial: {
    en: 'Estimated score: each section is out of 100 by the share of correct answers. The official score scale and pass mark for the new HSK have not been published.',
    id: 'Nilai perkiraan: tiap bagian bernilai 100 menurut persentase jawaban benar. Skala nilai dan batas lulus resmi HSK baru belum diumumkan.',
  },
  yourAnswer: { en: 'Your answer', id: 'Jawabanmu' },
  answerKey: { en: 'Answer', id: 'Kunci' },
  noAnswer: { en: '—', id: '—' },
  transcript: { en: 'Recording', id: 'Rekaman' },
  tryAgain: { en: 'Retake', id: 'Ulangi' },
  done: { en: 'Done', id: 'Selesai' },
  correctCount: { en: 'correct', id: 'benar' },
} as const satisfies Record<string, Gloss>;

/** ExamStringKey names a mock-exam interface string. */
export type ExamStringKey = keyof typeof STRINGS;

/** et returns a mock-exam interface string in the learner's language. */
export const et = (locale: Locale, key: ExamStringKey, vars: Record<string, string | number> = {}): string =>
  STRINGS[key][locale].replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? ''));

/** SECTION_NAMES gives each section's name as printed on the paper, with a translation. */
export const SECTION_NAMES: Record<SectionKind, { zh: string; gloss: Gloss }> = {
  [SectionKind.Listening]: { zh: '听力', gloss: { en: 'Listening', id: 'Mendengar' } },
  [SectionKind.Reading]: { zh: '阅读', gloss: { en: 'Reading', id: 'Membaca' } },
  [SectionKind.Writing]: { zh: '书写', gloss: { en: 'Writing', id: 'Menulis' } },
};

/** sectionName names a section as that level's paper prints it: the writing section is 书写 up to HSK 3 and 写作 from HSK 4. */
export const sectionName = (kind: SectionKind, level: number): { zh: string; gloss: Gloss } =>
  kind === SectionKind.Writing && level >= 4 ? { ...SECTION_NAMES[kind], zh: '写作' } : SECTION_NAMES[kind];

/** PART_HINTS tells the learner what to do in each part, in their language. */
export const PART_HINTS: Record<PartKind, Gloss> = {
  [PartKind.ListenPicture]: { en: 'Listen and choose the matching picture.', id: 'Dengarkan dan pilih gambar yang sesuai.' },
  [PartKind.ListenReply]: { en: 'Listen to the question and choose the best reply.', id: 'Dengarkan pertanyaan dan pilih jawaban yang paling tepat.' },
  [PartKind.ListenMatch]: { en: 'Listen to each dialogue and choose its picture.', id: 'Dengarkan tiap dialog dan pilih gambarnya.' },
  [PartKind.ListenQuestion]: { en: 'Listen, then answer the question.', id: 'Dengarkan, lalu jawab pertanyaannya.' },
  [PartKind.ReadMatchPicture]: { en: 'Choose the picture that matches each sentence.', id: 'Pilih gambar yang sesuai dengan tiap kalimat.' },
  [PartKind.ReadMatchReply]: { en: 'Choose the reply that matches each sentence.', id: 'Pilih jawaban yang cocok untuk tiap kalimat.' },
  [PartKind.FillBlank]: { en: 'Choose the word that fills each gap.', id: 'Pilih kata untuk mengisi tiap titik-titik.' },
  [PartKind.ReadQuestion]: { en: 'Read, then answer the ★ question.', id: 'Baca, lalu jawab pertanyaan ★.' },
  [PartKind.Component]: { en: 'Choose the missing part of each character.', id: 'Pilih bagian karakter yang hilang.' },
  [PartKind.WriteHanzi]: { en: 'Write the character for the pinyin.', id: 'Tulis karakter sesuai pinyinnya.' },
  [PartKind.ListenPassage]: { en: 'Listen, then answer the questions.', id: 'Dengarkan, lalu jawab pertanyaannya.' },
  [PartKind.ReadPassage]: { en: 'Read each passage and answer the ★ questions.', id: 'Baca tiap bacaan dan jawab pertanyaan ★.' },
  [PartKind.WriteSentence]: { en: 'Look at the picture and write a sentence with the word.', id: 'Lihat gambar dan tulis kalimat dengan kata itu.' },
  [PartKind.Cloze]: { en: 'Choose the sentence that fills each numbered gap.', id: 'Pilih kalimat untuk mengisi tiap titik-titik bernomor.' },
  [PartKind.WriteEssay]: { en: 'Write a short essay on the topic.', id: 'Tulis karangan pendek sesuai topik.' },
  [PartKind.ClozePick]: { en: 'Choose the word or sentence that fills each numbered gap.', id: 'Pilih kata atau kalimat untuk mengisi tiap titik-titik bernomor.' },
  [PartKind.Order]: { en: 'Put the paragraphs in order: choose the one that comes at each number.', id: 'Urutkan paragraf: pilih paragraf yang tepat untuk tiap nomor.' },
};

/** PART_LABELS names each question type in a few words, for the paper cards' breakdown. */
export const PART_LABELS: Record<PartKind, Gloss> = {
  [PartKind.ListenPicture]: { en: 'Pick the picture', id: 'Pilih gambar' },
  [PartKind.ListenReply]: { en: 'Pick the reply', id: 'Pilih jawaban' },
  [PartKind.ListenMatch]: { en: 'Match dialogues to pictures', id: 'Cocokkan dialog dengan gambar' },
  [PartKind.ListenQuestion]: { en: 'Answer the question', id: 'Jawab pertanyaan' },
  [PartKind.ReadMatchPicture]: { en: 'Match sentences to pictures', id: 'Cocokkan kalimat dengan gambar' },
  [PartKind.ReadMatchReply]: { en: 'Match the replies', id: 'Cocokkan jawaban' },
  [PartKind.FillBlank]: { en: 'Fill the gap with a word', id: 'Isi kata yang hilang' },
  [PartKind.ReadQuestion]: { en: 'Read and answer ★', id: 'Baca dan jawab ★' },
  [PartKind.Component]: { en: 'Complete the character', id: 'Lengkapi karakter' },
  [PartKind.WriteHanzi]: { en: 'Write the character', id: 'Tulis karakter' },
  [PartKind.ListenPassage]: { en: 'Passages and questions', id: 'Bacaan dan pertanyaan' },
  [PartKind.ReadPassage]: { en: 'Passages and ★ questions', id: 'Bacaan dan pertanyaan ★' },
  [PartKind.WriteSentence]: { en: 'Write a sentence for the picture', id: 'Tulis kalimat untuk gambar' },
  [PartKind.Cloze]: { en: 'Fill gaps with sentences', id: 'Isi dengan kalimat' },
  [PartKind.WriteEssay]: { en: 'Write an essay', id: 'Tulis karangan' },
  [PartKind.ClozePick]: { en: 'Fill each gap (4 options)', id: 'Isi tiap titik (4 pilihan)' },
  [PartKind.Order]: { en: 'Put paragraphs in order', id: 'Urutkan paragraf' },
};

/** LEVEL_NAMES gives each HSK level's name as printed on the paper: 一级, 二级 … */
export const LEVEL_NAMES: Record<number, string> = { 1: '一级', 2: '二级', 3: '三级', 4: '四级', 5: '五级', 6: '六级' };

/** PART_NUMERALS names parts as the paper does: 第一部分 … */
export const PART_NUMERALS = ['一', '二', '三', '四'] as const;

/** SET_NAMES names papers as 第一套, 第二套 … */
export const SET_NAMES = ['一', '二', '三', '四', '五', '六'] as const;
