import { COURSE } from './course';
import { LIFE_EAT_MENU } from './tracks/life-eat-menu';
import { LIFE_GO_METRO } from './tracks/life-go-metro';
import { LIFE_GO_TAXI } from './tracks/life-go-taxi';
import { LIFE_GO_TRAIN } from './tracks/life-go-train';
import { LIFE_GO_AIRPORT } from './tracks/life-go-airport';
import { LIFE_STAY_HOTEL } from './tracks/life-stay-hotel';
import { LIFE_STAY_REPAIR } from './tracks/life-stay-repair';
import { LIFE_STAY_RENT } from './tracks/life-stay-rent';
import { LIFE_STAY_NEIGHBOUR } from './tracks/life-stay-neighbour';
import { LIFE_CARE_PHARMACY } from './tracks/life-care-pharmacy';
import { LIFE_CARE_DOCTOR } from './tracks/life-care-doctor';
import { LIFE_CARE_ALLERGY } from './tracks/life-care-allergy';
import { LIFE_CARE_LABEL } from './tracks/life-care-label';
import { LIFE_FRIENDS_ADD } from './tracks/life-friends-add';
import { LIFE_SHOP_STORE } from './tracks/life-shop-store';
import { LIFE_FRIENDS_VISIT } from './tracks/life-friends-visit';
import { LIFE_FRIENDS_FESTIVAL } from './tracks/life-friends-festival';
import { LIFE_FRIENDS_PHONE } from './tracks/life-friends-phone';
import { LIFE_SHOP_SCAN } from './tracks/life-shop-scan';
import { LIFE_SHOP_RETURN } from './tracks/life-shop-return';
import { LIFE_SHOP_PARCEL } from './tracks/life-shop-parcel';
import { LIFE_EAT_HALAL } from './tracks/life-eat-halal';
import { LIFE_EAT_TEA } from './tracks/life-eat-tea';
import { LIFE_EAT_DELIVERY } from './tracks/life-eat-delivery';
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
import { STUDY_APPLY_FAIR } from './tracks/study-apply-fair';
import { STUDY_APPLY_PAPERS } from './tracks/study-apply-papers';
import { STUDY_APPLY_PLAN } from './tracks/study-apply-plan';
import { STUDY_APPLY_TEST } from './tracks/study-apply-test';
import { STUDY_APPLY_INTERVIEW } from './tracks/study-apply-interview';
import { STUDY_APPLY_VISA } from './tracks/study-apply-visa';
import { STUDY_APPLY_GUIDE } from './tracks/study-apply-guide';
import { STUDY_ARRIVE_AIRPORT } from './tracks/study-arrive-airport';
import { STUDY_ARRIVE_CARDS } from './tracks/study-arrive-cards';
import { STUDY_ARRIVE_COURSES } from './tracks/study-arrive-courses';
import { STUDY_ARRIVE_ENROL } from './tracks/study-arrive-enrol';
import { STUDY_ARRIVE_HALAL } from './tracks/study-arrive-halal';
import { STUDY_ARRIVE_PERMIT } from './tracks/study-arrive-permit';
import { STUDY_ARRIVE_ROOM } from './tracks/study-arrive-room';
import { STUDY_ARRIVE_WEEK } from './tracks/study-arrive-week';
import { CSCA_CHINESE_HANZI } from './tracks/csca-chinese-hanzi';
import { CSCA_CHINESE_LOGIC } from './tracks/csca-chinese-logic';
import { CSCA_CHINESE_WORDS } from './tracks/csca-chinese-words';
import { STUDY_CLASS_LIBRARY } from './tracks/study-class-library';
import { STUDY_CLASS_EXAMS } from './tracks/study-class-exams';
import { STUDY_CLASS_TALK } from './tracks/study-class-talk';
import { STUDY_CLASS_FIRST } from './tracks/study-class-first';
import { STUDY_CLASS_ASK } from './tracks/study-class-ask';
import { STUDY_CLASS_EMAIL } from './tracks/study-class-email';
import { STUDY_CLASS_GROUP } from './tracks/study-class-group';
import { CSCA_CHINESE_READING } from './tracks/csca-chinese-reading';
import { CSCA_CHINESE_TIMED } from './tracks/csca-chinese-timed';
import { STUDY_ACADEMIC_LECTURE } from './tracks/study-academic-lecture';
import { STUDY_ACADEMIC_TEXTBOOK } from './tracks/study-academic-textbook';
import { STUDY_ACADEMIC_LAB } from './tracks/study-academic-lab';
import { STUDY_ACADEMIC_ARTICLE } from './tracks/study-academic-article';
import { STUDY_ACADEMIC_DISCUSS } from './tracks/study-academic-discuss';
import { STUDY_ACADEMIC_PAPER } from './tracks/study-academic-paper';
import { STUDY_ACADEMIC_ADVISOR } from './tracks/study-academic-advisor';
import { STUDY_ACADEMIC_FINAL } from './tracks/study-academic-final';
import { WORK_A_UNITS } from './tracks/work-a';
import { WORK_B_UNITS } from './tracks/work-b';
import { WORK_C_UNITS } from './tracks/work-c';
import { WORK_D_UNITS } from './tracks/work-d';
import type { Gloss, HskLevel, Unit } from './types';

