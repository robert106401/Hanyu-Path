import type { D1, D1Statement } from '../../server/d1';
import { ensureUsageSchema } from '../../server/usageSchema';

/**
 * events is the Cloudflare Pages Function that receives the app's anonymous usage events
 * (src/analytics/usageData.ts) and stores them in D1 for the admin dashboard (docs/analytics.md).
 *
 * POST stores a batch; DELETE removes everything one device id sent, when the learner turns usage
 * data off. The country comes from Cloudflare's own lookup; the IP address is never stored.
 */

type Env = { STATS?: D1 };
type Context = { request: Request & { cf?: { country?: string } }; env: Env };

/** EVENT_NAMES must match EventName in src/analytics/events.ts; anything else is dropped. */
const EVENT_NAMES = new Set([
  'first_open', 'session_start', 'view', 'goals_chosen', 'start_set', 'lesson_start', 'lesson_done', 'lesson_quit',
  'practice_start', 'practice_done', 'exam_start', 'exam_done', 'test_start', 'test_done', 'check_start', 'check_done',
  'link_open', 'plan_pick', 'share', 'talk_waitlist', 'sign_in', 'line_change', 'locale_change',
  'screen_time', 'level_view', 'grammar_open', 'word_open', 'video_play', 'exam_part', 'onboard_step', 'theme_change',
]);

const DEVICE_ID = /^[a-z0-9]{12,40}$/;
const TOKEN = /^[a-z0-9._-]{1,40}$/i;
/** GOALS is the learner's goals joined with "+", e.g. "hsk+work". */
const GOALS = /^[a-z+]{1,60}$/;
/** MAX_EVENTS is the most events one request may carry; the app sends at most 40. */
const MAX_EVENTS = 50;
/** MAX_PROPS bounds one event's props as JSON text, so one event cannot fill the database. */
const MAX_PROPS = 1500;
/** MAX_AGE_MS is how far back a queued event may be dated, for events kept offline for a while. */
const MAX_AGE_MS = 3 * 24 * 60 * 60 * 1000;

const empty = (status: number) => new Response(null, { status });

const text = (v: unknown, pattern: RegExp, fallback: string): string => (typeof v === 'string' && pattern.test(v) ? v : fallback);

/** WireEvent is one event as stored, after checking. */
type WireEvent = { at: number; sid: string; name: string; item: string | null; value: number | null; props: string | null };

/**
 * readEvent checks one event from the app. Its time is moved onto the server's clock using how long
 * ago the app says it happened, so a phone with the wrong date cannot put events on the wrong day.
 */
function readEvent(raw: unknown, sent: number, now: number): WireEvent | null {
  if (typeof raw !== 'object' || raw === null) return null;
  const { name, at, sid, item, value, props } = raw as Record<string, unknown>;
  if (typeof name !== 'string' || !EVENT_NAMES.has(name)) return null;
  if (typeof at !== 'number' || typeof sid !== 'string' || !DEVICE_ID.test(sid)) return null;
  const ago = Math.min(Math.max(sent - at, 0), MAX_AGE_MS);
  const json = props === undefined ? null : JSON.stringify(props);
  return {
    at: now - ago,
    sid,
    name,
    item: typeof item === 'string' ? item.slice(0, 120) : null,
    value: typeof value === 'number' && Number.isFinite(value) ? value : null,
    props: json && json.length <= MAX_PROPS ? json : null,
  };
}

const utcDay = (ms: number) => new Date(ms).toISOString().slice(0, 10);

/** onRequestPost stores one batch of events from one device. */
export async function onRequestPost({ request, env }: Context): Promise<Response> {
  if (!env.STATS) return empty(204);
  const body: unknown = await request.json().catch(() => null);
  if (typeof body !== 'object' || body === null) return empty(400);
  const { id, platform, ver, learner, sent, events } = body as Record<string, unknown>;
  if (typeof id !== 'string' || !DEVICE_ID.test(id) || !Array.isArray(events) || events.length > MAX_EVENTS) return empty(400);
  if (typeof sent !== 'number' || typeof learner !== 'object' || learner === null) return empty(400);
  const l = learner as Record<string, unknown>;
  const now = Date.now();
  const ctx = {
    country: text(request.cf?.country, /^[A-Z0-9]{2}$/, 'XX'),
    lang: text(l.lang, TOKEN, '-'),
    platform: text(platform, TOKEN, '-'),
    ver: text(ver, TOKEN, '-'),
    line: text(l.line, TOKEN, '-'),
    level: typeof l.level === 'number' && Number.isInteger(l.level) ? l.level : 0,
    signed: l.signedIn === true ? 1 : 0,
    goals: text(l.goals, GOALS, '-'),
    theme: text(l.theme, TOKEN, '-'),
  };
  const rows = events.flatMap((e) => readEvent(e, sent, now) ?? []);
  if (rows.length === 0) return empty(204);

  const db = env.STATS;
  await ensureUsageSchema(db);
  const insert = db.prepare(
    `INSERT INTO events (at, day, aid, sid, name, country, lang, platform, ver, line, level, signed, item, value, props, goals, theme)
     VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17)`,
  );
  const statements: D1Statement[] = rows.map((r) =>
    insert.bind(r.at, utcDay(r.at), id, r.sid, r.name, ctx.country, ctx.lang, ctx.platform, ctx.ver, ctx.line, ctx.level, ctx.signed, r.item, r.value, r.props, ctx.goals, ctx.theme),
  );
  // The device row keeps its first day and source; later batches only move its last day and language on.
  const first = rows.find((r) => r.name === 'first_open');
  const firstDay = utcDay(Math.min(...rows.map((r) => r.at)));
  statements.push(
    db
      .prepare(
        `INSERT INTO devices (aid, first_day, last_day, source, country, lang, platform) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
         ON CONFLICT(aid) DO UPDATE SET last_day = MAX(last_day, ?3), lang = ?6`,
      )
      .bind(id, firstDay, utcDay(now), first?.item ?? 'unknown', ctx.country, ctx.lang, ctx.platform),
  );
  await db.batch(statements);
  return empty(204);
}

/** onRequestDelete removes every event and the device row of one device id, when its learner turns usage data off. */
export async function onRequestDelete({ request, env }: Context): Promise<Response> {
  if (!env.STATS) return empty(204);
  const body: unknown = await request.json().catch(() => null);
  const id = typeof body === 'object' && body !== null ? (body as Record<string, unknown>).id : null;
  if (typeof id !== 'string' || !DEVICE_ID.test(id)) return empty(400);
  const db = env.STATS;
  await ensureUsageSchema(db);
  await db.batch([db.prepare('DELETE FROM events WHERE aid = ?1').bind(id), db.prepare('DELETE FROM devices WHERE aid = ?1').bind(id)]);
  return empty(204);
}
