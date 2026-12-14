import { COURSE } from './course';
import { LIFE_EAT_MENU } from './tracks/life-eat-menu';
import { LIFE_GO_METRO } from './tracks/life-go-metro';
import { LIFE_STAY_HOTEL } from './tracks/life-stay-hotel';
import { LIFE_CARE_PHARMACY } from './tracks/life-care-pharmacy';
import { LIFE_FRIENDS_ADD } from './tracks/life-friends-add';
import { LIFE_SHOP_SCAN } from './tracks/life-shop-scan';
import { LIFE_EAT_HALAL } from './tracks/life-eat-halal';
import { WORK_FIRST_DAY } from './tracks/work-first-day';
import { WORK_1F_TASKS } from './tracks/work-1f-tasks';
import { WORK_1F_MEETING } from './tracks/work-1f-meeting';
import { WORK_1F_LEAVE } from './tracks/work-1f-leave';
import { WORK_1F_CHAT } from './tracks/work-1f-chat';
import { WORK_1F_DINNER } from './tracks/work-1f-dinner';
import { WORK_1F_CLIENT } from './tracks/work-1f-client';
import { WORK_2F_AD } from './tracks/work-2f-ad';
import { WORK_2F_CV } from './tracks/work-2f-cv';
import { WORK_2F_INTRO } from './tracks/work-2f-intro';
import { WORK_2F_QUESTIONS } from './tracks/work-2f-questions';
import { WORK_2F_TEST } from './tracks/work-2f-test';
import { WORK_2F_TERMS } from './tracks/work-2f-terms';
import { WORK_2F_MOCK } from './tracks/work-2f-mock';
import { WORK_2F_OFFER } from './tracks/work-2f-offer';
import { WORK_3F_REPORT } from './tracks/work-3f-report';
import { WORK_3F_PHONE } from './tracks/work-3f-phone';
import { WORK_3F_TOUR } from './tracks/work-3f-tour';
import { WORK_3F_TRIP } from './tracks/work-3f-trip';
import { WORK_3F_FORMS } from './tracks/work-3f-forms';
import { WORK_3F_TRAINING } from './tracks/work-3f-training';
import { WORK_3F_COMPLAINT } from './tracks/work-3f-complaint';
import { WORK_3F_CULTURE } from './tracks/work-3f-culture';
import { WORK_3F_REVIEW } from './tracks/work-3f-review';
import { WORK_3F_PROMOTION } from './tracks/work-3f-promotion';
import type { Gloss, HskLevel, Unit } from './types';

/**
 * LineId names each learning line on the home screen's line map. The HSK line is the trunk
 * that teaches the system; the life and work lines branch off it to put Chinese to use.
 */
export const LineId = { Hsk: 'hsk', Life: 'life', Work: 'work' } as const;
export type LineId = (typeof LineId)[keyof typeof LineId];

/** LineStop is one stop on a branch line: a scene or unit, built (unit) or still planned. */
export type LineStop = { id: string; title: Gloss; level: HskLevel; unit?: Unit };

/** LineSection groups a branch line's stops: a district of the life town, a floor of the work tower. */
export type LineSection = { id: string; name: Gloss; icon: string; stops: readonly LineStop[] };

/** Line describes one branch line: its colour, the HSK level it branches off at, and its sections. */
export type Line = {
  id: LineId;
  name: Gloss;
  tagline: Gloss;
  color: string;
  edge: string;
  soft: string;
  /** opensAfter is the HSK level whose completion the line recommends; the line stays open before it. */
  opensAfter: HskLevel;
  sections: readonly LineSection[];
};

const stop = (id: string, en: string, idn: string, level: HskLevel, unit?: Unit): LineStop => ({
  id,
  title: { en, id: idn },
  level,
  unit,
});

