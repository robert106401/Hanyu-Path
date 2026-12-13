import { checkUnit } from '../src/content/check';
import { COURSE } from '../src/content/course';
import { getWord, WORDS, type WordId } from '../src/content/words';
import { syllabusLevel } from './hsk-level';

let failed = false;
const fail = (message: string) => {
  failed = true;
  console.log(`✗ ${message}`);
};

// Every word's level tag must match the 2025 HSK 3.0 syllabus.
for (const [id, word] of Object.entries(WORDS)) {
  if ('proper' in word) continue;
  const found = syllabusLevel(id);
  if (!found) {
    fail(`${id}: not in the HSK 3.0 levels 1–3 list`);
    continue;
  }
  if (found.level !== word.level)
    fail(`${id}: tagged HSK ${word.level}, syllabus says HSK ${found.level} (${found.parts.join(' + ')})`);
}

const known = new Set<WordId>();
for (const unit of COURSE) {
  const above = unit.lessons.flatMap((l) => l.teaches).filter((id) => getWord(id).level > unit.level);
  for (const id of above) fail(`${unit.id}: teaches ${id} (HSK ${getWord(id).level}) in an HSK ${unit.level} unit`);
  const issues = checkUnit(unit, known);
  for (const { lesson, exercise, message } of issues) fail(`${unit.id} / ${lesson} #${exercise}: ${message}`);
  if (issues.length === 0 && above.length === 0) console.log(`✓ ${unit.id}: ${unit.lessons.length} lessons, no issues`);
}
process.exit(failed ? 1 : 0);
