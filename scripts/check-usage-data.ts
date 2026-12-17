/**
 * check-usage-data runs the usage-data server code against a real SQLite database (Node's built-in
 * node:sqlite standing in for Cloudflare D1): the events endpoint's checks, deleting a device, and
 * every dashboard query over a month of made-up learners. It fails on any SQL error or wrong count.
 *
 *   npm run check:usage            run the checks
 *   npm run check:usage -- out.json   also write the made-up dashboard, for screenshots of public/admin
 */
import { writeFileSync } from 'node:fs';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { onRequestDelete, onRequestPost } from '../functions/api/events';
import type { D1, D1Result, D1Statement } from '../server/d1';
import { dashboard, QUERIES } from '../server/dashboard';
import { ensureUsageSchema } from '../server/usageSchema';

/** fakeD1 adapts node:sqlite to the D1 slice our functions use. */
function fakeD1(sqlite: DatabaseSync): D1 {
  const statement = (sql: string, values: unknown[]): D1Statement => ({
    bind: (...next: unknown[]) => statement(sql, next),
    run: async () => sqlite.prepare(sql).run(...(values as SQLInputValue[])),
    all: async <T,>() => ({ results: sqlite.prepare(sql).all(...(values as SQLInputValue[])) as T[] }),
  });
  return {
    prepare: (sql) => statement(sql, []),
    batch: async <T,>(list: D1Statement[]) => {
      const out: D1Result<T>[] = [];
      for (const s of list) out.push(await s.all<T>());
      return out;
    },
  };
}

const sqlite = new DatabaseSync(':memory:');
const db = fakeD1(sqlite);
let failures = 0;
const expect = (ok: boolean, what: string) => {
  if (ok) return;
  failures++;
  console.error(`✗ ${what}`);
};

const post = (body: unknown, country = 'ID') =>
  onRequestPost({
    request: Object.assign(new Request('https://x/api/events', { method: 'POST', body: JSON.stringify(body) }), { cf: { country } }),
    env: { STATS: db },
  });

const learner = { lang: 'en', line: 'hsk', level: 1, signedIn: false, streak: 0, goals: 'hsk+work', theme: 'standard' };
const device = 'abcdefghij0123456789';
const visit = 'visit00000000000001x';

async function checkEndpoint() {
  const now = Date.now();
  const ok = await post({
    id: device,
    platform: 'web',
    ver: '1.2.0',
    learner,
    sent: now,
    events: [
      { name: 'first_open', item: 'invite', at: now - 2000, sid: visit },
      { name: 'lesson_start', item: 'hsk1-u1-l1', at: now - 1000, sid: visit },
      { name: 'lesson_done', item: 'hsk1-u1-l1', value: 95, props: { n: 12, missed: ['hsk1-u1-l1#3'] }, at: now, sid: visit },
      { name: 'not_an_event', at: now, sid: visit },
    ],
  });
  expect(ok.status === 204, `a good batch is stored (got ${ok.status})`);
  const stored = sqlite.prepare('SELECT COUNT(*) AS n FROM events WHERE aid = ?').get(device) as { n: number };
  expect(stored.n === 3, `unknown event names are dropped (stored ${stored.n} of 4)`);
  const row = sqlite.prepare('SELECT source, country FROM devices WHERE aid = ?').get(device) as { source: string; country: string };
  expect(row?.source === 'invite' && row.country === 'ID', 'the device row keeps its source and country');
  const tagged = sqlite.prepare('SELECT goals, theme FROM events WHERE aid = ? LIMIT 1').get(device) as { goals: string; theme: string };
  expect(tagged?.goals === 'hsk+work' && tagged.theme === 'standard', 'events carry the learner’s goals and look');
  expect((await post({ id: 'Bad Id!', events: [], learner, sent: now })).status === 400, 'a malformed device id is refused');
  expect((await post({ id: device, events: new Array(51).fill({}), learner, sent: now })).status === 400, 'over-long batches are refused');
  const deleted = await onRequestDelete({
    request: new Request('https://x/api/events', { method: 'DELETE', body: JSON.stringify({ id: device }) }),
    env: { STATS: db },
  });
  const left = sqlite.prepare('SELECT COUNT(*) AS n FROM events WHERE aid = ?').get(device) as { n: number };
  expect(deleted.status === 204 && left.n === 0, 'turning usage data off deletes the device’s events');
}

