// node tools/unicode.mjs libunicode-table.h: writes js/unicode.txt, which characters each `\p{…}` of a regular
// expression is. The names are those QuickJS lists; what is of each is asked of the Node this runs in.
//
// Each property: how long its names are and how long its characters are, a number each, the names, and the
// characters. The names are each `K:Name;`, where K is g (a general category), s (a script), x (a script, or used
// with it) or b (yes or no). The characters are where it goes from no to yes and back, each as how much further
// than the last. A number is 5 bits to a letter from `0` on, the low ones first, with 32 more where others follow.
import fs from 'node:fs';
const source = fs.readFileSync(process.argv[2], 'utf8');
const names = (table) => {
  const at = source.indexOf(`unicode_${table}_name_table[]`);
  if (at < 0) throw new Error(`there is no table of ${table}`);
  return [...source.slice(at, source.indexOf(';', at)).matchAll(/"([^"]*?)(?:\\0)?"/g)].map((m) => m[1].split(',').filter(Boolean)).filter((n) => n.length);
};
const number = (n, to) => { while (n > 31) { to.push(48 + 32 + (n & 31)); n >>= 5; } to.push(48 + n); };
const out = [];
let left = 0;
const add = (kind, all, pattern) => {
  let of;
  try { of = new RegExp(`^\\p{${pattern}}$`, 'u'); } catch { left++; return null; }
  const bytes = [];
  let was = false, last = 0;
  for (let c = 0; c <= 0x110000; c++) {
    const is = c < 0x110000 && of.test(String.fromCodePoint(c));
    if (is === was) continue;
    number(c - last, bytes); last = c; was = is;
  }
  return { names: all.map((n) => `${kind}:${n};`).join(''), bytes };
};
const put = (r) => {
  if (!r) return;
  const same = out.find((o) => o.bytes.length === r.bytes.length && o.bytes.every((b, i) => b === r.bytes[i]));
  if (same) same.names += r.names; else out.push(r);
};
for (const n of names('gc')) put(add('g', n, `gc=${n[0]}`));
for (const n of names('script')) { put(add('s', n, `sc=${n[0]}`)); put(add('x', n, `scx=${n[0]}`)); }
for (const n of names('prop')) put(add('b', n, n[0]));
const all = [];
for (const r of out) {
  number(r.names.length, all); number(r.bytes.length, all); all.push(...Buffer.from(r.names), ...r.bytes);
}
fs.writeFileSync(new URL('../js/unicode.txt', import.meta.url), Buffer.from(all));
console.log(`${out.length} properties of Unicode ${process.versions.unicode}, ${all.length} bytes; ${left} names that Node has not`);
