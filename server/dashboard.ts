import type { D1, D1Statement } from './d1';

/**
 * dashboard.ts answers the admin dashboard (public/admin) with every metric of docs/analytics.md
 * for one period and one slice of learners, in a single round trip to D1.
 */

/**
 * Filters choose the period (the last `days` UTC days up to today) and the slice of learners; empty
 * strings mean all. ver, level and line are those the learner was on when the event happened; signed
 * is "1" or "0"; cohort is "new" (events on a device's first day) or "old" (every later day).
 */
export type Filters = {
  days: number;
  country: string;
  lang: string;
  platform: string;
  ver: string;
  level: string;
  line: string;
  signed: string;
  cohort: string;
};

/** Cohort is the new-or-returning filter's values. */
export const Cohort = { New: 'new', Old: 'old' } as const;

/** Row is one result row; columns are named in each query. */
type Row = Record<string, string | number | null>;

/** Dashboard is what the endpoint returns: the period, the period before it (for the totals' change), then one list of rows per section. */
export type Dashboard = { from: string; to: string; prevFrom: string; prevTo: string; sections: Record<string, Row[]> };

/** OPEN_ONLY is the events a device sends just by opening the app. */
const OPEN_ONLY = "('first_open','session_start')";
/**
 * acted is an SQL test that device {alias}.aid sent anything besides opening the app. Devices that only
 * opened it (crawlers, link previews and scanners, which never tap or leave a screen) are left out of
 * every learner metric, and counted apart in the `openOnly` section.
 */
const acted = (alias: string) => `EXISTS (SELECT 1 FROM events y WHERE y.aid = ${alias}.aid AND y.name NOT IN ${OPEN_ONLY})`;
/** LEARNING is the events whose value is seconds spent learning. */
const LEARNING = "('lesson_done','practice_done')";

/**
 * SLICE filters events (alias e) to the slice of learners, without the period. Every query binds
 * ?1 from, ?2 to, ?3 country, ?4 lang, ?5 platform, ?6 version, ?7 level, ?8 line, ?9 signed in,
 * ?10 cohort, and must use ?10, since SQLite rejects values bound past the highest one used.
 */
const SLICE = `(?3 = '' OR e.country = ?3) AND (?4 = '' OR e.lang = ?4) AND (?5 = '' OR e.platform = ?5)
  AND (?6 = '' OR e.ver = ?6) AND (?7 = '' OR e.level = CAST(?7 AS INTEGER)) AND (?8 = '' OR e.line = ?8)
  AND (?9 = '' OR e.signed = CAST(?9 AS INTEGER))
  AND (?10 = '' OR (e.day = (SELECT v.first_day FROM devices v WHERE v.aid = e.aid)) = (?10 = 'new'))
  AND ${acted('e')}`;
/** F filters events (alias e) to the period and slice. */
const F = `e.day >= ?1 AND e.day <= ?2 AND ${SLICE}`;
/**
 * DF filters devices (alias d) that first opened the app in the period, in the slice: version, level,
 * line and sign-in are matched on any of the device's events in the period; returning learners have none.
 */
const DF = `d.first_day >= ?1 AND d.first_day <= ?2 AND ${acted('d')} AND (?3 = '' OR d.country = ?3) AND (?4 = '' OR d.lang = ?4) AND (?5 = '' OR d.platform = ?5)
  AND ?10 <> 'old'
  AND (?6 || ?7 || ?8 || ?9 = '' OR EXISTS (SELECT 1 FROM events x WHERE x.aid = d.aid AND x.day >= ?1 AND x.day <= ?2
    AND (?6 = '' OR x.ver = ?6) AND (?7 = '' OR x.level = CAST(?7 AS INTEGER)) AND (?8 = '' OR x.line = ?8) AND (?9 = '' OR x.signed = CAST(?9 AS INTEGER))))`;

/** AREA is a screen_time key's first level ("review" of "review.grammar.point"). */
const AREA = "CASE WHEN instr(item, '.') = 0 THEN item ELSE substr(item, 1, instr(item, '.') - 1) END";
/** PART is a screen_time key's first two levels ("review.grammar" of "review.grammar.point"). */
const PART = `CASE WHEN instr(item, '.') = 0 OR instr(substr(item, instr(item, '.') + 1), '.') = 0 THEN item
  ELSE substr(item, 1, instr(item, '.') + instr(substr(item, instr(item, '.') + 1), '.') - 1) END`;
