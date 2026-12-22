// Checks the syntax of every source file, that every import resolves, and copies src/ to dist/.
import { execFileSync } from 'node:child_process';
import { cpSync, readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const files = readdirSync(join(root, 'src')).filter((f) => f.endsWith('.js'));
for (const f of files) execFileSync(process.execPath, ['--check', join(root, 'src', f)], { stdio: 'inherit' });
for (const f of files) await import(pathToFileURL(join(root, 'src', f)).href);
rmSync(join(root, 'dist'), { recursive: true, force: true });
cpSync(join(root, 'src'), join(root, 'dist'), { recursive: true });
console.log(`built ${files.length} files`);
