
function steps(cr, ci, most) {
  let x = 0; let y = 0; let i = 0;
  while (i < most) {
    let xx = x * x; let yy = y * y;
    if (xx + yy > 4) return i;
    y = 2 * x * y + ci;
    x = xx - yy + cr;
    i = i + 1;
  }
  return most;
}
let total = 0;
for (let row = 0; row < 480; row = row + 1)
  for (let column = 0; column < 640; column = column + 1)
    total = total + steps(column / 640 * 3.5 - 2.5, row / 480 * 2 - 1, 200);
console.log(total);
