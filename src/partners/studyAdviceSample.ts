import { DeadlineKind, type StudyLibrary } from './studyAdvice';

/**
 * SAMPLE_STUDY_LIBRARY is a made-up library for design previews only: it shows how UPER's entries
 * will look before UPER supplies real ones. Every name is fictional (Haichuan University is the
 * study line's story university) and every entry is labelled "Sample" on screen. It is shown only
 * when the page is opened with ?preview=study, never to learners by default.
 */
export const SAMPLE_STUDY_LIBRARY: StudyLibrary = {
  sample: true,
  updated: '2026-12-16',
  scholarships: [
    {
      id: 'sample-full',
      name: { en: 'Haichuan University full scholarship', id: 'Beasiswa penuh Universitas Haichuan' },
      sponsor: { en: 'Haichuan University', id: 'Universitas Haichuan' },
      degrees: ['bachelor', 'master'],
      covers: { en: 'Tuition, housing and a monthly allowance', id: 'Biaya kuliah, asrama, dan uang saku bulanan' },
      minHsk: 4,
      deadline: { kind: DeadlineKind.Date, date: '2027-03-31' },
      url: 'https://uperedu.com',
      checked: '2026-12-16',
    },
    {
      id: 'sample-tuition',
      name: { en: 'Haichuan University tuition award', id: 'Bantuan biaya kuliah Universitas Haichuan' },
      sponsor: { en: 'Haichuan University', id: 'Universitas Haichuan' },
      degrees: ['bachelor'],
      covers: { en: 'Half of the tuition fee', id: 'Separuh biaya kuliah' },
      minHsk: 3,
      deadline: { kind: DeadlineKind.Rolling },
      url: 'https://uperedu.com',
      checked: '2026-12-16',
    },
    {
      id: 'sample-language',
      name: { en: 'One-year Chinese study award', id: 'Beasiswa belajar Mandarin satu tahun' },
      sponsor: { en: 'Haichuan University', id: 'Universitas Haichuan' },
      degrees: ['language'],
      covers: { en: 'Tuition and housing', id: 'Biaya kuliah dan asrama' },
      minHsk: null,
      deadline: { kind: DeadlineKind.Date, date: '2027-04-30' },
      url: 'https://uperedu.com',
      checked: '2026-12-16',
    },
  ],
  universities: [
    {
      id: 'sample-haichuan',
      zh: '海川大学',
      name: { en: 'Haichuan University', id: 'Universitas Haichuan' },
      city: { en: 'Hangzhou', id: 'Hangzhou' },
      majors: [
        { en: 'Economics', id: 'Ekonomi' },
        { en: 'Computer science', id: 'Ilmu komputer' },
        { en: 'Chinese language', id: 'Bahasa Mandarin' },
      ],
      teaching: { en: 'Taught in Chinese', id: 'Diajarkan dalam bahasa Mandarin' },
      minHsk: 4,
      url: 'https://uperedu.com',
      checked: '2026-12-16',
    },
  ],
  news: [
    {
      id: 'sample-news',
      title: { en: 'How UPER posts an admission update', id: 'Contoh kabar penerimaan dari UPER' },
      summary: {
        en: 'Each update says what changed, for whom, and links the official notice it comes from.',
        id: 'Setiap kabar menjelaskan apa yang berubah, untuk siapa, dan menautkan pengumuman resminya.',
      },
      date: '2026-12-16',
      source: 'https://uperedu.com',
    },
  ],
};
