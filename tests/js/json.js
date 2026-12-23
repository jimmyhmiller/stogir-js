const o = { a: 1, b: [1, "x", null, undefined, () => 1, { c: true }], d: undefined, e: "q\"\\\n\u0001é😀", f: NaN, g: { toJSON(k) { return "J" + k; } }, 5: 1.5, h: new String("s"), i: {}, j: [] };
console.log(JSON.stringify(o)); console.log(JSON.stringify(o, null, 2)); console.log(JSON.stringify(o, ["a", "b", "c"], "--"), JSON.stringify(o, (k, v) => typeof v === "number" ? v + 1 : v));
console.log(JSON.stringify(undefined), JSON.stringify("x"), JSON.stringify([undefined]), JSON.stringify("\ud800"), JSON.stringify(new Map()));
console.log(JSON.parse('{"a":[1,2,{"b":null}],"c":"\\u0041\\n\\ud83d\\ude00","d":-1.5e3,"e":true, "7": 1}'), JSON.parse(" 5 "), JSON.parse('"x"'), JSON.parse('{"a":1,"b":{"c":2}}', function (k, v) { return typeof v == "number" ? v * 2 : v; }));
for (const t of ["", "{", "[1,]", "{a:1}", "01", "tru", "1 2", '"a', '"\\x"', "-", "1.", "nul", '["a" 1]']) { try { console.log(JSON.parse(t)); } catch (e) { console.log(e.name); } }
const c = {}; c.c = c; try { JSON.stringify(c); } catch (e) { console.log(e.name, e.message.split("\n")[0]); }
const big = []; for (let i = 0; i < 2000; i++) big.push({ id: i, name: "n" + i, tags: ["a", i % 3], deep: { v: i / 3 } }); const t = JSON.stringify(big); console.log(t.length, JSON.stringify(JSON.parse(t)) === t);
