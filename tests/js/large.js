// Arrays just larger than what goes among small things in the old space (2048 items and their header), which stay while small things come and go.
const kept = [];
const small = [];
let sum = 0;
for (let round = 0; round < 60; round++) {
  // What is made as a function is compiled stays where it is, and leaves lines of the old space open.
  const f = new Function('return { round: ' + round + ' }');
  const a = new Array(2048 + round);
  if (f().round !== round) throw new Error('wrong');
  for (let i = 0; i < a.length; i++) a[i] = { round, i };
  kept.push(a);
  for (let i = 0; i < 20000; i++) { const o = { at: i, next: [round, i] }; if (i % 50 === 0) small.push(o); sum += o.next[1] & 7; }
}
let wrong = 0;
kept.forEach((a, round) => a.forEach((o, i) => { if (o.round !== round || o.i !== i) wrong++; }));
small.forEach((o, n) => { if (o.at !== (n % 400) * 50 || o.next[1] !== o.at) wrong++; });
for (const a of kept) for (let i = 0; i < a.length; i += 7) a[i] = { round: -1, i };
kept.forEach((a) => a.forEach((o, i) => { if (o.i !== i || (o.round === -1) !== (i % 7 === 0)) wrong++; }));
console.log(kept.length, small.length, sum, wrong);
