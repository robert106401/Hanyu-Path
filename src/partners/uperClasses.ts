import type { Locale } from '../content/types';

/** ClassSize is how many learners share a UPER class: 10–15, 4–6, or one-to-one. */
export const ClassSize = {
  Standard: 'standard',
  Small: 'small',
  OneToOne: 'oneToOne',
} as const;
export type ClassSize = (typeof ClassSize)[keyof typeof ClassSize];

/** UperLevel is the HSK level a UPER class prepares for. */
export type UperLevel = 1 | 2 | 3 | 4 | 5 | 6;

/** ClassSession is one weekly slot: weekdays (0 is Sunday) and the time in WIB. */
export type ClassSession = { days: readonly number[]; time: string };

/**
 * UperClass is one live online class on UPER Education's enrolment page. Group classes have a
 * start date and weekly sessions; one-to-one courses are scheduled with an advisor instead.
 */
export type UperClass = {
  level: UperLevel;
  size: ClassSize;
  teacherFromChina: boolean;
  starts?: string;
  sessions?: readonly ClassSession[];
  /** lessons counts 45-minute lessons. */
  lessons: number;
  /** price is what a learner pays, in rupiah, as UPER listed it on UPER_CLASSES_CHECKED; UPER's page has the current one. */
  price: number;
  /** standardPrice is UPER's listed standard price when it is above price; the card then shows the saving. */
  standardPrice?: number;
  /** path is the class's own page on uperedu.com. */
  path: string;
};

/**
 * UPER_CLASSES_CHECKED is when UPER_CLASSES was copied from uperedu.com/enrollment. The list is the
 * snapshot the app shows until UPER's data feed is switched on (src/partners/uperFeed.ts); classes
 * that have started drop out on their own.
 */
export const UPER_CLASSES_CHECKED = '2026-12-14';

