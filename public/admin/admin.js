// @ts-check
/**
 * admin.js runs the usage dashboard at mandarinlines.com/admin. It signs the admin in with Google
 * through Firebase Auth (loaded only on this page), asks /api/admin/dashboard for the metrics, and
 * draws them as tiles, two line/bar charts and tables. docs/analytics.md explains every metric.
 */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

/** FIREBASE_CONFIG is the app's public web config (src/account/config.ts); keep the two in step. */
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBSLwZUgqMTqLi-E8xDajjfgGK6rAwplrI',
  authDomain: 'hanyu-path.firebaseapp.com',
  projectId: 'hanyu-path',
  appId: '1:1081495992672:web:a201a96ded7af8688c0605',
};

const auth = getAuth(initializeApp(FIREBASE_CONFIG));
const $ = (/** @type {string} */ id) => /** @type {HTMLElement} */ (document.getElementById(id));

/** filters is what the header controls choose; changing one reloads the dashboard. */
const filters = { days: 30, country: '', lang: '', platform: '' };

// ---------- labels: the dashboard speaks Chinese; event items are mapped to readable names ----------

const COURSE = { hsk1: 'HSK 1', hsk2: 'HSK 2', hsk3: 'HSK 3', hsk4: 'HSK 4', hsk5: 'HSK 5', hsk6: 'HSK 6', life: '生活线', work: '职场线', study: '留学线', csca: 'CSCA' };
const VIEW = {
  learn: 'Learn 学习路径', words: 'Words 单词复习', grammar: 'Grammar 语法手册', mistakes: 'Mistakes 错题本', videos: 'Videos 视频', exams: 'Exams 模拟考',
  talk: 'Talk 语音对话', me: 'Me 我的', 'explore.study': 'Explore · 留学', 'explore.courses': 'Explore · UPER 课程', 'explore.express': 'Explore · 快线预科',
  'explore.study.advice': 'Explore · 定制咨询', 'explore.study.scholarships': 'Explore · 奖学金库', 'me.membership': 'Me · 会员', 'me.achievements': 'Me · 成就',
  'me.lines': 'Me · 我的学习线路', 'me.appearance': 'Me · 外观', 'me.release': 'Me · 版本', 'me.privacy': 'Me · 隐私', 'me.testing': 'Me · 测试工具',
  firstRun: '首次引导', placement: '定级', landing: '分享落地页', 'check.report': '奖学金自测报告',
};
const ACTION = {
  link_open: '打开外链', plan_pick: '会员页点方案', share: '分享', talk_waitlist: 'Talk 预约', sign_in: '登录/注册', check_start: '开始奖学金自测',
  check_done: '完成奖学金自测', test_start: '开始测试', test_done: '完成测试', start_set: '选择起点', goals_chosen: '选学习目的',
};
const ITEM = {
  uper_courses: 'UPER 全部课程', uper_class: 'UPER 某个班', uper_course_advice: 'UPER 选课咨询', uper_advisor: 'UPER 顾问', uper_whatsapp: 'UPER WhatsApp 预约',
  pathway_enrol: '预科项目报名', pathway_advisor: '预科项目顾问', study_library: '留学资料库链接', tester_group: '测试群',
  jump: '跳级测验', placement: '定级测验', beginner: '从零开始', self: '自选级别', test: '测试定级', email: '邮箱', google: 'Google',
  hsk: 'HSK', life: '生活', work: '职场', study: '留学', csca: 'CSCA', words: '单词复习', mistakes: '错题', weak: '弱项专练', grammar: '语法练习',
};
const COUNTRY = new Intl.DisplayNames(['zh-CN'], { type: 'region' });
const countryName = (/** @type {string} */ c) => (c === 'XX' ? '未知' : `${safe(() => COUNTRY.of(c)) ?? c} ${c}`);
const LANG = { en: '英文', id: '印尼文' };
const PLATFORM = { web: '网页', ios: 'iPhone', android: 'Android' };

/** @template T @param {() => T} f */
function safe(f) {
  try {
    return f();
  } catch {
    return undefined;
  }
}

/** @param {Record<string, string>} map @param {unknown} key */
const label = (map, key) => map[String(key)] ?? String(key ?? '–');

// ---------- number formatting, with one rule for empty and zero values ----------