/**
 * LineId names each learning line on the home screen's line map. The HSK line is the trunk
 * that teaches the system; CSCA is an exam line beside it; the life, work and study lines branch off
 * it to put Chinese to use.
 */
export const LineId = { Hsk: 'hsk', Csca: 'csca', Life: 'life', Work: 'work', Study: 'study' } as const;
export type LineId = (typeof LineId)[keyof typeof LineId];

/** LineStop is one stop on a branch line: a scene or unit, built (unit) or still planned. */
export type LineStop = { id: string; title: Gloss; level: HskLevel; unit?: Unit };

/** LineSection groups a branch line's stops: a district of the life town, a floor of the work tower. */
export type LineSection = {
  id: string;
  name: Gloss;
  icon: string;
  stops: readonly LineStop[];
  /** pack marks an optional role pack (a department of the work tower) rather than a stage of the story. */
  pack?: { hint: Gloss };
};

/** Line describes one branch line: its colour, the HSK level it branches off at, and its sections. */
export type Line = {
  id: LineId;
  name: Gloss;
  /** short is the name on the home screen's line switch when the full name would not fit. */
  short?: Gloss;
  tagline: Gloss;
  color: string;
  edge: string;
  soft: string;
  /** opensAfter is the HSK level whose completion the line recommends; the line stays open before it. */
  opensAfter: HskLevel;
  /** kind tells an exam line, shown beside HSK, from a line that puts Chinese to use. */
  kind: LineKind;
  sections: readonly LineSection[];
};

