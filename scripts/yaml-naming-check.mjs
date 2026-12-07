#!/usr/bin/env node
import { readdirSync, statSync } from 'node:fs';
import { join, relative, basename } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname.replace(/\/$/, '');

const SCAN_DIRS = [
  'packages/graph-stencil-case/src/test-fixtures',
  'packages/graph-stencil-swf/src/test-fixtures',
  'packages/graph-stencil-org/src/test-fixtures',
  'packages/agent-viewer/fixtures',
  'plugins/intellij-casehub/src/test/resources/fixtures',
];

const EXEMPT = new Set([
  'overunity.yaml',
  'experiments.yaml',
]);

function findYamlFiles(dir) {
  const results = [];
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const stat = statSync(full);
    if (stat.isDirectory()) {
      results.push(...findYamlFiles(full));
    } else if (entry.endsWith('.yaml') || entry.endsWith('.yml')) {
      results.push(full);
    }
  }
  return results;
}

function hasTypeSegment(filename) {
  const segments = filename.split('.');
  if (segments.length < 3) return false;
  const ext = segments[segments.length - 1];
  return ext === 'yaml' || ext === 'yml';
}

let violations = 0;

for (const dir of SCAN_DIRS) {
  const absDir = join(ROOT, dir);
  let files;
  try {
    files = findYamlFiles(absDir);
  } catch {
    continue;
  }

  for (const file of files) {
    const name = basename(file);
    if (EXEMPT.has(name)) continue;
    if (!hasTypeSegment(name)) {
      const rel = relative(ROOT, file);
      console.error(`FAIL  ${rel} — missing type segment (expected name.type.yaml)`);
      violations++;
    }
  }
}

if (violations > 0) {
  console.error(`\n${violations} YAML file(s) missing name.type.yaml convention`);
  process.exit(1);
} else {
  console.log('All domain YAML files follow name.type.yaml convention');
}
