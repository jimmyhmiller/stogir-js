let t = 0; for (let i = 0; i < 12000000; i++) { t += Math.floor(i / 3) + Math.max(i, 7) + Math.sqrt(i); } console.log(t);
