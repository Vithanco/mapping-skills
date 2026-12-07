import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, copyFileSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const MANIFESTS = ['plugin.json', '.claude-plugin/plugin.json', 'gemini-extension.json'];

// A copy of the manifests, so a bump touches nothing real.
function checkout() {
    const dir = mkdtempSync(path.join(tmpdir(), 'release-'));
    mkdirSync(path.join(dir, '.claude-plugin'));
    for (const f of MANIFESTS) copyFileSync(path.join(ROOT, f), path.join(dir, f));
    return dir;
}
const bump = (dir, ...args) => spawnSync('node', [path.join(ROOT, 'dev/bump.mjs'), ...args], { cwd: dir, encoding: 'utf8' });
const versions = (dir) => MANIFESTS.map((f) => JSON.parse(readFileSync(path.join(dir, f), 'utf8')).version);
const current = JSON.parse(readFileSync(path.join(ROOT, 'plugin.json'), 'utf8')).version;

test('a bump moves every agent\'s manifest to the version asked for', () => {
    const dir = checkout();
    const r = bump(dir, '9.8.7');
    assert.equal(r.status, 0, r.stderr);
    assert.deepEqual(versions(dir), ['9.8.7', '9.8.7', '9.8.7']);
});

test('a patch bump counts on from the current version', () => {
    const dir = checkout();
    const [a, b, c] = current.split('.').map(Number);
    assert.equal(bump(dir, 'patch').status, 0);
    assert.deepEqual(new Set(versions(dir)), new Set([`${a}.${b}.${c + 1}`]));
});

test('a version that is not semver changes nothing', () => {
    const dir = checkout();
    assert.notEqual(bump(dir, 'v9').status, 0);
    assert.deepEqual(new Set(versions(dir)), new Set([current]));
});