const nf = new Intl.NumberFormat('zh-CN');
/** num writes a count, or – when there is none. */
const num = (/** @type {unknown} */ v) => (v === null || v === undefined || Number.isNaN(Number(v)) ? '–' : nf.format(Math.round(Number(v))));
/** pct writes part/whole as a whole percent, or – when the whole is zero. */
const pct = (/** @type {unknown} */ part, /** @type {unknown} */ whole) => (Number(whole) > 0 ? `${Math.round((Number(part) / Number(whole)) * 100)}%` : '–');
/** minutes writes seconds as minutes with one decimal. */
const minutes = (/** @type {unknown} */ s) => (Number(s) > 0 ? `${(Number(s) / 60).toFixed(1)} 分` : '–');
const esc = (/** @type {unknown} */ s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

// ---------- tiles, tables and charts ----------

/** @param {string} label @param {string} value @param {string} [note] @param {boolean} [hero] */
const tile = (label, value, note = '', hero = false) =>
  `<div class="card tile${hero ? ' hero' : ''}"><div class="label">${esc(label)}</div><div class="value">${esc(value)}</div><div class="note">${esc(note)}</div></div>`;

/**
 * table draws rows as an HTML table; each column is [heading, cell writer]. A cell writer may return
 * {text, heat} to shade the cell on the blue sequential ramp (0–1).
 * @param {string} title @param {string} sub @param {Array<Record<string, any>>} rows
 * @param {Array<[string, (r: Record<string, any>) => string | {text: string, heat: number | null}]>} cols
 */
function table(title, sub, rows, cols) {
  const head = `<h3>${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ''}</h3>`;
  if (rows.length === 0) return `${head}<div class="empty">这段时间还没有数据</div>`;
  const cell = (/** @type {string | {text: string, heat: number | null}} */ c) => {
    if (typeof c === 'string') return `<td>${esc(c)}</td>`;
    if (c.heat === null) return `<td>${esc(c.text)}</td>`;
    const step = Math.min(4, Math.floor(c.heat * 5));
    return `<td class="heat" style="background:var(--seq-${step});${step >= 3 ? 'color:#fff' : ''}">${esc(c.text)}</td>`;
  };
  return `${head}<table><thead><tr>${cols.map(([h]) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${cols.map(([, f]) => cell(f(r))).join('')}</tr>`)
    .join('')}</tbody></table>`;
}

const tip = $('tip');
/** @param {MouseEvent} e @param {string} html */
function showTip(e, html) {
  tip.innerHTML = html;
  tip.style.display = 'block';
  const x = Math.min(e.clientX + 14, window.innerWidth - tip.offsetWidth - 8);
  tip.style.left = `${x}px`;
  tip.style.top = `${e.clientY + 14}px`;
}
const hideTip = () => (tip.style.display = 'none');

/** niceMax rounds a chart's top up to a readable number. */
const niceMax = (/** @type {number} */ v) => {
  if (v <= 5) return 5;
  const p = 10 ** Math.floor(Math.log10(v));
  return Math.ceil(v / p / 2) * p * 2;
};

/**
 * dailyChart draws one value per day: lines (2px, with a hover crosshair) or thin bars. All
 * series share one axis. @param {HTMLElement} host @param {string[]} days
 * @param {Array<{name: string, color: string, values: number[]}>} series @param {'line' | 'bar'} kind
 */
function dailyChart(host, days, series, kind) {
  const W = 1100, H = 220, L = 40, R = 12, T = 10, B = 26;
  const max = niceMax(Math.max(1, ...series.flatMap((s) => s.values)));
  const step = (W - L - R) / Math.max(days.length, 1);
  const x = (/** @type {number} */ i) => L + step * i + step / 2;
  const y = (/** @type {number} */ v) => T + (H - T - B) * (1 - v / max);
  const ticks = [0, max / 2, max];
  const every = Math.ceil(days.length / 10);
  let svg = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(series.map((s) => s.name).join('、'))}，按天">`;
  for (const t of ticks) svg += `<line x1="${L}" x2="${W - R}" y1="${y(t)}" y2="${y(t)}" stroke="var(--grid)"/><text x="${L - 6}" y="${y(t) + 4}" text-anchor="end">${num(t)}</text>`;
  days.forEach((d, i) => {
    if (i % every === 0) svg += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle">${d.slice(5)}</text>`;
  });
  for (const s of series) {
    if (kind === 'bar') {
      const w = Math.max(2, Math.min(24, step - 2));
      s.values.forEach((v, i) => {
        if (v <= 0) return;
        const top = y(v), h = y(0) - top, r = Math.min(4, h, w / 2);
        svg += `<path d="M${x(i) - w / 2},${y(0)}V${top + r}q0,-${r} ${r},-${r}h${w - 2 * r}q${r},0 ${r},${r}V${y(0)}Z" fill="${s.color}"/>`;
      });
    } else {
      svg += `<polyline fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" points="${s.values.map((v, i) => `${x(i)},${y(v)}`).join(' ')}"/>`;
    }
  }
  svg += `<line id="cross" x1="0" x2="0" y1="${T}" y2="${H - B}" stroke="var(--text-secondary)" stroke-dasharray="3 3" visibility="hidden"/>`;
  days.forEach((_, i) => (svg += `<rect data-i="${i}" x="${L + step * i}" y="${T}" width="${step}" height="${H - T - B}" fill="transparent"/>`));
  host.innerHTML = `${svg}</svg>`;
  const cross = /** @type {SVGLineElement} */ (host.querySelector('#cross'));
  host.querySelectorAll('rect[data-i]').forEach((rect) => {
    const i = Number(rect.getAttribute('data-i'));
    rect.addEventListener('mousemove', (e) => {
      cross.setAttribute('x1', String(x(i)));
      cross.setAttribute('x2', String(x(i)));
      cross.setAttribute('visibility', 'visible');
      showTip(/** @type {MouseEvent} */ (e), `<b>${days[i]}</b><br>${series.map((s) => `<span style="color:${s.color}">●</span> ${esc(s.name)} ${num(s.values[i])}`).join('<br>')}`);
    });
    rect.addEventListener('mouseleave', () => {
      cross.setAttribute('visibility', 'hidden');
      hideTip();
    });
  });
}

