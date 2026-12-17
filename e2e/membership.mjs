import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync } from 'node:fs';
// Usage: npx expo export -p web, serve dist on :8088, then: node e2e/membership.mjs [out-dir]
// Optional: THEME=malam for the night theme, VIEW=375x667 for a small phone.
// A guest opens Me › Membership in English and Indonesian: the User Trial card asks them to sign in,
// the three planned levels follow, and the sign-in button opens the sign-in sheet.
const out = process.argv[2] ?? '/tmp/e2e/membership/';
mkdirSync(out, { recursive: true });
const URL = 'http://localhost:8088';
const KEY = 'hanyu.progress.v1';
const THEME = process.env.THEME ?? 'standard';
const [W, H] = (process.env.VIEW ?? '390x844').split('x').map(Number);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const today = (() => { const d = new Date(); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; })();

const b = await chromium.launch();
const errs = [];
const click = async (p, txt) => {
  const ok = await p.evaluate((txt) => {
    const el = [...document.querySelectorAll('[role=button]')].find((e) => e.innerText?.trim() === txt || e.getAttribute('aria-label') === txt || e.innerText?.trim().startsWith(txt + '\n'));
    if (!el) return false; el.click(); return true;
  }, txt);
  await sleep(400);
  if (!ok) throw new Error('missing: ' + txt);
};
const COPY = {
  en: { me: 'Me', row: 'Membership', join: 'Sign in to join', plans: 'Plans after the trial' },
  id: { me: 'Saya', row: 'Keanggotaan', join: 'Masuk untuk bergabung', plans: 'Paket setelah uji coba' },
};
for (const locale of ['en', 'id']) {
  const ctx = await b.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
  await p.goto(URL);
  await p.evaluate((t) => localStorage.setItem('hanyu.theme', t), THEME);
  await p.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [KEY, {
    locale, line: 'hsk', goals: ['hsk'], xp: 120, placed: true, intro: true, guest: true,
    completed: ['hsk1-u1-l1'], skipped: [], streak: { days: 2, lastDay: today }, mistakes: {}, deck: {}, exams: {},
  }]);
  await p.reload();
  await sleep(1500);
  await p.screenshot({ path: `${out}0-start-${locale}.png` });
  const c = COPY[locale];
  // Me opens from the avatar block at the head of the home screen.
  const opened = await p.evaluate(() => {
    const el = [...document.querySelectorAll('[role=button]')].find((e) => /^(Me|Saya|Open Me|Buka)/.test(e.getAttribute('aria-label') ?? ''));
    if (!el) return false; el.click(); return true;
  });
  if (!opened) await click(p, c.me);
  await sleep(600);
  await p.screenshot({ path: `${out}1-me-${locale}.png` });
  await click(p, c.row);
  await sleep(500);
  const text = await p.evaluate(() => document.body.innerText);
  for (const want of [c.join, c.plans, 'Plus', 'Pro', 'User Trial']) if (!text.includes(want)) errs.push(`${locale}: missing "${want}"`);
  await p.screenshot({ path: `${out}2-membership-${locale}.png` });
  // The page scrolls inside the app frame, so a tall window shows it whole.
  await p.setViewportSize({ width: W, height: 2300 });
  await sleep(400);
  await p.screenshot({ path: `${out}3-membership-full-${locale}.png` });
  await p.setViewportSize({ width: W, height: H });
  await sleep(300);
  await click(p, c.join);
  await sleep(500);
  await p.screenshot({ path: `${out}4-signin-${locale}.png` });
  await ctx.close();
}
await b.close();
if (errs.length) { console.error(errs.join('\n')); process.exit(1); }
console.log('membership: ok →', out);
