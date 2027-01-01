#!/bin/zsh
# stage.sh <nn> "<extra files to read>" ["<extra hint>"]: apply my spec+tests from overlay/<nn>, commit them, give the task to Qwen, check
S=${QWEN_WORK:-$HOME/.cache/shop-co-qwen}; cd ~/shop-co || exit 1
[ -f $S/stop.flag ] && { echo "stop.flag: task $1 not started"; exit 0; }
n=$1; P=$S/p$n-1.txt
[ -z "$(git status --short)" ] || { echo "tree not clean"; git status --short; exit 1; }
if [ -d $S/overlay/$n ]; then
  cp -R $S/overlay/$n/. . ; fs=($(git ls-files -o -m --exclude-standard))
  npx prettier --write $fs >/dev/null; git add $fs; git commit -q -m "Add spec and tests for task $n"
fi
d=$(ls docs/tasks/$n-*.md); t=($(grep -m1 '^\*\*Test:\*\*' $d | grep -oE 'src/[A-Za-z0-9_/.-]+\.test\.tsx?'))
cat > $P <<X
Task: do the task described in $d in this React + TypeScript + Vite project.

First read: AGENTS.md (project rules, follow them strictly), $d (the full specification, in Uzbek, follow every line), the test files $t, $2

Create exactly the files listed under "Yarat" and modify only the files listed under "O'zgartir". Reuse the existing components, utils and types.
$3
Do not touch any other file. Do not edit *.test.ts(x), package.json, tokens.css, global.css. Do not install packages. No code comments. No \`any\`, no @ts-ignore. Named exports. No undefined CSS classes. All visible texts in English. Do not run git commands that change state. Keep your reasoning short and write one file per step.

Done when all pass; run them yourself and fix the code until they do:
npm run build
npm run lint
npx vitest run $t
npx prettier --check src   (if it fails, run npx prettier --write on the files you created or changed, only those)
X
$S/run.sh t$n-a1 $P
$S/look.sh "$t"