/** allDays lists every day of the period, so days with no events still show as zero. */
function allDays(/** @type {string} */ from, /** @type {string} */ to) {
  const out = [];
  for (let d = new Date(`${from}T00:00:00Z`); d.toISOString().slice(0, 10) <= to; d.setUTCDate(d.getUTCDate() + 1)) out.push(d.toISOString().slice(0, 10));
  return out;
}

// ---------- the dashboard ----------

/** @param {{from: string, to: string, sections: Record<string, Array<Record<string, any>>>}} data */
function render(data) {
  const s = data.sections;
  const t = s.totals[0] ?? {};
  const st = s.stickiness[0] ?? {};
  const v = s.visits[0] ?? {};
  const daily = s.daily;
  const userDays = daily.reduce((a, d) => a + Number(d.active), 0);
  $('period').textContent = `${data.from} 至 ${data.to}（UTC）${filters.country || filters.lang || filters.platform ? ' · 已筛选' : ''}`;

  $('kpis').innerHTML = [
    tile('活跃学习者', num(t.active), `本时段打开过 App 的设备`, true),
    tile('新增学习者', num(t.newDevices), '第一次打开'),
    tile('日活 / 周活 / 月活', `${num(st.dau)} / ${num(st.wau)} / ${num(st.mau)}`, `粘性（日活÷月活）${pct(st.dau, st.mau)}`),
    tile('完成的课', num(t.lessonsDone), `完课率 ${pct(t.lessonsDone, t.lessonStarts)}（完成÷开始）`),
    tile('人均每天学习', minutes(userDays ? Number(t.learnSeconds) / userDays : 0), '课+练习的时间，按活跃人天平均'),
    tile('每次打开平均', minutes(Number(v.avgMs) / 1000), `共 ${num(v.visits)} 次访问`),
    tile('练习 / 模拟考', `${num(t.practiceDone)} / ${num(t.examsDone)}`, '完成次数'),
    tile('已登录', num(t.signedIn), `占活跃 ${pct(t.signedIn, t.active)}`),
  ].join('');

  const days = allDays(data.from, data.to);
  const byDay = new Map(daily.map((d) => [d.day, d]));
  const series = (/** @type {string} */ key) => days.map((d) => Number(byDay.get(d)?.[key] ?? 0));
  dailyChart($('chart-daily'), days, [
    { name: '活跃人数', color: 'var(--series-1)', values: series('active') },
    { name: '新增人数', color: 'var(--series-2)', values: series('new') },
  ], 'line');
  dailyChart($('chart-lessons'), days, [{ name: '完成的课', color: 'var(--series-1)', values: series('lessons') }], 'bar');

  const f = s.funnel[0] ?? {};
  const steps = [
    ['第一次打开', f.opened], ['完成引导（选目的/起点）', f.onboarded], ['开始第一课', f.started], ['完成第一课', f.finished], ['完成 3 课以上', f.finished3], ['之后又回来', f.returned],
  ];
  $('funnel').innerHTML = `<h3>新用户激活漏斗<small>${num(f.opened)} 台新设备</small></h3>${steps
    .map(([name, n]) => {
      const share = Number(f.opened) > 0 ? (Number(n) / Number(f.opened)) * 100 : 0;
      return `<div class="funnel-row"><span>${esc(name)}</span><div class="track"><div class="fill" style="width:${share}%"></div></div><span class="num">${num(n)} · ${pct(n, f.opened)}</span></div>`;
    })
    .join('')}`;

  const rate = (/** @type {any} */ n, /** @type {any} */ due) => ({ text: pct(n, due), heat: Number(due) > 0 ? Number(n) / Number(due) : null });
  $('retention').innerHTML = table('按周的留存', '格子越深留存越高', s.retention, [
    ['首次打开那周', (r) => `${r.week} 起`], ['人数', (r) => num(r.users)], ['次日', (r) => rate(r.d1, r.d1Due)], ['首周内回来', (r) => rate(r.week1, r.users)],
    ['第 7 天', (r) => rate(r.d7, r.d7Due)], ['第 30 天', (r) => rate(r.d30, r.d30Due)],
  ]);
  $('depth').innerHTML = table('活跃天数分布', '本时段每人来了几天', s.depth, [['天数', (r) => `${r.bucket} 天`], ['人数', (r) => num(r.users)], ['占比', (r) => pct(r.users, t.active)]]);

  const users = (/** @type {Record<string, any>} */ r) => num(r.users);
  $('sources').innerHTML = table('新用户来源', '激活 = 完成过一课', s.sources, [['来源', (r) => r.k], ['新设备', users], ['激活率', (r) => pct(r.activated, r.users)]]);
  $('countries').innerHTML = table('国家/地区', '', s.countries, [['国家', (r) => countryName(r.k)], ['活跃', users], ['完成课', (r) => num(r.lessons)]]);
  $('languages').innerHTML = table('界面语言', '', s.languages, [['语言', (r) => label(LANG, r.k)], ['活跃', users], ['完成课', (r) => num(r.lessons)]]);
  $('platforms').innerHTML = table('平台', '', s.platforms, [['平台', (r) => label(PLATFORM, r.k)], ['活跃', users], ['完成课', (r) => num(r.lessons)]]);
  $('levels').innerHTML = table('当前 HSK 级别', '学习者所在级别', s.levels, [['级别', (r) => `HSK ${r.k}`], ['活跃', users]]);
  $('versions').innerHTML = table('App 版本', '', s.versions, [['版本', (r) => r.k], ['活跃', users]]);

  $('courses').innerHTML = table('各课程/专线', '完课率 = 完成 ÷ 开始', s.courses, [
    ['课程', (r) => label(COURSE, r.k)], ['开始', (r) => num(r.starts)], ['完成', (r) => num(r.done)], ['完课率', (r) => rate(r.done, r.starts)],
    ['中途退出', (r) => num(r.quits)], ['学的人数', (r) => num(r.learners)], ['平均每课', (r) => minutes(r.avgSeconds)],
  ]);
  $('dropLessons').innerHTML = table('退出最多的课', '至少开始 3 次', s.dropLessons, [
    ['课', (r) => r.k], ['开始', (r) => num(r.starts)], ['退出', (r) => num(r.quits)], ['退出率', (r) => pct(r.quits, r.starts)],
  ]);
  $('quitPoints').innerHTML = table('在哪道题退出', '课 id #题号（从 0 起）', s.quitPoints, [
    ['题', (r) => r.k], ['退出', (r) => num(r.quits)], ['其中心用完', (r) => num(r.outOfHearts)],
  ]);
  $('hardest').innerHTML = table('错得最多的题', '错题率 = 答错过的次数 ÷ 这课完成次数，至少完成 5 次；可交给内容审核检查', s.hardest, [
    ['题（课 id #题号）', (r) => r.k], ['答错', (r) => num(r.misses)], ['这课完成', (r) => num(r.done)], ['错题率', (r) => rate(r.misses, r.done)],
  ]);

  $('views').innerHTML = table('页面打开', '不含 App 打开时的第一屏', s.views, [['页面', (r) => label(VIEW, r.k)], ['人数', users], ['次数', (r) => num(r.views)]]);
  $('practice').innerHTML = table('复习与练习', '', s.practice, [['类型', (r) => label(ITEM, r.k)], ['人数', users], ['开始', (r) => num(r.starts)], ['完成', (r) => num(r.done)]]);
  $('exams').innerHTML = table('模拟考', '平均得分率 = 总分 ÷ 满分', s.exams, [
    ['试卷', (r) => r.k], ['开始', (r) => num(r.starts)], ['交卷', (r) => num(r.done)], ['交卷率', (r) => pct(r.done, r.starts)], ['平均得分率', (r) => (r.avgPct === null ? '–' : `${Math.round(r.avgPct)}%`)],
  ]);
  $('actions').innerHTML = table('关键动作', '人数 = 做过这个动作的设备数', s.actions, [
    ['动作', (r) => label(ACTION, r.name)], ['对象', (r) => (r.k ? label(ITEM, r.k) : '–')], ['人数', users], ['次数', (r) => num(r.times)], ['占活跃', (r) => pct(r.users, t.active)],
  ]);

  fillOptions(s.options);
}

