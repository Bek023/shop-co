#!/bin/zsh
# commit.sh <Component> <vitest args>: recheck, commit; never edits code only expected files
S=${QWEN_WORK:-$HOME/.cache/shop-co-qwen}; cd ~/shop-co || exit 1
fs=($(git ls-files -o -m --exclude-standard))
for f in $fs; do case $f in src/components/ui/$1/$1.tsx|src/components/ui/$1/$1.module.css|src/pages/UiPage/UiPage.tsx|src/utils/pagination.ts) ;; *) echo "unexpected $f"; exit 1;; esac; done
$S/check.sh "$2" > $S/c.txt; grep -E 'exit|Tests' $S/c.txt; [ $(grep -c 'exit 0' $S/c.txt) = 4 ] || exit 1
git add $fs && git commit -q -m "Add $1 component"; git status --short; git log --oneline -1 | cat
