#!/bin/zsh
# every 10 s: hottest CPU core sensor above LIMIT twice in a row -> end our Qwen run, unload the model, wait PAUSE s; run.sh then continues the session
S=${QWEN_WORK:-$HOME/.cache/shop-co-qwen}
LIMIT=${LIMIT:-90}; PAUSE=${PAUSE:-600}; ROOT=${ROOT:-$S/run.sh}; LOG=${LOG:-$S/cool.log}; FLAG=${FLAG:-$S/cool.flag}; EVERY=${EVERY:-10}; LIFE=${LIFE:-43200}
temp() { $S/temp/smc | awk -F'\t' '$2 ~ /^T[pe]/ && $1>m {m=$1} END{printf "%d\n",m}'; }
kids() { local p; for p in $(pgrep -P $1); do echo $p; kids $p; done; }
ours() { local r; for r in $(pgrep -f "$ROOT"); do kids $r; done; }
say() { echo "$(date +%T) $1" >> $LOG; osascript -e "display notification \"$1\" with title \"Qwen\"" >/dev/null 2>&1; }
resume() { rm -f $FLAG; }
pause() {
  touch $FLAG; for p in $(ours); do kill -TERM $p 2>/dev/null; done
  say "$1: ${2:-$PAUSE} soniya tanaffus"
  for i in {1..12}; do ollama stop qwen4-code >/dev/null 2>&1; sleep 5; ollama ps | grep -q qwen4-code || break; done
  ollama ps | grep -q qwen4-code && echo "$(date +%T) model still loaded" >> $LOG || echo "$(date +%T) model unloaded, $(temp)C" >> $LOG
  sleep ${2:-$PAUSE}; say "CPU $(temp)C: ish davom etadi"; resume
}
trap 'resume; exit' INT TERM EXIT
[ -n "$FIRST" ] && pause "Sovutish" $FIRST
hot=0; peak=0; end=$(( $(date +%s) + LIFE ))
while [ $(date +%s) -lt $end ]; do
  t=$(temp)
  [ $t -gt $peak ] && { peak=$t; echo "$(date +%T) peak ${t}C" >> $LOG; }
  if [ $t -gt $LIMIT ]; then hot=$(( hot + 1 )); else hot=0; fi
  if [ $hot -ge 2 ]; then pause "CPU ${t}C"; hot=0; fi
  sleep $EVERY
done