/** UPER_CLASSES lists UPER's group classes by start date, then its one-to-one courses. */
export const UPER_CLASSES: readonly UperClass[] = [
  {
    level: 4,
    size: ClassSize.Standard,
    teacherFromChina: true,
    starts: '2026-12-15',
    sessions: [{ days: [2, 4], time: '19:00–20:30' }],
    lessons: 84,
    price: 8316000,
    path: 'enrollment/b99770f3-7791-4b04-9751-8ecaef2e676a',
  },
  {
    level: 2,
    size: ClassSize.Standard,
    teacherFromChina: true,
    starts: '2026-12-17',
    sessions: [{ days: [1, 4], time: '19:00–20:30' }],
    lessons: 24,
    price: 2376000,
    path: 'enrollment/95bda6be-3e82-4e3f-8097-9317c22195ed',
  },
  {
    level: 1,
    size: ClassSize.Standard,
    teacherFromChina: false,
    starts: '2026-12-17',
    sessions: [{ days: [2, 4], time: '20:00–21:30' }],
    lessons: 23,
    price: 920000,
    path: 'enrollment/ac11eccb-421f-4efa-bdee-bf1cbe37d36f',
  },
  {
    level: 3,
    size: ClassSize.Small,
    teacherFromChina: true,
    starts: '2026-12-19',
    sessions: [{ days: [6, 0], time: '15:00–16:30' }],
    lessons: 42,
    price: 6300000,
    standardPrice: 8400000,
    path: 'enrollment/411d8a59-9f8c-4be4-a23e-acd166828b57',
  },
  {
    level: 2,
    size: ClassSize.Small,
    teacherFromChina: true,
    starts: '2026-12-19',
    sessions: [{ days: [6, 0], time: '15:00–16:30' }],
    lessons: 24,
    price: 3600000,
    standardPrice: 4800000,
    path: 'enrollment/7cef8183-bf23-4793-8b2b-d16fd1d1c1d4',
  },
  {
    level: 4,
    size: ClassSize.Small,
    teacherFromChina: true,
    starts: '2026-12-26',
    sessions: [{ days: [6, 0], time: '15:00–16:30' }],
    lessons: 84,
    price: 12600000,
    standardPrice: 16800000,
    path: 'enrollment/182e7cf2-fbe9-44a4-9e50-c2d1cd22f6f7',
  },
  {
    level: 1,
    size: ClassSize.Standard,
    teacherFromChina: false,
    starts: '2027-01-11',
    sessions: [{ days: [1, 3, 4], time: '19:00–19:45' }],
    lessons: 23,
    price: 920000,
    standardPrice: 1150000,
    path: 'enrollment/be0eef7f-43fb-4033-bffc-c76fbf9f0cf5',
  },
  {
    level: 1,
    size: ClassSize.Standard,
    teacherFromChina: false,
    starts: '2027-01-12',
    sessions: [{ days: [2, 5], time: '19:00–20:30' }],
    lessons: 23,
    price: 920000,
    standardPrice: 1150000,
    path: 'enrollment/df102bd7-97d7-46e3-ada4-1a4ca5fe40eb',
  },
  {
    level: 1,
    size: ClassSize.Standard,
    teacherFromChina: false,
    starts: '2027-01-16',
    sessions: [{ days: [6, 0], time: '15:00–16:30' }],
    lessons: 23,
    price: 920000,
    standardPrice: 1150000,
    path: 'enrollment/20ceeaac-f532-4938-83a2-8afd8aeb5ce4',
  },
  {
    level: 3,
    size: ClassSize.Small,
    teacherFromChina: true,
    starts: '2027-01-16',
    sessions: [{ days: [6, 0], time: '15:00–16:30' }],
    lessons: 42,
    price: 6300000,
    standardPrice: 8400000,
    path: 'enrollment/92e817df-0a63-43c4-8866-06a7b61a5d6b',
  },
  {
    level: 2,
    size: ClassSize.Small,
    teacherFromChina: true,
    starts: '2027-01-16',
    sessions: [{ days: [6, 0], time: '15:00–16:30' }],
    lessons: 24,
    price: 3600000,
    standardPrice: 4800000,
    path: 'enrollment/d43cc95f-6be8-4368-a1e5-c004adf8ccc6',
  },
  {
    level: 2,
    size: ClassSize.Small,
    teacherFromChina: true,
    starts: '2027-01-18',
    sessions: [{ days: [1, 3, 5], time: '19:00–19:45' }],
    lessons: 24,
    price: 3600000,
    standardPrice: 4800000,
    path: 'enrollment/1c0efe89-6096-45d1-9bf7-8c7c78499e6f',
  },
  {
    level: 1,
    size: ClassSize.Small,
    teacherFromChina: false,
    starts: '2027-01-18',
    sessions: [{ days: [1, 3], time: '19:00–20:30' }],
    lessons: 23,
    price: 2760000,
    standardPrice: 3450000,
    path: 'enrollment/c239a329-bbb4-4531-a8ba-949c49a3a424',
  },
  {
    level: 3,
    size: ClassSize.Standard,
    teacherFromChina: true,
    starts: '2027-01-22',
    sessions: [
      { days: [5], time: '19:00–20:30' },
      { days: [6], time: '15:00–16:30' },
    ],
    lessons: 42,
    price: 4158000,
    standardPrice: 5040000,
    path: 'enrollment/schedule-20261118-H3-STD-25Jan',
  },
  {
    level: 4,
    size: ClassSize.Standard,
    teacherFromChina: true,
    starts: '2027-01-23',
    sessions: [{ days: [6, 0], time: '15:00–16:30' }],
    lessons: 84,
    price: 8316000,
    standardPrice: 10080000,
    path: 'enrollment/319387df-9f55-4b64-a6f9-0260be384f24',
  },
  {
    level: 1,
    size: ClassSize.Standard,
    teacherFromChina: false,
    starts: '2027-01-25',
    sessions: [{ days: [1, 3, 4], time: '19:00–19:45' }],
    lessons: 23,
    price: 920000,
    standardPrice: 1150000,
    path: 'enrollment/7cf0f8de-89a7-45b1-9f01-d23635bf3056',
  },
  {
    level: 1,
    size: ClassSize.Standard,
    teacherFromChina: false,
    starts: '2027-01-26',
    sessions: [{ days: [2, 5], time: '19:00–20:30' }],
    lessons: 23,
    price: 920000,
    standardPrice: 1150000,
    path: 'enrollment/7388f67e-9081-46c6-80ff-03604877d3ac',
  },
  {
    level: 1,
    size: ClassSize.OneToOne,
    teacherFromChina: false,
    lessons: 23,
    price: 8050000,
    standardPrice: 9200000,
    path: 'enrollment/help/one-on-one?appointment=53d2d701-a244-4cec-b9f1-6f6ef78516fc',
  },
  {
    level: 2,
    size: ClassSize.OneToOne,
    teacherFromChina: true,
    lessons: 24,
    price: 18000000,
    standardPrice: 19200000,
    path: 'enrollment/help/one-on-one?appointment=aa1e69c3-d574-4caf-a7c2-805f9d708d67',
  },
  {
    level: 3,
    size: ClassSize.OneToOne,
    teacherFromChina: true,
    lessons: 42,
    price: 31500000,
    standardPrice: 33600000,
    path: 'enrollment/help/one-on-one?appointment=e3d823a0-830e-4bcc-95a5-b643c0a2ceb3',
  },
  {
    level: 4,
    size: ClassSize.OneToOne,
    teacherFromChina: true,
    lessons: 84,
    price: 63000000,
    standardPrice: 67200000,
    path: 'enrollment/help/one-on-one?appointment=d50a3d73-3526-42be-bf0d-e7f23fae6722',
  },
];

/** upcomingClasses keeps the classes a learner can still join on a given day: group classes not yet started, and every one-to-one course. */
export const upcomingClasses = (classes: readonly UperClass[], today: string): readonly UperClass[] =>
  classes.filter((c) => !c.starts || c.starts >= today);

/** uperClassUrl opens a class's own page in the learner's language, tagged as coming from Mandarin Lines. */
export const uperClassUrl = (c: UperClass, locale: Locale): string =>
  `https://uperedu.com/${c.path}${c.path.includes('?') ? '&' : '?'}lang=${locale}&utm_source=hanyupath&utm_medium=app&utm_campaign=explore_courses`;
