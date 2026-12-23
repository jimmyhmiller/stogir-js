#!/usr/bin/env python3
"""test262-parse.py TEST262 [PART...]: whether the grammar takes what it is to take. Says what it refuses of
tests that are programs. What only the meanings refuse is counted apart: programs that are to be syntax errors."""
import os, re, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
root = sys.argv[1]
parts = sys.argv[2:] or ["test/language"]
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
good, bad = [], []
for part in parts:
    for d, _, files in os.walk(os.path.join(root, part)):
        for f in files:
            if not f.endswith(".js") or "_FIXTURE" in f: continue
            path = os.path.join(d, f)
            text = open(path, encoding="utf-8", errors="surrogateescape").read()
            meta = re.search(r"/\*---(.*?)---\*/", text, re.S)
            meta = meta.group(1) if meta else ""
            if re.search(r"flags:.*module", meta) or re.search(r"features:.*(decorators|source-phase|import-|explicit-resource|regexp-)", meta): continue
            (bad if re.search(r"phase:\s*parse", meta) else good).append(path)
def run(paths):
    r = subprocess.run([here + "/build/parse"] + paths, capture_output=True)
    if r.returncode not in (0, 1):
        if len(paths) == 1: return ["no %s 0 CRASH %s" % (paths[0], r.stderr.decode(errors="replace").strip().split("\n")[0])]
        return [x for p in paths for x in run([p])]
    return r.stdout.decode(errors="replace").splitlines()
def all_of(paths):
    chunks = [paths[i:i + 100] for i in range(0, len(paths), 100)]
    with ThreadPoolExecutor(2) as pool: return [l for ls in pool.map(run, chunks) for l in ls if l[:3] in ("ok ", "no ")]
g, b = all_of(good), all_of(bad)
for l in g:
    if l.startswith("no "): print(l)
print("%d of %d programs taken; %d of %d that are errors refused" % (sum(l.startswith("ok ") for l in g), len(good), sum(l.startswith("no ") for l in b), len(bad)))
