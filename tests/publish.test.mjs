// Agents install the plugin from git, so publishing is the tag. A run that lost
// origin half-way has to pick up where it stopped.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync, execFileSync } from 'node:child_process';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const SCRIPT = path.resolve(import.meta.dirname, '../dev/publish.sh');
const ENV = { ...process.env, GIT_AUTHOR_NAME: 't', GIT_AUTHOR_EMAIL: 't@example.invalid', GIT_COMMITTER_NAME: 't', GIT_COMMITTER_EMAIL: 't@example.invalid' };
const git = (dir, ...args) => execFileSync('git', ['-C', dir, ...args], { env: ENV, encoding: 'utf8' });

function releaseCommit() { // a clone whose origin holds the release commit at 1.1.0
    const work = mkdtempSync(path.join(tmpdir(), 'publish-'));
    const clone = path.join(work, 'clone');
    execFileSync('git', ['init', '-q', '--bare', '-b', 'main', path.join(work, 'origin.git')]);
    execFileSync('git', ['init', '-q', '-b', 'main', clone]);
    git(clone, 'remote', 'add', 'origin', path.join(work, 'origin.git'));
    writeFileSync(path.join(clone, 'plugin.json'), '{ "version": "1.1.0" }\n');
    git(clone, 'add', '-A');
    git(clone, 'commit', '-q', '-m', 'chore: release 1.1.0');
    git(clone, 'push', '-q', 'origin', 'main');
    return { work, clone };
}
const publish = (clone) => spawnSync('bash', [SCRIPT], { cwd: clone, env: ENV, encoding: 'utf8' });
const onOrigin = (clone) => spawnSync('git', ['-C', clone, 'ls-remote', '--exit-code', '--tags', 'origin', 'refs/tags/1.1.0']).status === 0;

test('a publish puts the version tag on origin, and a second run changes nothing', () => {
    const { clone } = releaseCommit();
    assert.equal(publish(clone).status, 0);
    assert.ok(onOrigin(clone));
    assert.equal(publish(clone).status, 0);
});

test('a tag made locally whose push failed is pushed by the next run', () => {
    const { clone } = releaseCommit();
    git(clone, 'tag', '-a', '1.1.0', '-m', '1.1.0');
    assert.equal(publish(clone).status, 0);
    assert.ok(onOrigin(clone));
});

test('with origin out of reach, nothing is tagged', () => {
    const { work, clone } = releaseCommit();
    git(clone, 'remote', 'set-url', 'origin', path.join(work, 'nowhere.git'));
    assert.notEqual(publish(clone).status, 0);
    assert.equal(spawnSync('git', ['-C', clone, 'rev-parse', '-q', '--verify', 'refs/tags/1.1.0']).status, 1);
});

test('a local tag on another commit is refused, not pushed', () => {
    const { clone } = releaseCommit();
    git(clone, 'tag', '-a', '1.1.0', '-m', '1.1.0');
    git(clone, 'commit', '-q', '--allow-empty', '-m', 'later');
    git(clone, 'push', '-q', 'origin', 'main');
    const r = publish(clone);
    assert.notEqual(r.status, 0);
    assert.match(r.stderr, /another commit/);
    assert.ok(!onOrigin(clone));
});