/** fillOptions lists the countries, languages and platforms seen in the last 90 days, keeping what is chosen. */
function fillOptions(/** @type {Array<Record<string, any>>} */ options) {
  /** @type {Array<[string, (v: string) => string]>} */
  const kinds = [['country', countryName], ['lang', (v) => label(LANG, v)], ['platform', (v) => label(PLATFORM, v)]];
  for (const [kind, name] of kinds) {
    const select = /** @type {HTMLSelectElement} */ ($(kind));
    const first = select.options[0].outerHTML;
    select.innerHTML = first + options.filter((o) => o.f === kind).map((o) => `<option value="${esc(o.v)}">${esc(name(o.v))}（${num(o.users)}）</option>`).join('');
    select.value = filters[/** @type {'country' | 'lang' | 'platform'} */ (kind)];
  }
}

/** load asks the endpoint for the current filters with a fresh sign-in token. */
async function load() {
  const user = auth.currentUser;
  if (!user) return;
  const q = new URLSearchParams({ days: String(filters.days), country: filters.country, lang: filters.lang, platform: filters.platform });
  $('period').textContent = '加载中…';
  const res = await fetch(`/api/admin/dashboard?${q}`, { headers: { authorization: `Bearer ${await user.getIdToken()}` } });
  if (res.status === 403) return gate(`${user.email} 不是管理员账号。`);
  if (!res.ok) return void ($('period').textContent = `加载失败（${res.status}），请稍后刷新。`);
  render(await res.json());
}

