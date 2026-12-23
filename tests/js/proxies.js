// Proxy, Reflect, new.target, tagged templates, functions of texts, and writes that a sloppy program is not told of.
const log = [];
const h = new Proxy({}, { get(_, trap) { return (...a) => { log.push(trap); return Reflect[trap](...a); }; } });
const p = new Proxy({ a: 1, b: { c: 2 } }, h);
console.log(p.a, p.b.c, p.zz, 'a' in p, 'q' in p, delete p.a, p.a);
p.d = 5; Object.defineProperty(p, 'e', { value: 6, enumerable: false, configurable: true });
console.log(Object.keys(p), Object.getOwnPropertyNames(p), JSON.stringify(p), { ...p }, Object.getPrototypeOf(p) === Object.prototype);
for (const k in p) console.log(k);
console.log(Object.isExtensible(p), Object.isFrozen(Object.freeze(p)), p.hasOwnProperty('d'));
console.log(log.join(' '));
const neg = new Proxy([1, 2, 3], { get(t, k, r) { const i = typeof k === 'string' ? Number(k) : 0; return i < 0 ? t[t.length + i] : Reflect.get(t, k, r); } });
console.log(neg[-1], neg.length, neg.map(x => x * 2), Array.isArray(neg), [...neg], neg.slice(-2), JSON.stringify(neg), [0].concat(neg));
const f = new Proxy(function add(a, b) { return a + b; }, { apply(t, self, args) { return t(...args) * 10; }, construct(t, args, nt) { return { args, same: nt === f }; } });
console.log(f(1, 2), new f(3, 4), typeof f, f.call(null, 2, 3), f.name, f.length);
const plain = new Proxy(class K { constructor(x) { this.x = x; this.t = new.target === plain; } }, {});
console.log(new plain(4));
const child = Object.create(new Proxy({}, { get(t, k) { return k === 'magic' ? 'from proxy' : undefined; }, set(t, k, v, r) { log.push(k); return Reflect.set(t, k, v, r); }, has(t, k) { return k === 'has'; } }));
child.own = 1; console.log(child.magic, child.other, 'has' in child, 'no' in child, Object.keys(child));
const { proxy, revoke } = Proxy.revocable({ v: 1 }, {});
console.log(proxy.v); revoke();
try { proxy.v; } catch (e) { console.log(e.name, e.message); }
try { new Proxy(1, {}); } catch (e) { console.log(e.name, e.message); }
try { Proxy({}, {}); } catch (e) { console.log(e.name, e.message); }
(function () { 'use strict'; try { new Proxy({}, { set() { return false; } }).x = 1; } catch (e) { console.log(e.message); } })();

console.log(Reflect.ownKeys({ b: 1, 2: 1, a: 1, [Symbol('s')]: 1 }), Reflect.has([1], 0), Reflect.apply(Math.max, null, [1, 3, 2]));
class A { constructor() { this.by = new.target.name; } } class B extends A {}
console.log(Reflect.construct(A, [], B) instanceof B, Reflect.construct(A, [], B), new A(), new B());
console.log(Reflect.set({ get x() { return 1; } }, 'x', 2), Reflect.defineProperty(Object.freeze({}), 'x', { value: 1 }), Reflect.getOwnPropertyDescriptor({ q: 1 }, 'q'));
const o2 = { set v(x) { this.got = x; } }, rec = {}; Reflect.set(o2, 'v', 9, rec); console.log(rec, o2.got);
try { Reflect.construct(() => 1, []); } catch (e) { console.log(e.name, e.message); }

function F() { return [new.target === F, new.target === undefined, (() => new.target === F)()]; }
console.log(new F(), F(), new (class { constructor() { this.n = new.target !== undefined; } })());
function Old() { if (!new.target) return new Old(); this.ok = true; } console.log(Old(), new Old());

const tag = (s, ...v) => [s, s.raw, v, Object.isFrozen(s)];
console.log(tag`a${1}b\n${2}`, tag``, tag`${1}${2}`, String.raw`x\n${3}y`);
const same = []; for (let i = 0; i < 2; i++) same.push(((s) => s)`q${i}`); console.log(same[0] === same[1]);
const ob = { n: 3, t(s, x) { return this.n + s[0] + x; } }; console.log(ob.t`k${1}`, ob['t']`k${2}`, typeof tag`a`);

console.log(new Function('a', 'b', 'return a * b')(6, 7), Function('return this')() === globalThis, new Function('a,b', 'c', 'return [a,b,c]')(1, 2, 3), new Function().name);
try { new Function('return ]'); } catch (e) { console.log(e.name, e instanceof SyntaxError); }
console.log((0, eval)('1 + 2; 3 * 4'), (0, eval)('var q = 1; if (q) q'), eval(5), (0, eval)('({ a: 1 })'));

const fr = Object.freeze({ x: 1, l: [1] }); fr.x = 2; fr.y = 3; console.log(fr, delete fr.x);
const ro = Object.defineProperty({}, 'r', { value: 1 }); ro.r = 5; console.log(ro.r); 'abc'.foo = 1; 'abc'[0] = 'z'; (5).x = 1;
const fa = Object.freeze([1, 2]); fa[0] = 9; fa[5] = 1; console.log(fa, fa.length);
(function () {
  'use strict';
  for (const g of [() => { fr.x = 2; }, () => { fr.y = 3; }, () => { delete fr.x; }, () => { 'abc'.foo = 1; }, () => { fa[0] = 1; }, () => { fa.push(1); }, () => { ({ get a() { return 1; } }).a = 2; }, () => { undeclared = 1; }])
    try { g(); console.log('none'); } catch (e) { console.log(e.name, e.message); }
})();
slop = 4; console.log(slop, globalThis.slop);
console.log((0, eval)('var i = 0; while (i < 3) { i++; i * 2 }'), (0, eval)('if (false) 1'), (0, eval)('3; function g() { 9 } g()'), (0, eval)('5; { 6; } var z = 7'), (0, eval)('for (let k of [1, 2]) k + 1'), (0, eval)('try { 8 } finally { 9 }'));
