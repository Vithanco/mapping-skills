# mapping-skills

A plugin that teaches AI agents to draw and review diagrams with
[Vithanco](https://vithanco.com): IBIS maps, Concept Maps, Timelines, and the other
notations VGraph knows.

The engine comes with it. The `vgraph` skill carries the same WebAssembly that runs the
editor at vithanco.com, and a small Node script to run it, so diagrams are drawn on your
machine: no server, no network, no MCP. The agent writes VGL, the script writes an SVG and
reports what the notation's checks found, and the agent fixes those before showing you the
result. The SVG carries its VGL, so it opens again, editable, in the
[editor](https://vithanco.com/editor/).

Needs Node 20 or newer.

## Installing

**Claude Code**

```text
/plugin marketplace add Vithanco/mapping-skills
/plugin install vithanco@vithanco
```

**Gemini CLI**

```bash
gemini extensions install https://github.com/Vithanco/mapping-skills
```

**Codex, Cursor, GitHub Copilot and other agents that read
[Agent Plugins](https://agent-plugins.org)**: install
`https://github.com/Vithanco/mapping-skills` with your agent's plugin command.

**Any other agent that reads [Agent Skills](https://agentskills.io)**: copy the folders in
`skills/` into `~/.agents/skills`, or a project's `.agents/skills`: one copy that every
agent reading that folder shares. Keep `vgraph` beside the others; they use it.

## The skills

| Skill | Does |
|---|---|
| `vgraph` | Draws VGL to SVG and runs the notation's checks; the others use it |
| `ibis`, `change-ibis`, `ibis-review` | Create, change and review IBIS maps |
| `concept-map`, `add-to-concept-map`, `concept-map-review` | The same for Concept Maps |
| `timeline`, `add-to-timeline`, `timeline-review` | The same for Timelines |
| `bbs` | Draws the Benefit Breakdown Structure at the heart of a business case |
| `clr-review` | Challenges the logic of a Current Reality Tree, one reservation at a time |

## Contributing

Most notations have no skill yet. The `vgraph` skill already carries a guide for causal
loop diagrams (`references/cld.md`), so a CLD skill is a good place to start. A skill is
mostly a clear description of how a method works; you do not need to write code. Open an
issue or a pull request; [VGraph's CONTRIBUTING](https://github.com/Vithanco/VGraph/blob/main/CONTRIBUTING.md)
explains how the project works.

`just test` checks the script, the manifests, the skills, and that the committed engine
and guides are the pinned ones.

## Updating the engine and releasing

The engine is committed in `skills/vgraph/scripts/engine`, because agents install the
plugin from git. It comes from [`@vithanco/vgraph`](https://www.npmjs.com/package/@vithanco/vgraph),
and the VGL guides from `@vithanco/vgraph-mcp`, at the versions `package.json` pins.
After changing a pin, `just update-engine` copies both in.

The plugin has its own version. A change its users would notice gets a line under
`## Unreleased` in [CHANGELOG.md](CHANGELOG.md); `just release` refuses without one.

```bash
just release minor   # or patch, major, X.Y.Z: every agent's manifest, pushed to main for CI
just publish         # once CI has passed: the tag agents install from, and its GitHub release
```

## Licence

Apache 2.0, see [LICENSE](LICENSE). The engine's third-party works are listed in
[NOTICE](NOTICE).
