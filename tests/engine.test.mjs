// The vgraph skill carries the engine published as @vithanco/vgraph, committed
// because agents install the plugin straight from git, and the VGL guides that
// the pinned @vithanco/vgraph-mcp teaches. `just update-engine` copies both in.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const ENGINE = path.join(ROOT, 'skills/vgraph/scripts/engine');
const MODULES = path.join(ROOT, 'node_modules');
const json = (p) => JSON.parse(readFileSync(path.join(ROOT, p), 'utf8'));
const pin = (name) => json('package.json').devDependencies?.[name];
const same = (a, b) => assert.ok(readFileSync(a).equals(readFileSync(b)), `${a} is not ${b}`);

test('package.json pins the engine and the MCP server whose guides the skill teaches', () => {
    for (const name of ['@vithanco/vgraph', '@vithanco/vgraph-mcp']) {
        assert.match(pin(name) ?? 'missing', /^\d+\.\d+\.\d+$/, name);
        assert.equal(json(`node_modules/${name}/package.json`).version, pin(name), `${name}: run npm ci`);
    }
});

test('the committed engine is the pinned release, byte for byte', () => {
    for (const f of ['VGraphWasm.wasm', 'instantiate.js', 'runtime.js', 'bridge-js.js']) {
        same(path.join(ENGINE, f), path.join(MODULES, '@vithanco/vgraph/Package', f));
    }
    const shim = path.join(MODULES, '@bjorn3/browser_wasi_shim/dist');
    for (const f of readdirSync(shim).filter((f) => f.endsWith('.js'))) same(path.join(ENGINE, 'wasi', f), path.join(shim, f));
});

test('the engine reports the pinned release', () => {
    const reported = execFileSync('node', [path.join(ROOT, 'skills/vgraph/scripts/vgraph.mjs'), 'version'], { encoding: 'utf8' });
    assert.equal(reported.trim(), pin('@vithanco/vgraph'));
});

test('the committed guides are the ones the pinned MCP server teaches', () => {
    const out = mkdtempSync(path.join(tmpdir(), 'guides-'));
    execFileSync('node', [path.join(ROOT, 'dev/guides.mjs'), path.join(MODULES, '@vithanco/vgraph-mcp/tools.json'), out]);
    const refs = path.join(ROOT, 'skills/vgraph/references');
    assert.deepEqual(readdirSync(refs).sort(), readdirSync(out).sort());
    for (const f of readdirSync(out)) same(path.join(refs, f), path.join(out, f));
});
