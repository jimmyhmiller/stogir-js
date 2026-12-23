const log = (...a) => console.log(...a); const wait = (ms, v) => new Promise(r => setTimeout(r, ms, v));
async function one() { log("one starts"); const x = await 5; log("one goes on", x); return x + 1; } one().then(v => log("one gave", v)); log("after one");
const two = async x => { try { await Promise.reject(new Error("no")); } catch (e) { log("caught", e.message, x); } finally { log("finally"); } return "two"; }; two(3).then(log);
(async () => { throw new TypeError("thrown"); })().catch(e => log(e.name, e.message));
Promise.resolve(1).then(v => { log("then", v); return v + 1; }).then(v => { throw v; }).catch(v => { log("catch", v); return "ok"; }).finally(() => { log("fin"); return 9; }).then(log);
setTimeout(() => log("timer 0"), 0); setTimeout((a, b) => log("timer 20", a, b), 20, "a", "b"); setTimeout(() => log("timer 10"), 10); const gone = setTimeout(() => log("never"), 5); clearTimeout(gone); queueMicrotask(() => log("micro"));
Promise.all([1, wait(5, "w"), Promise.resolve(3)]).then(v => log("all", v)); Promise.all([1, Promise.reject("x")]).catch(v => log("all failed", v)); Promise.allSettled([1, Promise.reject("r")]).then(v => log(v)); Promise.race([wait(30, "slow"), wait(3, "fast")]).then(v => log("race", v)); Promise.any([Promise.reject(1), wait(4, "any")]).then(v => log(v)); Promise.any([Promise.reject(1)]).catch(e => log(e.name, e.message, e.errors));
async function* numbers(k) { try { for (let i = 0; i < k; i++) { await wait(1); yield i; } return "r"; } finally { log("numbers closed"); } }
class Src { async *[Symbol.asyncIterator]() { yield 1; yield Promise.resolve(2); yield* numbers(2); } async m() { return this instanceof Src; } static async s(a, ...r) { return [a, r]; } async ["c" + 1]() { return arguments.length; } }
(async function main() {
  await wait(80);
  for await (const x of new Src()) log("src", x); for await (const x of [Promise.resolve("p"), "q"]) log(x); for await (const x of numbers(5)) { if (x == 1) break; }
  log(await new Src().m(), await Src.s(1, 2, 3), await new Src().c1(1, 2)); const g = numbers(1); const all = await Promise.all([g.next(), g.next(), g.next()]); log(all); const h = numbers(3); await h.next(); log(await h.return("early"), await h.next()); const k = numbers(3); try { await k.throw(new Error("t")); } catch (e) { log(e.message); }
  const thenable = { then(good) { log("then called"); good("from thenable"); } }; log(await thenable); let sum = 0; for (let i = 0; i < 2000; i++) sum += await i; log(sum); const ps = []; for (let i = 0; i < 300; i++) ps.push((async () => { await wait(1); return i; })()); log((await Promise.all(ps)).reduce((a, b) => a + b));
  const { promise, resolve } = Promise.withResolvers(); setTimeout(resolve, 1, "with"); log(await promise); async function rec(n) { return n ? 1 + await rec(n - 1) : 0; } log(await rec(100));
  await new Promise(r => { let n = 0; const iv = setInterval(() => { log("interval", ++n); if (n === 3) { clearInterval(iv); r(); } }, 2); });
})().then(() => log("main done"));
log(one, two, async function () { }, Promise.resolve(4), Promise.reject === Promise.reject, Object.prototype.toString.call(Promise.resolve()), numbers, one() instanceof Promise);
class P2 extends Promise { } const p2 = P2.resolve(1); log(p2 instanceof P2, p2.then(x => x) instanceof P2); const order = []; const pp = Promise.resolve(); pp.then(() => order.push(1)).then(() => order.push(3)); pp.then(() => order.push(2)).then(() => { order.push(4); log(order); });
new Promise((r, j) => { r(1); j(2); throw 3; }).then(v => log("first wins", v)); try { Promise(); } catch (e) { log(e.message); } try { new Promise(1); } catch (e) { log(e.message); }
