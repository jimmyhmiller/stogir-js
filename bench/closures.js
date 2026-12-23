
function counter(step) { let n = 0; function next() { n = n + step; return n; } return next; }
function compose(f, g) { function both(x) { return f(g(x)); } return both; }
function add(k) { function it(x) { return x + k; } return it; }
function half(x) { return x / 2; }
let one = counter(1); let three = counter(3);
let f = compose(add(1), compose(half, add(2)));
let sum = 0;
for (let i = 0; i < 6000000; i = i + 1) { sum = sum + f(one()) - three() / 6; }
console.log(sum);
let made = 0;
for (let i = 0; i < 1200000; i = i + 1) { let c = counter(i); c(); made = made + c(); }
console.log(made);
