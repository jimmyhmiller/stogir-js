let a = []; for (let i = 0; i < 1000; i++) a.push(i); let t = 0; for (let r = 0; r < 4000; r++) t += a.map(x => x * 2).filter(x => x % 3 === 0).reduce((p, x) => p + x, 0); console.log(t);