/** LineKind separates exam lines (HSK's peers, such as CSCA) from lines that put Chinese to use. */
export const LineKind = { Exam: 'exam', Use: 'use' } as const;
export type LineKind = (typeof LineKind)[keyof typeof LineKind];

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
  short: { en: 'Life', id: 'Harian' },
  tagline: { en: 'Real tasks, one scene at a time', id: 'Tugas nyata, satu adegan sekali jalan' },
  color: '#14A08A',
  edge: '#0E7F6C',
  soft: '#E1F4F0',
  opensAfter: 1,
  kind: LineKind.Use,
  sections: [
    {
      id: 'eat',
      name: { en: 'Eat', id: 'Makan' },
      icon: '🍜',
      stops: [
        stop(LIFE_EAT_MENU.id, LIFE_EAT_MENU.title.en, LIFE_EAT_MENU.title.id, 1, LIFE_EAT_MENU),
        stop(LIFE_EAT_HALAL.id, LIFE_EAT_HALAL.title.en, LIFE_EAT_HALAL.title.id, 3, LIFE_EAT_HALAL),
        stop(LIFE_EAT_TEA.id, LIFE_EAT_TEA.title.en, LIFE_EAT_TEA.title.id, 3, LIFE_EAT_TEA),
        stop(LIFE_EAT_DELIVERY.id, LIFE_EAT_DELIVERY.title.en, LIFE_EAT_DELIVERY.title.id, 4, LIFE_EAT_DELIVERY),
      ],
    },
    {
      id: 'go',
      name: { en: 'Go', id: 'Jalan' },
      icon: '🚇',
      stops: [
        stop(LIFE_GO_TAXI.id, LIFE_GO_TAXI.title.en, LIFE_GO_TAXI.title.id, 2, LIFE_GO_TAXI),
        stop(LIFE_GO_METRO.id, LIFE_GO_METRO.title.en, LIFE_GO_METRO.title.id, 3, LIFE_GO_METRO),
        stop(LIFE_GO_TRAIN.id, LIFE_GO_TRAIN.title.en, LIFE_GO_TRAIN.title.id, 3, LIFE_GO_TRAIN),
        stop(LIFE_GO_AIRPORT.id, LIFE_GO_AIRPORT.title.en, LIFE_GO_AIRPORT.title.id, 4, LIFE_GO_AIRPORT),
      ],
    },
    {
      id: 'stay',
      name: { en: 'Stay', id: 'Tinggal' },
      icon: '🏨',
      stops: [
        stop(LIFE_STAY_HOTEL.id, LIFE_STAY_HOTEL.title.en, LIFE_STAY_HOTEL.title.id, 3, LIFE_STAY_HOTEL),
        stop(LIFE_STAY_REPAIR.id, LIFE_STAY_REPAIR.title.en, LIFE_STAY_REPAIR.title.id, LIFE_STAY_REPAIR.level, LIFE_STAY_REPAIR),
        stop(LIFE_STAY_RENT.id, LIFE_STAY_RENT.title.en, LIFE_STAY_RENT.title.id, LIFE_STAY_RENT.level, LIFE_STAY_RENT),
        stop(LIFE_STAY_NEIGHBOUR.id, LIFE_STAY_NEIGHBOUR.title.en, LIFE_STAY_NEIGHBOUR.title.id, LIFE_STAY_NEIGHBOUR.level, LIFE_STAY_NEIGHBOUR),
      ],
    },
    {
      id: 'shop',
      name: { en: 'Shop', id: 'Belanja' },
      icon: '🛒',
      stops: [
        stop(LIFE_SHOP_STORE.id, LIFE_SHOP_STORE.title.en, LIFE_SHOP_STORE.title.id, 1, LIFE_SHOP_STORE),
        stop(LIFE_SHOP_SCAN.id, LIFE_SHOP_SCAN.title.en, LIFE_SHOP_SCAN.title.id, 4, LIFE_SHOP_SCAN),
        stop(LIFE_SHOP_RETURN.id, LIFE_SHOP_RETURN.title.en, LIFE_SHOP_RETURN.title.id, 3, LIFE_SHOP_RETURN),
        stop(LIFE_SHOP_PARCEL.id, LIFE_SHOP_PARCEL.title.en, LIFE_SHOP_PARCEL.title.id, 4, LIFE_SHOP_PARCEL),
      ],
    },
    {
      id: 'care',
      name: { en: 'Health', id: 'Sehat' },
      icon: '💊',
      stops: [
        stop(LIFE_CARE_PHARMACY.id, LIFE_CARE_PHARMACY.title.en, LIFE_CARE_PHARMACY.title.id, 3, LIFE_CARE_PHARMACY),
        stop(LIFE_CARE_DOCTOR.id, LIFE_CARE_DOCTOR.title.en, LIFE_CARE_DOCTOR.title.id, LIFE_CARE_DOCTOR.level, LIFE_CARE_DOCTOR),
        stop(LIFE_CARE_ALLERGY.id, LIFE_CARE_ALLERGY.title.en, LIFE_CARE_ALLERGY.title.id, LIFE_CARE_ALLERGY.level, LIFE_CARE_ALLERGY),
        stop(LIFE_CARE_LABEL.id, LIFE_CARE_LABEL.title.en, LIFE_CARE_LABEL.title.id, LIFE_CARE_LABEL.level, LIFE_CARE_LABEL),
      ],
    },
    {
      id: 'friends',
      name: { en: 'Friends', id: 'Teman' },
      icon: '☕',
      stops: [
        stop(LIFE_FRIENDS_ADD.id, LIFE_FRIENDS_ADD.title.en, LIFE_FRIENDS_ADD.title.id, 3, LIFE_FRIENDS_ADD),
        stop(LIFE_FRIENDS_VISIT.id, LIFE_FRIENDS_VISIT.title.en, LIFE_FRIENDS_VISIT.title.id, LIFE_FRIENDS_VISIT.level, LIFE_FRIENDS_VISIT),
        stop(LIFE_FRIENDS_FESTIVAL.id, LIFE_FRIENDS_FESTIVAL.title.en, LIFE_FRIENDS_FESTIVAL.title.id, LIFE_FRIENDS_FESTIVAL.level, LIFE_FRIENDS_FESTIVAL),
        stop(LIFE_FRIENDS_PHONE.id, LIFE_FRIENDS_PHONE.title.en, LIFE_FRIENDS_PHONE.title.id, LIFE_FRIENDS_PHONE.level, LIFE_FRIENDS_PHONE),
      ],
    },
  ],
};