/** LIFE is the daily-life line: six districts of a small town, four scenes each. */
export const LIFE: Line = {
  id: LineId.Life,
  name: { en: 'Daily life', id: 'Hidup sehari-hari' },
  tagline: { en: 'Real tasks, one scene at a time', id: 'Tugas nyata, satu adegan sekali jalan' },
  color: '#14A08A',
  edge: '#0E7F6C',
  soft: '#E1F4F0',
  opensAfter: 1,
  sections: [
    {
      id: 'eat',
      name: { en: 'Eat', id: 'Makan' },
      icon: '🍜',
      stops: [
        stop(LIFE_EAT_MENU.id, LIFE_EAT_MENU.title.en, LIFE_EAT_MENU.title.id, 1, LIFE_EAT_MENU),
        stop(LIFE_EAT_HALAL.id, LIFE_EAT_HALAL.title.en, LIFE_EAT_HALAL.title.id, 3, LIFE_EAT_HALAL),
        stop('life-eat-tea', 'Milk tea, less sugar', 'Teh susu, kurang gula', 2),
        stop('life-eat-delivery', 'Order a delivery', 'Pesan antar makanan', 3),
      ],
    },
    {
      id: 'go',
      name: { en: 'Go', id: 'Jalan' },
      icon: '🚇',
      stops: [
        stop('life-go-taxi', 'Take a taxi', 'Naik taksi', 2),
        stop(LIFE_GO_METRO.id, LIFE_GO_METRO.title.en, LIFE_GO_METRO.title.id, 3, LIFE_GO_METRO),
        stop('life-go-train', 'Take the high-speed train', 'Naik kereta cepat', 3),
        stop('life-go-airport', 'Arrive at the airport', 'Tiba di bandara', 3),
      ],
    },
    {
      id: 'stay',
      name: { en: 'Stay', id: 'Tinggal' },
      icon: '🏨',
      stops: [
        stop(LIFE_STAY_HOTEL.id, LIFE_STAY_HOTEL.title.en, LIFE_STAY_HOTEL.title.id, 3, LIFE_STAY_HOTEL),
        stop('life-stay-repair', 'Get something fixed', 'Minta perbaikan', 3),
        stop('life-stay-rent', 'Rent a flat', 'Menyewa apartemen', 4),
        stop('life-stay-neighbour', 'Get on with neighbours', 'Akrab dengan tetangga', 3),
      ],
    },
    {
      id: 'shop',
      name: { en: 'Shop', id: 'Belanja' },
      icon: '🛒',
      stops: [
        stop('life-shop-store', 'At the convenience store', 'Di minimarket', 1),
        stop(LIFE_SHOP_SCAN.id, LIFE_SHOP_SCAN.title.en, LIFE_SHOP_SCAN.title.id, 4, LIFE_SHOP_SCAN),
        stop('life-shop-return', 'Return something', 'Mengembalikan barang', 3),
        stop('life-shop-parcel', 'Send a parcel', 'Mengirim paket', 4),
      ],
    },
    {
      id: 'care',
      name: { en: 'Health', id: 'Sehat' },
      icon: '💊',
      stops: [
        stop(LIFE_CARE_PHARMACY.id, LIFE_CARE_PHARMACY.title.en, LIFE_CARE_PHARMACY.title.id, 3, LIFE_CARE_PHARMACY),
        stop('life-care-doctor', 'See a doctor', 'Ke dokter', 3),
        stop('life-care-allergy', 'Allergies and first aid', 'Alergi dan P3K', 3),
        stop('life-care-label', 'Read a medicine box', 'Membaca kemasan obat', 4),
      ],
    },
    {
      id: 'friends',
      name: { en: 'Friends', id: 'Teman' },
      icon: '☕',
      stops: [
        stop(LIFE_FRIENDS_ADD.id, LIFE_FRIENDS_ADD.title.en, LIFE_FRIENDS_ADD.title.id, 3, LIFE_FRIENDS_ADD),
        stop('life-friends-visit', "Visit a friend's home", 'Bertamu ke rumah teman', 3),
        stop('life-friends-festival', 'Festival greetings', 'Ucapan hari raya', 3),
        stop('life-friends-phone', 'Lost your phone', 'Ponsel hilang', 3),
      ],
    },
  ],
};

