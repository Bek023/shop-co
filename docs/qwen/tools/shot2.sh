#!/bin/zsh
# shot2.sh <name> [js] [height]: last UiPage section only, at 1440 (cropped) and 390
S=${QWEN_WORK:-$HOME/.cache/shop-co-qwen}; cd ~/shop-co; H=${3:-420}
rm -rf $S/ds; cp -R dist $S/ds
S=$S JS="$2" python3 -I - <<'P'
import os
p=os.environ['S']+'/ds/index.html'; h=open(p).read()
h=h.replace('</body>','<style>main>section:not(:last-of-type),main>h1{display:none!important}</style><script>setTimeout(()=>{'+os.environ['JS']+'},600)</script></body>'); open(p,'w').write(h)
P
node node_modules/vite/bin/vite.js preview --outDir $S/ds --port 4179 --strictPort > $S/preview.log 2>&1 & V=$!
for i in {1..20}; do curl -sf localhost:4179/ui >/dev/null && break; sleep 0.3; done
echo "<body style='margin:0'><iframe src='http://localhost:4179/ui' style='border:0;width:390px;height:${H}px'></iframe>" > $S/ds/m.html
C="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
for v in "1024 http://localhost:4179/ui" "390 http://localhost:4179/m.html"; do
  w=${v%% *}; u=${v#* }; ww=$(( w < 500 ? 500 : w ))
  "$C" --headless=new --user-data-dir=$S/chrome-$w --no-first-run --hide-scrollbars --window-size=$ww,$H --virtual-time-budget=4000 --screenshot=$S/$1-$w.png $u >/dev/null 2>&1 & P=$!
  for i in {1..40}; do kill -0 $P 2>/dev/null || break; sleep 0.5; done; kill $P 2>/dev/null
done
kill $V
