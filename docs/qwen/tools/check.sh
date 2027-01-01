#!/bin/zsh
# usage: check.sh <Component>
cd ~/shop-co || exit 1
T=$(mktemp -d)
({ npm run build && npx tsc --noEmit -p server; } > $T/b 2>&1; echo "build exit $?" >> $T/b) &
(npm run lint > $T/l 2>&1; echo "lint exit $?" >> $T/l) &
(npx vitest run ${=1} > $T/t 2>&1; echo "test exit $?" >> $T/t) &
(npx prettier --check src server > $T/p 2>&1; echo "prettier exit $?" >> $T/p) &
wait
for f in b l t p; do echo "--- $f"; tail -25 $T/$f; done
