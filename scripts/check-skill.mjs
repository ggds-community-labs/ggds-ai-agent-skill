#!/usr/bin/env node
import {readFileSync, existsSync} from 'node:fs';
import {gzipSync} from 'node:zlib';
const files=['ggds/SKILL.md','ggds/references/packages.md','ggds/references/performance.md'];
for (const file of files) {if(!existsSync(file))throw Error('Missing '+file);}
const skill=readFileSync(files[0],'utf8');
if(!skill.startsWith('---\n'))throw Error('Missing skill frontmatter');
for(const p of ['references/packages.md','references/performance.md']) if(!skill.includes(p))throw Error('Unlinked '+p);
for(const phrase of ['@ggds/check','@ggds/css','not an official government']) if(!skill.toLowerCase().includes(phrase.toLowerCase()))throw Error('Missing requirement '+phrase);
const total=files.reduce((s,f)=>s+Buffer.byteLength(readFileSync(f)),0);
const compressed=files.reduce((s,f)=>s+gzipSync(readFileSync(f),{level:9}).length,0);
console.log(`GGDS agent skill: ${total} bytes of source, ${compressed} bytes gzip across 3 docs`);
if(Buffer.byteLength(skill)>16000)throw Error('SKILL.md is too long for a concise agent entry');
console.log('PASS: references and agent guidance verified. This is not a runtime GGDS package API compatibility test.');
