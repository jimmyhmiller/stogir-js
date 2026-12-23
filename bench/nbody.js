
function sqrt(x) {
  let r = x; if (r < 1) r = 1;
  for (let i = 0; i < 20; i = i + 1) { let n = (r + x / r) / 2; if (n === r) return r; r = n; }
  return r;
}
class Body {
  constructor(x, y, z, vx, vy, vz, mass, next) {
    this.x = x; this.y = y; this.z = z;
    this.vx = vx; this.vy = vy; this.vz = vz;
    this.mass = mass; this.next = next;
  }
}
let SOLAR = 39.47841760435743; let DAYS = 365.24;
let bodies = new Body(0, 0, 0, 0, 0, 0, SOLAR, null);
bodies = new Body(4.84143144246472090, -1.16032004402742839, -0.103622044471123109, 0.00166007664274403694 * DAYS, 0.00769901118419740425 * DAYS, -0.0000690460016972063023 * DAYS, 0.000954791938424326609 * SOLAR, bodies);
bodies = new Body(8.34336671824457987, 4.12479856412430479, -0.403523417114321381, -0.00276742510726411405 * DAYS, 0.00499852801234917238 * DAYS, 0.0000230417297573763929 * DAYS, 0.000285885980666130812 * SOLAR, bodies);
bodies = new Body(12.8943695621391310, -15.1111514016986312, -0.223307578892655734, 0.00296460137564761618 * DAYS, 0.00237847173959480950 * DAYS, -0.0000296589568540237556 * DAYS, 0.0000436624404335156298 * SOLAR, bodies);
bodies = new Body(15.3796971148509165, -25.9193146099879641, 0.179258772950371181, 0.00268067772490389322 * DAYS, 0.00162824170038242295 * DAYS, -0.0000951592254519715870 * DAYS, 0.0000515138902046611451 * SOLAR, bodies);
function advance(dt) {
  let a = bodies;
  while (a !== null) {
    let b = a.next;
    while (b !== null) {
      let dx = a.x - b.x; let dy = a.y - b.y; let dz = a.z - b.z;
      let d2 = dx * dx + dy * dy + dz * dz;
      let mag = dt / (d2 * sqrt(d2));
      a.vx = a.vx - dx * b.mass * mag; a.vy = a.vy - dy * b.mass * mag; a.vz = a.vz - dz * b.mass * mag;
      b.vx = b.vx + dx * a.mass * mag; b.vy = b.vy + dy * a.mass * mag; b.vz = b.vz + dz * a.mass * mag;
      b = b.next;
    }
    a = a.next;
  }
  a = bodies;
  while (a !== null) { a.x = a.x + dt * a.vx; a.y = a.y + dt * a.vy; a.z = a.z + dt * a.vz; a = a.next; }
}
for (let i = 0; i < 150000; i = i + 1) advance(0.01);
for (let b = bodies; b !== null; b = b.next) { console.log(b.x); console.log(b.y); }