/** gate shows the sign-in screen with a message and hides the dashboard. */
function gate(/** @type {string} */ text) {
  $('gate-text').textContent = text;
  $('gate').hidden = false;
  $('main').hidden = true;
  $('filters').hidden = true;
}

$('signin').addEventListener('click', () => void signInWithPopup(auth, new GoogleAuthProvider()).catch((e) => gate(`登录没有完成：${e.code ?? e.message}`)));
$('signout').addEventListener('click', () => void signOut(auth));
$('days').addEventListener('click', (e) => {
  const button = /** @type {HTMLElement} */ (e.target).closest('button');
  if (!button) return;
  filters.days = Number(button.dataset.days);
  $('days').querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
  void load();
});
for (const kind of /** @type {const} */ (['country', 'lang', 'platform'])) {
  $(kind).addEventListener('change', (e) => {
    filters[kind] = /** @type {HTMLSelectElement} */ (e.target).value;
    void load();
  });
}

onAuthStateChanged(auth, (user) => {
  $('signout').hidden = !user;
  $('who').textContent = user?.email ?? '';
  if (!user) return gate('只有管理员可以查看。请用管理员的 Google 账号登录。');
  $('gate').hidden = true;
  $('main').hidden = false;
  $('filters').hidden = false;
  void load();
});
