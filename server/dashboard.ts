import type { D1, D1Statement } from './d1';

/**
 * dashboard.ts answers the admin dashboard (public/admin) with every metric of docs/analytics.md
 * for one period and one slice of learners, in a single round trip to D1.
 */

/** Filters choose the period (the last `days` UTC days up to today) and the slice of learners; empty strings mean all. */
export type Filters = { days: number; country: string; lang: string; platform: string };

/** Row is one result row; columns are named in each query. */
type Row = Record<string, string | number | null>;

/** Dashboard is what the endpoint returns: the period, then one list of rows per section. */
export type Dashboard = { from: string; to: string; sections: Record<string, Row[]> };

/** LEARNING is the events whose value is seconds spent learning. */
const LEARNING = "('lesson_done','practice_done')";

/** F filters events (alias e) to the period and slice; every query binds ?1 from, ?2 to, ?3 country, ?4 lang, ?5 platform. */
const F = "e.day >= ?1 AND e.day <= ?2 AND (?3 = '' OR e.country = ?3) AND (?4 = '' OR e.lang = ?4) AND (?5 = '' OR e.platform = ?5)";
/** DF filters devices (alias d) that first opened the app in the period, in the slice. */
const DF = "d.first_day >= ?1 AND d.first_day <= ?2 AND (?3 = '' OR d.country = ?3) AND (?4 = '' OR d.lang = ?4) AND (?5 = '' OR d.platform = ?5)";

/** did is an SQL test that device d has at least one event named in names, for funnels and activation. */
const did = (names: string) => `EXISTS (SELECT 1 FROM events x WHERE x.aid = d.aid AND x.name IN (${names}))`;

/** returnedOn is an SQL test that device d came back on exactly day N after its first day. */
const returnedOn = (n: number) => `EXISTS (SELECT 1 FROM events x WHERE x.aid = d.aid AND x.day = date(d.first_day, '+${n} day'))`;

/** QUERIES maps each dashboard section to its SQL; docs/analytics.md says what each one is for. */
const QUERIES: Record<string, string> = {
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
    FROM events e WHERE e.day > date(?2, '-30 day') AND e.day <= ?2 AND ?1 = ?1 AND (?3 = '' OR e.country = ?3) AND (?4 = '' OR e.lang = ?4) AND (?5 = '' OR e.platform = ?5)`,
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
  versions: `SELECT ver AS k, COUNT(DISTINCT aid) AS users FROM events e WHERE ${F} GROUP BY k ORDER BY users DESC LIMIT 8`,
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
  options: `SELECT 'country' AS f, country AS v, COUNT(DISTINCT aid) AS users FROM events e WHERE e.day > date(?2, '-90 day') AND ?1 = ?1 GROUP BY country
    UNION ALL SELECT 'lang', lang, COUNT(DISTINCT aid) FROM events e WHERE e.day > date(?2, '-90 day') GROUP BY lang
    UNION ALL SELECT 'platform', platform, COUNT(DISTINCT aid) FROM events e WHERE e.day > date(?2, '-90 day') GROUP BY platform
    ORDER BY f, users DESC`,
};

const utcDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** dashboard runs every section's query for the filters and returns their rows by section. */
export async function dashboard(db: D1, filters: Filters): Promise<Dashboard> {
  const now = Date.now();
  const to = utcDay(now);
  const from = utcDay(now - (filters.days - 1) * 24 * 60 * 60 * 1000);
  const names = Object.keys(QUERIES);
  const statements: D1Statement[] = names.map((name) => {
    const sql = QUERIES[name];
    // The options list uses only the first two values; SQLite rejects binding past the highest one used.
    const binds = name === 'options' ? [from, to] : [from, to, filters.country, filters.lang, filters.platform];
    return db.prepare(sql).bind(...binds);
  });
  const results = await db.batch<Row>(statements);
  return { from, to, sections: Object.fromEntries(names.map((name, i) => [name, results[i].results])) };
}
