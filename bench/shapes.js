
class Shape { constructor(k) { this.k = k; } area() { return 0; } twice() { return 2 * this.area(); } }
class Square extends Shape { area() { return this.k * this.k; } }
class Disc extends Shape { area() { return 3 * this.k * this.k; } }
class Box extends Square { constructor(k, h) { super(k); this.h = h; } area() { return super.area() * this.h; } }
class Line extends Shape { twice() { return this.k; } }
class Cell { constructor(shape, next) { this.shape = shape; this.next = next; } }
let all = null;
for (let i = 0; i < 300; i = i + 1) { all = new Cell(new Square(i), all); all = new Cell(new Disc(i), all); all = new Cell(new Box(i, 2), all); all = new Cell(new Line(i), all); }
let sum = 0;
for (let round = 0; round < 9000; round = round + 1)
  for (let at = all; at !== null; at = at.next) sum = sum + at.shape.twice() + at.shape.k;
console.log(sum);
