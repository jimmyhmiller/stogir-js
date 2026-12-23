let t = 0; for (let r = 0; r < 600; r++) { let a = []; for (let i = 0; i < 20000; i++) a.push(i * 2); for (let i = 0; i < a.length; i++) t += a[i]; while (a.length > 10) a.pop(); } console.log(t);