/** packStops fills a role pack's planned stops with the units its own file has built so far. */
const packStops = (planned: readonly LineStop[], built: readonly Unit[]): LineStop[] =>
  planned.map((st) => {
    const unit = built.find((u) => u.id === st.id);
    return unit ? { ...st, title: unit.title, level: unit.level, unit } : st;
  });

/** WORK is the work line: Dewi's career in a Chinese company, one floor of an office tower per stage. */
export const WORK: Line = {
  id: LineId.Work,
  name: { en: 'Work', id: 'Kerja' },
  tagline: { en: 'Get a job in a Chinese company', id: 'Kerja di perusahaan Tiongkok' },
  color: '#3D5A99',
  edge: '#2C4476',
  soft: '#E8EDF7',
  opensAfter: 3,
  kind: LineKind.Use,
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
    {
      id: 'pack-a',
      name: { en: 'Office & interpreting', id: 'Kantor & penerjemah' },
      icon: 'A',
      pack: { hint: { en: 'Dewi · Jakarta office', id: 'Dewi · Kantor Jakarta' } },
      stops: packStops(
        [
          stop('work-a-docs', 'Files and documents', 'Berkas dan dokumen', 4),
          stop('work-a-minutes', 'Take meeting notes', 'Mencatat notulen rapat', 4),
          stop('work-a-email', 'Write a work email', 'Menulis email kerja', 4),
          stop('work-a-interpret', 'Challenge: interpret a meeting', 'Tantangan: menerjemahkan rapat', 4),
        ],
        WORK_A_UNITS,
      ),
    },
    {
      id: 'pack-b',
      name: { en: 'Industrial park', id: 'Kawasan industri' },
      icon: 'B',
      pack: { hint: { en: 'Adi · Sulawesi factory', id: 'Adi · Pabrik Sulawesi' } },
      stops: packStops(
        [
          stop('work-b-safety', 'Safety signs', 'Rambu keselamatan', 4),
          stop('work-b-shift', 'Hand over a shift', 'Serah terima sif', 4),
          stop('work-b-repair', 'Report a broken machine', 'Melaporkan mesin rusak', 4),
          stop('work-b-life', 'Life in the park', 'Hidup di kawasan industri', 4),
        ],
        WORK_B_UNITS,
      ),
    },
    {
      id: 'pack-c',
      name: { en: 'Hotel & retail', id: 'Hotel & ritel' },
      icon: 'C',
      pack: { hint: { en: 'Putu · Bali', id: 'Putu · Bali' } },
      stops: packStops(
        [
          stop('work-c-checkin', 'Check in Chinese guests', 'Check-in tamu Tiongkok', 4),
          stop('work-c-hotel', 'Show guests the hotel', 'Memperkenalkan hotel', 4),
          stop('work-c-shop', 'Sell in a gift shop', 'Berjualan di toko suvenir', 4),
          stop('work-c-complaint', 'Challenge: a guest complaint', 'Tantangan: keluhan tamu', 4),
        ],
        WORK_C_UNITS,
      ),
    },
    {
      id: 'pack-d',
      name: { en: 'Store sales', id: 'Penjualan toko' },
      icon: 'D',
      pack: { hint: { en: 'Budi · Jakarta showroom', id: 'Budi · Showroom Jakarta' } },
      stops: packStops(
        [
          stop('work-d-welcome', 'Welcome a customer', 'Menyambut pelanggan', 4),
          stop('work-d-compare', 'Compare models and prices', 'Membandingkan model dan harga', 4),
          stop('work-d-deal', 'Test drive and close the sale', 'Uji kemudi dan menutup penjualan', 4),
          stop('work-d-service', 'Challenge: after-sales service', 'Tantangan: layanan purnajual', 4),
        ],
        WORK_D_UNITS,
      ),
    },
  ],
};

