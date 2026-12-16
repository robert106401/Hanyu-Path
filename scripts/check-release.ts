// Checks the release notes under Me › Software version: the newest release carries the version in
// app.json and package.json, versions only go up and dates never go back, and every release has one
// to three highlights, and every line is written in every interface language.
// Run: npm run check:release
import { readFileSync } from 'node:fs';
import { MAX_HIGHLIGHTS, RELEASES } from '../src/release/notes';

const problems: string[] = [];
const appVersion: string = JSON.parse(readFileSync('app.json', 'utf8')).expo.version;
const pkgVersion: string = JSON.parse(readFileSync('package.json', 'utf8')).version;
const newest = RELEASES[0];

if (!newest) problems.push('src/release/notes.ts has no releases');
if (newest && newest.version !== appVersion) problems.push(`newest release is ${newest.version}, but app.json says ${appVersion}`);
if (pkgVersion !== appVersion) problems.push(`package.json says ${pkgVersion}, but app.json says ${appVersion}`);

const parts = (v: string) => v.split('.').map(Number);
const newer = (a: string, b: string) => {
  const [x, y] = [parts(a), parts(b)];
  for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] > y[i];
  return false;
};

RELEASES.forEach((r, i) => {
  if (!/^\d+\.\d+\.\d+$/.test(r.version)) problems.push(`${r.version}: version must look like 1.2.3`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.date)) problems.push(`${r.version}: date must look like 2026-12-16`);
  if (r.highlights.length === 0) problems.push(`${r.version}: needs at least one highlight`);
  if (r.highlights.length > MAX_HIGHLIGHTS) problems.push(`${r.version}: at most ${MAX_HIGHLIGHTS} highlights`);
  const texts = [...r.highlights.flatMap((h) => [h.text, h.why]), ...r.notes.map((n) => n.text)];
  for (const t of texts) if (!t.en.trim() || !t.id.trim()) problems.push(`${r.version}: "${t.en || t.id}" is missing English or Indonesian`);
  const older = RELEASES[i + 1];
  if (!older) return;
  if (!newer(r.version, older.version)) problems.push(`${r.version} is listed above ${older.version} but is not newer`);
  if (r.date < older.date) problems.push(`${r.version} (${r.date}) is dated before ${older.version} (${older.date})`);
});

if (problems.length > 0) {
  console.error(problems.join('\n'));
  process.exit(1);
}
console.log(`Release notes OK: ${RELEASES.length} releases, newest ${appVersion}`);
