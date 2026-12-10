#!/usr/bin/env node
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const root = fileURLToPath(new URL('../', import.meta.url));
const files = ['ggds/SKILL.md','ggds/references/packages.md','ggds/references/performance.md'];
const read = rel => readFileSync(join(root, rel), 'utf8');
const skill = read(files[0]);
const chunks = skill.match(/^---\r?\n([\s\S]+?)\r?\n---\r?\n([\s\S]*)$/);
assert.ok(chunks, 'Missing SKILL.md frontmatter');
const field = key => chunks[1].match(new RegExp('^'+key+': ([^\\r\\n]+)$','m'))?.[1];
const name = field('name'), description = field('description');
assert.ok(name && name.length <= 64 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name), 'Invalid Agent Skills name');
assert.equal(name,'ghana-government-design-system','Install directory and frontmatter must match');
assert.ok(description?.length && description.length <= 1024, 'Missing or oversized skill description');
for (const relative of ['references/packages.md','references/performance.md']) {
  assert.ok(skill.includes(']('+relative+')'), 'Unlinked '+relative);
}
for (const phrase of ['@ggds/check','@ggds/css','not an official government']) {
  assert.ok(skill.toLowerCase().includes(phrase.toLowerCase()), 'Missing requirement '+phrase);
}
for (const file of [...files, 'README.md', 'docs/quickstart.md', 'examples/search/README.md']) {
  for (const match of read(file).matchAll(/\]\(([^):#]+\.md)(?:#[^)]+)?\)/g)) {
    assert.ok(statSync(join(root, dirname(file), match[1])).isFile(), 'Broken reference: '+match[1]);
  }
}
const studio = JSON.parse(read('docs/studio.json'));
assert.equal(studio.schema,1);
for (const key of ['title','lede','version','status','intro']) assert.ok(typeof studio[key] === 'string' && studio[key].length <= 512);
assert.ok(studio.sections.length >= 4 && studio.sections.length <= 8);
const ids = new Set();
for (const section of studio.sections) {
  assert.match(section.id,/^[a-z0-9-]+$/);
  assert.ok(!ids.has(section.id));
  ids.add(section.id);
  for (const label of ['title','body']) assert.ok(typeof section[label] === 'string' && section[label].length <= 640);
  if ('code' in section) assert.ok(typeof section.code === 'string' && section.code.length <= 1000);
}
for (const link of studio.links) {
  assert.ok(typeof link.label === 'string' && link.label.length <= 100);
  assert.ok(['docs/quickstart.md','ggds/SKILL.md','examples/search/README.md'].includes(link.path), 'Unexpected guide path');
  assert.ok(statSync(join(root, link.path)).isFile());
}
const temporary = mkdtempSync(join(tmpdir(),'ggds-install-'));
try {
  const command = ['scripts/install-skill.mjs',temporary];
  const first = spawnSync(process.execPath, command,{cwd: root, encoding:'utf8'});
  assert.equal(first.status,0,first.stderr);
  for (const file of files) {
    const expected = read(file);
    const installed = readFileSync(join(temporary,name,file.slice('ggds/'.length)),'utf8');
    assert.equal(installed,expected);
  }
  const second = spawnSync(process.execPath, command,{cwd:root, encoding:'utf8'});
  assert.notEqual(second.status,0,'Installer overwrote existing skill');
  assert.match(second.stderr, /Destination exists/);
} finally {
  rmSync(temporary,{recursive:true,force:true});
}

const total=files.reduce((sum,file)=>sum+Buffer.byteLength(read(file)),0);
const compressed=files.reduce((sum,file)=>sum+gzipSync(read(file),{level:9}).length,0);
assert.ok(Buffer.byteLength(skill)<=16000);
console.log(`GGDS agent skill: ${total} bytes of source, ${compressed} bytes gzip across ${files.length} docs`);
console.log('PASS: skill format, links, preview contract and non-overwriting local installation. Agent host runtime not tested.');