/**
 * STUDY is the study-in-China line: Rizky and Ayu apply to a (made-up) university in Hangzhou,
 * settle in, take degree classes in Chinese and prepare for the CSCA. Each section is a place on
 * the campus map: the gate, the residence, the teaching building, the library and the exam hall.
 */
export const STUDY: Line = {
  id: LineId.Study,
  name: { en: 'Study in China', id: 'Kuliah di Tiongkok' },
  short: { en: 'Study', id: 'Kuliah' },
  tagline: { en: 'Apply, settle in, study a degree in Chinese', id: 'Mendaftar, beradaptasi, kuliah dalam bahasa Mandarin' },
  color: '#7B4FA6',
  edge: '#5C3A80',
  soft: '#F1EAF8',
  opensAfter: 4,
  kind: LineKind.Use,
  sections: [
    {
      id: 'apply',
      name: { en: 'Apply', id: 'Mendaftar' },
      icon: '1',
      stops: [
        stop(STUDY_APPLY_FAIR.id, STUDY_APPLY_FAIR.title.en, STUDY_APPLY_FAIR.title.id, 4, STUDY_APPLY_FAIR),
        stop(STUDY_APPLY_GUIDE.id, STUDY_APPLY_GUIDE.title.en, STUDY_APPLY_GUIDE.title.id, 4, STUDY_APPLY_GUIDE),
        stop(STUDY_APPLY_PAPERS.id, STUDY_APPLY_PAPERS.title.en, STUDY_APPLY_PAPERS.title.id, 4, STUDY_APPLY_PAPERS),
        stop(STUDY_APPLY_PLAN.id, STUDY_APPLY_PLAN.title.en, STUDY_APPLY_PLAN.title.id, 4, STUDY_APPLY_PLAN),
        stop(STUDY_APPLY_TEST.id, STUDY_APPLY_TEST.title.en, STUDY_APPLY_TEST.title.id, 4, STUDY_APPLY_TEST),
        stop(STUDY_APPLY_INTERVIEW.id, STUDY_APPLY_INTERVIEW.title.en, STUDY_APPLY_INTERVIEW.title.id, 4, STUDY_APPLY_INTERVIEW),
        stop(STUDY_APPLY_VISA.id, STUDY_APPLY_VISA.title.en, STUDY_APPLY_VISA.title.id, 4, STUDY_APPLY_VISA),
      ],
    },
    {
      id: 'arrive',
      name: { en: 'First month', id: 'Bulan pertama' },
      icon: '2',
      stops: [
        stop(STUDY_ARRIVE_AIRPORT.id, STUDY_ARRIVE_AIRPORT.title.en, STUDY_ARRIVE_AIRPORT.title.id, 4, STUDY_ARRIVE_AIRPORT),
        stop(STUDY_ARRIVE_ENROL.id, STUDY_ARRIVE_ENROL.title.en, STUDY_ARRIVE_ENROL.title.id, 4, STUDY_ARRIVE_ENROL),
        stop(STUDY_ARRIVE_ROOM.id, STUDY_ARRIVE_ROOM.title.en, STUDY_ARRIVE_ROOM.title.id, 4, STUDY_ARRIVE_ROOM),
        stop(STUDY_ARRIVE_PERMIT.id, STUDY_ARRIVE_PERMIT.title.en, STUDY_ARRIVE_PERMIT.title.id, 4, STUDY_ARRIVE_PERMIT),
        stop(STUDY_ARRIVE_CARDS.id, STUDY_ARRIVE_CARDS.title.en, STUDY_ARRIVE_CARDS.title.id, 4, STUDY_ARRIVE_CARDS),
        stop(STUDY_ARRIVE_HALAL.id, STUDY_ARRIVE_HALAL.title.en, STUDY_ARRIVE_HALAL.title.id, 4, STUDY_ARRIVE_HALAL),
        stop(STUDY_ARRIVE_COURSES.id, STUDY_ARRIVE_COURSES.title.en, STUDY_ARRIVE_COURSES.title.id, 4, STUDY_ARRIVE_COURSES),
        stop(STUDY_ARRIVE_WEEK.id, STUDY_ARRIVE_WEEK.title.en, STUDY_ARRIVE_WEEK.title.id, 4, STUDY_ARRIVE_WEEK),
      ],
    },
    {
      id: 'class',
      name: { en: 'In class', id: 'Di kelas' },
      icon: '3',
      stops: [
        stop(STUDY_CLASS_FIRST.id, STUDY_CLASS_FIRST.title.en, STUDY_CLASS_FIRST.title.id, 4, STUDY_CLASS_FIRST),
        stop(STUDY_CLASS_ASK.id, STUDY_CLASS_ASK.title.en, STUDY_CLASS_ASK.title.id, 4, STUDY_CLASS_ASK),
        stop(STUDY_CLASS_EMAIL.id, STUDY_CLASS_EMAIL.title.en, STUDY_CLASS_EMAIL.title.id, 4, STUDY_CLASS_EMAIL),
        stop(STUDY_CLASS_GROUP.id, STUDY_CLASS_GROUP.title.en, STUDY_CLASS_GROUP.title.id, 4, STUDY_CLASS_GROUP),
        stop('study-class-library', 'Research in the library', 'Mencari bahan di perpustakaan', 4, STUDY_CLASS_LIBRARY),
        stop('study-class-exams', 'Midterms and finals', 'UTS dan UAS', 4, STUDY_CLASS_EXAMS),
        stop('study-class-talk', 'Challenge: a group presentation', 'Tantangan: presentasi kelompok', 4, STUDY_CLASS_TALK),
      ],
    },
    {
      id: 'academic',
      name: { en: 'Academic', id: 'Akademik' },
      icon: '4',
      stops: [
        stop('study-academic-lecture', 'Take notes at a lecture', 'Mencatat kuliah umum', 5, STUDY_ACADEMIC_LECTURE),
        stop('study-academic-textbook', 'Read a textbook', 'Membaca buku teks', 5, STUDY_ACADEMIC_TEXTBOOK),
        stop('study-academic-lab', 'Lab class (science)', 'Praktikum (sains)', 5, STUDY_ACADEMIC_LAB),
        stop('study-academic-article', 'Find the argument (humanities)', 'Menemukan argumen (humaniora)', 5, STUDY_ACADEMIC_ARTICLE),
        stop('study-academic-discuss', 'Speak up in class', 'Berpendapat di kelas', 5, STUDY_ACADEMIC_DISCUSS),
        stop('study-academic-paper', 'Write a short paper', 'Menulis makalah pendek', 5, STUDY_ACADEMIC_PAPER),
        stop('study-academic-advisor', 'Talk with your supervisor', 'Berdiskusi dengan pembimbing', 5, STUDY_ACADEMIC_ADVISOR),
        stop('study-academic-final', 'Challenge: final presentation', 'Tantangan: presentasi akhir', 5, STUDY_ACADEMIC_FINAL),
      ],
    },
  ],
};

