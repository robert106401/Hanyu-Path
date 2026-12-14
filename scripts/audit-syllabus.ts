// Whole-course syllabus audit against the 2025 HSK 3.0 lists. Run: npx tsx scripts/audit-syllabus.ts
// Complements check:content (which checks each unit on its own) with course-wide checks:
// words taught twice, level crossing, coverage of every word and sense of each level the
// course reaches (1–4), syllabus-unlisted compounds, untaught vocabulary entries, numbered
// grammar cards (number must belong to the card's level), grammar-point coverage per level,
// level-4 and level-5+ grammar shapes below the unit's level, and level-2 的-phrases (……是我的。) inside HSK 1 units.
import { readFileSync } from 'node:fs';
import { COURSE } from '../src/content/course';
import { WORDS, getWord, type WordId } from '../src/content/words';
import { wordsUsed } from '../src/content/check';
import { syllabusLevel } from './hsk-level';

const { levels } = JSON.parse(readFileSync('data/hsk-levels-2025.json', 'utf8')) as { levels: Record<string, number> };
// Level-N readings of lower-level hanzi (长_zhang, 着_zhao2…) and grammar-listed measure words
// that the HSK 3/4 unit plans make units teach; they count towards coverage of their level.
const plannedSenses = new Map<string, number>();
for (const lv of [3, 4]) {
  const plan = JSON.parse(readFileSync(`data/hsk${lv}-units-2025.json`, 'utf8')) as {
    senses?: Record<string, string[]>;
  };
  for (const id of Object.values(plan.senses ?? {}).flat()) plannedSenses.set(id, lv);
}

// Grammar point numbers per level, read from the syllabus tables (一级 1–70 … 四级 245–339, 五级 340 … 七-九级 593).
const LEVEL_NAME: Record<string, number> = { 一级: 1, 二级: 2, 三级: 3, 四级: 4, 五级: 5, 六级: 6, '七-九级': 7 };
const grammarLevel = new Map<number, number>();
for (const [file, fixed] of [
  ['data/hsk-grammar-2025.md', 0],
  ['data/hsk-grammar-2025-level4.md', 4],
  ['data/hsk-grammar-2025-level5-9.md', 0],
] as const) {
  let lv = fixed;
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const h = /^## (\S+)/.exec(line);
    if (h && LEVEL_NAME[h[1]]) lv = LEVEL_NAME[h[1]];
    const row = /^\| (\d+) \|/.exec(line);
    if (row && lv) grammarLevel.set(Number(row[1]), lv);
  }
}
const courseLevels = [...new Set(COURSE.map((u) => u.level))].sort();
const CARD = /〔(一级|二级|三级|四级|五级|六级)\s*([^〕]+)〕/;
const cardNumbers = (spec: string) =>
  [...spec.matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)].flatMap(([, a, b]) =>
    Array.from({ length: Number(b ?? a) - Number(a) + 1 }, (_, i) => Number(a) + i),
  );

// every token list inside an exercise (examples, prompts, options, sentences…)
const tokenLists = (v: unknown): string[][] => {
  if (!v || typeof v !== 'object') return [];
  if (Array.isArray(v)) return v.flatMap(tokenLists);
  const o = v as Record<string, unknown>;
  const own = Array.isArray(o.tokens) ? [o.tokens.map(String)] : [];
  return [...own, ...Object.entries(o).flatMap(([k, x]) => (k === 'tokens' ? [] : tokenLists(x)))];
};

const out: string[] = [];
const say = (s: string) => out.push(s);

// 1. who teaches what
const taughtBy = new Map<string, string[]>();
for (const u of COURSE)
  for (const l of u.lessons)
    for (const w of l.teaches) taughtBy.set(w, [...(taughtBy.get(w) ?? []), `${u.id}/${l.id}`]);
say('## Taught in more than one place');
for (const [w, at] of taughtBy) if (at.length > 1) say(`- ${w}: ${at.join(', ')}`);

say('## Level crossing (word level != unit level, proper nouns excluded)');
for (const u of COURSE)
  for (const l of u.lessons)
    for (const w of l.teaches) {
      const e = getWord(w);
      if (e.proper) continue;
      // A scene word (tagged with the line level that first taught it) counts at its syllabus level here.
      const level = 'scene' in e ? (syllabusLevel(e.hanzi)?.level ?? e.level) : e.level;
      if (level !== u.level) say(`- ${u.id}: teaches ${w} (HSK ${level})`);
    }

