// Texts that are not ASCII, by their units, from any place to any other.
const parts = ['a', 'é', '漢', '😀', 'z', '🇫🇷', 'ß'];
let s = '', seed = 7;
const next = n => (seed = (seed * 1103515245 + 12345) % 2147483648) % n;
for (let i = 0; i < 400; i++) s += parts[next(parts.length)];
const units = []; for (let i = 0; i < s.length; i++) units.push(s.charCodeAt(i));
let wrong = 0, sum = 0;
for (let k = 0; k < 4000; k++) {
  const i = k % 3 ? next(s.length) : Math.max(0, Math.min(s.length - 1, (k * 7) % s.length + next(9) - 4)), j = Math.min(s.length, i + next(12));
  if (s.charCodeAt(i) !== units[i] || s[i].charCodeAt(0) !== units[i]) wrong++;
  const t = s.slice(i, j); for (let x = 0; x < t.length; x++) if (t.charCodeAt(x) !== units[i + x]) wrong++;
  sum = (sum * 31 + s.codePointAt(i) + s.indexOf('漢', i) + s.lastIndexOf('ß', i) + t.length) % 1000003;
  const m = /[漢😀]/ug; m.lastIndex = i; const f = m.exec(s); if (f) sum = (sum + f.index + m.lastIndex) % 1000003;
}
console.log(s.length, wrong, sum, [...s].length, s.split('').length);
for (let i = s.length - 1; i >= 0; i--) if (s.charCodeAt(i) !== units[i]) wrong++;
console.log(wrong, s.replace(/😀/g, (x, at) => at % 10).length, s.search('🇫🇷'));
const d = /(?<first>漢)(b)?(\d+)/dg.exec('😀a漢12 漢b3'); console.log(d.indices, d.indices.groups.first, /a/d.hasIndices, /a/.hasIndices, /a/d.flags, /a/.exec('a').indices);
