// Plays every life or work lesson listed in a steps file and checks each answer is marked
// right and the Check/Continue button stays on screen.
// Usage: npx tsx e2e/dump-tracks.ts work-1f > /tmp/steps.json
//        node e2e/tracks.mjs /tmp/steps.json dist/single.html 390x844 [shots-dir]
import { mkdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';

// Playwright is installed globally in the dev container, so load it with require.
const { chromium } = createRequire(import.meta.url)('playwright');

const [stepsFile, page = 'dist/single.html', size = '390x844', shots = '/tmp/track-shots'] = process.argv.slice(2);
const units = JSON.parse(readFileSync(stepsFile, 'utf8'));
const [width, height] = size.split('x').map(Number);
mkdirSync(shots, { recursive: true });
const browser = await chromium.launch();
const p = await browser.newPage({ viewport: { width, height } });
const errors = [];
p.on('pageerror', (e) => errors.push(`pageerror ${e.message}`));
p.on('console', (m) => m.type() === 'error' && errors.push(`console ${m.text()}`));
await p.goto('file://' + resolve(page));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
await sleep(1500);
// A fresh start opens the first-run flow: pick the HSK goal and go straight to Learn.
// A fresh start opens with the swipeable intro; skip it to reach the goal question.
await p.evaluate(() => [...document.querySelectorAll('[role=button]')].find((e) => e.innerText.trim() === 'Start learning')?.click());
await sleep(300);
await p.evaluate(() => document.querySelector('[role=checkbox][aria-label="Pass HSK exams"]')?.click());
await sleep(200);
// Goals, then the level step (HSK 1 "I'm new to Chinese" starts at once), then the line map.
for (const label of ['Continue', "I'm new to Chinese", 'Start at HSK 1', 'Start learning']) {
  await p.evaluate((label) => [...document.querySelectorAll('[role=button],[role=radio]')].find((e) => e.innerText.trim() === label || e.innerText.split('\n').includes(label))?.click(), label);
  await sleep(500);
}

const visible = (txt) =>
  p.evaluate((txt) => [...document.querySelectorAll('[role=button],[role=tab]')].some((e) => (e.innerText.trim() === txt || e.getAttribute('aria-label') === txt) && e.getBoundingClientRect().height > 0), txt);
const click = async (txt, last = false) => {
  const ok = await p.evaluate(({ txt, last }) => {
    const els = [...document.querySelectorAll('[role=button],[role=tab]')].filter(
      (e) => (e.innerText.trim() === txt || e.getAttribute('aria-label') === txt) && e.getAttribute('aria-disabled') !== 'true',
    );
    const el = last ? els[els.length - 1] : els[0];
    if (!el) return false;
    el.click();
    return true;
  }, { txt, last });
  await sleep(130);
  if (!ok) throw new Error('missing: ' + JSON.stringify(txt));
};
const offscreen = [];
const ctaCheck = async (where) => {
  const bad = await p.evaluate(() =>
    [...document.querySelectorAll('[role=button]')]
      .filter((e) => ['Check', 'Continue', 'Got it'].includes(e.getAttribute('aria-label')))
      .filter((e) => e.getBoundingClientRect().bottom > window.innerHeight + 1)
      .map((e) => e.getAttribute('aria-label')),
  );
  if (bad.length) offscreen.push(`${where}:${bad.join(',')}`);
};

// The line home shows one section (district, floor or campus spot) at a time and opens on the first
// unfinished one; tap the section tabs until the unit's card shows.
const openSectionOf = async (title) => {
  // Tabs can reveal more tabs (the work tower's role-pack floor shows its departments), so rescan after each tap.
  const tried = new Set(['HSK', 'Life', 'Daily life', 'Work', 'Study', 'CSCA', 'Learn', 'Review', 'Exams', 'Explore', 'Me']);
  let first = null;
  for (;;) {
    const tabs = await p.evaluate(() => [...document.querySelectorAll('[role=tab]')].map((e) => e.getAttribute('aria-label') ?? e.innerText.trim()));
    first ??= tabs;
    // Try tabs a tap revealed first, so a floor's departments are opened before moving on.
    const tab = tabs.find((t) => !tried.has(t) && !first.includes(t)) ?? tabs.find((t) => !tried.has(t));
    if (!tab) return;
    tried.add(tab);
    await click(tab);
    await sleep(300);
    if (await visible(title)) return;
  }
};

// Switch to the line of the first unit with the switch at the top of Learn.
await click(units[0].id.startsWith('life-') ? 'Life' : units[0].id.startsWith('study-') ? 'Study' : units[0].id.startsWith('csca-') ? 'CSCA' : 'Work');
await sleep(600);

for (const unit of units) {
  for (const [li, lesson] of unit.lessons.entries()) {
    if (!(await visible(lesson.title)) && !(await visible(unit.title))) await openSectionOf(unit.title);
    if (!(await visible(lesson.title))) await click(unit.title);
    await click(lesson.title);
    for (const [si, s] of lesson.steps.entries()) {
      await sleep(400);
      const tag = `${unit.id}-l${li + 1}-s${si + 1}-${s.ex}`;
      await ctaCheck(tag);
      await p.screenshot({ path: `${shots}/${tag}.png` });
      if (s.kind === 'next') { try { await click('Continue'); } catch { await click('Got it'); } continue; }
      if (s.kind === 'skipSpeak') { await click("Can't speak now"); continue; }
      if (s.kind === 'pick') { await click(s.label); await click('Check'); }
      if (s.kind === 'build') {
        // Every word tile must sit above the Check button without scrolling.
        const hidden = await p.evaluate(() => {
          const check = [...document.querySelectorAll('[role=button]')].find((e) => e.getAttribute('aria-label') === 'Check');
          const top = check ? check.getBoundingClientRect().top : window.innerHeight;
          return [...document.querySelectorAll('[role=button]')].filter((e) => (e.getAttribute('aria-label') ?? '').includes('\n') && e.getBoundingClientRect().bottom > top).length;
        });
        if (hidden) offscreen.push(`${tag}:${hidden} tiles below the fold`);
      }
      if (s.kind === 'build') { for (const t of s.tiles) await click(t, true); await click('Check'); }
      if (s.kind === 'order') { for (const t of s.items) await click(t); await click('Check'); }
      if (s.kind === 'match') for (const [h, g] of s.pairs) { await click(h); await click(g); }
      const txt = await p.evaluate(() => document.body.innerText);
      if (!['Great job!', 'Nice!', 'Excellent!'].some((w) => txt.includes(w))) {
        await p.screenshot({ path: `${shots}/FAIL-${tag}.png` });
        throw new Error(`not marked right: ${tag} ${JSON.stringify(s)}`);
      }
      await sleep(300);
      await ctaCheck(`${tag}-feedback`);
      if (s.ex === 'group_reply' || s.ex === 'chat') await p.screenshot({ path: `${shots}/${tag}-feedback.png` });
      await click('Continue');
    }
    await sleep(900);
    await p.screenshot({ path: `${shots}/${unit.id}-l${li + 1}-done.png` });
    while (await visible('Continue')) { await click('Continue'); await sleep(700); }
  }
  console.log('✓', unit.id);
}
await p.screenshot({ path: `${shots}/line-after.png` });
console.log(size, 'all lessons passed; offscreen CTA:', offscreen.length ? offscreen.join(' ') : 'none');
console.log(errors.join('\n') || 'no errors');
await browser.close();
