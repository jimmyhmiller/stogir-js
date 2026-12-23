function* count(a, b = a + 3) { for (let i = a; i < b; i++) { const got = yield i; if (got) console.log("got", got); } return "end"; }
const g = count(1); console.log(g.next(), g.next("x"), g.next(), g.next(), g.next()); console.log([...count(0, 5)], Math.max(...count(2, 9)));
for (const x of count(5)) { console.log(x); if (x === 6) break; }
function* cleans() { try { yield 1; yield 2; } catch (e) { console.log("caught", e); yield "after"; } finally { console.log("finally"); } }
const c = cleans(); console.log(c.next(), c.throw("bad"), c.next(), c.next()); const d = cleans(); console.log(d.next(), d.return(7), d.next()); const e = cleans(); console.log(e.return(3), e.next()); const f = cleans(); try { f.throw(new Error("early")); } catch (x) { console.log(x.message); }
function* back() { try { yield 1; } finally { yield "still"; } } const b = back(); console.log(b.next(), b.return("r"), b.next(), b.next());
function* outer() { const r = yield* inner(); console.log("inner gave", r); yield* [10, 20]; yield* "ab"; return 5; } function* inner() { const x = yield "i1"; console.log("sent", x); try { yield "i2"; } finally { console.log("inner closes"); } return "done"; }
const o = outer(); console.log(o.next(), o.next("hi"), o.next(), o.next(), o.next(), o.next(), o.next()); const o2 = outer(); o2.next(); o2.next(); console.log(o2.return("stop"));
function* fib() { let [a, b] = [0, 1]; while (true) { yield a; [a, b] = [b, a + b]; } } const [p, q, ...none] = (function* () { yield 1; yield 2; yield 3; })(); console.log(p, q, none); let s = 0; for (const n of fib()) { if (n > 1000) break; s += n; } console.log(s);
class Tree { constructor(v, l, r) { this.v = v; this.l = l; this.r = r; } *[Symbol.iterator]() { if (this.l) yield* this.l; yield this.v; if (this.r) yield* this.r; } static *made() { yield new this(1); } get size() { return [...this].length; } }
const t = new Tree(4, new Tree(2, new Tree(1), new Tree(3)), new Tree(6, new Tree(5), new Tree(7))); console.log([...t], t.size, [...Tree.made()]);
const ob = { *all() { yield* Object.keys(this); }, x: 1, *["com" + 1]() { yield arguments.length; } }; console.log([...ob.all()], [...ob.com1(1, 2)], ob);
console.log(count, count.name, count.length, (function* () { }), Object.prototype.toString.call(g), g[Symbol.iterator]() === g, g instanceof count, g, Object.getPrototypeOf(count)[Symbol.toStringTag]);
try { new count(); } catch (x) { console.log(x.message); } function* self() { it.next(); yield 1; } const it = self(); try { it.next(); } catch (x) { console.log(x.name, x.message); }
let m = 0; for (let i = 0; i < 3000; i++) { for (const x of count(i, i + 5)) m += x; } console.log(m); const many = []; for (let i = 0; i < 500; i++) { const y = count(i, i + 3); y.next(); many.push(y); } console.log(many.reduce((a, y) => a + y.next().value, 0));
function* deep(n) { if (n > 0) yield* deep(n - 1); yield n; } console.log([...deep(40)].length); try { (function* r() { yield* r(); })().next(); } catch (x) { console.log(x.name); }
function* args() { yield* arguments; } console.log([...args(1, 2, 3)]); function* rest(a, ...r) { yield a; yield r; } console.log([...rest(1, 2, 3)]); const gens = [1, 2, 3].map(n => (function* () { yield n; yield n * n; })()); console.log(gens.map(g => [...g]));
