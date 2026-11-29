#!/usr/bin/env bash
# Bump the plugin to VGraph's version, and copy in the engine VGraph built.
#
#   ./release.sh [--patch|--minor|--major|<version>]   # bump + copy the engine
#   ./release.sh --bump-only [..]                      # bump only
#
# VGraph's `just plugins-release` bumps every engine consumer with --bump-only;
# its `just release` copies the engine in. Each agent reads its own manifest,
# so all three carry the version. Commits nothing.
set -euo pipefail

HERE=$(cd "$(dirname "$0")" && pwd)
cd "$HERE"
MANIFESTS=(plugin.json .claude-plugin/plugin.json gemini-extension.json)

ARG="" BUMP_ONLY=0
for a in "$@"; do
    case "$a" in
        --bump-only) BUMP_ONLY=1 ;;
        *)           ARG="$a" ;;
    esac
done

NEW=$(node -e '
const [current, arg] = process.argv.slice(1);
const [a, b, c] = current.split(".").map(Number);
const bumps = { "": [a, b, c + 1], "--patch": [a, b, c + 1], "--minor": [a, b + 1, 0], "--major": [a + 1, 0, 0] };
if (bumps[arg]) console.log(bumps[arg].join("."));
else if (/^\d+\.\d+\.\d+$/.test(arg)) console.log(arg);
else { console.error(`Error: version must be semver (1.2.3) or --patch/--minor/--major, got "${arg}"`); process.exit(1); }
' "$(node -p "require('./plugin.json').version")" "$ARG")

node -e '
const fs = require("fs");
const [version, ...files] = process.argv.slice(1);
for (const f of files) {
    const j = JSON.parse(fs.readFileSync(f, "utf8"));
    j.version = version;
    fs.writeFileSync(f, JSON.stringify(j, null, 2) + "\n");
}
' "$NEW" "${MANIFESTS[@]}"
echo "  mapping-skills → $NEW"

[ "$BUMP_ONLY" -eq 1 ] || "$HERE/dev/update-engine.sh" "${VGRAPH_REPO:-$HERE/..}"
