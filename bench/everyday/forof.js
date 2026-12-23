let a = []; for (let i = 0; i < 1000; i++) a.push(i); let t = 0; for (let r = 0; r < 15000; r++) for (const x of a) t += x; console.log(t);
