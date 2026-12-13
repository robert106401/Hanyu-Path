import { COURSE } from './course';
import { LIFE_EAT_HALAL } from './tracks/life-eat-halal';
import { WORK_FIRST_DAY } from './tracks/work-first-day';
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
        stop('life-eat-menu', 'Order from a menu', 'Memesan dari menu', 1),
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
        stop('life-go-metro', 'Ride the metro', 'Naik kereta bawah tanah', 2),
        stop('life-go-train', 'Take the high-speed train', 'Naik kereta cepat', 3),
        stop('life-go-airport', 'Arrive at the airport', 'Tiba di bandara', 3),
      ],
    },
    {
      id: 'stay',
      name: { en: 'Stay', id: 'Tinggal' },
      icon: '🏨',
      stops: [
        stop('life-stay-hotel', 'Check in at a hotel', 'Check-in di hotel', 2),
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
        stop('life-shop-scan', 'Pay by scanning', 'Bayar dengan pindai', 4),
        stop('life-shop-return', 'Return something', 'Mengembalikan barang', 3),
        stop('life-shop-parcel', 'Send a parcel', 'Mengirim paket', 4),
      ],
    },
    {
      id: 'care',
      name: { en: 'Health', id: 'Sehat' },
      icon: '💊',
      stops: [
        stop('life-care-pharmacy', 'At the pharmacy', 'Di apotek', 2),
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
        stop('life-friends-add', 'Add a new friend', 'Menambah teman baru', 2),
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
        stop('work-1f-tasks', 'Take on a task', 'Menerima tugas', 3),
        stop('work-1f-meeting', 'In a meeting', 'Dalam rapat', 3),
        stop('work-1f-leave', 'Ask for time off', 'Minta izin', 3),
        stop('work-1f-chat', 'Work group messages', 'Pesan grup kerja', 3),
        stop('work-1f-dinner', 'Team dinner', 'Makan malam tim', 3),
        stop('work-1f-client', 'Challenge: a visiting client', 'Tantangan: tamu klien', 3),
      ],
    },
    {
      id: '2f',
      name: { en: '2F Job hunt', id: '2F Cari kerja' },
      icon: '2F',
      stops: [
        stop('work-2f-ad', 'Read a job ad', 'Membaca lowongan', 4),
        stop('work-2f-cv', 'Write a Chinese CV', 'Menulis CV Mandarin', 4),
        stop('work-2f-intro', 'One-minute introduction', 'Perkenalan satu menit', 4),
        stop('work-2f-questions', 'Interview questions', 'Pertanyaan wawancara', 4),
        stop('work-2f-test', 'On-the-spot tasks', 'Tugas di tempat', 4),
        stop('work-2f-terms', 'Talk about pay and hours', 'Bicara gaji dan jam kerja', 4),
        stop('work-2f-offer', 'Get the offer', 'Menerima tawaran', 4),
        stop('work-2f-mock', 'Challenge: full interview', 'Tantangan: wawancara lengkap', 4),
      ],
    },
    {
      id: '3f',
      name: { en: '3F On the job', id: '3F Di tempat kerja' },
      icon: '3F',
      stops: [
        stop('work-3f-report', 'Report progress', 'Melaporkan kemajuan', 4),
        stop('work-3f-phone', 'Work calls', 'Telepon kerja', 4),
        stop('work-3f-tour', 'Show a client round', 'Mengantar klien berkeliling', 4),
        stop('work-3f-trip', 'Business trip to Sulawesi', 'Dinas ke Sulawesi', 4),
        stop('work-3f-forms', 'Expenses and forms', 'Klaim dan formulir', 4),
        stop('work-3f-training', 'Interpret a training', 'Menerjemahkan pelatihan', 4),
        stop('work-3f-complaint', 'Handle a complaint', 'Menangani keluhan', 4),
        stop('work-3f-culture', 'Clear up a misunderstanding', 'Meluruskan salah paham', 4),
        stop('work-3f-review', 'Year-end review', 'Evaluasi akhir tahun', 4),
        stop('work-3f-promotion', 'Challenge: promotion talk', 'Tantangan: bicara promosi', 4),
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
