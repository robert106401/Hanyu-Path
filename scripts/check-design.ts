/**
 * check-design is the machine half of the design review (docs/design-review.md). It reads
 * the lines a branch adds to screen code and flags the ones that break a rule already set in
 * docs/design-system.md. Only added lines are checked, so old code is not blamed for a new PR
 * (an added line that replaces a removed one breaking the same rule in the same file is an edit,
 * not a new breach);
 * old breaches are listed in design-review.md §6 and fixed in their own PRs.
 *
 * Run: npm run check:design            (against origin/main)
 *      npx tsx scripts/check-design.ts <base-ref>
 * Errors fail the run; warnings are printed for the reviewer to judge.
 */
import { execFileSync } from 'node:child_process';

/** Severity says whether a finding blocks the PR (Error) or is for the reviewer to judge (Warn). */
const Severity = { Error: 'error', Warn: 'warn' } as const;
type Severity = (typeof Severity)[keyof typeof Severity];

/** Rule is one machine-checkable line of the design rules, with where it is written. */
type Rule = {
  id: string;
  severity: Severity;
  pattern: RegExp;
  /** files limits the rule to paths matching this; skip excludes paths. */
  files?: RegExp;
  skip?: RegExp;
  /** keep, when set, must also pass for the line to be flagged. */
  keep?: (text: string) => boolean;
  message: string;
  source: string;
};

// UI_CODE is screen code: everything a learner sees, minus illustrations (scenes, pictures, art).
const UI_CODE = /^(App\.tsx|src\/.*\.tsx?)$/;
const ART = /^src\/(components\/(scenes\/|sceneKit|familyKit|workKit|pathArt|pictures)|celebration\/art|art\/|brand\/)/;

