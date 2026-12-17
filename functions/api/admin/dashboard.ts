import { adminOf, type AdminEnv } from '../../../server/adminAuth';
import type { D1 } from '../../../server/d1';
import { Cohort, dashboard } from '../../../server/dashboard';
import { ensureUsageSchema } from '../../../server/usageSchema';

/**
 * admin/dashboard is the Pages Function behind the admin dashboard (mandarinlines.com/admin): it
 * returns every usage metric for a period and a slice of learners, to signed-in admins only.
 * Query: days (1–180), country, lang, platform, ver, level, line, signed (1 or 0), cohort (new or old).
 */

type Env = AdminEnv & { STATS?: D1 };
type Context = { request: Request; env: Env };

const TOKEN = /^[A-Za-z0-9._-]{0,40}$/;
const param = (url: URL, key: string): string => {
  const v = url.searchParams.get(key) ?? '';
  return TOKEN.test(v) ? v : '';
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

/** onRequestGet checks the admin's token, then answers with the dashboard for the requested filters. */
export async function onRequestGet({ request, env }: Context): Promise<Response> {
  const admin = await adminOf(request, env);
  if (!admin) return json({ error: 'not-admin' }, 403);
  if (!env.STATS) return json({ error: 'no-database' }, 503);
  const url = new URL(request.url);
  const days = Math.min(Math.max(Number(url.searchParams.get('days')) || 30, 1), 180);
  await ensureUsageSchema(env.STATS);
  const data = await dashboard(env.STATS, {
    days,
    country: param(url, 'country').toUpperCase(),
    lang: param(url, 'lang'),
    platform: param(url, 'platform'),
    ver: param(url, 'ver'),
    level: /^[0-6]$/.test(param(url, 'level')) ? param(url, 'level') : '',
    line: param(url, 'line'),
    signed: /^[01]$/.test(param(url, 'signed')) ? param(url, 'signed') : '',
    cohort: (Object.values(Cohort) as string[]).includes(param(url, 'cohort')) ? param(url, 'cohort') : '',
  });
  return json({ admin: admin.email, ...data });
}