/**
 * CSCA is the exam line beside HSK: the China Scholastic Competency Assessment that international
 * applicants to Chinese bachelor's degrees sit. Its sections are the test's four subjects. Only
 * subject Chinese (专业中文) is built; maths, physics and chemistry are placeholders for now.
 */
export const CSCA: Line = {
  id: LineId.Csca,
  name: { en: 'CSCA', id: 'CSCA' },
  tagline: { en: "The entrance test for bachelor's degrees in China", id: 'Tes masuk untuk kuliah S1 di Tiongkok' },
  color: '#B07A1E',
  edge: '#86590F',
  soft: '#F7EEDC',
  opensAfter: 4,
  kind: LineKind.Exam,
  sections: [
    {
      id: 'chinese',
      name: { en: 'Chinese', id: 'Bahasa Mandarin' },
      icon: '中',
      stops: [
        stop(CSCA_CHINESE_HANZI.id, CSCA_CHINESE_HANZI.title.en, CSCA_CHINESE_HANZI.title.id, 5, CSCA_CHINESE_HANZI),
        stop(CSCA_CHINESE_WORDS.id, CSCA_CHINESE_WORDS.title.en, CSCA_CHINESE_WORDS.title.id, 5, CSCA_CHINESE_WORDS),
        stop(CSCA_CHINESE_LOGIC.id, CSCA_CHINESE_LOGIC.title.en, CSCA_CHINESE_LOGIC.title.id, 5, CSCA_CHINESE_LOGIC),
        stop(CSCA_CHINESE_READING.id, CSCA_CHINESE_READING.title.en, CSCA_CHINESE_READING.title.id, 5, CSCA_CHINESE_READING),
        stop(CSCA_CHINESE_TIMED.id, CSCA_CHINESE_TIMED.title.en, CSCA_CHINESE_TIMED.title.id, 5, CSCA_CHINESE_TIMED),
      ],
    },
    { id: 'maths', name: { en: 'Maths', id: 'Matematika' }, icon: '数', stops: [] },
    { id: 'physics', name: { en: 'Physics', id: 'Fisika' }, icon: '物', stops: [] },
    { id: 'chemistry', name: { en: 'Chemistry', id: 'Kimia' }, icon: '化', stops: [] },
  ],
};

/** LINES lists the branch lines in the order they branch off the HSK trunk. */
export const LINES: readonly Line[] = [LIFE, WORK, STUDY, CSCA];

/** SHOWN_LINES lists the lines in the order learners see them after HSK: exam lines first, then the lines that put Chinese to use. */
export const SHOWN_LINES: readonly Line[] = [...LINES.filter((l) => l.kind === LineKind.Exam), ...LINES.filter((l) => l.kind === LineKind.Use)];

/** lineOf returns the branch line with the given id. */
export const lineOf = (id: Exclude<LineId, typeof LineId.Hsk>): Line => LINES.find((l) => l.id === id) ?? STUDY;

/** TRACK_UNITS lists every built life, work and study unit. */
export const TRACK_UNITS: readonly Unit[] = LINES.flatMap((l) => l.sections.flatMap((s) => s.stops.flatMap((st) => st.unit ?? [])));

/** ALL_UNITS is the HSK course followed by every built life and work unit, for looking lessons up by id. */
export const ALL_UNITS: readonly Unit[] = [...COURSE, ...TRACK_UNITS];
