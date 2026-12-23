// `\p{…}` in regular expressions.
const all = (r, t) => [...t.matchAll(r)].map((m) => m[0]).join('|');
const text = 'Añb1٣ Ωж中か😀!«—$€+ ǅ_\u0301\u200d';
for (const p of ['L', 'Lu', 'Letter', 'gc=Ll', 'General_Category=Nd', 'N', 'P', 'S', 'Sc', 'Z', 'M', 'LC', 'Script=Greek', 'sc=Cyrl', 'scx=Hira', 'Script_Extensions=Han',
  'Alphabetic', 'Emoji', 'Emoji_Presentation', 'ASCII', 'Any', 'Assigned', 'ID_Start', 'White_Space', 'Uppercase'])
  console.log(p, all(new RegExp(`\\p{${p}}`, 'gu'), text), '/', all(new RegExp(`\\P{${p}}+`, 'gu'), text), '/', all(new RegExp(`[^\\p{${p}}a-c]`, 'gu'), text));
console.log(all(/[\p{L}\p{N}_-]+/gu, 'foo-bar_1 été über 日本語 x'), all(/[\P{L}]/gu, 'a1b2'));
console.log('\u{1F468}\u200D\u{1F469}'.match(/\p{Extended_Pictographic}/gu).length, /^\p{RI}{2}$/u.test('🇫🇷'), /\p{Lu}/iu.test('a'), /\p{L}/.test('p{L}'));
for (const bad of ['\\p{Nope}', '\\p{Script}', '\\p', '\\p{sc=Nope}', '[\\p{L]', '\\p{gc=Greek}', '\\p{lu}']) { try { new RegExp(bad, 'u'); console.log('none', bad); } catch (e) { console.log(e.name, e.message); } }
let n = 0; for (let c = 0; c < 0x11000; c += 3) { const s = String.fromCodePoint(c); if (/\p{L}/u.test(s)) n++; if (/[\p{Lo}\p{Nd}\p{P}]/u.test(s)) n += 100; if (/\p{Lowercase}/u.test(s)) n += 1e6; } console.log(n);
