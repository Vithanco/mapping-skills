// Write the VGL guides into the vgraph skill from vgraph-mcp's tools.json,
// whose descriptions are generated from the Swift MCP server: one source for
// what the model is taught, whichever way it draws.
//
//   node dev/guides.mjs <path/to/tools.json> [out-dir]
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';

const OUT = process.argv[3] ?? path.resolve(import.meta.dirname, '../skills/vgraph/references');
const tools = JSON.parse(readFileSync(process.argv[2], 'utf8'));

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
for (const tool of tools.filter((t) => t.name.startsWith('create_'))) {
    const name = tool.name.slice('create_'.length).replaceAll('_', '-');
    const guide = tool.description
        .replace(/^Create an? \w+ diagram as PNG image\. /, '')
        .replace('and the tool renders it to an PNG image.', 'and `vgraph.mjs render` draws it as SVG.');
    writeFileSync(path.join(OUT, `${name}.md`), guide.trimEnd() + '\n');
}
