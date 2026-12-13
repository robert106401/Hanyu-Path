// Whole-course syllabus audit against the 2025 HSK 3.0 lists. Run: npx tsx scripts/audit-syllabus.ts
// Complements check:content (which checks each unit on its own) with course-wide checks:
// words taught twice, level crossing, coverage of every level-1 and level-2 word,
// syllabus-unlisted compounds, untaught vocabulary entries, numbered grammar cards
// and grammar-point coverage, and level-2 的-phrases (……是我的。) inside HSK 1 units.
import { readFileSync } from 'node:fs';
import { COURSE } from '../src/content/course';
import { WORDS, getWord, type WordId } from '../src/content/words';
import { wordsUsed } from '../src/content/check';
import { syllabusLevel } from './hsk-level';

const { levels } = JSON.parse(readFileSync('data/hsk-levels-2025.json', 'utf8')) as { levels: Record<string, number> };
const out: string[] = [];
const say = (s: string) => out.push(s);

// 1. who teaches what
const taughtBy = new Map<string, string[]>();
for (const u of COURSE)
  for (const l of u.lessons) for (const w of l.teaches) taughtBy.set(w, [...(taughtBy.get(w) ?? []), `${u.id}/${l.id}`]);
say('## Taught in more than one place');
for (const [w, at] of taughtBy) if (at.length > 1) say(`- ${w}: ${at.join(', ')}`);

say('## Level crossing (word level != unit level, proper nouns excluded)');
for (const u of COURSE)
  for (const l of u.lessons)
    for (const w of l.teaches) {
      const e = getWord(w);
      if (e.proper) continue;
      if (e.level !== u.level) say(`- ${u.id}: teaches ${w} (HSK ${e.level})`);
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
  if ('proper' in e) continue;
  if (!(id in levels) && !(id.endsWith('儿') && id.slice(0, -1) in levels))
    say(`- ${id} = ${syllabusLevel(id)?.parts.join('+')} (taught in ${(taughtBy.get(id) ?? ['nowhere']).join(', ')})`);
}

say('## Vocabulary entries never taught');
for (const id of Object.keys(WORDS)) if (!taughtBy.has(id)) say(`- ${id}`);

const taughtListed = new Set<string>();
for (const w of taughtBy.keys()) {
  taughtListed.add(w);
  if (w.endsWith('儿')) taughtListed.add(w.slice(0, -1));
}
for (const lv of [1, 2]) {
  const all = Object.entries(levels)
    .filter(([, l]) => l === lv)
    .map(([w]) => w);
  const missing = all.filter((w) => !taughtListed.has(w));
  say(
    `## HSK ${lv}: ${all.length} listed, ${all.length - missing.length} taught directly; not taught as a word (${missing.length}):`,
  );
  for (const w of missing) {
    const inside = [...taughtBy.keys()].filter((t) => t !== w && t.includes(w) && getWord(t as WordId).level <= lv);
    say(`- ${w}${inside.length ? ` (appears inside: ${inside.slice(0, 4).join(' ')})` : ''}`);
  }
}

say('## Grammar cards');
for (const u of COURSE) {
  const cards: string[] = [];
  for (const l of u.lessons) for (const ex of l.exercises) if (ex.kind === 'grammar') cards.push(ex.card.title.en);
  const nums = cards.map((t) => {
    const m = /〔(一级|二级|三级|四级)\s*([\d、,\s–-]+)〕/.exec(t);
    return m ? `${m[1]}:${m[2].trim()}` : `NO-NUMBER: ${t}`;
  });
  say(`- ${u.id} (HSK ${u.level}): ${nums.join(' | ')}`);
}
say('## Grammar points without a numbered card');
const carded = new Map<number, string[]>();
for (const u of COURSE)
  for (const l of u.lessons)
    for (const ex of l.exercises) {
      if (ex.kind !== 'grammar') continue;
      const m = /〔(?:一级|二级|三级|四级)\s*([^〕]+)〕/.exec(ex.card.title.en);
      if (!m) continue;
      for (const [, a, b] of m[1].matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g))
        for (let n = Number(a); n <= Number(b ?? a); n++) carded.set(n, [...(carded.get(n) ?? []), u.id]);
    }
const missingCards = Array.from({ length: 148 }, (_, i) => i + 1).filter((n) => !carded.has(n));
say(
  `- ${missingCards.join(' ')} (level 1 is 1–70; 28–48 are phrase and sentence types without cards; units 1–5 predate numbered cards)`,
);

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
