/**
 * check-uper-feed checks the reader of UPER Education's data sheet (src/partners/uperFeed.ts)
 * against the column rules in docs/uper-data.md: the bundled class list written out as a sheet
 * reads back unchanged, the examples from the guide parse, quoted cells survive, the JSON form
 * reads the same as the sheet, and bad rows are skipped and reported instead of breaking the tab.
 *
 * Run: npm run check:uper-feed
 */
import { DeadlineKind } from '../src/partners/studyAdvice';
import { buildData, csvRows, FeedTab, jsonTabs, type FeedTab as Tab } from '../src/partners/uperFeed';
import { UPER_CLASSES, type UperClass } from '../src/partners/uperClasses';

const problems: string[] = [];
const expect = (ok: boolean, what: string) => ok || problems.push(what);

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const quote = (cell: string) => (/[",\n]/.test(cell) ? `"${cell.replace(/"/g, '""')}"` : cell);
const csv = (rows: string[][]) => rows.map((r) => r.map(quote).join(',')).join('\r\n');

// 1. The bundled classes, written the way the guide tells UPER to fill the classes tab, read back unchanged.
const schedule = (c: UperClass) =>
  (c.sessions ?? []).map((s) => `${s.days.map((d) => WEEKDAYS[d]).join(', ')} ${s.time.replace('–', '-')}`).join('; ');
const classesCsv = csv([
  ['level', 'size', 'teacher_from_china', 'starts', 'schedule', 'lessons', 'price', 'standard_price', 'url', 'notes'],
  ...UPER_CLASSES.map((c) => [
    String(c.level),
    c.size === 'oneToOne' ? 'one-to-one' : c.size,
    c.teacherFromChina ? 'yes' : 'no',
    c.starts ?? '',
    schedule(c),
    String(c.lessons),
    String(c.price),
    c.standardPrice ? String(c.standardPrice) : '',
    `https://uperedu.com/${c.path}`,
    'internal note, ignored',
  ]),
]);
const empty: Record<Tab, []> = { classes: [], scholarships: [], universities: [], news: [] };
const round = buildData({ ...empty, classes: csvRows(classesCsv) }, '2026-12-17');
expect(round.issues.length === 0, `bundled classes: ${JSON.stringify(round.issues)}`);
expect(JSON.stringify(round.data.classes) === JSON.stringify(UPER_CLASSES), 'bundled classes do not read back unchanged');

