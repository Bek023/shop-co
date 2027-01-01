#!/bin/zsh
# run.sh <label> <promptfile>: run Qwen through the OpenCode app's service, so the session is visible in the app.
# Waits while cool.flag exists; after a cooling pause or an output limit continues the same session (found by its title).
S=${QWEN_WORK:-$HOME/.cache/shop-co-qwen}; OC=$S/ocapp.sh
cd ~/shop-co || exit 1
n=${${1#t}%%-*}; f=(docs/tasks/$n-*.md(N)); T="${${f[1]:t:r}:-$1} (${1#*-}) $(date +%H:%M:%S)"
sid() { $OC session list 2>/dev/null | grep -F "$T" | head -1 | grep -oE 'ses_[A-Za-z0-9]+'; }
last() { $OC session export $1 2>/dev/null | python3 -I -c 'import json,sys
t=sys.stdin.read(); m=json.loads(t[t.index("{"):])["messages"]; print(next((x["finish"] for x in reversed(m) if x.get("finish")),""))' 2>/dev/null; }
PAUSE="You were interrupted by a pause. Continue the same task from where you stopped: check which files already exist, finish the rest, then run the checks."
LEN="Your last answer hit the output limit before you finished. Keep your reasoning short. Write the files now, one file per step, then run the checks and fix what fails."
long=0; total=0; id=""; : > $S/$1.log
while true; do
  while [ -f $S/cool.flag ]; do sleep 5; done
  s=$(date +%s)
  if [ -n "$id" ]; then $OC run -s $id -m ollama/qwen4-code "$MSG" >> $S/$1.log 2>&1 < /dev/null
  else $OC run -m ollama/qwen4-code --title "$T" "$(cat $2)" >> $S/$1.log 2>&1 < /dev/null; fi
  r=$?; total=$(( total + $(date +%s) - s )); id=$(sid)
  if [ -f $S/cool.flag ]; then MSG=$PAUSE; echo "--- cooling pause ---" >> $S/$1.log; continue; fi
  if [ -n "$id" ] && [ "$(last $id)" = length ] && [ $long -lt 3 ]; then long=$(( long + 1 )); MSG=$LEN; echo "--- output limit, continued ($long) ---" >> $S/$1.log; continue; fi
  break
done
ollama stop qwen4-code >/dev/null 2>&1
echo "$1 exit=$r seconds=$total limit_hits=$long session=$id" | tee -a $S/times.txt
