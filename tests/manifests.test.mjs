import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const json = (p) => JSON.parse(readFileSync(path.join(ROOT, p), 'utf8'));

const agentPlugin = json('plugin.json');
const claude = json('.claude-plugin/plugin.json');
const marketplace = json('.claude-plugin/marketplace.json');
const gemini = json('gemini-extension.json');

test('the Agent Plugins manifest follows the 1.0.0 spec', () => {
    assert.equal(agentPlugin.$schema, 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json');
    assert.match(agentPlugin.name, /^[a-z0-9](?:[a-z0-9.-]{0,62}[a-z0-9])?$/);
    assert.doesNotMatch(agentPlugin.name, /--|\.\./);
    const allowed = ['$schema', 'name', 'version', 'description', 'author', 'homepage',
        'repository', 'license', 'keywords', 'extensions'];
    for (const key of Object.keys(agentPlugin)) assert.ok(allowed.includes(key), `unknown field ${key}`);
});

test('every agent sees the same plugin', () => {
    for (const m of [claude, gemini]) {
        assert.equal(m.name, agentPlugin.name);
        assert.equal(m.version, agentPlugin.version);
        assert.equal(m.description, agentPlugin.description);
    }
});

test('the Claude Code marketplace offers this repository as the plugin', () => {
    assert.ok(marketplace.name && marketplace.owner?.name);
    const entry = marketplace.plugins.find((p) => p.name === agentPlugin.name);
    assert.ok(entry, 'plugin missing from marketplace.json');
    assert.equal(entry.source, './');
});

test('the plugin needs no MCP server: the engine ships in the vgraph skill', () => {
    assert.ok(!existsSync(path.join(ROOT, 'mcp.json')));
    assert.ok(!existsSync(path.join(ROOT, '.mcp.json')));
    assert.equal(gemini.mcpServers, undefined);
});

const skills = readdirSync(path.join(ROOT, 'skills'));

test('each skill is a folder whose SKILL.md names it', () => {
    for (const s of skills) {
        const md = readFileSync(path.join(ROOT, 'skills', s, 'SKILL.md'), 'utf8');
        const front = md.match(/^---\n([\s\S]*?)\n---/)?.[1] ?? '';
        assert.match(front, new RegExp(`^name: ${s}$`, 'm'), `${s}: name`);
        assert.match(front, /^description: \S/m, `${s}: description`);
    }
});

test('the notation skills render with the vgraph skill, not an MCP tool', () => {
    for (const s of skills.filter((s) => s !== 'vgraph')) {
        const md = readFileSync(path.join(ROOT, 'skills', s, 'SKILL.md'), 'utf8');
        assert.doesNotMatch(md, /MCP/, `${s} still calls MCP`);
        assert.match(md, /vgraph/, `${s} does not use the vgraph skill`);
    }
});

test('the engine ships with VGraph\'s NOTICE', () => {
    const notice = readFileSync(path.join(ROOT, 'NOTICE'), 'utf8');
    assert.match(notice, /Graphviz/);
    assert.match(notice, /browser_wasi_shim/);
});

test('the plugin has an icon the Claude directory accepts: a square PNG, 512 to 2048 px, under 2 MB', () => {
    const png = readFileSync(path.join(ROOT, '.claude-plugin/icon.png'));
    assert.equal(png.toString('latin1', 1, 4), 'PNG');
    const [width, height] = [png.readUInt32BE(16), png.readUInt32BE(20)];
    assert.equal(width, height);
    assert.ok(width >= 512 && width <= 2048, `${width} px`);
    assert.ok(png.length < 2_000_000, `${png.length} bytes`);
});
