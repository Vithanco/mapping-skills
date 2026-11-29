import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, copyFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const MANIFESTS = ['plugin.json', '.claude-plugin/plugin.json', 'gemini-extension.json'];

// A copy of the repository's release.sh and manifests, so a bump touches nothing real.
function checkout() {
    const dir = mkdtempSync(path.join(tmpdir(), 'release-'));
    mkdirSync(path.join(dir, '.claude-plugin'));
    for (const f of ['release.sh', ...MANIFESTS]) copyFileSync(path.join(ROOT, f), path.join(dir, f));
    return dir;
}
const release = (dir, ...args) => spawnSync('bash', [path.join(dir, 'release.sh'), ...args], { encoding: 'utf8' });
const versions = (dir) => MANIFESTS.map((f) => JSON.parse(readFileSync(path.join(dir, f), 'utf8')).version);
const current = JSON.parse(readFileSync(path.join(ROOT, 'plugin.json'), 'utf8')).version;

test('a bump moves every agent\'s manifest to the version VGraph asks for', () => {
    const dir = checkout();
    const r = release(dir, '--bump-only', '9.8.7');
    assert.equal(r.status, 0, r.stderr);
    assert.deepEqual(versions(dir), ['9.8.7', '9.8.7', '9.8.7']);
});

test('a patch bump counts on from the current version', () => {
    const dir = checkout();
    const [a, b, c] = current.split('.').map(Number);
    assert.equal(release(dir, '--bump-only', '--patch').status, 0);
    assert.deepEqual(new Set(versions(dir)), new Set([`${a}.${b}.${c + 1}`]));
});

test('bump-only copies no engine in', () => {
    const dir = checkout();
    release(dir, '--bump-only', '9.8.7');
    assert.ok(!existsSync(path.join(dir, 'skills')));
});

test('a version that is not semver changes nothing', () => {
    const dir = checkout();
    assert.notEqual(release(dir, '--bump-only', 'v9').status, 0);
    assert.deepEqual(new Set(versions(dir)), new Set([current]));
});
