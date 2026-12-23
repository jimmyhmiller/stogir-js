#!/usr/bin/env python3
"""test262.py TEST262 [PART...] [--jobs N] [--way FLAG]...: runs the tests of the parts (under test/), as they are and as strict
programs, with build/js. Says which fail, by the first line of what each says, and how many of each part pass."""
import collections, os, re, subprocess, sys, tempfile
from concurrent.futures import ThreadPoolExecutor
args, parts, ways, jobs = sys.argv[1:], [], [], 4
root = args.pop(0)
while args:
    a = args.pop(0)
    if a == "--jobs": jobs = int(args.pop(0))
    elif a == "--way": ways.append(args.pop(0))
    else: parts.append(a)
parts = parts or ["language", "built-ins"]
here = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# What there is none of yet: said, and counted apart.
MISSING = {"Atomics", "SharedArrayBuffer", "dynamic-import", "tail-call-optimization", "decorators", "Temporal", "ShadowRealm", "WeakRef",
           "explicit-resource-management", "import-defer", "source-phase-imports", "import-attributes", "import.meta", "json-modules", "import-text", "import-bytes", "iterator-helpers",
           "iterator-sequencing", "joint-iteration", "resizable-arraybuffer", "arraybuffer-transfer", "immutable-arraybuffer", "Float16Array", "uint8array-base64", "regexp-v-flag",
           "regexp-match-indices", "regexp-modifiers", "regexp-duplicate-named-groups", "cross-realm", "IsHTMLDDA", "Intl", "Math.sumPrecise",
           "RegExp.escape", "error-stack-accessor", "await-dictionary", "nonextensible-applies-to-private", "canonical-tz", "legacy-regexp"}
harness = {}
def include(name):
    if name not in harness: harness[name] = open(os.path.join(root, "harness", name), encoding="utf-8").read()
    return harness[name]
tests = []
for part in parts:
    top = os.path.join(root, "test", part)
    for d, _, files in ([(os.path.dirname(top), [], [os.path.basename(top)])] if top.endswith(".js") else os.walk(top)):
        for f in sorted(files):
            if f.endswith(".js") and "_FIXTURE" not in f: tests.append(os.path.join(d, f))
# What an error of the tests' own says is on the line after.
def first(lines): return "nothing said" if not lines else lines[0] if not lines[0].endswith("{") or len(lines) < 2 else lines[0] + " " + lines[1].strip()
def run(path):
    text = open(path, encoding="utf-8", errors="surrogateescape").read()
    meta = (re.search(r"/\*---(.*?)---\*/", text, re.S) or [None, ""])[1]
    features = set(re.findall(r"[\w.-]+", (re.search(r"features:\s*\[(.*?)\]", meta, re.S) or [None, ""])[1]) or re.findall(r"^\s+- (\S+)", (re.search(r"features:\s*\n((?:\s+- .*\n?)*)", meta) or [None, ""])[1], re.M))
    flags = (re.search(r"flags:\s*\[(.*?)\]", meta) or [None, ""])[1]
    if "module" in flags or "CanBlock" in flags: return "skip", path, "module"
    if features & MISSING: return "skip", path, ",".join(sorted(features & MISSING))
    negative = re.search(r"negative:\s*\n\s+phase: (\w+)\s*\n\s+type: (\w+)", meta)
    includes = (re.search(r"includes:\s*\[(.*?)\]", meta, re.S) or [None, ""])[1].replace(",", " ").split()
    if "async" in flags: includes = ["doneprintHandle.js"] + includes
    whole = text if "raw" in flags else "\n".join([include("assert.js"), include("sta.js")] + [include(i) for i in includes] + [text])
    for strict in ([False] if "noStrict" in flags or "raw" in flags else [True] if "onlyStrict" in flags else [False, True]):
        with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", errors="surrogateescape", delete=False) as t:
            t.write(('"use strict";\n' if strict else "") + whole)
        try:
            r = subprocess.run([here + "/build/js"] + ways + [t.name], capture_output=True, timeout=20)
            said, code = (r.stdout + r.stderr).decode(errors="replace"), r.returncode
        except subprocess.TimeoutExpired: said, code = "TIMEOUT", -1
        os.unlink(t.name)
        said = re.sub(r"\S*/tmp\w+\.js:\d+", "FILE", said)
        lines = [l for l in said.split("\n") if l.strip() and not l.startswith(("Uncaught", "FILE", "    at"))]
        if negative: ok = code == 1 and negative[2] in said
        else: ok = code == 0 and ("async" not in flags or "Test262:AsyncTestComplete" in said)
        if not ok: return "fail", path, ("strict: " if strict else "") + ("" if code in (0, 1) else "code %d: " % code) + (first(lines) if not negative else "no " + negative[2])
    return "pass", path, ""
with ThreadPoolExecutor(jobs) as pool: results = list(pool.map(run, tests))
said, count = collections.Counter(), collections.defaultdict(collections.Counter)
for how, path, why in results:
    p = os.path.relpath(path, os.path.join(root, "test"))
    count["/".join(p.split("/")[:2])][how] += 1
    count["all"][how] += 1
    if how == "fail": print("fail %s  %s" % (p, why[:200])); said[re.sub(r"'[^']*'|\d+|«.*?»|\"[^\"]*\"", "…", why)[:90]] += 1
print("\nwhy:")
for why, n in said.most_common(60): print("%6d  %s" % (n, why))
print()
for part in sorted(count, key=lambda p: (p == "all", p)):
    c = count[part]; ran = c["pass"] + c["fail"]
    print("%-40s %5d of %5d (%.1f%%), %d not run" % (part, c["pass"], ran, 100 * c["pass"] / max(ran, 1), c["skip"]))
