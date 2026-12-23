let out = [];
for (let i = 0; i < 10; i++) { if (i == 2) continue; if (i == 5) break; out.push(i); } console.log(out.join());
outer: for (let i = 0; i < 3; i++) { for (let j = 0; j < 3; j++) { if (j == 1) continue outer; if (i == 2) break outer; console.log(i, j); } }
let i = 0; do { i++; } while (i < 5); console.log(i); while (true) { if (--i < 0) break; } console.log(i);
function sw(x) { switch (x) { case 1: return "one"; case 2: case 3: x = "two-three"; break; default: x = "other"; case 9: x += "!"; } return x; }
console.log(sw(1), sw(2), sw(3), sw(4), sw(9));
switch (3) { default: console.log("d"); case 4: console.log("4"); break; case 5: console.log("5"); }
function t(x) { try { if (x) throw new Error("boom"); return "ok"; } catch (e) { return "caught " + e.message; } finally { console.log("finally", x); } }
console.log(t(0), t(1));
function f2() { for (const a of [1, 2, 3]) { try { if (a == 2) return a; } finally { console.log("f", a); } } }
console.log(f2());
function f3() { try { return 1; } finally { return 2; } } console.log(f3());
function f4() { l: try { return 1; } finally { break l; } return 3; } console.log(f4());
try { try { throw 1; } finally { console.log("in"); } } catch (e) { console.log("out", e); }
for (const k in { a: 1, b: 2, 3: 1 }) console.log(k); for (const k in [7, 8]) console.log(k, typeof k);
for (const c of "añ😀") console.log(c, c.length);
for (const [k, v] of new Map([[1, 2], ["a", { b: 1 }]])) console.log(k, v);
const it = { from: 1, to: 3, [Symbol.iterator]() { let c = this.from, t = this.to; return { next: () => c <= t ? { value: c++, done: false } : { value: undefined, done: true }, return() { console.log("closed"); return {}; } }; } };
console.log([...it]); for (const x of it) { if (x == 2) break; } const [q, w] = it; console.log(q, w);
var z; z ??= 5; z ||= 6; z &&= 7; console.log(z, null ?? "d", 0 ?? "d", 0 || "e", 1 && "f");
const o = { a: { b: [1, 2, { c: () => 42 }] } }; console.log(o?.a?.b?.[2]?.c?.(), o.x?.y.z.w, o.a.zz?.(1), o?.["a"].b.length);
console.log(1, 2 ** 10, -(2 ** 2), 7 % 3, -7 % 3, 5 / 2, 1 / 0, -1 / 0, 0 / 0);
if (1) ; else console.log("no"); a: { console.log("in a"); break a; }
