import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SCRIPT = path.join(ROOT, 'skills/vgraph/scripts/vgraph.mjs');

const unanswered = `vgraph d: IBIS "Open source?" {
    node q: Question "Should Vithanco be open source?";
    node yes: Answer "Yes";
    node pro: Pro "Anyone can use it";
    node find: Question "How will people find it?";
    edge q -> yes;
    edge yes -> pro;
    edge pro -> find;
}`;

function vgraph(...args) {
    const r = spawnSync('node', [SCRIPT, ...args], { encoding: 'utf8' });
    return { status: r.status, stdout: r.stdout, stderr: r.stderr };
}

function scratch(vgl, name = 'decision.vgl') {
    const dir = mkdtempSync(path.join(tmpdir(), 'vgraph-'));
    const file = path.join(dir, name);
    writeFileSync(file, vgl);
    return { dir, file };
}

test('render writes the SVG beside the VGL and reports the findings', () => {
    const { dir, file } = scratch(unanswered);
    const r = vgraph('render', file);
    assert.equal(r.status, 0, r.stderr);
    const out = JSON.parse(r.stdout);
    assert.equal(out.svg, path.join(dir, 'decision.vithanco.svg'));
    assert.match(readFileSync(out.svg, 'utf8'), /^<svg /);
    assert.ok(out.quality.some((q) => q.severity === 'warning' && /has no Answer/.test(q.message)));
});

test('the SVG carries its VGL, so it opens again in the editor', () => {
    const { file } = scratch(unanswered);
    const out = JSON.parse(vgraph('render', file).stdout);
    assert.match(readFileSync(out.svg, 'utf8'), /<metadata>[\s\S]*How will people find it\?/);
});

// Engine 1.4.1 has no reviews; drop the condition once the pinned engine does.
test('review prints the reservations stored in a tree', { skip: vgraph('version').stdout.trim() === '1.4.1' }, () => {
    const { file } = scratch('vgraph t: CRT "T" { node a: Changeable "A" [clarity: (open "Which A?")]; }', 'tree.vgl');
    const r = vgraph('review', file);
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /open: Which A\?/);
    assert.equal(vgraph('review', scratch(unanswered).file).status, 1);
});

test('render --out writes where it is told', () => {
    const { dir, file } = scratch(unanswered);
    const target = path.join(dir, 'elsewhere.svg');
    const out = JSON.parse(vgraph('render', file, '--out', target).stdout);
    assert.equal(out.svg, target);
    assert.ok(existsSync(target));
});

test('render --view draws one view of a model', () => {
    const { dir, file } = scratch(readFileSync(path.join(ROOT, 'tests/fixtures/banking.vgl'), 'utf8'), 'banking.vgl');
    const whole = readFileSync(JSON.parse(vgraph('render', file).stdout).svg, 'utf8');
    const target = path.join(dir, 'context.svg');
    const r = vgraph('render', file, '--view', 'context', '--out', target);
    assert.equal(r.status, 0, r.stderr);
    assert.notEqual(readFileSync(target, 'utf8'), whole);
    assert.match(readFileSync(target, 'utf8'), /System Context View/);
});

test('check reports the findings and writes nothing', () => {
    const { dir, file } = scratch(unanswered);
    const r = vgraph('check', file);
    assert.equal(r.status, 0, r.stderr);
    const out = JSON.parse(r.stdout);
    assert.equal(out.svg, undefined);
    assert.ok(out.quality.some((q) => /has no Answer/.test(q.message)));
    assert.ok(!existsSync(path.join(dir, 'decision.vithanco.svg')));
});

test('VGL that does not parse fails with the reason on stdout and no SVG', () => {
    const { dir, file } = scratch('vgraph d: IBIS "Broken" { node q: Question ');
    const r = vgraph('render', file);
    assert.equal(r.status, 1);
    assert.ok(JSON.parse(r.stdout).error);
    assert.ok(!existsSync(path.join(dir, 'decision.vithanco.svg')));
});

test('describe prints a notation\'s rules', () => {
    const r = vgraph('describe', 'IBIS');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /^# IBIS/);
});

test('describe shows the notation\'s example in VGL', () => {
    const r = vgraph('describe', 'BBS');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /## Example\n\n```vgl\nvgraph \w+: BBS "/);
});

test('describe an unknown notation fails', () => {
    const r = vgraph('describe', 'NoSuchNotation');
    assert.equal(r.status, 1);
});

test('without a command it says how to use it', () => {
    const r = vgraph();
    assert.equal(r.status, 2);
    assert.match(r.stderr, /render/);
});

test('the script runs from any working directory', () => {
    const { dir, file } = scratch(unanswered);
    const r = execFileSync('node', [SCRIPT, 'check', file], { cwd: dir, encoding: 'utf8' });
    assert.ok(JSON.parse(r).quality);
});
