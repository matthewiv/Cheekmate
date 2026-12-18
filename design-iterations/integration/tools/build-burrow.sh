#!/bin/sh
# Regenerates burrow.css = V2's own stylesheet (generated, same values) + the app skin.
set -e
cd "$(dirname "$0")/../../.."
python3 design-iterations/integration/tools/build-v2css.py /tmp/v2gen.css >/dev/null
{ cat /tmp/v2gen.css; echo; cat design-iterations/integration/skin.css; } > burrow.css
wc -c burrow.css
