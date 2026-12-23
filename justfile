# The plugin releases on its own, like the engine it carries:
#   just update-engine                       after a pin in package.json moved: copy the engine and guides in
#   just release [patch|minor|major|X.Y.Z]   the version on main, pushed for CI to check
#   just publish                             once CI has passed: the tag agents install from, and its GitHub release

default:
    @just --list

test:
    [ -d node_modules ] || npm ci --no-audit --no-fund
    node --test tests/*.test.mjs

# Copy the engine and the VGL guides out of the packages package.json pins.
update-engine:
    npm ci --no-audit --no-fund
    ./dev/update-engine.sh

# Put the next version on main and push it, so CI checks the release commit. BUMP: patch|minor|major or X.Y.Z.
release bump='patch': _on-origin-main
    #!/usr/bin/env bash
    set -euo pipefail
    ./dev/changelog.sh notes Unreleased >/dev/null
    V=$(node dev/bump.mjs "{{bump}}")
    ./dev/changelog.sh release "$V"
    git commit -q -m "chore: release $V" CHANGELOG.md plugin.json .claude-plugin/plugin.json gemini-extension.json
    git push -q origin main
    echo "✓ main carries $V. Next, once CI has passed on it:  just publish"

# Tag the release on main and make its GitHub release. Each step is skipped once done, so a failed run is simply run again.
publish: _on-origin-main test
    ./dev/publish.sh

_on-origin-main:
    #!/usr/bin/env bash
    set -euo pipefail
    git fetch -q origin
    if [ "$(git branch --show-current)" != main ] || [ -n "$(git status --porcelain)" ] \
        || [ "$(git rev-parse HEAD)" != "$(git rev-parse origin/main)" ]; then
        echo "Error: release from a clean main at origin/main — 'git switch main && git pull' first." >&2
        exit 1
    fi
