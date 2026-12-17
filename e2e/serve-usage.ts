// Usage: npx expo export -p web, then npx tsx e2e/serve-usage.ts — serves dist on :8088 with /api/events backed by
// SQLite (DB=/tmp/usage.db to keep it), so e2e/privacy.mjs and manual runs can see the events the app sends.
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';
import { onRequestPost, onRequestDelete } from '../functions/api/events';
import type { D1, D1Statement, D1Result } from '../server/d1';
const sqlite = new DatabaseSync(process.env.DB ?? ':memory:');
const st = (sql: string, v: unknown[]): D1Statement => ({ bind: (...n) => st(sql, n), run: async () => sqlite.prepare(sql).run(...(v as SQLInputValue[])), all: async <T,>() => ({ results: sqlite.prepare(sql).all(...(v as SQLInputValue[])) as T[] }) });
const db: D1 = { prepare: (s) => st(s, []), batch: async <T,>(l: D1Statement[]) => { const o: D1Result<T>[] = []; for (const s of l) o.push(await s.all<T>()); return o; } };
const types: Record<string, string> = { js: 'text/javascript', html: 'text/html', css: 'text/css', svg: 'image/svg+xml', png: 'image/png', webp: 'image/webp', woff2: 'font/woff2', json: 'application/json', ttf: 'font/ttf' };
createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost:8088');
  if (url.pathname === '/api/events') {
    const body = await new Promise<string>((r) => { let b = ''; req.on('data', (c) => (b += c)); req.on('end', () => r(b)); });
    const request = Object.assign(new Request(url, { method: req.method, body }), { cf: { country: 'ID' } });
    const out = req.method === 'DELETE' ? await onRequestDelete({ request, env: { STATS: db } }) : await onRequestPost({ request, env: { STATS: db } });
    res.writeHead(out.status); res.end(); console.log('events', req.method, out.status); return;
  }
  let p = 'dist' + url.pathname;
  if (!existsSync(p) || statSync(p).isDirectory()) p = existsSync(p + '/index.html') ? p + '/index.html' : 'dist/index.html';
  res.writeHead(200, { 'content-type': types[p.split('.').pop() ?? ''] ?? 'application/octet-stream' }); res.end(readFileSync(p));
}).listen(8088);
