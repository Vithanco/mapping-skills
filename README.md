# mapping-skills

Skills that teach Claude, Cursor and other AI assistants to build and review
Concept Maps, IBIS diagrams and Timelines with [Vithanco](https://vithanco.com).

## MCP Server

The skills draw through the [VGraph MCP server](https://github.com/Vithanco/vgraph-mcp).
The registration script configures it in `~/.claude.json` (Claude Code) or
`~/.cursor/mcp.json` (Cursor).

<details><summary>Manual configuration</summary>

**Claude Code**:

```bash
claude mcp add --transport http --scope user vithanco https://mcp.vithanco.com/mcp
```

**Cursor** — add to `~/.cursor/mcp.json`:

```json
{
  "mcpServers": {
    "vithanco": {
      "url": "https://mcp.vithanco.com/mcp"
    }
  }
}
```

</details>

## Registering skills

Run the interactive registration script to symlink skills into Claude and/or Cursor:

```bash
./register-skills.sh
```

Requires [`gum`](https://github.com/charmbracelet/gum) and `jq` (`brew install gum jq`).

The script will ask:
1. **Which tools** to register for — `claude` (`~/.claude/skills`) and/or `cursor` (`~/.cursor/skills`)
2. **Which skills** to register per tool — already-linked skills are pre-selected

At the end it prints the result for each skill:
- `link` — symlink created
- `unlink` — symlink removed
- `installed` — already linked, no change
- `not linked` — not linked, no change

## Contributing

Most notations have no skill yet. The server already draws causal loop
diagrams (`create_cld`), so a CLD skill is a good place to start. A skill is
mostly a clear description of how a method works; you do not need to write
code. Open an issue or a pull request; [VGraph's CONTRIBUTING](https://github.com/Vithanco/VGraph/blob/main/CONTRIBUTING.md)
explains how the project works.

## Licence

Apache 2.0, see [LICENSE](LICENSE).
