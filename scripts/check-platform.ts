/**
 * check-platform keeps the web and phone apps on one codebase: every web-only file
 * (name.web.ts / name.web.tsx) must have a phone twin (name.ts / name.tsx) that exports
 * the same names, so a screen that imports it works on both. Run: npm run check:platform
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = join(__dirname, '..');

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });

// exportsOf lists a module's exported names: declarations, export lists and re-exports.
const exportsOf = (path: string): Set<string> => {
  const text = readFileSync(path, 'utf8');
  const names = new Set<string>();
  for (const m of text.matchAll(/export\s+(?:declare\s+)?(?:async\s+)?(?:const|let|function|class|type|interface|enum)\s+(\w+)/g)) names.add(m[1]);
  for (const m of text.matchAll(/export\s+(?:type\s+)?\{([^}]*)\}/g)) {
    for (const part of m[1].split(',')) {
      const name = part.trim().split(/\s+as\s+/).pop()?.replace(/^type\s+/, '').trim();
      if (name) names.add(name);
    }
  }
  for (const m of text.matchAll(/export\s+\*\s+from\s+'([^']+)'/g)) names.add(`* from ${m[1]}`);
  return names;
};

const problems: string[] = [];
const webFiles = [join(ROOT, 'App.tsx'), ...walk(join(ROOT, 'src'))].filter((f) => /\.web\.tsx?$/.test(f));
for (const web of webFiles) {
  const twin = [web.replace(/\.web\.tsx?$/, '.ts'), web.replace(/\.web\.tsx?$/, '.tsx')].find(existsSync);
  const name = relative(ROOT, web);
  if (!twin) {
    problems.push(`${name}: no phone twin (${name.replace('.web.', '.')})`);
    continue;
  }
  const phone = exportsOf(twin);
  const missing = [...exportsOf(web)].filter((n) => !phone.has(n));
  if (missing.length) problems.push(`${name}: ${relative(ROOT, twin)} does not export ${missing.join(', ')}`);
}

if (problems.length) {
  console.error(`Web and phone files out of step:\n${problems.map((p) => `  ${p}`).join('\n')}`);
  process.exit(1);
}
console.log(`check:platform OK: ${webFiles.length} web files all have phone twins with the same exports.`);