/** seed fills the database with a month of made-up learners, so every dashboard section has rows. */
function seed() {
  const insert = sqlite.prepare(
    `INSERT INTO events (at, day, aid, sid, name, country, lang, platform, ver, line, level, signed, item, value, props, goals, theme)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  );
  const deviceRow = sqlite.prepare('INSERT INTO devices (aid, first_day, last_day, source, country, lang, platform) VALUES (?, ?, ?, ?, ?, ?, ?)');
  const DAY = 86_400_000;
  const today = Date.now();
  let r = 7;
  const rand = () => ((r = (r * 48271) % 2147483647) / 2147483647);
  const pick = <T,>(list: readonly T[]): T => list[Math.floor(rand() * list.length)];
  const lessons = ['hsk1-u1-l1', 'hsk1-u1-l2', 'hsk1-u2-l1', 'hsk1-u5-l1', 'hsk1-u9-l2', 'hsk2-u3-l2', 'hsk2-u7-l1', 'hsk3-u2-l1', 'life-eat-menu-l1', 'life-go-metro-l2', 'work-first-day-l2', 'study-apply-fair-l1'];
  const screens = ['learn.hsk', 'learn.hsk.lesson', 'learn.life', 'learn.life.lesson', 'learn.work.lesson', 'review.words', 'review.words.practice', 'review.grammar', 'review.grammar.point', 'review.mistakes', 'review.mistakes.weak', 'review.videos', 'exams', 'exams.paper', 'explore.courses', 'explore.study', 'explore.study.check', 'me', 'me.achievements', 'me.privacy', 'talk'];
  for (let u = 0; u < 160; u++) {
    const aid = `seed${String(u).padStart(12, '0')}`;
    const firstAgo = Math.floor(rand() * 40);
    const country = pick(['ID', 'ID', 'ID', 'ID', 'NG', 'US', 'CA', 'MY']);
    const lang = country === 'ID' ? pick(['id', 'id', 'en']) : 'en';
    const platform = pick(['web', 'web', 'web', 'ios', 'android']);
    const source = pick(['direct', 'invite', 'uper', 'instagram.com', 'tiktok.com', 'direct']);
    const stay = rand();
    const ver = firstAgo > 12 ? '1.3.0' : '1.4.0';
    const line = pick(['hsk', 'hsk', 'hsk', 'life', 'work', 'study']);
    const level = pick([1, 1, 1, 2, 2, 3, 4]);
    const goals = pick(['hsk', 'hsk+life', 'work', 'hsk+study', 'life']);
    const theme = pick(['standard', 'standard', 'classic', 'malam']);
    const row = (ago: number, sid: string, name: string, item: string | null, value: number | null, props: unknown) => {
      const at = today - ago * DAY - Math.floor(rand() * 3600_000);
      insert.run(at, new Date(at).toISOString().slice(0, 10), aid, sid, name, country, lang, platform, ver, line, level, rand() < 0.3 ? 1 : 0, item, value, props === null ? null : JSON.stringify(props), goals, theme);
    };
    let last = firstAgo;
    for (let ago = firstAgo; ago >= 0; ago--) {
      if (ago !== firstAgo && rand() > stay * 0.7) continue;
      last = ago;
      const sid = `s${aid}${ago}`.slice(0, 30);
      if (ago === firstAgo) {
        row(ago, sid, 'first_open', source, null, null);
        for (const step of ['goal', 'level', 'tour'].slice(0, 1 + Math.floor(rand() * 3))) row(ago, sid, 'onboard_step', step, null, null);
        if (rand() < 0.85) row(ago, sid, 'goals_chosen', 'hsk', null, { goals: ['hsk'] });
      }
      row(ago, sid, 'session_start', null, firstAgo - ago, null);
      row(ago, sid, 'view', pick(['learn', 'words', 'mistakes', 'exams', 'explore.study', 'me', 'grammar']), null, null);
      const lesson = pick(lessons);
      if (rand() < 0.8) {
        row(ago, sid, 'lesson_start', lesson, null, null);
        if (rand() < 0.75) row(ago, sid, 'lesson_done', lesson, 60 + Math.floor(rand() * 240), { n: 12, missed: rand() < 0.6 ? [`${lesson}#${Math.floor(rand() * 12)}`] : [] });
        else row(ago, sid, 'lesson_quit', lesson, 4, { of: 12, key: `${lesson}#4`, failed: rand() < 0.3 });
      }
      if (rand() < 0.2) row(ago, sid, 'practice_start', 'words', 10, null);
      if (rand() < 0.15) row(ago, sid, 'practice_done', 'words', 120, { n: 10, missed: 2 });
      if (rand() < 0.08) {
        row(ago, sid, 'exam_start', 'hsk1-set1', null, null);
        row(ago, sid, 'exam_done', 'hsk1-set1', 140 + Math.floor(rand() * 60), { max: 200 });
      }
      if (rand() < 0.1) row(ago, sid, 'link_open', pick(['uper_courses', 'uper_whatsapp', 'uper_class']), null, null);
      if (rand() < 0.05) row(ago, sid, 'plan_pick', pick(['Plus', 'Pro']), null, null);
      for (let k = 0; k < 4; k++) row(ago, sid, 'screen_time', pick(screens), 5 + Math.floor(rand() * 400), { n: 1 + Math.floor(rand() * 3) });
      if (rand() < 0.3) row(ago, sid, 'level_view', pick(['learn', 'exams']), pick([1, 2, 3, 4]), null);
      if (rand() < 0.2) row(ago, sid, 'grammar_open', pick(['1', '2', '15', '42']), null, null);
      if (rand() < 0.25) row(ago, sid, 'word_open', pick(['ni3hao3', 'xie4xie', 'peng2you']), null, null);
      if (rand() < 0.1) row(ago, sid, 'video_play', pick(['lina-1', 'lina-2']), 20 + Math.floor(rand() * 200), null);
      if (rand() < 0.03) row(ago, sid, 'theme_change', pick(['classic', 'malam']), null, null);
      if (rand() < 0.05) {
        row(ago, sid, 'exam_part', 'hsk1-set1', 600 + Math.floor(rand() * 200), { part: 'listening', at: 0 });
        row(ago, sid, 'exam_part', 'hsk1-set1', 900 + Math.floor(rand() * 400), { part: 'reading', at: 1 });
      }
    }
    const day = (ago: number) => new Date(today - ago * DAY).toISOString().slice(0, 10);
    deviceRow.run(aid, day(firstAgo), day(last), source, country, lang, platform);
  }
  // Crawlers and link previews: they only open the app, from one country, and must count nowhere else.
  const day = new Date(today).toISOString().slice(0, 10);
  for (let b = 0; b < 12; b++) {
    const aid = `bot${String(b).padStart(17, '0')}`;
    for (const name of ['first_open', 'session_start']) insert.run(today - b, day, aid, `b${aid}`.slice(0, 20), name, 'DE', 'en', 'web', '1.4.0', 'hsk', 1, 0, 'direct', null, null, '-', '-');
    deviceRow.run(aid, day, day, 'direct', 'DE', 'en', 'web');
  }
}

