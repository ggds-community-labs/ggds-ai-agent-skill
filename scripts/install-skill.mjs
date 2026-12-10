#!/usr/bin/env node
import { cpSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const [directory, ...extra] = process.argv.slice(2);
if (!directory || extra.length) {
  console.error('Usage: node scripts/install-skill.mjs <documented-local-skills-directory>');
  process.exit(2);
}

const source = fileURLToPath(new URL('../ggds/', import.meta.url));
const dest = join(resolve(directory), 'ghana-government-design-system');
try {
  if (existsSync(dest)) throw new Error('Destination exists. Review or archive the old installation yourself first.');
  if (!statSync(join(source, 'SKILL.md')).isFile()) throw new Error('Skill entrypoint missing');
  // Exclusive creation is intentional: a concurrent installer must not replace a skill.
  mkdirSync(resolve(directory), {recursive:true});
  mkdirSync(dest);
  for (const item of readdirSync(source)) {
    cpSync(join(source, item), join(dest, item), {recursive: true, force: false, errorOnExist: true});
  }
  console.log('Installed Markdown skill:', join(dest, 'SKILL.md'));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
