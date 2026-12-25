---
name: vgraph
description: Draw Vithanco diagrams (IBIS, Concept Maps, Timelines, Causal Loop Diagrams and more) from VGL text to SVG, and check them against their notation's rules. Runs locally with Node; the other Vithanco skills use it.
---

The Vithanco engine, the same one that runs in the editor at vithanco.com/editor, bundled
with this skill. It needs Node 20 or newer, and nothing else: no network, no MCP server.
Run the script from this skill's directory:

```bash
node scripts/vgraph.mjs render diagram.vgl     # writes diagram.vithanco.svg, prints the findings
node scripts/vgraph.mjs check diagram.vgl      # prints the findings, writes nothing
node scripts/vgraph.mjs review tree.vgl        # a CRT, FRT or TRT: its reservations and what needs another look
node scripts/vgraph.mjs describe IBIS          # the notation's types, links and checks
```

`render` and `check` take `--view <name>` to draw one view of a model; `render` takes
`--out <file.svg>` to write somewhere else.

## Writing VGL

Read the guide for the notation before writing VGL: `references/ibis.md`,
`references/concept-map.md`, `references/timeline.md` or `references/cld.md`. For other
notations, `describe <Notation>` lists their node types, the links between them, an example
in VGL and what Vithanco checks.

Save the VGL as a `.vgl` file in the user's working directory, named after the diagram, so
the user keeps the source.

## Reading the result

`render` and `check` print JSON:

```json
{ "svg": "/abs/path/diagram.vithanco.svg",
  "quality": [{ "severity": "warning", "message": "Question \"…\" has no Answer — …" }] }
```

- `quality` holds the notation's findings: `error`, `warning` or `info`. Fix errors and
  warnings in the VGL and render again before showing the result; say which remaining
  findings you left, and why.
- If the VGL does not parse, the script exits with status 1 and prints `{ "error": "…" }`.
  Fix the VGL and run it again.

## Showing the result

Tell the user where the SVG is. It carries its VGL inside, so it opens again, editable, in
the editor at https://vithanco.com/editor/. If you can show images, show the SVG.
