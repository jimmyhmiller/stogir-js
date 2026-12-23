let s = ""; for (let i = 0; i < 500; i++) s += "let x" + i + " = (" + i + " + y) * 3; "; let n = 0, w = 0, inw = false;
for (let r = 0; r < 900; r++) for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); if (c >= 48 && c <= 57) n = (n * 10 + c - 48) % 100003; if ((c >= 97 && c <= 122) !== inw) { inw = !inw; w++; } } console.log(n, w);
