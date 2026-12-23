// The array functions that take a function, which the library has in JavaScript.
const t = (f) => { try { return f(); } catch (e) { return `${e.name}: ${e.message}`; } };
const holes = [1, , 3, , 5];
let seen = []; holes.forEach((v, i, a) => seen.push(v, i, a === holes)); console.log(seen);
console.log(holes.map((x) => x * 2), holes.filter(() => true), holes.some((x) => x === undefined), holes.every((x) => x));
console.log(holes.find((x) => x === undefined), holes.findIndex((x) => x === undefined), holes.findLast((x) => x > 1), holes.findLastIndex((x) => x > 9));
console.log(holes.reduce((a, b) => a + b), holes.reduceRight((a, b) => a + '-' + b), [].reduce((a, b) => a, 7));
console.log(t(() => [].reduce((a, b) => a)), t(() => [, ,].reduceRight((a, b) => a)), t(() => [1].map(3)), t(() => [1].forEach()));
console.log([1, 2].flatMap((x) => [x, [x]]), [3, 1, 2].toSorted(), holes.toSorted((a, b) => b - a));
// Changed while it is gone through.
const grows = [1, 2, 3]; seen = []; grows.forEach((x) => { seen.push(x); if (grows.length < 9) grows.push(x * 10); }); console.log(seen, grows.length);
const shrinks = [1, 2, 3, 4]; seen = []; shrinks.forEach((x) => { seen.push(x); shrinks.pop(); }); console.log(seen);
// What it is called on.
console.log([1].map(function () { return this.k; }, { k: 5 }), [1].map(function () { 'use strict'; return this; }), [1].map(function () { return typeof this; }, 3));
console.log(Array.prototype.map.call('abc', (c) => c + c), Array.prototype.filter.call({ length: 3, 0: 'a', 2: 'c' }, () => true));
class Mine extends Array {} const m = Mine.from([3, 1, 2]);
console.log(m.map((x) => x) instanceof Mine, m.filter((x) => x > 1), m.toSorted() instanceof Mine);
// Sorting keeps the order of equals, and puts what is undefined last, and holes after that.
const people = Array.from({ length: 200 }, (_, i) => ({ i, k: (i * 7919) % 10 })).sort((a, b) => a.k - b.k);
console.log(people.every((p, i) => i === 0 || people[i - 1].k < p.k || (people[i - 1].k === p.k && people[i - 1].i < p.i)));
console.log([3, undefined, 1, , 2].sort(), [10, 9, 1].sort(), ['b', 'a', 'C'].sort(), [3, 1, 2].sort((a, b) => b - a), t(() => [1, 2].sort(4)));
console.log(t(() => [3, 2, 1].sort(() => { throw new RangeError('stop'); })));
console.log([1].map.name, [1].map.length, [].reduce.length, [].sort.length, String([].forEach), 'prototype' in [].map, t(() => { const map = [].map; new map(); }));
// Often enough to be compiled, with functions of several kinds.
let sum = 0; for (let i = 0; i < 3000; i++) { sum += [i, i + 1, i + 2].map((x) => x * 2).filter((x) => x % 3 === 0).reduce((a, b) => a + b, 0); } console.log(sum);
console.log(new Error().message === '', new Error().stack.split('\n')[0], new TypeError(undefined).hasOwnProperty('message'));
// What functions made in compiled code have of their own.
function maker(P) { class D extends P {} function f(a, b) {} return [f, D, (x) => x, function* g() {}]; }
for (let i = 0; i < 5; i++) console.log(i, maker(Object).map((f) => [f.name, f.length, typeof f.prototype, Object.getOwnPropertyNames(f).length]));
console.log(m.map((x) => x).constructor.name, m.slice(1).constructor.name, m.concat([4]).constructor.name, m.splice(0, 1).constructor.name, Mine[Symbol.species] === Mine, Object.getOwnPropertySymbols(Array));
