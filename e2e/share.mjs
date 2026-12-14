import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
// Usage: serve dist on :8088; npx tsx e2e/dump.ts > /tmp/e2e/steps.json; LESSONS=<{ids,hsk1,hsk1Last} json>
//   node e2e/share.mjs landing|unit|hsk [390x844] [out-dir]
// landing: a friend opens a shared unit link inside WhatsApp, tries the first lesson, lands in the first-run questions.
// unit / hsk: a learner finishes a unit (with a 7-day streak) or all of HSK 1, opens Share on each celebration
// and saves every card image the sheet draws.
const steps = JSON.parse(readFileSync('/tmp/e2e/steps.json', 'utf8'));
const lessons = JSON.parse(process.env.LESSONS);
const scenario = process.argv[2] ?? 'unit';
const [vw, vh] = (process.argv[3] ?? '390x844').split('x').map(Number);
const out = process.argv[4] ?? '/tmp/e2e/share/';
mkdirSync(out, { recursive: true });
const tag = `${scenario}-${vw}x${vh}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const day = (back) => { const d = new Date(); d.setDate(d.getDate() - back); const p = (n) => String(n).padStart(2, '0'); return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`; };

const WHATSAPP_ANDROID = 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36 WhatsApp/2.24';
const b = await chromium.launch();
const ctx = await b.newContext({
  viewport: { width: vw, height: vh },
  deviceScaleFactor: 2,
  ...(scenario === 'landing' ? { userAgent: WHATSAPP_ANDROID, locale: 'id-ID' } : {}),
});
await ctx.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: 'http://localhost:8088' });
const p = await ctx.newPage();
const errs = [];
p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
p.on('console', (m) => { if (m.type() === 'error') errs.push('console ' + m.text()); });

const click = async (txt, last = false) => {
  const ok = await p.evaluate(([txt, last]) => {
    const els = [...document.querySelectorAll('[role=button],[role=tab],[role=checkbox]')].filter((e) => (e.innerText.trim() === txt || e.getAttribute('aria-label') === txt || e.innerText.trim().startsWith(txt + '\n')) && e.getAttribute('aria-disabled') !== 'true');
    const el = last ? els[els.length - 1] : els[0]; if (!el) return false; el.click(); return true;
  }, [txt, last]);
  await sleep(140);
  if (!ok) throw new Error('missing: ' + JSON.stringify(txt));
};
const has = (txt) => p.evaluate((txt) => document.body.innerText.includes(txt), txt);
const shot = (name) => p.screenshot({ path: `${out}${tag}-${name}.png` });
const offscreen = async () => p.evaluate(() => [...document.querySelectorAll('[role=button]')].filter((e) => e.getBoundingClientRect().height > 0 && e.getBoundingClientRect().bottom > window.innerHeight + 1).map((e) => e.innerText.trim().slice(0, 30)));

/** trace draws a character's strokes on the writing canvas from its stroke medians. */
async function trace(medians) {
  for (const m of medians) {
    const box = await p.evaluate(() => { const r = document.getElementById('hanzi-canvas').getBoundingClientRect(); return [r.x, r.y, r.width]; });
    const pt = ([x, y]) => [box[0] + (x / 1024) * box[2], box[1] + ((900 - y) / 1024) * box[2]];
    const [sx, sy] = pt(m[0]);
    await p.mouse.move(sx, sy); await p.mouse.down();
    for (const q of m.slice(1)) { const [x, y] = pt(q); await p.mouse.move(x, y, { steps: 3 }); }
    await p.mouse.up(); await sleep(80);
  }
}

async function play(id) {
  const lesson = steps[lessons.ids.indexOf(id)];
  for (const s of lesson.steps) {
    await sleep(380);
    if (s.kind === 'next') { try { await click('Continue'); } catch { await click('Got it'); } continue; }
    if (s.kind === 'pick') { await click(s.label); await click('Check'); }
    if (s.kind === 'build') { for (const t of s.tiles) await click(t, true); await click('Check'); }
    if (s.kind === 'skipSpeak') { await click("Can't speak now"); continue; }
    if (s.kind === 'match') { for (const [h, g] of s.pairs) { await click(h); await click(g); } }
    if (s.kind === 'write') { await sleep(300); await trace(s.medians); }
    await sleep(300);
    await click('Continue');
  }
}

