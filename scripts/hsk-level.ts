import { readFileSync } from 'node:fs';

const { levels: listed } = JSON.parse(readFileSync('data/hsk-levels-2025.json', 'utf8')) as { levels: Record<string, number> };

/**
 * Words the syllabus places through its grammar list rather than its word
<<<<<<< HEAD
 * list: 一级语法点 13 names 杯 as a level-1 borrowed measure word, 三级语法点
 * 161 names 盘 as a level-3 borrowed measure word, and 三级语法点 190 and 194
 * (一般来说、对……来说) bring in 来说.
 */
const FROM_GRAMMAR: Record<string, number> = { 杯: 1, 盘: 3, 来说: 3 };
=======
 * list: 一级语法点 13 names 杯 as a level-1 borrowed measure word, and 四级
 * 语法点 247/248 add the measure words 袋 and 盒 at level 4.
 */
const FROM_GRAMMAR: Record<string, number> = { 杯: 1, 袋: 4, 盒: 4 };
>>>>>>> origin/claude/project-thread-xmgqip

const levels: Record<string, number> = { ...listed, ...FROM_GRAMMAR };

/** LevelSource says how a word's level was found: listed in the syllabus, or built from listed parts. */
export type LevelSource = { level: number; parts: readonly string[] } | null;

/**
 * syllabusLevel looks a word up in the 2025 HSK 3.0 list. A word that is not
 * listed but splits into listed words (吃饭 = 吃 + 饭, 玩儿 = 玩) gets the
 * highest level of its parts; the split with the lowest such level wins.
 * Returns null when no split exists.
 */
export function syllabusLevel(word: string): LevelSource {
  const plain = word.length > 1 && word.endsWith('儿') && !(word in levels) ? word.slice(0, -1) : word;
  if (plain in levels) return { level: levels[plain], parts: [plain] };
  const best: (LevelSource | undefined)[] = [{ level: 0, parts: [] }];
  for (let end = 1; end <= plain.length; end++) {
    for (let start = 0; start < end; start++) {
      const prev = best[start];
      const piece = plain.slice(start, end);
      if (!prev || !(piece in levels)) continue;
      const level = Math.max(prev.level, levels[piece]);
      const current = best[end];
      if (!current || level < current.level) best[end] = { level, parts: [...prev.parts, piece] };
    }
  }
  return best[plain.length] ?? null;
}