say('## Words used above unit level');
for (const u of COURSE) {
  const bad = new Set<string>();
  for (const l of u.lessons)
    for (const ex of l.exercises)
      for (const w of wordsUsed(ex)) {
        const e = getWord(w);
        if (!e.proper && e.level > u.level) bad.add(w);
      }
  if (bad.size) say(`- ${u.id}: ${[...bad].join(' ')}`);
}

say('## Vocabulary entries not listed as such in the syllabus (built from parts)');
for (const [id, e] of Object.entries(WORDS)) {
  if ('proper' in e || plannedSenses.has(id)) continue;
  // a second reading of a word listed at the same level (空_kong4, 重_chong2, 过_guo)
  if (id.includes('_') && levels[id.split('_')[0]] === e.level) continue;
  if (!(id in levels) && !(id.endsWith('儿') && id.slice(0, -1) in levels))
    say(`- ${id} = ${syllabusLevel(id)?.parts.join('+')} (taught in ${(taughtBy.get(id) ?? ['nowhere']).join(', ')})`);
}

say('## Vocabulary entries never taught (by level; units not merged yet show up here)');
for (const lv of courseLevels) {
  const ids = Object.keys(WORDS).filter((id) => !taughtBy.has(id) && getWord(id as WordId).level === lv);
  if (ids.length) say(`- HSK ${lv} (${ids.length}): ${ids.join(' ')}`);
}

const taughtListed = new Set<string>();
for (const w of taughtBy.keys()) {
  taughtListed.add(w);
  if (w.endsWith('儿')) taughtListed.add(w.slice(0, -1));
}
for (const lv of courseLevels) {
  const all = [
    ...Object.entries(levels)
      .filter(([, l]) => l === lv)
      .map(([w]) => w),
    ...[...plannedSenses].filter(([, l]) => l === lv).map(([id]) => id),
  ];
  const missing = all.filter((w) => !taughtListed.has(w));
  say(
    `## HSK ${lv}: ${all.length} listed (incl. planned senses), ${all.length - missing.length} taught directly; not taught as a word (${missing.length}):`,
  );
  const notes = missing.map((w) => {
    const inside = [...taughtBy.keys()].filter((t) => t !== w && t.includes(w) && getWord(t as WordId).level <= lv);
    return `${w}${inside.length ? `（inside ${inside.slice(0, 4).join(' ')}）` : ''}`;
  });
  if (notes.length) say(`- ${notes.join(' ')}`);
}

say('## Grammar cards');
const carded = new Map<number, string[]>();
for (const u of COURSE) {
  const cards: string[] = [];
  for (const l of u.lessons)
    for (const ex of l.exercises) {
      if (ex.kind !== 'grammar') continue;
      const m = CARD.exec(ex.card.title.en);
      if (!m) {
        cards.push(`NO-NUMBER: ${ex.card.title.en}`);
        continue;
      }
      const nums = cardNumbers(m[2]);
      const wrong = nums.filter((n) => grammarLevel.get(n) !== LEVEL_NAME[m[1]]);
      for (const n of nums) carded.set(n, [...(carded.get(n) ?? []), u.id]);
      cards.push(`${m[1]}:${m[2].trim()}${wrong.length ? ` WRONG-LEVEL(${wrong.join('、')})` : ''}`);
    }
  say(`- ${u.id} (HSK ${u.level}): ${cards.join(' | ')}`);
}
say('## Grammar points without a numbered card');
say('(level 1: 28–48 are phrase and sentence types often taught without their own card)');
for (const lv of courseLevels) {
  const points = [...grammarLevel].filter(([, l]) => l === lv).map(([n]) => n);
  const missing = points.filter((n) => !carded.has(n));
  say(
    `- HSK ${lv} (${points[0]}–${points.at(-1)}): ${missing.length} of ${points.length} uncarded: ${missing.join(' ')}`,
  );
}
say('## Grammar points carded above unit level');
for (const u of COURSE)
  for (const l of u.lessons)
    for (const ex of l.exercises) {
      if (ex.kind !== 'grammar') continue;
      const m = CARD.exec(ex.card.title.en);
      if (m && LEVEL_NAME[m[1]] > u.level) say(`- ${u.id}: ${ex.card.title.en}`);
    }