const ALL = { days: 30, country: '', lang: '', platform: '', ver: '', level: '', line: '', signed: '', cohort: '' };

async function main() {
  // A table made by 1.3.0, before the goals and look columns, must gain them.
  sqlite.exec(`CREATE TABLE events (at INTEGER NOT NULL, day TEXT NOT NULL, aid TEXT NOT NULL, sid TEXT NOT NULL, name TEXT NOT NULL,
    country TEXT NOT NULL, lang TEXT NOT NULL, platform TEXT NOT NULL, ver TEXT NOT NULL, line TEXT NOT NULL, level INTEGER NOT NULL,
    signed INTEGER NOT NULL, item TEXT, value REAL, props TEXT)`);
  await ensureUsageSchema(db);
  const columns = (sqlite.prepare('PRAGMA table_info(events)').all() as { name: string }[]).map((c) => c.name);
  expect(columns.includes('goals') && columns.includes('theme'), 'an older events table gains the goals and theme columns');
  await checkEndpoint();
  seed();
  const data = await dashboard(db, ALL);
  for (const [name, rows] of Object.entries(data.sections)) expect(rows.length > 0, `dashboard section ${name} has rows`);
  const active = (d: typeof data) => Number(d.sections.totals[0].active);
  const sliced = await dashboard(db, { ...ALL, days: 7, country: 'ID', lang: 'id', platform: 'web' });
  expect(active(sliced) < active(data), 'filters narrow the dashboard');
  for (const filter of [{ ver: '1.4.0' }, { level: '2' }, { line: 'life' }, { signed: '1' }, { cohort: 'new' }, { cohort: 'old' }]) {
    const one = await dashboard(db, { ...ALL, ...filter });
    expect(active(one) > 0 && active(one) < active(data), `the ${JSON.stringify(filter)} filter narrows the dashboard`);
  }
  const areas = data.sections.areas.map((r) => r.k);
  expect(['learn', 'review', 'exams', 'explore', 'me', 'talk'].every((a) => areas.includes(a)), 'screen time is ranked by area');
  expect(data.sections.parts.some((r) => r.k === 'review.grammar'), 'screen time is ranked by part');
  expect(data.sections.areaBy.some((r) => r.d === 'level' && r.v === '2'), 'the cross table splits areas by level');
  expect(data.sections.options.some((r) => r.f === 'line' && r.v === 'life'), 'the filter menus list each value');
  const bots = data.sections.openOnly.find((r) => r.k === 'DE');
  expect(Number(bots?.devices) === 12, `devices that only opened the app are counted apart (got ${bots?.devices})`);
  expect(!data.sections.countries.some((r) => r.k === 'DE') && !data.sections.options.some((r) => r.v === 'DE'), 'devices that only opened the app are left out of learner counts');
  expect(Number(data.sections.funnel[0].opened) <= 160, 'devices that only opened the app are left out of new learners');
  // D1 refuses a compound SELECT of more than 5 parts (SQLite here allows 500), and one refused query fails the whole dashboard.
  for (const [name, sql] of Object.entries(QUERIES)) {
    const parts = (sql.match(/\b(UNION|INTERSECT|EXCEPT)\b/gi) ?? []).length + 1;
    expect(parts <= 5, `dashboard section ${name} has ${parts} compound SELECT parts; D1 allows 5`);
  }
  expect(data.sections.examParts.length === 2, `exam part times are grouped by part (got ${data.sections.examParts.length} rows)`);
  const out = process.argv[2];
  if (out) writeFileSync(out, JSON.stringify({ admin: 'demo@example.com', ...data }, null, 1));
  console.log(failures === 0 ? `✓ usage data: endpoint checks and ${Object.keys(data.sections).length} dashboard sections OK` : `${failures} problem(s)`);
  process.exit(failures === 0 ? 0 : 1);
}

void main();
