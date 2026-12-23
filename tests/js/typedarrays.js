const show = (...a) => console.log(...a);
for (const T of [Uint8Array, Int8Array, Uint8ClampedArray, Uint16Array, Int16Array, Uint32Array, Int32Array, Float32Array, Float64Array]) {
  const a = new T(8); const vs = [1.5, -1.5, 300, -70000, 4294967297, NaN, 0.5, 2.5]; for (let i = 0; i < 9; i++) a[i] = vs[i]; show(a, a.length, a.byteLength, T.BYTES_PER_ELEMENT, a[8], a[-1], a['1.5'], 3 in a, 8 in a);
}
const buf = new ArrayBuffer(16), u8 = new Uint8Array(buf), f64 = new Float64Array(buf, 8, 1), i32 = new Int32Array(buf); f64[0] = Math.PI; i32[0] = -2; show(u8, buf, i32[3], u8.subarray(8).byteOffset);
const dv = new DataView(buf, 0); dv.setInt16(2, -300); dv.setFloat32(4, 1.25, true); dv.setBigInt64(8, -5n); show(dv.getInt16(2), dv.getInt16(2, true), dv.getUint16(2), dv.getFloat32(4, true), dv.getBigInt64(8), dv.getBigUint64(8), dv.getUint8(15), dv.getInt8(0), dv.getFloat64(8), dv);
const b64 = new BigInt64Array([1n, -1n, 2n ** 63n, 5n]), bu = new BigUint64Array(b64.buffer); show(b64, bu); try { b64[0] = 1; } catch (e) { show(e.name, e.message); }
const s = Int16Array.from([5, 3, -1, 9, 2]); show(s.sort(), s.toSorted((a, b) => b - a), s.map(x => x * 2), s.filter(x => x > 2), s.slice(1, 3), s.indexOf(9), s.includes(3), s.join('-'), s.reduce((a, b) => a + b), [...s], s.at(-1), s.reverse(), s.fill(7, 1, 3), s.with(0, 4), s.toReversed());
show(new Float64Array([3, NaN, -0, 0, -Infinity, 1]).sort(), Uint8Array.of(1, 2, 3), new Uint8Array(new Set([4, 5])), new Uint8Array({ length: 2, 0: 9 }), Object.prototype.toString.call(s), s instanceof Int16Array, ArrayBuffer.isView(s), ArrayBuffer.isView(buf));
const m = new Uint8Array(6); m.set([1, 2, 3]); m.set(m.subarray(0, 3), 1); m.set(new Float32Array([1.9]), 5); show(m, m.copyWithin(0, 3), Object.keys(m), JSON.stringify(m), String(m), buf.slice(2, 5)); m.extra = 1; show(m, [m], new Uint8Array(200), new ArrayBuffer(60));
class Sub extends Uint8Array { sum() { return this.reduce((a, b) => a + b, 0); } } const q = new Sub([1, 2, 3]); show(q, q.sum(), q.map(x => x + 1) instanceof Sub, q.slice(1).sum(), q.subarray(1));
for (const f of [() => new Uint16Array(buf, 1), () => new Uint8Array(-1), () => Uint8Array(1), () => new Float64Array(buf, 0, 9), () => dv.getInt32(14), () => new Uint8Array([1]).set([1, 2])]) try { show(f()); } catch (e) { show(e.name, e.message); }
for (const [i, v] of new Uint8Array([7, 8]).entries()) show(i, v); show(Object.getPrototypeOf(Uint8Array).name, Object.getPrototypeOf(Uint8Array.prototype) === Object.getPrototypeOf(Int8Array.prototype));
show(new TextEncoder().encode('aé€😀\ud800'), new TextDecoder().decode(new Uint8Array([97, 195, 169, 255, 226, 130, 240, 159, 152, 128])));
let t = 0; const w = new Float64Array(1000), z = new Uint8Array(1000), y = new Int32Array(1000); for (let r = 0; r < 200; r++) for (let i = 0; i < 1000; i++) { w[i] = w[i] + i * 0.5; z[i] = z[i] + i; y[i] = y[i] ^ (i << r % 20); t += w[i] + z[i] + y[i]; } show(t);
