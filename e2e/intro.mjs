// Screenshots each page of the first-run intro and checks its button stays on screen.
// Usage: node e2e/intro.mjs [dist/single.html] [390x844] [shots-dir] [en|id]
import { mkdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

const { chromium } = createRequire(import.meta.url)('playwright');
const [page = 'dist/single.html', size = '390x844', shots = '/tmp/intro-shots', locale = 'en'] = process.argv.slice(2);
const [width, height] = size.split('x').map(Number);
mkdirSync(shots, { recursive: true });
const browser = await chromium.launch();
const p = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 2 });
const errors = [];
p.on('pageerror', (e) => errors.push(`pageerror ${e.message}`));
p.on('console', (m) => m.type() === 'error' && errors.push(`console ${m.text()}`));
await p.goto('file://' + resolve(page));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(1500);
const click = (label) =>
  p.evaluate((label) => {
    const el = [...document.querySelectorAll('[role=button]')].find((e) => e.innerText.trim() === label);
    el?.click();
    return Boolean(el);
  }, label);
if (locale === 'id') await click('ID');
await sleep(300);
const next = locale === 'id' ? 'Lanjut' : 'Next';
const start = locale === 'id' ? 'Pilih jalurku' : 'Choose my line';
const bad = [];
for (let i = 1; i <= 8; i++) {
  await sleep(700);
  await p.screenshot({ path: `${shots}/${locale}-${size}-${i}.png` });
  const label = i === 8 ? start : next;
  const box = await p.evaluate((label) => {
    const el = [...document.querySelectorAll('[role=button]')].find((e) => e.innerText.trim() === label);
    return el ? el.getBoundingClientRect().bottom : -1;
  }, label);
  if (box < 0 || box > height + 1) bad.push(`page ${i}: ${label} at ${box}`);
  await click(label);
}
await sleep(600);
const goal = await p.evaluate(() => document.body.innerText.includes('Chinese for') || document.body.innerText.includes('Untuk apa'));
// The questions after the intro: tick two goals, pick HSK 3, then the line map; then step back once.
const tick = (n) => p.evaluate((n) => [...document.querySelectorAll('[role=checkbox]')][n]?.click(), n);
await tick(0);
await tick(2);
await sleep(300);
await p.screenshot({ path: `${shots}/${locale}-${size}-q1.png` });
await click(locale === 'id' ? 'Lanjut' : 'Continue');
await sleep(600);
await p.evaluate(() => [...document.querySelectorAll('[role=radio]')][2]?.click());
await sleep(300);
await p.screenshot({ path: `${shots}/${locale}-${size}-q2.png` });
const back = locale === 'id' ? 'Kembali' : 'Back';
const backTo = async () => {
  await p.evaluate((back) => document.querySelector(`[aria-label="${back}"]`)?.click(), back);
  await sleep(500);
};
await backTo();
const keptGoals = await p.evaluate(() => [...document.querySelectorAll('[role=checkbox]')].filter((e) => e.style.borderWidth === "2px").length);
await click(locale === 'id' ? 'Lanjut' : 'Continue');
await sleep(500);
await p.evaluate(() => [...document.querySelectorAll('[role=radio]')][2]?.click());
await sleep(200);
await click(locale === 'id' ? 'Mulai di HSK 3' : 'Start at HSK 3');
await sleep(700);
await p.screenshot({ path: `${shots}/${locale}-${size}-q3.png` });
await backTo();
const levelAgain = await p.evaluate(() => document.querySelectorAll('[role=radio]').length);
console.log(JSON.stringify({ goalAfter: goal, keptGoals, levelAgain, offscreen: bad, errors }));
await browser.close();
