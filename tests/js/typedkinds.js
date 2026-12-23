// Every sort of typed array, read and written where the sort is the only one there and where all are.
const sorts = [Uint8Array, Int8Array, Uint8ClampedArray, Uint16Array, Int16Array, Uint32Array, Int32Array, Float32Array, Float64Array];
const values = [0, 1, -1, 1.5, 2.5, 127, 128, 255, 256, 65535, 65536, 2147483647, 2147483648, 4294967295, 4294967296, -2147483649, 1e10, 1e20, NaN, Infinity, -Infinity, -0, 0.1];
const one = sorts.map((A) => new Function('A', 'values', 'let last; for (let r = 0; r < 300; r++) { const a = new A(values.length); for (let i = 0; i < a.length; i++) a[i] = values[i]; last = a; let s = 0; for (let i = 0; i < a.length; i++) if (a[i] === a[i]) s += a[i]; a.sum = s; } return last;'));
one.forEach((f, k) => { const a = f(sorts[k], values); console.log(sorts[k].name, Array.from(a).join(' '), a.sum); });
const put = (a, i, v) => { a[i] = v; return a[i]; };
for (let r = 0; r < 40; r++) for (const A of sorts) { const a = new A(3); let s = ''; for (const v of values) s += put(a, 1, v) + ' '; if (r === 39) console.log(A.name, s, put(a, 3, 1), put(a, -1, 1), put(a, 0.5, 1)); }
for (const A of sorts) for (const [n, from, to] of [[13, 1, 12], [13, 0, 13], [40, 3, 38], [5, 2, 3], [5, 3, 3]]) { const a = new A(n); a.fill(7, from, to); console.log(A.name, a.join('')); }
console.log(new BigInt64Array(5).fill(-3n, 1, 4).join(), new BigUint64Array(3).fill(-1n).join(), new Uint8Array(new ArrayBuffer(20), 3, 9).fill(300).join());
