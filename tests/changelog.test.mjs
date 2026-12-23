// CHANGELOG.md is where release notes are written: `just release` gives the
// unreleased entries their version, `just publish` puts them on the GitHub release.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');

function changelog(text) {
    const file = path.join(mkdtempSync(path.join(tmpdir(), 'changelog-')), 'CHANGELOG.md');
    writeFileSync(file, text);
    const run = (...args) => spawnSync('bash', [path.join(ROOT, 'dev/changelog.sh'), ...args],
        { env: { ...process.env, CHANGELOG_FILE: file }, encoding: 'utf8' });
    return { run, text: () => readFileSync(file, 'utf8') };
}

test('a release gives the unreleased entries their version and leaves room for the next', () => {
    const c = changelog('# Changelog\n\n## Unreleased\n\n- Wider.\n- Taller.\n\n## 1.3.10\n\n- Older.\n');
    const r = c.run('release', '1.3.11');
    assert.equal(r.status, 0, r.stderr);
    assert.equal(c.text(), '# Changelog\n\n## Unreleased\n\n## 1.3.11\n\n- Wider.\n- Taller.\n\n## 1.3.10\n\n- Older.\n');
});

test('the notes are one version\'s entries alone', () => {
    const c = changelog('## Unreleased\n\n## 1.3.11\n\n- Wider.\n- Taller.\n\n## 1.3.10\n\n- Older.\n');
    assert.equal(c.run('notes', '1.3.11').stdout, '- Wider.\n- Taller.\n');
    assert.equal(c.run('notes', '1.3.10').stdout, '- Older.\n');
    const missing = c.run('notes', '1.3.1');
    assert.notEqual(missing.status, 0);
    assert.match(missing.stderr, /1\.3\.1 /);
});

test('with nothing unreleased there are no notes and no release, and the file stays as it was', () => {
    const before = '## Unreleased\n\n## 1.3.11\n\n- Wider.\n';
    const c = changelog(before);
    assert.notEqual(c.run('notes', 'Unreleased').status, 0, '`just release` asks this before it bumps the version');
    const r = c.run('release', '1.3.12');
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /Unreleased/);
    assert.equal(c.text(), before);
});

test('CHANGELOG.md has the heading `just release` looks for', () => {
    assert.match(readFileSync(path.join(ROOT, 'CHANGELOG.md'), 'utf8'), /^## Unreleased$/m);
});