/** WORK is the work line: Dewi's career in a Chinese company, one floor of an office tower per stage. */
export const WORK: Line = {
  id: LineId.Work,
  name: { en: 'Work', id: 'Kerja' },
  tagline: { en: 'Get a job in a Chinese company', id: 'Kerja di perusahaan Tiongkok' },
  color: '#3D5A99',
  edge: '#2C4476',
  soft: '#E8EDF7',
  opensAfter: 3,
  sections: [
    {
      id: '1f',
      name: { en: '1F First job', id: '1F Kerja pertama' },
      icon: '1F',
      stops: [
        stop(WORK_FIRST_DAY.id, WORK_FIRST_DAY.title.en, WORK_FIRST_DAY.title.id, 3, WORK_FIRST_DAY),
        stop(WORK_1F_TASKS.id, WORK_1F_TASKS.title.en, WORK_1F_TASKS.title.id, 3, WORK_1F_TASKS),
        stop(WORK_1F_MEETING.id, WORK_1F_MEETING.title.en, WORK_1F_MEETING.title.id, 3, WORK_1F_MEETING),
        stop(WORK_1F_LEAVE.id, WORK_1F_LEAVE.title.en, WORK_1F_LEAVE.title.id, 3, WORK_1F_LEAVE),
        stop(WORK_1F_CHAT.id, WORK_1F_CHAT.title.en, WORK_1F_CHAT.title.id, 3, WORK_1F_CHAT),
        stop(WORK_1F_DINNER.id, WORK_1F_DINNER.title.en, WORK_1F_DINNER.title.id, 3, WORK_1F_DINNER),
        stop(WORK_1F_CLIENT.id, WORK_1F_CLIENT.title.en, WORK_1F_CLIENT.title.id, 3, WORK_1F_CLIENT),
      ],
    },
    {
      id: '2f',
      name: { en: '2F Job hunt', id: '2F Cari kerja' },
      icon: '2F',
      stops: [
        stop(WORK_2F_AD.id, WORK_2F_AD.title.en, WORK_2F_AD.title.id, 4, WORK_2F_AD),
        stop(WORK_2F_CV.id, WORK_2F_CV.title.en, WORK_2F_CV.title.id, 4, WORK_2F_CV),
        stop(WORK_2F_INTRO.id, WORK_2F_INTRO.title.en, WORK_2F_INTRO.title.id, 4, WORK_2F_INTRO),
        stop(WORK_2F_QUESTIONS.id, WORK_2F_QUESTIONS.title.en, WORK_2F_QUESTIONS.title.id, 4, WORK_2F_QUESTIONS),
        stop(WORK_2F_TEST.id, WORK_2F_TEST.title.en, WORK_2F_TEST.title.id, 4, WORK_2F_TEST),
        stop(WORK_2F_TERMS.id, WORK_2F_TERMS.title.en, WORK_2F_TERMS.title.id, 4, WORK_2F_TERMS),
        stop(WORK_2F_MOCK.id, WORK_2F_MOCK.title.en, WORK_2F_MOCK.title.id, 4, WORK_2F_MOCK),
        stop(WORK_2F_OFFER.id, WORK_2F_OFFER.title.en, WORK_2F_OFFER.title.id, 4, WORK_2F_OFFER),
      ],
    },
    {
      id: '3f',
      name: { en: '3F On the job', id: '3F Di tempat kerja' },
      icon: '3F',
      stops: [
        stop(WORK_3F_REPORT.id, WORK_3F_REPORT.title.en, WORK_3F_REPORT.title.id, 4, WORK_3F_REPORT),
        stop(WORK_3F_PHONE.id, WORK_3F_PHONE.title.en, WORK_3F_PHONE.title.id, 4, WORK_3F_PHONE),
        stop(WORK_3F_TOUR.id, WORK_3F_TOUR.title.en, WORK_3F_TOUR.title.id, 4, WORK_3F_TOUR),
        stop(WORK_3F_TRIP.id, WORK_3F_TRIP.title.en, WORK_3F_TRIP.title.id, 4, WORK_3F_TRIP),
        stop(WORK_3F_FORMS.id, WORK_3F_FORMS.title.en, WORK_3F_FORMS.title.id, 4, WORK_3F_FORMS),
        stop(WORK_3F_TRAINING.id, WORK_3F_TRAINING.title.en, WORK_3F_TRAINING.title.id, 4, WORK_3F_TRAINING),
        stop(WORK_3F_COMPLAINT.id, WORK_3F_COMPLAINT.title.en, WORK_3F_COMPLAINT.title.id, 4, WORK_3F_COMPLAINT),
        stop(WORK_3F_CULTURE.id, WORK_3F_CULTURE.title.en, WORK_3F_CULTURE.title.id, 4, WORK_3F_CULTURE),
        stop(WORK_3F_REVIEW.id, WORK_3F_REVIEW.title.en, WORK_3F_REVIEW.title.id, 4, WORK_3F_REVIEW),
        stop(WORK_3F_PROMOTION.id, WORK_3F_PROMOTION.title.en, WORK_3F_PROMOTION.title.id, 4, WORK_3F_PROMOTION),
      ],
    },
  ],
};

/** LINES lists the branch lines in the order they branch off the HSK trunk. */
export const LINES: readonly Line[] = [LIFE, WORK];

/** lineOf returns the branch line with the given id. */
export const lineOf = (id: typeof LineId.Life | typeof LineId.Work): Line => (id === LineId.Life ? LIFE : WORK);

/** TRACK_UNITS lists every built life and work unit. */
export const TRACK_UNITS: readonly Unit[] = LINES.flatMap((l) => l.sections.flatMap((s) => s.stops.flatMap((st) => st.unit ?? [])));

/** ALL_UNITS is the HSK course followed by every built life and work unit, for looking lessons up by id. */
export const ALL_UNITS: readonly Unit[] = [...COURSE, ...TRACK_UNITS];
