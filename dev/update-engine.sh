#!/usr/bin/env bash
# Copy the engine VGraph's `just release` built into the vgraph skill.
#
#   dev/update-engine.sh [path/to/VGraph]   # default: the folder holding this repo,
#                                           # where VGraph's `just plugins-setup` clones it
#
# Committed, unlike in vgraph-mcp: plugins install straight from git, so the
# engine has to be in the repository. VGraph's check refuses a build that is
# not on its origin/main or that its sources have moved past.
set -euo pipefail

HERE=$(cd "$(dirname "$0")/.." && pwd)
VGRAPH=$(cd "${1:-$HERE/..}" && pwd)
ENGINE="$HERE/skills/vgraph/scripts/engine"
SHIM="$VGRAPH/vgraph-mcp/node_modules/@bjorn3/browser_wasi_shim"

[ -d "$SHIM" ] || { echo "No WASI shim at $SHIM: run 'npm install' in VGraph/vgraph-mcp." >&2; exit 1; }

rm -rf "$ENGINE"
mkdir -p "$ENGINE/wasi"
for f in VGraphWasm.wasm VGRAPH_BUILD instantiate.js runtime.js bridge-js.js; do
    cp "$VGRAPH/website/Package/$f" "$ENGINE/"
done
cp "$SHIM"/dist/*.js "$SHIM"/LICENSE-MIT "$SHIM"/LICENSE-APACHE "$ENGINE/wasi/"
grep '"version"' "$SHIM/package.json" | tr -d ' ,' > "$ENGINE/wasi/VERSION"

( cd "$VGRAPH" && ./scripts/check-engine-build.sh "$ENGINE" >/dev/null )
# Every package that embeds the engine ships its NOTICE.
cp "$VGRAPH/NOTICE" "$HERE/NOTICE"
node "$HERE/dev/guides.mjs" "$VGRAPH/vgraph-mcp/tools.json"
echo "Engine $(cut -c1-12 "$ENGINE/VGRAPH_BUILD") copied to skills/vgraph/scripts/engine."
