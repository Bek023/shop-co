#!/bin/zsh
# look.sh "<vitest args>": print what Qwen changed and the check results
S=${QWEN_WORK:-$HOME/.cache/shop-co-qwen}; cd ~/shop-co
echo "=== status"; git status --short -uall; echo "=== diff"; git diff
for f in $(git ls-files -o --exclude-standard); do echo "=== $f"; cat $f; echo; done
$S/check.sh "$1" | grep -E 'exit|Tests|rror|warn|FAIL|✗|×'