/** saveCard writes the card image the share sheet is showing. */
async function saveCard(name) {
  await sleep(900);
  const data = await p.evaluate(async () => {
    const img = [...document.querySelectorAll('img')].find((i) => i.src.startsWith('blob:'));
    if (!img) return null;
    const buf = new Uint8Array(await (await fetch(img.src)).arrayBuffer());
    let s = ''; for (const c of buf) s += String.fromCharCode(c);
    return btoa(s);
  });
  if (!data) throw new Error('no card image in the sheet');
  writeFileSync(`${out}card-${name}.png`, Buffer.from(data, 'base64'));
}

async function shareMoment(name) {
  await click('Share');
  await sleep(1200);
  await shot(`${name}-sheet`);
  console.log(name, 'sheet off-screen buttons:', JSON.stringify(await offscreen()));
  await saveCard(`${name}-story`);
  await click('Square 1:1');
  await saveCard(`${name}-square`);
  await p.fill('input', 'Rina');
  await p.evaluate(() => document.querySelector('input').blur());
  await saveCard(`${name}-square-name`);
  await click('Story 9:16');
  await saveCard(`${name}-story-name`);
  await shot(`${name}-sheet-name`);
  await click('Copy link');
  await sleep(300);
  console.log(name, 'notice:', await has('Link copied') ? 'link copied' : 'no notice');
  await click('Close');
  await sleep(400);
}

if (scenario === 'landing') {
  await p.goto('http://localhost:8088/s/unit/?u=hsk1-u6&n=Rina');
  await sleep(1800);
  console.log('address after landing:', p.url());
  await shot('1-landing');
  console.log('landing off-screen:', JSON.stringify(await offscreen()));
  await click('EN');
  await shot('1b-landing-en');
  await click('I am new to Chinese');
  await sleep(800);
  await shot('2-lesson');
  await play(lessons.ids[0]);
  await sleep(2500);
  for (let i = 0; i < 6 && (await p.evaluate(() => !document.querySelector('[role=checkbox]'))); i++) {
    await click('Continue').catch(() => undefined);
    await sleep(1800);
  }
  await sleep(800);
  await shot('3-after-lesson');
  console.log('after first lesson:', (await p.evaluate(() => document.body.innerText.slice(0, 120))).replace(/\n/g, ' | '));
  await p.goto('http://localhost:8088/');
  await sleep(1500);
  console.log('reload goes to:', (await p.evaluate(() => document.body.innerText.slice(0, 60))).replace(/\n/g, ' | '));
} else {
  const unit = scenario === 'unit';
  const target = unit ? 'hsk1-u1-review' : lessons.hsk1Last;
  const completed = unit ? ['hsk1-u1-l1', 'hsk1-u1-l2', 'hsk1-u1-l3', 'hsk1-u1-l4'] : lessons.hsk1.filter((l) => l !== target);
  const progress = {
    locale: process.env.LOCALE ?? 'en', line: 'hsk', goals: ['hsk'], placed: true, skipped: [], xp: unit ? 40 : 1490, completed, streak: { days: 6, lastDay: day(1) }, mistakes: {}, deck: {}, exams: {},
    feats: { badges: unit ? [] : ['first-lesson', 'first-unit', 'units-5'], bestStreak: 6, perfect: 0, lessonMs: Object.fromEntries(completed.map((l) => [l, 150000])) },
  };
  await p.addInitScript((v) => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('hanyu.progress.v1', v); sessionStorage.setItem('seeded', '1'); } }, JSON.stringify(progress));
  await p.goto('http://localhost:8088/');
  await sleep(1500);
  await click(steps[lessons.ids.indexOf(target)].title);
  await play(target);
  await sleep(2500);
  await click('Continue');
  for (let i = 0; i < 8; i++) {
    await sleep(2000);
    if (await p.evaluate(() => !!document.querySelector('[role=tab]'))) break;
    const text = (await p.evaluate(() => document.body.innerText.slice(0, 40))).replace(/\n/g, ' ');
    const shareable = await p.evaluate(() => [...document.querySelectorAll('[role=button]')].some((e) => e.innerText.trim() === 'Share'));
    console.log(i, text, shareable ? '(share)' : '');
    if (shareable) await shareMoment(`m${i}`);
    await click('Continue');
  }
  const badges = await p.evaluate(() => JSON.parse(localStorage.getItem('hanyu.progress.v1')).feats.badges);
  console.log('guide badge after sharing:', badges.includes('first-share'));
}
console.log(errs.join('\n') || 'no errors');
await b.close();
