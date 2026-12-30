#!/bin/zsh
# every 10 s: at 83% or more ask Ollama to unload qwen4-code after its current request (clears its context cache)
S=${QWEN_WORK:-$HOME/.cache/shop-co-qwen}; last=0; peak=0; end=$(( $(date +%s) + 21600 ))
while [ $(date +%s) -lt $end ] && [ ! -f $S/guard.stop ]; do
  m=$($S/mem.sh); now=$(date +%s); [ $m -gt $peak ] && { peak=$m; echo "$(date +%T) peak $m%" >> $S/guard.log; }
  if [ $m -ge 83 ] && [ $(( now - last )) -ge 45 ]; then
    ollama stop qwen4-code >/dev/null 2>&1; last=$now; echo "$(date +%T) $m% -> unload asked" >> $S/guard.log
  fi
  sleep 10
done
