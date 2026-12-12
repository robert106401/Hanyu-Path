import { checkUnit } from '../src/content/check';
import { COURSE } from '../src/content/course';
import type { WordId } from '../src/content/words';

let failed = false;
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
