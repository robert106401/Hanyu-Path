/**
 * admin.js runs the usage dashboard at mandarinlines.com/admin. It signs the admin in with Google
 * through Firebase Auth (loaded only on this page), asks /api/admin/dashboard for the metrics, and
 * draws them on five tabs (overview, modules, learning content, versions, users) under one row of
 * filters, kept in the address so a view can be bookmarked or sent. docs/analytics.md explains every metric.
 */
import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import { getAuth, getRedirectResult, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signInWithRedirect, signOut } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';

/** FIREBASE_CONFIG is the app's public web config (src/account/config.ts); keep the two in step. */
const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBSLwZUgqMTqLi-E8xDajjfgGK6rAwplrI',
  authDomain: 'hanyu-path.firebaseapp.com',
  projectId: 'hanyu-path',
  appId: '1:1081495992672:web:a201a96ded7af8688c0605',
};

const auth = getAuth(initializeApp(FIREBASE_CONFIG));
const $ = (/** @type {string} */ id) => /** @type {HTMLElement} */ (document.getElementById(id));

/** SLICE_KEYS are the filters that choose a slice of learners; with days they make up the query. */
const SLICE_KEYS = /** @type {const} */ (['ver', 'level', 'line', 'lang', 'country', 'platform', 'signed', 'cohort']);
/** @typedef {typeof SLICE_KEYS[number]} SliceKey */

/** filters is what the header controls choose, read from and written back to the address; changing one reloads the dashboard. */
const filters = (() => {
  const q = new URLSearchParams(location.search);
  /** @type {Record<SliceKey, string> & {days: number}} */
  const f = { days: [1, 7, 30, 90].includes(Number(q.get('days'))) ? Number(q.get('days')) : 30, ver: '', level: '', line: '', lang: '', country: '', platform: '', signed: '', cohort: '' };
  for (const k of SLICE_KEYS) f[k] = q.get(k) ?? '';
  return f;
})();

/** view is the open tab and the cross table's choices. */
const view = { tab: location.hash.slice(1) || 'overview', dim: 'level', metric: 'users' };
/** open holds the tree rows (modules, lessons) the admin has expanded, so a reload keeps them open. */
const open = new Set();
/** @type {any} */
let last = null;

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
const LINE = { hsk: 'HSK', life: '生活线', work: '职场线', study: '留学线', csca: 'CSCA' };
const SIGNED = { 1: '已登录', 0: '游客' };
const THEME = { standard: 'Standard', classic: 'Kids', malam: 'Night', '-': '手机版（无主题）' };
const AREA = { learn: 'Learn 学习', review: 'Review 复习', exams: '模拟考试', talk: 'Talk 口语', explore: 'Explore 发现', me: 'Me 我的', start: '首次引导' };
/** SCREEN names screen_time keys; a key not listed is shown by its last part. */
const SCREEN = {
  'learn.hsk': 'HSK 线', 'learn.life': '生活线', 'learn.work': '职场线', 'learn.study': '留学线', 'learn.csca': 'CSCA',
  'review.words': '单词', 'review.grammar': '语法手册', 'review.mistakes': '错题本', 'review.videos': '视频',
  'explore.courses': '课程', 'explore.express': 'Express Line', 'explore.study': 'Study in China', 'start.firstRun': '引导问题', 'start.placement': '定级', 'start.landing': '分享落地页', 'start.test': '定级测试',
  'exams.paper': '做试卷', 'me.membership': '会员', 'me.achievements': '成就', 'me.lines': '我的学习线路', 'me.appearance': '外观', 'me.release': '版本说明', 'me.privacy': '隐私', 'me.testing': '测试工具',
};
const SCREEN_TAIL = { lesson: '上课', test: '跳级测验', practice: '练习', point: '看语法条目', weak: '弱项专练', check: '奖学金自测', hub: '首页', advice: '定制咨询', scholarships: '奖学金库' };
/** screenName names a key on its own row: the page itself when it equals its parent ("路径/列表页"). */
const screenName = (/** @type {string} */ key, /** @type {string} */ parent) => {
  if (key === parent) return key.includes('.') && key.startsWith('learn.') ? '路线图/课程列表' : '本页';
  return SCREEN[key] ?? SCREEN_TAIL[key.split('.').pop() ?? ''] ?? key;
};
const STEP = { intro: '介绍页', account: '登录页', goal: '学习目的', level: '选起点', tour: '线路图' };
const PART = { listening: '听力', reading: '阅读', writing: '书写/写作' };
/** DIM_LABEL writes a value of a cross-table dimension. */
const DIM_LABEL = {
  level: (/** @type {string} */ v) => (v === '0' ? 'CSCA/未定' : `HSK ${v}`), line: (v) => label(LINE, v), ver: (v) => v, platform: (v) => label(PLATFORM, v),
  lang: (v) => label(LANG, v), signed: (v) => label(SIGNED, v), goals: (v) => (v === '-' ? '未选' : v.split('+').map((g) => label(LINE, g)).join('+')), theme: (v) => label(THEME, v),
};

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
/** delta writes the change from the period before as an arrow and percent, or nothing when there is no base. */
const delta = (/** @type {unknown} */ now, /** @type {unknown} */ before) => {
  if (!(Number(before) > 0)) return '';
  const change = Math.round(((Number(now) - Number(before)) / Number(before)) * 100);
  return change === 0 ? '与上一段持平' : `比上一段${change > 0 ? '↑' : '↓'}${Math.abs(change)}%`;
};
/** minutes writes seconds as minutes with one decimal. */
const minutes = (/** @type {unknown} */ s) => (Number(s) > 0 ? `${(Number(s) / 60).toFixed(1)} 分` : '–');
const esc = (/** @type {unknown} */ s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c);

