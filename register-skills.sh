#!/usr/bin/env bash
# Interactively register/unregister skills via symlinks in ~/.claude/skills and ~/.cursor/skills

set -euo pipefail

SKILLS_DIR="$(cd "$(dirname "$0")" && pwd)"

TARGET_NAMES=(claude cursor)
TARGET_PATHS=("$HOME/.claude/skills" "$HOME/.cursor/skills")

# ── dependency check ─────────────────────────────────────────────────────────
if ! command -v gum &>/dev/null; then
  echo "gum is not installed. Run: brew install gum"
  exit 1
fi
if ! command -v jq &>/dev/null; then
  echo "jq is not installed. Run: brew install jq"
  exit 1
fi

# ── MCP server constants ────────────────────────────────────────────────────
VGRAPH_MCP_NAME="vithanco"
VGRAPH_MCP_URL="https://mcp.vithanco.com/mcp"
CLAUDE_MCP_CONFIG="$HOME/.claude.json"
CURSOR_MCP_CONFIG="$HOME/.cursor/mcp.json"

# ── configure MCP server function ────────────────────────────────────────────
configure_mcp_server() {
  local config_file="$1"
  local mcp_entry='{"type":"http","url":"'"$VGRAPH_MCP_URL"'"}'

  if [[ ! -f "$config_file" ]]; then
    echo '{"mcpServers":{"'"$VGRAPH_MCP_NAME"'":'"$mcp_entry"'}}' | jq . > "$config_file"
    return 0  # created
  fi

  # Check if vgraph server already configured with the correct URL
  local existing_url
  existing_url=$(jq -r '.mcpServers.'"$VGRAPH_MCP_NAME"'.url // empty' "$config_file" 2>/dev/null)
  if [[ "$existing_url" == "$VGRAPH_MCP_URL" ]]; then
    return 1  # already configured
  fi

  # Warn if overwriting a different URL
  if [[ -n "$existing_url" ]]; then
    if ! gum confirm "MCP server '$VGRAPH_MCP_NAME' already configured with a different URL ($existing_url). Overwrite?"; then
      return 1  # user declined
    fi
  fi

  # Merge: add/update .mcpServers.vgraph
  local tmp="${config_file}.tmp.$$"
  jq '.mcpServers //= {} | .mcpServers.'"$VGRAPH_MCP_NAME"' = '"$mcp_entry" "$config_file" > "$tmp" \
    && mv "$tmp" "$config_file"
  return 0  # configured
}

# ── collect available skills ──────────────────────────────────────────────────
SKILLS=()
for d in "$SKILLS_DIR"/*/; do
  [[ -d "$d" ]] && SKILLS+=("$(basename "$d")")
done

if [[ ${#SKILLS[@]} -eq 0 ]]; then
  echo "No skill directories found in $SKILLS_DIR"
  exit 0
fi

# ── step 1: choose targets ────────────────────────────────────────────────────
gum style --bold "Which tools do you want to register skills for?"

# Pre-select only targets whose config directories already exist
installed=""
for i in "${!TARGET_NAMES[@]}"; do
  parent_dir="$(dirname "${TARGET_PATHS[$i]}")"
  [[ -d "$parent_dir" ]] && installed="${installed:+$installed,}${TARGET_NAMES[$i]}"
done

CHOSEN_TARGETS=()
gum_target_flags=(--no-limit --header "Space to toggle, Enter to confirm")
[[ -n "$installed" ]] && gum_target_flags+=("--selected=$installed")

while IFS= read -r line; do
  [[ -n "$line" ]] && CHOSEN_TARGETS+=("$line")
done < <(
  gum choose "${gum_target_flags[@]}" "${TARGET_NAMES[@]}"
)

if [[ ${#CHOSEN_TARGETS[@]} -eq 0 ]]; then
  echo "No targets selected. Nothing to do."
  exit 0
fi

# ── step 2: per-target skill selection ───────────────────────────────────────
ACTIONS=()  # entries: "target_dir:skill:action"

for target in "${CHOSEN_TARGETS[@]}"; do
  target_dir=""
  for i in "${!TARGET_NAMES[@]}"; do
    [[ "${TARGET_NAMES[$i]}" == "$target" ]] && target_dir="${TARGET_PATHS[$i]}" && break
  done
  mkdir -p "$target_dir"

  already=""
  for skill in "${SKILLS[@]}"; do
    [[ -L "$target_dir/$skill" ]] && already="${already:+$already,}$skill"
  done

  gum style --bold --margin "1 0 0 0" "~/.${target}/skills — select skills to register:"

  gum_flags=(--header "Space to toggle, Enter to confirm")
  if [[ -n "$already" ]]; then
    gum_flags+=("--selected=$already")
  else
    # Fresh install: pre-select all skills so the flow is opt-out
    all_skills="$(IFS=,; echo "${SKILLS[*]}")"
    gum_flags+=("--selected=$all_skills")
  fi

  CHOSEN_SKILLS=()
  while IFS= read -r line; do
    [[ -n "$line" ]] && CHOSEN_SKILLS+=("$line")
  done < <(
    gum choose --no-limit "${gum_flags[@]}" "${SKILLS[@]}"
  )

  for skill in "${SKILLS[@]}"; do
    link="$target_dir/$skill"
    is_linked=false;  [[ -L "$link" ]] && is_linked=true
    is_chosen=false
    for s in ${CHOSEN_SKILLS[@]+"${CHOSEN_SKILLS[@]}"}; do
      [[ "$s" == "$skill" ]] && is_chosen=true && break
    done

    if $is_chosen && ! $is_linked; then
      ACTIONS+=("$target_dir:$skill:link")
    elif ! $is_chosen && $is_linked; then
      ACTIONS+=("$target_dir:$skill:unlink")
    else
      ACTIONS+=("$target_dir:$skill:skip")
    fi
  done
done

# ── step 3: apply & report ────────────────────────────────────────────────────
echo ""
any_change=false

for entry in "${ACTIONS[@]}"; do
  target_dir="${entry%%:*}"
  rest="${entry#*:}"
  skill="${rest%%:*}"
  action="${rest##*:}"
  link="$target_dir/$skill"
  skill_path="$SKILLS_DIR/$skill"

  case "$action" in
    link)
      if [[ -e "$link" && ! -L "$link" ]]; then
        gum style --foreground 3 "  WARN    $link exists but is not a symlink — skipping"
      else
        ln -s "$skill_path" "$link"
        gum style --foreground 2 "  link    $link"
        any_change=true
      fi
      ;;
    unlink)
      rm "$link"
      gum style --foreground 1 "  unlink  $link"
      any_change=true
      ;;
    skip)
      if [[ -L "$link" ]]; then
        gum style --foreground 2 "  installed    $link"
      else
        gum style --faint       "  not linked   $link"
      fi
      ;;
  esac
done

# ── step 4: configure MCP server ────────────────────────────────────────────
echo ""
gum style --bold "Configuring VGraph MCP server..."

for target in "${CHOSEN_TARGETS[@]}"; do
  case "$target" in
    claude) config_file="$CLAUDE_MCP_CONFIG" ;;
    cursor) config_file="$CURSOR_MCP_CONFIG" ;;
    *) continue ;;
  esac

  if configure_mcp_server "$config_file"; then
    gum style --foreground 2 "  configured  $config_file"
    any_change=true
  else
    gum style --foreground 2 "  exists      $config_file ($VGRAPH_MCP_NAME MCP already configured)"
  fi
done

echo ""
if $any_change; then
  gum style --bold --foreground 2 "Done."
else
  gum style --faint "No changes made."
fi
