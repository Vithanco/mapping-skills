# mapping-skills

Skills for creating and working with Concept Maps and Timelines.

## Registering skills

Run the interactive registration script to symlink skills into Claude and/or Cursor:

```bash
./register-skills.sh
```

Requires [`gum`](https://github.com/charmbracelet/gum) (`brew install gum`).

The script will ask:
1. **Which tools** to register for — `claude` (`~/.claude/skills`) and/or `cursor` (`~/.cursor/skills`)
2. **Which skills** to register per tool — already-linked skills are pre-selected

At the end it prints the result for each skill:
- `link` — symlink created
- `unlink` — symlink removed
- `installed` — already linked, no change
- `not linked` — not linked, no change