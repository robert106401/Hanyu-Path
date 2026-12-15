// Checks the grammar book against docs/content-rules/grammar.md: every point has examples, every example uses
// known words no harder than the point's level, and every item the syllabus names in a point shows up
// in at least one of its examples. Run: npx tsx scripts/check-grammar-book.ts
import { GRAMMAR_BOOK, showsItem, splitsVerbs, syllabusItems } from '../src/grammar/book';
import { sentenceText } from '../src/content/sentence';
import { Punct } from '../src/content/types';
import { WORDS } from '../src/content/words';

/** LEVEL_OF overrides a word's list level where a syllabus point brings it in early (没 with point 20) or it is a name. */
const LEVEL_OF: Record<string, number> = { 杯: 1, 盘: 3, 来说: 3, 袋: 4, 盒: 4, 没: 1, 上海: 1, 北京: 1 };
/** ALLOWED lets a point use a word above its level when the point itself is that word (常 in 87) or splits it (放了假 in 153). */
const ALLOWED: Record<number, readonly string[]> = { 7: ['班'], 87: ['常'], 153: ['假'], 160: ['所'], 171: ['不必'] };
/**
 * UNCOVERED_OK are items no example can show yet, each with its reason: 行 as a measure word is háng, but the
 * word list only has xíng, so its pinyin would be wrong; no word in the list uses 准— as a prefix (准新娘).
 */
const UNCOVERED_OK: Record<number, readonly string[]> = { 342: ['行'], 410: ['准'] };

const issues: string[] = [];
for (const p of GRAMMAR_BOOK) {
  if (p.examples.length === 0) issues.push(`${p.id}: no examples`);
  for (const s of p.examples)
    for (const t of s.tokens) {
      if ((Punct as readonly string[]).includes(t)) continue;
      const w = WORDS[t as keyof typeof WORDS];
      if (!w) issues.push(`${p.id}: unknown word ${t} in ${sentenceText(s)}`);
      else if ((LEVEL_OF[t] ?? w.level) > p.level && !ALLOWED[p.id]?.includes(t)) issues.push(`${p.id}: ${t} is HSK ${w.level} in ${sentenceText(s)}`);
    }
  const phrases = /短语|结构类型|功能类型|数|表示法|表达法/.test(p.detail + p.content);
  for (const s of p.examples) if (!phrases && !/[。？！]$/.test(sentenceText(s))) issues.push(`${p.id}: "${sentenceText(s)}" is not a whole sentence`);
  const items = syllabusItems(p);
  const named = items.filter((item) => item.split(/[…/]/).every((part) => p.title.en.includes(part)));
  if (named.length && named.length < items.length && !p.title.en.endsWith('…')) issues.push(`${p.id} ${p.title.en}: the title names only some items; name them all or end it with …`);
  const missing = syllabusItems(p).filter((item) => !p.examples.some((s) => showsItem(sentenceText(s), item, splitsVerbs(p))) && !UNCOVERED_OK[p.id]?.includes(item));
  if (missing.length) issues.push(`${p.id} ${p.title.en}: no example shows ${missing.join('、')}`);
}
for (const i of issues) console.log(i);
console.log(`grammar book: ${GRAMMAR_BOOK.length} points, ${issues.length} issues`);
process.exit(issues.length ? 1 : 0);
