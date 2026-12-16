/**
 * exam-stats is a Cloudflare Pages Function that keeps an anonymous tally per mock paper:
 * how many times it was handed in and the sum of the totals, so the exams screen can show
 * how popular a paper is and its average score. Nothing about the learner is stored.
 *
 * Needs a D1 database bound to the Pages project as STATS (Settings → Bindings).
 */

/** D1 is the slice of Cloudflare's D1 binding this function uses. */
interface D1 {
  prepare(sql: string): {
    bind(...values: unknown[]): {
      run(): Promise<unknown>;
      all<T>(): Promise<{ results: T[] }>;
    };
    run(): Promise<unknown>;
    all<T>(): Promise<{ results: T[] }>;
  };
}

type Env = { STATS?: D1 };
type Context = { request: Request; env: Env };
type Row = { paper: string; n: number; total: number };

/** PAPER_ID matches the app's paper ids, e.g. hsk2-set1 or csca-maths-sample. */
const PAPER_ID = /^(hsk[1-6]-set[1-9]|csca-[a-z]+-(sample|set[1-9]))$/;
/** MAX_TOTAL bounds a hand-in's total: every level scores out of at most 300. */
const MAX_TOTAL = 300;

const SCHEMA = 'CREATE TABLE IF NOT EXISTS exam_stats (paper TEXT PRIMARY KEY, n INTEGER NOT NULL, total INTEGER NOT NULL)';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'public, max-age=300',
    },
  });

/** onRequestGet returns every paper's hand-in count and average total. */
export async function onRequestGet({ env }: Context): Promise<Response> {
  if (!env.STATS) return json({});
  await env.STATS.prepare(SCHEMA).run();
  const { results } = await env.STATS.prepare('SELECT paper, n, total FROM exam_stats').all<Row>();
  return json(Object.fromEntries(results.map((r) => [r.paper, { n: r.n, avg: Math.round(r.total / r.n) }])));
}

/** onRequestPost counts one hand-in: { paper, total }. */
export async function onRequestPost({ request, env }: Context): Promise<Response> {
  if (!env.STATS) return new Response(null, { status: 204 });
  const body: unknown = await request.json().catch(() => null);
  if (typeof body !== 'object' || body === null) return new Response(null, { status: 400 });
  const { paper, total } = body as Record<string, unknown>;
  if (typeof paper !== 'string' || !PAPER_ID.test(paper)) return new Response(null, { status: 400 });
  if (typeof total !== 'number' || !Number.isInteger(total) || total < 0 || total > MAX_TOTAL) return new Response(null, { status: 400 });
  await env.STATS.prepare(SCHEMA).run();
  await env.STATS.prepare('INSERT INTO exam_stats (paper, n, total) VALUES (?1, 1, ?2) ON CONFLICT(paper) DO UPDATE SET n = n + 1, total = total + ?2')
    .bind(paper, total)
    .run();
  return new Response(null, { status: 204 });
}
