function mk(n) { let m = []; for (let i = 0; i < n; i++) { let r = []; for (let j = 0; j < n; j++) r.push(i * j % 7 + 0.5); m.push(r); } return m; }
function mul(a, b, n) { let c = []; for (let i = 0; i < n; i++) { let r = new Array(n).fill(0); for (let j = 0; j < n; j++) { let s = 0; for (let k = 0; k < n; k++) s += a[i][k] * b[k][j]; r[j] = s; } c.push(r); } return c; }
let a = mk(260), b = mk(260), c = mul(a, b, 260); c = mul(c, b, 260); console.log(c[3][4], c[100][109]);
