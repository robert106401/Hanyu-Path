import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync, readFileSync } from 'node:fs';
// Usage: npm run check:usage -- /tmp/demo.json, then:
//   node e2e/admin.mjs /tmp/demo.json [out-dir]
// Opens public/admin with Firebase stubbed (signed in as a demo admin) and the dashboard answered
// from the made-up data, then screenshots each tab, opens a module and a course row, switches the
// cross table, and fails on any page error.
const demo = readFileSync(process.argv[2] ?? '/tmp/demo.json', 'utf8');
const out = process.argv[3] ?? '/tmp/e2e/admin/';
mkdirSync(out, { recursive: true });
const ROOT = new URL('../public/admin/', import.meta.url);
const STUB_APP = 'export const initializeApp = () => ({});';
const STUB_AUTH = `
const user = { email: 'demo@example.com', getIdToken: async () => 'demo' };
export const getAuth = () => ({ currentUser: user });
export class GoogleAuthProvider {}
export const onAuthStateChanged = (_a, cb) => setTimeout(() => cb(user), 0);
export const getRedirectResult = async () => null;
export const signInWithPopup = async () => user;
export const signInWithRedirect = async () => undefined;
export const signOut = async () => undefined;`;
const errs = [];
const b = await chromium.launch();
for (const scheme of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 2, colorScheme: scheme });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push(`${scheme} pageerror ${e.message}`));
  await p.route('https://www.gstatic.com/**', (r) => r.fulfill({ contentType: 'text/javascript', body: r.request().url().includes('auth') ? STUB_AUTH : STUB_APP }));
  await p.route('https://admin.test/**', (r) => {
    const path = new URL(r.request().url()).pathname;
    if (path.startsWith('/api/admin/dashboard')) return r.fulfill({ contentType: 'application/json', body: demo });
    const file = path === '/admin/' ? 'index.html' : path.replace('/admin/', '');
    return r.fulfill({ contentType: file.endsWith('.js') ? 'text/javascript' : 'text/html', body: readFileSync(new URL(file, ROOT)) });
  });
  await p.goto('https://admin.test/admin/');
  await p.waitForSelector('#kpis .tile');
  const shot = (name) => p.screenshot({ path: `${out}${scheme}-${name}.png`, fullPage: true });
  await shot('overview');
  await p.click('[data-tab="modules"]');
  await p.click('tr.node[data-key="area:review"]');
  await p.click('tr.node[data-key="part:review.grammar"]');
  await shot('modules');
  await p.click('[data-dim="ver"]');
  await p.click('[data-metric="seconds"]');
  if (!(await p.locator('#cross-table th', { hasText: '1.4.0' }).count())) errs.push(`${scheme}: the cross table has no 1.4.0 column`);
  await p.click('[data-tab="content"]');
  await p.click('tr.node[data-key="course:hsk1"]');
  await shot('content');
  await p.click('[data-tab="versions"]');
  await shot('versions');
  await p.click('[data-tab="users"]');
  await shot('users');
  if (scheme === 'light') {
    await p.selectOption('#cohort', 'new');
    if (!new URL(p.url()).searchParams.has('cohort')) errs.push('the cohort filter is not kept in the address');
  }
  await ctx.close();
}
await b.close();
console.log(errs.length ? errs.join('\n') : `ok, screenshots in ${out}`);
process.exit(errs.length ? 1 : 0);
