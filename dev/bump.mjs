// Move every agent's manifest to the next version: each agent reads its own.
//
//   node dev/bump.mjs [patch|minor|major|X.Y.Z]
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const MANIFESTS = ['plugin.json', '.claude-plugin/plugin.json', 'gemini-extension.json'];
const read = (f) => JSON.parse(readFileSync(path.join(ROOT, f), 'utf8'));

const arg = process.argv[2] ?? 'patch';
const [a, b, c] = read('plugin.json').version.split('.').map(Number);
const bumps = { patch: [a, b, c + 1], minor: [a, b + 1, 0], major: [a + 1, 0, 0] };
const next = bumps[arg]?.join('.') ?? (/^\d+\.\d+\.\d+$/.test(arg) ? arg : null);
if (!next) {
    console.error(`Error: version must be semver (1.2.3) or patch/minor/major, got "${arg}"`);
    process.exit(1);
}
for (const f of MANIFESTS) writeFileSync(path.join(ROOT, f), JSON.stringify({ ...read(f), version: next }, null, 2) + '\n');
console.log(next);
