import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';

const REFS = path.resolve(import.meta.dirname, '../skills/vgraph/references');
const guides = readdirSync(REFS);

test('every notation a skill draws has a VGL guide', () => {
    for (const g of ['ibis.md', 'concept-map.md', 'timeline.md', 'cld.md']) assert.ok(guides.includes(g), g);
});

test('the guides teach VGL for the script, not for an MCP tool', () => {
    for (const g of guides) {
        const md = readFileSync(path.join(REFS, g), 'utf8');
        assert.match(md, /## VGL Syntax/, g);
        assert.doesNotMatch(md, /PNG|MCP|the tool renders/i, g);
    }
});