const RULES: Rule[] = [
  {
    id: 'no-bounce',
    severity: Severity.Error,
    pattern: /\.springify\(|withSpring\(|\bBounce(In|Out)\w*|Easing\.(back|elastic|bounce)/,
    message: 'Springs and bounces are not allowed: use SHEET_IN / SETTLE / popIn / fadeIn / riseIn from src/components/motion.ts.',
    source: 'design-system.md §2 动效',
  },
  {
    id: 'one-sheet',
    severity: Severity.Error,
    pattern: /<Modal\b/,
    skip: /^src\/components\/Sheet\.tsx$/,
    message: 'Bottom sheets go through src/components/Sheet.tsx; a full-screen page uses NavButton. Do not hand-write a new <Modal>.',
    source: 'design-system.md §1 半屏面板与全屏页',
  },
  {
    id: 'no-monogram',
    severity: Severity.Error,
    pattern: /\bMONOGRAMS?\b|<Avatar\b/,
    message: 'No one-character avatar circles anywhere: use Speaker from src/components/characters.tsx.',
    source: 'design-system.md §3 全 App 不用单字圆圈头像',
  },
  {
    id: 'no-fixed-white',
    severity: Severity.Error,
    pattern: /backgroundColor:\s*['"](#fff|#ffffff|#FFF|#FFFFFF|white)['"]/,
    skip: ART,
    message: 'A fixed white background shows as a white block in the Night theme: use UI.surface or UI.bg.',
    source: 'design-system.md §3 界面颜色用 UI.*',
  },
  {
    id: 'ui-colours',
    severity: Severity.Warn,
    pattern: /['"]#[0-9A-Fa-f]{3,8}['"]/,
    // Theme files define the tokens; white or black ink and see-through white/black overlays
    // sit on coloured fills in every theme, so only other hex values are flagged.
    skip: new RegExp(`${ART.source}|^src/(palette|look[^/]*|theme)\\.ts$|^src/appearance/themes\\.ts$`),
    keep: (text) => [...text.matchAll(/['"]#([0-9A-Fa-f]{3,8})['"]/g)].some(([, hex]) => !/^(f{3}|f{6}|0{3}|0{6})([0-9a-f]{2})?$/i.test(hex)),
    message: 'A hex colour in screen code: use a UI.* token (or COLORS.* inside an illustration). If no token fits, raise it in the review.',
    source: 'design-system.md §3 界面颜色用 UI.*',
  },
  {
    id: 'svg-palette',
    severity: Severity.Warn,
    pattern: /(fill|stroke)=\{?\s*COLORS\.(ink|muted|line|card|paper)\b/,
    skip: ART,
    message: 'SVG drawn in screen colours should follow the theme: use useUiPalette().',
    source: 'design-system.md §3 SVG 颜色用 useUiPalette()',
  },
  {
    id: 'close-in-footer',
    severity: Severity.Warn,
    pattern: /label=\{?\s*['"`](Close|Done|Tutup|Selesai)['"`]/,
    message: 'A button that only closes repeats the ✕: a sheet footer holds real actions only.',
    source: 'design-system.md §1 面板规则',
  },
  {
    id: 'primary-ink',
    severity: Severity.Error,
    pattern: /\b(color:|ink[:=])\s*\{?\s*UI\.(primary|primaryEdge)\b/,
    files: UI_CODE,
    skip: ART,
    message: 'Text in the primary colour uses UI.primaryInk: UI.primary and UI.primaryEdge do not reach 4.5:1 as text.',
    source: 'design-system.md §3 主色与主色文字',
  },
  {
    id: 'status-ink',
    severity: Severity.Error,
    pattern: /\b(color:|ink[:=])[^,}\n]*COLORS\.(badEdge|jadeEdge)\b/,
    files: UI_CODE,
    skip: ART,
    message: 'Right and wrong text uses UI.goodInk / UI.badInk: COLORS.jadeEdge and COLORS.badEdge are too dark to read on the night theme.',
    source: 'design-system.md §3 对错文字',
  },
  {
    id: 'type-scale',
    severity: Severity.Error,
    pattern: /fontSize:\s*(?!(11|13|14|15|17|20|22|24|26|28|30|34|40)\b(?!\.))\d/,
    files: UI_CODE,
    skip: ART,
    message: 'Font sizes come from the type scale: 11, 13, 14, 15, 17, 22, 28 for text (20 only for hanzi and glyph icons such as ✕ › ✓), 20/28/40 for hanzi, 24–34 for big numbers.',
    source: 'design-system.md §3 字号',
  },
  {
    id: 'radius-scale',
    severity: Severity.Warn,
    pattern: /borderRadius:\s*\d/,
    files: UI_CODE,
    skip: ART,
    message: 'Corners come from RADIUS (xs 4, sm 8, md 12, lg 16, xl 20, xxl 24, pill). A round dot or avatar may use half its size.',
    source: 'design-system.md §3 圆角',
  },
  {
    id: 'approx-duration',
    severity: Severity.Warn,
    pattern: /['"`][^'"`]*[~≈约]\s?\d+\s?(min|分钟|menit)/,
    message: 'Durations are written plainly, e.g. "60 min", without ~ or 约.',
    source: 'design-system.md §3 时长写法',
  },
];

/** Finding is one added line that matches a rule. */
type Finding = { rule: Rule; file: string; line: number; text: string };

const base = process.argv[2] ?? 'origin/main';
const diff = execFileSync('git', ['diff', '--unified=0', '--no-color', `${base}...HEAD`], { encoding: 'utf8', maxBuffer: 64 << 20 });

/** matching lists the rules a line of a file breaks. */
const matching = (file: string, text: string): Rule[] =>
  UI_CODE.test(file)
    ? RULES.filter((r) => !(r.files && !r.files.test(file)) && !r.skip?.test(file) && r.pattern.test(text) && (r.keep?.(text) ?? true))
    : [];

const found: Finding[] = [];
// removed counts, per file and rule, the lines the branch takes out that broke the rule. An added
// line that breaks it again is an edit of old code (say, a new handler on an existing <Modal>),
// not a new breach, so it is let through, one removed line for one added line.
const removed = new Map<string, number>();
let file = '';
let line = 0;
for (const row of diff.split('\n')) {
  if (row.startsWith('+++ ')) {
    file = row.slice(4).replace(/^b\//, '');
    continue;
  }
  if (row.startsWith('--- ')) continue;
  const hunk = /^@@ -\S+ \+(\d+)/.exec(row);
  if (hunk) {
    line = Number(hunk[1]);
    continue;
  }
  if (row.startsWith('-')) {
    for (const rule of matching(file, row.slice(1))) removed.set(`${file}|${rule.id}`, (removed.get(`${file}|${rule.id}`) ?? 0) + 1);
    continue;
  }
  if (!row.startsWith('+')) continue;
  const text = row.slice(1);
  const at = line++;
  for (const rule of matching(file, text)) found.push({ rule, file, line: at, text: text.trim() });
}

const findings = found.filter((f) => {
  const key = `${f.file}|${f.rule.id}`;
  const left = removed.get(key) ?? 0;
  if (left === 0) return true;
  removed.set(key, left - 1);
  return false;
});

const errors = findings.filter((f) => f.rule.severity === Severity.Error);
for (const f of findings) {
  console.log(`${f.rule.severity.toUpperCase()} [${f.rule.id}] ${f.file}:${f.line}\n  ${f.text}\n  ${f.rule.message} (${f.rule.source})`);
}
console.log(`check-design: ${errors.length} errors, ${findings.length - errors.length} warnings (against ${base}).`);
if (errors.length > 0) process.exit(1);
