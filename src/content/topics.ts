import { COURSE } from './course';
import { LINES, LineId } from './lines';
import type { Gloss, Unit } from './types';

/**
 * TopicId names each life topic the Words page can sort vocabulary by. The topics follow the
 * daily-life line's districts (eat, go, stay, shop, health, friends) and add work, study, time
 * and culture, so every HSK unit and every line scene has one home.
 */
export const TopicId = {
  Eat: 'eat',
  Go: 'go',
  Home: 'home',
  Shop: 'shop',
  Health: 'health',
  People: 'people',
  Study: 'study',
  Work: 'work',
  Time: 'time',
  Culture: 'culture',
} as const;
export type TopicId = (typeof TopicId)[keyof typeof TopicId];

/** Topic is one shelf of the Words page's topic view: its name and the HSK units filed under it. */
export type Topic = { id: TopicId; name: Gloss; hskUnits: readonly string[] };

/** TOPICS lists the topics in shelf order, each with the HSK units it gathers (by unit id). */
export const TOPICS: readonly Topic[] = [
  {
    id: TopicId.Eat,
    name: { en: 'Eat & drink', id: 'Makan & minum' },
    hskUnits: ['hsk1-u5', 'hsk1-u11', 'hsk2-u7', 'hsk3-u7', 'hsk3-u19', 'hsk4-u6', 'hsk4-u7', 'hsk5-u6', 'hsk6-u6'],
  },
  {
    id: TopicId.Go,
    name: { en: 'Travel', id: 'Perjalanan' },
    hskUnits: [
      'hsk1-u6',
      'hsk2-u3',
      'hsk2-u10',
      'hsk3-u11',
      'hsk3-u16',
      'hsk4-u11',
      'hsk4-u12',
      'hsk4-u13',
      'hsk5-u21',
      'hsk6-u22',
      'hsk5-u32',
      'hsk5-u8',
      'hsk6-u7',
    ],
  },
  {
    id: TopicId.Home,
    name: { en: 'Home', id: 'Rumah' },
    hskUnits: ['hsk1-u7', 'hsk2-u4', 'hsk3-u5', 'hsk3-u6', 'hsk4-u10', 'hsk4-u21', 'hsk5-u2', 'hsk6-u9', 'hsk6-u23'],
  },
  {
    id: TopicId.Shop,
    name: { en: 'Shopping', id: 'Belanja' },
    hskUnits: ['hsk1-u10', 'hsk2-u6', 'hsk3-u8', 'hsk3-u20', 'hsk4-u5', 'hsk5-u7', 'hsk5-u26', 'hsk6-u11'],
  },
  {
    id: TopicId.Health,
    name: { en: 'Health & sport', id: 'Sehat & olahraga' },
    hskUnits: [
      'hsk1-u14',
      'hsk2-u5',
      'hsk2-u8',
      'hsk3-u4',
      'hsk3-u9',
      'hsk4-u8',
      'hsk4-u9',
      'hsk5-u4',
      'hsk5-u5',
      'hsk6-u8',
      'hsk6-u31',
    ],
  },
  {
    id: TopicId.People,
    name: { en: 'People', id: 'Orang' },
    hskUnits: [
      'hsk6-u16',
      'hsk1-u1',
      'hsk1-u2',
      'hsk1-u4',
      'hsk1-u15',
      'hsk2-u1',
      'hsk2-u9',
      'hsk2-u13',
      'hsk3-u1',
      'hsk3-u14',
      'hsk4-u18',
      'hsk4-u19',
      'hsk4-u22',
      'hsk4-u37',
      'hsk4-u39',
      'hsk5-u12',
      'hsk6-u32',
      'hsk5-u39',
      'hsk5-u9',
      'hsk5-u10',
      'hsk6-u5',
      'hsk5-u30',
      'hsk5-u31',
      'hsk6-u10',
    ],
  },
  {
    id: TopicId.Study,
    name: { en: 'Study', id: 'Belajar' },
    hskUnits: [
      'hsk1-u12',
      'hsk2-u2',
      'hsk3-u2',
      'hsk3-u3',
      'hsk3-u15',
      'hsk3-u17',
      'hsk4-u1',
      'hsk4-u2',
      'hsk4-u3',
      'hsk4-u20',
      'hsk4-u23',
      'hsk4-u24',
      'hsk4-u40',
      'hsk5-u13',
      'hsk5-u14',
      'hsk5-u15',
      'hsk5-u11',
      'hsk5-u27',
      'hsk5-u28',
      'hsk6-u24',
      'hsk6-u25',
      'hsk6-u26',
      'hsk5-u40',
      'hsk6-u1',
      'hsk6-u2',
      'hsk6-u3',
      'hsk6-u4',
      'hsk6-u44',
      'hsk6-u45',
      'hsk5-u11',
      'hsk5-u27',
      'hsk5-u28',
    ],
  },
  {
    id: TopicId.Work,
    name: { en: 'Work', id: 'Kerja' },
    hskUnits: [
      'hsk3-u12',
      'hsk4-u27',
      'hsk4-u28',
      'hsk4-u29',
      'hsk4-u30',
      'hsk4-u31',
      'hsk4-u32',
      'hsk4-u33',
      'hsk4-u34',
      'hsk4-u35',
      'hsk4-u36',
      'hsk4-u38',
      'hsk5-u1',
      'hsk5-u16',
      'hsk5-u17',
      'hsk5-u18',
      'hsk5-u19',
      'hsk5-u20',
      'hsk6-u12',
      'hsk6-u13',
      'hsk6-u14',
      'hsk6-u15',
      'hsk5-u38',
      'hsk5-u3',
    ],
  },
  {
    id: TopicId.Time,
    name: { en: 'Time & weather', id: 'Waktu & cuaca' },
    hskUnits: [
      'hsk1-u3',
      'hsk1-u8',
      'hsk1-u9',
      'hsk2-u11',
      'hsk3-u10',
      'hsk4-u14',
      'hsk4-u15',
      'hsk5-u22',
      'hsk5-u23',
      'hsk5-u24',
      'hsk6-u17',
      'hsk6-u18',
      'hsk6-u19',
      'hsk6-u20',
      'hsk6-u21',
    ],
  },
  {
    id: TopicId.Culture,
    name: { en: 'Culture & fun', id: 'Budaya & hiburan' },
    hskUnits: [
      'hsk1-u13',
      'hsk2-u12',
      'hsk3-u13',
      'hsk3-u18',
      'hsk3-u21',
      'hsk4-u4',
      'hsk4-u16',
      'hsk4-u17',
      'hsk4-u25',
      'hsk4-u26',
      'hsk5-u25',
      'hsk5-u29',
      'hsk6-u27',
      'hsk6-u28',
      'hsk6-u29',
      'hsk6-u30',
      'hsk6-u33',
      'hsk5-u33',
      'hsk5-u34',
      'hsk5-u35',
      'hsk5-u36',
      'hsk5-u37',
      'hsk6-u34',
      'hsk6-u35',
      'hsk6-u36',
      'hsk6-u37',
      'hsk6-u38',
      'hsk6-u39',
      'hsk6-u40',
      'hsk6-u41',
      'hsk6-u42',
      'hsk6-u43',
      'hsk5-u25',
      'hsk5-u29',
    ],
  },
];

