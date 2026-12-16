// Checks the neutral readings sentences mark (src/content/neutralTone.ts) against their evidence,
// and lists more cases the 2025 syllabus itself documents, for the content review to decide on.
// Rules: docs/content-rules/syllabus.md, 拼音. Run: npm run check:neutral
// Syllabus evidence is checked by machine: the entry must be in the level's word list with exactly
// that pinyin, and the run of words must spell it with the marked reading. PSC-list and dictionary
// evidence cannot be checked here; they are listed for the reviewer to look up.
import { readFileSync } from 'node:fs';
import { COURSE } from '../src/content/course';
import { NEUTRAL_TONES, ToneSource } from '../src/content/neutralTone';
import { isWordToken } from '../src/content/sentence';
import type { Token } from '../src/content/types';
import { getWord } from '../src/content/words';

const LEVEL_NAMES = ['一级', '二级', '三级', '四级', '五级', '六级'];
const syllabus = new Map<string, { level: string; pinyin: string }[]>();
for (const line of readFileSync('data/syllabus-2025/vocab.csv', 'utf8').trim().split('\n').slice(1)) {
  const [, level, word, pinyin] = line.split(',');
  const hanzi = word.replace(/\d+$/, '');
  syllabus.set(hanzi, [...(syllabus.get(hanzi) ?? []), { level, pinyin }]);
}
const squash = (p: string) => p.normalize('NFC').replace(/[\s'’]/g, '').toLowerCase();
const toneless = (p: string) => squash(p.normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
const tones = (p: string) => (p.normalize('NFD').match(/[\u0300\u0301\u0304\u030c]/g) ?? []).length;

const errors: string[] = [];
const manual: string[] = [];
for (const n of NEUTRAL_TONES) {
  const run = n.words.map(getWord);
  const hanzi = run.map((w) => w.hanzi).join('');
  const pinyin = run.map((w, i) => (i === n.light ? n.pinyin : w.pinyin)).join('');
  const name = `${n.words.join('+')} (${n.pinyin})`;
  if (toneless(n.pinyin) !== toneless(run[n.light].pinyin)) errors.push(`${name}: ${n.pinyin} is not a light reading of ${run[n.light].pinyin}`);
  if (n.evidence.kind !== ToneSource.Syllabus) {
    manual.push(`${name}: ${n.evidence.kind} ${n.evidence.entry}`);
    continue;
  }
  const [entryHanzi, ...entryPinyin] = n.evidence.entry.split(' ');
  const listed = (syllabus.get(entryHanzi) ?? []).find((e) => e.level.startsWith(LEVEL_NAMES[n.evidence.level - 1]) && squash(e.pinyin) === squash(entryPinyin.join('')));
  if (!listed) errors.push(`${name}: the syllabus level ${n.evidence.level} word list has no ${n.evidence.entry}`);
  else if (entryHanzi !== hanzi || squash(pinyin) !== squash(listed.pinyin)) errors.push(`${name}: ${hanzi} ${pinyin} does not match ${n.evidence.entry}`);
}

// Candidates: runs of 2–3 words in course sentences that the syllabus lists as one word with
// fewer tones than the words have on their own. Each is a question for the content review
// (a light reading, a sentence that should use the one-word entry, or a different word altogether).
const sentences: Token[][] = [];
const collect = (v: unknown): void => {
  if (!v || typeof v !== 'object') return;
  if (Array.isArray(v)) return v.forEach(collect);
  const o = v as Record<string, unknown>;
  if (Array.isArray(o.tokens) && o.gloss) sentences.push(o.tokens as Token[]);
  Object.values(o).forEach(collect);
};
collect(COURSE);
const marked = new Set(NEUTRAL_TONES.map((n) => n.words.join('+')));
const candidates = new Map<string, number>();
for (const s of sentences)
  s.forEach((_, i) => {
    for (let size = 2; size <= 3; size++) {
      const run = s.slice(i, i + size);
      if (run.length < size || !run.every(isWordToken) || marked.has(run.join('+'))) continue;
      const ours = run.map((t) => getWord(t).pinyin).join(' ');
      const hanzi = run.map((t) => getWord(t).hanzi).join('');
      const entry = syllabus.get(hanzi)?.find((e) => toneless(e.pinyin) === toneless(ours) && tones(e.pinyin) < tones(ours));
      if (!entry) continue;
      const key = `${run.join('+')}: ${ours} | 大纲${entry.level} ${hanzi} ${entry.pinyin}`;
      candidates.set(key, (candidates.get(key) ?? 0) + 1);
    }
  });

console.log(`Neutral readings marked: ${NEUTRAL_TONES.length}`);
if (manual.length) console.log(`\nEvidence to look up by hand (${manual.length}):\n${manual.map((m) => `- ${m}`).join('\n')}`);
console.log(`\nSyllabus one-word entries read lighter than their words, not marked (${candidates.size}):`);
for (const [k, count] of [...candidates].sort((a, b) => b[1] - a[1])) console.log(`- ${k} (${count} sentences)`);
if (errors.length) {
  console.error(`\n${errors.length} error(s):\n${errors.map((e) => `- ${e}`).join('\n')}`);
  process.exit(1);
}
