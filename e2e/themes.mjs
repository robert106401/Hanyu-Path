import { createRequire } from 'node:module'; const { chromium } = createRequire(process.env.PW_ROOT ?? '/usr/lib/node_modules/')('playwright');
// Usage: serve dist on :8088, node e2e/themes.mjs [390x844] — screenshots home, a lesson, exams and Me in every theme.
const [vw, vh] = (process.argv[2] ?? '390x844').split('x').map(Number);
const themes = (process.env.THEMES ?? 'standard,classic,glass,tropis,batik,malam').split(',');
const out = '/tmp/e2e/shots/';
const progress = { locale: 'en', xp: 120, completed: ['hsk1-u1-l1', 'hsk1-u1-l2'], streak: { days: 3, lastDay: null }, mistakes: {}, deck: {},
  feats: { badges: ['first-lesson'], bestStreak: 3, perfect: 1, lessonMs: {} } };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const b = await chromium.launch();
for (const theme of themes) {
  const p = await b.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: Number(process.env.DPR ?? 1) });
  const errs = [];
  p.on('pageerror', (e) => errs.push('pageerror ' + e.message));
  await p.addInitScript(([v, t]) => { localStorage.setItem('hanyu.progress.v1', v); localStorage.setItem('hanyu.theme', t); }, [JSON.stringify(progress), theme]);
  await p.goto('http://localhost:8088/');
  await sleep(1800);
  const click = async (txt) => {
    const ok = await p.evaluate((txt) => { const el = [...document.querySelectorAll('[role=button],[role=tab],[role=radio]')].find((e) => e.innerText.trim() === txt || e.getAttribute('aria-label') === txt); if (!el) return false; el.click(); return true; }, txt);
    await sleep(500); if (!ok) throw new Error(theme + ' missing: ' + txt);
  };
  await p.screenshot({ path: `${out}${theme}-home.png` });
  await click('Exams'); await p.screenshot({ path: `${out}${theme}-exams.png` });
  await click('Me'); await p.screenshot({ path: `${out}${theme}-me.png` });
  await click('Learn'); await sleep(300);
  await p.evaluate(() => { const el = [...document.querySelectorAll('[role=button]')].find((e) => /What's your name/.test(e.innerText + (e.getAttribute('aria-label') ?? ''))); el?.click(); });
  await sleep(500); await click('Start').catch(() => p.evaluate(() => { const el = [...document.querySelectorAll('[role=button]')].find((e) => /start/i.test(e.innerText)); el?.click(); }));
  await sleep(900); await p.screenshot({ path: `${out}${theme}-lesson.png` });
  await click('Continue').catch(() => {}); await sleep(600); await p.screenshot({ path: `${out}${theme}-lesson2.png` });
  console.log(theme, errs.length ? errs : 'ok');
  await p.close();
}
await b.close();
