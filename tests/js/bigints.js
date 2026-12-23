const a = 123456789012345678901234567890n, b = -987654321098765432109876543210n;
console.log(a + b, a - b, a * b, b / a, b % a, a / b, a % b, -a, (-b) / 7n, (-b) % 7n);
console.log(2n ** 200n, (-3n) ** 5n, 0n ** 0n, 1n << 100n, a >> 5n, b >> 5n, -1n >> 1000n, 5n << -1n, b >> 200n);
console.log(a & b, a | b, a ^ b, ~a, ~b, 5n & -2n, -5n | 3n, -5n ^ -3n);
console.log(a.toString(16), b.toString(2).length, (255n).toString(36), 0xffn, 0b101n, 0o17n, 1_000n, String(a), `${b}`, a + 'x', 5n.toLocaleString(), a.toLocaleString());
console.log(typeof 1n, 1n == 1, 1n === 1, 1n === 1n, 2n > 1, 2n > '1', 1 < 2n, 2n == '2', 0n ? 't' : 'f', !0n, 1n < 1.5, 1.5 < 2n, NaN < 1n, 1n < Infinity, 10n ** 400n > 1e308);
console.log(BigInt(2 ** 80), BigInt('  42 '), BigInt('0xff'), BigInt(true), BigInt(''), Number(2n ** 80n + 1n), Number(9007199254740993n), Number(9007199254740995n), Number(-(2n ** 1024n)), Number(12n), parseInt('12n'));
console.log(BigInt.asUintN(64, -1n), BigInt.asIntN(64, 2n ** 63n), BigInt.asIntN(8, 200n), BigInt.asUintN(8, 257n), BigInt.asIntN(8, 100n), BigInt.asIntN(0, 5n), BigInt.asUintN(56, -5n));
let i = 5n; i++; ++i; i--; i += 10n; i *= 2n; console.log(i, i++, i, -i, [i, { v: i }], Object(3n), Object(3n) + 1n);
for (const f of [() => 1n + 1, () => +1n, () => 1n >>> 0n, () => 1n / 0n, () => BigInt(1.5), () => BigInt('x'), () => 2n ** -1n, () => JSON.stringify({ a: 1n }), () => Math.max(1n), () => BigInt(undefined), () => new BigInt(1), () => BigInt(Symbol())]) try { console.log(f()); } catch (e) { console.log(e.name, e.message); }
let f = 1n; for (let k = 1n; k <= 60n; k++) f *= k; console.log(f, f / (2n ** 100n), f % (10n ** 20n + 39n));
let x = 1n, y = 1n; for (let k = 0; k < 300; k++) [x, y] = [y, x + y]; console.log(x);
console.log(new Map([[1n, 'a'], [a, 'b']]).get(123456789012345678901234567890n), new Set([1n, 1n, 1]).size, [3n, 1n, 2n].sort(), [1n, 2n].includes(2n), [1n].indexOf(1n), Object.prototype.toString.call(1n));
let bad = 0; for (let s = 1n, k = 0; k < 400; k++) { s = (s * 6364136223846793005n + 1442695040888963407n) & ((1n << 300n) - 1n); const d = (s >> BigInt(k % 250)) % (1n << BigInt(20 + k % 150)) + 1n; const q = s / d, r = s % d; if (q * d + r !== s || r >= d || BigInt(s.toString()) !== s || BigInt('0x' + s.toString(16)) !== s || ((s << 77n) >> 77n) !== s) bad++; } console.log('bad', bad);
