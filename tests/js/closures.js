function counter() { let n = 0; return { up() { return ++n; }, down: () => --n, get n() { return n; } }; }
const c = counter(); c.up(); c.up(); c.down(); console.log(c.n, counter().n);
const fs = []; for (let i = 0; i < 3; i++) fs.push(() => i); console.log(fs.map(f => f()));
var gs = []; for (var j = 0; j < 3; j++) gs.push(() => j); console.log(gs.map(f => f()));
function outer() { return inner(); function inner() { return hoisted; } var hoisted = 1; }
console.log(outer(), typeof later, typeof undefinedThing); var later = 5;
try { tdz; let tdz = 1; } catch (e) { console.log(e.name, e.message); }
try { const k = 1; k = 2; } catch (e) { console.log(e.name, e.message); }
const fact = function f(n) { return n ? n * f(n - 1) : 1; }; console.log(fact(10), fact.name, (() => {}).name, (function () {}).name);
function va() { return arguments.length + ":" + Array.prototype.slice.call(arguments).join("|"); }
console.log(va(), va(1), va(1, 2, 3));
function r(a, ...more) { return [a, more]; } console.log(r(), r(1), r(1, 2, 3));
function d(a, b = a + 1, { c = 3, e: [f] = [9] } = {}) { return [a, b, c, f]; }
console.log(d(1), d(1, 5), d(1, undefined, { c: 7, e: [8] }), d.length);
console.log(Math.max(...[1, 5, 3], 4), va(...[1, 2], ...["x"]));
const bound = va.bind(null, 7, 8); console.log(bound(9), bound.name, bound.length);
console.log(va.call(1, 2, 3), va.apply(1, [4, 5]));
console.log((function () { return typeof this; }).call(5), (function () { return this === globalThis; }).call(undefined), (function () { 'use strict'; return this; }).call(1));
let s = 0; { let s = 1; { let s = 2; } s++; } console.log(s);
console.log(((a, b) => a + b)(1, 2), (a => ({ a }))(4), (() => { return; })());
var x1 = 1; var x1; console.log(x1);
console.log([..."héllo"].length, "a,b".split(","), eval.name);
// What a function is written as.
{ function f1(a, b = 2) { return a + b; } // after
  const g = (x) => x * 2, h = async  x  => { await x; }, o = { m(x) { return x; }, get p() { return 1; }, *g() {}, k: function () {} };
  class C extends Object { constructor() { super(); } /* in */ m() {} } /* out */
  const D = class { x = 1; };
  for (const f of [f1, g, h, o.m, o.k, o.g, C, D, C.prototype.m, Object.getOwnPropertyDescriptor(o, 'p').get]) console.log(String(f));
  console.log(String(Math.max), /native code/.test(Function.prototype.toString.call(f1)), String(new Function('a', 'return a')));
}
