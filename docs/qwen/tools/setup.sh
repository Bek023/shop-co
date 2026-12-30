#!/bin/zsh
# setup.sh: prepare the work folder (scripts, temperature reader, prepared specs and tests)
D=${0:A:h}; S=${QWEN_WORK:-$HOME/.cache/shop-co-qwen}
mkdir -p $S/temp $S/overlay; cp $D/*.sh $D/*.py $S/; chmod +x $S/*.sh
clang -O2 -framework IOKit -o $S/temp/smc $D/smc.c || exit 1
for d in $D/../prepared/*(/N); do n=${d:t}; rm -rf $S/overlay/$n; cp -R $d $S/overlay/$n; done
find $S/overlay -name '*.txt' | while read f; do mv $f ${f%.txt}; done
echo "ready: $S"
