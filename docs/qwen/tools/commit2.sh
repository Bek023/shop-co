#!/bin/zsh
# commit2.sh <nn> "<message>": only files named in the spec, full test suite, commit; never edits code
S=${QWEN_WORK:-$HOME/.cache/shop-co-qwen}; cd ~/shop-co || exit 1
d=$(ls docs/tasks/$1-*.md); ok=($(grep -E "^\*\*(Yarat|O'zgartir):\*\*" $d | grep -oE '`(src|server)/[^`]+`|`vite.config.ts`' | tr -d '`'))
fs=($(git ls-files -o -m --exclude-standard)); [ -n "$fs" ] || { echo nothing; exit 1; }
for f in $fs; do g=0; for a in $ok; do case $a in */) [[ $f == $a* ]] && g=1;; *) [ $f = $a ] && g=1;; esac; done; [ $g = 1 ] && [[ $f != *.test.* ]] || { echo "unexpected $f"; exit 1; }; done
$S/check.sh "" > $S/c.txt; grep -E 'exit|Tests' $S/c.txt; [ $(grep -c 'exit 0' $S/c.txt) = 4 ] || { grep -E 'FAIL|rror' $S/c.txt; exit 1; }
git add $fs && git commit -q -m "$2"; git status --short; git log --oneline -1 | cat