// ---------- tiles, tables and charts ----------

/** @param {string} label @param {string} value @param {string} [note] @param {boolean} [hero] @param {string} [change] */
const tile = (label, value, note = '', hero = false, change = '') =>
  `<div class="card tile${hero ? ' hero' : ''}"><div class="label">${esc(label)}</div><div class="value">${esc(value)}</div><div class="note">${esc(note)}${change ? `<span class="delta">${esc(change)}</span>` : ''}</div></div>`;

/**
 * td writes one table cell: text, or {text, heat} shaded on the blue sequential ramp (0–1). A column
 * that reads a value straight from a row can get null (an event sent without that detail): it shows –.
 * @param {string | null | undefined | {text: string, heat: number | null}} c
 */
function td(c) {
  if (c === null || c === undefined || typeof c !== 'object') return `<td>${esc(c ?? '–')}</td>`;
  if (c.heat === null || !Number.isFinite(c.heat)) return `<td>${esc(c.text)}</td>`;
  const step = Math.max(0, Math.min(4, Math.floor(c.heat * 5)));
  return `<td class="heat" style="background:var(--seq-${step});${step >= 3 ? 'color:#fff' : ''}">${esc(c.text)}</td>`;
}

/**
 * table draws rows as an HTML table; each column is [heading, cell writer]. A cell writer may return
 * {text, heat} to shade the cell on the blue sequential ramp (0–1).
 * @param {string} title @param {string} sub @param {Array<Record<string, any>>} rows
 * @param {Array<[string, (r: Record<string, any>) => string | {text: string, heat: number | null}]>} cols
 */
