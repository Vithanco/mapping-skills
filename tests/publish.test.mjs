// Publishing is the tag agents install from, then its GitHub release. A run that
// stopped half-way has to pick up where it stopped.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync, execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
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
    writeFileSync(path.join(work, 'CHANGELOG.md'), '## Unreleased\n\n## 1.1.0\n\n- Wider.\n\n## 1.0.0\n\n- Older.\n');
    // A GitHub that holds one release: its notes, in the file `released`.
    mkdirSync(path.join(work, 'bin'));
    writeFileSync(path.join(work, 'bin/gh'), `#!/usr/bin/env bash
case "$1 $2" in
    "release view") [ -f "${work}/released" ] ;;
    "release create") [ ! -f "${work}/released" ] && [[ " $* " == *" 1.1.0 "*" --notes-file - "* ]] && cat > "${work}/released" ;;
    *) exit 1 ;;
esac
`, { mode: 0o755 });
    return { work, clone };
}
const publish = (clone) => {
    const work = path.dirname(clone);
    const env = { ...ENV, PATH: `${path.join(work, 'bin')}:${ENV.PATH}`, CHANGELOG_FILE: path.join(work, 'CHANGELOG.md') };
    return spawnSync('bash', [SCRIPT], { cwd: clone, env, encoding: 'utf8' });
};
const onOrigin = (clone) => spawnSync('git', ['-C', clone, 'ls-remote', '--exit-code', '--tags', 'origin', 'refs/tags/1.1.0']).status === 0;

test('a publish tags the version and releases it with its changelog entries, and a second run changes nothing', () => {
    const { work, clone } = releaseCommit();
    assert.equal(publish(clone).status, 0);
    assert.ok(onOrigin(clone));
    assert.equal(readFileSync(path.join(work, 'released'), 'utf8'), '- Wider.\n');
    assert.equal(publish(clone).status, 0);
});

test('a version the changelog does not describe is neither tagged nor released', () => {
    const { work, clone } = releaseCommit();
    writeFileSync(path.join(work, 'CHANGELOG.md'), '## Unreleased\n\n- Wider.\n');
    assert.notEqual(publish(clone).status, 0);
    assert.ok(!onOrigin(clone));
    assert.ok(!existsSync(path.join(work, 'released')));
});

test('a tag made locally whose push failed is pushed by the next run', () => {
    const { clone } = releaseCommit();
    git(clone, 'tag', '-a', '1.1.0', '-m', '1.1.0');
    assert.equal(publish(clone).status, 0);
    assert.ok(onOrigin(clone));
});

test('with origin out of reach, nothing is tagged or released', () => {
    const { work, clone } = releaseCommit();
    git(clone, 'remote', 'set-url', 'origin', path.join(work, 'nowhere.git'));
    assert.notEqual(publish(clone).status, 0);
    assert.equal(spawnSync('git', ['-C', clone, 'rev-parse', '-q', '--verify', 'refs/tags/1.1.0']).status, 1);
    assert.ok(!existsSync(path.join(work, 'released')));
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
