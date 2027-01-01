#!/bin/zsh
# step.sh <nn> <Component> <vitest args> <attempt> [js] [height]; prompt = $S/p<nn>-<attempt>.txt or template
S=${QWEN_WORK:-$HOME/.cache/shop-co-qwen}; cd ~/shop-co || exit 1
n=$1; c=$2; t=$3; a=$4; P=$S/p$n-$a.txt; d=$(ls docs/tasks/$n-*.md)
if [ ! -f $P ]; then
[ -z "$(git status --short)" ] || { echo "tree not clean"; git status --short; exit 1; }
cat > $P <<X
Task: create the $c component in this React + TypeScript + Vite project.

First read: AGENTS.md (project rules, follow them strictly), $d (the full specification, in Uzbek, follow every line), the test file named in it, src/components/ui/Button/Button.tsx and Button.module.css (the pattern to copy), src/styles/tokens.css (the only allowed colors, radii and font weights), src/styles/global.css, src/pages/UiPage/UiPage.tsx.

Create exactly the files listed under "Yarat". Modify src/pages/UiPage/UiPage.tsx only by adding a "$c" section as the LAST section, with the same section/row markup, showing the states listed in the specification. Keep the existing sections unchanged.

Do not touch any other file. Do not edit *.test.ts(x), package.json, tokens.css, global.css or existing components. Do not install packages. No code comments. No \`any\`, no @ts-ignore. Named export, props as an exported or local interface. No undefined CSS classes. All visible texts in English. Do not run git commands that change state.

Done when all pass; run them yourself and fix the code until they do:
npm run build
npm run lint
npx vitest run $t
npx prettier --check src   (if it fails, run npx prettier --write on the files you created or changed, only those)
X
fi
$S/run.sh t$n-a$a $P
echo "=== status"; git status --short -uall
echo "=== diff"; git diff
for f in $(git ls-files -o --exclude-standard); do echo "=== $f"; cat $f; echo; done
$S/check.sh "$t" | grep -E 'exit|Tests|rror|warn|FAIL|✗|×'
$S/shot2.sh s$n "$5" $6