// 2. The guide's examples, with quoted cells (commas, a line break, doubled quotes) and an empty Indonesian cell.
const scholarshipsCsv = csv([
  ['id', 'name_en', 'name_id', 'sponsor_en', 'sponsor_id', 'degrees', 'covers_en', 'covers_id', 'min_hsk', 'deadline', 'url', 'checked'],
  ['csc-type-b', 'Chinese Government Scholarship (Type B)', '', 'China Scholarship Council', '', 'bachelor, master', 'Tuition, dorm and a monthly allowance', '', '4', '2027-03-31', 'https://example.org/csc', '2026-12-17'],
  ['rolling-one', 'A "quoted" award', 'Beasiswa', 'Uni', 'Uni', 'language', 'Tuition\nand housing', 'Biaya', '', 'rolling', 'https://example.org/a', '2026-12-16'],
  ['open-one', 'Award', '', 'Uni', '', 'doctorate', 'Tuition', '', '', '', 'https://example.org/b', '2026-12-15'],
  ['bad-degree', 'Award', '', 'Uni', '', 'diploma', 'Tuition', '', '', '', 'https://example.org/c', '2026-12-15'],
  ['bad-date', 'Award', '', 'Uni', '', 'master', 'Tuition', '', '', '31/03/2027', 'https://example.org/d', '2026-12-15'],
]);
const universitiesCsv = csv([
  ['id', 'name_zh', 'name_en', 'name_id', 'city_en', 'city_id', 'majors_en', 'majors_id', 'teaching_en', 'teaching_id', 'min_hsk', 'url', 'checked'],
  ['zju', '浙江大学', 'Zhejiang University', '', 'Hangzhou', '', 'Economics; Computer science; Chinese language', 'Ekonomi; Ilmu komputer; Bahasa Mandarin', 'Chinese, some programmes in English', '', '4', 'https://example.org/zju', '2026-12-17'],
]);
const newsCsv = csv([
  ['id', 'date', 'title_en', 'title_id', 'summary_en', 'summary_id', 'source'],
  ['old', '2026-11-01', 'Older news', '', 'Text.', '', 'https://example.org/1'],
  ['csc-2027-open', '2026-12-10', 'CSC scholarship applications for 2027 are open', '', 'Applications run until 31 March 2027.', '', 'https://example.org/2'],
  ['no-source', '2026-12-12', 'Rumour', '', 'Text.', '', ''],
]);
const guide = buildData(
  { classes: [], scholarships: csvRows(scholarshipsCsv), universities: csvRows(universitiesCsv), news: csvRows(newsCsv) },
  '2026-12-17',
);
const { scholarships, universities, news, updated } = guide.data.library;
expect(scholarships.length === 3, `scholarships kept: ${scholarships.length}, want 3`);
expect(scholarships[0]?.name.id === 'Chinese Government Scholarship (Type B)', 'empty Indonesian cell should show the English');
expect(scholarships[0]?.deadline.kind === DeadlineKind.Date, 'dated deadline');
expect(scholarships[1]?.deadline.kind === DeadlineKind.Rolling, '"rolling" deadline');
expect(scholarships[2]?.deadline.kind === DeadlineKind.Unannounced, 'empty deadline is unannounced');
expect(scholarships[1]?.name.en === 'A "quoted" award' && scholarships[1]?.covers.en === 'Tuition\nand housing', 'quoted cells');
expect(scholarships[0]?.minHsk === 4 && scholarships[1]?.minHsk === null, 'min_hsk');
expect(universities[0]?.majors.length === 3 && universities[0]?.majors[1].id === 'Ilmu komputer', 'majors split on semicolons');
expect(news.map((n) => n.id).join() === 'csc-2027-open,old', `news newest first, no-source dropped: ${news.map((n) => n.id)}`);
expect(updated === '2026-12-17', `updated is the latest check: ${updated}`);
const reported = guide.issues.map((i) => `${i.tab}:${i.row}`).join();
expect(reported === 'scholarships:5,scholarships:6,news:4', `reported rows: ${reported}`);

// 3. The JSON form reads the same as the sheet: arrays, booleans, nulls.
const fromJson = buildData(
  jsonTabs({
    classes: [{ level: 3, size: 'standard', teacher_from_china: true, starts: '2027-01-22', schedule: ['Fri 19:00-20:30', 'Sat 15:00-16:30'], lessons: 42, price: 4158000, url: 'https://uperedu.com/enrollment/x' }],
    scholarships: [{ id: 'j', name_en: 'Award', name_id: null, sponsor_en: 'Uni', degrees: ['bachelor', 'master'], covers_en: 'Tuition', min_hsk: null, deadline: null, url: 'https://example.org/j', checked: '2026-12-17' }],
    universities: [],
    news: [],
  }),
  '2026-12-17',
);
expect(fromJson.issues.length === 0, `JSON issues: ${JSON.stringify(fromJson.issues)}`);
expect(fromJson.data.classes[0]?.sessions?.length === 2 && fromJson.data.classes[0]?.teacherFromChina === true, 'JSON class: two slots, teacher from China');
expect(fromJson.data.library.scholarships[0]?.degrees.join() === 'bachelor,master', 'JSON degrees array');
expect(Object.values(FeedTab).length === 4, 'four tabs');

console.log(`check-uper-feed: ${problems.length} problems`);
for (const p of problems) console.log('  ' + p);
if (problems.length) process.exit(1);
