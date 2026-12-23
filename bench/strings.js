
function repeat(s, n) { let r = ""; for (let i = 0; i < n; i = i + 1) r = r + s; return r; }
let same = 0; let last = "";
for (let i = 0; i < 200000; i = i + 1) {
  let a = repeat("ab", 20); let b = repeat("ab", 19) + "ab";
  if (a === b) same = same + 1;
  if (a !== last) { last = a; same = same + 1000000; }
}
console.log(same);
