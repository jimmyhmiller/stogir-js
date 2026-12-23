#!/bin/sh
# tests/ways.sh [JOBS]: every program of tests/js, in each of the eight ways there are to run it, against what Node says.
cd "$(dirname "$0")/.." || exit 1
mkdir -p out/node
one() {
  how=$2; [ "$how" = tiers ] && how=
  t=$(mktemp); timeout ${LIMIT:-60} ./build/js $how "$1" > "$t" 2>&1
  if cmp -s "$t" "out/node/$(basename "$1").txt"; then echo "ok $1 $2"; else echo "FAIL $1 $2: $(diff "$t" "out/node/$(basename "$1").txt" | head -3 | cut -c1-200 | tr '\n' ' ')"; fi
  rm "$t"
}
if [ "$1" = --one ]; then one "$2" "$3"; exit; fi
for f in tests/js/*.js; do node "$f" > "out/node/$(basename "$f").txt" 2>&1; done
for f in tests/js/*.js; do for w in tiers --bytecode --compiled --soon "--stress" "--bytecode --stress" "--compiled --stress" "--soon --stress"; do printf '%s\0%s\0' "$f" "$w"; done; done \
  | xargs -0 -n 2 -P "${1:-4}" sh -c './tests/ways.sh --one "$0" "$1"' > out/ways.txt
grep -v '^ok' out/ways.txt
echo "$(grep -c '^ok' out/ways.txt) of $(grep -c . out/ways.txt) as Node says"
! grep -q '^FAIL' out/ways.txt
