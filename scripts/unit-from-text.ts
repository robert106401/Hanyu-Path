// Usage: npx tsx scripts/unit-from-text.ts <draft.txt> <out.ts>
// Turns a plain-text unit draft into a unit module (src/content/hsk<N>-unit<k>.ts).
// Chinese is written as whole sentences and segmented here (longest known word first,
// the same rule as scripts/exam-segment.ts); a space forces a split and a written id
// such as 过_guo or 得_dei is kept as it is. The draft format is described in
// docs/hsk5-6-writing-guide.md (section "草稿格式"). Run prettier on the output.
import { readFileSync, writeFileSync } from 'node:fs';
import { Character } from '../src/content/types';
import { WORDS, type WordId } from '../src/content/words';
import { syllabusLevel } from './hsk-level';

const [draftPath, outPath] = process.argv.slice(2);
const PUNCT = new Set(['，', '、', '。', '？', '！']);
const SPEAKERS = Object.fromEntries(Object.keys(Character).map((k) => [k, k]));
const byHanzi = new Map<string, WordId[]>();
for (const [id, w] of Object.entries(WORDS)) byHanzi.set(w.hanzi, [...(byHanzi.get(w.hanzi) ?? []), id as WordId]);

let level = 0;
let unitNo = 0;
let available = (_: WordId) => true;
const errors: string[] = [];
const warnings: string[] = [];

type Plan = { units: Record<string, string[]> };
function setUnit(l: number, n: number) {
  level = l;
  unitNo = n;
  const plan = JSON.parse(readFileSync(`data/hsk${l}-units-2025.json`, 'utf8')) as Plan;
  const later = new Set(
    Object.entries(plan.units)
      .filter(([k]) => Number(k) > n)
      .flatMap(([, ws]) => ws),
  );
  available = (id) => {
    const w = WORDS[id];
    if (w.proper) return true;
    if (w.level < l) return true;
    return w.level === l && !later.has(w.hanzi);
  };
}

const known = (piece: string) => {
  const ids = byHanzi.get(piece);
  if (!ids) return false;
  if (WORDS[ids[0]].proper) return true;
  const lv = syllabusLevel(piece);
  return (lv !== null && lv.level <= level) || ids.some((id) => WORDS[id].level <= level);
};

function segmentRun(text: string, out: string[], where: string) {
  const cost: number[] = [0];
  const step: number[] = [0];
  for (let end = 1; end <= text.length; end++) {
    cost[end] = Infinity;
    for (let len = 1; len <= Math.min(6, end); len++) {
      const piece = text.slice(end - len, end);
      const ok = PUNCT.has(piece) || known(piece);
      if (!ok && len > 1) continue;
      const c = cost[end - len] + (ok ? 1 : 100);
      if (c < cost[end]) {
        cost[end] = c;
        step[end] = len;
      }
    }
  }
  const pieces: string[] = [];
  for (let end = text.length; end > 0; end -= step[end]) pieces.unshift(text.slice(end - step[end], end));
  for (const piece of pieces) {
    if (PUNCT.has(piece)) {
      out.push(piece);
      continue;
    }
    const ids = byHanzi.get(piece);
    if (!ids || !known(piece)) {
      errors.push(`${where}: ?${piece}${ids ? '↑' : ''} in ${text}`);
      out.push(`?${piece}`);
      continue;
    }
    out.push(ids.includes(piece as WordId) ? piece : ids[0]);
  }
}

function seg(zh: string, where: string): string[] {
  const out: string[] = [];
  // A written sense id (过_guo, 得_dei, 了_liao…) is cut out of the run around it.
  for (const chunk of zh.trim().split(/\s+|(\p{Script=Han}_[a-z0-9]+)/u)) {
    if (!chunk) continue;
    if (chunk in WORDS) {
      out.push(chunk);
      continue;
    }
    if (/[_a-z]/.test(chunk)) {
      errors.push(`${where}: unknown id ${chunk}`);
      continue;
    }
    segmentRun(chunk, out, where);
  }
  // V不了 is always the liǎo reading.
  for (let i = 1; i < out.length; i++) if (out[i] === '了' && out[i - 1] === '不') out[i] = '了_liao';
  for (const t of out) {
    if (t.startsWith('?') || PUNCT.has(t)) continue;
    if (!available(t as WordId)) errors.push(`${where}: ${t} belongs to a later unit, in ${zh}`);
  }
  if (out.includes('过') || out.includes('得'))
    warnings.push(`${where}: check 过/得 → ${out.join(' ')}`);
  return out;
}