/** CROSS_DIMENSIONS are the columns the area cross table can be split by. */
const CROSS_DIMENSIONS = ['level', 'line', 'ver', 'platform', 'lang', 'signed', 'goals', 'theme'];
/** FILTER_OPTIONS are the event columns whose values fill the filter menus. */
const FILTER_OPTIONS = ['country', 'lang', 'platform', 'ver', 'level', 'line'];
/**
 * Splitting one query by several columns joins json_each over the column names instead of a UNION ALL
 * per column: D1 refuses a compound SELECT of more than 5 parts, which fails the whole batch.
 */

/** screenTime is a ranking of screen_time by one key expression: people, openings, total and average seconds. */
const screenTime = (key: string) => `SELECT ${key} AS k, COUNT(DISTINCT aid) AS users, SUM(json_extract(props, '$.n')) AS opens, SUM(value) AS seconds
    FROM events e WHERE ${F} AND name = 'screen_time' GROUP BY k ORDER BY seconds DESC LIMIT 200`;

/** did is an SQL test that device d has at least one event named in names, for funnels and activation. */
const did = (names: string) => `EXISTS (SELECT 1 FROM events x WHERE x.aid = d.aid AND x.name IN (${names}))`;

/** returnedOn is an SQL test that device d came back on exactly day N after its first day. */
const returnedOn = (n: number) => `EXISTS (SELECT 1 FROM events x WHERE x.aid = d.aid AND x.day = date(d.first_day, '+${n} day'))`;

