// Screenshots the Talk tab (spoken practice placeholder) after a fresh first run.
// Usage: serve dist on :8088, then node e2e/talk.mjs [390x844] [shots-dir] [en|id]
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';

const { chromium } = createRequire(process.env.PW_ROOT ?? import.meta.url)('playwright');
const [size = '390x844', shots = '/tmp/talk-shots', locale = 'en'] = process.argv.slice(2);
const [width, height] = size.split('x').map(Number);
mkdirSync(shots, { recursive: true });
const L = {
  en: { skip: 'Start learning', steps: ['Continue', 'Start learning', 'Continue as guest'], tab: 'Talk' },
  id: { skip: 'Mulai belajar', steps: ['Lanjut', 'Mulai belajar', 'Lanjut sebagai tamu'], tab: 'Bicara' },
}[locale];
const browser = await chromium.launch();
const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: Number(process.env.DPR ?? 2) });
const errors = [];
p.on('pageerror', (e) => errors.push(`pageerror ${e.message}`));
p.on('console', (m) => m.type() === 'error' && errors.push(`console ${m.text()}`));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const click = (label) =>
  p.evaluate((label) => {
    const el = [...document.querySelectorAll('[role=button],[role=radio],[role=tab],[role=checkbox]')].find(
      (e) => e.innerText.trim() === label || e.innerText.trim().startsWith(label + '\n') || e.getAttribute('aria-label') === label,
    );
    // Links such as "Continue as guest" are not buttons; fall back to the innermost element with that text.
    const any = el ?? [...document.querySelectorAll('div,a,span')].reverse().find((e) => e.innerText?.trim().startsWith(label));
    any?.click();
    return Boolean(any);
  }, label);
await p.goto('http://localhost:8088/');
await sleep(1800);
if (locale === 'id') await click('ID');
await sleep(300);
// Skip through the intro and the first-run questions until the bottom bar shows.
for (let i = 0; i < 8; i++) {
  const home = await p.evaluate(() => document.querySelectorAll('[role=tab]').length > 0);
  if (home) break;
  if (await click(L.skip)) {
    await sleep(500);
    continue;
  }
  // The goals step has no Skip: tick the first goal, pick the first level, then go on.
  await p.evaluate(() => [...document.querySelectorAll('[role=checkbox]')][0]?.click());
  await p.evaluate(() => [...document.querySelectorAll('[role=radio]')][0]?.click());
  await sleep(200);
  for (const step of L.steps) await click(step);
  await sleep(500);
}
if (!(await click(L.tab))) errors.push(`missing tab ${L.tab}`);
await sleep(500);
// Scroll the card list a screen at a time so every card's preview is captured.
for (let part = 1; part <= 4; part++) {
  await p.screenshot({ path: `${shots}/${locale}-${size}-${part}.png` });
  const moved = await p.evaluate((h) => {
    const list = [...document.querySelectorAll('div')].find((d) => d.scrollHeight > d.clientHeight + 20 && ['auto', 'scroll'].includes(getComputedStyle(d).overflowY));
    if (!list || list.scrollTop + list.clientHeight >= list.scrollHeight - 2) return false;
    list.scrollTop += h * 0.6;
    return true;
  }, height);
  if (!moved) break;
  await sleep(300);
}
const bar = await p.evaluate(() => [...document.querySelectorAll('[role=tab]')].map((e) => [e.innerText.trim(), Math.round(e.getBoundingClientRect().width)]));
console.log(JSON.stringify({ size, locale, bar, errors }));
await browser.close();