const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const word = (w: string, where: string) => {
  if (!(w in WORDS)) errors.push(`${where}: unknown word ${w}`);
  else if (!available(w as WordId)) errors.push(`${where}: ${w} belongs to a later unit`);
  return q(w);
};
const words = (s: string, where: string) =>
  `[${s
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => word(w, where))
    .join(', ')}]`;
const gloss = (en: string, id: string) => `{ en: ${q(en.trim())}, id: ${q(id.trim())} }`;

type Say = { tokens: string[]; code: string };
function say(parts: string[], where: string): Say {
  const [zh, en, id] = parts;
  if (en === undefined || id === undefined) errors.push(`${where}: sentence needs zh | en | id`);
  const tokens = seg(zh ?? '', where);
  return { tokens, code: `say([${tokens.map(q).join(', ')}], ${q((en ?? '').trim())}, ${q((id ?? '').trim())})` };
}

type Ex = { kind: string; head: string[]; subs: { tag: string; parts: string[]; where: string }[]; where: string };
type Lesson = { title: string[]; teaches: string; exercises: Ex[]; where: string };
type Const = { name: string; doc: string; title?: string[]; lines: { speaker?: string; parts: string[]; where: string }[] };

const lines = readFileSync(draftPath, 'utf8').split('\n');
const meta: Record<string, string[]> = {};
const docs: string[] = [];
const consts: Const[] = [];
const lessons: Lesson[] = [];
let current: 'const' | 'lesson' | null = null;

lines.forEach((raw, i) => {
  const where = `${draftPath}:${i + 1}`;
  const line = raw.trim();
  if (!line || line.startsWith('#')) return;
  const sp = line.indexOf(' ');
  const tag = sp < 0 ? line : line.slice(0, sp);
  const rest = sp < 0 ? '' : line.slice(sp + 1);
  const parts = rest.split('|').map((s) => s.trim());
  switch (tag) {
    case 'unit': {
      const [l, n] = rest.split(/\s+/).map(Number);
      setUnit(l, n);
      return;
    }
    case 'title':
    case 'scene':
    case 'emblem':
      meta[tag] = parts;
      return;
    case 'doc':
      docs.push(rest);
      return;
    case 'const':
      consts.push({ name: parts[0], doc: parts[1] ?? '', lines: [] });
      current = 'const';
      return;
    case 'ptitle':
      consts[consts.length - 1].title = parts;
      return;
    case '=': {
      const m = /^([A-Za-z]+):\s*(.*)$/.exec(rest);
      const speaker = m && SPEAKERS[m[1]] ? m[1] : undefined;
      const body = speaker ? m![2] : rest;
      consts[consts.length - 1].lines.push({ speaker, parts: body.split('|').map((s) => s.trim()), where });
      return;
    }
    case 'lesson':
      lessons.push({ title: parts, teaches: '', exercises: [], where });
      current = 'lesson';
      return;
    case 'teach':
      lessons[lessons.length - 1].teaches = rest;
      return;
    case '+':
    case '>':
    case '*':
    case '-':
    case 'x':
    case 'rule':
    case 'check':
    case 'gap': {
      const ex = lessons[lessons.length - 1]?.exercises.at(-1);
      if (!ex) errors.push(`${where}: ${tag} outside an exercise`);
      else ex.subs.push({ tag, parts, where });
      return;
    }
    default:
      if (current !== 'lesson') errors.push(`${where}: unknown line ${line}`);
      else lessons[lessons.length - 1].exercises.push({ kind: tag, head: parts, subs: [], where });
  }
});

