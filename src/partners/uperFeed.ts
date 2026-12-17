import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import type { Gloss } from '../content/types';
import { Degree, DeadlineKind, STUDY_LIBRARY, type AdmissionNews, type Deadline, type Scholarship, type StudyLibrary, type University } from './studyAdvice';
import { ClassSize, UPER_CLASSES, UPER_CLASSES_CHECKED, type ClassSession, type UperClass, type UperLevel } from './uperClasses';

/**
 * FeedTab names the four tabs of the sheet UPER Education keeps for Mandarin Lines: live classes
 * and the three study-library shelves. The column names of each tab are in docs/uper-data.md.
 */
export const FeedTab = {
  Classes: 'classes',
  Scholarships: 'scholarships',
  Universities: 'universities',
  News: 'news',
} as const;
export type FeedTab = (typeof FeedTab)[keyof typeof FeedTab];

/** FeedKind says where UPER's data comes from: nowhere yet, a published Google Sheet, or one JSON file. */
export const FeedKind = { Off: 'off', Sheet: 'sheet', Json: 'json' } as const;

/**
 * FeedSource is where the app reads UPER's data. Off keeps the copy bundled with the app; Sheet
 * reads one published CSV link per tab; Json reads one file holding all four lists.
 */
export type FeedSource =
  | { kind: typeof FeedKind.Off }
  | { kind: typeof FeedKind.Sheet; tabs: Record<FeedTab, string> }
  | { kind: typeof FeedKind.Json; url: string };

/**
 * UPER_FEED_SOURCE is off until UPER sends its published links: the app then shows the bundled
 * class snapshot and an empty library, exactly as before the feed existed.
 */
export const UPER_FEED_SOURCE: FeedSource = { kind: FeedKind.Off };

/** UperData is everything UPER supplies, ready for the screens: live classes and the study library. */
export type UperData = { classes: readonly UperClass[]; classesChecked: string; library: StudyLibrary };

/** FeedIssue is one row the app skipped, so Mandarin Lines can tell UPER which row to fix. */
export type FeedIssue = { tab: FeedTab; row: number; problem: string };

/** FeedResult is what one read of the feed gives: the data from the rows that parsed, and the rows that did not. */
export type FeedResult = { data: UperData; issues: readonly FeedIssue[] };

/** BUNDLED is what the app shows with the feed off, or before the first good read on a device. */
const BUNDLED: UperData = { classes: UPER_CLASSES, classesChecked: UPER_CLASSES_CHECKED, library: STUDY_LIBRARY };

type Row = Record<string, string>;

/** parseCsv reads CSV as Google Sheets publishes it: quoted fields, doubled quotes, line breaks inside quotes. */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = '';
  let quoted = false;
  const endField = () => {
    row.push(field);
    field = '';
  };
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (quoted && ch === '"' && text[i + 1] === '"') {
      field += '"';
      i++;
      continue;
    }
    if (ch === '"') {
      quoted = !quoted;
      continue;
    }
    if (quoted || (ch !== ',' && ch !== '\n' && ch !== '\r')) {
      field += ch;
      continue;
    }
    if (ch === '\r') continue;
    endField();
    if (ch === '\n') {
      rows.push(row);
      row = [];
    }
  }
  if (field || row.length) {
    endField();
    rows.push(row);
  }
  return rows.filter((r) => r.some((cell) => cell.trim()));
}

/** csvRows turns a tab's CSV into rows keyed by the column names in its first line; extra columns are kept and ignored. */
export function csvRows(text: string): Row[] {
  const [head, ...body] = parseCsv(text);
  if (!head) return [];
  const names = head.map((name) => name.trim().toLowerCase());
  return body.map((cells) => Object.fromEntries(names.map((name, i) => [name, (cells[i] ?? '').trim()])));
}

/** cellText writes a JSON value the way a sheet cell holds it, so both sources share one row reader. */
const cellText = (value: unknown): string => {
  if (value === null || value === undefined) return '';
  if (Array.isArray(value)) return value.map(cellText).join('; ');
  if (typeof value === 'boolean') return value ? 'yes' : 'no';
  return String(value).trim();
};

/** jsonRows turns one list of the JSON file into rows like a sheet tab's. */
function jsonRows(value: unknown): Row[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) =>
    item && typeof item === 'object' ? Object.fromEntries(Object.entries(item).map(([k, v]) => [k.toLowerCase(), cellText(v)])) : {},
  );
}

/** jsonTabs reads UPER's JSON file, one object with the four lists, into rows like the sheet's tabs. */
export function jsonTabs(file: unknown): Record<FeedTab, Row[]> {
  const lists = (file && typeof file === 'object' ? file : {}) as Partial<Record<FeedTab, unknown>>;
  return {
    classes: jsonRows(lists.classes),
    scholarships: jsonRows(lists.scholarships),
    universities: jsonRows(lists.universities),
    news: jsonRows(lists.news),
  };
}

/** RowError marks a cell the reader cannot use; the row is skipped and reported. */
class RowError extends Error {}

