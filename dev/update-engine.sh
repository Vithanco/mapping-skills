#!/usr/bin/env bash
# Copy the engine and the VGL guides out of the packages package.json pins into
# the vgraph skill. Run after changing a pin; tests/engine.test.mjs fails until then.
#
#   dev/update-engine.sh
#
# Committed, unlike everywhere else the engine goes: agents install the plugin
# straight from git, with no npm install.
set -euo pipefail

HERE=$(cd "$(dirname "$0")/.." && pwd)
cd "$HERE"
ENGINE=skills/vgraph/scripts/engine
PKG=node_modules/@vithanco/vgraph
SHIM=node_modules/@bjorn3/browser_wasi_shim

[ -d "$PKG" ] && [ -d "$SHIM" ] || { echo "No engine package: run 'npm ci' first." >&2; exit 1; }

rm -rf "$ENGINE"
mkdir -p "$ENGINE/wasi"
for f in VGraphWasm.wasm instantiate.js runtime.js bridge-js.js; do
    cp "$PKG/Package/$f" "$ENGINE/"
done
cp "$SHIM"/dist/*.js "$SHIM"/LICENSE-MIT "$SHIM"/LICENSE-APACHE "$ENGINE/wasi/"
grep '"version"' "$SHIM/package.json" | tr -d ' ,' > "$ENGINE/wasi/VERSION"
# Every package that embeds the engine ships its NOTICE.
cp "$PKG/NOTICE" NOTICE
node dev/guides.mjs node_modules/@vithanco/vgraph-mcp/tools.json
echo "Engine $(node -p "require('./$PKG/package.json').version") copied to $ENGINE."
