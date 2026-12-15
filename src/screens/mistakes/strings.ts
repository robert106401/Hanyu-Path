import { readTag, type Tag } from '../../content/grammarTags';
import { grammarTitle } from '../../grammar/book';
import type { Locale } from '../../content/types';
import { t } from '../../i18n';

const STRINGS = {
  mistakes: { en: 'Mistakes', id: 'Kesalahan' },
  weakSpots: { en: 'Weak spots', id: 'Titik lemah' },
  weakSpotsHint: { en: 'From your answers in the last 30 days', id: 'Dari jawabanmu 30 hari terakhir' },
  noWeakSpots: { en: 'No weak spots right now.', id: 'Belum ada titik lemah saat ini.' },
  noWeakSpotsHint: {
    en: 'Weak spots appear when a grammar point or question type keeps tripping you up.',
    id: 'Titik lemah muncul kalau satu tata bahasa atau jenis soal sering membuatmu salah.',
  },
  grammar: { en: 'Grammar', id: 'Tata bahasa' },
  questionType: { en: 'Question type', id: 'Jenis soal' },
  wrongOf: { en: '{wrong} of {total} wrong', id: '{wrong} dari {total} salah' },
  inBook: { en: '{n} in your mistake book', id: '{n} di buku kesalahan' },
  practiseWeak: { en: 'Practise weak spots · {n} questions', id: 'Latih titik lemah · {n} soal' },
  practiseOne: { en: 'Practise {name}', id: 'Latih {name}' },
  mistakeBook: { en: 'Mistake book', id: 'Buku kesalahan' },
  all: { en: 'All', id: 'Semua' },
  words: { en: 'Words', id: 'Kata' },
  practiseThese: { en: 'Practise these · {n}', id: 'Latih ini · {n}' },
  emptyBook: { en: 'No mistakes yet. Questions you miss will land here.', id: 'Belum ada kesalahan. Soal yang salah akan masuk ke sini.' },
  emptyFilter: { en: 'Nothing here under this filter.', id: 'Tidak ada soal dengan filter ini.' },
  roundFinished: { en: 'Round finished', id: 'Putaran selesai' },
  rightOf: { en: '{right} of {total} right', id: '{right} dari {total} benar' },
  gettingBetter: { en: 'Getting better', id: 'Makin baik' },
  stillTricky: { en: 'Still tricky', id: 'Masih sulit' },
  cleared: { en: '{n} mistakes cleared from your book', id: '{n} kesalahan dihapus dari bukumu' },
  clearedOne: { en: '1 mistake cleared from your book', id: '1 kesalahan dihapus dari bukumu' },
  anotherRound: { en: 'Another round', id: 'Putaran lagi' },
  done: { en: 'Done', id: 'Selesai' },
  newWeakSpot: { en: 'New weak spot: {name}', id: 'Titik lemah baru: {name}' },
  seeWeakSpots: { en: 'See weak spots', id: 'Lihat titik lemah' },
  practiseSection: { en: 'Practise', id: 'Latih' },
  lostMost: { en: 'Where you lost the most', id: 'Bagian dengan nilai terendah' },
  lostMostHint: {
    en: 'Practise this question type with questions from the lessons you have done.',
    id: 'Latih jenis soal ini dengan soal dari pelajaran yang sudah kamu selesaikan.',
  },
} as const;

/** WeakStringKey names every string of the mistake page and weak-spot practice. */
export type WeakStringKey = keyof typeof STRINGS;

/** wt looks up a mistake-page string and fills in {placeholders}. */
export function wt(locale: Locale, key: WeakStringKey, vars: Record<string, string | number> = {}): string {
  return STRINGS[key][locale].replace(/\{(\w+)\}/g, (_, name: string) => String(vars[name] ?? ''));
}

/** tagName is the learner-facing name of a tag: the grammar book's title, or the question type. */
export function tagName(tag: Tag, locale: Locale): string {
  const ref = readTag(tag);
  if (!ref) return tag;
  return ref.kind === 'grammar' ? grammarTitle(ref.point, locale) : t(locale, ref.skill);
}

/** tagCategory says what kind of thing a tag names, shown small above its name. */
export const tagCategory = (tag: Tag, locale: Locale): string =>
  wt(locale, readTag(tag)?.kind === 'grammar' ? 'grammar' : 'questionType');