const need = (row: Row, column: string): string => {
  const value = row[column];
  if (!value) throw new RowError(`${column} is empty`);
  return value;
};

const ISO_DAY = /^\d{4}-\d{2}-\d{2}$/;

const day = (row: Row, column: string): string => {
  const value = need(row, column);
  if (!ISO_DAY.test(value)) throw new RowError(`${column} "${value}" is not YYYY-MM-DD`);
  return value;
};

const optionalDay = (row: Row, column: string): string | null => (row[column] ? day(row, column) : null);

const whole = (row: Row, column: string): number => {
  const value = need(row, column);
  if (!/^\d+$/.test(value)) throw new RowError(`${column} "${value}" is not a whole number`);
  return Number.parseInt(value, 10);
};

const hsk = (row: Row, column: string): number | null => {
  if (!row[column]) return null;
  const level = whole(row, column);
  if (level < 1 || level > 6) throw new RowError(`${column} ${level} is not an HSK level 1–6`);
  return level;
};

const link = (row: Row, column: string): string => {
  const value = need(row, column);
  if (!value.startsWith('https://')) throw new RowError(`${column} is not an https:// link`);
  return value;
};

/** gloss reads a text with English and Indonesian columns; an empty Indonesian cell shows the English. */
const gloss = (row: Row, base: string): Gloss => {
  const en = need(row, `${base}_en`);
  return { en, id: row[`${base}_id`] || en };
};

const list = (value: string, separator: RegExp): string[] =>
  value
    .split(separator)
    .map((part) => part.trim())
    .filter(Boolean);

const glossList = (row: Row, base: string): Gloss[] => {
  const en = list(need(row, `${base}_en`), /;/);
  const id = list(row[`${base}_id`] ?? '', /;/);
  return en.map((text, i) => ({ en: text, id: id.length === en.length ? id[i] : text }));
};

const SIZES: Record<string, ClassSize> = { standard: ClassSize.Standard, small: ClassSize.Small, 'one-to-one': ClassSize.OneToOne };
const WEEKDAYS = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
const SLOT = /^(.+?)\s+(\d{1,2}:\d{2})\s*[-–]\s*(\d{1,2}:\d{2})$/;
const DEGREES: readonly string[] = Object.values(Degree);

/** sessions reads a schedule cell such as "Mon, Thu 19:00-20:30; Sat 15:00-16:30". */
function sessions(value: string): ClassSession[] {
  return list(value, /;/).map((slot) => {
    const parts = SLOT.exec(slot);
    if (!parts) throw new RowError(`schedule "${slot}" is not like "Mon, Thu 19:00-20:30"`);
    const days = list(parts[1], /[,\s]+/).map((name) => {
      const index = WEEKDAYS.indexOf(name.slice(0, 3).toLowerCase());
      if (index < 0) throw new RowError(`schedule day "${name}" is not a weekday`);
      return index;
    });
    return { days, time: `${parts[2]}–${parts[3]}` };
  });
}

function toClass(row: Row): UperClass {
  const level = whole(row, 'level');
  if (level < 1 || level > 6) throw new RowError(`level ${level} is not an HSK level 1–6`);
  const size = SIZES[need(row, 'size').toLowerCase()];
  if (!size) throw new RowError(`size "${row.size}" is not standard, small or one-to-one`);
  const url = link(row, 'url');
  if (!url.startsWith('https://uperedu.com/')) throw new RowError('url is not on uperedu.com');
  const group = size !== ClassSize.OneToOne;
  return {
    level: level as UperLevel,
    size,
    teacherFromChina: need(row, 'teacher_from_china').toLowerCase() === 'yes',
    starts: group ? day(row, 'starts') : undefined,
    sessions: group ? sessions(need(row, 'schedule')) : undefined,
    lessons: whole(row, 'lessons'),
    price: whole(row, 'price'),
    standardPrice: row.standard_price ? whole(row, 'standard_price') : undefined,
    path: url.slice('https://uperedu.com/'.length),
  };
}

function deadline(row: Row): Deadline {
  const value = row.deadline ?? '';
  if (!value) return { kind: DeadlineKind.Unannounced };
  if (value.toLowerCase() === 'rolling') return { kind: DeadlineKind.Rolling };
  return { kind: DeadlineKind.Date, date: day(row, 'deadline') };
}

function toScholarship(row: Row): Scholarship {
  const degrees = list(need(row, 'degrees').toLowerCase(), /[,;]/);
  const unknown = degrees.find((d) => !DEGREES.includes(d));
  if (unknown) throw new RowError(`degrees "${unknown}" is not bachelor, master, doctorate or language`);
  return {
    id: need(row, 'id'),
    name: gloss(row, 'name'),
    sponsor: gloss(row, 'sponsor'),
    degrees: degrees as Degree[],
    covers: gloss(row, 'covers'),
    minHsk: hsk(row, 'min_hsk'),
    deadline: deadline(row),
    url: link(row, 'url'),
    checked: day(row, 'checked'),
  };
}

