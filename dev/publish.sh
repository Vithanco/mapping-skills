#!/usr/bin/env bash
# Tag the release commit (HEAD) with plugin.json's version and push the tag:
# agents install the plugin from git. A re-run does nothing once the tag is on origin.
#
#   dev/publish.sh
set -euo pipefail
V=$(node -p "require('./plugin.json').version")

# --exit-code answers 2 for "no such tag"; anything else means origin was not reached.
REMOTE=0
git ls-remote --exit-code --tags origin "refs/tags/$V" >/dev/null || REMOTE=$?
case $REMOTE in
0) echo "· tag $V is on origin" ;;
2)
    if git rev-parse -q --verify "refs/tags/$V" >/dev/null; then
        if [ "$(git rev-parse "$V^{commit}")" != "$(git rev-parse HEAD)" ]; then
            echo "Error: the local tag $V names another commit than HEAD." >&2
            exit 1
        fi
    else
        git tag -a "$V" -m "$V"
    fi
    git push -q origin "refs/tags/$V"
    echo "✓ mapping-skills $V tagged on origin" ;;
*)
    echo "Error: could not reach origin to look for tag $V." >&2
    exit 1 ;;
esac