/** LIFE_SECTION_TOPIC files each daily-life district under its topic; the work line all goes under Work and the study line under Study. */
const LIFE_SECTION_TOPIC: Readonly<Record<string, TopicId>> = {
  eat: TopicId.Eat,
  go: TopicId.Go,
  stay: TopicId.Home,
  shop: TopicId.Shop,
  care: TopicId.Health,
  friends: TopicId.People,
};

/** TopicUnit is one unit on a topic shelf, with the line it comes from (the HSK trunk or a branch). */
export type TopicUnit = { unit: Unit; line: LineId };

/**
 * topicUnits gathers a topic's units, easiest first: its HSK units in course order with the
 * life or work line scenes built so far slotted in after the HSK units of their level.
 * Line scenes join their topic on their own, by district.
 */
export function topicUnits(topic: TopicId): readonly TopicUnit[] {
  const ids = new Set(TOPICS.find((t) => t.id === topic)?.hskUnits ?? []);
  const hsk = COURSE.filter((u) => ids.has(u.id)).map((unit) => ({ unit, line: LineId.Hsk }));
  const lines = LINES.flatMap((line) =>
    line.sections.flatMap((s) => {
      const home =
        line.id === LineId.Work ? TopicId.Work : line.id === LineId.Study || line.id === LineId.Csca ? TopicId.Study : LIFE_SECTION_TOPIC[s.id];
      return home === topic ? s.stops.flatMap((st) => (st.unit ? [{ unit: st.unit, line: line.id }] : [])) : [];
    }),
  );
  return [...hsk, ...lines]
    .map((t, i) => ({ t, i }))
    .sort((a, b) => a.t.unit.level - b.t.unit.level || a.i - b.i)
    .map(({ t }) => t);
}

/** untopicedUnits lists HSK units filed under no topic, or under more than one; the content check wants none. */
export function untopicedUnits(): readonly string[] {
  return COURSE.filter((u) => TOPICS.filter((t) => t.hskUnits.includes(u.id)).length !== 1).map((u) => u.id);
}