function toUniversity(row: Row): University {
  return {
    id: need(row, 'id'),
    zh: need(row, 'name_zh'),
    name: gloss(row, 'name'),
    city: gloss(row, 'city'),
    majors: glossList(row, 'majors'),
    teaching: gloss(row, 'teaching'),
    minHsk: hsk(row, 'min_hsk'),
    url: link(row, 'url'),
    checked: day(row, 'checked'),
  };
}

function toNews(row: Row): AdmissionNews {
  return { id: need(row, 'id'), title: gloss(row, 'title'), summary: gloss(row, 'summary'), date: day(row, 'date'), source: link(row, 'source') };
}

/** readTab keeps the rows that parse and reports the rest by their row number in the sheet (row 1 is the header). */
function readTab<T>(tab: FeedTab, rows: readonly Row[], read: (row: Row) => T, issues: FeedIssue[]): T[] {
  const out: T[] = [];
  rows.forEach((row, i) => {
    try {
      out.push(read(row));
    } catch (error) {
      if (!(error instanceof RowError)) throw error;
      issues.push({ tab, row: i + 2, problem: error.message });
    }
  });
  return out;
}

const latest = (days: readonly string[]): string | null => [...days].sort().pop() ?? null;

/**
 * buildData turns the four tabs' rows into what the screens show. Bad rows are skipped and listed;
 * the rest still shows. News comes newest first. updated is the latest day UPER checked any entry.
 */
export function buildData(tabs: Record<FeedTab, readonly Row[]>, fetchedOn: string): FeedResult {
  const issues: FeedIssue[] = [];
  const scholarships = readTab(FeedTab.Scholarships, tabs.scholarships, toScholarship, issues);
  const universities = readTab(FeedTab.Universities, tabs.universities, toUniversity, issues);
  const news = readTab(FeedTab.News, tabs.news, toNews, issues).sort((a, b) => b.date.localeCompare(a.date));
  const updated = latest([...scholarships.map((s) => s.checked), ...universities.map((u) => u.checked), ...news.map((n) => n.date)]);
  return {
    data: {
      classes: readTab(FeedTab.Classes, tabs.classes, toClass, issues),
      classesChecked: fetchedOn,
      library: { scholarships, universities, news, updated, sample: false },
    },
    issues,
  };
}

/** sheetRows reads every tab's published CSV; a tab that fails to load fails the whole read, so the last good copy stays. */
async function sheetRows(tabs: Record<FeedTab, string>): Promise<Record<FeedTab, Row[]>> {
  const entries = await Promise.all(
    Object.values(FeedTab).map(async (tab) => {
      const response = await fetch(tabs[tab]);
      if (!response.ok) throw new Error(`${tab}: HTTP ${response.status}`);
      return [tab, csvRows(await response.text())] as const;
    }),
  );
  return Object.fromEntries(entries) as Record<FeedTab, Row[]>;
}

async function jsonFileRows(url: string): Promise<Record<FeedTab, Row[]>> {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return jsonTabs(await response.json());
}

/** CACHE_KEY keeps the last good read on this device, so the app shows it offline and on the next start. */
const CACHE_KEY = 'mandarinlines.uperFeed';
/** REFRESH_MS is how long a read stays fresh: UPER's edits reach learners within about an hour. */
const REFRESH_MS = 60 * 60 * 1000;

type Cached = { at: number; data: UperData };

let current: UperData = BUNDLED;
const listeners = new Set<() => void>();

const show = (data: UperData) => {
  current = data;
  listeners.forEach((notify) => notify());
};

/** refresh reads the feed once. Any failure keeps what is on screen; skipped rows are logged for Mandarin Lines to pass on. */
async function refresh(source: Exclude<FeedSource, { kind: typeof FeedKind.Off }>) {
  try {
    const rows = source.kind === FeedKind.Sheet ? await sheetRows(source.tabs) : await jsonFileRows(source.url);
    const { data, issues } = buildData(rows, new Date().toISOString().slice(0, 10));
    if (issues.length) console.warn('UPER feed: skipped rows', issues);
    show(data);
    await AsyncStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data } satisfies Cached));
  } catch (error) {
    console.warn('UPER feed: kept the last good copy', error);
  }
}

/** start loads the cached copy, reads the feed if that copy is older than an hour, then again every hour the app stays open. */
async function start(source: FeedSource) {
  if (source.kind === FeedKind.Off) return;
  const raw = await AsyncStorage.getItem(CACHE_KEY).catch(() => null);
  const cached = raw ? (JSON.parse(raw) as Cached) : null;
  if (cached) show(cached.data);
  setInterval(() => refresh(source), REFRESH_MS);
  if (cached && Date.now() - cached.at < REFRESH_MS) return;
  await refresh(source);
}

start(UPER_FEED_SOURCE).catch(() => undefined);

const subscribe = (notify: () => void) => {
  listeners.add(notify);
  return () => listeners.delete(notify);
};

/** useUperData gives the screens UPER's classes and library: the feed's last good read, or the bundled copy. */
export function useUperData(): UperData {
  return useSyncExternalStore(subscribe, () => current);
}
