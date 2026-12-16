// Usage: npx tsx scripts/exam-segment.ts <level> <file>
// Turns plain Chinese lines (one per line) into mock-exam Lines of word ids,
// longest match first, and reports words above the level, words missing from
// src/content/words.ts and polyphonic hanzi that need a sense id chosen.
import { readFileSync } from 'node:fs';
import { WORDS, type WordId } from '../src/content/words';
import { syllabusLevel } from './hsk-level';

const [levelArg, file] = process.argv.slice(2);
const level = Number(levelArg);
const PUNCT = new Set(['，', '、', '。', '？', '！', '：']);
const byHanzi = new Map<string, WordId[]>();
for (const [id, w] of Object.entries(WORDS)) byHanzi.set(w.hanzi, [...(byHanzi.get(w.hanzi) ?? []), id as WordId]);

const usable = (h: string) => {
  const ids = byHanzi.get(h);
  if (!ids) return false;
  const w = WORDS[ids[0]];
  if (w.proper) return true;
  const lv = syllabusLevel(h);
  return lv !== null && lv.level <= level;
};

for (const raw of readFileSync(file, 'utf8').split('\n')) {
  const text = raw.trim();
  if (!text) continue;
  const out: string[] = [];
  const notes: string[] = [];
  // Cheapest split: an unknown character costs 100, every token 1, so 十分钟 is 十 + 分钟, not 十分 + 钟.
  const cost: number[] = [0];
  const step: number[] = [0];
  for (let end = 1; end <= text.length; end++) {
    cost[end] = Infinity;
    for (let len = 1; len <= Math.min(6, end); len++) {
      const piece = text.slice(end - len, end);
      const known = PUNCT.has(piece) || piece === '|' || piece === '（）' || usable(piece);
      if (!known && len > 1) continue;
      const c = cost[end - len] + (known ? 1 : 100);
      if (c < cost[end]) { cost[end] = c; step[end] = len; }
    }
  }
  const pieces: string[] = [];
  for (let end = text.length; end > 0; end -= step[end]) pieces.unshift(text.slice(end - step[end], end));
  for (const piece of pieces) {
    if (piece === ' ') continue;
    if (PUNCT.has(piece) || piece === '|' || piece === '（）') { out.push(piece); continue; }
    const ids = byHanzi.get(piece);
    if (!ids || !usable(piece)) { notes.push(`?${piece}${ids ? '↑' : ''}`); out.push(`?${piece}`); continue; }
    if (ids.length > 1) notes.push(`${piece}:${ids.join('/')}`);
    out.push(ids.includes(piece as WordId) ? piece : ids[0]);
  }
  console.log(out.filter((t) => t !== ' ').join(' ').replace(/ \| /g, ' | '));
  if (notes.length) console.log('   # ' + [...new Set(notes)].join('  '));
}
