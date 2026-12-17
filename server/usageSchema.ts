import type { D1 } from './d1';

/**
 * usageSchema.ts holds the usage-data tables (docs/analytics.md):
 * - events: one row per event, with the device's random id, the visit, country, language, platform,
 *   version, line and level it happened in, its main subject (item), one number (value) and props.
 * - devices: one row per device id, with its first day and where it first came from, for new users,
 *   acquisition sources and retention.
 * Days are UTC dates (YYYY-MM-DD). Nothing identifies a person: no name, email, account or IP.
 */
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS events (
    at INTEGER NOT NULL, day TEXT NOT NULL, aid TEXT NOT NULL, sid TEXT NOT NULL, name TEXT NOT NULL,
    country TEXT NOT NULL, lang TEXT NOT NULL, platform TEXT NOT NULL, ver TEXT NOT NULL,
    line TEXT NOT NULL, level INTEGER NOT NULL, signed INTEGER NOT NULL,
    item TEXT, value REAL, props TEXT)`,
  'CREATE INDEX IF NOT EXISTS events_day ON events (day, name)',
  'CREATE INDEX IF NOT EXISTS events_aid ON events (aid, day)',
  `CREATE TABLE IF NOT EXISTS devices (
    aid TEXT PRIMARY KEY, first_day TEXT NOT NULL, last_day TEXT NOT NULL, source TEXT NOT NULL,
    country TEXT NOT NULL, lang TEXT NOT NULL, platform TEXT NOT NULL)`,
  'CREATE INDEX IF NOT EXISTS devices_first ON devices (first_day)',
];

let ready: Promise<unknown> | null = null;

/** ensureUsageSchema creates the tables once per worker instance; later calls reuse the same promise. */
export function ensureUsageSchema(db: D1): Promise<unknown> {
  ready ??= db.batch(SCHEMA.map((sql) => db.prepare(sql))).catch((e: unknown) => {
    ready = null;
    throw e;
  });
  return ready;
}
