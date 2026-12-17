// Course-wide review aid: compares every word's pinyin with the 2025 syllabus word list
// (data/syllabus-2025/vocab.csv) and lists course words that the syllabus has as proper
// nouns (data/syllabus-2025/proper-nouns.csv). Run: npx tsx scripts/audit-pinyin.ts
// Report only: each difference is either a fix or an open question for the review thread
// (docs/content-rules/review.md); it does not decide which pinyin is right.
import { readFileSync } from 'node:fs';
import { WORDS } from '../src/content/words';

const rows = (file: string) =>
  readFileSync(file, 'utf8')
    .trim()
    .split('\n')
    .slice(1)
    .map((line) => line.split(','));

// 词语 may carry a sense number (喂1, 喂2); 拼音 may mark an optional 儿 as （儿）.
const official = new Map<string, string[]>();
for (const [, level, word, pinyin] of rows('data/syllabus-2025/vocab.csv')) {
  const hanzi = word.replace(/\d+$/, '');
  official.set(hanzi, [...(official.get(hanzi) ?? []), `${level}:${pinyin}`]);
}
const properNouns = new Map(rows('data/syllabus-2025/proper-nouns.csv').map(([, band, word, kind]) => [word, `${band}·${kind}`]));

const flat = (p: string) => p.normalize('NFC').toLowerCase().replace(/[\s'’·-]/g, '');
// 大纲 lists alternative readings with “/” (谁 shéi/shuí).
const readings = (p: string) =>
  p.split('/').flatMap((r) => [flat(r.replace(/[（(]r?[)）]/g, '')), flat(r.replace(/[（(](r?)[)）]/g, '$1'))]);
// Readings the word list does not carry but a grammar point does.
const FROM_GRAMMAR: Record<string, string> = { 了_liao: '四级语法点 296 动词+得/不+了' };

const diffs: string[] = [];
const named: string[] = [];
for (const [id, w] of Object.entries(WORDS)) {
  const listed = official.get(w.hanzi);
  if (listed && !(id in FROM_GRAMMAR) && !listed.some((e) => readings(e.split(':')[1]).includes(flat(w.pinyin)))) {
    diffs.push(`- ${id}（课程 HSK ${w.level}）课程 ${w.pinyin} ｜ 大纲 ${listed.join(' / ')}`);
  }
  const noun = properNouns.get(w.hanzi);
  if (noun) named.push(`- ${id}（课程 HSK ${w.level}）大纲专有名词：${noun}`);
}
console.log(`## Pinyin that differs from the syllabus (${diffs.length})\n${diffs.join('\n')}`);
console.log(`\n## Course words that the syllabus lists as proper nouns (${named.length})\n${named.join('\n')}`);
