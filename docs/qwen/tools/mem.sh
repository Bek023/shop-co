#!/bin/zsh
# prints used memory percent the way Activity Monitor counts it: app + wired + compressed
vm_stat | awk -v t=$(sysctl -n hw.memsize) '/page size/{p=$8} /Pages wired/{w=$NF} /occupied by/{c=$NF} /Anonymous/{a=$NF} /purgeable/{g=$NF} END{printf "%d\n",(w+c+a-g)*p*100/t}'