say('## Level-4 grammar shapes in HSK 1–3 units (296 动词+得/不+了, 300 把+宾语+动词+了)');
for (const u of COURSE) {
  if (u.level > 3) continue;
  for (const l of u.lessons)
    l.exercises.forEach((ex, i) => {
      for (const t of tokenLists(ex)) {
        const bare把 = t.some(
          (tok, k) =>
            tok === '把' &&
            t[k + 3] === '了' &&
            /^[。！？，]$/.test(String(t[k + 4] ?? '。')) &&
            String(t[k + 2]).length === 1,
        );
        if (t.includes('了_liao') || bare把) say(`- ${u.id} ${l.id} #${i}: ${t.join('')}`);
      }
    });
}

// Level-5+ points built from words the course allows (the word check already keeps out 假如, 哪怕, 反而 …).
// 有着 is listed as a level-4 word, so 388 is not checked; 不A不B is also level-3 point 183.
const ABOVE_4: [string, RegExp][] = [
  ['382 动词+不得', /(去|吃|说|碰|动|看)不得/],
  ['383/364 不得了', /不得了/],
  ['385 动词/形容词+得+动词短语', /得(跳|哭|笑|走不|睡不|说不出|吃不下|不知道)/],
  ['389 动词+有+宾语', /(写|挂|刻|印|贴)有/],
  ['390 把+宾语+一+动词', /把[^，。？！]{1,4}一(关|拉|推|放|拍|扔)[，。！]/],
  ['394 被/叫/让+宾语+给+动词', /[被叫让][^，。？！]{1,4}给(弄|拿|吃|喝|用|搬|打|偷|借)/],
  ['408 不……不……（不尝不知道）', /不\S不(知道|行|安全|明白)/],
  ['409 再……也……（再忙也）', /再(忙|累|贵|难|远|晚|冷|热|好|多|大|小)也/],
  ['428 啦、嘛', /啦|嘛/],
  ['434/435 算了、得了', /算了|(?<![吃记觉懂认不])得了[。！，]/],
  ['432 好不容易', /好不容易/],
  ['525 得要命/要死', /得要命|得要死/],
  ['526 X都不/没X', /(\S)都[不没]\1/],
  ['530 别提多……了', /别提/],
  ['573/575 别说……都、更不用说', /别说[^话]|更不用说/],
  ['547 罢了、而已', /罢了|而已/],
];
say('## Level-5+ grammar shapes in HSK 1–4 units');
for (const u of COURSE.filter((unit) => unit.level <= 4))
  for (const l of u.lessons)
    l.exercises.forEach((ex, i) => {
      for (const t of tokenLists(ex)) {
        const text = t.join('').replace(/_[a-z0-9]+/g, '');
        // HSK 5/6 units may use their own level's shapes (5: 340–409, 6: 410–459); flag only higher points there.
        for (const [point, re] of ABOVE_4) if (re.test(text) && (u.level <= 4 || Number(point.slice(0, 3)) >= (u.level === 5 ? 410 : 460))) say(`- ${u.id} ${l.id} #${i} (${point}): ${text}`);
      }
    });

say('## Level-2 的-phrases (的 with no noun after it) in HSK 1 units');
for (const u of COURSE) {
  if (u.level !== 1) continue;
  for (const l of u.lessons)
    l.exercises.forEach((ex, i) => {
      const sentences =
        ex.kind === 'new_word'
          ? ex.example
            ? [ex.example]
            : []
          : ex.kind === 'grammar'
            ? ex.card.examples
            : ex.kind === 'build' || ex.kind === 'speak'
              ? [ex.sentence]
              : ex.kind === 'respond'
                ? [ex.prompt, ...ex.options]
                : [];
      for (const s of sentences) {
        const t = s.tokens;
        if (t.some((tok, k) => tok === '的' && ['。', '？', '！', '，', '是'].includes(String(t[k + 1]))))
          say(`- ${u.id} ${l.id} #${i}: ${t.join('')}`);
      }
    });
}
console.log(out.join('\n'));
