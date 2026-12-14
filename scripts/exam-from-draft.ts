// Usage: npx tsx scripts/exam-from-draft.ts <draft.ts> <out.ts>
// Turns a mock paper drafted in plain Chinese into a paper module of word ids.
//
// The draft is an ordinary ExamPaper (exported as PAPER) whose lines are written as plain
// Chinese: '男：你好吗？| 女：很好。'. Every string except kind, id and picture words is
// segmented at the paper's level, longest known word first (the rule of scripts/exam-segment.ts).
// A space forces a split, and a written id such as 只_zhi or 过_guo (spaces around it optional) is kept as it is.
// Anything that is not a word at or below the level, or a listed proper noun, is reported
// and the module is not written. Run `npm run check:exams` on the result.
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { execFileSync } from 'node:child_process';
import { WORDS, type WordId } from '../src/content/words';
import { PartKind, SectionKind, type ExamPaper } from '../src/exam/types';
import { syllabusLevel } from './hsk-level';

const [draftPath, outPath] = process.argv.slice(2);
if (!draftPath || !outPath) throw new Error('usage: exam-from-draft.ts <draft.ts> <out.ts>');

/** PUNCT_MARKS are kept as their own tokens; the longest match wins (…… before …). */
const PUNCT_MARKS = ['……', '——', 'A：', 'B：', '，', '。', '？', '！', '：', '、', '；', '“', '”', '《', '》', '（）', '|'];
/** NOT_LINES are keys whose strings are ids or word ids, not lines to segment. */
const NOT_LINES = new Set(['kind', 'id', 'picture', 'pictures', 'word']);

const byHanzi = new Map<string, WordId[]>();
for (const [id, w] of Object.entries(WORDS)) byHanzi.set(w.hanzi, [...(byHanzi.get(w.hanzi) ?? []), id as WordId]);

const problems: string[] = [];

function segmenter(level: number) {
  const usable = (piece: string) => {
    const ids = byHanzi.get(piece);
    if (!ids) return false;
    if (ids.some((id) => WORDS[id].proper)) return true;
    const found = syllabusLevel(piece);
    return found !== null && found.level <= level;
  };
  const pick = (piece: string): string => {
    const ids = byHanzi.get(piece) ?? [];
    const proper = ids.find((id) => WORDS[id].proper);
    if (proper) return proper;
    return ids.includes(piece as WordId) ? piece : ids[0];
  };

  // Cheapest split: every token costs 1 and an unknown character 100, so 十分钟 is 十 + 分钟.
  const run = (text: string, where: string): string[] => {
    const cost: number[] = [0];
    const step: number[] = [0];
    for (let end = 1; end <= text.length; end++) {
      cost[end] = Infinity;
      for (let len = 1; len <= Math.min(8, end); len++) {
        const piece = text.slice(end - len, end);
        const known = PUNCT_MARKS.includes(piece) || usable(piece);
        if (!known && len > 1) continue;
        const c = cost[end - len] + (known ? 1 : 100);
        if (c < cost[end]) {
          cost[end] = c;
          step[end] = len;
        }
      }
    }
    const pieces: string[] = [];
    for (let end = text.length; end > 0; end -= step[end]) pieces.unshift(text.slice(end - step[end], end));
    return pieces.map((piece) => {
      if (PUNCT_MARKS.includes(piece)) return piece;
      if (usable(piece)) return pick(piece);
      const listed = syllabusLevel(piece);
      problems.push(`${where}: "${piece}" ${byHanzi.has(piece) && listed ? `is HSK ${listed.level}` : 'is not a usable word'} in "${text}"`);
      return `?${piece}`;
    });
  };

  return (line: string, where: string): string =>
    line
      .split('|')
      .map((turn) => {
        const t = turn.trim();
        const speaker = /^(男|女)：/.test(t) ? t.slice(0, 2) : '';
        const tokens = t
          .slice(speaker.length)
          .split(/\s+/)
          .filter(Boolean)
          .flatMap((chunk) => chunk.split(/([\u3400-\u9fff]_[a-z0-9]+)/).filter(Boolean))
          .flatMap((chunk) => (chunk in WORDS ? [chunk] : run(chunk, where)));
        return [speaker, ...tokens].filter(Boolean).join(' ');
      })
      .join(' | ');
}

/** convert walks the draft and segments every line, naming where each problem is. */
function convert(value: unknown, seg: (line: string, where: string) => string, path: string, key: string): unknown {
  if (typeof value === 'string') return NOT_LINES.has(key) ? value : seg(value, path);
  if (Array.isArray(value)) return value.map((v, i) => convert(v, seg, `${path}[${i}]`, key));
  if (value && typeof value === 'object')
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, convert(v, seg, `${path}.${k}`, k)]));
  return value;
}

// eslint-disable-next-line @typescript-eslint/no-require-imports -- tsx runs scripts as CommonJS, so the draft is loaded with require.
const draft = (require(resolve(draftPath)) as { PAPER: ExamPaper }).PAPER;
const paper = convert(draft, segmenter(draft.level), draft.id, '') as ExamPaper;

if (problems.length > 0) {
  console.log(problems.join('\n'));
  console.log(`\n${problems.length} problem(s); ${outPath} not written.`);
  process.exit(1);
}

const kindNames = new Map<string, string>([
  ...Object.entries(PartKind).map(([name, v]): [string, string] => [v, `PartKind.${name}`]),
  ...Object.entries(SectionKind).map(([name, v]): [string, string] => [v, `SectionKind.${name}`]),
]);
const constName = `HSK${paper.level}_SET${paper.set}`;
const body = JSON.stringify(paper, null, 2)
  .replace(/"(\w+)":/g, '$1:')
  .replace(/kind: "(\w+)"/g, (_, v: string) => `kind: ${kindNames.get(v) ?? `'${v}'`}`);
const source = `import { PartKind, SectionKind, type ExamPaper } from '../types';

/**
 * ${constName} is original HSK ${paper.level} mock paper ${paper.set} in the new (2026) format, in the order of
 * 汉考国际《新版HSK（1-6级）考试结构与样题示例》. Every word is in the 2025 syllabus at level ${paper.level}
 * or below (proper nouns aside); see docs/mock-exams-hsk5-6.md for which parts of the layout the sample
 * leaves open. Generated by scripts/exam-from-draft.ts from drafts/exams/${paper.id}.ts: edit the draft
 * and regenerate rather than editing this file.
 */
export const ${constName}: ExamPaper = ${body};
`;
writeFileSync(outPath, source);
execFileSync('npx', ['prettier', '--single-quote', '--print-width', '160', '--write', outPath], { stdio: 'ignore' });
console.log(`wrote ${outPath}`);
