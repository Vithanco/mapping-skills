#!/usr/bin/env bash
# Register all skills in this directory by creating symlinks in ~/.claude/skills and ~/.cursor/skills

set -euo pipefail

SKILLS_DIR="$(cd "$(dirname "$0")" && pwd)"
TARGETS=(
  "$HOME/.claude/skills"
  "$HOME/.cursor/skills"
)

for target_dir in "${TARGETS[@]}"; do
  mkdir -p "$target_dir"
  for skill_path in "$SKILLS_DIR"/*/; do
    [[ -d "$skill_path" ]] || continue
    skill_name="$(basename "$skill_path")"
    link="$target_dir/$skill_name"
    if [[ -L "$link" ]]; then
      echo "  skip  $target_dir/$skill_name (already linked)"
    elif [[ -e "$link" ]]; then
      echo "  WARN  $target_dir/$skill_name exists but is not a symlink, skipping"
    else
      ln -s "$skill_path" "$link"
      echo "  link  $target_dir/$skill_name -> $skill_path"
    fi
  done
done
