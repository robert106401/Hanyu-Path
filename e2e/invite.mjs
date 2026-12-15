import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync } from 'node:fs';
// Usage: build with EXPO_PUBLIC_FIREBASE_EMULATOR=127.0.0.1, serve dist on :8088, run the auth and firestore
// emulators for project demo-hanyu, then: node e2e/invite.mjs [out-dir]
// An inviter signs up and opens Invite friends; a friend arrives through the inviter's link, learns,
// signs up, and shows up in the inviter's list; then the friend hides their progress.
const out = process.argv[2] ?? '/tmp/e2e/invite/';
mkdirSync(out, { recursive: true });
const URL = 'http://localhost:8088';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const today = (() => { const d = new Date(); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; })();
const KEY = 'hanyu.progress.v1';

const b = await chromium.launch();
const errs = [];
async function page(locale = 'en-US') {
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, locale });
  await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: URL });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
  p.on('console', (m) => { if (m.type() === 'error' && !/Firestore|firestore|400|net::/.test(m.text())) errs.push('console ' + m.text()); });
  return p;
}
const click = async (p, txt) => {
  const ok = await p.evaluate((txt) => {
    const els = [...document.querySelectorAll('[role=button],[role=switch],input[type=checkbox]')].filter((e) => (e.innerText?.trim() === txt || e.getAttribute('aria-label') === txt || e.innerText?.trim().startsWith(txt + '\n')) && e.getAttribute('aria-disabled') !== 'true');
    const el = els[0]; if (!el) return false; el.click(); return true;
  }, txt);
  await sleep(300);
  if (!ok) throw new Error('missing: ' + txt);
};
/** scrollSheet scrolls the open bottom sheet (the last scrollable box on the page) to its end. */
const scrollSheet = (p) => p.evaluate(() => {
  const boxes = [...document.querySelectorAll('div')].filter((d) => d.scrollHeight > d.clientHeight + 4 && ['auto', 'scroll'].includes(getComputedStyle(d).overflowY));
  const box = boxes[boxes.length - 1]; if (box) box.scrollTop = box.scrollHeight;
}).then(() => sleep(400));
const text = (p) => p.evaluate(() => document.body.innerText);
const seed = (p, extra) => p.evaluate(([k, v]) => localStorage.setItem(k, JSON.stringify(v)), [KEY, {
  locale: 'en', line: 'hsk', goals: ['hsk'], xp: 120, placed: true,
  completed: ['hsk1-u1-l1', 'hsk1-u1-l2'], skipped: [], streak: { days: 3, lastDay: today }, mistakes: {}, deck: {}, exams: {}, ...extra,
}]);
async function signUp(p, email) {
  await click(p, 'Me');
  await click(p, 'Sign in or sign up');
  await p.fill('input[autocomplete=email]', email);
  await p.fill('input[type=password]', 'secret123');
  await click(p, 'Continue');
  for (let i = 0; i < 40 && !(await text(p)).includes(email); i++) await sleep(250);
  if (!(await text(p)).includes(email)) throw new Error('sign-up did not finish for ' + email);
  await sleep(1500);
}
const uidOf = async (email) => {
  const r = await fetch('http://127.0.0.1:9099/identitytoolkit.googleapis.com/v1/projects/demo-hanyu/accounts:query', {
    method: 'POST', headers: { Authorization: 'Bearer owner', 'Content-Type': 'application/json' }, body: '{}',
  }).then((x) => x.json());
  return (r.userInfo ?? []).find((u) => u.email === email)?.localId;
};

// 1. The inviter signs up and opens the invite sheet: no friends yet.
const a = await page();
await a.goto(URL); await seed(a, {}); await a.reload(); await sleep(1500);
await signUp(a, 'ana@example.com');
await a.screenshot({ path: `${out}1-me.png` });
await click(a, 'Invite friends'); await sleep(2500);
await a.screenshot({ path: `${out}2-sheet.png` });
await scrollSheet(a);
await a.screenshot({ path: `${out}3-sheet-empty.png` });
if (!(await text(a)).includes('No one yet')) throw new Error('expected an empty friends list');
const code = (await uidOf('ana@example.com')).slice(0, 10);

// 2. A friend opens the inviter's link, starts as a beginner, and the referral is saved.
const f = await page('id-ID');
await f.goto(`${URL}/?s=invite&r=${code}`); await sleep(2000);
await f.screenshot({ path: `${out}4-landing.png` });
await click(f, 'Aku pemula'); await sleep(1200);
const saved = await f.evaluate((k) => JSON.parse(localStorage.getItem(k) ?? '{}').referral, KEY);
if (saved?.code !== code) throw new Error('referral not saved: ' + JSON.stringify(saved));
// They finish their first lessons (seeded rather than played), then sign up.
await seed(f, { locale: 'id', referral: saved }); await f.reload(); await sleep(1500);
await f.evaluate(() => { const s = JSON.parse(localStorage.getItem('hanyu.progress.v1')); s.locale = 'en'; localStorage.setItem('hanyu.progress.v1', JSON.stringify(s)); });
await f.reload(); await sleep(1500);
await signUp(f, 'budi@example.com');
await sleep(2500);

// 3. The inviter sees the friend and earns the first friend badge.
await click(a, 'Close').catch(() => undefined);
await a.reload(); await sleep(2500);
await click(a, 'Me').catch(() => undefined);
await click(a, 'Invite friends'); await sleep(2500);
await scrollSheet(a);
await a.screenshot({ path: `${out}5-sheet-joined.png` });
const t1 = await text(a);
if (!t1.includes('1 friend joined') || !t1.includes('studied today')) throw new Error('friend not listed:\n' + t1.slice(-600));

// 4. The friend hides their progress in account settings; the inviter then sees only a count.
await click(f, 'Account');
await f.screenshot({ path: `${out}6-friend-settings.png` });
await f.locator('input[type=checkbox], [role=switch]').first().click(); await sleep(4500);
await a.reload(); await sleep(2500);
await click(a, 'Me').catch(() => undefined);
const t2 = await text(a);
if (!t2.includes('1 joined')) throw new Error('Me row should say 1 joined');
await a.screenshot({ path: `${out}7-me-joined.png` });
await click(a, 'Invite friends'); await sleep(2500);
await scrollSheet(a);
const t3 = await text(a);
if (!t3.includes('1 more keep their progress private')) throw new Error('hidden friend should be private:\n' + t3.slice(-600));
await a.screenshot({ path: `${out}8-sheet-private.png` });

// 5. Indonesian sheet for a guest.
const g = await page('id-ID');
await g.goto(URL); await seed(g, { locale: 'id' }); await g.reload(); await sleep(1500);
await click(g, 'Saya'); await click(g, 'Ajak teman'); await sleep(2500);
await g.screenshot({ path: `${out}9-guest-id.png` });
await scrollSheet(g);
await g.screenshot({ path: `${out}10-guest-id-bottom.png` });

console.log(errs.length ? 'ERRORS\n' + errs.join('\n') : 'invite e2e ok');
await b.close();