function table(title, sub, rows, cols) {
  const head = `<h3>${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ''}</h3>`;
  if (rows.length === 0) return `${head}<div class="empty">这段时间还没有数据</div>`;
  return `${head}<table><thead><tr>${cols.map(([h]) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows
    .map((r) => `<tr>${cols.map(([, f]) => td(f(r))).join('')}</tr>`)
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

// ---------- trees: rows that open to show the next level ----------

/**
 * @typedef {{key: string, cells: Array<string | {text: string, heat: number | null}>, children: TreeNode[]}} TreeNode
 */

/**
 * tree draws nested rows as one table; a row with children opens and closes on click and is
 * remembered in `open`. @param {string} title @param {string} sub @param {string[]} heads @param {TreeNode[]} nodes
 */
function tree(title, sub, heads, nodes) {
  const head = `<h3>${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ''}</h3>`;
  if (nodes.length === 0) return `${head}<div class="empty">这段时间还没有数据</div>`;
  /** @type {string[]} */
  const rows = [];
  const walk = (/** @type {TreeNode[]} */ list, /** @type {number} */ depth) => {
    for (const n of list) {
      const kind = n.children.length ? `node${open.has(n.key) ? ' open' : ''}` : 'leaf';
      rows.push(`<tr class="${kind} pad${depth}" data-key="${esc(n.key)}">${n.cells.map(td).join('')}</tr>`);
      if (n.children.length && open.has(n.key)) walk(n.children, depth + 1);
    }
  };
  walk(nodes, 0);
  return `${head}<table><thead><tr>${heads.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
}

// Opening or closing a tree row redraws from the data already loaded.
document.addEventListener('click', (e) => {
  const row = /** @type {HTMLElement} */ (e.target).closest('tr.node');
  if (!row || !last) return;
  const key = row.getAttribute('data-key') ?? '';
  if (open.has(key)) open.delete(key);
  else open.add(key);
  render(last);
});

// ---------- the dashboard ----------

/** @param {{from: string, to: string, prevFrom: string, prevTo: string, sections: Record<string, Array<Record<string, any>>>}} data */
function render(data) {
  last = data;
  const s = data.sections;
  const t = s.totals[0] ?? {};
  const p = s.prevTotals?.[0] ?? {};
  const st = s.stickiness[0] ?? {};
  const v = s.visits[0] ?? {};
  const daily = s.daily;
  const userDays = daily.reduce((a, d) => a + Number(d.active), 0);
  const sliced = SLICE_KEYS.some((k) => filters[k]);
  $('period').textContent = `${data.from} 至 ${data.to}（UTC）${sliced ? ' · 已筛选：' + SLICE_KEYS.filter((k) => filters[k]).map(filterName).join('、') : ''} · 对比上一段 ${data.prevFrom} 至 ${data.prevTo}`;
  $('clear').hidden = !sliced;
  const users = (/** @type {Record<string, any>} */ r) => num(r.users);
  const share = (/** @type {any} */ n) => pct(n, t.active);
  const rate = (/** @type {any} */ n, /** @type {any} */ due) => ({ text: pct(n, due), heat: Number(due) > 0 ? Number(n) / Number(due) : null });

  // ----- overview -----
  $('kpis').innerHTML = [
    tile('活跃学习者', num(t.active), '本时段打开过 App 且有过操作的设备', true, delta(t.active, p.active)),
    tile('新增学习者', num(t.newDevices), '第一次打开', false, delta(t.newDevices, p.newDevices)),
    tile('日活 / 周活 / 月活', `${num(st.dau)} / ${num(st.wau)} / ${num(st.mau)}`, `粘性（日活÷月活）${pct(st.dau, st.mau)}`),
    tile('完成的课', num(t.lessonsDone), `完课率 ${pct(t.lessonsDone, t.lessonStarts)}（完成÷开始）`, false, delta(t.lessonsDone, p.lessonsDone)),
    tile('人均每天学习', minutes(userDays ? Number(t.learnSeconds) / userDays : 0), '课+练习的时间，按活跃人天平均'),
    tile('每次打开平均', minutes(Number(v.avgMs) / 1000), `共 ${num(v.visits)} 次访问`),
    tile('练习 / 模拟考', `${num(t.practiceDone)} / ${num(t.examsDone)}`, '完成次数', false, delta(Number(t.practiceDone) + Number(t.examsDone), Number(p.practiceDone) + Number(p.examsDone))),
    tile('已登录', num(t.signedIn), `占活跃 ${share(t.signedIn)}`),
  ].join('');
  const openOnly = s.openOnly ?? [];
  const openOnlyCount = openOnly.reduce((a, r) => a + Number(r.devices), 0);
  $('open-only').textContent = openOnlyCount
    ? `另有 ${num(openOnlyCount)} 台设备只打开、没有任何操作（多为爬虫、链接预览等程序），所有数字都不计入：${openOnly.map((r) => `${countryName(r.k)} ${num(r.devices)}`).join('、')}。`
    : '';
  const days = allDays(data.from, data.to);
  const byDay = new Map(daily.map((d) => [d.day, d]));
  const series = (/** @type {string} */ key) => days.map((d) => Number(byDay.get(d)?.[key] ?? 0));
  dailyChart($('chart-daily'), days, [
    { name: '活跃人数', color: 'var(--series-1)', values: series('active') },
    { name: '新增人数', color: 'var(--series-2)', values: series('new') },
  ], 'line');
  dailyChart($('chart-lessons'), days, [{ name: '完成的课', color: 'var(--series-1)', values: series('lessons') }], 'bar');
  const written = Number(s.quota[0]?.events ?? 0) * 3;
  $('quota').textContent = `今天（UTC）已写入约 ${num(written)} 行，Cloudflare 免费额度每天 100,000 行（${pct(written, 100000)}）。接近上限时考虑升级每月 5 美元的付费版。`;

  // ----- modules -----
  const minutesPer = (/** @type {Record<string, any>} */ r) => minutes(Number(r.users) > 0 ? Number(r.seconds) / Number(r.users) : 0);
  const maxSeconds = Math.max(1, ...s.areas.map((r) => Number(r.seconds)));
  /** @returns {Array<string | {text: string, heat: number | null}>} */
  const screenCells = (/** @type {Record<string, any>} */ r, /** @type {string} */ name) => [
    name, num(r.users), share(r.users), num(r.opens), { text: minutes(r.seconds), heat: Number(r.seconds) / maxSeconds }, minutesPer(r),
  ];
  const childrenOf = (/** @type {Array<Record<string, any>>} */ list, /** @type {string} */ parent) =>
    list.filter((r) => r.k === parent || r.k.startsWith(`${parent}.`));
  $('areas').innerHTML = tree('板块排行', '人数 = 用过这个板块的设备；占活跃 = 人数 ÷ 活跃学习者', ['板块', '人数', '占活跃', '打开次数', '总时长', '人均时长'],
    s.areas.map((a) => {
      const parts = childrenOf(s.parts, a.k).filter((r) => r.k !== a.k);
      return {
        key: `area:${a.k}`,
        cells: screenCells(a, label(AREA, a.k)),
        children: parts.map((part) => {
          const screens = childrenOf(s.screens, part.k);
          return {
            key: `part:${part.k}`,
            cells: screenCells(part, screenName(part.k, a.k)),
            children: screens.length > 1 ? screens.map((sc) => ({ key: `screen:${sc.k}`, cells: screenCells(sc, screenName(sc.k, part.k)), children: [] })) : [],
          };
        }),
      };
    }));
  renderCross(s.areaBy);
  $('views').innerHTML = table('页面打开', '不含 App 打开时的第一屏', s.views, [['页面', (r) => label(VIEW, r.k)], ['人数', users], ['次数', (r) => num(r.views)]]);
  $('levelViews').innerHTML = table('切换级别', '在 Learn 或模拟考里点了哪一级', s.levelViews, [
    ['位置', (r) => (r.area === 'learn' ? 'Learn' : '模拟考')], ['级别', (r) => DIM_LABEL.level(String(r.k))], ['人数', users], ['次数', (r) => num(r.times)],
  ]);
  $('actions').innerHTML = table('关键动作', '人数 = 做过这个动作的设备数', s.actions, [
    ['动作', (r) => label(ACTION, r.name)], ['对象', (r) => (r.k ? label(ITEM, r.k) : '–')], ['人数', users], ['次数', (r) => num(r.times)], ['占活跃', (r) => share(r.users)],
  ]);

  // ----- learning content -----
  renderLessons(s.lessons, s.courses);
  $('reach').innerHTML = table('HSK 各级学到第几单元', '每人在该级完成过的最远单元', reachRows(s.reach), [
    ['级别', (r) => `HSK ${r.lv}`], ['学过的人', (r) => num(r.users)], ['一半人学到', (r) => `第 ${r.median} 单元`], ['四分之一人学到', (r) => `第 ${r.top} 单元`], ['最远', (r) => `第 ${r.max} 单元`],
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
  $('practice').innerHTML = table('复习与练习', '', s.practice, [['类型', (r) => label(ITEM, r.k)], ['人数', users], ['开始', (r) => num(r.starts)], ['完成', (r) => num(r.done)]]);
  $('grammar').innerHTML = table('查得最多的语法条目', '大纲序号', s.grammar, [['条目', (r) => `第 ${r.k} 条`], ['人数', users], ['次数', (r) => num(r.times)]]);
  $('words').innerHTML = table('点开最多的单词', '单词页里点开的单词卡', s.words, [['单词', (r) => r.k], ['人数', users], ['次数', (r) => num(r.times)]]);
  $('videos').innerHTML = table('视频', '时长 = 播放窗口开着的时间', s.videos, [['视频', (r) => r.k], ['人数', users], ['播放', (r) => num(r.plays)], ['平均观看', (r) => minutes(r.avgSeconds)]]);
  $('exams').innerHTML = table('模拟考', '平均得分率 = 总分 ÷ 满分', s.exams, [
    ['试卷', (r) => r.k], ['开始', (r) => num(r.starts)], ['交卷', (r) => num(r.done)], ['交卷率', (r) => pct(r.done, r.starts)], ['平均得分率', (r) => (r.avgPct === null ? '–' : `${Math.round(r.avgPct)}%`)],
  ]);
  $('examParts').innerHTML = table('模拟考各部分用时', '交卷的试卷里每部分平均用了多久', s.examParts, [
    ['试卷', (r) => r.k], ['部分', (r) => label(PART, r.part)], ['次数', (r) => num(r.n)], ['平均用时', (r) => minutes(r.avgSeconds)],
  ]);

  // ----- versions -----
  $('versions').innerHTML = table('版本对比', '', s.versions, [
    ['版本', (r) => r.k], ['活跃', users], ['新增', (r) => num(r.newUsers)], ['人均完成课', (r) => (Number(r.lessonsPer) > 0 ? Number(r.lessonsPer).toFixed(1) : '–')],
    ['人均使用时长', (r) => minutes(r.secondsPer)], ['新用户次日回访', (r) => rate(r.d1, r.d1Due)],
  ]);

  // ----- users -----
  const stepUsers = new Map(s.onboarding.map((r) => [r.k, Number(r.users)]));
  const firstStep = Math.max(1, ...stepUsers.values());
  $('onboarding').innerHTML = funnel('首次引导每一步', `${num(firstStep)} 人进入过引导`, Object.keys(STEP).filter((k) => stepUsers.has(k)).map((k) => [STEP[k], stepUsers.get(k)]), firstStep);
  const f = s.funnel[0] ?? {};
  $('funnel').innerHTML = funnel('新用户激活', `${num(f.opened)} 台新设备`, [
    ['第一次打开', f.opened], ['完成引导', f.onboarded], ['开始第一课', f.started], ['完成第一课', f.finished], ['完成 3 课以上', f.finished3], ['之后又回来', f.returned],
  ], f.opened);
  $('retention').innerHTML = table('按周的留存', '格子越深留存越高', s.retention, [
    ['首次打开那周', (r) => `${r.week} 起`], ['人数', (r) => num(r.users)], ['次日', (r) => rate(r.d1, r.d1Due)], ['首周内回来', (r) => rate(r.week1, r.users)],
    ['第 7 天', (r) => rate(r.d7, r.d7Due)], ['第 30 天', (r) => rate(r.d30, r.d30Due)],
  ]);
  $('depth').innerHTML = table('活跃天数分布', '本时段每人来了几天', s.depth, [['天数', (r) => `${r.bucket} 天`], ['人数', (r) => num(r.users)], ['占比', (r) => share(r.users)]]);
  $('sources').innerHTML = table('新用户来源', '激活 = 完成过一课', s.sources, [['来源', (r) => r.k], ['新设备', users], ['激活率', (r) => pct(r.activated, r.users)]]);
  $('goals').innerHTML = table('学习目的', '首次引导里选的，可多选', s.goals, [['目的', (r) => DIM_LABEL.goals(String(r.k))], ['人数', users], ['占活跃', (r) => share(r.users)]]);
  $('levels').innerHTML = table('当前 HSK 级别', '学习者所在级别', s.levels, [['级别', (r) => DIM_LABEL.level(String(r.k))], ['活跃', users]]);
  $('countries').innerHTML = table('国家/地区', '', s.countries, [['国家', (r) => countryName(r.k)], ['活跃', users], ['完成课', (r) => num(r.lessons)]]);
  $('languages').innerHTML = table('界面语言', '', s.languages, [['语言', (r) => label(LANG, r.k)], ['活跃', users], ['完成课', (r) => num(r.lessons)]]);
  $('platforms').innerHTML = table('平台', '', s.platforms, [['平台', (r) => label(PLATFORM, r.k)], ['活跃', users], ['完成课', (r) => num(r.lessons)]]);
  $('themes').innerHTML = table('外观主题', '换过主题的次数', s.themes, [['主题', (r) => label(THEME, r.k)], ['人数', users], ['切换', (r) => num(r.picks)]]);

  fillOptions(s.options);
}

/** filterName writes one active filter for the period line. */
function filterName(/** @type {SliceKey} */ k) {
  const v = filters[k];
  if (k === 'level') return DIM_LABEL.level(v);
  if (k === 'line') return label(LINE, v);
  if (k === 'lang') return label(LANG, v);
  if (k === 'platform') return label(PLATFORM, v);
  if (k === 'signed') return label(SIGNED, v);
  if (k === 'cohort') return v === 'new' ? '新用户' : '老用户';
  if (k === 'country') return countryName(v);
  return `版本 ${v}`;
}

/**
 * funnel draws steps as bars against the first step. @param {string} title @param {string} sub
 * @param {Array<[string, any]>} steps @param {any} base
 */
function funnel(title, sub, steps, base) {
  if (!(Number(base) > 0) || steps.length === 0) return `<h3>${esc(title)}</h3><div class="empty">这段时间还没有数据</div>`;
  return `<h3>${esc(title)}<small>${esc(sub)}</small></h3>${steps
    .map(([name, n]) => `<div class="funnel-row"><span>${esc(name)}</span><div class="track"><div class="fill" style="width:${(Number(n) / Number(base)) * 100}%"></div></div><span class="num">${num(n)} · ${pct(n, base)}</span></div>`)
    .join('')}`;
}

/** THIN is the fewest people a cross-table cell needs before its number means much. */
const THIN = 5;

/** renderCross draws the areas × chosen dimension table from the areaBy rows. */
function renderCross(/** @type {Array<Record<string, any>>} */ rows) {
  const mine = rows.filter((r) => r.d === view.dim);
  const host = $('cross-table');
  if (mine.length === 0) return void (host.innerHTML = '<div class="empty">这段时间还没有停留时长数据（细分统计上线（2026-12）后才有）</div>');
  const values = [...new Set(mine.map((r) => String(r.v)))].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
  const areaSeconds = new Map();
  for (const r of mine) areaSeconds.set(r.k, (areaSeconds.get(r.k) ?? 0) + Number(r.seconds));
  const areas = [...areaSeconds.keys()].sort((a, b) => areaSeconds.get(b) - areaSeconds.get(a));
  const at = new Map(mine.map((r) => [`${r.k}|${r.v}`, r]));
  const metric = (/** @type {Record<string, any> | undefined} */ r) => (!r ? 0 : view.metric === 'users' ? Number(r.users) : Number(r.seconds) / Math.max(1, Number(r.users)));
  const max = Math.max(1, ...mine.map(metric));
  const cell = (/** @type {Record<string, any> | undefined} */ r) => {
    if (!r) return '<td>–</td>';
    const text = view.metric === 'users' ? num(r.users) : minutes(metric(r));
    if (Number(r.users) < THIN) return `<td class="thin">${esc(text)}</td>`;
    const step = Math.min(4, Math.floor((metric(r) / max) * 5));
    return `<td class="heat" style="background:var(--seq-${step});${step >= 3 ? 'color:#fff' : ''}" title="${esc(`${num(r.users)} 人 · 共 ${minutes(r.seconds)}`)}">${esc(text)}</td>`;
  };
  const name = DIM_LABEL[/** @type {keyof typeof DIM_LABEL} */ (view.dim)];
  host.innerHTML = `<table><thead><tr><th>板块</th>${values.map((v) => `<th>${esc(name(v))}</th>`).join('')}</tr></thead><tbody>${areas
    .map((a) => `<tr><td>${esc(label(AREA, a))}</td>${values.map((v) => cell(at.get(`${a}|${v}`))).join('')}</tr>`)
    .join('')}</tbody></table>`;
}

/** courseOf is a lesson's course: its HSK level ("hsk3") or its line ("life"). */
const courseOf = (/** @type {string} */ id) => id.split('-')[0];
/** unitOf is a lesson's unit: its id without the lesson part ("hsk3-u2" of "hsk3-u2-l1" or "hsk3-u2-text"). */
const unitOf = (/** @type {string} */ id) => id.replace(/-(l\d+|text)$/, '');

/** unitName writes an HSK unit as "第 3 单元 · hsk1-u3" and a line's unit by its id. */
const unitName = (/** @type {string} */ unit) => {
  const n = /-u(\d+)$/.exec(unit)?.[1];
  return n ? `第 ${n} 单元 · ${unit}` : unit;
};

/** renderLessons draws courses → units → lessons, summing starts, completions and quits up the tree. */
function renderLessons(/** @type {Array<Record<string, any>>} */ lessons, /** @type {Array<Record<string, any>>} */ courses) {
  const learnersOf = new Map(courses.map((c) => [c.k, c.learners]));
  /** @typedef {{starts: number, done: number, quits: number, time: number, learners: number}} Sum */
  const sum = (/** @type {Array<Record<string, any>>} */ rows) =>
    rows.reduce((a, r) => ({ starts: a.starts + Number(r.starts), done: a.done + Number(r.done), quits: a.quits + Number(r.quits), time: a.time + Number(r.avgSeconds ?? 0) * Number(r.done), learners: Math.max(a.learners, Number(r.learners)) }), { starts: 0, done: 0, quits: 0, time: 0, learners: 0 });
  const maxStarts = Math.max(1, ...lessons.map((r) => Number(r.starts)));
  const cells = (/** @type {Sum} */ x, /** @type {string} */ name, /** @type {any} */ learners) => [
    name, num(learners), { text: num(x.starts), heat: x.starts / Math.max(maxStarts, x.starts) }, num(x.done), { text: pct(x.done, x.starts), heat: x.starts > 0 ? x.done / x.starts : null },
    pct(x.quits, x.starts), minutes(x.done > 0 ? x.time / x.done : 0),
  ];
  const group = (/** @type {Array<Record<string, any>>} */ rows, /** @type {(r: Record<string, any>) => string} */ by) => {
    const m = new Map();
    for (const r of rows) m.set(by(r), [...(m.get(by(r)) ?? []), r]);
    return [...m.entries()].sort(([a], [b]) => a.localeCompare(b, 'en', { numeric: true }));
  };
  $('lessons').innerHTML = tree('课程 → 单元 → 课', '学的人数：课程按人去重；单元取人数最多的一课', ['内容', '学的人数', '开始', '完成', '完课率', '退出率', '平均每课'],
    group(lessons, (r) => courseOf(r.k)).map(([course, rows]) => ({
      key: `course:${course}`,
      cells: cells(sum(rows), label(COURSE, course), learnersOf.get(course)),
      children: group(rows, (r) => unitOf(r.k)).map(([unit, unitRows]) => ({
        key: `unit:${unit}`,
        cells: cells(sum(unitRows), unitName(unit), sum(unitRows).learners),
        children: unitRows.length > 1 ? unitRows.map((r) => ({ key: `lesson:${r.k}`, cells: cells(sum([r]), r.k, r.learners), children: [] })) : [],
      })),
    })));
}

/** reachRows turns per-unit counts into one row per HSK level: people, the unit half and a quarter of them reached, the furthest. */
function reachRows(/** @type {Array<Record<string, any>>} */ rows) {
  /** @type {Map<string, Array<{u: number, users: number}>>} */
  const byLevel = new Map();
  for (const r of rows) byLevel.set(r.lv, [...(byLevel.get(r.lv) ?? []), { u: Number(r.u), users: Number(r.users) }]);
  return [...byLevel.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([lv, list]) => {
    const total = list.reduce((a, x) => a + x.users, 0);
    // The unit reached by at least `share` of the level's learners, counting from the furthest down.
    const reachedBy = (/** @type {number} */ share) => {
      let seen = 0;
      for (const x of [...list].sort((a, b) => b.u - a.u)) {
        seen += x.users;
        if (seen >= total * share) return x.u;
      }
      return list[0]?.u ?? 0;
    };
    return { lv, users: total, median: reachedBy(0.5), top: reachedBy(0.25), max: Math.max(...list.map((x) => x.u)) };
  });
}

/** fillOptions lists each filter's values seen in the last 90 days, keeping what is chosen. */
function fillOptions(/** @type {Array<Record<string, any>>} */ options) {
  /** @type {Array<[SliceKey, (v: string) => string]>} */
  const kinds = [['country', countryName], ['lang', (v) => label(LANG, v)], ['platform', (v) => label(PLATFORM, v)], ['ver', (v) => v], ['level', DIM_LABEL.level], ['line', (v) => label(LINE, v)]];
  for (const [kind, name] of kinds) {
    const select = /** @type {HTMLSelectElement} */ ($(kind));
    const first = select.options[0].outerHTML;
    const list = options.filter((o) => o.f === kind).sort((a, b) => (kind === 'level' ? Number(a.v) - Number(b.v) : kind === 'ver' ? String(b.v).localeCompare(String(a.v), 'en', { numeric: true }) : 0));
    select.innerHTML = first + list.map((o) => `<option value="${esc(o.v)}">${esc(name(String(o.v)))}（${num(o.users)}）</option>`).join('');
    select.value = filters[kind];
  }
}

/** showTab shows one tab's panel and keeps it in the address. */
function showTab(/** @type {string} */ tab) {
  view.tab = document.querySelector(`[data-panel="${tab}"]`) ? tab : 'overview';
  document.querySelectorAll('[data-panel]').forEach((el) => ((/** @type {HTMLElement} */ (el)).hidden = el.getAttribute('data-panel') !== view.tab));
  $('tabs').querySelectorAll('button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === view.tab)));
  history.replaceState(null, '', `${location.pathname}${location.search}#${view.tab}`);
}

/** load asks the endpoint for the current filters with a fresh sign-in token, after writing them to the address. */
async function load() {
  const user = auth.currentUser;
  if (!user) return;
  const q = new URLSearchParams({ days: String(filters.days) });
  for (const k of SLICE_KEYS) if (filters[k]) q.set(k, filters[k]);
  history.replaceState(null, '', `${location.pathname}?${q}#${view.tab}`);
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
  $('tabs').hidden = true;
}

/** segment wires a row of buttons where one is pressed; pick gets the pressed button's data. */
function segment(/** @type {string} */ id, /** @type {(b: HTMLElement) => void} */ pick, /** @type {(b: HTMLElement) => boolean} */ pressed) {
  const host = $(id);
  host.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(pressed(b))));
  host.addEventListener('click', (e) => {
    const button = /** @type {HTMLElement} */ (e.target).closest('button');
    if (!button) return;
    host.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    pick(button);
  });
}

// A blocked pop-up (some browsers and in-app browsers) falls back to signing in on a full page.
$('signin').addEventListener('click', () =>
  void signInWithPopup(auth, new GoogleAuthProvider()).catch((e) =>
    e.code === 'auth/popup-blocked' ? signInWithRedirect(auth, new GoogleAuthProvider()) : gate(`登录没有完成：${e.code ?? e.message}`),
  ),
);
void getRedirectResult(auth).catch((e) => gate(`登录没有完成：${e.code ?? e.message}`));
$('signout').addEventListener('click', () => void signOut(auth));
segment('days', (b) => { filters.days = Number(b.dataset.days); void load(); }, (b) => Number(b.dataset.days) === filters.days);
segment('cross-dim', (b) => { view.dim = b.dataset.dim ?? 'level'; if (last) renderCross(last.sections.areaBy); }, (b) => b.dataset.dim === view.dim);
segment('cross-metric', (b) => { view.metric = b.dataset.metric ?? 'users'; if (last) renderCross(last.sections.areaBy); }, (b) => b.dataset.metric === view.metric);
for (const kind of SLICE_KEYS) {
  const select = /** @type {HTMLSelectElement} */ ($(kind));
  select.value = filters[kind];
  select.addEventListener('change', () => {
    filters[kind] = select.value;
    void load();
  });
}
$('clear').addEventListener('click', () => {
  for (const k of SLICE_KEYS) filters[k] = '';
  void load();
});
$('tabs').addEventListener('click', (e) => {
  const button = /** @type {HTMLElement} */ (e.target).closest('button');
  if (button?.dataset.tab) showTab(button.dataset.tab);
});
showTab(view.tab);

onAuthStateChanged(auth, (user) => {
  $('signout').hidden = !user;
  $('who').textContent = user?.email ?? '';
  if (!user) return gate('只有管理员可以查看。请用管理员的 Google 账号登录。');
  $('gate').hidden = true;
  $('main').hidden = false;
  $('filters').hidden = false;
  $('tabs').hidden = false;
  void load();
});
