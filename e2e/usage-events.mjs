import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { DatabaseSync } from 'node:sqlite';
// Usage: npx expo export -p web, DB=/tmp/usage.db npx tsx e2e/serve-usage.ts, then:
//   node e2e/usage-events.mjs /tmp/usage.db
// A new guest goes through the first run, switches HSK level, opens Me and its Privacy page, then
// puts the tab away. The events the app sent must include each first-run step, the level switch,
// time on screens, and the learner's goals and look.
const db = process.argv[2] ?? '/tmp/usage.db';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const errs = [];
const b = await chromium.launch();
const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
const tap = async (name) => {
  const ok = await p.evaluate((name) => {
    const text = (e) => (e.innerText ?? '').replace(/\s+/g, ' ').trim();
    const el = [...document.querySelectorAll('[role=button],[role=checkbox],[role=radio],[role=tab]')].find(
      (e) => e.getAttribute('aria-label') === name || text(e) === name || text(e).startsWith(name),
    );
    if (!el) return false;
    el.click();
    return true;
  }, name);
  if (!ok) errs.push(`missing ${name}`);
  await sleep(700);
};
await p.goto('http://localhost:8088');
await sleep(1500);
for (const step of ['Start learning', 'Continue as guest →', 'Pass HSK exams', 'Continue', 'HSK 1', 'Start at HSK 1', 'Start learning']) await tap(step);
await sleep(1000);
await tap('HSK 2');
await sleep(1200);
await p.evaluate(() => [...document.querySelectorAll('[role=button]')].find((e) => /^(Me|Open Me)/.test(e.getAttribute('aria-label') ?? ''))?.click());
await sleep(1200);
await tap('Privacy');
await sleep(1200);
await p.evaluate(() => {
  Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true });
  document.dispatchEvent(new Event('visibilitychange'));
});
await sleep(1500);
await b.close();

const rows = new DatabaseSync(db).prepare('SELECT name, item, value, goals, theme FROM events ORDER BY at').all();
const has = (name, item) => rows.some((r) => r.name === name && (item === undefined || r.item === item));
for (const step of ['account', 'goal', 'level', 'tour']) if (!has('onboard_step', step)) errs.push(`no onboard_step ${step}`);
if (!rows.some((r) => r.name === 'level_view' && r.value === 2)) errs.push('no level_view for HSK 2');
for (const screen of ['start.firstRun', 'learn.hsk', 'me']) if (!has('screen_time', screen)) errs.push(`no screen_time for ${screen}`);
if (!rows.some((r) => r.name === 'screen_time' && r.goals === 'hsk' && r.theme === 'standard')) errs.push('events lack the goals and look');
console.log(rows.map((r) => `${r.name} ${r.item ?? ''} ${r.value ?? ''} ${r.goals}/${r.theme}`).join('\n'));
console.log(errs.length ? errs.join('\n') : 'usage events: ok');
process.exit(errs.length ? 1 : 0);
