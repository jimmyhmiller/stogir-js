#!/bin/bash
# perf.sh FILE...: on Linux (each run RUNS times), builds what is here and says for each program which functions its time goes to.
set -e
export PATH=${COIL_BIN:-$HOME/coilpy-toolchain-20261216/bin}:$PATH
[ -n "$KEEP" ] && [ -x build/js ] || { mkdir -p build; coil build --release tools/js.coil -o build/js; }
for f in "$@"; do
  echo "== $f"; perf record -q -o build/perf.data sh -c 'for i in $(seq ${RUNS:-1}); do build/js $JS_FLAGS "$0"; done' "$f" > /dev/null
  perf report -i build/perf.data --comm js --stdio --percent-limit 0.8 2>/dev/null | grep -v '^#\|^$' | head -${LINES_EACH:-16}
  # Who calls the function named.
  [ -n "$CALLERS" ] && { perf record -q --call-graph fp -o build/perf2.data build/js $JS_FLAGS "$f" > /dev/null; perf report -i build/perf2.data --stdio --no-children -g caller,0.5,callee --symbol-filter="$CALLERS" 2>/dev/null | grep -v '^#\|^$' | head -60; }
done
