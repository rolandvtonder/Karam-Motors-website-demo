#!/bin/bash
# Screenshot the plate grid with headless Edge.
#   scripts/plates/shot.sh out.png WIDTH HEIGHT "s=0.35&g=100&i=slug/01,slug/02" [orig|out]
# orig (default) reads scripts/plates/originals; out reads public/stock (the edited photos).
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="$(cd "$HERE/../.." && pwd)"
if [ "$5" = "out" ]; then SRC="$ROOT/public/stock"; else SRC="$HERE/originals"; fi
B="file:///$(cygpath -m "$SRC")"
"/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" --headless=new --disable-gpu --hide-scrollbars \
  --allow-file-access-from-files --virtual-time-budget=4000 --window-size=$2,$3 \
  --screenshot="$(cygpath -w "$HERE/$1")" "file:///$(cygpath -m "$HERE/grid.html")?base=$B&$4" 2>/dev/null
