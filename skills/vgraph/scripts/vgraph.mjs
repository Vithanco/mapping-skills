#!/usr/bin/env node
// The Vithanco engine, run locally: the same WebAssembly as vithanco.com/editor.
// The wasm gets an empty file system; this script reads the one VGL file and
// writes the one SVG.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { WASI, File, OpenFile, ConsoleStdout, PreopenDirectory } from './engine/wasi/index.js';

const USAGE = `usage:
  node vgraph.mjs render <file.vgl> [--out <file.svg>] [--view <name>]
  node vgraph.mjs check <file.vgl> [--view <name>]
  node vgraph.mjs review <file.vgl>
  node vgraph.mjs describe <Notation>
  node vgraph.mjs version`;

const ENGINE = path.join(import.meta.dirname, 'engine');

async function loadEngine() {
    const { instantiate } = await import('./engine/instantiate.js');
    // Engine logs would otherwise reach stdout, which carries the result.
    const quiet = process.env.VGRAPH_DEBUG ? (l) => console.error('[wasm]', l) : () => {};
    const wasi = new WASI([], [], [
        new OpenFile(new File([])),
        ConsoleStdout.lineBuffered(quiet),
        ConsoleStdout.lineBuffered(quiet),
        new PreopenDirectory('/', new Map()),
    ], { debug: false });
    const module = await WebAssembly.compile(await readFile(path.join(ENGINE, 'VGraphWasm.wasm')));
    const { exports } = await instantiate({
        module,
        getImports: () => ({}),
        wasi: Object.assign(wasi, { setInstance(i) { wasi.inst = i; } }),
        addToCoreImports(imports) {
            imports.wasi_snapshot_preview1.proc_exit = (code) => process.exit(code);
        },
    });
    return exports;
}

function option(args, name) {
    const i = args.indexOf(name);
    return i >= 0 ? args[i + 1] : undefined;
}

function finish(result, status = 0) {
    console.log(JSON.stringify(result, null, 2));
    process.exit(status);
}

const [command, target, ...rest] = process.argv.slice(2);

if (command === 'version') {
    console.log((await loadEngine()).engineVersion());
} else if (command === 'describe' && target) {
    const markdown = (await loadEngine()).describeNotation(target);
    if (markdown.startsWith('Error')) {
        console.error(markdown);
        process.exit(1);
    }
    console.log(markdown);
} else if (command === 'review' && target) {
    const engine = await loadEngine();
    const markdown = engine.reviewReport?.(await readFile(target, 'utf8'))
        ?? `Error: engine ${engine.engineVersion()} cannot store or report reservations.`;
    if (markdown.startsWith('Error')) {
        console.error(markdown);
        process.exit(1);
    }
    console.log(markdown);
} else if ((command === 'render' || command === 'check') && target) {
    const vgl = await readFile(target, 'utf8');
    const engine = await loadEngine();
    const result = JSON.parse(engine.renderGraphWithQuality(vgl, option(rest, '--view') ?? ''));
    if (result.error) finish({ error: result.error }, 1);
    if (command === 'check') finish({ quality: result.quality ?? [] });
    // `.vithanco.svg`, as the editor saves it: the SVG carries its VGL.
    const out = path.resolve(option(rest, '--out') ?? target.replace(/(\.vgl)?$/, '.vithanco.svg'));
    await writeFile(out, result.svg);
    finish({ svg: out, quality: result.quality ?? [] });
} else {
    console.error(USAGE);
    process.exit(2);
}
