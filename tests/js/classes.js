class P { #secret = 1; static count = 0; name = "p"; constructor(n) { if (n) this.name = n; P.count++; } get secret() { return this.#secret; } set secret(v) { this.#secret = v; } #hid() { return "hid" + this.#secret; } hid() { return this.#hid(); } static #sp() { return "sp"; } static sp() { return P.#sp(); } has(o) { return #secret in o; } toString() { return `P(${this.name})`; } ["comp" + 1]() { return 1; } static { this.init = "done"; } }
class C extends P { extra = this.name + "x"; constructor(...a) { super(...a); this.z = 3; } toString() { return "C:" + super.toString(); } get secret() { return super.secret * 10; } }
class D extends C {} class E extends C { m() { return super.hid(); } }
const p = new P(), c = new C("cc"), d = new D("dd"); p.secret = 5; console.log(p.secret, c.secret, p.hid(), P.sp(), P.count, P.init, p.has(c), p.has({}), p.comp1());
console.log(`${p} ${c} ${d}`, c.extra, d.z, d instanceof P, d.constructor.name, new E("e").m(), C.name, C.length, P.length);
console.log(p, c, P, C, class {}, class extends P {});
class Err extends Error { constructor(m) { super(m); this.name = "Err"; this.code = 7; } } try { throw new Err("bad"); } catch (e) { console.log(e.message, e.name, e.code, e instanceof Err, e instanceof Error, String(e)); }
class Arr extends Array { last() { return this[this.length - 1]; } } const ar = new Arr(); ar.push(1, 2, 3); console.log(ar.last(), ar.length, ar, ar instanceof Arr);
class M2 extends Map { getOr(k, d) { return this.has(k) ? this.get(k) : d; } } console.log(new M2([[1, 2]]).getOr(1, 0), new M2().getOr(1, 0));
function Old(x) { this.x = x; } Old.prototype.get = function () { return this.x; }; Old.prototype.y = 1; console.log(new Old(3).get(), new Old(4), new Old(1).y, Old.prototype.constructor === Old);
function Ret() { return { r: 1 }; } console.log(new Ret()); try { P(); } catch (e) { console.log(e.name, e.message); }
const o = { __proto__: { inherited() { return "i"; } }, own() { return super.inherited() + "o"; } }; console.log(Object.getPrototypeOf({}) === Object.prototype);
try { new (class extends P { constructor() { } })(); } catch (e) { console.log(e.name); }
const anon = class { }; console.log(anon.name, (class Named { }).name); var acc = Object.getOwnPropertyDescriptor(P.prototype, "secret"); console.log(typeof acc.get, typeof acc.set, acc.enumerable);
console.log(Object.getOwnPropertyNames(P.prototype), Object.keys(new P()));