const sub = (ex: Ex, tag: string) => ex.subs.filter((s) => s.tag === tag);
const sentences = (ex: Ex, tag = '>') => sub(ex, tag).map((s) => say(s.parts, s.where));
const constNames = new Set(consts.map((c) => c.name));
const passageRef = (name: string, where: string) => {
  if (!constNames.has(name)) errors.push(`${where}: unknown passage ${name}`);
  return name;
};
const part = (spec: string) => {
  const [index, of] = spec.split('/').map(Number);
  return `part: { index: ${index}, of: ${of} }`;
};
const question = (ex: Ex, prompt: string[]) => {
  const opts = ex.subs.filter((s) => s.tag === '*' || s.tag === '-');
  const answer = opts.findIndex((s) => s.tag === '*');
  if (answer < 0) errors.push(`${ex.where}: no * answer`);
  return `question: { prompt: ${say(prompt, ex.where).code}, options: [${opts
    .map((s) => say(s.parts, s.where).code)
    .join(', ')}], answer: ${answer} }`;
};

function exercise(ex: Ex): string {
  const h = ex.head;
  const w = ex.where;
  switch (ex.kind) {
    case 'new': {
      const cols = sentences(ex, '+');
      const example = h[1] ? `, example: ${say(h.slice(1), w).code}` : '';
      return `{ kind: K.NewWord, word: ${word(h[0], w)}${example}${cols.length ? `, collocations: [${cols.map((c) => c.code).join(', ')}]` : ''} }`;
    }
    case 'mean':
    case 'listen':
      return `{ kind: K.${ex.kind === 'mean' ? 'ChooseMeaning' : 'Listen'}, word: ${word(h[0], w)}, options: ${words(h[1], w)} }`;
    case 'build': {
      const s = say(h.slice(0, 3), w);
      return `{ kind: K.Build, sentence: ${s.code}, distractors: ${words(h[3] ?? '', w)} }`;
    }
    case 'respond': {
      const opts = ex.subs.filter((s) => s.tag === '*' || s.tag === '-');
      const answer = opts.findIndex((s) => s.tag === '*');
      if (answer < 0) errors.push(`${w}: no * answer`);
      if (!SPEAKERS[h[0]]) errors.push(`${w}: unknown speaker ${h[0]}`);
      return `{ kind: K.Respond, speaker: Character.${h[0]}, prompt: ${say(h.slice(1), w).code}, options: [${opts
        .map((s) => say(s.parts, s.where).code)
        .join(', ')}], answer: ${answer} }`;
    }
    case 'match':
      return `{ kind: K.Match, words: ${words(h.join(' '), w)} }`;
    case 'colloc':
      return `{ kind: K.Collocate, pairs: [${h.map((p) => words(p, w)).join(', ')}] }`;
    case 'contrast': {
      const [s] = sentences(ex);
      return `{ kind: K.Contrast, words: ${words(h[0], w)} as const, note: ${gloss(h[1], h[2])}, sentence: ${s?.code} }`;
    }
    case 'study':
      return `{ kind: K.Study, passage: ${passageRef(h[0], w)} }`;
    case 'grammar': {
      const [rule] = sub(ex, 'rule');
      return `{ kind: K.Grammar, card: { title: ${gloss(h[0], h[1])}, pattern: ${q(h[2] ?? '')}, rule: ${gloss(rule?.parts[0] ?? '', rule?.parts[1] ?? '')}, examples: [${sentences(ex)
        .map((s) => s.code)
        .join(', ')}] } }`;
    }
    case 'read':
    case 'hear': {
      const [name, spec] = h[0].split(/\s+/);
      return `{ kind: K.${ex.kind === 'read' ? 'ReadPassage' : 'ListenPassage'}, passage: ${passageRef(name, w)}, ${question(ex, h.slice(1))}, ${part(spec)} }`;
    }
    case 'cloze': {
      const ls = sentences(ex);
      const gaps = sub(ex, 'gap').map((g) => {
        const [lineNo, answerSpec] = g.parts[0].split(/\s+/);
        const [answer, nth] = answerSpec.split('#');
        const toks = ls[Number(lineNo)]?.tokens ?? [];
        let index = -1;
        for (let i = 0, seen = 0; i < toks.length; i++)
          if (toks[i] === answer && ++seen === Number(nth ?? 1)) {
            index = i;
            break;
          }
        if (index < 0) errors.push(`${g.where}: ${answer} not in cloze line ${lineNo}`);
        return `{ line: ${lineNo}, index: ${index}, options: ${words(g.parts[1], g.where)} }`;
      });
      return `{ kind: K.Cloze, lines: [${ls.map((s) => s.code).join(', ')}], gaps: [${gaps.join(', ')}] }`;
    }
    case 'order':
      return `{ kind: K.Order, items: [${sentences(ex)
        .map((s) => s.code)
        .join(', ')}]${h[0] ? `, hint: ${gloss(h[0], h[1])}` : ''} }`;
    case 'speak':
      return `{ kind: K.Speak, sentence: ${say(h, w).code} }`;
    case 'insert':
      return `{ kind: K.Insert, lines: [${sentences(ex)
        .map((s) => s.code)
        .join(', ')}], removed: [${h[0].split(/\s+/).join(', ')}], extra: [${sentences(ex, 'x')
        .map((s) => s.code)
        .join(', ')}] }`;
    case 'retell':
      return `{ kind: K.Retell, passage: ${passageRef(h[0], w)}, keywords: ${words(h[1], w)} }`;
    case 'compose': {
      const [wd, min] = h[0].split(/\s+/);
      return `{ kind: K.Compose, word: ${word(wd, w)}, model: ${say(h.slice(1), w).code}, minChars: ${Number(min ?? 8)} }`;
    }
    case 'essay':
      return `{ kind: K.Essay, prompt: ${gloss(h[1], h[2])}, minChars: ${Number(h[0])}, targets: ${words(h[3], w)}, checklist: [${sub(
        ex,
        'check',
      )
        .map((c) => gloss(c.parts[0], c.parts[1]))
        .join(', ')}], model: [${sentences(ex)
        .map((s) => s.code)
        .join(', ')}] }`;
    default:
      errors.push(`${w}: unknown exercise ${ex.kind}`);
      return '';
  }
}

