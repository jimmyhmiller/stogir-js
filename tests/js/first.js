console.log("hello", 1 + 2);
function fib(n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }
console.log(fib(20));
let a = [1, 2, 3].map(x => x * 2);
console.log(a, { x: 1, y: "two" });
class A { constructor(x) { this.x = x; } get double() { return this.x * 2; } static make() { return new A(4); } }
class B extends A { constructor() { super(5); this.y = 1; } sum() { return this.x + this.y; } }
console.log(new B().sum(), A.make().double, new B());
try { null.x } catch (e) { console.log(e.message, e instanceof TypeError); }
for (const [k, v] of Object.entries({ a: 1, b: 2 })) console.log(k, v);
let { p, ...rest } = { p: 1, q: 2, r: 3 }; console.log(p, rest);
