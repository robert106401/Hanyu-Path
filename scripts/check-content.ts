import { readFileSync } from 'node:fs';
import { checkUnit } from '../src/content/check';
import { COURSE } from '../src/content/course';
import { WORDS, type WordId } from '../src/content/words';

/**
 * Set phrases the syllabus lists only as their parts. Each is allowed at the
 * highest level of its parts; anything else missing from the list fails.
 */
const PHRASES: Readonly<Record<string, readonly string[]>> = {
  你好: ['你', '好'],
  多大: ['多', '大'],
};

const { levels } = JSON.parse(readFileSync('data/hsk-levels.json', 'utf8')) as { levels: Record<string, number> };

let failed = false;
for (const [id, word] of Object.entries(WORDS)) {
  if ('proper' in word) continue;
  const parts = PHRASES[id];
  const listed = parts ? Math.max(...parts.map((p) => levels[p] ?? Infinity)) : levels[id];
  if (listed === word.level) continue;
  failed = true;
  console.log(
    `✗ ${id}: tagged HSK ${word.level}, syllabus says ${listed === undefined || listed === Infinity ? 'not in levels 1–3' : `HSK ${listed}`}`,
  );
}
if (!failed) console.log(`✓ ${Object.keys(WORDS).length} words match the HSK 3.0 level list`);

const known = new Set<WordId>();
for (const unit of COURSE) {
  const issues = checkUnit(unit, known);
  if (issues.length === 0) {
    console.log(`✓ ${unit.id}: ${unit.lessons.length} lessons, no issues`);
    continue;
  }
  failed = true;
  for (const { lesson, exercise, message } of issues) {
    console.log(`✗ ${unit.id} / ${lesson} #${exercise}: ${message}`);
  }
}
process.exit(failed ? 1 : 0);