/** QUERIES maps each dashboard section to its SQL; docs/analytics.md says what each one is for. */
export const QUERIES: Record<string, string> = {
  totals: `SELECT COUNT(DISTINCT aid) AS active, COUNT(DISTINCT sid) AS sessions,
      SUM(name = 'lesson_start') AS lessonStarts, SUM(name = 'lesson_done') AS lessonsDone, SUM(name = 'practice_done') AS practiceDone,
      SUM(name = 'exam_done') AS examsDone, SUM(CASE WHEN name IN ${LEARNING} THEN value ELSE 0 END) AS learnSeconds,
      COUNT(DISTINCT CASE WHEN signed = 1 THEN aid END) AS signedIn, COUNT(DISTINCT CASE WHEN name = 'first_open' THEN aid END) AS newDevices
    FROM events e WHERE ${F}`,
  daily: `SELECT day, COUNT(DISTINCT aid) AS active, COUNT(DISTINCT CASE WHEN name = 'first_open' THEN aid END) AS new,
      SUM(name = 'lesson_done') AS lessons, SUM(CASE WHEN name IN ${LEARNING} THEN value ELSE 0 END) AS seconds
    FROM events e WHERE ${F} GROUP BY day ORDER BY day`,
  stickiness: `SELECT COUNT(DISTINCT CASE WHEN day = ?2 THEN aid END) AS dau, COUNT(DISTINCT CASE WHEN day > date(?2, '-7 day') THEN aid END) AS wau,
      COUNT(DISTINCT aid) AS mau
    FROM events e WHERE e.day > date(?2, '-30 day') AND e.day <= ?2 AND ?1 = ?1 AND ${SLICE}`,
  depth: `SELECT CASE WHEN n = 1 THEN '1' WHEN n <= 3 THEN '2-3' WHEN n <= 7 THEN '4-7' WHEN n <= 14 THEN '8-14' ELSE '15+' END AS bucket, COUNT(*) AS users
    FROM (SELECT aid, COUNT(DISTINCT day) AS n FROM events e WHERE ${F} GROUP BY aid) GROUP BY bucket ORDER BY MIN(n)`,
  visits: `SELECT COUNT(*) AS visits, AVG(span) AS avgMs, AVG(n) AS avgEvents
    FROM (SELECT sid, MAX(at) - MIN(at) AS span, COUNT(*) AS n FROM events e WHERE ${F} GROUP BY sid)`,
  funnel: `SELECT COUNT(*) AS opened, SUM(${did("'goals_chosen','start_set'")}) AS onboarded, SUM(${did("'lesson_start'")}) AS started,
      SUM(${did("'lesson_done'")}) AS finished,
      SUM((SELECT COUNT(*) FROM events x WHERE x.aid = d.aid AND x.name = 'lesson_done') >= 3) AS finished3,
      SUM(EXISTS (SELECT 1 FROM events x WHERE x.aid = d.aid AND x.day > d.first_day)) AS returned
    FROM devices d WHERE ${DF}`,
  retention: `SELECT date(d.first_day, '-' || ((CAST(strftime('%w', d.first_day) AS INTEGER) + 6) % 7) || ' day') AS week, COUNT(*) AS users,
      SUM(date(d.first_day, '+1 day') <= ?2) AS d1Due, SUM(${returnedOn(1)}) AS d1,
      SUM(date(d.first_day, '+7 day') <= ?2) AS d7Due, SUM(${returnedOn(7)}) AS d7,
      SUM(date(d.first_day, '+30 day') <= ?2) AS d30Due, SUM(${returnedOn(30)}) AS d30,
      SUM(EXISTS (SELECT 1 FROM events x WHERE x.aid = d.aid AND x.day > d.first_day AND x.day <= date(d.first_day, '+7 day'))) AS week1
    FROM devices d WHERE ${DF} GROUP BY week ORDER BY week`,
  sources: `SELECT source AS k, COUNT(*) AS users, SUM(${did("'lesson_done'")}) AS activated
    FROM devices d WHERE ${DF} GROUP BY source ORDER BY users DESC LIMIT 15`,
  countries: `SELECT country AS k, COUNT(DISTINCT aid) AS users, SUM(name = 'lesson_done') AS lessons FROM events e WHERE ${F} GROUP BY k ORDER BY users DESC LIMIT 20`,
  languages: `SELECT lang AS k, COUNT(DISTINCT aid) AS users, SUM(name = 'lesson_done') AS lessons FROM events e WHERE ${F} GROUP BY k ORDER BY users DESC`,
  platforms: `SELECT platform AS k, COUNT(DISTINCT aid) AS users, SUM(name = 'lesson_done') AS lessons FROM events e WHERE ${F} GROUP BY k ORDER BY users DESC`,
  levels: `SELECT level AS k, COUNT(DISTINCT aid) AS users FROM events e WHERE ${F} GROUP BY k ORDER BY k`,
  versions: `SELECT e.ver AS k, COUNT(DISTINCT e.aid) AS users, COUNT(DISTINCT CASE WHEN e.name = 'first_open' THEN e.aid END) AS newUsers,
      SUM(e.name = 'lesson_done') * 1.0 / COUNT(DISTINCT e.aid) AS lessonsPer,
      SUM(CASE WHEN e.name = 'screen_time' THEN e.value ELSE 0 END) * 1.0 / COUNT(DISTINCT e.aid) AS secondsPer,
      (SELECT COUNT(*) FROM events f WHERE f.name = 'first_open' AND f.ver = e.ver AND f.day >= ?1 AND f.day < ?2) AS d1Due,
      (SELECT COUNT(*) FROM events f WHERE f.name = 'first_open' AND f.ver = e.ver AND f.day >= ?1 AND f.day < ?2
        AND EXISTS (SELECT 1 FROM events x WHERE x.aid = f.aid AND x.day = date(f.day, '+1 day'))) AS d1
    FROM events e WHERE ${F} GROUP BY e.ver ORDER BY e.ver DESC LIMIT 12`,
  areas: screenTime(AREA),
  parts: screenTime(PART),
  screens: screenTime('item'),
  areaBy: `WITH s AS (SELECT aid, value, ${AREA} AS area, ${CROSS_DIMENSIONS.join(', ')} FROM events e WHERE ${F} AND name = 'screen_time')
    SELECT dim.value AS d, CASE dim.value ${CROSS_DIMENSIONS.map((d) => `WHEN '${d}' THEN CAST(s.${d} AS TEXT)`).join(' ')} END AS v,
      s.area AS k, COUNT(DISTINCT s.aid) AS users, SUM(s.value) AS seconds
    FROM s, json_each('${JSON.stringify(CROSS_DIMENSIONS)}') dim GROUP BY d, v, k`,
  lessons: `SELECT item AS k, SUM(name = 'lesson_start') AS starts, SUM(name = 'lesson_done') AS done, SUM(name = 'lesson_quit') AS quits,
      COUNT(DISTINCT aid) AS learners, AVG(CASE WHEN name = 'lesson_done' THEN value END) AS avgSeconds
    FROM events e WHERE ${F} AND name IN ('lesson_start','lesson_done','lesson_quit') GROUP BY item ORDER BY item LIMIT 3000`,
  reach: `WITH r AS (SELECT aid, substr(item, 4, 1) AS lv, MAX(CAST(substr(item, instr(item, '-u') + 2) AS INTEGER)) AS u
      FROM events e WHERE ${F} AND name = 'lesson_done' AND item GLOB 'hsk[1-6]-u*' GROUP BY aid, lv)
    SELECT lv, u, COUNT(*) AS users FROM r GROUP BY lv, u ORDER BY lv, u`,
  levelViews: `SELECT item AS area, CAST(value AS INTEGER) AS k, COUNT(*) AS times, COUNT(DISTINCT aid) AS users
    FROM events e WHERE ${F} AND name = 'level_view' GROUP BY area, k ORDER BY area, k`,
  grammar: `SELECT item AS k, COUNT(*) AS times, COUNT(DISTINCT aid) AS users FROM events e WHERE ${F} AND name = 'grammar_open'
    GROUP BY k ORDER BY users DESC, times DESC LIMIT 20`,
  words: `SELECT item AS k, COUNT(*) AS times, COUNT(DISTINCT aid) AS users FROM events e WHERE ${F} AND name = 'word_open'
    GROUP BY k ORDER BY users DESC, times DESC LIMIT 20`,
  videos: `SELECT item AS k, COUNT(*) AS plays, COUNT(DISTINCT aid) AS users, AVG(value) AS avgSeconds, SUM(value) AS seconds
    FROM events e WHERE ${F} AND name = 'video_play' GROUP BY k ORDER BY users DESC`,
  examParts: `SELECT item AS k, json_extract(props, '$.part') AS part, json_extract(props, '$.at') AS idx, COUNT(*) AS n, AVG(value) AS avgSeconds
    FROM events e WHERE ${F} AND name = 'exam_part' GROUP BY k, part, idx ORDER BY k, idx`,
  onboarding: `SELECT item AS k, COUNT(DISTINCT aid) AS users FROM events e WHERE ${F} AND name = 'onboard_step' GROUP BY k`,
  goals: `SELECT goals AS k, COUNT(DISTINCT aid) AS users FROM events e WHERE ${F} GROUP BY k ORDER BY users DESC LIMIT 20`,
  themes: `SELECT theme AS k, COUNT(DISTINCT aid) AS users, SUM(name = 'theme_change') AS picks FROM events e WHERE ${F} GROUP BY k ORDER BY users DESC`,
  courses: `SELECT substr(item, 1, instr(item, '-') - 1) AS k, SUM(name = 'lesson_start') AS starts, SUM(name = 'lesson_done') AS done,
      SUM(name = 'lesson_quit') AS quits, COUNT(DISTINCT CASE WHEN name = 'lesson_done' THEN aid END) AS learners,
      AVG(CASE WHEN name = 'lesson_done' THEN value END) AS avgSeconds
    FROM events e WHERE ${F} AND name IN ('lesson_start','lesson_done','lesson_quit') GROUP BY k ORDER BY starts DESC`,
  dropLessons: `SELECT item AS k, SUM(name = 'lesson_start') AS starts, SUM(name = 'lesson_done') AS done, SUM(name = 'lesson_quit') AS quits
    FROM events e WHERE ${F} AND name IN ('lesson_start','lesson_done','lesson_quit') GROUP BY item HAVING starts >= 3
    ORDER BY quits * 1.0 / starts DESC, starts DESC LIMIT 15`,
  quitPoints: `SELECT json_extract(props, '$.key') AS k, COUNT(*) AS quits, SUM(json_extract(props, '$.failed')) AS outOfHearts
    FROM events e WHERE ${F} AND name = 'lesson_quit' GROUP BY k ORDER BY quits DESC LIMIT 15`,
  hardest: `WITH m AS (SELECT j.value AS k, COUNT(*) AS misses FROM events e, json_each(e.props, '$.missed') j WHERE ${F} AND e.name = 'lesson_done' GROUP BY j.value),
      n AS (SELECT item, COUNT(*) AS done FROM events e WHERE ${F} AND e.name = 'lesson_done' GROUP BY item)
    SELECT m.k, m.misses, n.done FROM m JOIN n ON n.item = substr(m.k, 1, instr(m.k, '#') - 1)
    WHERE n.done >= 5 ORDER BY m.misses * 1.0 / n.done DESC, m.misses DESC LIMIT 20`,
  views: `SELECT item AS k, COUNT(*) AS views, COUNT(DISTINCT aid) AS users FROM events e WHERE ${F} AND name = 'view' GROUP BY k ORDER BY users DESC`,
  practice: `SELECT item AS k, SUM(name = 'practice_start') AS starts, SUM(name = 'practice_done') AS done, COUNT(DISTINCT aid) AS users
    FROM events e WHERE ${F} AND name IN ('practice_start','practice_done') GROUP BY k ORDER BY users DESC`,
  exams: `SELECT item AS k, SUM(name = 'exam_start') AS starts, SUM(name = 'exam_done') AS done,
      AVG(CASE WHEN name = 'exam_done' THEN value * 100.0 / json_extract(props, '$.max') END) AS avgPct
    FROM events e WHERE ${F} AND name IN ('exam_start','exam_done') GROUP BY k ORDER BY starts DESC`,
  actions: `SELECT name, COALESCE(item, '') AS k, COUNT(*) AS times, COUNT(DISTINCT aid) AS users FROM events e
    WHERE ${F} AND name IN ('link_open','plan_pick','share','talk_waitlist','sign_in','check_start','check_done','test_start','test_done','start_set','goals_chosen')
    GROUP BY name, k ORDER BY name, users DESC`,
  options: `SELECT dim.value AS f, CASE dim.value ${FILTER_OPTIONS.map((d) => `WHEN '${d}' THEN CAST(e.${d} AS TEXT)`).join(' ')} END AS v,
      COUNT(DISTINCT e.aid) AS users
    FROM events e, json_each('${JSON.stringify(FILTER_OPTIONS)}') dim WHERE e.day > date(?2, '-90 day') AND ?1 = ?1 AND ${acted('e')}
    GROUP BY f, v ORDER BY f, users DESC`,
  /** openOnly counts devices in the period that only opened the app, by country: left out of every other section. */
  openOnly: `SELECT country AS k, COUNT(DISTINCT aid) AS devices FROM events e WHERE e.day >= ?1 AND e.day <= ?2 AND NOT ${acted('e')}
    GROUP BY k ORDER BY devices DESC`,
  /** quota counts today's events, each about three rows written in D1 (the row and its two indexes). */
  quota: `SELECT COUNT(*) AS events FROM events WHERE day = ?2 AND ?1 = ?1`,
};

