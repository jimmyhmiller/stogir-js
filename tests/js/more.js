const show = (...a) => console.log(...a);
const fails = f => { try { show('no error', f()); } catch (e) { show(e.name + ': ' + e.message); } };
const A = new Set([1, 2, 3, 4]), B = new Set([3, 4, 5]);
show(A.union(B), A.intersection(B), A.difference(B), A.symmetricDifference(B), A.isSubsetOf(B), new Set([3]).isSubsetOf(B), A.isSupersetOf(new Set([1])), A.isDisjointFrom(new Set([9])));
show(A.union(new Map([[7, 'x']])), Object.groupBy([1, 2, 3, 4, 5], x => x % 2 ? 'odd' : 'even'), Map.groupBy([1, 2, 3], x => x > 1), [1, 2, 3, 4].toSpliced(1, 2, 'a', 'b', 'c'), [1, 2, 3].toSpliced(1));
fails(() => A.union([1])); fails(() => new Set().union({ size: NaN }));
function* from(n) { try { while (true) yield n++; } finally { show('left at', n); } }
show(from(1).map(x => x * x).filter(x => x % 2).drop(1).take(3).toArray(), from(1).take(3).flatMap(x => [x, -x]).toArray(), from(0).some(x => x > 5), from(0).find(x => x * x > 50), from(0).take(5).reduce((a, b) => a + b), from(0).take(4).every(x => x < 9), [1, 2].values().map((x, i) => [x, i]).toArray());
from(3).take(2).forEach((x, i) => show(x, i)); show(Iterator.from({ next() { return { done: this.n > 2, value: this.n++ }; }, n: 0 }).toArray(), Iterator.prototype.isPrototypeOf([][Symbol.iterator]()), new (class extends Iterator { })() instanceof Iterator);
fails(() => from(1).map(1)); fails(() => from(1).take(-1)); fails(() => new Iterator()); fails(() => [].values().reduce((a, b) => a)); fails(() => from(1).map(() => { throw new Error('inside'); }).next());
{ const it = from(1).map(x => x); it.next(); show(it.return(), it.next()); }
show(encodeURIComponent("a b&c/é€😀'()*"), encodeURI("http://x.y/a b?q=é&r=[1]#z"), decodeURIComponent('%C3%A9%20%F0%9F%98%80%2F'), decodeURI('%2F%20%C3%A9'), escape('a é€+/@'), unescape('%u20AC%E9%zz%2'), btoa('hello!'), btoa('a'), btoa(''), atob('aGVsbG8h'), atob(' YQ== '), btoa('\xff\xfe'));
fails(() => decodeURIComponent('%')); fails(() => decodeURIComponent('%C3%28')); fails(() => encodeURIComponent('\ud800'));
show('  x '.trimLeft() + '|', ' x '.trimRight() + '|', 'a\ud800b'.isWellFormed(), 'ab'.isWellFormed(), 'a\ud800b'.toWellFormed(), 'x'.link('a"b'), 'x'.sup());
show(Math.asinh(1), Math.acosh(2), Math.atanh(0.5).toFixed(12), Symbol.keyFor(Symbol.for('k')), Symbol.keyFor(Symbol('k')), Number.parseFloat === parseFloat, Number.parseInt === parseInt);
const circle = { a: [1, { b: new Date(0) }], m: new Map([[{ k: 1 }, new Set([1])]]), r: /x/gi, u: undefined, t: new Uint8Array([1, 2]) }; circle.self = circle;
const copy = structuredClone(circle); show(copy, copy !== circle, copy.self === copy, copy.a[1] !== circle.a[1], structuredClone([1, , 3]), structuredClone(new RangeError('bad')).message);
const o = {}; o.__defineGetter__('x', () => 5); o.__defineSetter__('y', function (v) { this.z = v; }); o.y = 3; show(o.x, o.z, typeof o.__lookupGetter__('x'), o.__lookupGetter__('y'), o.__lookupSetter__('nope'));
show(new WeakRef(o).deref() === o, typeof new FinalizationRegistry(() => { }).register);
Promise.try((a, b) => a + b, 1, 2).then(v => show('try', v)); Promise.try(() => { throw new Error('t'); }).catch(e => show('caught', e.message));
{ const m = new Map([[1, 'a']]); show(m.size, typeof console.error, typeof console.group); }
