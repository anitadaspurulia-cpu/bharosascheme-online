// Fails the build if `src/data/scheme.ts` contains invalid verification states,
// invalid dates, placeholder strings, or orphan source references.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const schemePath = fileURLToPath(new URL('../src/data/scheme.ts', import.meta.url));
const src = readFileSync(schemePath, 'utf8');

const errors = [];

const afterDecl = src.split('export const SOURCE_REGISTER')[1] ?? '';
const registerSection = afterDecl.split('\n};\n')[0] ?? '';

const register = new Set();
for (const m of registerSection.matchAll(/^\s{2}([a-z0-9_]+):\s*\{/gim)) {
  register.add(m[1]);
}

if (register.size === 0) {
  errors.push('SOURCE_REGISTER contains no source entries');
}

for (const m of registerSection.matchAll(/verifiedOn:\s*'([^']*)'/g)) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(m[1]) || m[1] === '1970-01-01') {
    errors.push(`Invalid verifiedOn date "${m[1]}" in SOURCE_REGISTER`);
  }
}

for (const m of src.matchAll(/sourceRefs:\s*\[([^\]]*)\]/g)) {
  for (const r of m[1]
    .split(',')
    .map((s) => s.trim().replace(/['"]/g, ''))
    .filter(Boolean)) {
    if (!register.has(r)) {
      errors.push(`sourceRef "${r}" is not defined in SOURCE_REGISTER`);
    }
  }
}

const verifiedFields = src.matchAll(
  /status:\s*'(confirmed|announced|proposed|superseded)'[\s\S]*?lastReviewed:\s*'([^']*)'[\s\S]*?sourceRefs:\s*\[([^\]]*)\]/g
);
for (const m of verifiedFields) {
  const [, status, date, refs] = m;
  if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date) || date === '1970-01-01') {
    errors.push(`Invalid lastReviewed date "${date}" on status "${status}"`);
  }
  if (!refs.trim()) {
    errors.push(`Non-pending field with status "${status}" has no sourceRefs`);
  }
}

if (/1970-01-01|pemerintah/i.test(src)) {
  errors.push('Placeholder or invalid token found in scheme.ts');
}

if (errors.length) {
  console.error('\n✖ Scheme validation failed:');
  for (const e of errors) console.error('  -', e);
  process.exit(1);
}

console.log(`✓ Scheme data validated (${register.size} sources registered)`);