const unitConst = `HSK${level}_UNIT${unitNo}`;
const out: string[] = [
  "import { Character, ExerciseKind as K, type Passage, type Sentence, type Token, type Unit } from './types';",
  '',
  'const say = (tokens: readonly Token[], en: string, id: string): Sentence => ({ tokens, gloss: { en, id } });',
  '',
];
for (const c of consts) {
  out.push(`/** ${c.name} ${c.doc} */`);
  out.push(
    `const ${c.name}: Passage = { ${c.title ? `title: ${gloss(c.title[0], c.title[1])}, ` : ''}lines: [${c.lines
      .map((l) => `{ ${l.speaker ? `speaker: Character.${l.speaker}, ` : ''}sentence: ${say(l.parts, l.where).code} }`)
      .join(', ')}] };`,
  );
  out.push('');
}
out.push('/**', ...docs.map((d) => ` * ${d}`), ' */');
out.push(
  `export const ${unitConst}: Unit = { id: 'hsk${level}-u${unitNo}', level: ${level}, title: ${gloss(meta.title[0], meta.title[1])}, scene: ${gloss(meta.scene[0], meta.scene[1])}, emblem: ${word(meta.emblem[0], 'emblem')}, lessons: [`,
);
lessons.forEach((l, i) => {
  out.push(
    `{ id: 'hsk${level}-u${unitNo}-l${i + 1}', title: ${gloss(l.title[0], l.title[1])}, teaches: ${l.teaches ? words(l.teaches, l.where) : '[]'}, exercises: [${l.exercises
      .map(exercise)
      .join(', ')}] },`,
  );
});
out.push('] };');

for (const wmsg of warnings) console.log(`! ${wmsg}`);
if (errors.length) {
  for (const e of errors) console.log(`✗ ${e}`);
  process.exit(1);
}
writeFileSync(outPath, out.join('\n') + '\n');
console.log(`wrote ${outPath} (${lessons.length} lessons)`);