/** UNSLICED are the sections that take only the period (?1, ?2), not the slice. */
const UNSLICED = new Set(['options', 'openOnly', 'quota']);

const DAY_MS = 24 * 60 * 60 * 1000;
const utcDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** dashboard runs every section's query for the filters and returns their rows by section, plus the totals of the period before. */
export async function dashboard(db: D1, filters: Filters): Promise<Dashboard> {
  const now = Date.now();
  const to = utcDay(now);
  const from = utcDay(now - (filters.days - 1) * DAY_MS);
  const prevTo = utcDay(now - filters.days * DAY_MS);
  const prevFrom = utcDay(now - (2 * filters.days - 1) * DAY_MS);
  const slice = [filters.country, filters.lang, filters.platform, filters.ver, filters.level, filters.line, filters.signed, filters.cohort];
  const names = Object.keys(QUERIES);
  const statements: D1Statement[] = names.map((name) => db.prepare(QUERIES[name]).bind(from, to, ...(UNSLICED.has(name) ? [] : slice)));
  statements.push(db.prepare(QUERIES.totals).bind(prevFrom, prevTo, ...slice));
  const results = await db.batch<Row>(statements);
  const sections = Object.fromEntries(names.map((name, i) => [name, results[i].results]));
  sections.prevTotals = results[names.length].results;
  return { from, to, prevFrom, prevTo, sections };
}
