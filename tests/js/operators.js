console.log(1 + "2", "3" * "4", true + 1, [] + [], [] + {}, 1 + null, 1 + undefined, "5" - 2, +"", +" 12 ", +"0x1f", +"1e3", +"abc");
console.log(1 < 2, "a" < "b", "10" < "9", 10 < "9", null >= 0, undefined == null, null == 0, "1" == 1, NaN == NaN, [1] == 1);
console.log(5 & 3, 5 | 3, 5 ^ 3, ~5, 1 << 31, 1 << 32, -1 >>> 0, -1 >> 1, 2 ** 32 | 0, 2 ** 53 & 255, 1e20 | 0, -5.9 | 0);
console.log(0.1 + 0.2, 1e21, 1e-7, 123456789012345680000, 1.5e300, -0, 0 === -0, Object.is(0, -0), 100, 1e5, 0.000001, 5e-324, 1.7976931348623157e308);
let a = 5; console.log(a++, ++a, a--, --a, -a, +a, !a, !!a); a += 2; a -= 1; a *= 3; a /= 2; a %= 5; a **= 2; console.log(a); a = 7; a <<= 2; a >>= 1; a >>>= 1; a |= 8; a &= 12; a ^= 5; console.log(a);
const o = { n: 1, get g() { return this.n; }, set g(v) { this.n = v * 2; } }; o.n++; ++o.n; o.n += 5; o.g = 4; console.log(o.n, o.g, o["n"]--, o.n, o); 
console.log("n" in o, "q" in o, delete o.n, "n" in o, o.n, Object.keys(o));
console.log([1, 2, 3].includes(2), typeof Symbol(), String(Symbol("x")), `a${1 + 1}b${"c"}${[1, 2]}`, `line
two`);
let x, y; [x, y] = [1, 2]; [x, y] = [y, x]; console.log(x, y); ({ x, y: [y] } = { x: 5, y: [6] }); console.log(x, y); [x = 3, ...y] = [undefined, 1, 2]; console.log(x, y);
const obj = {}; [obj.a, obj["b"]] = [1, 2]; ({ q: obj.c, ...obj.d } = { q: 1, r: 2 }); console.log(obj);
console.log((1, 2, 3), (a, 5)); console.log(0b101, 0o17, 0xff, 1_000, .5, 5., 1e3);
console.log("\x41\u0042\u{43}\n\t\\'", 'it\'s', "😀".length, "😀".charCodeAt(0), "😀".codePointAt(0), "\u{1F600}" === "\uD83D\uDE00");
console.log([] instanceof Array, {} instanceof Object, (() => 1) instanceof Function, null instanceof Object);
console.log({ toString() { return "S"; } } + "", { valueOf() { return 42; } } * 2, `${{ toString() { return "T"; } }}`, { [Symbol.toPrimitive](h) { return h; } } + "");
for (const e of ["null.a", 1]) {} for (const f of [() => null.foo, () => undefined.foo(), () => { let q = {}; q.zip(); }, () => zork, () => { zork2 = 1; zork3; }, () => new (class { #p; static t(o) { return o.#p; } }).constructor.t({}), () => { ({}).x.y; }, () => [...5], () => new 5, () => { "use strict"; Object.freeze([1]).push(2); }]) { try { console.log(f()); } catch (e) { console.log(e.name); } }
